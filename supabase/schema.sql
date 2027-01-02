-- QMEP admin backend reconnect schema (run once in a NEW free Supabase project SQL editor)
-- Then: Auth > Users > Add user: email admin@qmep-app.com, strong password set by Shahin
-- (Secure Vault / dashboard only, never chat), Auto Confirm ON.
-- Then insert admin role for that user (last block), and set Vercel env:
-- SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SERVICE_ROLE_KEY,
-- VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY  -> redeploy.

create extension if not exists pgcrypto;
do $$ begin create type public.app_role as enum ('admin'); exception when duplicate_object then null; end $$;

create table if not exists public.site_content (
  key text primary key, value jsonb not null, updated_at timestamptz not null default now());
create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null, unique (user_id, role));
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null, phone text not null, email text, company text, location text not null,
  service text not null, property_type text, details text not null,
  status text not null default 'new', notes text, follow_up_date date);
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null, company text, phone text, email text, address text, notes text);
create table if not exists public.amc_contracts (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  customer_name text not null, property text, plan text, amount numeric,
  start_date date, end_date date, visits_per_year int, next_visit date, notes text,
  status text not null default 'active');
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  title text not null, customer_name text, location text, service text, technician text,
  scheduled_date date, scheduled_time time, priority text not null default 'normal',
  status text not null default 'pending', notes text);
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  invoice_no text not null, customer_name text not null, description text,
  amount numeric not null default 0, vat_percent numeric not null default 0,
  issue_date date not null default current_date, due_date date, paid_date date,
  status text not null default 'unpaid', notes text);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role);
$$;

alter table public.site_content enable row level security;
alter table public.user_roles enable row level security;
alter table public.quote_requests enable row level security;
alter table public.customers enable row level security;
alter table public.amc_contracts enable row level security;
alter table public.jobs enable row level security;
alter table public.invoices enable row level security;

drop policy if exists "site_content public read" on public.site_content;
create policy "site_content public read" on public.site_content for select using (true);
drop policy if exists "site_content admin write" on public.site_content;
create policy "site_content admin write" on public.site_content for all
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
drop policy if exists "user_roles self read" on public.user_roles;
create policy "user_roles self read" on public.user_roles for select using (auth.uid() = user_id);
-- business tables: admin only (public quote submit goes through server service-role route)
do $$ declare t text; begin
  foreach t in array array['quote_requests','customers','amc_contracts','jobs','invoices'] loop
    execute format('drop policy if exists %I on public.%I', t || ' admin all', t);
    execute format('create policy %I on public.%I for all using (public.has_role(auth.uid(), ''admin'')) with check (public.has_role(auth.uid(), ''admin''))', t || ' admin all', t);
  end loop; end $$;

insert into storage.buckets (id, name, public) values
  ('site-media','site-media',false), ('site-images','site-images',false)
on conflict (id) do nothing;
drop policy if exists "admin storage all" on storage.objects;
create policy "admin storage all" on storage.objects for all
  using (bucket_id in ('site-media','site-images') and public.has_role(auth.uid(), 'admin'))
  with check (bucket_id in ('site-media','site-images') and public.has_role(auth.uid(), 'admin'));

-- AFTER creating auth user admin@qmep-app.com in dashboard, run:
-- insert into public.user_roles (user_id, role)
-- select id, 'admin' from auth.users where email = 'admin@qmep-app.com'
-- on conflict do nothing;
