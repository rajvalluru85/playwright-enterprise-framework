# ADR 0002: Inject page objects through fixtures

**Status:** Accepted

## Context

Test suites often grow a deep base-test hierarchy that constructs every page object up front.

## Decision

Extend Playwright's `test` with typed fixtures. Each page object is created lazily, only for tests that request it. `BasePage` is limited to shared navigation.

## Consequences

- Specs declare exactly the pages they use, which keeps them readable.
- No inheritance chain to untangle when a page changes.
- Adding a page is a two-step change: the class plus one fixture entry.
