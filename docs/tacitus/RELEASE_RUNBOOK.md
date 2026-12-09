# Release and rollback runbook

Status: proposed controls, no production deployment authorized by this document.

## Preflight (all mandatory)
- Record exact commit and previous known-good artifact digest; preserve the upstream license, notices, modifications and corresponding-source offer for deployed revision.
- Run independent Node tests, browser acceptance, native opt-in and default/desktop regressions, typecheck/lint, all six builds, API/MCP/CLI/SDK and desktop tests.
- Check new brand routes, variant metadata, accessibility, credentials, data rights, privacy, retention, auth/tenant isolation and rate limiting. Do not enable inherited production actions or publishing.
- Configure independent staging resources and allowlisted DNS/auth/telemetry origins. Verify the service is not using upstream production credentials. Verify TLS, egress, asset/CSP errors and health. Obtain human release approval.
- For the static research preview, serve only the intended public/tacitus files. No live dashboard or hosted MCP promise unless verified. Retain noindex until publication is approved.

## Promotion
Deploy an immutable versioned artifact to independently provisioned staging, record build SHA and source URL, run acceptance checks, then promote only with approval. Take a backup of configuration and state before any stateful migration. Migration compatibility and rollback must be tested separately. Never route production to a development branch merely because it exists.

## Rollback
If health, security, auth, data rights, compatibility or required acceptance checks fail, halt promotion, restore the last verified artifact and known-good routing configuration. Do not roll back a database schema blindly: follow its tested migration plan or stop writes and recover from an approved backup. Rotate any exposed credentials and review incident impact. Record failed revision, recovery revision, timestamps, evidence, owner and unresolved risks. Re-run smoke checks after rollback.

## Release record
Commit / artifact digest / source offer / test logs / infrastructure owner / data-rights reviewer / approver / prior release / rollback drill result / deployment time. A missing field is a blocker, not a passed check.
