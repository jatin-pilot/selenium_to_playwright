# Playwright + TypeScript Migration Framework

Side-by-side migration target for the Java-based Selenium/RestAssured framework.

## Prerequisites

- Node.js v20+ (recommended) or v18+
- Git
- For local HTML report viewing: `npx playwright show-report`

## Setup

```bash
git clone https://github.com/jatin-pilot/selenium_to_playwright.git
cd selenium_to_playwright
cp .env.example .env
# edit .env to set BASE_URL, API_TOKEN, credentials, etc.

npm ci
npm run prep
```

## Run tests

- All tests:

```bash
npm test
```

- UI tests only:

```bash
npm run test:ui
```

- API tests only:

```bash
npm run test:api
```

- Open HTML report:

```bash
npm run test:report
```

## Project structure

```text
.
├─ .github/workflows/playwright.yml
├─ .env.example
├─ package.json
├─ tsconfig.json
├─ playwright.config.ts
├─ src/
│  ├─ pages/               # Page Objects (POM)
│  ├─ fixtures/            # optional shared fixtures
│  └─ utils/               # config, logging, helpers
├─ tests/
│  ├─ ui/                  # UI specs
│  └─ api/                 # API specs
└─ test-data/
   └─ schemas/             # JSON Schemas for API validation
```

## CI behavior

- Runs on every push and pull request.
- Installs Playwright browsers.
- Executes tests and always uploads the HTML report artifact (`playwright-html-report`).
- Reads secrets for `BASE_URL`, `API_TOKEN`, and `DEFAULT_HEADERS` if configured in the repository’s settings.

## Conventions and migration notes

- Playwright Test runner is used (not Jest/Mocha).
- Prefer accessibility-first locators: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId`.
- Use web-first assertions (`await expect(...)`) and avoid static waits/sleeps.
- `playwright.config.ts` centralizes `baseURL`, `extraHTTPHeaders` (e.g., Authorization), retries, reporters, and tracing.
- Configuration via `.env` using dotenv (`src/utils/config.ts`), with environment-variable overrides.
- Reporting: HTML and JUnit reporters included; no external reporters added.
- Strict TypeScript enabled. Add TODO comments if a 1:1 migration isn’t clear.
- Each migrated file should include a docstring linking back to the original Java file path in the DAX-IM-JL branch.

## Next steps

- Migrate additional Page Objects and tests in batches.
- Create shared fixtures (e.g., pre-authenticated storage state) if needed.
- Port small Java utilities (dates, IDs, data loading) to `src/utils/*`.