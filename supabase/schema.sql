-- IT Help Corner database schema
-- Run this file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.support_requests (
  id uuid primary key default gen_random_uuid(),
  ticket_code text not null unique default ('IHC-' || upper(substr(encode(gen_random_bytes(5),'hex'),1,8))),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  status text not null default 'new' check (status in ('new','in_progress','resolved','closed')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.guides (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  level text not null default 'Beginner',
  read_time text not null default '5 min',
  description text not null,
  steps jsonb not null default '[]'::jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Create a profile for every new account. New accounts are NOT admins.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), 'user')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.support_requests enable row level security;
alter table public.guides enable row level security;
alter table public.services enable row level security;
alter table public.contact_messages enable row level security;

-- Role helper: avoids recursive profile policy checks.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  );
$$;

create policy "Users can read own profile" on public.profiles
for select to authenticated using (id = (select auth.uid()) or public.is_admin());
create policy "Admins can update profiles" on public.profiles
for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Public visitors may submit support requests; only admins can read/manage them.
create policy "Anyone can create support requests" on public.support_requests
for insert to anon, authenticated with check (true);
create policy "Admins can manage support requests" on public.support_requests
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Public visitors can read published guides and active services.
create policy "Public can read published guides" on public.guides
for select to anon, authenticated using (published = true or public.is_admin());
create policy "Admins manage guides" on public.guides
for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Public can read active services" on public.services
for select to anon, authenticated using (active = true or public.is_admin());
create policy "Admins manage services" on public.services
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Anyone can send contact message" on public.contact_messages
for insert to anon, authenticated with check (true);
create policy "Admins manage contact messages" on public.contact_messages
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- IMPORTANT: after creating your first account, promote that account manually:
-- update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';
-- Never put the Supabase service_role key in frontend code.

-- Explicit table privileges; RLS still decides which rows each role can access.
grant usage on schema public to anon, authenticated;
grant select, insert on public.support_requests to anon, authenticated;
grant select, insert on public.contact_messages to anon, authenticated;
grant select on public.guides, public.services to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.support_requests, public.guides, public.services, public.contact_messages to authenticated;
