alter table public.booking_requests
  add column adults smallint check (adults between 1 and 20),
  add column children smallint not null default 0 check (children between 0 and 12),
  add column child_ages smallint[] check (cardinality(child_ages) <= 12 and 0 <= all (child_ages) and 17 >= all (child_ages)),
  add column meal_plan text check (meal_plan in ('RO','BB','HB','FB')),
  add column email text check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  add column quoted_total numeric(12,2) check (quoted_total >= 0),
  add constraint booking_requests_party check (adults is null or adults + children = guests);
comment on column public.booking_requests.quoted_total is 'Total in EGP the website showed the guest. NULL when the price was on request. Always re-check before confirming.';
grant insert (adults, children, child_ages, meal_plan, email, quoted_total) on public.booking_requests to anon;
