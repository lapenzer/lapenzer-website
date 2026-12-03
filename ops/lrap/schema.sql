-- Dedicated LRAP project only. Run in SQL Editor after project creation.
begin;
create table public.research_affiliate_applications (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 status text not null default 'new' check(status in ('new','under_review','interview','accepted','declined','withdrawn')),
 name text not null check(length(trim(name)) between 1 and 120),
 email text not null check(length(email) between 3 and 254),
 country text not null check(length(trim(country)) between 1 and 100),
 region text not null check(length(trim(region)) between 1 and 100),
 education text not null check(length(trim(education)) between 1 and 300),
 availability text not null check(length(trim(availability)) between 1 and 300),
 stream text not null check(stream in ('mathematics','computer-science','intelligence')),
 motivation text not null check(length(trim(motivation)) between 1 and 3000),
 question text not null check(length(trim(question)) between 1 and 2000),
 unpaid_ack boolean not null check(unpaid_ack),
 privacy_ack boolean not null check(privacy_ack)
);
alter table public.research_affiliate_applications enable row level security;
revoke all on public.research_affiliate_applications from public, anon, authenticated;
grant insert on public.research_affiliate_applications to service_role;
create index lrap_status_created_idx on public.research_affiliate_applications(status,created_at desc);
commit;
-- No public policies: the public cannot insert, read, edit or delete directly.
-- Authorized project administrators review records using Supabase Studio.
