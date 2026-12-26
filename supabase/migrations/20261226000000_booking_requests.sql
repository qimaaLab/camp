create table public.room_types (
  slug text primary key,
  units integer check (units >= 0),
  active boolean not null default true
);
comment on column public.room_types.units is 'Number of physical rooms of this type. NULL = not configured: the website shows "on request".';
alter table public.room_types enable row level security;
revoke all on public.room_types from anon, authenticated;
insert into public.room_types (slug) values ('bungalow-room-c'),('building-sea-view'),('khosha'),('bungalow-double-triple');

create table public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  room_slug text not null references public.room_types(slug),
  check_in date not null,
  check_out date not null,
  guests smallint not null check (guests between 1 and 20),
  rooms smallint not null check (rooms between 1 and 10),
  guest_name text not null check (char_length(btrim(guest_name)) between 2 and 120),
  phone text not null check (phone ~ '^[+0-9][0-9 ()-]{6,24}$'),
  note text check (char_length(note) <= 1000),
  language text not null default 'en' check (language in ('en','ar')),
  status text not null default 'new' check (status in ('new','confirmed','declined','cancelled')),
  check (check_out > check_in and check_out - check_in <= 60)
);
create index booking_requests_room_dates on public.booking_requests (room_slug, check_in, check_out) where status = 'confirmed';
alter table public.booking_requests enable row level security;
revoke all on public.booking_requests from anon, authenticated;
grant insert (room_slug, check_in, check_out, guests, rooms, guest_name, phone, note, language) on public.booking_requests to anon;
create policy "Visitors can send a booking request" on public.booking_requests for insert to anon
  with check (status = 'new' and check_in >= (now() at time zone 'Africa/Cairo')::date);

-- Returns only counts, never guest data. remaining is NULL until room_types.units is filled in.
create function public.check_availability(p_check_in date, p_check_out date)
returns table (slug text, remaining integer)
language sql stable security definer set search_path = ''
as $$
  select t.slug,
    case when t.units is null then null
    else greatest(0, t.units - coalesce((
      select max(n.used) from (
        select sum(b.rooms)::int as used
        from generate_series(p_check_in, p_check_out - 1, interval '1 day') d
        join public.booking_requests b on b.room_slug = t.slug and b.status = 'confirmed'
          and b.check_in <= d::date and b.check_out > d::date
        group by d) n), 0)) end
  from public.room_types t
  where t.active and p_check_out > p_check_in and p_check_out - p_check_in <= 60;
$$;
revoke all on function public.check_availability(date, date) from public;
grant execute on function public.check_availability(date, date) to anon;
