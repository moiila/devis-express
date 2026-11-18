-- Run this file in the Supabase SQL Editor.
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_name text not null check (char_length(client_name) > 0),
  client_email text not null check (position('@' in client_email) > 1),
  service_title text not null check (char_length(service_title) > 0),
  amount_ht numeric(12,2) not null check (amount_ht >= 0),
  vat_rate numeric(5,2) not null default 20 check (vat_rate >= 0 and vat_rate <= 100),
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid')),
  created_at timestamptz not null default now()
);

create index if not exists quotes_user_id_created_at_idx on public.quotes (user_id, created_at desc);

alter table public.quotes enable row level security;

create policy "Users can view their own quotes" on public.quotes
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can create their own quotes" on public.quotes
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their own quotes" on public.quotes
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can delete their own quotes" on public.quotes
  for delete to authenticated using ((select auth.uid()) = user_id);
