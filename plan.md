# Migration Plan and Notes

This document captures remaining work, file mappings, assumptions, and TODOs for the side-by-side migration from the Java-based framework to Playwright + TypeScript.

## Status

- Scaffolded Playwright + TypeScript project with UI and API examples.
- Centralized config via dotenv (`src/utils/config.ts`).
- CI workflow created to run tests and upload HTML report artifact.

## Assumptions

- `BASE_URL`, `API_TOKEN`, and optional headers are provided via environment variables or GitHub Actions secrets.
- Login page route is `/login` and has accessible labels/placeholders. Adjust in `LoginPage.ts` if different.
- API endpoints used in examples (`/api/items`, `/api/users/1`) are placeholders; replace with real endpoints.

## Remaining Work (High-Level)

- Map all Selenium Page Objects and test classes to new TS POMs and specs.
- Implement real locators per application screens (prefer accessibility-first).
- Add shared fixtures for authenticated contexts if needed.
- Port Java utilities (config parsing, date helpers, data loading) to TS.
- Add ESLint configuration file (optional) and pre-commit hooks.
- Integrate any custom reporting requirements (if needed).
- Stabilize CI with environment-specific retries/workers as appropriate.

## Inventory / Mapping Table (to be completed in Step C)

The following mapping will link Java classes and tests from:
https://github.com/PilotFlyingJ/DAX-IM-QA/tree/DAX-IM-JL

to the new TS files in this repository. We will include:
- Selenium Page Objects → `src/pages/*` (TS POM classes and method parity)
- UI test classes → `tests/ui/*` (Playwright Test specs)
- RestAssured tests → `tests/api/*` (Playwright API specs)
- Java utilities → `src/utils/*` (TS modules)

TODO:
- Gather list of Java POMs and tests from the DAX-IM-JL branch.
- For each file, record:
  - Original Java path
  - New TS file path
  - Notes on locator changes and waits conversion
  - Any TODOs/product decisions needed

## Batch Conversion Plan (will expand in Step D)

1. Select a feature area (e.g., Authentication).
2. Export a list of Java POMs and tests for that area.
3. For each POM:
   - Create corresponding TS class in `src/pages`.
   - Replace WebDriver locators with Playwright accessibility-first locators.
   - Add docstring linking original Java path.
4. For each test class:
   - Convert to Playwright spec(s) under `tests/ui` or `tests/api`.
   - Use web-first `expect` assertions and remove explicit waits.
5. Run locally and in CI, refine locators and assertions.
6. Repeat per area until complete.

We will provide reusable prompts in Step D to automate these batches.