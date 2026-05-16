# FitForge Backend API

Modern, high-performance Node.js backend for the FitForge fitness platform. Powered by Express, Supabase, Stripe, and Redis.

## Quick Start (Local)

Run the entire stack (API + Redis) with a single command:

```bash
docker compose up --build
```

The API will be available at `http://localhost:3001`.

## Environment Setup

1. **Clone the repository.**
2. **Copy the environment template:**
   ```bash
   cp .env.example .env
   ```
3. **Fill in the secrets:**
   - `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`: From your Supabase project settings.
   - `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET`: From your Stripe dashboard.
   - `REDIS_URL`: Use `redis://redis:6379` for Docker or your local instance.
   - `RESEND_API_KEY`: For transactional emails.
   - `JWT_SECRET`: A long, random string.
4. **Apply DB Schema:** Paste the contents of `storage/schema.sql` into the Supabase SQL Editor.

## Workflow CI/CD

This project uses **GitHub Actions**:
- `lint-and-test`: Automated code quality checks.
- `deploy-frontend`: Auto-deploys to Vercel on push to `main`.
- `deploy-backend`: Auto-deploys to Railway on push to `main`.

## Demo Checklist

Before presenting, verify these 5 critical systems:

1. [ ] **Auth Flow**: Register a new user and login. Check if the JWT is returned.
2. [ ] **Workout Logging**: Log a session and verify it appears in the user's history.
3. [ ] **Nutrition Search**: Search for 'Chicken' and 'Banana' to ensure the food DB is responsive.
4. [ ] **Payment Bridge**: Create a test payment intent. Check the Stripe dashboard for the intent.
5. [ ] **Support Tickets**: Submit a guest ticket and verify both the DB entry and the Resend email delivery.

---

*FitForge — Forge Your Best Self.*
