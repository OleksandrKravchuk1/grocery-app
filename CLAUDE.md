# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Grabber is a grocery delivery product in a pnpm + Turborepo monorepo. `README.md` covers setup and the environment variables of each app. The READMEs inside `apps/*` are untouched framework templates; ignore them.

| Path | Package | Stack |
| --- | --- | --- |
| `apps/mobile` | `@grabber/mobile` | Expo SDK 58, Expo Router, React Native 0.88, React 19.3 |
| `apps/api` | `@grabber/api` | NestJS 11, Prisma 6 |
| `apps/web` | `@grabber/web` | Next.js 16, Payload CMS 3, Prisma 7, React 19.2, Tailwind 4 |

React and Prisma versions differ between apps on purpose (Expo SDK 58 requires React 19.3.0). Do not align them.

## Commands

Use pnpm 12 and Node 22+. Run from the repo root:

```bash
pnpm dev:api        # http://localhost:3000
pnpm dev:web        # http://localhost:3001, Payload admin at /admin
pnpm dev:mobile     # Expo dev server
pnpm typecheck      # generates Prisma clients, then checks every app
pnpm lint           # ESLint in api and mobile, Biome in web
pnpm build          # api and web
pnpm db:generate    # Prisma clients only

pnpm --filter @grabber/web <script>    # any script in one app
```

- CI blocks on `pnpm typecheck` and `pnpm build --filter=@grabber/api`. Lint does not block: api and web carry old lint errors.
- Formatting: `format` script in api (Prettier, single quotes) and web (Biome).
- There are no tests yet. Only `apps/api` has a runner (Jest, `src/**/*.spec.ts`); a single file runs with `pnpm --filter @grabber/api exec jest src/orders/orders.service.spec.ts`. `test:e2e` points to a config that does not exist. API code imports through `src/...`, which the Jest config does not map, so the first spec that loads such a file needs a `moduleNameMapper`.
- `docker compose up -d` in `apps/web` starts a local PostgreSQL and MinIO.
- New dependencies that need install scripts must be allowed in `allowBuilds` in `pnpm-workspace.yaml`.

## Architecture

### Data flow

Mobile and web sign in directly against Supabase Auth, then call the Nest API with the Supabase access token as a bearer token. Each client has one axios instance (`src/api/client.ts`) that attaches the token. The API verifies it against Supabase's JWKS (`src/auth/jwt.strategy.ts`); routes opt in with `@UseGuards(SupabaseAuthGuard)` and read `req.user.userId`.

Exceptions that skip the API:

- Mobile sign-up upserts `profiles` through the Supabase client.
- Payload admin reads and writes the database directly and uploads media to S3-compatible storage.

Carts exist only on the client: AsyncStorage through `CartContext` on mobile, localStorage mirrored in the React Query cache through `useCart` on web.

### One database, three schema definitions

The API, Payload and the web Prisma schema all describe the same PostgreSQL tables. A table change usually has to be made in each place:

- `apps/web/src/collections/*`: Payload collections, which define the admin's view of the tables.
- `apps/api/prisma/schema.prisma`: snake_case models matching Payload's tables, including its internal `payload_*` tables. It has no migrations. `deliveries` is defined only here.
- `apps/web/prisma/schema.prisma`: PascalCase models with `@map`, holding the only migrations. Its client is generated into `src/generated/prisma` and wrapped by `src/lib/prisma.ts`, but no feature uses it: web features get data from the API.

`DATABASE_URL` and `DIRECT_URL` may point at the hosted Supabase database. Check before running `db:push`, `db:migrate` or `db:reset`.

### API contracts

- Responses are raw Prisma rows: snake_case keys, plural relation names (`order_items`, `products`, `media`), and `Decimal` values serialized as strings. Clients convert them, for example in `mapProduct`, and build image URLs from `media.filename` and the public Supabase `products` bucket.
- Request bodies are camelCase DTOs. The global `ValidationPipe` uses `forbidNonWhitelisted`, so any field missing from the DTO fails the request with a 400.
- `GET /products` returns 20 items by default and at most 100 (`take`). Filtering its result on the client only covers that page; use the `search` and `categoryId` params.
- Errors go through `AllExceptionsFilter`, which returns `{ success: false, statusCode, message, path, timestamp }`.

### Payments

`POST /orders` prices the order from the database and saves it as `awaiting_payment`, which `GET /orders` hides. `src/payments` then creates a Stripe payment for the stored total: a PaymentSheet on mobile, a Checkout page on web. The order starts only in `OrdersService.markPaid`, after `PaymentsService` has checked with Stripe that this order was paid in full (from the client's `confirm` call or the webhook). Never call `markPaid` or trust an amount based on client input alone.

### Orders and delivery tracking

Delivery is simulated. `OrdersService.markPaid` starts the order and creates its delivery in one transaction, then `DeliveriesService.startSimulation` moves them through `pending → processing → shipped → delivered` with in-memory timers, so an API restart leaves active orders stuck. `orders.status` and `deliveries.status` must be updated together. Both clients poll `GET /deliveries/:orderId/status` every 3 seconds until delivery. Restaurant and user coordinates are hardcoded in the API.

### Client structure

Both clients keep route files thin and put the code in `src/features/<feature>/` (`components`, `hooks`, `services`, `types` and so on), with React Query for server state and TanStack Form with Zod for forms.

**Web**

- `src/app/(app)` is the site and `src/app/(payload)` is the CMS. Each has its own root layout.
- Feature services that call the API are `"use server"` modules, because `src/api/client.ts` reads the session from cookies. Do not import that client in client components; call the services from hooks instead.
- Supabase has separate browser (`lib/supabase/client.ts`) and server (`lib/supabase/server.ts`) clients.
- React Query keys live in `src/constants/queryKeys.ts`.

**Mobile**

- Routes are in `app/`, outside `src/`. HTTP calls are in `features/*/api`, with logic on top in `features/*/services`.
- `@/*` resolves to both `src/*` and the app root, so `@/src/api/client` and `@/api/client` are the same file. Most code uses `@/src/...`.
- Take colors from `useAppTheme()` (`src/context/ThemeContext.tsx`) so that dark mode works.
- The React Compiler and typed routes are enabled in `app.json`.
