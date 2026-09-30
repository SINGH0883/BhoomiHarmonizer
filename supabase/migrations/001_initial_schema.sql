-- BhoomiHarmonizer: PostGIS Schema & RLS Policies
-- Supabase Migration: 001_initial_schema.sql

create extension if not exists postgis;

-- 1. Custom Types
create type parcel_status as enum ('pending', 'auto_matched', 'needs_review', 'conflict', 'verified');
create type conflict_type as enum ('boundary_mismatch', 'attribute_discrepancy', 'overlap', 'gap', 'unregistered_structure');
create type app_role as enum ('citizen', 'field_surveyor', 'officer', 'admin', 'auditor');

-- 2. User Profiles
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  phone text,
  role app_role default 'citizen',
  ward_scope text[],
  lang text default 'en',
  created_at timestamptz default now()
);

-- 3. Harmonized Parcels
create table parcels (
  ulpin char(14) primary key,
  survey_no text not null,
  village text not null,
  ward text not null,
  land_use text not null,
  recorded_area_ha numeric not null,
  measured_area_ha numeric not null,
  geom geometry(MultiPolygon, 4326) not null,
  status parcel_status default 'pending',
  confidence numeric check (confidence between 0 and 1),
  updated_at timestamptz default now()
);
create index parcels_geom_gix on parcels using gist (geom);
create index parcels_ward_idx on parcels (ward);
create index parcels_status_idx on parcels (status);

-- 4. Parcel Owners (Multi-ownership support)
create table parcel_owners (
  parcel_ulpin char(14) references parcels on delete cascade,
  owner_id uuid references profiles on delete cascade,
  owner_name text not null,
  masked_aadhaar text,
  share numeric default 100.0,
  primary key (parcel_ulpin, owner_id)
);

-- 5. Parcel Version History
create table parcel_versions (
  id bigserial primary key,
  parcel_ulpin char(14) references parcels on delete cascade,
  geom geometry(MultiPolygon, 4326),
  attributes jsonb,
  changed_by uuid references profiles,
  reason text,
  created_at timestamptz default now()
);

-- 6. Source Layers
create table source_layers (
  id uuid primary key default gen_random_uuid(),
  kind text not null, -- 'cadastral', 'drone_ori', 'revenue_ror', 'municipal_gis', 'gnss'
  name text not null,
  crs text not null default 'EPSG:4326',
  feature_count int default 0,
  storage_path text,
  uploaded_by uuid references profiles,
  created_at timestamptz default now()
);

-- 7. Harmonization Jobs
create table harmonization_jobs (
  id uuid primary key default gen_random_uuid(),
  aoi geometry(Polygon, 4326),
  area_name text,
  source_ids uuid[],
  threshold numeric default 0.90,
  status text default 'queued', -- 'queued', 'running', 'completed', 'failed'
  processed int default 0,
  conflicts_found int default 0,
  started_at timestamptz,
  finished_at timestamptz
);

-- 8. Conflicts Queue
create table conflicts (
  id uuid primary key default gen_random_uuid(),
  parcel_ulpin char(14) references parcels on delete cascade,
  job_id uuid references harmonization_jobs on delete set null,
  type conflict_type not null,
  confidence numeric check (confidence between 0 and 1),
  evidence jsonb not null default '{}'::jsonb,
  proposed_geom geometry(MultiPolygon, 4326),
  status text default 'open', -- 'open', 'approved', 'rejected', 'escalated'
  assignee uuid references profiles,
  resolved_by uuid references profiles,
  resolution_notes text,
  resolved_at timestamptz
);

-- 9. Citizen Requests
create table citizen_requests (
  id uuid primary key default gen_random_uuid(),
  parcel_ulpin char(14) references parcels on delete cascade,
  citizen_id uuid references profiles on delete cascade,
  issue text not null,
  description text not null,
  attachments text[],
  status text default 'submitted', -- 'submitted', 'under_review', 'field_verification', 'resolved', 'rejected'
  assigned_surveyor uuid references profiles,
  resolution_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 10. Audit Log (Immutable)
create table audit_log (
  id bigserial primary key,
  actor uuid references profiles,
  actor_name text,
  action text not null,
  entity text not null,
  entity_id text not null,
  diff jsonb,
  created_at timestamptz default now()
);

-- 11. Row Level Security Policies
alter table parcels enable row level security;
alter table citizen_requests enable row level security;
alter table conflicts enable row level security;
alter table audit_log enable row level security;

-- Parcels RLS
create policy "Citizens can view their owned parcels" on parcels
  for select using (
    exists (
      select 1 from parcel_owners po
      where po.parcel_ulpin = parcels.ulpin and po.owner_id = auth.uid()
    )
  );

create policy "Officers and Admins can view all parcels" on parcels
  for select using (
    exists (
      select 1 from profiles p
      where p.id = auth.uid() and p.role in ('officer', 'admin', 'auditor', 'field_surveyor')
    )
  );

-- Citizen Requests RLS
create policy "Citizens manage own requests" on citizen_requests
  for all using (citizen_id = auth.uid());

create policy "Officers manage assigned requests" on citizen_requests
  for all using (
    exists (
      select 1 from profiles p
      where p.id = auth.uid() and p.role in ('officer', 'admin')
    )
  );

-- Audit Log RLS
create policy "Admin and Auditor read audit log" on audit_log
  for select using (
    exists (
      select 1 from profiles p
      where p.id = auth.uid() and p.role in ('admin', 'auditor')
    )
  );
