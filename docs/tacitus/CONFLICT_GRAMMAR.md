# TACITUS conflict grammar interchange — version 1

This is the Observatory interchange contract, not a claim of compatibility with an external corpus. The current case format is retained. The export adds a typed, local graph without inventing political facts.

| Primitive | Mapping | Evidence boundary |
|---|---|---|
| Actor | Case actor ID, name and basis | Analyst-identified; not resolved globally |
| Claim | Claim ID, attributed actor, text and classification | Observation, allegation or assessment |
| Interest | One structured node per recorded actor interest | Inherits actor evidence and declared/inferred basis |
| Constraint | One structured node per recorded actor constraint | Inherits actor evidence and declared/inferred basis |
| Leverage | Not yet separately modelled | A dependency or relationship alone is not proof of leverage |
| Commitment | Not yet separately modelled | A claim is not automatically a commitment |
| Event | Not yet separately modelled | Publication date is not event date |
| Narrative | Frame label grouping claims | Analyst coding; not a measure of prevalence |

The grounding layer consists of evidence records and citations. The context layer contains actor, claim, interest, constraint and narrative nodes, plus explicit relationships, dependencies and scenarios. The reasoning layer contains competing hypotheses and typed support/counter/ambiguous edges. Export preserves these distinctions. Missing primitives remain explicitly listed; do not silently infer them.

## Actor identity resolution contract

Case-local actor IDs are authoritative within the capsule. Identical display names do not imply identity. External IDs, if added later, must include a namespace, identifier, provenance and verification status. Candidate matching must produce a reviewable proposed mapping; only human-approved, evidence-linked merges may change references. Retain an alias/merge audit trail and support reversal. Never merge entities based on spelling alone.

## Evidence provenance contract

Required legacy fields: id, source, publisher, origin, date, excerpt; optional HTTP(S) URL. Publication date is distinct from collection time, event date and validity time. Imported headlines are unverified and use the shared unknown-origin label. Analyst-entered origin labels are not verified independent corroboration. The planned extension records source identifier, retrieved timestamp, excerpt location, content hash where lawful, license/rights status and transformation lineage; absent values stay unknown. Do not store full third-party articles without rights. Do not expose sensitive evidence in logs or public issues.

## Local exports

`tacitus.conflict-grammar` version 1 is implemented by grammar.mjs. All IDs are namespaced and every edge points to an exported node. Missing primitives are listed. It is not a signed artifact, global identity registry, or Neo4j service. The existing context capsule remains the canonical editable case. No data leaves the user's page unless exported explicitly.
