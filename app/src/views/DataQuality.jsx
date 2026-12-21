import React from 'react';
import { computeStaleUnits } from '../utils/stale.js';

export default function DataQualityView({ data, pmSchedules, hoursLog, manualPmLog, inspectionReports, repairHistory, fuelLog, auditLog, setSelected, setView }) {
  const noHrs = data.filter(d => d.runningHours == null);
  const noSerial = data.filter(d => !d.engineSerial);
  const noKva = data.filter(d => !d.altKva);
  const noMaker = data.filter(d => !d.engineMaker || !d.engineModel);
  const noPm = data.filter(d => !pmSchedules[d.id]);
  const stale = computeStaleUnits(data, { hoursLog, pmSchedules, manualPmLog, inspectionReports, repairHistory, fuelLog, auditLog });
  const complete = data.filter(d => d.runningHours != null && d.engineSerial && d.altKva).length;
  const pct = data.length ? Math.round(complete / data.length * 100) : 0;
  const panel = (title, items, emptyMsg) => (
    <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 10, padding: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "var(--accent)", marginBottom: 8 }}>{title} ({items.length})</div>
      {items.length === 0 ? (<div style={{ fontSize: 12, color: "var(--muted)" }}>{emptyMsg}</div>) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {items.map((u, i) => (<button key={u.id + i} className="btn" onClick={() => { setSelected(u); setView("detail"); }} style={{ background: "#1e3a4a", color: "#4db8e8", padding: "3px 10px", fontSize: 11 }}>{u.id}</button>))}
        </div>)}
    </div>
  );
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: "var(--accent)", marginBottom: 6 }}>DATA QUALITY</div>
        <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>Fleet-record completeness at a glance. {complete} of {data.length} active units ({pct}%) have hours + serial + kVA recorded. Click a unit to open it. Counts exclude RUP units.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
          {panel("NO RUNNING-HOURS READING", noHrs, "All units have readings.")}
          {panel("NO PM SCHEDULE", noPm, "All units have PM schedules.")}
          {panel("STALE / MISSING HOURS LOG (>90 DAYS)", stale.map(x => x.d), "All hour logs are current.")}
          {panel("MISSING ENGINE SERIAL", noSerial, "None missing.")}
          {panel("MISSING kVA", noKva, "None missing.")}
          {panel("MISSING ENGINE MAKER/MODEL", noMaker, "None missing.")}
        </div>
        <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 14 }}>Tip: work this list top-down during the Phase-0 physical verification — every unit clicked here is one site visit.</p>
      </div>
    </div>
  );
}
