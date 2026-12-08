-- Run once in the Supabase SQL editor (Dashboard → SQL → New query).

-- 1. Who may manage the portfolio. Add the admin's email after creating their user.
create table if not exists public.admins (
  email text primary key
);
alter table public.admins enable row level security;
drop policy if exists "admins read own row" on public.admins;
create policy "admins read own row" on public.admins
  for select to authenticated using (email = auth.jwt() ->> 'email');

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = auth.jwt() ->> 'email');
$$;

-- 2. Projects shown on the public site.
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  tech text[] not null default '{}',
  category text not null default '',
  status text not null default 'planned' check (status in ('planned', 'in-progress', 'completed')),
  year text not null default '',
  thumbnail text not null default '',
  github text not null default '',
  demo text not null default '',
  featured boolean not null default false,
  published boolean not null default true,
  position integer not null default 0,
  case_study jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists projects_touch on public.projects;
create trigger projects_touch before update on public.projects
  for each row execute function public.touch_updated_at();

alter table public.projects enable row level security;
drop policy if exists "public reads published" on public.projects;
create policy "public reads published" on public.projects
  for select using (published or public.is_admin());
drop policy if exists "admins write" on public.projects;
create policy "admins write" on public.projects
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 3. Public bucket for project images; only admins can upload or delete.
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "admins upload images" on storage.objects;
create policy "admins upload images" on storage.objects
  for insert to authenticated with check (bucket_id = 'project-images' and public.is_admin());
drop policy if exists "admins update images" on storage.objects;
create policy "admins update images" on storage.objects
  for update to authenticated using (bucket_id = 'project-images' and public.is_admin());
drop policy if exists "admins delete images" on storage.objects;
create policy "admins delete images" on storage.objects
  for delete to authenticated using (bucket_id = 'project-images' and public.is_admin());
