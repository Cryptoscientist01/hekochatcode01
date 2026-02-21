# AI Companion SaaS (Candy.ai-style)

Production-oriented full-stack starter built with Next.js 14, Prisma/PostgreSQL, Redis, OpenAI, Paystack, and Cloudinary.

## Folder structure

- `app/` App Router pages and API routes.
- `lib/` Domain services (auth, AI, memory, billing, storage).
- `prisma/` Database schema and seed/migrations.
- `store/` Zustand client state stores.
- `scripts/` Operational scripts (e.g., websocket server).
- `docker/` Container boot scripts/configs.

## Setup

1. Copy environment config:
   ```bash
   cp .env.example .env
   ```
2. Install deps:
   ```bash
   npm install
   ```
3. Start dependencies:
   ```bash
   docker compose up -d db redis
   ```
4. Run Prisma:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```
5. Start app + websocket:
   ```bash
   npm run dev
   npx tsx scripts/websocket-server.ts
   ```

## Deployment (Vercel/AWS)

- Set all `.env.example` keys in platform secret manager.
- Run migrations during CI/CD (`prisma migrate deploy`).
- Point webhook `POST /api/paystack/webhook` in Paystack dashboard.
- Add Cloudinary credentials for media upload persistence.

## Security checklist

- JWT access/refresh flows in `app/api/auth/*`.
- Zod schema validation in `lib/validators/*`.
- CSRF/header protection in `middleware.ts`.
- Premium feature gating in image/voice/chat APIs.
- Admin-only guards in `app/api/admin/*`.
