// Auto-backup snapshot helpers (Phase 3b hardening).
// Pure functions over a Storage-like object so they are unit-testable.

export const SNAPSHOT_KEYS = [
  'ppcwd_data', 'ppcwd_hours', 'ppcwd_pm', 'ppcwd_repairs', 'ppcwd_insp',
  'ppcwd_manual_pm', 'ppcwd_fuel', 'ppcwd_rup', 'ppcwd_spares',
  'ppcwd_status_remarks', 'ppcwd_audit', 'ppcwd_config',
];
export const SNAPSHOT_KEY = 'ppcwd_snapshot_prev';
export const SNAPSHOT_AT_KEY = 'ppcwd_snapshot_at';
export const SNAPSHOT_INTERVAL_MS = 60 * 60 * 1000; // hourly, captured on edit (via __markDirty)

export function shouldSnapshot(lastAt, now = Date.now(), intervalMs = SNAPSHOT_INTERVAL_MS) {
  return !lastAt || (now - lastAt) >= intervalMs;
}

export function buildSnapshot(store, now = Date.now()) {
  const data = {};
  for (const k of SNAPSHOT_KEYS) {
    const v = store.getItem(k);
    if (v != null) data[k] = v;
  }
  return { at: now, data };
}

export function parseSnapshot(raw) {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw);
    return (o && o.data && typeof o.data === 'object') ? o : null;
  } catch { return null; }
}
