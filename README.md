# softsurgery Portfolio

Personal portfolio and blog built with **Next.js 16**, **React 19**, **Payload CMS 3**, **PostgreSQL**, and **S3-compatible object storage**.

## Tech Stack

- **Framework**: Next.js 16 (`output: 'standalone'`), React 19, TypeScript
- **CMS & Database**: Payload CMS 3.70 (`@payloadcms/db-postgres`, Lexical rich-text + Shiki code blocks)
- **Media Storage**: `@payloadcms/storage-s3` (RustFS / MinIO / S3-compatible)
- **Styling & Animation**: Tailwind CSS v4, Radix UI, Three.js, GSAP, Motion
- **Testing**: Vitest (integration) & Playwright (end-to-end)

## Project Structure

```text
src/
├── app/
│   ├── (frontend)/        # Portfolio home, /projects, /projects/[id], /articles, /articles/[slug]
│   └── (payload)/         # Payload admin panel (/admin) and REST/GraphQL APIs (/api)
├── collections/           # Users, Media, Skills, Certifications, Projects, Articles
├── globals/               # Site-wide settings (settings.globals.ts)
├── components/            # UI, portfolio, project, article, layout, and shared components
├── hooks/                 # Custom React hooks
├── lib/                   # Data fetching and utility helpers
├── payload.config.ts      # Payload CMS configuration
└── s3-adapter.ts          # S3 storage plugin configuration
tests/
├── int/                   # Vitest integration tests
└── e2e/                   # Playwright end-to-end tests
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable              | Description                                                                          |
| --------------------- | ------------------------------------------------------------------------------------ |
| `DATABASE_URL`        | PostgreSQL connection string (e.g. `postgresql://user:pass@localhost:5432/postgres`) |
| `PAYLOAD_SECRET`      | Secret key used by Payload CMS                                                       |
| `S3_ENDPOINT`         | S3-compatible endpoint URL (e.g. `http://localhost:9000`)                            |
| `S3_REGION`           | S3 region (e.g. `us-east-1`)                                                         |
| `S3_ACCESS_KEY`       | S3 access key                                                                        |
| `S3_SECRET_KEY`       | S3 secret key                                                                        |
| `S3_BUCKET_NAME`      | Target media bucket name                                                             |
| `ALLOWED_DEV_ORIGINS` | Comma-separated origins allowed in `next dev`                                        |

## Docker (Recommended)

The `Dockerfile` uses multi-stage builds (`deps`, `dev`, `builder`, `runner`) with pnpm store caching and `network_mode: host` in `docker-compose.yml` so containers reach host-bound PostgreSQL and S3 services using `.env`.

### Deploy / Redeploy Production

Runs the standalone Next.js server on port `3000` (override with `PROD_PORT`):

```bash
./deploy.sh
```

Equivalent manual commands:

```bash
docker compose up -d --build web
docker image prune -f
```

### Run Development in Docker (Separate Port)

Starts `next dev` with hot-reload on port `3002` by default so it does not conflict with production on `3000`:

```bash
docker compose --profile dev up --build
```

Use a custom port with `DEV_PORT`:

```bash
DEV_PORT=3005 docker compose --profile dev up
```

## Local Development (Without Docker)

Requires **Node.js >= 20.9.0** and **pnpm 12** (`pnpm@12.29.0`).

```bash
pnpm install
pnpm dev
```

Useful Payload & build scripts:

| Command                   | Purpose                                               |
| ------------------------- | ----------------------------------------------------- |
| `pnpm dev`                | Start Next.js dev server on port `3000`               |
| `pnpm devsafe`            | Clear `.next` and start dev server                    |
| `pnpm build`              | Build production bundle                               |
| `pnpm start`              | Start production server                               |
| `pnpm generate:types`     | Regenerate `src/payload-types.ts` from Payload config |
| `pnpm generate:importmap` | Regenerate Payload admin import map                   |

## Testing & Linting

```bash
pnpm lint       # Run ESLint
pnpm test:int   # Run Vitest integration tests
pnpm test:e2e   # Run Playwright E2E tests
pnpm test       # Run integration + E2E tests
```
