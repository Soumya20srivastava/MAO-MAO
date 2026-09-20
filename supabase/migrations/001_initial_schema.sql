-- ============================================================
-- MAOMAO — Initial Schema
-- Run this once in Supabase SQL Editor (or via supabase db push)
-- ============================================================

-- ── Enable UUID extension ──────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── Evidence level enum ────────────────────────────────────────
do $$ begin
  create type evidence_level as enum (
    'traditional_use',
    'preliminary_evidence',
    'established_evidence'
  );
exception
  when duplicate_object then null;
end $$;

-- ── source_type enum ───────────────────────────────────────────
do $$ begin
  create type source_type as enum (
    'database',
    'journal',
    'review',
    'book'
  );
exception
  when duplicate_object then null;
end $$;

-- ── plants ─────────────────────────────────────────────────────
create table if not exists plants (
  id               uuid primary key default uuid_generate_v4(),
  slug             text unique not null,
  scientific_name  text not null,
  common_name      text not null,
  family           text not null,
  genus            text not null,
  description      text not null,
  image_url        text,
  habitat          text not null,
  created_at       timestamptz default now()
);

-- ── plant_parts ────────────────────────────────────────────────
create table if not exists plant_parts (
  id          uuid primary key default uuid_generate_v4(),
  plant_id    uuid not null references plants(id) on delete cascade,
  part_name   text not null,
  description text not null
);

-- ── plant_uses ─────────────────────────────────────────────────
create table if not exists plant_uses (
  id             uuid primary key default uuid_generate_v4(),
  plant_id       uuid not null references plants(id) on delete cascade,
  category       text not null,
  description    text not null,
  evidence_level evidence_level not null
);

-- ── plant_safety ───────────────────────────────────────────────
create table if not exists plant_safety (
  id                uuid primary key default uuid_generate_v4(),
  plant_id          uuid not null references plants(id) on delete cascade,
  warning           text,
  interaction       text,
  contraindication  text
);

-- ── plant_properties ───────────────────────────────────────────
create table if not exists plant_properties (
  id             uuid primary key default uuid_generate_v4(),
  plant_id       uuid not null references plants(id) on delete cascade,
  property       text not null,
  description    text not null,
  evidence_level evidence_level not null
);

-- ── sources ────────────────────────────────────────────────────
create table if not exists sources (
  id               uuid primary key default uuid_generate_v4(),
  plant_id         uuid not null references plants(id) on delete cascade,
  source_name      text not null,
  source_url       text not null,
  source_type      source_type not null,
  publication_date date
);

-- ── tags ───────────────────────────────────────────────────────
create table if not exists tags (
  id   uuid primary key default uuid_generate_v4(),
  name text unique not null
);

-- ── plant_tags (junction) ──────────────────────────────────────
create table if not exists plant_tags (
  plant_id uuid not null references plants(id) on delete cascade,
  tag_id   uuid not null references tags(id) on delete cascade,
  primary key (plant_id, tag_id)
);

-- ── journal (Stage 11) ────────────────────────────────────────
-- Created here so the schema is complete; data populated in Stage 11.
create table if not exists journal_entries (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  plant_id   uuid not null references plants(id) on delete cascade,
  note       text,
  created_at timestamptz default now(),
  unique (user_id, plant_id)
);

-- ============================================================
-- Row Level Security
-- ============================================================

-- plants — public read, no public write
alter table plants enable row level security;
create policy "plants_public_read" on plants
  for select using (true);

-- plant_parts — public read
alter table plant_parts enable row level security;
create policy "plant_parts_public_read" on plant_parts
  for select using (true);

-- plant_uses — public read
alter table plant_uses enable row level security;
create policy "plant_uses_public_read" on plant_uses
  for select using (true);

-- plant_safety — public read
alter table plant_safety enable row level security;
create policy "plant_safety_public_read" on plant_safety
  for select using (true);

-- plant_properties — public read
alter table plant_properties enable row level security;
create policy "plant_properties_public_read" on plant_properties
  for select using (true);

-- sources — public read
alter table sources enable row level security;
create policy "sources_public_read" on sources
  for select using (true);

-- tags — public read
alter table tags enable row level security;
create policy "tags_public_read" on tags
  for select using (true);

-- plant_tags — public read
alter table plant_tags enable row level security;
create policy "plant_tags_public_read" on plant_tags
  for select using (true);

-- journal — users can only read/write their own entries
alter table journal_entries enable row level security;
create policy "journal_own_read" on journal_entries
  for select using (auth.uid() = user_id);
create policy "journal_own_insert" on journal_entries
  for insert with check (auth.uid() = user_id);
create policy "journal_own_update" on journal_entries
  for update using (auth.uid() = user_id);
create policy "journal_own_delete" on journal_entries
  for delete using (auth.uid() = user_id);

-- ============================================================
-- Full-text search index (used in Stage 5)
-- ============================================================
create index if not exists plants_fts_idx
  on plants using gin(
    to_tsvector('english',
      coalesce(common_name, '') || ' ' ||
      coalesce(scientific_name, '') || ' ' ||
      coalesce(family, '') || ' ' ||
      coalesce(description, '')
    )
  );

create index if not exists plant_uses_fts_idx
  on plant_uses using gin(
    to_tsvector('english',
      coalesce(category, '') || ' ' ||
      coalesce(description, '')
    )
  );
