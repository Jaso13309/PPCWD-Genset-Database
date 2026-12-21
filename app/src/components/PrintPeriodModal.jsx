import React from 'react';
import { inputStyle, labelStyle } from './ui.jsx';

    export const PRINT_CSS_SHARED = `
      body { font-family: Arial, sans-serif; font-size: 11px; margin: 20px; color: #000; }
      h1 { font-size: 15px; margin: 0; }
      h2 { font-size: 12px; color: #555; margin: 4px 0 14px; }
      .hdr { text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 16px; }
      table { width: 100%; border-collapse: collapse; }
      th { background: #1a3a5c; color: #fff; padding: 6px 8px; text-align: left; font-size: 10px; }
      td { padding: 5px 8px; border-bottom: 1px solid #ddd; font-size: 10px; }
      tr:nth-child(even) { background: #f5f5f5; }
      .ft { margin-top: 20px; font-size: 9px; color: #777; border-top: 1px solid #ccc; padding-top: 6px; }
      @media print { body { margin: 8px; } }
    `;

    // ── PRINT PERIOD PICKER — proper component so hooks are legal ────────────
    export function PrintPeriodModal({ unit, repairs: baseRepairs, onClose, onPrint }) {
      const isGlobal = !unit;
      const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

      const allDates = (baseRepairs || []).map(r => r.date).filter(Boolean).sort();
      const years = [...new Set(allDates.map(d => d.slice(0, 4)))].sort((a, b) => b - a);

      const [pMode,  setPMode]  = React.useState("all");
      const [pYear,  setPYear]  = React.useState(years[0] || String(new Date().getFullYear()));
      const [pMonth, setPMonth] = React.useState("01");

      const filtered = React.useMemo(() => {
        if (pMode === "all")   return baseRepairs;
        if (pMode === "year")  return baseRepairs.filter(r => r.date && r.date.startsWith(pYear));
        if (pMode === "month") return baseRepairs.filter(r => r.date && r.date.startsWith(`${pYear}-${pMonth}`));
        return baseRepairs;
      }, [pMode, pYear, pMonth, baseRepairs]);

      const periodLabel =
        pMode === "all"   ? "All Records" :
        pMode === "year"  ? `Year ${pYear}` :
        `${MONTH_NAMES[parseInt(pMonth, 10) - 1]} ${pYear}`;

      const totalCostFiltered = filtered.reduce((s, r) => s + (parseFloat(r.cost) || 0), 0);
      const btnBase = { border: "none", cursor: "pointer", borderRadius: 6, fontFamily: "'Courier New', monospace", fontSize: 11, padding: "7px 16px", fontWeight: 700, transition: "all .15s" };

      return (
        <div onClick={onClose}
          style={{ position: "fixed", inset: 0, zIndex: 9999, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()}
            style={{ background: "#071828", border: "1px solid #1e3a4a", borderRadius: 16, width: "100%", maxWidth: 480, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.85)" }}>

            {/* Header */}
            <div style={{ padding: "18px 24px 14px", background: "#06101e", borderBottom: "1px solid #1e3a4a", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#f59e0b", letterSpacing: 1 }}>🖨 PRINT REPAIR HISTORY</div>
                <div style={{ fontSize: 10, color: "#475569", marginTop: 3 }}>
                  {isGlobal ? "Global Repair Log" : `Unit: ${unit.id} — ${unit.location}`}
                </div>
              </div>
              <div onClick={onClose}
                style={{ width: 24, height: 24, borderRadius: "50%", background: "#0a1220", border: "1px solid #1e3a4a", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 12 }}>✕</div>
            </div>

            {/* Body */}
            <div style={{ padding: "20px 24px" }}>

              {/* Period mode selector */}
              <div style={{ fontSize: 9, color: "#475569", letterSpacing: 1.5, fontWeight: 700, marginBottom: 10 }}>SELECT COVERAGE PERIOD</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
                {[
                  { key: "all",   label: "📋 ALL RECORDS" },
                  { key: "year",  label: "📅 BY YEAR" },
                  { key: "month", label: "🗓 BY MONTH" },
                ].map(opt => (
                  <button key={opt.key} onClick={() => setPMode(opt.key)}
                    style={{ ...btnBase, flex: 1,
                      background: pMode === opt.key ? "#f59e0b" : "#0a1220",
                      color:      pMode === opt.key ? "#000"    : "#64748b",
                      border:     pMode === opt.key ? "1px solid #f59e0b" : "1px solid #1e3a4a" }}>
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Year selector */}
              {(pMode === "year" || pMode === "month") && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 9, color: "#475569", letterSpacing: 1.5, fontWeight: 700, marginBottom: 8 }}>YEAR</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {years.length > 0 ? years.map(y => (
                      <button key={y} onClick={() => setPYear(y)}
                        style={{ ...btnBase, padding: "5px 14px",
                          background: pYear === y ? "#1a3a5c" : "#0a1220",
                          color:      pYear === y ? "#4db8e8" : "#475569",
                          border:     pYear === y ? "1px solid #4db8e8" : "1px solid #1e3a4a" }}>
                        {y}
                      </button>
                    )) : (
                      <input type="number" value={pYear} min="2000" max="2099"
                        onChange={e => setPYear(e.target.value)}
                        style={{ background: "#0a1220", border: "1px solid #1e3a4a", borderRadius: 6, color: "#e2e8f0", padding: "6px 10px", fontSize: 12, fontFamily: "'Courier New', monospace", width: 100, outline: "none" }} />
                    )}
                  </div>
                </div>
              )}

              {/* Month selector */}
              {pMode === "month" && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 9, color: "#475569", letterSpacing: 1.5, fontWeight: 700, marginBottom: 8 }}>MONTH</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6 }}>
                    {MONTH_NAMES.map((m, i) => {
                      const mm = String(i + 1).padStart(2, "0");
                      const hasRecords = (baseRepairs || []).some(r => r.date && r.date.startsWith(`${pYear}-${mm}`));
                      return (
                        <button key={mm} onClick={() => { if (hasRecords) setPMonth(mm); }}
                          style={{ ...btnBase, padding: "5px 4px", fontSize: 10,
                            background: pMonth === mm ? "#2d1a00" : "#0a1220",
                            color:      pMonth === mm ? "#f59e0b" : hasRecords ? "#64748b" : "#1e293b",
                            border:     pMonth === mm ? "1px solid #f59e0b" : hasRecords ? "1px solid #1e3a4a" : "1px solid #0f1a28",
                            opacity:    hasRecords ? 1 : 0.38, cursor: hasRecords ? "pointer" : "default" }}>
                          {m.slice(0, 3).toUpperCase()}
                        </button>
                      );
                    })}
                  </div>
                  {!(baseRepairs || []).some(r => r.date && r.date.startsWith(`${pYear}-${pMonth}`)) && (
                    <div style={{ fontSize: 10, color: "#ef4444", marginTop: 8 }}>⚠ No records for {MONTH_NAMES[parseInt(pMonth, 10) - 1]} {pYear}</div>
                  )}
                </div>
              )}

              {/* Preview strip */}
              <div style={{ background: "#040c18", border: "1px solid #1e3a4a", borderRadius: 8, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 9, color: "#334155", letterSpacing: 1.5, marginBottom: 4 }}>COVERAGE PERIOD</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>{periodLabel}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 9, color: "#334155", letterSpacing: 1.5, marginBottom: 4 }}>RECORDS TO PRINT</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: filtered.length > 0 ? "#4db8e8" : "#ef4444" }}>
                    {filtered.length} record{filtered.length !== 1 ? "s" : ""}
                    {totalCostFiltered > 0 && (
                      <span style={{ fontSize: 10, color: "#f59e0b", marginLeft: 8 }}>
                        ₱{totalCostFiltered.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  disabled={filtered.length === 0}
                  onClick={() => onPrint(unit, filtered, periodLabel)}
                  style={{ ...btnBase, flex: 1, background: filtered.length > 0 ? "#f59e0b" : "#1e293b",
                    color: filtered.length > 0 ? "#000" : "#475569", fontSize: 12, padding: "10px 0",
                    opacity: filtered.length > 0 ? 1 : 0.5, cursor: filtered.length > 0 ? "pointer" : "not-allowed" }}>
                  🖨 PRINT {periodLabel.toUpperCase()}
                </button>
                <button onClick={onClose}
                  style={{ ...btnBase, background: "transparent", color: "#475569", border: "1px solid #1e3a4a", padding: "10px 18px" }}>
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // ── Standalone data loader ───────────────────────────────────────────
