# Merchant API

Backend for a wholesale merchant management system. It provides a REST API to
manage customers, suppliers, products, warehouses, stock, sales invoices,
purchases, disbursements, and reports, with role-based access control and an
audit trail.

## Features

- **Authentication & authorization** — JWT login with role-based permission
  guards (`@Permissions(...)`) per endpoint.
- **Master data** — categories (with hierarchy), units, suppliers, clients,
  warehouses, and products with SKUs.
- **Sales invoices** — create invoices with line items, discounts, partial
  payment, and automatic stock deduction + client balance tracking.
- **Purchases** — create purchases with line items, stock increase, cost-price
  update, and supplier balance tracking.
- **Inventory** — per-warehouse stock (`WarehouseStock`) and stock movement log.
- **Disbursements** — expense requests with pending/approved/rejected workflow.
- **Reports & dashboard** — product/profit/debt reports and KPI dashboard.
- **Audit log** — every create/update/delete is recorded with the acting user.
- **Import** — bulk-import clients, suppliers, and products from spreadsheets.
- **Swagger docs** — interactive API documentation at `/docs`.

## Tech stack

- [NestJS](https://nestjs.com) 11 (Node.js 20+, TypeScript, strict mode)
- [Prisma](https://www.prisma.io) ORM with **PostgreSQL**
- [passport-jwt](https://www.npmjs.com/package/passport-jwt) for authentication
- [class-validator](https://github.com/typestack/class-validator) /
  [class-transformer](https://github.com/typestack/class-transformer) for DTO
  validation (global `ValidationPipe` with `whitelist` + `transform`)
- [bcrypt](https://www.npmjs.com/package/bcrypt) for password hashing
- [@nestjs/swagger](https://www.npmjs.com/package/@nestjs/swagger) for OpenAPI
- [jest](https://jestjs.io) / supertest for unit and e2e tests
- [eslint](https://eslint.org) + [prettier](https://prettier.io) for linting and
  formatting

## Project structure

```
src/
├── main.ts                  # Bootstrap, global prefix (/api), CORS, ValidationPipe, Swagger
├── app.module.ts            # Root module wiring all feature modules
├── common/                  # Shared types and helpers
├── prisma/                  # PrismaService + module
├── auth/                    # Login, JWT strategy, guards
├── users/                   # User management
├── roles/                   # Roles + permission sets
├── categories/              # Category hierarchy
├── units/                   # Units of measure
├── suppliers/               # Suppliers + balance
├── clients/                 # Clients + balance
├── warehouses/              # Warehouses
├── products/                # Products + stock
├── invoices/                # Sales invoices (create, void, statement)
├── purchases/               # Purchases (create, void, statement)
├── disbursements/           # Expense requests
├── reports/                 # Product/profit/debt reports
├── dashboard/               # KPIs and charts
└── audit-logs/              # Audit trail
prisma/schema.prisma         # Database schema
test/                        # e2e tests
```

Each feature module is split into `*.controller.ts`, `*.service.ts`,
`*.module.ts`, and a `*.dto.ts` (or `dto.ts`) file containing request DTOs.

## Prerequisites

- Node.js 20+ and npm
- A PostgreSQL database (local or hosted, e.g. Supabase)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file (see `.env` example below) with your database
   credentials and secrets:

   ```env
   DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public&pgbouncer=true&connection_limit=1
   DIRECT_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
   JWT_SECRET=your-secret-key
   PORT=3001
   ```

   - `DATABASE_URL` is the connection string Prisma uses for the pooler
     (PgBouncer-style). `DIRECT_URL` is the direct connection used for
     migrations/admin queries — this is the standard layout for PostgreSQL
     behind a connection pooler such as Supabase's.

3. Generate the Prisma client and sync the schema to the database:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

   If you use migrations instead, run `npx prisma migrate dev`.

4. Run the application:

   ```bash
   # development
   npm run start

   # watch mode
   npm run start:dev

   # production build + run
   npm run build
   npm run start:prod
   ```

The API listens on `http://localhost:3001/api` by default and serves Swagger
docs at `http://localhost:3001/docs`.

## Scripts

| Command              | Description                       |
| -------------------- | --------------------------------- |
| `npm run start`      | Run in development mode           |
| `npm run start:dev`  | Run with hot reload               |
| `npm run build`      | Compile to `dist/`                |
| `npm run start:prod` | Run the compiled build            |
| `npm run lint`       | Lint and auto-fix                 |
| `npm run format`     | Format with Prettier              |
| `npm test`           | Run unit tests                    |
| `npm run test:e2e`   | Run e2e tests                     |
| `npm run test:cov`   | Run unit tests with coverage      |

## API

- All routes are prefixed with `/api`.
- Protected routes require a `Bearer` token obtained from
  `POST /api/auth/login`.
- Role permissions gate feature access via `@Permissions(...)` decorators.

### Main resources

| Resource             | Base path              |
| -------------------- | ---------------------- |
| Auth                 | `/api/auth`            |
| Users                | `/api/users`           |
| Roles                | `/api/roles`           |
| Categories           | `/api/categories`      |
| Units                | `/api/units`           |
| Suppliers            | `/api/suppliers`       |
| Clients              | `/api/clients`         |
| Warehouses           | `/api/warehouses`      |
| Products             | `/api/products`        |
| Invoices             | `/api/invoices`        |
| Purchases            | `/api/purchases`       |
| Disbursements        | `/api/disbursements`   |
| Reports              | `/api/reports`         |
| Dashboard            | `/api/dashboard`       |
| Audit logs           | `/api/audit-logs`      |

Interactive documentation is generated with Swagger and available at `/docs`.

## Tests

```bash
npm test         # unit tests
npm run test:e2e # e2e tests
```

## Hosting & deployment

This is a standard NestJS application and can be deployed to any Node.js
platform that provides Node 20+ (e.g. Render, Railway, Fly.io, AWS, or a VPS).

Production checklist:

1. Build the app: `npm run build`.
2. Set the environment variables (`DATABASE_URL`, `DIRECT_URL`,
   `JWT_SECRET`, `PORT`) on the hosting platform.
3. Run `npx prisma migrate deploy` (or `prisma db push`) against the production
   database during deployment.
4. Start with `node dist/main` (the `npm run start:prod` script).

The database is expected to be PostgreSQL. The `DIRECT_URL` / `DATABASE_URL`
split supports hosted Postgres behind a connection pooler (such as Supabase),
with `directUrl` used for schema operations and the pooled URL used at runtime.
