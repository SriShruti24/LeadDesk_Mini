# LeadDesk Mini

A production-style full-stack lead capture application: a public landing page with a lead form, and an authenticated admin dashboard for managing submitted leads.

Built as a qualification project for the Digital Heroes Full Stack Development internship.

## Overview

LeadDesk Mini simulates the lead-capture workflow of a small digital agency ("Northbeam"). Visitors submit project inquiries through a validated form on the landing page; those leads are persisted to PostgreSQL and managed by an authenticated admin through a dashboard that supports search and status tracking (`NEW` → `CONTACTED` → `CLOSED`).

## Features

- Public landing page (hero, services, results, lead form, footer) styled as a restrained small-SaaS/agency product, not a generic template
- Lead form with client-side validation, server-side validation, and a success/loading/error state for every path
- Real admin authentication: bcrypt password hashing, JWT issued on login, stored in an HttpOnly cookie
- Protected admin API routes (`GET /api/leads`, `PATCH /api/leads/:id/status`) enforced by middleware, not by the frontend
- Admin dashboard: summary cards (total/new/contacted/closed), debounced search, inline status control, loading/empty/search-empty/error states
- Responsive at 360px, 768px, and 1440px
- Seed script for the initial admin account — no credentials hardcoded anywhere in source

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS v4, React Router
**Backend:** Node.js, Express 5
**Database:** PostgreSQL (Neon), accessed via `pg` — no ORM
**Auth:** bcrypt, jsonwebtoken, HttpOnly cookies

## Architecture

```
React Client
      ↓
Express REST API
      ↓
Validation / Authentication
      ↓
PostgreSQL
```

Two independently deployable apps in one repository — `client/` (static SPA) and `server/` (stateless REST API) — with no shared build tooling between them. The API is stateless aside from the JWT cookie; all durable state lives in Postgres.

## Data Model

**`leads`**

| Column | Type | Notes |
|---|---|---|
| `id` | `SERIAL PRIMARY KEY` | |
| `name` | `TEXT NOT NULL` | |
| `email` | `TEXT NOT NULL` | |
| `budget_range` | `TEXT NOT NULL` | one of a fixed set validated server-side |
| `message` | `TEXT NOT NULL` | |
| `status` | `lead_status ENUM NOT NULL DEFAULT 'NEW'` | `NEW` / `CONTACTED` / `CLOSED` |
| `created_at` | `TIMESTAMPTZ NOT NULL DEFAULT now()` | |
| `updated_at` | `TIMESTAMPTZ NOT NULL DEFAULT now()` | bumped on status change |

**`admins`**

| Column | Type | Notes |
|---|---|---|
| `id` | `SERIAL PRIMARY KEY` | |
| `email` | `TEXT NOT NULL UNIQUE` | |
| `password_hash` | `TEXT NOT NULL` | bcrypt hash, never plaintext |
| `created_at` | `TIMESTAMPTZ NOT NULL DEFAULT now()` | |

Schema lives in `server/src/db/schema.sql` and is applied with `npm run migrate`.

## Authentication Approach

1. **Seeding**: `npm run seed` reads `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` from environment variables, hashes the password with bcrypt (cost factor 12), and upserts the admin row. This is the only way an admin account is created — there is no public registration endpoint.
2. **Login**: `POST /api/auth/login` looks up the admin by email, compares the password with `bcrypt.compare`, and on success signs a JWT (`{ sub: adminId }`, 7-day expiry) with `JWT_SECRET`.
3. **Cookie**: the JWT is set as an `HttpOnly` cookie (`ld_session`) — never returned in the response body, never touched by frontend JavaScript. `secure` and `sameSite` are derived from `NODE_ENV`: `sameSite: 'lax'` in development (same-site localhost), `sameSite: 'none'; secure: true` in production (cross-site Vercel ↔ Render).
4. **Middleware**: `requireAuth` reads the cookie, verifies the JWT, loads the admin, and attaches it to `req.admin`, or returns 401. It guards `GET /api/leads` and `PATCH /api/leads/:id/status`; `POST /api/leads` stays public by design.
5. **Logout**: `POST /api/auth/logout` clears the cookie.

## API Endpoints

All responses use one envelope: success → `{ "data": ... }`, failure → `{ "error": { "message": "...", "fields": [...] } }` (`fields` present only for validation errors).

### `POST /api/leads`
- **Auth:** none (public)
- **Request:** `{ "name": string, "email": string, "budgetRange": string, "message": string }`
- **Response:** `201 { "data": { id, name, email, budget_range, message, status, created_at, updated_at } }`
- **Errors:** `400` with `fields` array on validation failure

### `POST /api/auth/login`
- **Auth:** none
- **Request:** `{ "email": string, "password": string }`
- **Response:** `200 { "data": { id, email } }`, sets the session cookie
- **Errors:** `400` empty fields, `401` invalid credentials

### `POST /api/auth/logout`
- **Auth:** none (idempotent even if not logged in)
- **Response:** `200 { "data": { "loggedOut": true } }`, clears the session cookie

### `GET /api/auth/me`
- **Auth:** required
- **Response:** `200 { "data": { id, email } }` / `401` if not authenticated

### `GET /api/leads?search=`
- **Auth:** required
- **Response:** `200 { "data": [lead, ...] }` — `search` matches name/email/message via `ILIKE`

### `PATCH /api/leads/:id/status`
- **Auth:** required
- **Request:** `{ "status": "NEW" | "CONTACTED" | "CLOSED" }`
- **Response:** `200 { "data": lead }`
- **Errors:** `400` invalid status, `404` lead not found

## Local Setup

Prerequisites: Node.js 20+, a Neon (or any) PostgreSQL connection string.

```bash
# Server
cd server
npm install
cp .env.example .env        # fill in DATABASE_URL, JWT_SECRET, SEED_ADMIN_EMAIL/PASSWORD
npm run migrate             # applies schema.sql
npm run seed                # creates the initial admin account
npm run dev                 # starts on http://localhost:4000

# Client (separate terminal)
cd client
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:4000
npm run dev                 # starts on http://localhost:5173
```

## Environment Variables

**`server/.env`** (see `server/.env.example`)

```
DATABASE_URL=
JWT_SECRET=
CLIENT_URL=
PORT=
NODE_ENV=
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=
```

**`client/.env`** (see `client/.env.example`)

```
VITE_API_URL=
```

No real secrets are committed; both `.env` files are gitignored.

## Deployment

Live deployment:

- **Frontend:** https://leaddesk-mini-547.netlify.app
- **Backend:** https://leaddesk-mini-api-production-c545.up.railway.app

- **Frontend:** deployed to **Netlify**, building `client/` (`netlify.toml` defines the build command/publish directory; `public/_redirects` rewrites all paths to `index.html` so client-side routes like `/admin` survive a hard refresh). `VITE_API_URL` is set as a Netlify environment variable pointing at the deployed API.
- **Backend:** deployed to **Railway** as a Node web service (`npm install` / `npm start`), with `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL` (the deployed Netlify URL), and `NODE_ENV=production` set as service variables.
- **Database:** Neon PostgreSQL, connected to over `DATABASE_URL` with `sslmode=require`.

`render.yaml` and `client/vercel.json` are also included in the repo as ready-to-use configs for Render/Vercel, which were the originally planned platforms — the deploy moved to Railway/Netlify after hitting free-tier account limits on Render and repeated login issues on Vercel during the actual deploy session. The app and config work identically on either pair; only the account-level quota differed.

## Design Decisions

1. **PostgreSQL over an ORM.** The schema is two tables with no meaningful relational complexity. Prisma/Sequelize would add a migration DSL and a generated client for zero relational gain. Raw parameterized SQL via `pg` keeps every query auditable — I can point at the exact statement that runs for any endpoint — which matters more than an ORM's convenience at this scale.
2. **Server-side validation despite client-side validation already existing.** The client validation (`client/src/utils/validators.js`) exists purely for UX — instant feedback without a round trip. It is never trusted. The server repeats every check (`server/src/utils/validators.js`) because the client is not a security boundary: a request can bypass the browser entirely (curl, a modified fetch call, a replayed request), so the same rules — required fields, length bounds, a valid email shape, budget range membership — are enforced again on the server before anything touches the database.
3. **HttpOnly cookie over localStorage for the JWT.** A token in localStorage is readable by any JavaScript running on the page, so a single XSS vulnerability anywhere in the app (a dependency, a future feature, a copy-pasted snippet) means full session theft. An `HttpOnly` cookie is invisible to JavaScript entirely — the browser attaches it automatically, and the only remaining attack surface is CSRF, which is mitigated here by `SameSite` (`lax` in dev, `none` + `Secure` in prod, which still requires the cookie to only be sent over HTTPS to the correct origin).
4. **Postgres `ENUM` for `status` instead of a plain `TEXT` column.** This pushes the "valid states" invariant into the database itself, not just the API layer — an invalid status is rejected at the schema level even if some future code path forgets to validate it. The trade-off (documented here rather than hidden) is that enums are mildly awkward to extend later; acceptable for three fixed values that map directly to the assignment spec.
5. **`ILIKE` substring search over Postgres full-text search (`tsvector`/`GIN`).** Full-text search adds a second index to maintain and a ranking model to reason about, for a search box that just needs to find "does this text appear in name/email/message." At the data volume this project is designed for, a straightforward `ILIKE '%term%'` is simpler to explain, debug, and defend, with no meaningful performance cost.
6. **No forward-only status state machine.** The `PATCH /status` endpoint accepts any of the three enum values, not just the "next" one in sequence. Admins make mistakes (marking a lead `CLOSED` too early); a hard-coded transition graph would prevent correcting that without a database edit. The enum defines valid *states*; it deliberately does not define valid *transitions*.

## Limitations

- No pagination — `GET /api/leads` returns the full result set. Fine for the expected demo data volume; would need `LIMIT`/`OFFSET` or keyset pagination at real scale.
- Search is a single `ILIKE` scan across three columns with no ranking; a large dataset would benefit from a proper full-text index.
- Single admin role — no permission tiers, no multi-admin audit trail of *who* changed a status, only *that* it changed (`updated_at`).
- JWT sessions are long-lived (7 days) with no refresh-token rotation or server-side revocation list; logout only clears the client's cookie, it doesn't invalidate the token itself.
- No automated test suite (unit/integration) — correctness was verified through manual and scripted (Playwright) end-to-end runs against a real Neon database during development, documented in commit history rather than codified as CI checks.

## Future Improvements

- Pagination and sorting on the leads list
- A lead detail view (full message, activity/status history)
- Audit log of status changes (who, when, from/to)
- Role-based access (e.g. read-only viewer vs. admin who can change status)
- Email notifications on new lead submission
- Rate limiting on `POST /api/leads` to deter spam submissions

## AI Usage

AI tools were used during development for implementation guidance, debugging support, and reviewing edge cases. I manually reviewed and modified the generated suggestions, tested the complete application flow (including live runs against a real Neon Postgres database and Playwright-driven browser sessions covering validation, authentication, search, and status updates), and made the final architecture and UI decisions.
