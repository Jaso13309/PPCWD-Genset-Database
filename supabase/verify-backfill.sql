-- ============================================================================
-- PPCWD Genset — Verify backfill counts (payload vs normalized tables)
-- Run after 002_backfill_from_state.sql. Payload counts should match table
-- counts (gensets/rup/pm/status_remarks/spares exact; logs >= payload is OK
-- only if a re-run dedupe window differed — investigate any mismatch).
-- ============================================================================

with src as (select payload p from public.ppcwd_state where id = 1)
select 'gensets' as collection,
       (select jsonb_array_length(p->'gensets') from src) as payload_count,
       (select count(*) from public.gensets where deleted_at is null) as table_count
union all
select 'rup_records',
       (select count(*) from src, jsonb_each(p->'rup')),
       (select count(*) from public.rup_records where deleted_at is null)
union all
select 'pm_schedules',
       (select count(*) from src, jsonb_each(p->'pmSchedules')),
       (select count(*) from public.pm_schedules where deleted_at is null)
union all
select 'status_remarks',
       (select count(*) from src, jsonb_each(p->'statusRemarks')),
       (select count(*) from public.status_remarks where deleted_at is null)
union all
select 'repair_history',
       (select coalesce(sum(jsonb_array_length(case when jsonb_typeof(value) = 'array' then value else jsonb_build_array(value) end)), 0) from src, jsonb_each(p->'repairHistory')),
       (select count(*) from public.repair_history where deleted_at is null)
union all
select 'hours_log',
       (select coalesce(sum(jsonb_array_length(value)), 0) from src, jsonb_each(p->'hoursLog')),
       (select count(*) from public.hours_log where deleted_at is null)
union all
select 'fuel_log',
       (select coalesce(sum(jsonb_array_length(case when jsonb_typeof(value) = 'array' then value else jsonb_build_array(value) end)), 0) from src, jsonb_each(p->'fuelLog')),
       (select count(*) from public.fuel_log where deleted_at is null)
union all
select 'pm_service_log',
       (select coalesce(sum(jsonb_array_length(case when jsonb_typeof(value) = 'array' then value else jsonb_build_array(value) end)), 0) from src, jsonb_each(p->'manualPmLog')),
       (select count(*) from public.pm_service_log where deleted_at is null)
union all
select 'inspection_reports',
       (select coalesce(sum(case when jsonb_typeof(value) = 'array' then jsonb_array_length(value) else 1 end), 0) from src, jsonb_each(p->'inspectionReports')),
       (select count(*) from public.inspection_reports where deleted_at is null)
union all
select 'spares',
       (select jsonb_array_length(p->'spares') from src),
       (select count(*) from public.spares where deleted_at is null);

-- Orphan check: child rows whose genset was skipped during backfill (expect 0)
select 'orphan_repair_history' as check_name, count(*) as orphans
  from public.repair_history r left join public.gensets g on g.id = r.genset_id where g.id is null
union all
select 'orphan_hours_log', count(*) from public.hours_log h left join public.gensets g on g.id = h.genset_id where g.id is null
union all
select 'orphan_fuel_log', count(*) from public.fuel_log f left join public.gensets g on g.id = f.genset_id where g.id is null
union all
select 'orphan_pm_service_log', count(*) from public.pm_service_log m left join public.gensets g on g.id = m.genset_id where g.id is null
union all
select 'orphan_inspections', count(*) from public.inspection_reports i left join public.gensets g on g.id = i.genset_id where g.id is null;
