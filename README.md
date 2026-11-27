# AI Investment Web

An interactive web-and-spokes map of the entire AI industry, built for
[aiinvestmentweb.com](https://aiinvestmentweb.com).

A central **Artificial Intelligence** node radiates spokes to 14 layers of
the AI stack — chips, manufacturing, memory, networking, cloud, energy,
foundation models, data, developer tools, enterprise software, consumer AI,
robotics, healthcare and cybersecurity — with **127 companies** webbed to
their layer and cross-linked to their suppliers, customers, partners and
competitors. Click any point on the web to explore it.

**Educational only — nothing on this site is financial advice.**

## Features

- **The Web** (`/`) — full-screen interactive graph: pan, zoom, hover to
  trace a node's connections, click for a detail panel with the company's
  role in the stack, its connections, and an "investment angle".
- **Investment Strategies** (`/strategies`) — the web grouped into themes
  (picks & shovels, the power bottleneck, model makers, data moats, applied
  AI, physical AI, consumer distribution), each listing its member
  companies, which link back onto the web.
- **Search & filter** — search by company name or ticker; filter the web
  by layer.
- **Accounts** — email + password sign-up/sign-in with a display username
  (Supabase Auth, same pattern as Marpo).
- **Your own web** — signed-in users can add their own companies (name,
  ticker or Private, layer, description, connections) and keep personal
  notes on any node. User entries are marked with a white dot.

## Tech

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Supabase
(`@supabase/ssr`), mirroring the conventions of the `marpo-hosted` codebase.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
```

The site works fully with **no configuration**: the graph and all seed
data are bundled client-side, and user companies/notes fall back to
`localStorage`.

## Enabling accounts (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. In the project's SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql)
   (creates `profiles`, `user_companies`, `user_notes`, all with
   row-level security, plus the sign-up profile trigger).
3. Copy `.env.example` to `.env.local` and fill in
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from
   Project Settings → API.
4. In Supabase Auth settings, add your site's `/auth/callback` URL to the
   redirect allow-list so confirmation emails land correctly.

## Extending the data

All seed data lives in typed files:

- `lib/data/categories.ts` — the layers of the stack (and the data model).
- `lib/data/companies.ts` — the companies and the investment themes.

Add a company object with `links` (ids of related companies) and it appears
on the web, in search, and in its layer automatically. Themes are defined
at the bottom of `companies.ts` by category ids plus individual companies.

## Going live (checklist)

- [ ] Create the Supabase project and run `supabase/schema.sql`
- [ ] Create the GitHub repo and push this code
- [ ] Create the Vercel project, set the two `NEXT_PUBLIC_SUPABASE_*`
      env vars, deploy
- [ ] Point `aiinvestmentweb.com` DNS at Vercel and add the domain in
      Vercel project settings
- [ ] Add the production `/auth/callback` URL in Supabase Auth settings
