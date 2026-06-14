# FlowGenix

Landing page + waitlist for **FlowGenix** — AI automation for Portuguese companies.

Built with **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS v4**, and a
**Supabase (Postgres)** backed waitlist. The page is bilingual — **Portuguese
(default) / English**, switchable with the toggle in the header.

## Features

- Modern dark landing page: hero, solutions, how-it-works, FAQ, footer.
- 🇵🇹 / 🇬🇧 language toggle (Portuguese is the default).
- Waitlist form (name, email, company) posting to a server-side API route.
- Signups stored in Supabase Postgres via the secure `service_role` key
  (never exposed to the browser). Handles duplicate emails gracefully.
- Works locally even without Supabase configured (signups are logged, not stored).

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase credentials
npm run dev                  # http://localhost:3000
```

## Setting up the waitlist (Supabase)

1. Create a free project at [supabase.com](https://supabase.com).
2. In the dashboard go to **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates the
   `waitlist` table.
3. Go to **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **service_role** secret key → `SUPABASE_SERVICE_ROLE_KEY`
4. Put both in `.env.local` (see `.env.example`).

> ⚠️ The `service_role` key bypasses Row Level Security. It is only used
> server-side in `src/app/api/waitlist/route.ts` and must **never** be exposed
> to the browser or committed to git.

To view your signups: Supabase dashboard → **Table Editor → waitlist**.

## Deploying

The easiest path is [Vercel](https://vercel.com):

1. Push this repo to GitHub (already done if you're reading this there).
2. Import the repo in Vercel.
3. Add the two environment variables (`NEXT_PUBLIC_SUPABASE_URL`,
   `SUPABASE_SERVICE_ROLE_KEY`) in the Vercel project settings.
4. Deploy. Add your custom domain (e.g. `flowgenix.pt`) in Vercel.

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout + SEO metadata
│   ├── page.tsx                # Renders the landing page
│   ├── globals.css             # Tailwind v4 theme + animations
│   └── api/waitlist/route.ts   # POST endpoint -> Supabase insert
├── components/
│   ├── LandingPage.tsx         # All page sections + language toggle
│   ├── WaitlistForm.tsx        # Client-side form with states
│   └── Logo.tsx
└── lib/
    ├── i18n.ts                 # PT / EN translations
    └── supabase.ts             # Server-side Supabase client
supabase/schema.sql            # Waitlist table definition
```

## Customising

- **Copy / translations:** `src/lib/i18n.ts`
- **Colours / theme:** `@theme` block in `src/app/globals.css`
- **Contact email:** footer in `src/components/LandingPage.tsx`
