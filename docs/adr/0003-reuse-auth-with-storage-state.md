# ADR 0003: Reuse authentication with storageState

**Status:** Accepted

## Context

Logging in through the UI before every test is slow and makes unrelated tests depend on the login page.

## Decision

A `setup` project logs in once and saves `storageState`. UI projects depend on it and load the saved session. Tests that exercise login override the state to start unauthenticated.

## Consequences

- Large time savings across the suite, and fewer failures caused by login flakiness.
- The saved state lives in `.auth/` and is git-ignored.
- Tests needing a different user add another setup step and state file.
