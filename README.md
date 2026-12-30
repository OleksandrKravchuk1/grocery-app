# Grabber

Grabber is a grocery delivery product: a mobile app, a website with an admin panel, and the API they share. Customers browse products, save favourites, place orders and follow the delivery.

## Structure

| Path | Package | What it is | Stack |
| --- | --- | --- | --- |
| `apps/mobile` | `@grabber/mobile` | iOS and Android app | Expo SDK 58, Expo Router, React Native 0.88, React 19.3 |
| `apps/api` | `@grabber/api` | REST API | NestJS 11, Prisma 6, PostgreSQL |
| `apps/web` | `@grabber/web` | Website and Payload CMS admin | Next.js 16, Payload CMS 3, Prisma 7, React 19.2 |

Supabase provides authentication, the PostgreSQL database and file storage. The repository uses pnpm workspaces and Turborepo.

The React and Prisma versions differ between apps on purpose. Do not align them: Expo SDK 58 requires React 19.3.0.

## Getting started

You need Node.js 22 or newer (CI uses 24) and pnpm 12.

```bash
pnpm install
```

Create the env files listed below, then start everything or a single app:

```bash
pnpm dev          # all apps
pnpm dev:mobile   # Expo dev server
pnpm dev:api      # http://localhost:3000
pnpm dev:web      # http://localhost:3001
```

For a local PostgreSQL and MinIO (S3) for the website, run `docker compose up -d` in `apps/web`.

## Environment variables

Env files are never committed. Each app reads its own.

**`apps/mobile/.env`**: everything prefixed with `EXPO_PUBLIC_` is bundled into the app and is public.

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_API_URL`
- `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `EXPO_PUBLIC_SUPPORT_EMAIL`: the address that the Support form writes to
- `ROLE_KEY` (secret, only for `src/scripts/seed.ts`)

**`apps/api/.env`**

- `DATABASE_URL` (secret)
- `DIRECT_URL` (secret)
- `SUPABASE_URL`
- `STRIPE_SECRET_KEY` (secret, use a `sk_test_` key for development)
- `STRIPE_WEBHOOK_SECRET` (secret, needed once the API has a public address: point a Stripe webhook for `payment_intent.succeeded` at `/payments/webhook`)
- `WEB_URL` (optional, where Stripe returns web customers, defaults to `http://localhost:3001`)
- `PORT` (optional, defaults to 3000)

**`apps/web/.env.local`**: see `apps/web/.env.example`.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_API_URL` (optional, defaults to `http://localhost:3000`)
- `DATABASE_URL` (secret)
- `PAYLOAD_SECRET` (secret)
- `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` (secret)
- `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`

Prisma migrations in `apps/web` read `DIRECT_URL` (secret) from `apps/web/.env`, not `.env.local`.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds the API and the website |
| `pnpm typecheck` | Generates the Prisma clients and checks types in every app |
| `pnpm lint` | Lints every app |
| `pnpm db:generate` | Generates the Prisma clients |

To run a script in one app: `pnpm --filter @grabber/web db:studio`.
