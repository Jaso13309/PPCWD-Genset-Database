# Supabase setup — server-enforced Admin-only writes

The app already contains the Supabase data layer. It stays **dormant** (local mode:
baked-in data only; Admin sign-in fails closed) until `window.__PPCWD_SUPABASE__` in
`index.html` is filled in. Once active:

- Every browser loads the shared `ppcwd_state` row from Supabase on startup
  (server is the source of truth — edits sync across browsers/devices).
- Only a browser signed in to **Supabase Auth as the Admin** can write.
  Postgres Row-Level Security rejects writes from anyone else, so tampering
  with browser localStorage/DevTools cannot grant edit access.
- Technician signs in locally and can log operational records (writes stay on that
  browser; deletes are Admin-only). Guest is view-only.

## One-time setup (about 10 minutes)

1. Create a project at <https://supabase.com> (free tier is enough).
2. **SQL Editor → New query:** paste all of [`supabase/schema.sql`](supabase/schema.sql) and Run.
   Creates `ppcwd_state` with RLS: public read, authenticated-only write.
3. **SQL Editor → New query:** paste all of [`supabase/seed.sql`](supabase/seed.sql) and Run.
   Loads your 2026-12-15 backup (57 gensets) as the initial shared state.
4. **Authentication → Users → Add user:** create the single **Admin** account
   (email + a strong password, “Auto Confirm User” on). Do not create accounts
   for Technician/Engineer/etc.
5. **Project Settings → API:** copy the **Project URL** and the **anon/public key**.
   ⚠️ Never share the `service_role` key — it bypasses RLS entirely.
6. Inject the Project URL and anon key into `index.html`
   (`window.__PPCWD_SUPABASE__`) yourself in your own environment. Never share
   the Admin password with anyone — enter it only in the Supabase dashboard
   and the app's own Admin sign-in screen. Then test the Admin sign-in +
   a remote save/read cycle, and redeploy.

## Notes

- Use a long, unique Supabase Admin password: a public login endpoint can be
  brute-forced, and Supabase rate-limits auth attempts. There is no local
  PIN fallback — if cloud auth is not configured, Admin sign-in fails closed.
- Data volume is tiny (~110 KB JSON row) — far inside Supabase free limits.
- Until step 6 is done, nothing changes for users: the site keeps working in
  local mode with the baked-in 2026-12-15 backup.
