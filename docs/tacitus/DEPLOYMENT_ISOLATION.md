# Deployment isolation review — release blocker

Baseline: 2425d8444c48f4b8d54dc2a95642a7ab189dc6d2. The inherited main branch was reported unprotected on 2026-12-09. No production deployment has been initiated.

## Confirmed inherited coupling

| File or surface | Risk | Required action before release |
| --- | --- | --- |
| .github/workflows/deploy-worker.yml | Cloudflare worker targets upstream API CORS deployment | Keep disabled until independently named worker, zone and credentials are configured |
| .github/workflows/convex-deploy.yml | Production backend deployment on main push | Disable or retarget to isolated TACITUS project and protected environment |
| .github/workflows/deploy-gate.yml | Upstream smoke-gate assumptions and scheduled status writes | Replace with repository-specific required checks after baseline |
| vercel.json | Host-specific upstream redirects, docs and API routing | Audit all redirects and external destinations; avoid redirecting users to upstream branded product unintentionally |
| vite.config.ts | Upstream proxy host | Retarget only after provider rights and local proxy contract tests |
| CLI / SDK / release workflows | Upstream package identities and registry destinations | Preserve client licenses; use distinct package names and publishing credentials before publishing |
| Tauri config and update feeds | App identifiers, desktop update channels and signing | Separate identifiers, signing, updater URLs and releases |
| Billing, telemetry and API keys | Upstream service and plan assumptions | Use independent projects; fail closed until configured |

## Operational sequence

1. Audit repository Actions permissions, secrets, environments, and workflow triggers from GitHub settings. Do not disclose secret values.
2. Disable or gate inherited production and publishing workflows before opening a PR or merging to main; do not enable all upstream workflows blindly.
3. Establish read-only CI on a clean checkout with no production secrets. Run existing lint/typecheck/build and all variant smoke tests, then desktop, CLI, SDK and Docker validation.
4. Protect main with required status checks, review and rollback controls; use repository-specific CI.
5. Provision separately named staging resources and verify domain, OAuth, source offer, telemetry, rate limits, data licenses and egress before live integration.
6. Record test evidence and exact commit SHA; no production promotion until all gates are green.

This is an audit and proposed control plan, not proof that repository settings or workflows have already been changed. The Observatory preview is isolated as static assets and does not make API calls. The full monitor still needs independent configuration and verification.
