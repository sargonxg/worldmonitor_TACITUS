# TACITUS Observatory — engineering release plan

## Research build 0.5 (2026-12-09)

Open `public/tacitus/index.html` through a local static HTTP server (e.g. `python3 -m http.server 8080 --directory public`, then `http://localhost:8080/tacitus/index.html`). Vite copies public assets; verify deployment routing independently before release. The legacy monitor has only an opt-in news-panel export integration. The link to ../dashboard is intended for an integrated deployment, not the standalone static server.

Run `node --test tests/tacitus-observatory.test.mjs tests/tacitus-interchange.test.mjs tests/tacitus-views.test.mjs tests/tacitus-diagnostics.test.mjs`. The five views share a case editable via forms or JSON. Import a case file or manually paste serialized upstream NewsItem records; adapter fields are based on src/types/index.ts and src/services/rss.ts. Missing/synthesized publication dates and unsafe URLs are rejected, tracking parameters removed for deduplication, and imported headlines marked unverified with a shared unknown origin. An optional native news-panel download bridge is available in a web build with VITE_ENABLE_TACITUS_HANDOFF=true; export a headline or cluster to JSON, then use the preview's headline file import. Desktop and default builds do not show the action. This is a user-mediated local file handoff, not live ingestion. Timeline search and shared-evidence actor links are derived from the case; links do not assert political relationships. Native integration requires build and browser verification. Load the fictional example to explore. No API credentials, backend, AI, persistent storage, or live feeds are used. Inputs remain in page memory unless explicitly downloaded. Do not enter confidential data on an untrusted hosted origin.

## Engineering board / release gates

- Platform owner: record baseline, audit inherited CI, disable or retarget production workflows, inventory external hosts, credentials, billing, telemetry, package namespaces, desktop identifiers and data terms. Do not run upstream deployment jobs. Protect main. Verify upstream legal notices.
- Frontend owner: separate Observatory route, original branding, accessibility, mobile, keyboard navigation; native dashboard integration only after regression baseline. Browser-test the page and preserve all six variants.
- Knowledge owner: versioned case schema, provenance, claims vs observations vs assessments, stable IDs, graph adapters; verify data rights and source freshness. Origin labels are analyst-entered; no automatic verification.
- Analytical science owner: Dialectica actor/interest/constraint model and hypotheses; Doxa multilingual claims and syndication; Windtunnel scenario assumptions and later calibration; Atlas supply concentration and dependency network; Praxis evidence-linked briefing and editor review. Current tools are deterministic manual-input vertical slices, not full engines.
- Security owner: model isolation, tenant boundaries, least privilege, safe rendering, CSP, secret scanning, telemetry opt-in and export safety. No external model calls in preview.
- QA owner: execute existing lint, typecheck:all, build:full, variant builds, test and Playwright suites; desktop/CLI/SDK contracts, Docker self-host, API/MCP, load budgets, dependency license review. Record exact SHA and actual outcomes. No production release on unverified baseline.

## Next milestones

1. Verify self-hosted upstream baseline and isolate all deployment settings. Publish an exact source offer and independently configured staging environment.
2. Add native dashboard integration, evidence adapters, graph storage and migration contracts, independent source attribution and case history.
3. Deliver a live evidence-to-Dialectica-to-Praxis workflow with human review, benchmark against diplomatic corpus, then extend Doxa, Atlas and Windtunnel.
4. Add authenticated collaboration, export formats, MCP contracts, calibrated forecasts and security review. Ship only with reproducible tests and rollback.

## Known limitations

No automatic extraction, entity resolution, direct live ingestion, verified corroboration, graph database, forecast probabilities, diplomatic corpus integration or cloud deployment. HHI assumes a complete supplier share vector. Residual exposure is elementary conditional arithmetic, not a forecast. All example data are fictional. Original monitor functionality has not been executed in this iteration.

See [deployment isolation review](DEPLOYMENT_ISOLATION.md) before activating inherited CI or deploying. The preview uses a restrictive content security policy; verify compatibility with hosting headers during browser testing.

Research build 0.4 adds evidence-coverage diagnostics, an actor-by-frame count matrix, conditional adaptation sensitivity and isolated supplier loss calculations. These are transparent deterministic calculations; they are not calibrated forecasts or measures of narrative prevalence. The public opt-in flag is recorded in the inherited browser-secret allowlist and .env.example. Browser and full-stack checks remain required.

Research build 0.5 introduces original brand assets, a standalone landing and about page, an opt-in monitoring dashboard identity, and a separate local stdio MCP research server. See [BRAND.md](BRAND.md) and [REBRAND_100.md](REBRAND_100.md). Run `node --test tests/tacitus-*.test.mjs` from the repository root. Hosted MCP, dashboard variants, all legacy links, and independent deployment require further migration and validation. The proposed hostname is not a verified live service.

DIALECTICA now supports optional version-1 relationships and competing hypotheses, with declared/inferred relationship status, separate supporting/counter/uncertain evidence and an analyst-entered discriminating indicator. These appear in the workspace and PRAXIS export, and are not inferred automatically. Existing case files without these fields remain valid.
