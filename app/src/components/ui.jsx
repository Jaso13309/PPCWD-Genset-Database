import React from 'react';
import { STATUS_COLORS } from '../utils/health.js';

    export const COLS = [
      { key: "id",           label: "Genset No."    },
      { key: "location",     label: "Location"      },
      { key: "engineMaker",  label: "Engine Maker"  },
      { key: "engineModel",  label: "Engine Model"  },
      { key: "engineSerial", label: "Engine Serial" },
      { key: "altVoltage",   label: "Voltage"       },
      { key: "altKva",       label: "kVA"           },
      { key: "altMaker",     label: "Alternator"    },
      { key: "runningHours", label: "Running Hours" },
      { key: "_unitStatus",  label: "Unit Status"   },
      { key: "_pm",          label: "PM Status"     },
      { key: "_repairs",     label: "Repairs"       },
    ];

    export const COLORS = ["#4db8e8","#818cf8","#34d399","#fb923c","#f472b6","#a3e635","#facc15","#60a5fa"];

    export const inputStyle = { background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 6, color: "var(--text)", padding: "8px 12px", width: "100%", fontSize: 13, outline: "none" };
    export const labelStyle = { fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4, display: "block" };

    export function HighlightMatch({ text, query }) {
      if (!query || !text) return React.createElement(React.Fragment, null, text || "ΓÇö");
      const q = query.toLowerCase();
      const str = String(text);
      const idx = str.toLowerCase().indexOf(q);
      if (idx === -1) return React.createElement(React.Fragment, null, str);
      return React.createElement(React.Fragment, null,
        str.slice(0, idx),
        React.createElement("mark", { style: { background: "#f5c51844", color: "#f5c518", borderRadius: 2, padding: "0 1px" } }, str.slice(idx, idx + q.length)),
        str.slice(idx + q.length)
      );
    }

    // Reusable ref callback for horizontal scroll overflow indicator
    export function scrollOverflowRef(el) {
      if (!el) return;
      const check = () => el.classList.toggle("has-overflow", el.scrollWidth > el.clientWidth + 4);
      check();
      new ResizeObserver(check).observe(el);
    }

    // ΓöÇΓöÇΓöÇ STATUS BADGE HELPER ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
    export function StatusBadge({ status }) {
      const s = status || "Operational";
      const color = STATUS_COLORS[s] || "#22c55e";
      const icon = s === "Under Repair" ? "≡ƒöº" : s === "Standby" ? "Γùî" : s === "Decommissioned" ? "Γ£ò" : "ΓùÅ";
      return React.createElement("span", {
        className: "badge",
        style: { background: color + "18", color, border: `1px solid ${color}44` }
      }, React.createElement("span", { style: { fontSize: 8 } }, icon), s);
    }

    // ΓöÇΓöÇΓöÇ VOLTAGE DISPLAY HELPER ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
    export function VoltageDisplay({ voltage }) {
      if (!voltage) return React.createElement("span", { style: { color: "var(--dim)" } }, "ΓÇö");
      const parts = String(voltage).split("/").map(function(v){ return v.trim(); }).filter(Boolean);
      if (parts.length === 1) {
        return React.createElement("span", { style: { fontWeight: 600 } }, parts[0] + "V");
      }
      const colors = ["#4db8e8", "#818cf8"];
      const bgs    = ["#0c1a2e", "#1e1b4b"];
      const children = [];
      parts.forEach(function(v, i) {
        children.push(React.createElement("span", {
          key: "v" + i,
          style: {
            background: bgs[i % bgs.length],
            color: colors[i % colors.length],
            border: "1px solid " + colors[i % colors.length] + "55",
            borderRadius: 4,
            padding: "1px 6px",
            fontSize: "0.85em",
            fontWeight: 700,
            letterSpacing: "0.5px",
            whiteSpace: "nowrap",
          }
        }, v + "V"));
        if (i < parts.length - 1) {
          children.push(React.createElement("span", {
            key: "sep" + i,
            style: { color: "var(--dim)", fontSize: "0.8em" }
          }, "/"));
        }
      });
      return React.createElement("span", {
        style: { display: "inline-flex", alignItems: "center", gap: 4 }
      }, children);
    }

    // Shared print-window styles (injected into popup windows for genset/PM reports)
