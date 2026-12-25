### Overview

The frontend is the user-facing Trinity application. It lets users
connect a Stellar wallet, create and manage escrow deals, follow
milestone progress, review transaction status, and use AI-assisted
agreement drafting. It must never custody wallet secrets or make
authorization decisions that belong to the backend or Soroban contract.

### Product context

Trinity is a Stellar-based escrow and milestone-payment application.
This document is the implementation checklist for one subsystem; it
should be followed in order, with each task completed, tested, and
committed before moving on.

### Scope and responsibilities

Frontend responsibilities: accessible UI, wallet connection and
signature requests, input validation for usability, API integration,
transaction feedback, and clear presentation of authoritative
backend/on-chain state. It is not the source of truth for balances, deal
permissions, escrow state, or fund release.

### Technology

Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Stellar Wallets
Kit, a typed API client, and a test framework such as Vitest plus
Playwright.

Tailwind CSS v4 is configured using the CSS-first setup in
`src/app/globals.css` (`@import "tailwindcss";`) with
`@tailwindcss/turbopack` wired in `next.config.ts`.

### Prerequisites

Node.js LTS, package manager, Git, a Stellar-compatible browser wallet,
access to Trinity API, and a Stellar Testnet account funded with test
XLM.

### Local setup

``` bash
npm install
npm run dev
```

Use the package manager and versions pinned by the repository once
established. Add UI, wallet, API, and test dependencies deliberately
rather than installing unreviewed packages.

### Environment configuration

Create `.env.local` from `.env.example`. Typical values:
`NEXT_PUBLIC_APP_NAME=Trinity`,
`NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1`,
`NEXT_PUBLIC_STELLAR_NETWORK=testnet`, and
`NEXT_PUBLIC_STELLAR_EXPLORER_BASE_URL` set to the official testnet
explorer. Only public configuration belongs in `NEXT_PUBLIC_` variables.
Never put AI keys, database credentials, or wallet secrets in frontend
environment variables.

### Development workflow

1.  Pick the next unchecked task and create a focused branch.
2.  Implement only the task's stated scope and keep interfaces aligned
    with the other Trinity subsystems.
3.  Add or update tests before considering the task complete.
4.  Run formatting, linting, type checks, and relevant tests.
5.  Update documentation and `.env.example` when behavior or
    configuration changes.
6.  Commit the completed task with a descriptive message, then continue
    to the next task.

### Testing strategy

Use unit tests for utilities and schemas, component tests for
interactive UI, and Playwright end-to-end tests for wallet and deal
journeys. Mock external services for deterministic tests, then run a
smaller real-wallet Testnet acceptance suite.

### Testnet deployment

Deploy the Next.js app to a public HTTPS host such as Vercel. Configure
production environment variables, allowed API origins, CSP/security
headers, and a separate testnet deployment configuration. Publish the
repository and exact setup steps.

### Security and trust boundaries

Treat wallet signing as an explicit user action. Never request, store,
log, or transmit secret keys. Validate network and transaction details
before signature requests. Render AI output as untrusted suggestions.
The contract and backend must independently enforce permissions, deal
state, asset, and amount constraints.

### Definition of done

-   The feature works in the documented environment.
-   Validation and authorization are enforced by the appropriate trusted
    layer, not only by the UI.
-   Automated tests cover normal, invalid, unauthorized, and failure
    paths where applicable.
-   Errors are actionable and do not leak secrets or sensitive data.
-   Documentation and examples reflect the implemented behavior.
-   No private keys, API secrets, or production credentials are
    committed.
