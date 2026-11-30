create table if not exists public.entries (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, data jsonb not null, created_at timestamptz not null default now());
alter table public.entries enable row level security;
create policy "Own entries select" on public.entries for select to authenticated using ((select auth.uid()) = user_id);
create policy "Own entries insert" on public.entries for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Own entries delete" on public.entries for delete to authenticated using ((select auth.uid()) = user_id);
