# CookNest

A premium mobile-first home cooking platform where users can book a trusted cook within 20 minutes who arrives at their home and cooks fresh food in their kitchen. Serving Electronic City, Bengaluru.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/cooknest run dev` — run the frontend (port 23837)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, TailwindCSS, shadcn/ui, framer-motion, wouter routing
- Backend: Express 5, in-memory data (Supabase handles real persistence on the client)
- Auth: Supabase Magic Link (email OTP, passwordless)
- Realtime: Supabase Realtime subscriptions
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle for API server)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for API contract
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — generated Zod schemas for server validation (do not edit)
- `artifacts/cooknest/src/` — React frontend
- `artifacts/cooknest/src/lib/supabase.ts` — Supabase client
- `artifacts/cooknest/src/lib/auth.ts` — Auth helpers
- `artifacts/api-server/src/routes/` — Express API route handlers
- `lib/db/src/schema/` — Drizzle ORM schema (not used; Supabase handles DB)

## Architecture decisions

- Supabase handles all auth (Magic Link), real-time updates, and production data. The Express API server provides a typed REST layer with static/demo data for dishes, pricing, and subscriptions.
- Cook visibility is gated: no cook details shown pre-payment. Only after payment+assignment does the customer see cook name, photo, rating, and ETA.
- Pricing auto-detects dish complexity (Basic/Standard/Complex) — highest complexity dish in a selection determines the price tier.
- Duration tiers (1hr/2hr/3hr) map to approximate serving capacity (1/2/3 persons) — users pick time, not person count.
- Arrival confirmation requires double confirmation: cook marks "Arrived" AND customer taps "Confirm Arrival". Cooking timer starts only after both.

## Product

- Landing page with "Book a Cook in 20 Minutes" hero
- Email magic link authentication (passwordless)
- Multi-step booking flow: cuisine → dishes → duration → timing → preferences → pricing
- Dynamic pricing based on dish complexity and session duration
- UPI (7483958445@axl) and COD payment options
- Live tracking with status progression: Assigned → On The Way → Arrived → Arrival Confirmed → Cooking → Completed
- Cook dashboard for accepting/rejecting bookings and toggling availability
- Admin panel for managing bookings and cooks
- Subscription plans (Starter, Home Chef, Premium Family)

## User preferences

- Target: Electronic City, Bengaluru
- Brand: Orange (#FF6B00), dark backgrounds, white content — Zomato/Swiggy-level premium UX
- Mobile-first responsive design
- No emojis in the UI

## Gotchas

- Supabase env vars are VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (VITE_ prefix required for Vite frontend access)
- The `dishes/popular` route must be registered BEFORE `dishes/:id` in Express to avoid the literal "popular" being matched as an ID param
- After OpenAPI spec changes, always run `pnpm --filter @workspace/api-spec run codegen` before building

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- Supabase project: https://rftmhxbcewxhwfrcpfkd.supabase.co
