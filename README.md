# Emmanuel Nwankwo, Portfolio

Next.js (App Router) portfolio with a private **project management dashboard** at `/admin`, backed by Supabase (database, image storage and authentication). Hosted on Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional, see "Dashboard setup"
npm run dev                  # http://localhost:3000
```

Without Supabase keys the site runs from the built-in projects in `data/site.js`, and `/admin` shows setup steps.

## Dashboard setup (one time)

1. Create a project at supabase.com.
2. SQL editor: run `supabase/schema.sql`, then `supabase/seed.sql` (loads the current projects).
3. Authentication → Users: add the owner's email and password. Authentication → Sign In / Providers: turn **off** "Allow new users to sign up".
4. SQL editor: `insert into admins (email) values ('owner@email.com');`
5. Project Settings → API: copy the URL and anon key into `.env.local` **and** Vercel → Settings → Environment Variables as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Redeploy.

Then sign in at `/admin` to add, edit or delete projects, upload a cover image, set the status (Planned, In progress, Completed), and mark projects as featured (home page) or hidden. Changes go live immediately.

Security: row-level security lets anyone read published projects, but only emails in the `admins` table can write projects or upload images.

## Editing copy

Text that isn't a project (hero, services, FAQ, about, contact) lives in `data/site.js`. The portrait is `public/portrait.jpg`; the CV is in `public/`.

## Structure

```
app/(site)/          Public pages: home, /work, /work/[slug], /about
app/admin/           Dashboard: login, project list, new/edit forms, server actions
components/          UI (Header, Footer, WorkCard, Cover, SiteEffects, …)
components/admin/    Dashboard UI (ProjectForm, LoginForm, Gate, …)
lib/projects.js      Reads projects from Supabase, falls back to data/site.js
lib/supabase/        Supabase clients (public, server/session, browser)
supabase/            schema.sql and seed.sql
proxy.js             Refreshes the admin session cookie
```

Projects without an image get a generated cover that matches the subject (graph, time series, matrix, pipeline).
