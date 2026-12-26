-- Emails that become staff as soon as their account exists and the email is confirmed. Not reachable from the website.
create table private.staff_invites (
  email text primary key check (email = lower(btrim(email))),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  role text not null check (role in ('owner','reception')),
  created_at timestamptz not null default now()
);
alter table private.staff_invites enable row level security;
revoke all on private.staff_invites from public, anon, authenticated;

create function private.accept_staff_invite() returns trigger language plpgsql security definer set search_path = '' as $$
declare i private.staff_invites;
begin
  if new.email_confirmed_at is null then return new; end if;
  delete from private.staff_invites where email = lower(new.email) returning * into i;
  if found then
    insert into public.staff (user_id, name, role) values (new.id, i.name, i.role) on conflict (user_id) do nothing;
  end if;
  return new;
end $$;
revoke all on function private.accept_staff_invite() from public, anon, authenticated;
create trigger accept_staff_invite after insert or update of email_confirmed_at on auth.users for each row execute function private.accept_staff_invite();
