# TACITUS Observatory — 100-point rebrand and engineering board

Target: https://observatory.tacitus.me (proposed; DNS, hosting and TLS not yet verified). Original project: World Monitor by Elie Habib and contributors, AGPL-3.0-only. Preserve upstream attribution and all original capabilities. Do not repoint infrastructure before independent services exist.

Status: `[x]` = implementation present in branch, not necessarily release-tested; `[ ]` = pending. Status is updated only with commit evidence. Full production release requires separate verification. Implementation count: 49/100, including inherited work from earlier Observatory iterations. This is not a release certification; browser, hosted MCP and full-stack verification remain pending.

## Identity and brand

- [x] 001 — Define product name and hostname
- [x] 002 — Create original SVG mark
- [x] 003 — Create monochrome mark
- [x] 004 — Create original wordmark
- [x] 005 — Create social preview graphic
- [x] 006 — Create favicon
- [x] 007 — Create accessible palette and typography
- [x] 008 — Replace Observatory preview header and footer
- [x] 009 — Add upstream credit and license link
- [x] 010 — Create brand guide

## Web surfaces

- [x] 011 — Create TACITUS landing page
- [x] 012 — Add local product navigation
- [x] 013 — Create public About page
- [x] 014 — Add independent support route
- [x] 015 — Add privacy disclosure for preview
- [x] 016 — Add terms and data-use release gate
- [ ] 017 — Add independent canonical URLs
- [ ] 018 — Audit all six variant names
- [ ] 019 — Replace inherited variant SEO and structured data
- [ ] 020 — Replace inherited PWA manifest and app icons

## Visual system

- [x] 021 — Redesign Observatory workspace
- [x] 022 — Refine desktop and mobile grid
- [ ] 023 — Add keyboard focus and contrast checks
- [ ] 024 — Replace news dashboard brand controls
- [ ] 025 — Replace map loading and empty states
- [ ] 026 — Design map marker icon family
- [ ] 027 — Design country brief typography
- [ ] 028 — Design analyst chart family
- [ ] 029 — Rebuild error and offline screens
- [ ] 030 — Replace desktop packaging artwork

## Links and deployment

- [x] 031 — Document hostname and route topology
- [ ] 032 — Inventory external service origins
- [x] 033 — Classify attribution vs owned product links
- [ ] 034 — Audit Vercel redirects and rewrites
- [ ] 035 — Isolate Cloudflare zone and workers
- [ ] 036 — Separate Convex projects
- [ ] 037 — Separate OAuth and redirect origins
- [ ] 038 — Replace upstream telemetry destinations
- [ ] 039 — Configure staging domain after origin exists
- [ ] 040 — Verify DNS TLS and release rollback

## MCP and developer platform

- [x] 041 — Define independent MCP namespace
- [x] 042 — Implement local MCP stdio server
- [x] 043 — Expose evidence validation tool
- [x] 044 — Expose deterministic case analysis tool
- [x] 045 — Expose narrative matrix tool
- [x] 046 — Expose scenario sensitivity tool
- [x] 047 — Expose dependency stress tool
- [x] 048 — Document local MCP client setup
- [x] 049 — Add MCP protocol tests
- [ ] 050 — Migrate hosted MCP registry/auth/discovery and UI resources

## Analytical engineering

- [x] 051 — Implement explicit actor relationships
- [x] 052 — Distinguish relation evidence and inference
- [x] 053 — Build interactive actor graph
- [x] 054 — Add counterevidence and competing hypotheses
- [x] 055 — Add chronology and timeline filters
- [x] 056 — Improve narrative matrix
- [x] 057 — Add scenario comparison and sensitivity
- [x] 058 — Add supplier dependency stress
- [x] 059 — Add editable reviewed briefing workflow
- [x] 060 — Add portable context capsules

## Data and knowledge

- [x] 061 — Define versioned conflict grammar mapping
- [x] 062 — Design actor resolution contract
- [x] 063 — Design evidence provenance contract
- [ ] 064 — Verify data source license matrix
- [ ] 065 — Connect UN documentary sources
- [ ] 066 — Integrate independent feed ingestion
- [ ] 067 — Implement temporal case history
- [ ] 068 — Implement Neo4j adapter
- [ ] 069 — Benchmark against diplomatic corpus
- [x] 070 — Implement provenance-preserving graph export

## Compatibility and publication

- [x] 071 — Preserve upstream license and original author
- [x] 072 — Preserve six variant identifiers
- [ ] 073 — Keep legacy storage migration compatibility
- [ ] 074 — Audit REST endpoint contracts
- [ ] 075 — Audit SDK package identities and release credentials
- [ ] 076 — Audit CLI command migration
- [ ] 077 — Plan desktop app identifiers and updater separation
- [ ] 078 — Replace third-party marketplace metadata
- [x] 079 — Remove unsupported claims from new public copy
- [ ] 080 — Audit inherited trademark assets

## Security and reliability

- [x] 081 — Audit browser-visible environment flags
- [ ] 082 — Enforce input and output bounds
- [ ] 083 — Audit all upstream production workflows
- [ ] 084 — Verify no credentials in client bundle
- [ ] 085 — Review user data handling and retention
- [ ] 086 — Implement authentication and tenant isolation
- [ ] 087 — Add rate limits to hosted services
- [ ] 088 — Run dependency and license scans
- [ ] 089 — Add accessibility and mobile regression gates
- [x] 090 — Add release checklist and rollback procedure

## Verification and delivery

- [x] 091 — Verify original Git baseline
- [ ] 092 — Run standalone analytical tests
- [ ] 093 — Run local MCP test suite
- [ ] 094 — Run standalone browser acceptance
- [ ] 095 — Run full inherited lint and typecheck
- [ ] 096 — Build all six variants
- [ ] 097 — Run inherited browser/API/desktop tests
- [ ] 098 — Run independent staging smoke
- [ ] 099 — Verify public links and source offer
- [ ] 100 — Publish verified release and completion report


0.6 update: standalone support route, workspace/grid refinement, actor-filtered explicit relationship SVG, editable personally reviewed draft, validated capsule round trip and typed evidence graph export. Browser and full-stack verification pending; contrast, data-use/legal and hosted release gates remain open.

0.7 update: partial Conflict Grammar v1 three-layer export and sixth MCP tool, documented identity and provenance contracts, linked preview data-use policy and release/rollback runbook. These items mark documented contracts and implementations, not global resolution, complete primitive coverage, finalized legal terms or a tested production rollback. Nine focused grammar and in-process MCP smoke assertions passed; new Node/browser suites not executed in this turn.
