create extension if not exists pgcrypto;
create extension if not exists pg_trgm;
create type public.claim_kind as enum ('traditional_use','research_finding','safety','interaction','taxonomy','ecology');
create type public.evidence_level as enum ('traditional_use','preliminary_evidence','established_evidence','not_rated');

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  publisher text not null,
  title text not null,
  source_url text not null unique,
  source_kind text not null,
  publication_date date,
  accessed_on date not null default current_date,
  license text,
  citation text,
  created_at timestamptz not null default now()
);

create table public.taxa (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  scientific_name text not null,
  family text,
  genus text,
  collection text not null default 'Unsorted'
    check (collection in ('Kitchen','Flowering','Root & rhizome','Unsorted')),
  taxonomic_status text not null default 'unreviewed'
    check (taxonomic_status in ('accepted','synonym','unreviewed')),
  accepted_name_id uuid references public.taxa(id),
  backbone_name_id text,
  backbone_source_id uuid references public.sources(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index taxa_scientific_name_trgm on public.taxa using gin (scientific_name gin_trgm_ops);
create index taxa_family_idx on public.taxa (family);

create table public.common_names (
  id uuid primary key default gen_random_uuid(),
  taxon_id uuid not null references public.taxa(id) on delete cascade,
  name text not null,
  language_tag text not null default 'en',
  region text not null default '',
  preferred boolean not null default false,
  source_id uuid references public.sources(id),
  unique (taxon_id,name,language_tag,region)
);
create index common_names_name_trgm on public.common_names using gin (name gin_trgm_ops);

create table public.claims (
  id uuid primary key default gen_random_uuid(),
  taxon_id uuid not null references public.taxa(id) on delete cascade,
  source_id uuid not null references public.sources(id),
  kind public.claim_kind not null,
  evidence public.evidence_level not null default 'not_rated',
  statement text not null,
  source_excerpt text,
  preparation text,
  population text,
  reviewed_by text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint claim_excerpt_length check (source_excerpt is null or length(source_excerpt) <= 1200)
);
create index claims_taxon_kind_idx on public.claims (taxon_id,kind);
create index claims_source_idx on public.claims (source_id);
create index claims_statement_search_idx on public.claims using gin (to_tsvector('english',statement));

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  label text not null,
  tag_kind text not null
);
create table public.claim_tags (
  claim_id uuid not null references public.claims(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (claim_id,tag_id)
);
create table public.saved_taxa (
  user_id uuid not null references auth.users(id) on delete cascade,
  taxon_id uuid not null references public.taxa(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id,taxon_id)
);
create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  taxon_id uuid references public.taxa(id) on delete set null,
  body text not null check (length(body) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index journal_entries_owner_date_idx on public.journal_entries (user_id,created_at desc);

alter table public.sources enable row level security;
alter table public.taxa enable row level security;
alter table public.common_names enable row level security;
alter table public.claims enable row level security;
alter table public.tags enable row level security;
alter table public.claim_tags enable row level security;
alter table public.saved_taxa enable row level security;
alter table public.journal_entries enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.sources,public.taxa,public.common_names,public.claims,public.tags,public.claim_tags to anon,authenticated;
grant select,insert,update,delete on public.saved_taxa,public.journal_entries to authenticated;
create policy "Public can read sources" on public.sources for select using (true);
create policy "Public can read taxa" on public.taxa for select using (true);
create policy "Public can read common names" on public.common_names for select using (true);
create policy "Public can read claims" on public.claims for select using (true);
create policy "Public can read tags" on public.tags for select using (true);
create policy "Public can read claim tags" on public.claim_tags for select using (true);
create policy "Owners manage saved taxa" on public.saved_taxa for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "Owners manage journal" on public.journal_entries for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
-- Reviewed content has no browser write policy. Add source-checked facts through a trusted admin workflow.
