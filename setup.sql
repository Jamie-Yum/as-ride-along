-- AS 현장동행 기록지 테이블 (Supabase SQL Editor에서 1회 실행)
create table if not exists public.as_ride_visits (
  id text primary key check (id in ('v1','v2','v3','v4')),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.as_ride_visits enable row level security;
drop policy if exists "as_ride read" on public.as_ride_visits;
drop policy if exists "as_ride insert" on public.as_ride_visits;
drop policy if exists "as_ride update" on public.as_ride_visits;
create policy "as_ride read"   on public.as_ride_visits for select to anon using (true);
create policy "as_ride insert" on public.as_ride_visits for insert to anon with check (id in ('v1','v2','v3','v4'));
create policy "as_ride update" on public.as_ride_visits for update to anon using (true) with check (id in ('v1','v2','v3','v4'));
alter publication supabase_realtime add table public.as_ride_visits;
