# Architecture

## Principles

1. **Specs state intent.** A spec reads as a user journey. Locators, waits and HTTP calls live below it.
2. **Composition over inheritance.** Page objects are injected through fixtures. `BasePage` only holds navigation.
3. **Determinism first.** No hard-coded waits. Rely on Playwright auto-waiting and web-first assertions.
4. **Fast feedback.** Authenticate once, run in parallel, shard in CI.
5. **Debuggable failures.** Every retry captures a trace; every failure keeps a screenshot and video.

## Test lifecycle

```mermaid
sequenceDiagram
  participant S as setup project
  participant F as .auth/standard-user.json
  participant U as ui-* projects
  participant A as api project
  S->>F: log in once, save storageState
  F-->>U: reuse session for every UI test
  Note over A: no browser, runs independently
```

## Conventions

- One page object per page or major component, exposing actions and a few locators for assertions.
- Assertions stay in specs, not in page objects.
- Test data lives in `src/data/`; secrets come from environment variables, never from source.
- Tests that exercise login override `storageState` to start unauthenticated.

## Extending

Add a page object in `src/pages/`, register it in `src/fixtures/index.ts`, then use it by name in any spec.
