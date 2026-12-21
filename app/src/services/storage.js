import React, { useState } from 'react';
import { shouldSnapshot, buildSnapshot, parseSnapshot, SNAPSHOT_KEY, SNAPSHOT_AT_KEY } from '../utils/snapshot.js';

export function __roUi(init){var r=useState(init);var raw=r[1];var w=React.useCallback(function(v){if(window.__PPCWD_VIEW_ONLY__&&typeof v!=="function"&&v)return;return raw(v);},[raw]);return[r[0],w];}
export function __roData(init){var r=useState(init);var raw=r[1];var w=React.useCallback(function(v){if(window.__PPCWD_VIEW_ONLY__&&window.__roLocked)return;return raw(v);},[raw]);return[r[0],w];}

    export function __ppcwdBase() { return String((window.__PPCWD_DATA__ || {}).exportDate || ""); }
    export function __loadStore(lsKey, embKey, fallback) {
      var emb = window.__PPCWD_DATA__;
      var embHas = !!(emb && emb[embKey] !== undefined && emb[embKey] !== null);
      var useLocal = !embHas;
      if (embHas) {
        try { useLocal = localStorage.getItem("ppcwd_dirty") === "1" && localStorage.getItem("ppcwd_base") === __ppcwdBase(); }
        catch (e) { useLocal = false; }
      }
      if (useLocal) { try { var s = localStorage.getItem(lsKey); if (s) return JSON.parse(s); } catch (e) {} }
      return embHas ? emb[embKey] : fallback;
    }
    // Manual PM entries: one array per unit. Entries are the same if they share an id, or date+hours+service+JO.
    export function __pmKey(e) { e = e || {}; return (e.id != null && e.id !== "") ? "i" + e.id : [e.date, e.hours, e.service || e.description, e.jo || e.jobOrderNo].join("|"); }
    // Safety net: also pull in any manual PM entries still sitting in THIS browser's saved copy,
    // so a baked-in file or a failed import can never hide service history that was already saved here.
    export function __recoverManual(base) {
      var out = {}; Object.keys(base || {}).forEach(function (k) { out[k] = Array.isArray(base[k]) ? base[k].slice() : []; });
      try {
        var raw = localStorage.getItem("ppcwd_manual_pm"); var ls = raw ? JSON.parse(raw) : null;
        if (ls && typeof ls === "object") Object.keys(ls).forEach(function (k) {
          if (!Array.isArray(ls[k])) return;
          var cur = out[k] || (out[k] = []); var seen = {}; cur.forEach(function (e) { seen[__pmKey(e)] = 1; });
          ls[k].forEach(function (e) { if (e && typeof e === "object" && !seen[__pmKey(e)]) { cur.push(e); seen[__pmKey(e)] = 1; } });
        });
      } catch (e) {}
      return out;
    }
    export function __markDirty() {
      try { localStorage.setItem("ppcwd_base", __ppcwdBase()); localStorage.setItem("ppcwd_dirty", "1"); } catch (e) {}
      // Hourly auto-backup snapshot (Phase 3b hardening): keep a restorable copy of
      // the main collections in this browser, refreshed at most once per hour on edit.
      try {
        const now = Date.now();
        const last = parseInt(localStorage.getItem(SNAPSHOT_AT_KEY) || "0", 10) || 0;
        if (shouldSnapshot(last, now)) {
          localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(buildSnapshot(localStorage, now)));
          localStorage.setItem(SNAPSHOT_AT_KEY, String(now));
        }
      } catch (e) {}
    }
    export function getSnapshotInfo() {
      try { const s = parseSnapshot(localStorage.getItem(SNAPSHOT_KEY)); return s ? { at: s.at, keys: Object.keys(s.data || {}).length } : null; } catch (e) { return null; }
    }
    export function restoreSnapshot() {
      try {
        const s = parseSnapshot(localStorage.getItem(SNAPSHOT_KEY));
        if (!s) return false;
        Object.entries(s.data || {}).forEach(([k, v]) => localStorage.setItem(k, v));
        return true;
      } catch (e) { return false; }
    }
