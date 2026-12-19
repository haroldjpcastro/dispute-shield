# DisputeShield — Chargeback & CE 3.0 Evidence Packet Builder

A browser-local utility for organizing disputed order records, reviewing potential Visa Compelling Evidence 3.0 (CE 3.0) prior-order matches, and exporting a structured draft PDF evidence packet for manual processor submission.

- **Live App:** https://haroldjpcastro.github.io/dispute-shield/
- **Canonical Guide & CE 3.0 Checklist:** https://haroldjpcastro.github.io/tools/dispute-shield/
- **Portfolio:** https://haroldjpcastro.github.io/
- **Custom Workflow Inquiries:** https://calendar.app.google/KG8VgEm2BWaaafAU6

## Who It's For
DTC founders, Heads of CX, and Operations Managers handling card disputes on Shopify/Stripe who want a repeatable, privacy-safe way to assemble evidence before submitting through their processor portal.

## Inputs, Outputs & Storage
- **Inputs:** Disputed order details, historical prior-order records for CE 3.0 matching, fulfillment/tracking details, and policy notes (or synthetic demo data).
- **Outputs:** Structured CE 3.0 matching checklist and an exported draft PDF packet ready for merchant review and manual upload.
- **Storage:** 100% client-side execution in browser memory / local storage. Zero order data is transmitted to a backend server.

## Limitations & Network Guidance
- Always confirm eligibility and deadlines in your payment processor dashboard (processor deadlines override any heuristic countdown).
- Reference primary documentation: [Visa Merchant Dispute Management Guidelines](https://corporate.visa.com/content/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf#page=85) and [Stripe Visa CE 3.0 guidance](https://support.stripe.com/questions/how-does-stripe-support-visa-compelling-evidence-3-0?locale=en-GB).
- DisputeShield prepares draft evidence packets only; it does not imply card-network endorsement or guarantee dispute outcomes.