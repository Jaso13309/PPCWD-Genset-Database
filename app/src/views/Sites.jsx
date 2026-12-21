import React from 'react';
import { HOUR_THRESHOLDS } from '../utils/health.js';

export default function SitesView({ data, pmSchedules, getPmStatus, setFilterLocation, setView }) {
  const bySite = {};
  data.forEach(d => { const loc = (d.location || "").trim() || "UNASSIGNED"; (bySite[loc] = bySite[loc] || []).push(d); });
  const sites = Object.entries(bySite).map(([loc, units]) => {
    const kva = units.reduce((s, u) => { const n = parseFloat(u.altKva); return s + (isNaN(n) ? 0 : n); }, 0);
    return {
      loc, units, kva,
      pmOver: units.filter(u => pmSchedules[u.id] && getPmStatus(u.id, u.runningHours)?.urgent).length,
      noPm: units.filter(u => !pmSchedules[u.id]).length,
      crit: units.filter(u => u.runningHours != null && u.runningHours >= HOUR_THRESHOLDS.high).length,
      under: units.filter(u => u.status === "Under Repair").length,
      noRead: units.filter(u => u.runningHours == null).length,
    };
  }).sort((a, b) => b.units.length - a.units.length);
  const chip = (label, n, color) => n > 0 ? (<span style={{ background: "var(--bg3)", border: "1px solid " + color + "55", color, borderRadius: 20, padding: "2px 9px", fontSize: 11, fontWeight: 700 }}>{n} {label}</span>) : null;
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 6 }}>SITES — WHERE THE FLEET IS</div>
      <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>{sites.length} sites · {data.length} active units · RUP units excluded. Click VIEW UNITS to filter the fleet list to a site. Site names are shown exactly as recorded (variants are flagged in Data Quality).</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 14 }}>
        {sites.map(s => (
          <div key={s.loc} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>{s.loc}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10 }}>{s.units.length} units · {Math.round(s.kva).toLocaleString()} kVA installed</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
              {chip("PM OVERDUE/DUE SOON", s.pmOver, "#ef4444")}
              {chip("NO PM SCHEDULE", s.noPm, "#f59e0b")}
              {chip("CRITICAL HRS", s.crit, "#ef4444")}
              {chip("UNDER REPAIR", s.under, "#ef4444")}
              {chip("NO READING", s.noRead, "#f59e0b")}
              {s.pmOver === 0 && s.noPm === 0 && s.crit === 0 && s.under === 0 && s.noRead === 0 && (<span style={{ background: "var(--bg3)", border: "1px solid #22c55e55", color: "#22c55e", borderRadius: 20, padding: "2px 9px", fontSize: 11, fontWeight: 700 }}>HEALTHY</span>)}
            </div>
            <button className="btn" onClick={() => { setFilterLocation(s.loc === "UNASSIGNED" ? "ALL" : s.loc); setView("table"); }} style={{ background: "#1e3a4a", color: "#4db8e8", padding: "5px 12px", fontSize: 11 }}>VIEW UNITS</button>
          </div>
        ))}
      </div>
    </div>
  );
}
