-- ============================================================================
-- PPCWD Genset — Backfill normalized tables from the legacy single-row state
-- (public.ppcwd_state payload, id=1). Run AFTER 001_multiuser_sync_schema.sql
-- and AFTER creating profiles for your Auth users.
-- Idempotent: structure tables upsert; append-only logs dedupe on
-- (genset, date, value) so re-runs do not duplicate story entries.
-- ============================================================================

begin;

-- gensets ---------------------------------------------------------------
insert into public.gensets (id, location, status, running_hours, data)
select e->>'id',
       nullif(e->>'location', ''),
       coalesce(nullif(e->>'status', ''), 'Operational'),
       case when e->>'runningHours' ~ '^-?\d+(\.\d+)?$' then (e->>'runningHours')::numeric else null end,
       e
from public.ppcwd_state s, jsonb_array_elements(s.payload->'gensets') e
where s.id = 1 and nullif(e->>'id', '') is not null
on conflict (id) do update set data = excluded.data, deleted_at = null;

-- rup_records ------------------------------------------------------------
insert into public.rup_records (genset_id, rup_no, record_date, status, data)
select e.k,
       v->>'rupNo',
       case when v->>'date' ~ '^\d{4}-\d{2}-\d{2}' then (v->>'date')::date else null end,
       v->>'status',
       v
from public.ppcwd_state s, jsonb_each(s.payload->'rup') e(k, v)
where s.id = 1
  and exists (select 1 from public.gensets g where g.id = e.k)
on conflict (genset_id) do update set data = excluded.data, rup_no = excluded.rup_no,
  record_date = excluded.record_date, status = excluded.status, deleted_at = null;

-- pm_schedules -----------------------------------------------------------
insert into public.pm_schedules (genset_id, interval_hours, last_pm_hours, last_pm_date, data)
select e.k,
       case when v->>'intervalHours' ~ '^-?\d+$' then (v->>'intervalHours')::int else null end,
       case when v->>'lastPMHours' ~ '^-?\d+(\.\d+)?$' then (v->>'lastPMHours')::numeric else null end,
       case when v->>'lastPMDate' ~ '^\d{4}-\d{2}-\d{2}' then (v->>'lastPMDate')::date else null end,
       v
from public.ppcwd_state s, jsonb_each(s.payload->'pmSchedules') e(k, v)
where s.id = 1
  and exists (select 1 from public.gensets g where g.id = e.k)
on conflict (genset_id) do update set data = excluded.data, interval_hours = excluded.interval_hours,
  last_pm_hours = excluded.last_pm_hours, last_pm_date = excluded.last_pm_date, deleted_at = null;

-- status_remarks ---------------------------------------------------------
insert into public.status_remarks (genset_id, status, remarks, data)
select e.k, v->>'status', v->>'remarks', v
from public.ppcwd_state s, jsonb_each(s.payload->'statusRemarks') e(k, v)
where s.id = 1
  and exists (select 1 from public.gensets g where g.id = e.k)
on conflict (genset_id) do update set data = excluded.data, status = excluded.status,
  remarks = excluded.remarks, deleted_at = null;

-- repair_history ---------------------------------------------------------
insert into public.repair_history (id, genset_id, repair_date, status, cost, data)
select coalesce(nullif(elem->>'id', ''), 'legacy-' || e.k || '-' || rn::text),
       e.k,
       case when (elem->>'date') ~ '^\d{4}-\d{2}-\d{2}' then (elem->>'date')::date else null end,
       elem->>'status',
       case when replace(coalesce(elem->>'cost',''), ',', '') ~ '^-?\d+(\.\d+)?$'
            then replace(elem->>'cost', ',', '')::numeric else null end,
       elem
from public.ppcwd_state s,
     jsonb_each(s.payload->'repairHistory') e(k, v),
     lateral jsonb_array_elements(case when jsonb_typeof(e.v) = 'array' then e.v else jsonb_build_array(e.v) end)
       with ordinality as t(elem, rn)
where s.id = 1
  and exists (select 1 from public.gensets g where g.id = e.k)
on conflict (id) do nothing;

-- hours_log (append-only; dedupe by genset+date+hours) --------------------
insert into public.hours_log (genset_id, reading_date, hours, data)
select e.k,
       (elem->>'date')::date,
       case when elem->>'hours' ~ '^-?\d+(\.\d+)?$' then (elem->>'hours')::numeric else null end,
       elem
from public.ppcwd_state s,
     jsonb_each(s.payload->'hoursLog') e(k, v),
     lateral jsonb_array_elements(e.v) elem
where s.id = 1
  and (elem->>'date') ~ '^\d{4}-\d{2}-\d{2}'
  and exists (select 1 from public.gensets g where g.id = e.k)
  and not exists (
    select 1 from public.hours_log h
    where h.genset_id = e.k and h.reading_date = (elem->>'date')::date
      and h.hours is not distinct from case when elem->>'hours' ~ '^-?\d+(\.\d+)?$' then (elem->>'hours')::numeric else null end
  );

-- fuel_log (append-only; dedupe by genset+date+litres+meter_hours) -------
insert into public.fuel_log (genset_id, fuel_date, litres, meter_hours, data)
select e.k,
       (elem->>'date')::date,
       case when elem->>'litres' ~ '^-?\d+(\.\d+)?$' then (elem->>'litres')::numeric else null end,
       case when elem->>'hours' ~ '^-?\d+(\.\d+)?$' then (elem->>'hours')::numeric else null end,
       elem
from public.ppcwd_state s,
     jsonb_each(s.payload->'fuelLog') e(k, v),
     lateral jsonb_array_elements(case when jsonb_typeof(e.v) = 'array' then e.v else jsonb_build_array(e.v) end) elem
where s.id = 1
  and (elem->>'date') ~ '^\d{4}-\d{2}-\d{2}'
  and exists (select 1 from public.gensets g where g.id = e.k)
  and not exists (
    select 1 from public.fuel_log f
    where f.genset_id = e.k and f.fuel_date = (elem->>'date')::date
      and f.litres is not distinct from case when elem->>'litres' ~ '^-?\d+(\.\d+)?$' then (elem->>'litres')::numeric else null end
      and f.meter_hours is not distinct from case when elem->>'hours' ~ '^-?\d+(\.\d+)?$' then (elem->>'hours')::numeric else null end
  );

-- pm_service_log (legacy manual PM entries; id kept as text) -------------
insert into public.pm_service_log (id, genset_id, service_date, service, hours, data)
select coalesce(nullif(elem->>'id', ''), 'legacy-pm-' || e.k || '-' || rn::text),
       e.k,
       case when (elem->>'date') ~ '^\d{4}-\d{2}-\d{2}' then (elem->>'date')::date else null end,
       elem->>'service',
       case when elem->>'hours' ~ '^-?\d+(\.\d+)?$' then (elem->>'hours')::numeric else null end,
       elem
from public.ppcwd_state s,
     jsonb_each(s.payload->'manualPmLog') e(k, v),
     lateral jsonb_array_elements(case when jsonb_typeof(e.v) = 'array' then e.v else jsonb_build_array(e.v) end)
       with ordinality as t(elem, rn)
where s.id = 1
  and exists (select 1 from public.gensets g where g.id = e.k)
on conflict (id) do nothing;

-- inspection_reports (value may be array OR single object per unit) -------
insert into public.inspection_reports (id, genset_id, saved_at, data)
select coalesce(nullif(elem->>'id', ''), 'legacy-insp-' || e.k || '-' || rn::text),
       e.k,
       case when (elem->>'savedAt') ~ '^\d{4}-\d{2}-\d{2}T' then (elem->>'savedAt')::timestamptz else null end,
       elem
from public.ppcwd_state s,
     jsonb_each(s.payload->'inspectionReports') e(k, v),
     lateral (
       select elem, rn from jsonb_array_elements(e.v) with ordinality as t(elem, rn)
       where jsonb_typeof(e.v) = 'array'
       union all
       select e.v, 1 where jsonb_typeof(e.v) <> 'array'
     ) x(elem, rn)
where s.id = 1
  and exists (select 1 from public.gensets g where g.id = e.k)
on conflict (id) do nothing;

-- spares ------------------------------------------------------------------
insert into public.spares (id, name, qty, min_level, data)
select coalesce(nullif(elem->>'id', ''), 'legacy-spare-' || rn::text),
       elem->>'name',
       case when elem->>'qty' ~ '^-?\d+$' then (elem->>'qty')::int else null end,
       case when elem->>'min' ~ '^-?\d+$' then (elem->>'min')::int else null end,
       elem
from public.ppcwd_state s,
     jsonb_array_elements(s.payload->'spares') with ordinality as t(elem, rn)
where s.id = 1
on conflict (id) do update set data = excluded.data, name = excluded.name,
  qty = excluded.qty, min_level = excluded.min_level, deleted_at = null;

commit;
