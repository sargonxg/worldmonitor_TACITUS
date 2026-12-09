# Observatory validation record — research build 0.4

## Executed

Node.js 22.16.0: 14/14 passing, zero failed or skipped, against copies of all four analytical modules and four test files whose Git blob hashes were verified against the repository. The full inherited checkout was not available because GitHub DNS was blocked in the execution environment.

- core: 4 tests
- interchange: 4 tests
- views: 2 tests
- diagnostics: 4 tests

The three static UI assets (index.html, observatory.css, observatory.mjs) were also copied and Git blob hashes matched. A Chromium/Playwright run was attempted but stopped at navigation: ERR_BLOCKED_BY_ADMINISTRATOR on the local preview URL. No browser assertions executed. No production deployment or inherited workflow activation occurred.

## Repeat locally or in isolated CI

From a full checkout, with Node 24 (upstream pinned version), installed dependencies and a Playwright Chromium browser:

```sh
node --test tests/tacitus-*.test.mjs
npx playwright test --config playwright.tacitus.config.mjs
```

The separate browser config starts a loopback-only static server, uses no production service, and tests initialization, five views, imports, exports, evidence entry, invalid JSON, responsive layout and unexpected requests. It is not a substitute for the inherited web/desktop/API/CLI/SDK regression suite. Do not activate inherited deployment or publishing workflows until the isolation review is resolved.

## Still required

Full upstream dependency installation and baseline, lint/typecheck/build, browser acceptance execution, opt-in native news-panel browser testing, independent service configuration, data-rights review and deployment smoke tests. Keep main unchanged until those gates are verified.
