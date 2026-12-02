# ADR 0001: Use Playwright for new web UI automation

**Status:** Accepted

## Context

We need a web UI framework that is fast, stable and easy to debug in CI. The main candidates are Playwright and Selenium WebDriver.

## Decision

Use Playwright with TypeScript for new web UI and API test suites.

## Rationale

- Auto-waiting and web-first assertions remove most explicit-wait code, the largest source of flakiness.
- Built-in tracing, screenshots and video shorten failure triage.
- Browser contexts and `storageState` give cheap isolation and session reuse.
- Parallelism and sharding are built in.

## Consequences

- Selenium remains the right choice where a team has a large Java/WebDriver estate, an existing Selenium Grid investment, or needs WebDriver-based tooling such as Appium.
- Migration is incremental: new suites start in Playwright; legacy suites are migrated by risk and maintenance cost.
- A companion Selenium 4 (Java) reference framework is planned so both approaches can be compared.
