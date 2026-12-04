# Architecture

## Direction
Begin as a modular monolith. Keep deployment and transactions simple while preserving clear module boundaries for future independent workers and integrations.

## Components
- **Web:** Next.js administration console. Authorization is always enforced by the API.
- **API:** NestJS REST API; domain modules own application logic.
- **Database:** PostgreSQL source of truth.
- **Queue/cache:** Redis for background jobs and ephemeral cache, never as the system of record.
- **Workers:** billing reminders, network commands, monitoring polls, and notifications.
- **Router adapters:** vendor-specific integrations behind a stable interface; domain modules never call RouterOS directly.

## Initial modules
Identity/access, tenants, subscribers, plans, subscriptions, billing, payments, network inventory, router integration, provisioning jobs, monitoring, incidents, notifications, audit log, reporting.

## Invariants
- Tenant scope is derived from authenticated identity and enforced server-side on every tenant-owned query.
- Store money as integer minor units with an explicit currency code.
- Financial changes run in database transactions; issued financial history is corrected by reversal/adjustment, not silent deletion.
- Network commands are durable asynchronous jobs with timeouts, bounded retries, and idempotency keys where possible.
- Desired subscription state and applied router state are separate. Router failure must never silently mark service as active or suspended.
- Encrypt router credentials and never log secrets.
- Privileged changes create audit events.
- Backups are encrypted and restoration is tested.

Docker Compose is for local development only. Production requires TLS, secret management, restricted network access, monitoring, backups, and rollback procedures.
