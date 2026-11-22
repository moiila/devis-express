-- Run in Supabase SQL Editor. Supports a fresh project and the initial schema.
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  quote_number text not null, issue_date date not null default current_date, valid_until date not null,
  client_name text not null check (char_length(client_name) > 0), client_email text not null check (position('@' in client_email) > 1),
  client_address text not null default '', client_siret text, service_title text not null check (char_length(service_title) > 0),
  amount_ht numeric(12,2) not null check (amount_ht >= 0), vat_rate numeric(5,2) not null default 20 check (vat_rate in (0, 5.5, 10, 20)),
  line_items jsonb not null default '[]'::jsonb, vat_exempt boolean not null default false,
  discount_value numeric(12,2) not null default 0 check (discount_value >= 0), discount_type text not null default 'percent' check (discount_type in ('percent', 'amount')),
  deposit_value numeric(12,2) not null default 0 check (deposit_value >= 0), deposit_type text not null default 'percent' check (deposit_type in ('percent', 'amount')),
  travel_expenses_ht numeric(12,2) not null default 0 check (travel_expenses_ht >= 0), execution_terms text not null default '', free_quote boolean not null default true,
  payment_terms text not null default 'on_receipt' check (payment_terms in ('on_receipt', '30_days', '30_days_end_month')),
  payment_methods text[] not null default array['Virement']::text[], insurance_info text not null default '',
  consumer_client boolean not null default false, notes text not null default '',
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid')), created_at timestamptz not null default now(), unique (user_id, quote_number)
);

-- Upgrade initial DevisExpress installations without losing existing rows.
alter table public.quotes add column if not exists quote_number text;
alter table public.quotes add column if not exists issue_date date default current_date;
alter table public.quotes add column if not exists valid_until date default (current_date + 30);
alter table public.quotes add column if not exists client_address text not null default '';
alter table public.quotes add column if not exists client_siret text;
alter table public.quotes add column if not exists line_items jsonb not null default '[]'::jsonb;
alter table public.quotes add column if not exists vat_exempt boolean not null default false;
alter table public.quotes add column if not exists discount_value numeric(12,2) not null default 0;
alter table public.quotes add column if not exists discount_type text not null default 'percent';
alter table public.quotes add column if not exists deposit_value numeric(12,2) not null default 0;
alter table public.quotes add column if not exists deposit_type text not null default 'percent';
alter table public.quotes add column if not exists travel_expenses_ht numeric(12,2) not null default 0;
alter table public.quotes add column if not exists execution_terms text not null default '';
alter table public.quotes add column if not exists free_quote boolean not null default true;
alter table public.quotes add column if not exists payment_terms text not null default 'on_receipt';
alter table public.quotes add column if not exists payment_methods text[] not null default array['Virement']::text[];
alter table public.quotes add column if not exists insurance_info text not null default '';
alter table public.quotes add column if not exists consumer_client boolean not null default false;
alter table public.quotes add column if not exists notes text not null default '';
with numbered_quotes as (
  select id, 'DEV-' || extract(year from created_at)::text || '-' || lpad(row_number() over (partition by user_id order by created_at)::text, 3, '0') as generated_number
  from public.quotes
  where quote_number is null
)
update public.quotes q set quote_number = numbered_quotes.generated_number from numbered_quotes where q.id = numbered_quotes.id;
alter table public.quotes alter column quote_number set not null;
create unique index if not exists quotes_user_quote_number_idx on public.quotes (user_id, quote_number);
create index if not exists quotes_user_id_created_at_idx on public.quotes (user_id, created_at desc);

alter table public.quotes enable row level security;
drop policy if exists "Users can view their own quotes" on public.quotes;
drop policy if exists "Users can create their own quotes" on public.quotes;
drop policy if exists "Users can update their own quotes" on public.quotes;
drop policy if exists "Users can delete their own quotes" on public.quotes;
create policy "Users can view their own quotes" on public.quotes for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can create their own quotes" on public.quotes for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their own quotes" on public.quotes for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can delete their own quotes" on public.quotes for delete to authenticated using ((select auth.uid()) = user_id);
