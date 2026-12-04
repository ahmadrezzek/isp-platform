# ISP Platform

A modular platform for operating an internet service provider: subscribers, plans, billing, collections, network operations, and automation.

## Current foundation

- NestJS API and Next.js Arabic RTL admin shell
- PostgreSQL schema managed by Prisma
- Tenant, user, membership, role, permission, and audit-log data model
- Redis and PostgreSQL local services via Docker Compose
- GitHub Actions build, test, and type-check pipeline

This is an evolving foundation, not a production-ready deployment. Authentication, authorization guards, tenant-scoped repositories, migrations, and operational hardening are still required before handling real customer data.

## Requirements

- Node.js 22+
- npm 10+
- Docker Engine and Docker Compose

## Local setup

1. Copy `.env.example` to `.env`.
2. Start dependencies: `docker compose up -d`.
3. Install packages: `npm install`.
4. Generate the Prisma client: `npm run db:generate`.
5. Apply local schema changes: `npm run db:migrate:dev`.
6. Start the API: `npm run dev:api`.
7. Start the admin app in another terminal: `npm run dev:web`.

The API health endpoint is available at `http://localhost:4000/api/health`.

## Useful commands

- `npm test` — API unit tests
- `npm run typecheck` — TypeScript checks
- `npm run build` — build workspaces
- `npm run db:studio` — open Prisma Studio

## Engineering guarantees being built

- Tenant context must come from authenticated identity, not a client-supplied tenant ID.
- Money will be represented in integer minor units with explicit currency.
- Issued financial history is corrected through reversals and adjustments.
- Router operations are durable asynchronous jobs with explicit outcomes.
- Privileged changes are audited; secrets are never committed.

See [architecture](docs/architecture.md), [domain model](docs/domain-model.md), and [security baseline](docs/security-baseline.md).
