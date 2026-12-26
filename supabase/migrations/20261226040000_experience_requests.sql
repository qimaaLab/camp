create table public.experiences (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,60}$'),
  active boolean not null default false
);
comment on column public.experiences.active is 'Turn on only after the camp owner confirms the trip. Requests for inactive trips are refused.';
alter table public.experiences enable row level security;
revoke all on public.experiences from anon, authenticated;
grant select on public.experiences to anon;
create policy "Visitors can see active trips" on public.experiences for select to anon using (active);
insert into public.experiences (slug) values ('hiking-canyons'),('scuba-diving'),('yacht-trips'),('snorkeling'),('desert-safari'),('bedouin-night');

create table public.experience_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  experience_slug text not null references public.experiences(slug),
  trip_date date not null,
  departure_time text check (departure_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  adults smallint not null check (adults between 1 and 20),
  children smallint not null default 0 check (children between 0 and 10),
  trip_type text check (trip_type in ('shared','private')),
  quoted_total numeric(12,2) check (quoted_total >= 0),
  guest_name text not null check (char_length(btrim(guest_name)) between 2 and 120),
  phone text not null check (phone ~ '^[+0-9][0-9 ()-]{6,24}$'),
  email text check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  note text check (char_length(note) <= 1000),
  language text not null default 'en' check (language in ('en','ar')),
  status text not null default 'new' check (status in ('new','confirmed','declined','cancelled')),
  booking_request_id uuid references public.booking_requests(id) on delete set null,
  check (adults + children <= 20)
);
comment on column public.experience_requests.quoted_total is 'Total in EGP the website showed the guest. NULL when the price was on request. Always re-check before confirming.';
comment on column public.experience_requests.booking_request_id is 'Optional link to a stay request, set by the camp. Visitors cannot set it.';
create index experience_requests_trip on public.experience_requests (experience_slug, trip_date);
create index experience_requests_booking on public.experience_requests (booking_request_id);
alter table public.experience_requests enable row level security;
revoke all on public.experience_requests from anon, authenticated;
grant insert (experience_slug, trip_date, departure_time, adults, children, trip_type, quoted_total, guest_name, phone, email, note, language) on public.experience_requests to anon;
create policy "Visitors can request an active trip" on public.experience_requests for insert to anon
  with check (status = 'new' and trip_date >= (now() at time zone 'Africa/Cairo')::date
    and exists (select 1 from public.experiences e where e.slug = experience_slug and e.active));
