# Multi-User Sync Design — PPCWD Genset Fleet Monitoring

**Status:** Design for approval · **Date:** Dec 21, 2026 · **Scope:** Replace single-row JSON sync with
per-entity, offline-capable, multi-user sync. UI behavior and roles stay familiar:
Technician / Guest / Admin.

---

## 1. Problem today (verified in current build)

Current sync = one Supabase row (`ppcwd_state`, id=1) holding the entire dataset as JSONB.

- **Load:** every browser fetches the cloud row on open and *replaces* all collections with it
  ("server row is source of truth" hydration in `App.jsx`).
- **Save:** every edit saves to that browser's localStorage; it is pushed to the cloud **only if
  that browser holds an Admin Supabase session** (RLS rejects all other writes).
- **Consequences:**
  1. Technician edits are local-only and are **silently overwritten** on their next reload by
     cloud hydration (unsynced work loss).
  2. Concurrent Admin edits on two machines are **whole-dataset last-writer-wins** — the slower
     pusher clobbers the other's changes across *all* units.
  3. Offline Admin edits can likewise be overwritten on reconnect/reload.
  4. No per-user identity/audit server-side (audit log is per-browser localStorage).

## 2. Goals / Non-goals

**Goals**
- Every role's work syncs between machines, offline-first (field stations have poor connectivity).
- Concurrent edits to *different* units/entities never clobber each other.
- Same-entity concurrent edits resolve deterministically and visibly (audited, not silent).
- Server-side audit trail with real user identity; RLS enforces roles in Postgres.
- Minimal UI rewrite: keep current React state shapes; add a sync layer underneath.

**Non-goals (v1)**
- Field-level merge of the same record edited simultaneously in two places (entity-level is enough).
- Real-time cursors/presence. (Pull-on-open/focus/reconnect only.)
- Replacing Supabase hosting (design is portable to self-hosted Postgres/GovCloud later).

## 3. Identity & roles

Supabase Auth accounts for operational users; role stored in `public.profiles`:

| Role | Who | Can do |
|---|---|---|
| `admin` | Engineering lead(s) | Everything incl. deletes, genset master-data edits, spares config, user-visible settings |
| `technician` | Field technicians | Create/edit operational records: hours readings, fuel, inspections, repairs, PM completions, transfers, status/notes. **Cannot** delete units/records, cannot edit protected genset fields (acquisition cost, serial/kVA — see §6 trigger) |
| `viewer` (optional) | Auditors/management | Read-only authenticated access |
| `anon` (Guest link) | Anyone with the public link | Read-only fleet snapshot via anon SELECT (current behavior, policy decision §10) |

- Sign-in: email + password per person (ICT-provisioned). Technician *display name* comes from
  `profiles.display_name` (replaces free-text pilot names); the remembered-name dropdown becomes
  single-sign-in convenience only.
- Office-policy note: accounts must be ICT-approved identities on the approved host. No shared
  passwords; no personal accounts on office systems unless ICT explicitly allows pilot use.

## 4. Schema (normalized, PostgREST-friendly)

Every entity table gets: `updated_at timestamptz NOT NULL DEFAULT now()`,
`updated_by uuid REFERENCES auth.users`, `deleted_at timestamptz NULL` (tombstone),
and a DB trigger setting `updated_at = now()` on INSERT/UPDATE (server clock wins — no client skew).

| Table | PK | Key columns | Notes |
|---|---|---|---|
| `gensets` | `id text` (GS-xxx) | location, status, running_hours | Full record also in `data jsonb` during transition (§8) |
| `rup_records` | `genset_id text FK` | rup_no, date, status | 1:1 with gensets |
| `repair_history` | `id text` (legacy ids kept) | genset_id FK, date, status, cost numeric | `data jsonb` for description etc. |
| `pm_schedules` | `genset_id text FK` | interval_hours, last_pm_hours, last_pm_date | tier maps inside `data jsonb` |
| `hours_log` | `id uuid` **new** | genset_id FK, reading_date date, hours numeric | Append-only; legacy entries get UUIDs at migration |
| `fuel_log` | `id uuid` **new** | genset_id FK, date, litres, meter_hours | Append-only |
| `pm_service_log` | `id text/uuid` | genset_id FK, date, service, hours | (today's manual PM entries) |
| `inspection_reports` | `id text` (IR-…) | genset_id FK, saved_at | Append-only |
| `spares` | `id text` | name, qty, min_level | |
| `status_remarks` | `genset_id text FK` | status, remarks | Mirrors today's keyed map |
| `audit_log` | `id uuid` | actor_id, actor_name, role, action, entity, entity_id, detail jsonb, created_at | **Append-only, server-written** |
| `profiles` | `user_id uuid FK auth.users` | display_name, role | Role source for RLS |

Indexes: each table on `(updated_at)` for watermark pulls; FK indexes on `genset_id`.

## 5. Client sync engine (local-first)

State stays in React as today (arrays/maps keyed by id); a sync layer below persistence replaces
whole-collection saving:

1. **Outbox:** every mutation already flows through state setters → the persistence layer
   (`triggerSave` path today) now computes a **per-entity diff** against the last-synced snapshot
   kept in localStorage (`ppcwd_sync_base`), producing ops:
   `upsert(table, id, record, updated_at_client)` / `delete(table, id)` (tombstone).
   Ops persist in localStorage outbox (`ppcwd_outbox`) — survives reloads/offline.
2. **Push:** when online + authenticated, flush outbox in batches (debounced ~600 ms as today) via
   PostgREST upserts with `Prefer: return=minimal`. Server sets `updated_at`/`updated_by` via
   trigger + RLS check. Failures stay queued; indicator shows `Pending N`.
3. **Pull:** watermark per table (`last_pulled_at` per table in localStorage). On app start,
   window focus, `online` event, and manual **Sync now** button: fetch rows with
   `updated_at > watermark - overlap` (5-min overlap guards clock/boundary issues) **including
   tombstones**, merge into local state.
4. **Merge rules:**
   - Entity tables (gensets, pm_schedules, spares…): **row-level last-write-wins** by server
     `updated_at`; tombstone wins unless a strictly newer update exists.
   - Append-only logs (hours/fuel/inspections/pm_service/audit): **union by id** — never overwritten.
   - If a pulled row overwrites a *locally edited, unpushed* entity, keep the local op queued
     (it will win on push by its later server timestamp) and log a conflict entry to the Audit view.
5. **Status UX:** header chip replaces today's autosave indicator:
   `Synced HH:MM` / `Pending N…` / `Offline — will sync` / `Sync error (retry)`.
6. **Guest/anon:** pull-only (anon SELECT), no outbox.

### ID remediation (migration prerequisite)
`hours_log` and `fuel_log` entries currently have **no ids** (dedupe by date today).
At backfill, assign UUIDs and write them back into the migrated rows; legacy dedupe keys
(`genset+date+hours`) are used only to match during the one-time import. New entries always get
UUIDs client-side (`crypto.randomUUID()`).

## 6. RLS permission matrix

RLS enabled on all tables; policies per role (via `profiles.role` lookup function
`app_role()` returning the caller's role from `auth.uid()`):

| Table group | anon | viewer | technician | admin |
|---|---|---|---|---|
| gensets / rup / pm_schedules / status_remarks | SELECT | SELECT | SELECT, INSERT, UPDATE¹ | ALL |
| hours/fuel/pm_service/inspections/repairs | SELECT | SELECT | SELECT, INSERT, UPDATE² | ALL |
| spares | SELECT | SELECT | SELECT, UPDATE qty³ | ALL |
| audit_log | — | SELECT | INSERT (own actions), SELECT | SELECT |
| profiles | — | — | SELECT own | ALL |

¹ Technician UPDATE on `gensets` restricted by a `BEFORE UPDATE` trigger: protected columns
(`acquisition_cost`, `engine_serial`, `alt_kva`, `date_booked`) may only change when
`app_role() = 'admin'`; violations raise an exception the client surfaces as a toast.
² Technicians may correct their own log entries within the same day; older corrections need Admin
(simpler v1: technicians UPDATE own rows only — `updated_by = auth.uid()` policy).
³ Spares qty adjustments by technicians; creating/deleting items is Admin.

Deletes are soft (`deleted_at`) for sync propagation; hard delete = Admin-only RPC if ever needed.

## 7. Audit

Every push batch writes `audit_log` rows **server-side via trigger** on the entity tables
(actor from `auth.uid()`, action = INSERT/UPDATE/DELETE, entity id, changed columns listed).
Client local audit continues to work offline and syncs as its own append-only table when online.
Result: one tamper-evident trail across machines (today's per-browser logs merge by union).

## 8. Migration plan (strangler, no big-bang)

1. **Schema deploy:** create tables + RLS + triggers alongside existing `ppcwd_state`
   (kept untouched as fallback).
2. **Backfill:** one-time script reads `ppcwd_state.payload`, writes all tables (UUID assignment
   for hours/fuel), verifies counts per collection vs payload (57 gensets, 30 PM schedules, …).
3. **Shadow validation:** new client build pulls both sources on a test machine, compares
   rendered fleet/DQ counts (parity gate: same numbers as today).
4. **Client engine behind flag:** `VITE_SYNC_ENGINE=entities` (env at build) switches persistence
   from whole-row to outbox/diff sync; JSON-row push disabled in this mode to avoid double-writes.
5. **Accounts:** ICT/Admin creates Auth users + profiles; pilot with 2 technician accounts.
6. **Cutover:** default flag on for production; monitor sync errors/audit for 1 week;
   then freeze `ppcwd_state` (read-only) and remove JSON-row push code in a follow-up release.

Rollback at every step: flag off → previous behavior (JSON row + localStorage) intact.

## 9. Testing plan

- **Unit:** diff/outbox logic, merge rules (LWW, tombstone, union-by-id), snapshot guard.
- **RLS tests (SQL/curl):** anon write denied (401), technician delete denied, technician
  protected-column update denied, admin all allowed — scripted with real JWTs per role.
- **Two-device script (acceptance):**
  1. Technician A logs reading offline (airplane mode) → queued.
  2. Admin on Machine B edits same unit's note → syncs.
  3. A reconnects → reading pushes, note pull merges — **both changes present**.
  4. Admin deletes a test repair → tombstone propagates, record disappears on A after pull.
  5. Guest (anon) sees final state on open; audit log shows actors/timestamps on both machines.
- **Regression:** existing QA checklist (views, prints, DQ counts) on the new engine.

## 10. Decisions needed (from Engineering/ICT)

1. **Accounts:** ICT-provisioned per-person emails? (recommended) vs shared site accounts?
2. **Guest access:** keep public read-only link (anon SELECT), or require viewer logins?
3. **Technician scope:** operational logs only (recommended), or also genset master-data edits?
4. **Hosting:** stay on hosted Supabase for pilot, or migrate Postgres to approved GovCloud/on-prem
   (schema/RLS are portable; only connection config changes)?
5. **Offline expectation:** stations with multi-day offline periods — outbox design supports it;
   confirm no shorter sync SLA is required.

## 11. Alternatives considered

- **Keep JSON row + smarter merge (diff per entity client-side, push whole row):** rejected —
  whole-row writes remain last-writer-wins at the row level; two admins still clobber each other.
- **CRDT libraries (Automerge/Yjs):** powerful but heavy for this team size and Supabase-hosted
  context; per-entity LWW + append-only union covers our conflict shapes (different units/people,
  rare same-record collisions) at a fraction of the complexity.
- **Sync frameworks (PowerSync/Replicache):** credible accelerators — evaluate only if in-house
  engine slips; vendor/hosting implications need ICT review either way.

## 12. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Migration mismatch (counts drift) | Backfill verification gate; keep `ppcwd_state` read-only fallback |
| Clock skew across machines | Server-side `updated_at` via trigger; pull overlap window |
| Offline edits overwritten | Outbox persists locally; merge never discards queued ops silently — conflicts audited |
| RLS misconfiguration exposes writes | Scripted RLS tests per role before cutover; anon write test already proven pattern (401) |
| Scope creep in client refactor | Diff-based engine under existing state shapes; no UI rewrite in this phase |
