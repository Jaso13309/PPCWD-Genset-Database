import './index.css';
import './data/bakedData.js';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { getSnapshotInfo, restoreSnapshot } from './services/storage.js';

// Crash rescue screen (Phase 3b hardening): if a script error leaves #root empty,
// show recovery options instead of a blank page. Healthy mounts never trigger it.
let rescueShown = false;
function showRescue(reason) {
  if (rescueShown) return;
  rescueShown = true;
  const info = getSnapshotInfo();
  const el = document.createElement('div');
  el.id = 'ppcwd-rescue';
  el.style.cssText = 'position:fixed;inset:0;background:#0b1220;color:#e6eef8;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
  el.innerHTML = ''
    + '<div style="max-width:540px;background:#101b2e;border:1px solid #f5c51855;border-radius:14px;padding:28px;text-align:center">'
    + '<div style="font-size:15px;font-weight:800;letter-spacing:2px;color:#f5c518">PPCWD GENSET DATABASE</div>'
    + '<h2 style="margin:12px 0 8px;font-size:20px">The app could not start</h2>'
    + '<p style="font-size:13px;color:#9db4cc;line-height:1.5">Your saved data on this device is usually not lost. Try reloading first. If it keeps failing, restore the automatic hourly backup taken on this browser, or clear saved data to start again from the built-in snapshot (you can then re-import your JSON backup).</p>'
    + (reason ? '<p style="font-size:11px;color:#7d93ad;word-break:break-word">Last error: ' + String(reason).replace(/</g, '&lt;') + '</p>' : '')
    + '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">'
    + '<button id="rescue-reload" style="background:#f5c518;color:#111;border:none;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer">Reload page</button>'
    + (info ? '<button id="rescue-restore" style="background:#1e3a4a;color:#7dd3fc;border:1px solid #38bdf855;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer">Restore auto-backup (' + new Date(info.at).toLocaleString('en-PH') + ')</button>' : '')
    + '<button id="rescue-clear" style="background:transparent;color:#fca5a5;border:1px solid #ef444455;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer">Clear saved data &amp; reload</button>'
    + '</div></div>';
  document.body.appendChild(el);
  el.querySelector('#rescue-reload').addEventListener('click', () => location.reload());
  const rb = el.querySelector('#rescue-restore');
  if (rb) rb.addEventListener('click', () => { if (restoreSnapshot()) location.reload(); });
  el.querySelector('#rescue-clear').addEventListener('click', () => {
    if (!window.confirm('Clear ALL saved app data in this browser and start from the built-in snapshot? Export a JSON backup first if you have not already.')) return;
    Object.keys(localStorage).filter(k => k.startsWith('ppcwd_')).forEach(k => localStorage.removeItem(k));
    location.reload();
  });
}
function checkRoot() {
  const r = document.getElementById('root');
  if (r && r.childElementCount === 0) showRescue(window.__ppcwdLastErr || 'App failed to start (empty root).');
}
window.addEventListener('error', (e) => { window.__ppcwdLastErr = e.message || 'Script error'; setTimeout(checkRoot, 1200); });
window.addEventListener('unhandledrejection', (e) => { window.__ppcwdLastErr = String((e.reason && e.reason.message) || e.reason || 'Unhandled rejection'); setTimeout(checkRoot, 1200); });
setTimeout(checkRoot, 12000);

createRoot(document.getElementById('root')).render(<App />);
