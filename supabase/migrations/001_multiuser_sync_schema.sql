-- ============================================================================
-- PPCWD Genset Database — Multi-user sync schema (Phase 1)
-- Design: docs/MULTI-USER-SYNC-DESIGN.md
-- Run order in Supabase SQL Editor:
--   1. Run this file (001)          -> tables, RLS, triggers
--   2. Authentication -> Users      -> create Admin + Technician users
--   3. Insert matching profile rows (template at bottom of this file)
--   4. Run 002_backfill_from_state.sql
--   5. Run verify-backfill.sql and check counts match the payload
-- Idempotent: safe to re-run (IF NOT EXISTS / CREATE OR REPLACE / DROP POLICY IF EXISTS).
-- ============================================================================

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role        text not null check (role in ('admin','technician','viewer')),
  created_at  timestamptz not null default now()
);
alter table public.profiles enable row level security;

create or replace function public.app_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where user_id = auth.uid()
$$;

-- ------------------------------------------------------------- audit helpers
create table if not exists public.audit_log (
  id         uuid primary key default gen_random_uuid(),
  actor_id   uuid,
  actor_name text,
  actor_role text,
  action     text not null,           -- INSERT / UPDATE / DELETE
  entity     text not null,           -- table name
  entity_id  text,
  detail     jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.audit_log enable row level security;
create index if not exists audit_log_created_idx on public.audit_log (created_at desc);
create index if not exists audit_log_entity_idx on public.audit_log (entity, entity_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;

create or replace function public.audit_row()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  pk text := TG_ARGV[0];
  ent text;
  nm text;
  rl text;
  det jsonb := '{}'::jsonb;
begin
  select display_name, role into nm, rl from public.profiles where user_id = auth.uid();
  if TG_OP = 'DELETE' then
    ent := row_to_json(OLD)->>pk;
    det := jsonb_build_object('old', (row_to_json(OLD)::jsonb -> 'data'));
  else
    ent := row_to_json(NEW)->>pk;
    det := jsonb_build_object('new', (row_to_json(NEW)::jsonb -> 'data'));
    if TG_OP = 'UPDATE' then
      det := det || jsonb_build_object('old', (row_to_json(OLD)::jsonb -> 'data'));
    end if;
  end if;
  insert into public.audit_log (actor_id, actor_name, actor_role, action, entity, entity_id, detail)
  values (auth.uid(), nm, rl, TG_OP, TG_TABLE_NAME, ent, det);
  return case when TG_OP = 'DELETE' then OLD else NEW end;
end $$;

-- ------------------------------------------------------------------- tables
create table if not exists public.gensets (
  id            text primary key,
  location      text,
  status        text not null default 'Operational',
  running_hours numeric,
  data          jsonb not null default '{}'::jsonb,
  updated_at    timestamptz not null default now(),
  updated_by    uuid,
  deleted_at    timestamptz
);
alter table public.gensets enable row level security;
create index if not exists gensets_updated_idx on public.gensets (updated_at);

create table if not exists public.rup_records (
  genset_id  text primary key references public.gensets(id) on delete cascade,
  rup_no     text,
  record_date date,
  status     text,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid,
  deleted_at timestamptz
);
alter table public.rup_records enable row level security;
create index if not exists rup_updated_idx on public.rup_records (updated_at);

create table if not exists public.pm_schedules (
  genset_id      text primary key references public.gensets(id) on delete cascade,
  interval_hours int,
  last_pm_hours  numeric,
  last_pm_date   date,
  data           jsonb not null default '{}'::jsonb,
  updated_at     timestamptz not null default now(),
  updated_by     uuid,
  deleted_at     timestamptz
);
alter table public.pm_schedules enable row level security;
create index if not exists pm_sched_updated_idx on public.pm_schedules (updated_at);

create table if not exists public.status_remarks (
  genset_id text primary key references public.gensets(id) on delete cascade,
  status    text,
  remarks   text,
  data      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid,
  deleted_at timestamptz
);
alter table public.status_remarks enable row level security;

create table if not exists public.repair_history (
  id          text primary key,
  genset_id   text not null references public.gensets(id) on delete cascade,
  repair_date date,
  status      text,
  cost        numeric,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now(),
  updated_by  uuid,
  deleted_at  timestamptz
);
alter table public.repair_history enable row level security;
create index if not exists repairs_genset_idx on public.repair_history (genset_id);
create index if not exists repairs_updated_idx on public.repair_history (updated_at);

create table if not exists public.hours_log (
  id           uuid primary key default gen_random_uuid(),
  genset_id    text not null references public.gensets(id) on delete cascade,
  reading_date date,
  hours        numeric,
  data         jsonb not null default '{}'::jsonb,
  updated_at   timestamptz not null default now(),
  updated_by   uuid,
  deleted_at   timestamptz
);
alter table public.hours_log enable row level security;
create index if not exists hours_genset_idx on public.hours_log (genset_id, reading_date);
create index if not exists hours_updated_idx on public.hours_log (updated_at);

create table if not exists public.fuel_log (
  id          uuid primary key default gen_random_uuid(),
  genset_id   text not null references public.gensets(id) on delete cascade,
  fuel_date   date,
  litres      numeric,
  meter_hours numeric,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now(),
  updated_by  uuid,
  deleted_at  timestamptz
);
alter table public.fuel_log enable row level security;
create index if not exists fuel_genset_idx on public.fuel_log (genset_id, fuel_date);
create index if not exists fuel_updated_idx on public.fuel_log (updated_at);

create table if not exists public.pm_service_log (
  id           text primary key,
  genset_id    text not null references public.gensets(id) on delete cascade,
  service_date date,
  service      text,
  hours        numeric,
  data         jsonb not null default '{}'::jsonb,
  updated_at   timestamptz not null default now(),
  updated_by   uuid,
  deleted_at   timestamptz
);
alter table public.pm_service_log enable row level security;
create index if not exists pm_service_genset_idx on public.pm_service_log (genset_id, service_date);
create index if not exists pm_service_updated_idx on public.pm_service_log (updated_at);

create table if not exists public.inspection_reports (
  id         text primary key,
  genset_id  text not null references public.gensets(id) on delete cascade,
  saved_at   timestamptz,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid,
  deleted_at timestamptz
);
alter table public.inspection_reports enable row level security;
create index if not exists insp_genset_idx on public.inspection_reports (genset_id);
create index if not exists insp_updated_idx on public.inspection_reports (updated_at);

create table if not exists public.spares (
  id         text primary key,
  name       text,
  qty        int,
  min_level  int,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid,
  deleted_at timestamptz
);
alter table public.spares enable row level security;
create index if not exists spares_updated_idx on public.spares (updated_at);

-- ----------------------------------------------------------------- triggers
-- gensets: derive key columns from data jsonb
create or replace function public.sync_genset_cols()
returns trigger language plpgsql as $$
declare h text := new.data->>'runningHours';
begin
  new.location := nullif(new.data->>'location', '');
  new.status := coalesce(nullif(new.data->>'status', ''), 'Operational');
  new.running_hours := case when h ~ '^-?\d+(\.\d+)?$' then h::numeric else null end;
  return new;
end $$;
drop trigger if exists gensets_sync_cols on public.gensets;
create trigger gensets_sync_cols before insert or update on public.gensets
  for each row execute function public.sync_genset_cols();

-- gensets: technician protected-field guard
create or replace function public.genset_protected_guard()
returns trigger language plpgsql as $$
begin
  if public.app_role() = 'technician' then
    if new.data->>'acquisitionCost' is distinct from old.data->>'acquisitionCost'
       or new.data->>'engineSerial' is distinct from old.data->>'engineSerial'
       or new.data->>'altKva' is distinct from old.data->>'altKva'
       or new.data->>'dateBooked' is distinct from old.data->>'dateBooked' then
      raise exception 'Protected genset field: Admin only' using errcode = '42501';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists gensets_protected_guard on public.gensets;
create trigger gensets_protected_guard before update on public.gensets
  for each row execute function public.genset_protected_guard();

-- spares: technician may adjust qty/min only, not rename
create or replace function public.spares_tech_guard()
returns trigger language plpgsql as $$
begin
  if public.app_role() = 'technician' and new.name is distinct from old.name then
    raise exception 'Spare rename: Admin only' using errcode = '42501';
  end if;
  return new;
end $$;
drop trigger if exists spares_tech_guard on public.spares;
create trigger spares_tech_guard before update on public.spares
  for each row execute function public.spares_tech_guard();

-- updated_at/updated_by + audit on every entity table
do $$
declare
  t record;
  pk text;
begin
  for t, pk in select * from (values
    ('gensets','id'), ('rup_records','genset_id'), ('pm_schedules','genset_id'),
    ('status_remarks','genset_id'), ('repair_history','id'), ('hours_log','id'),
    ('fuel_log','id'), ('pm_service_log','id'), ('inspection_reports','id'), ('spares','id')
  ) as v(tbl, pkcol) loop
    execute format('drop trigger if exists set_updated_trg on public.%I', t.tbl);
    execute format('create trigger set_updated_trg before insert or update on public.%I for each row execute function public.set_updated_at()', t.tbl);
    execute format('drop trigger if exists audit_trg on public.%I', t.tbl);
    execute format('create trigger audit_trg after insert or update or delete on public.%I for each row execute function public.audit_row(%L)', t.tbl, pk);
  end loop;
end $$;

-- ------------------------------------------------------------------- grants
grant select on public.gensets, public.rup_records, public.pm_schedules, public.status_remarks,
  public.repair_history, public.hours_log, public.fuel_log, public.pm_service_log,
  public.inspection_reports, public.spares to anon;
grant select, insert, update on public.gensets, public.rup_records, public.pm_schedules,
  public.status_remarks, public.repair_history, public.hours_log, public.fuel_log,
  public.pm_service_log, public.inspection_reports, public.spares to authenticated;
grant delete on public.gensets, public.rup_records, public.pm_schedules, public.status_remarks,
  public.repair_history, public.hours_log, public.fuel_log, public.pm_service_log,
  public.inspection_reports, public.spares to authenticated;
-- delete grants above are fenced by RLS policies below (admin-only policies for DELETE).
grant select on public.audit_log to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;

-- -------------------------------------------------------------------- RLS
-- profiles: own row, or admin everything
drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated
  using (user_id = auth.uid() or public.app_role() = 'admin');
drop policy if exists profiles_write_admin on public.profiles;
create policy profiles_write_admin on public.profiles for insert to authenticated
  with check (public.app_role() = 'admin');
drop policy if exists profiles_update_admin on public.profiles;
create policy profiles_update_admin on public.profiles for update to authenticated
  using (public.app_role() = 'admin') with check (public.app_role() = 'admin');

-- audit_log: read for authenticated; writes only via SECURITY DEFINER triggers
drop policy if exists audit_read on public.audit_log;
create policy audit_read on public.audit_log for select to authenticated using (true);

-- helper to (re)create standard policies per table is spelled out below.

-- gensets / rup / pm_schedules / status_remarks (structure tables)
drop policy if exists gensets_read on public.gensets;
create policy gensets_read on public.gensets for select to anon, authenticated using (true);
drop policy if exists gensets_write on public.gensets;
create policy gensets_write on public.gensets for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists gensets_upd on public.gensets;
create policy gensets_upd on public.gensets for update to authenticated
  using (public.app_role() in ('admin','technician')) with check (public.app_role() in ('admin','technician'));
drop policy if exists gensets_del_admin on public.gensets;
create policy gensets_del_admin on public.gensets for delete to authenticated
  using (public.app_role() = 'admin');

drop policy if exists rup_read on public.rup_records;
create policy rup_read on public.rup_records for select to anon, authenticated using (true);
drop policy if exists rup_write on public.rup_records;
create policy rup_write on public.rup_records for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists rup_upd on public.rup_records;
create policy rup_upd on public.rup_records for update to authenticated
  using (public.app_role() in ('admin','technician')) with check (public.app_role() in ('admin','technician'));
drop policy if exists rup_del_admin on public.rup_records;
create policy rup_del_admin on public.rup_records for delete to authenticated
  using (public.app_role() = 'admin');

drop policy if exists pms_read on public.pm_schedules;
create policy pms_read on public.pm_schedules for select to anon, authenticated using (true);
drop policy if exists pms_write on public.pm_schedules;
create policy pms_write on public.pm_schedules for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists pms_upd on public.pm_schedules;
create policy pms_upd on public.pm_schedules for update to authenticated
  using (public.app_role() in ('admin','technician')) with check (public.app_role() in ('admin','technician'));
drop policy if exists pms_del_admin on public.pm_schedules;
create policy pms_del_admin on public.pm_schedules for delete to authenticated
  using (public.app_role() = 'admin');

drop policy if exists sr_read on public.status_remarks;
create policy sr_read on public.status_remarks for select to anon, authenticated using (true);
drop policy if exists sr_write on public.status_remarks;
create policy sr_write on public.status_remarks for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists sr_upd on public.status_remarks;
create policy sr_upd on public.status_remarks for update to authenticated
  using (public.app_role() in ('admin','technician')) with check (public.app_role() in ('admin','technician'));
drop policy if exists sr_del_admin on public.status_remarks;
create policy sr_del_admin on public.status_remarks for delete to authenticated
  using (public.app_role() = 'admin');

-- append-only operational logs: technician insert + update-own, admin all
drop policy if exists hours_read on public.hours_log;
create policy hours_read on public.hours_log for select to anon, authenticated using (true);
drop policy if exists hours_ins on public.hours_log;
create policy hours_ins on public.hours_log for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists hours_upd_own on public.hours_log;
create policy hours_upd_own on public.hours_log for update to authenticated
  using (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()))
  with check (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()));
drop policy if exists hours_del_admin on public.hours_log;
create policy hours_del_admin on public.hours_log for delete to authenticated
  using (public.app_role() = 'admin');

drop policy if exists fuel_read on public.fuel_log;
create policy fuel_read on public.fuel_log for select to anon, authenticated using (true);
drop policy if exists fuel_ins on public.fuel_log;
create policy fuel_ins on public.fuel_log for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists fuel_upd_own on public.fuel_log;
create policy fuel_upd_own on public.fuel_log for update to authenticated
  using (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()))
  with check (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()));
drop policy if exists fuel_del_admin on public.fuel_log;
create policy fuel_del_admin on public.fuel_log for delete to authenticated
  using (public.app_role() = 'admin');

drop policy if exists pmlog_read on public.pm_service_log;
create policy pmlog_read on public.pm_service_log for select to anon, authenticated using (true);
drop policy if exists pmlog_ins on public.pm_service_log;
create policy pmlog_ins on public.pm_service_log for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists pmlog_upd_own on public.pm_service_log;
create policy pmlog_upd_own on public.pm_service_log for update to authenticated
  using (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()))
  with check (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()));
drop policy if exists pmlog_del_admin on public.pm_service_log;
create policy pmlog_del_admin on public.pm_service_log for delete to authenticated
  using (public.app_role() = 'admin');

drop policy if exists insp_read on public.inspection_reports;
create policy insp_read on public.inspection_reports for select to anon, authenticated using (true);
drop policy if exists insp_ins on public.inspection_reports;
create policy insp_ins on public.inspection_reports for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists insp_upd_own on public.inspection_reports;
create policy insp_upd_own on public.inspection_reports for update to authenticated
  using (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()))
  with check (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()));
drop policy if exists insp_del_admin on public.inspection_reports;
create policy insp_del_admin on public.inspection_reports for delete to authenticated
  using (public.app_role() = 'admin');

drop policy if exists rep_read on public.repair_history;
create policy rep_read on public.repair_history for select to anon, authenticated using (true);
drop policy if exists rep_ins on public.repair_history;
create policy rep_ins on public.repair_history for insert to authenticated
  with check (public.app_role() in ('admin','technician'));
drop policy if exists rep_upd_own on public.repair_history;
create policy rep_upd_own on public.repair_history for update to authenticated
  using (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()))
  with check (public.app_role() = 'admin' or (public.app_role() = 'technician' and updated_by = auth.uid()));
drop policy if exists rep_del_admin on public.repair_history;
create policy rep_del_admin on public.repair_history for delete to authenticated
  using (public.app_role() = 'admin');

-- spares: technician adjusts qty/min (rename blocked by trigger), admin creates/deletes
drop policy if exists spares_read on public.spares;
create policy spares_read on public.spares for select to anon, authenticated using (true);
drop policy if exists spares_ins_admin on public.spares;
create policy spares_ins_admin on public.spares for insert to authenticated
  with check (public.app_role() = 'admin');
drop policy if exists spares_upd on public.spares;
create policy spares_upd on public.spares for update to authenticated
  using (public.app_role() in ('admin','technician')) with check (public.app_role() in ('admin','technician'));
drop policy if exists spares_del_admin on public.spares;
create policy spares_del_admin on public.spares for delete to authenticated
  using (public.app_role() = 'admin');

-- ============================================================================
-- After creating Auth users (Authentication -> Users -> Add user), add profiles:
--   insert into public.profiles (user_id, display_name, role)
--   values ('<admin-auth-uuid>', 'Lory', 'admin');
--   insert into public.profiles (user_id, display_name, role)
--   values ('<tech-auth-uuid>', 'Juan Dela Cruz', 'technician');
-- Get UUIDs from Authentication -> Users (click the user) or SQL:
--   select id, email from auth.users;
-- ============================================================================
