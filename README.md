# Playwright Enterprise Framework

[![CI](https://github.com/rajvalluru85/playwright-enterprise-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/rajvalluru85/playwright-enterprise-framework/actions/workflows/ci.yml)

A reference Playwright + TypeScript test architecture, built from 13+ years of designing automation for regulated banking and payments platforms. It targets two public demo systems ([SauceDemo](https://www.saucedemo.com) for UI, [Restful-Booker](https://restful-booker.herokuapp.com) for API) so the focus stays on **structure**, not the app under test.

## Architecture

```mermaid
flowchart LR
  Spec[Specs] --> Fixtures[Typed fixtures]
  Fixtures --> Pages[Page objects]
  Fixtures --> Client[API client]
  Pages --> Base[BasePage]
  Setup[auth.setup] -- storageState --> Spec
  Data[Test data] --> Spec
```

| Layer | Location | Responsibility |
|---|---|---|
| Specs | `tests/` | Intent only: no locators, no HTTP plumbing |
| Fixtures | `src/fixtures/` | Inject page objects per test |
| Page objects | `src/pages/` | Locators and user actions, built on `BasePage` |
| API client | `src/api/` | Typed wrapper over the booking API |
| Test data | `src/data/` | Credentials and customer data, separate from logic |
| Config | `src/config/`, `playwright.config.ts` | Environments, projects, reporters |

Design decisions are recorded in [`docs/adr/`](docs/adr) and summarized in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## What it demonstrates

- **Strict TypeScript** (`strict`, `noUncheckedIndexedAccess`) with a type-check gate in CI
- **Auth reuse**: log in once in a setup project, share `storageState` across UI projects
- **Cross-browser projects**: Chromium, Firefox and WebKit, plus a separate API project
- **Stable locators**: `data-test` test ids via `testIdAttribute`, no CSS/XPath chains, no hard waits
- **Resilience**: CI retries, trace on first retry, screenshots and video on failure
- **Sharded CI**: GitHub Actions matrix runs the suite in parallel shards and uploads reports

## Getting started

```bash
npm install
npx playwright install --with-deps
npm test                 # everything
npm run test:ui          # Chromium UI only
npm run test:api         # API only
npm run report           # open the HTML report
```

Override targets with `BASE_URL` and `API_URL` (see `.env.example`).

## Roadmap

- Visual regression and accessibility checks
- Merged sharded HTML report
- Contract tests for the API layer

## License

MIT
