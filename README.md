# PPCWD Genset Database

Puerto Princesa City Water District — Generator Set (Genset) Management Database.
Tracks maintenance, running hours, and PM schedules for generator sets.

## Run locally

Open `index.html` in a browser, or serve the folder:

```powershell
npx serve .
```

This is a single-file standalone build (React embedded); no build step required.

> Internal tool — the page sets `noindex, nofollow` and no-store cache headers.

## Access levels

Only the password-gated **Admin** can add, edit, delete or modify records; all
other roles (Technician, Engineer, Manager, Auditor) are view-only.

## Supabase (server-enforced Admin writes)

Schema, seed data and a step-by-step setup guide are in
[`SUPABASE_SETUP.md`](SUPABASE_SETUP.md) and [`supabase/`](supabase/).
The app’s Supabase layer activates once `window.__PPCWD_SUPABASE__` in
`index.html` is filled in; until then it runs in local mode.
