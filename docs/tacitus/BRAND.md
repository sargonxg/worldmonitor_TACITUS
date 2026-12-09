# TACITUS Observatory — identity and deployment contract

Product: TACITUS Observatory
Tagline: Evidence before inference.
Proposed public origin: https://observatory.tacitus.me
Parent organization: https://tacitus.me
Source: https://github.com/sargonxg/worldmonitor_TACITUS
Original project: https://github.com/koala73/worldmonitor (Elie Habib and contributors).

## Identity

The Observatory mark is an original geometric aperture and meridian. Palette: ink #101A20, panel #19262D, parchment #E7E7D9, brass #D8B87F, muted teal #7DA99A. Use system sans for prose and monospace for data. Preserve contrast and keyboard focus. Never imply that TACITUS is the official World Monitor service.

## Route contract (proposed, not live)

| Surface | Target |
|---|---|
| Product | https://observatory.tacitus.me/ |
| Analyst workspace | /tacitus/index.html |
| Monitoring dashboard | /dashboard |
| Public MCP transport | /mcp (pending independent hosting/auth) |
| Discovery | /.well-known/mcp (pending) |
| API | /api (pending independent backend) |
| Source | GitHub branch or exact deployed release commit |
| Privacy, terms, support | TACITUS-controlled documents, not upstream policies |

All six upstream variants must remain available. Keep protocol identifiers and storage keys compatible until explicit migrations exist; do not rename OAuth identifiers, registry packages, resource URIs, production API hosts, or release channels by string replacement. Upstream links used for attribution and third-party sources remain legitimate. Product links, claims, account identity, billing, telemetry, and docs must be independently reviewed before publication. No upstream credentials or assets may be represented as TACITUS-owned.

Local MCP identity: tacitus-observatory; local stdio only, no account, billing, live data or HTTP service. Hosted MCP is a separate future migration; upstream tool names and capabilities are preserved, and no upstream hosted service is advertised as TACITUS.

The existing `VITE_ENABLE_TACITUS_HANDOFF=true` opt-in web flag also enables the new dashboard header, source link, mobile navigation and footer attribution. Default builds and desktop remain unchanged. The preview's own manifest and favicon are new; all six inherited variant manifests and native app icons still require controlled migration. The workspace link to /dashboard requires an integrated deployment.
