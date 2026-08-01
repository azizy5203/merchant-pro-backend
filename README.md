# ⚙️ Merchant API

> The REST API powering the **Merchant wholesale management system** — customers,
> suppliers, products, warehouses, stock, invoices, purchases, and expenses, with
> role-based access control and a full audit trail.

<p align="center">
  <img alt="NestJS" src="https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white&style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white&style=flat-square">
  <img alt="Node" src="https://img.shields.io/badge/Node.js-20+-5FA04E?logo=nodedotjs&logoColor=white&style=flat-square">
  <img alt="Prisma" src="https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white&style=flat-square">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white&style=flat-square">
  <img alt="JWT" src="https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white&style=flat-square">
  <img alt="Swagger" src="https://img.shields.io/badge/Swagger-OpenAPI-85EA2D?logo=swagger&logoColor=white&style=flat-square">
  <img alt="Jest" src="https://img.shields.io/badge/Jest-30-C21325?logo=jest&logoColor=white&style=flat-square">
  <img alt="ESLint" src="https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=white&style=flat-square">
</p>

---

## ✨ Highlights

- 🔐 **JWT auth + permission guards** — every endpoint is gated by role via the
  `@Permissions(...)` decorator.
- 🧾 **Invoices & purchases** — line items, discounts, partial payments, with
  automatic stock updates and client/supplier balance tracking.
- 📦 **Real-time inventory** — per-warehouse stock levels and a full stock
  movement log.
- 📊 **Reports & KPIs** — product, profit, and debt reports plus a dashboard API.
- 📥 **Excel import** — bulk-import clients, suppliers, and products.
- 🕵️ **Audit trail** — every create/update/delete is logged with the acting user.
- 📖 **Swagger docs** — interactive API explorer at `/docs`.

## 🗺️ Features

| Area | What it covers |
| --- | --- |
| 🔑 Authentication | JWT login, current-user, guards |
| 👥 Users & Roles | Staff accounts, role permission sets |
| 🗂️ Categories | Hierarchical categories (EN/AR) |
| 📏 Units | Units of measure |
| 🚚 Suppliers | Vendors + running balance |
| 🤝 Clients | Customers + running balance |
| 🏬 Warehouses | Locations + stock |
| 📦 Products | Catalog, pricing, SKUs, stock |
| 🧾 Invoices | Create, void, client statement |
| 📥 Purchases | Create, void, supplier statement |
| 💸 Disbursements | Expense requests & approvals |
| 📈 Reports / Dashboard | Profit, debt, top products & clients |
| 🕵️ Audit Logs | Activity trail |

## 🧰 Tech Stack

- 🐦 **NestJS 11** — modular, testable backend (TypeScript, **strict mode**)
- 🗄️ **Prisma ORM** + **PostgreSQL** — type-safe database access
- 🔑 **passport-jwt** — stateless bearer-token auth
- ✅ **class-validator** / **class-transformer** — DTO validation via global
  `ValidationPipe` (`whitelist` + `transform`)
- 🔒 **bcrypt** — password hashing
- 📖 **@nestjs/swagger** — auto-generated OpenAPI docs
- 🧪 **Jest** + **supertest** — unit & e2e tests
- 🧹 **ESLint** + **Prettier** — clean, consistent code

## 🏗️ Project Structure

```
src/
├── main.ts                  # Bootstrap, /api prefix, CORS, ValidationPipe, Swagger
├── app.module.ts            # Root module wiring all feature modules
├── common/                  # Shared types & helpers
├── prisma/                  # PrismaService + module
├── auth/                    # Login, JWT strategy, guards
├── users/  roles/           # Users, roles & permissions
├── categories/  units/      # Master data
├── suppliers/  clients/     # Vendors & customers (+ balances)
├── warehouses/  products/   # Locations, stock & catalog
├── invoices/  purchases/    # Sales & purchase documents
├── disbursements/           # Expense workflow
├── reports/  dashboard/     # Insights & KPIs
└── audit-logs/              # Audit trail
prisma/schema.prisma         # Database schema
test/                        # e2e tests
```

Each feature module is split into `*.controller.ts`, `*.service.ts`,
`*.module.ts`, and a `*.dto.ts` (or `dto.ts`) file for request/response shapes.

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ and npm
- A **PostgreSQL** database (local or hosted — e.g. Supabase)

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file with your database credentials and secrets:

   ```env
   DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public&pgbouncer=true&connection_limit=1
   DIRECT_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
   JWT_SECRET=your-secret-key
   PORT=3001
   ```

   - `DATABASE_URL` — pooled connection string (PgBouncer-style).
   - `DIRECT_URL` — direct connection for migrations/admin queries.
   - This is the standard layout for PostgreSQL behind a pooler such as
     **Supabase's**.

3. Generate the Prisma client and sync the schema:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

   (Prefer migrations? Run `npx prisma migrate dev` instead.)

4. Run the application:

   ```bash
   npm run start       # development
   npm run start:dev   # watch mode
   npm run build       # production build
   npm run start:prod  # run the build
   ```

The API listens on `http://localhost:3001/api` and serves Swagger docs at
`http://localhost:3001/docs`.

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run start` | Run in development mode |
| `npm run start:dev` | Run with hot reload |
| `npm run build` | Compile to `dist/` |
| `npm run start:prod` | Run the compiled build |
| `npm run lint` | Lint and auto-fix |
| `npm run format` | Format with Prettier |
| `npm test` | Run unit tests |
| `npm run test:e2e` | Run e2e tests |
| `npm run test:cov` | Run unit tests with coverage |

## 🔌 API

- All routes are prefixed with `/api`.
- Protected routes require a `Bearer` token from `POST /api/auth/login`.
- Access is gated per endpoint by role permissions (`@Permissions(...)`).

| Resource | Base path |
| --- | --- |
| 🔑 Auth | `/api/auth` |
| 👥 Users | `/api/users` |
| 🛡️ Roles | `/api/roles` |
| 🗂️ Categories | `/api/categories` |
| 📏 Units | `/api/units` |
| 🚚 Suppliers | `/api/suppliers` |
| 🤝 Clients | `/api/clients` |
| 🏬 Warehouses | `/api/warehouses` |
| 📦 Products | `/api/products` |
| 🧾 Invoices | `/api/invoices` |
| 📥 Purchases | `/api/purchases` |
| 💸 Disbursements | `/api/disbursements` |
| 📈 Reports | `/api/reports` |
| 📊 Dashboard | `/api/dashboard` |
| 🕵️ Audit Logs | `/api/audit-logs` |

Interactive OpenAPI documentation is available at **`/docs`**.

## 🧪 Tests

```bash
npm test         # unit tests
npm run test:e2e # e2e tests
```

## ☁️ Hosting & Deployment

A standard NestJS app — deploy to any Node.js platform (Render, Railway,
Fly.io, AWS, or a VPS).

Production checklist:

1. Build the app: `npm run build`.
2. Set the environment variables (`DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`,
   `PORT`) on the hosting platform.
3. Run `npx prisma migrate deploy` (or `prisma db push`) against the production
   database during deployment.
4. Start with `node dist/main` (`npm run start:prod`).

The database is **PostgreSQL**. The `DATABASE_URL` / `DIRECT_URL` split
supports hosted Postgres behind a connection pooler (e.g. Supabase), with
`directUrl` used for schema operations and the pooled URL used at runtime.

## 🔗 Related

- **Frontend dashboard** — [merchant-pro-frontend](https://github.com/azizy5203/merchant-pro-frontend) (React + Vite + Tailwind)
