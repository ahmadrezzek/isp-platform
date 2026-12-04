# Initial domain model

## Organization and access
- **Tenant:** ISP/company boundary.
- **User:** human login identity.
- **Membership:** user-to-tenant relationship.
- **Role/Permission:** explicit capabilities enforced by the API.

## Subscriber and service
- **Subscriber:** customer identity and contact details.
- **ServiceLocation:** installation address and geographic metadata.
- **Plan:** commercial offer, price, speed, and policy.
- **Subscription:** subscriber service on a plan with lifecycle and billing dates.
- **NetworkAccount:** protocol identity (for example PPPoE username), separate from customer profile.

## Finance
- **Invoice:** issued charge, line items, currency, due date, and lifecycle.
- **Payment:** received money, channel, and reference.
- **PaymentAllocation:** payment allocation across invoices.
- **LedgerEntry:** immutable financial movement; corrections use reversals or adjustments.
- **Expense:** operational cost, separate from subscriber receipts.

## Network operations
- **Site:** tower, POP, or service area.
- **Router:** managed device with encrypted connection profile.
- **DeviceAssignment:** subscriber equipment and site relationship.
- **NetworkJob:** durable provision/suspend/reactivate/inspect request.
- **Metric/Incident:** observed health data and operational events.

Subscription state and network-applied state are distinct. When a router is unreachable, record desired state and queue work; record applied state only after device confirmation. Manual overrides require a reason and audit entry.
