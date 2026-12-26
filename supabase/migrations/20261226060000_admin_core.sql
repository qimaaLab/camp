create extension if not exists btree_gist with schema extensions;
create schema if not exists private;

-- Staff. An account without an active row here can see and change nothing.
create table public.staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  role text not null check (role in ('owner','reception')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.staff enable row level security;
revoke all on public.staff from anon, authenticated;
grant select on public.staff to authenticated;

create function private.staff_role() returns text language sql stable security definer set search_path = ''
as $$ select role from public.staff where user_id = (select auth.uid()) and active $$;
revoke all on function private.staff_role() from public;
grant usage on schema private to authenticated;
grant execute on function private.staff_role() to authenticated;
create policy "Staff see their own row, owners see all" on public.staff for select to authenticated
  using (user_id = (select auth.uid()) or (select private.staff_role()) = 'owner');

-- Accommodation content. Visitors can read only what is published.
alter table public.room_types
  add column draft jsonb check (jsonb_typeof(draft) = 'object' and pg_column_size(draft) < 60000),
  add column published jsonb check (jsonb_typeof(published) = 'object' and pg_column_size(published) < 60000),
  add column updated_at timestamptz not null default now();
comment on column public.room_types.published is 'Overrides for the website text, photos and rates. NULL = the content built into the site.';
comment on column public.room_types.units is 'Not used. Rooms are counted from public.units.';
grant select (slug, active, published) on public.room_types to anon;
grant select on public.room_types to authenticated;
grant update (active, draft, published, updated_at) on public.room_types to authenticated;
create policy "Visitors read published accommodation" on public.room_types for select to anon using (true);
create policy "Staff read accommodation" on public.room_types for select to authenticated using ((select private.staff_role()) is not null);
create policy "Owners edit accommodation" on public.room_types for update to authenticated
  using ((select private.staff_role()) = 'owner') with check ((select private.staff_role()) = 'owner');

-- Physical rooms.
create table public.units (
  id uuid primary key default gen_random_uuid(),
  room_slug text not null references public.room_types(slug),
  name text not null unique check (char_length(btrim(name)) between 1 and 60),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index units_room on public.units (room_slug);
alter table public.units enable row level security;
revoke all on public.units from anon, authenticated;
grant select, insert (room_slug, name, active), update (name, active) on public.units to authenticated;
create policy "Staff read units" on public.units for select to authenticated using ((select private.staff_role()) is not null);
create policy "Owners add units" on public.units for insert to authenticated with check ((select private.staff_role()) = 'owner');
create policy "Owners edit units" on public.units for update to authenticated
  using ((select private.staff_role()) = 'owner') with check ((select private.staff_role()) = 'owner');

-- Requests from the website.
alter table public.booking_requests add column number integer generated always as identity (start with 1001) unique,
  add column handled_at timestamptz, add column handled_by uuid references auth.users(id) on delete set null;
alter table public.experience_requests add column number integer generated always as identity (start with 1001) unique,
  add column handled_at timestamptz, add column handled_by uuid references auth.users(id) on delete set null;
create index booking_requests_handled_by on public.booking_requests (handled_by);
create index experience_requests_handled_by on public.experience_requests (handled_by);
create function private.mark_handled() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.status is distinct from old.status then new.handled_at := now(); new.handled_by := auth.uid(); end if;
  return new;
end $$;
create trigger mark_handled before update on public.booking_requests for each row execute function private.mark_handled();
create trigger mark_handled before update on public.experience_requests for each row execute function private.mark_handled();
grant select, update (status) on public.booking_requests, public.experience_requests to authenticated;
create policy "Staff read stay requests" on public.booking_requests for select to authenticated using ((select private.staff_role()) is not null);
create policy "Staff update stay requests" on public.booking_requests for update to authenticated
  using ((select private.staff_role()) is not null) with check ((select private.staff_role()) is not null);
create policy "Staff read trip requests" on public.experience_requests for select to authenticated using ((select private.staff_role()) is not null);
create policy "Staff update trip requests" on public.experience_requests for update to authenticated
  using ((select private.staff_role()) is not null) with check ((select private.staff_role()) is not null);

-- Reservations and blocked dates, one row per unit. Two live rows can never overlap on one unit.
create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  number integer generated always as identity (start with 2001) unique,
  request_id uuid references public.booking_requests(id) on delete set null,
  unit_id uuid not null references public.units(id),
  kind text not null default 'guest' check (kind in ('guest','block')),
  status text not null default 'confirmed' check (status in ('confirmed','checked_in','checked_out','cancelled','no_show')),
  check_in date not null,
  check_out date not null,
  guest_name text not null default '' check (char_length(guest_name) <= 120),
  phone text not null default '' check (char_length(phone) <= 30),
  email text check (char_length(email) <= 200),
  adults smallint not null default 0 check (adults between 0 and 20),
  children smallint not null default 0 check (children between 0 and 12),
  meal_plan text check (meal_plan in ('RO','BB','HB','FB')),
  total numeric(12,2) check (total >= 0),
  note text check (char_length(note) <= 1000),
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  check (check_out > check_in and check_out - check_in <= 366),
  check (kind = 'block' or char_length(btrim(guest_name)) >= 2),
  constraint no_double_booking exclude using gist (unit_id with =, daterange(check_in, check_out) with &&) where (status not in ('cancelled','no_show'))
);
create index reservations_request on public.reservations (request_id);
create index reservations_created_by on public.reservations (created_by);
create index reservations_check_out on public.reservations (check_out);
alter table public.reservations enable row level security;
revoke all on public.reservations from anon, authenticated;
grant select on public.reservations to authenticated;
grant insert (request_id, unit_id, kind, status, check_in, check_out, guest_name, phone, email, adults, children, meal_plan, total, note),
  update (unit_id, status, check_in, check_out, guest_name, phone, email, adults, children, meal_plan, total, note) on public.reservations to authenticated;
create policy "Staff read reservations" on public.reservations for select to authenticated using ((select private.staff_role()) is not null);
create policy "Staff add reservations" on public.reservations for insert to authenticated with check ((select private.staff_role()) is not null);
create policy "Staff edit reservations" on public.reservations for update to authenticated
  using ((select private.staff_role()) is not null) with check ((select private.staff_role()) is not null);

-- Confirms a stay request and creates one reservation per room, all or nothing.
create function public.confirm_stay_request(p_request uuid, p_units uuid[], p_total numeric) returns void
language plpgsql security invoker set search_path = '' as $$
declare r public.booking_requests; n int := cardinality(p_units); a int; i int;
begin
  select * into r from public.booking_requests where id = p_request for update;
  if not found then raise exception 'request_not_found'; end if;
  if r.status <> 'new' then raise exception 'request_already_handled'; end if;
  if n is distinct from r.rooms::int or (select count(distinct u.id) from public.units u where u.id = any(p_units) and u.active) <> n then raise exception 'wrong_units'; end if;
  a := coalesce(r.adults, r.guests);
  for i in 1..n loop
    insert into public.reservations (request_id, unit_id, check_in, check_out, guest_name, phone, email, adults, children, meal_plan, total, note)
    values (r.id, p_units[i], r.check_in, r.check_out, r.guest_name, r.phone, r.email, a / n + (i <= a % n)::int, r.children / n + (i <= r.children % n)::int, r.meal_plan,
      case when i < n then round(p_total / n, 2) else p_total - round(p_total / n, 2) * (n - 1) end, r.note);
  end loop;
  update public.booking_requests set status = 'confirmed' where id = r.id;
end $$;
revoke all on function public.confirm_stay_request(uuid, uuid[], numeric) from public, anon;
grant execute on function public.confirm_stay_request(uuid, uuid[], numeric) to authenticated;

-- Rooms of each type free for the whole stay. NULL while a type has no units entered.
create or replace function public.check_availability(p_check_in date, p_check_out date)
returns table (slug text, remaining integer) language sql stable security definer set search_path = '' as $$
  select t.slug, case when count(u.id) = 0 then null else (count(u.id) filter (where not exists (
      select 1 from public.reservations v where v.unit_id = u.id and v.status not in ('cancelled','no_show') and v.check_in < p_check_out and v.check_out > p_check_in)))::int end
  from public.room_types t left join public.units u on u.room_slug = t.slug and u.active
  where t.active and p_check_out > p_check_in and p_check_out - p_check_in <= 60
  group by t.slug;
$$;
