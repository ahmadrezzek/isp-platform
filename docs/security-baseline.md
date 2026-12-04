# Security baseline

This document describes required controls, not a claim that the application is already production-secure.

## Identity and tenancy
- A user may belong to multiple tenants through explicit memberships.
- Resolve tenant context from the authenticated session/token and validate active membership on every request.
- Never accept a tenant ID from a client as proof of access.
- Apply tenant filters in every tenant-owned repository query; add database row-level security before production if operationally appropriate.
- Use least-privilege roles and explicit permissions. Platform administration is separate from tenant roles.

## Credentials and sessions
- Store only password hashes produced by a modern password hashing algorithm (Argon2id preferred).
- Add rate limiting, generic authentication errors, secure cookie/session settings, and session revocation.
- Encrypt router/API credentials using managed keys; do not store plaintext secrets in ordinary columns or logs.

## Audit and finance
- Audit privileged access and all financial or network state changes.
- Do not place passwords, tokens, payment card data, or router secrets in audit metadata.
- Financial corrections are reversal/adjustment events, not edits to issued history.

## Operations
- Keep production secrets outside Git and CI logs.
- Require TLS, restricted database access, encrypted backups, tested restore procedures, dependency scanning, and a documented incident process.
- Use bounded timeouts and retries for external network calls.
- Review authorization tests for cross-tenant access before every release.
