// Supabase auth + shared-state sync (RLS enforced server-side; see supabase/schema.sql).
    // ── Supabase (server-side auth + shared data) ─────────────────────────
    // Active only when window.__PPCWD_SUPABASE__ has url + anonKey. When inactive the
    // app behaves exactly as before (baked-in/localStorage data; Admin sign-in fails closed).
    // When active: everyone reads the shared ppcwd_state row (RLS SELECT for anon),
    // but writes are accepted by RLS only from an authenticated user — and the only
    // Supabase Auth user that exists is the Admin. Browser tampering cannot bypass RLS.
    export function __sbConfigured() { var c = window.__PPCWD_SUPABASE__ || {}; return !!(c.url && c.anonKey); }
    export function __sbSession() { try { return JSON.parse(localStorage.getItem("ppcwd_supabase_session") || "null"); } catch (e) { return null; } }
    export function __sbSaveSession(s) { try { if (s) localStorage.setItem("ppcwd_supabase_session", JSON.stringify(s)); else localStorage.removeItem("ppcwd_supabase_session"); } catch (e) {} }
    export async function __sbAuthToken(body) {
      var c = window.__PPCWD_SUPABASE__;
      var gt = (body && body.grant_type) || "password";
      var r = await fetch(c.url.replace(/\/$/, "") + "/auth/v1/token?grant_type=" + encodeURIComponent(gt), { method: "POST", headers: { "apikey": c.anonKey, "Content-Type": "application/json" }, body: JSON.stringify(body) });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok || !d.access_token) throw new Error("auth failed " + r.status + (d.msg ? ": " + d.msg : d.error_code ? ": " + d.error_code : ""));
      var s = { access_token: d.access_token, refresh_token: d.refresh_token || "", expires_at: d.expires_at || (Math.floor(Date.now() / 1000) + (d.expires_in || 3600)), user_email: (d.user && d.user.email) || "", user_id: (d.user && d.user.id) || "" };
      __sbSaveSession(s); return s;
    }
    export async function __sbSignIn(email, password) { return __sbAuthToken({ email: email, password: password, grant_type: "password" }); }
    export async function __sbRefresh() { var s = __sbSession(); if (!s || !s.refresh_token) return null; try { return await __sbAuthToken({ grant_type: "refresh_token", refresh_token: s.refresh_token }); } catch (e) { __sbSaveSession(null); return null; } }
    export async function __sbAccessToken() { var s = __sbSession(); if (!s) return null; if (!s.expires_at || s.expires_at * 1000 < Date.now() + 60000) { var n = await __sbRefresh(); return n ? n.access_token : null; } return s.access_token; }
    export async function __sbLoadState() {
      var c = window.__PPCWD_SUPABASE__; var s = __sbSession();
      var r = await fetch(c.url.replace(/\/$/, "") + "/rest/v1/ppcwd_state?select=payload,updated_at&id=eq.1", { headers: { "apikey": c.anonKey, "Authorization": "Bearer " + (s ? s.access_token : c.anonKey) } });
      if (!r.ok) throw new Error("load failed " + r.status);
      var rows = await r.json();
      return (rows && rows[0] && rows[0].payload) ? rows[0].payload : null;
    }
    export async function __sbSaveState(payload) {
      var c = window.__PPCWD_SUPABASE__; var tok = await __sbAccessToken(); if (!tok) return false;
      var s = __sbSession();
      var body = { id: 1, payload: payload, updated_at: new Date().toISOString(), updated_by: (s && s.user_id) || null };
      var r = await fetch(c.url.replace(/\/$/, "") + "/rest/v1/ppcwd_state", { method: "POST", headers: { "apikey": c.anonKey, "Authorization": "Bearer " + tok, "Content-Type": "application/json", "Prefer": "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(body) });
      if (r.status === 401 || r.status === 403) { var n = await __sbRefresh(); if (n) return __sbSaveState(payload); }
      return r.ok;
    }
    export async function __sbResetPasswordForEmail(email, redirectTo) {
      var c = window.__PPCWD_SUPABASE__;
      var url = c.url.replace(/\/$/, "") + "/auth/v1/recover" + (redirectTo ? "?redirect_to=" + encodeURIComponent(redirectTo) : "");
      var r = await fetch(url, { method: "POST", headers: { "apikey": c.anonKey, "Content-Type": "application/json" }, body: JSON.stringify({ email: email }) });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok) throw new Error("reset request failed " + r.status + (d.msg ? ": " + d.msg : d.error_code ? ": " + d.error_code : ""));
      return true;
    }
    export function __sbParseRecoveryFromUrl() {
      try {
        var hash = (window.location.hash || "").replace(/^#/, "");
        var hp = new URLSearchParams(hash);
        if (hp.get("access_token") && hp.get("type") === "recovery") return { access_token: hp.get("access_token"), refresh_token: hp.get("refresh_token") || "" };
        var qp = new URLSearchParams(window.location.search || "");
        if (qp.get("token_hash") && qp.get("type") === "recovery") return { token_hash: qp.get("token_hash") };
        return null;
      } catch (e) { return null; }
    }
    export async function __sbVerifyRecoveryToken(tokenHash) {
      var c = window.__PPCWD_SUPABASE__;
      var r = await fetch(c.url.replace(/\/$/, "") + "/auth/v1/verify?token_hash=" + encodeURIComponent(tokenHash) + "&type=recovery", { headers: { "apikey": c.anonKey } });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok || !d.access_token) throw new Error("verify failed " + r.status + (d.msg ? ": " + d.msg : d.error_code ? ": " + d.error_code : ""));
      return d;
    }
    export async function __sbUpdatePassword(accessToken, password) {
      var c = window.__PPCWD_SUPABASE__;
      var r = await fetch(c.url.replace(/\/$/, "") + "/auth/v1/user", { method: "PUT", headers: { "apikey": c.anonKey, "Authorization": "Bearer " + accessToken, "Content-Type": "application/json" }, body: JSON.stringify({ password: password }) });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok) throw new Error("password update failed " + r.status + (d.msg ? ": " + d.msg : d.error_code ? ": " + d.error_code : ""));
      return d;
    }
    export async function __sbSignOut() { var s = __sbSession(); __sbSaveSession(null); if (!s || !__sbConfigured()) return; try { var c = window.__PPCWD_SUPABASE__; await fetch(c.url.replace(/\/$/, "") + "/auth/v1/logout", { method: "POST", headers: { "apikey": c.anonKey, "Authorization": "Bearer " + s.access_token } }); } catch (e) {} }
