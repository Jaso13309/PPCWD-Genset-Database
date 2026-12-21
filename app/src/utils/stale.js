// Data Quality "stale / missing hours" logic, extracted from the pilot monolith
// (Phase 3 structure refactor). Pure function — unit-tested in tests/stale.test.js.
// A unit is stale when its most recent dated activity is >90 days ago (or none):
// hours-log entries, PM schedule dates, manual PM service dates, inspections,
// repairs, fuel entries, and audit-log edits all count as activity.

const AUDIT_ACTS = ["EDIT UNIT", "ADD UNIT", "HOURS READING", "TRANSFER", "FUEL LOG", "QUICK INSPECTION", "ADD REPAIR", "EDIT REPAIR", "DELETE REPAIR"];
const ISO_RE = /^\d{4}-\d{2}-\d{2}/;

export function computeStaleUnits(data, ctx = {}) {
  const {
    hoursLog = {},
    pmSchedules = {},
    manualPmLog,
    inspectionReports,
    repairHistory,
    fuelLog,
    auditLog,
  } = ctx || {};

  return (data || []).map(d => {
    const log = hoursLog[d.id] || [];
    const logLast = log.length ? log.map(e => e.date).sort().slice(-1)[0] : null;
    const pmS = pmSchedules[d.id] || {};
    const pmDates = [pmS.lastPMDate, ...Object.values(pmS.lastPMDatePerTier || {})].filter(Boolean);
    const pmLast = pmDates.length ? pmDates.sort().slice(-1)[0] : null;
    const mpl = (manualPmLog && Array.isArray(manualPmLog[d.id]))
      ? manualPmLog[d.id].map(e => String(ISO_RE.test(e.date || "") ? e.date : "").slice(0, 10)).filter(Boolean)
      : [];
    const inspRaw = inspectionReports
      ? (Array.isArray(inspectionReports[d.id])
        ? inspectionReports[d.id]
        : (inspectionReports[d.id]
          ? [inspectionReports[d.id]]
          : (Array.isArray(inspectionReports) ? inspectionReports.filter(r => r.gensetId === d.id || r.unitId === d.id) : [])))
      : [];
    const insp = inspRaw.map(e => String(e.savedAt || e.createdAt || (ISO_RE.test(e.date || "") ? e.date : "")).slice(0, 10)).filter(Boolean);
    const rep = (repairHistory && Array.isArray(repairHistory[d.id]))
      ? repairHistory[d.id].map(e => String(e.dateCompleted || (ISO_RE.test(e.date || "") ? e.date : "")).slice(0, 10)).filter(Boolean)
      : [];
    const fuel = (fuelLog && Array.isArray(fuelLog[d.id]))
      ? fuelLog[d.id].map(e => String(ISO_RE.test(e.date || "") ? e.date : "").slice(0, 10)).filter(Boolean)
      : [];
    const audit = (Array.isArray(auditLog))
      ? auditLog.filter(e => AUDIT_ACTS.includes(e.action) && e.detail && (String(e.detail) === d.id || String(e.detail).startsWith(d.id + " ") || String(e.detail).startsWith(d.id + ":")))
        .map(e => String(e.at || "").slice(0, 10)).filter(Boolean)
      : [];
    const last = [logLast, pmLast, ...mpl, ...insp, ...rep, ...fuel, ...audit].filter(Boolean).sort().slice(-1)[0] || null;
    const days = last ? Math.floor((Date.now() - new Date(last)) / 86400000) : null;
    return { d, last, days };
  }).filter(x => x.days === null || x.days > 90);
}
