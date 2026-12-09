# Independent link migration: initial inventory

Verified against the inherited repository source on 2026-12-09.

| Surface | Current coupling | Migration decision |
| --- | --- | --- |
| index.html | World Monitor SEO, canonical URLs, pricing and reviews | Replace with truthful TACITUS metadata only after a complete variant generation audit; never copy reviews or subscriptions |
| src/config/variant-meta.ts | Six upstream variant names and dashboard origins | Retain keys; plan branded names and controlled canonical routing |
| src/config/variant-dashboard-html.ts | Upstream variant rewrite, metadata and favicon conventions | Modify generator and its tests together |
| src/app/panel-layout.ts | Header, GitHub link, author credit, external navigation, footer | Opt-in header, repo link, workspace navigation and attribution implemented; inherited reference/pricing links retained pending infrastructure |
| public/plugin.json | Original developer, marketplace, support, privacy and terms | Do not publish inherited manifest as TACITUS; independent hosted registration pending |
| public/mcp-server.md | Upstream transport and OAuth credentials | Keep inherited documentation clearly identified; new local TACITUS MCP setup is separate |
| public/mcp-setup.html | Upstream canonical, icon, account and transport | New local setup page at /tacitus/mcp.html; no hosted claims |
| api/mcp/registry/index.ts | Upstream metadata/resource namespace | Preserve existing tool contracts until hosted migration and compatibility tests |
| src-tauri/tauri.conf.json | Original desktop identifier, updater, binary and artwork | Independent packaging migration with side-by-side install and signing tests required |
| vercel.json / workflows | Upstream hosts, deploys and redirects | Review before enabling any CI/deployment; do not repoint without resources |
| public/favico, public/pwa, src-tauri/icons | Upstream visual assets | New preview SVG and manifest present; inherited binary icon/PWA suites still pending |

Run `node scripts/tacitus/audit-origins.mjs > tacitus-origin-audit.json` from a full Git checkout. It inventories candidate references in tracked text files without printing source lines, query strings or credential values. Categories are heuristics: attribution and third-party references must be preserved, and endpoint/protocol references reviewed rather than blindly replaced. Large or unreadable files are reported as skipped. This script is not a credential scanner and does not certify that every URL is independent.

Do not expose the unmodified inherited production services under the TACITUS name. Before public deployment, provision an independent origin, API/auth/telemetry/billing infrastructure, publish accurate legal and data-use terms, verify the exact source offer, and run the full inherited regression and release gates.
