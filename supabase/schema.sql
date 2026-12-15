-- PPCWD Genset Database — Supabase schema
-- Run this once in the Supabase SQL Editor (see SUPABASE_SETUP.md).
-- Design: one shared state row (id = 1) holding the whole app payload as JSONB
-- (same shape as the app's JSON backup: gensets, rup, repairHistory, pmSchedules,
-- hoursLog, manualPmLog, inspectionReports, statusRemarks, techList, fuelLog, spares).
--
-- Security model (enforced by Postgres, cannot be bypassed from the browser):
--   * SELECT: anyone (anon + authenticated) may read — the dataset is already public in the repo.
--   * INSERT/UPDATE/DELETE: only `authenticated` users.
--   * The ONLY user you create in Supabase Auth is the Admin, so only the Admin can write.
--     Technician/Engineer/Manager/Auditor never get Supabase accounts; they stay view-only.

create table if not exists public.ppcwd_state (
  id          int primary key check (id = 1),
  payload     jsonb not null,
  updated_at  timestamptz not null default now(),
  updated_by  uuid
);

alter table public.ppcwd_state enable row level security;

-- Table privileges (required on new Supabase projects — RLS policies alone are not enough)
grant select on public.ppcwd_state to anon;
grant select, insert, update, delete on public.ppcwd_state to authenticated;
grant select, insert, update, delete on public.ppcwd_state to service_role;

drop policy if exists "ppcwd public read" on public.ppcwd_state;
create policy "ppcwd public read"
  on public.ppcwd_state
  for select
  to anon, authenticated
  using (true);

drop policy if exists "ppcwd admin insert" on public.ppcwd_state;
create policy "ppcwd admin insert"
  on public.ppcwd_state
  for insert
  to authenticated
  with check (auth.role() = 'authenticated');

drop policy if exists "ppcwd admin update" on public.ppcwd_state;
create policy "ppcwd admin update"
  on public.ppcwd_state
  for update
  to authenticated
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "ppcwd admin delete" on public.ppcwd_state;
create policy "ppcwd admin delete"
  on public.ppcwd_state
  for delete
  to authenticated
  using (auth.role() = 'authenticated');
