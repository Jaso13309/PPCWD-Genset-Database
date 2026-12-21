// Status/cost/health helpers extracted from the pilot monolith (Phase 3).
    export const REPAIR_TYPE_COLORS = {
      "Preventive Maintenance": { color: "#22c55e", bg: "#052e16" },
      "Corrective Repair":      { color: "#f59e0b", bg: "#2d1a00" },
      "Emergency Repair":       { color: "#ef4444", bg: "#3b0a0a" },
      "Overhaul":               { color: "#818cf8", bg: "#1e1b4b" },
      "Other":                  { color: "#64748b", bg: "#1e293b" },
    };

    export const STATUS_OPTS   = ["Operational","Under Repair","Decommissioned"];
    export const STATUS_COLORS = { "Operational":"#22c55e", "Under Repair":"#ef4444", "Decommissioned":"#64748b" };

    export const HOUR_THRESHOLDS = { low: 5000, medium: 20000, high: 35000 };
    try { const __cfg = JSON.parse(localStorage.getItem("ppcwd_config") || "null"); if (__cfg && __cfg.hours) { HOUR_THRESHOLDS.low = +__cfg.hours.low || HOUR_THRESHOLDS.low; HOUR_THRESHOLDS.medium = +__cfg.hours.medium || HOUR_THRESHOLDS.medium; HOUR_THRESHOLDS.high = +__cfg.hours.high || HOUR_THRESHOLDS.high; } } catch {}

    export function getHourStatus(hours) {
      if (hours === null || hours === undefined) return { label: "No Data", color: "#64748b", bg: "#1e293b" };
      if (hours >= HOUR_THRESHOLDS.high)   return { label: "Critical",  color: "#ef4444", bg: "#3b0a0a" };
      if (hours >= HOUR_THRESHOLDS.medium) return { label: "High",      color: "#f59e0b", bg: "#2d1a00" };
      if (hours >= HOUR_THRESHOLDS.low)    return { label: "Moderate",  color: "#22c55e", bg: "#052e16" };
      return                                      { label: "Low",       color: "#4db8e8", bg: "#0c1a2e" };
    }

    // Health score: 0–100. Factors: running hours (40pts), repairs (30pts),
    //   critical repair types (20pts), unit status (10pts), PM compliance (20pts).
    // pmStatus is the result of getPmStatus() — pass null if unavailable.
    export function calculateHealthScore(unit, repairs, pmStatus) {
      let score = 100;

      // ① Running hours penalty (max -40)
      if (unit.runningHours === null)                                score -= 10;
      else if (unit.runningHours >= HOUR_THRESHOLDS.high)           score -= 40;
      else if (unit.runningHours >= HOUR_THRESHOLDS.medium)         score -= 25;
      else if (unit.runningHours >= HOUR_THRESHOLDS.low)            score -= 10;

      // ② Repair frequency penalty (max -30)
      if (repairs && repairs.length >= 5)                            score -= 30;
      else if (repairs && repairs.length >= 3)                       score -= 20;
      else if (repairs && repairs.length >= 1)                       score -= 10;

      // ③ Corrective/Emergency repair penalty (max -20)
      const crit = repairs ? repairs.filter(r =>
        r.type === "Corrective Repair" || r.type === "Emergency Repair").length : 0;
      if (crit >= 3)                                                 score -= 20;
      else if (crit >= 1)                                            score -= 10;

      // ④ Unit operational status penalty (max -10 / zeroed)
      if (unit.status === "Under Repair")                            score -= 10;
      else if (unit.status === "Decommissioned")                     return 0;

      // ⑤ PM compliance penalty (max -20) — only applied when PM is scheduled
      if (pmStatus) {
        if      (pmStatus.label === "OVERDUE")   score -= 20;
        else if (pmStatus.label === "DUE SOON")  score -= 12;
        else if (pmStatus.label === "UPCOMING")  score -= 5;
        // "OK" → no penalty
      }

      return Math.max(0, score);
    }

    export function getHealthColor(score) {
      if (score >= 80) return { label: "Excellent", color: "#22c55e", bg: "#052e16" };
      if (score >= 60) return { label: "Good",      color: "#4db8e8", bg: "#0c1a2e" };
      if (score >= 40) return { label: "Fair",      color: "#f59e0b", bg: "#2d1a00" };
      return                  { label: "Poor",      color: "#ef4444", bg: "#3b0a0a" };
    }

    export function calculateTotalCost(repairs) {
      if (!repairs || repairs.length === 0) return 0;
      return repairs.reduce((sum, r) => sum + (parseFloat(r.cost) || 0), 0);
    }

    export function calculateCostPerHour(unit, repairs) {
      if (!unit.runningHours || unit.runningHours === 0) return 0;
      return (calculateTotalCost(repairs) / unit.runningHours).toFixed(2);
    }

    // Table column definitions (key = data field; _ prefix = computed/virtual)
