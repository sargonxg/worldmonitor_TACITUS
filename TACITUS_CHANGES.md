# TACITUS changes

## 2026-12-09 — Observatory research foundation

- Record exact original upstream and license boundaries.
- Add a standalone, dependency-free research workspace and five manual-case analytical views under public/tacitus.
- Add deterministic case validation, provenance references, concentration calculation, conditional scenario arithmetic, evidence-linked Markdown export, and tests.
- No original monitor files, APIs, desktop/CLI/SDKs, workflows, or licenses changed. No live deployment authorized by this change.

See docs/tacitus/RELEASE_PLAN.md for limitations and next gates.

## 2026-12-09 — Structured workspace and headline interchange

- Add form-based evidence, actor, claim, dependency and scenario entry; editable case titles, file import and record counts.
- Add a bounded manual serialized NewsItem interchange adapter, duplicate URL detection, synthesized-date rejection and headline-only labels.
- Keep live monitor integration and deployment disabled pending regression and infrastructure audit. Preserve all inherited code.

## 2026-12-09 — Preview security and release isolation

- Add a restrictive preview CSP, reject credential-bearing evidence links, and expose actor IDs and selection.
- Document inherited production deployment coupling and mandatory isolation gates in docs/tacitus/DEPLOYMENT_ISOLATION.md.

## 2026-12-09 — Monitor handoff and evidence views

- Add opt-in, web-only news-panel export of actual loaded headlines or clusters; local JSON download, no new remote API.
- Add headline file import, searchable chronological evidence and bounded shared-evidence connections.
- Preserve default and desktop behavior; native integration and browser validation remain release gates.
