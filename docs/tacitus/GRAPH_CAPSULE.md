# Evidence graph and context capsule contracts (0.6)

Both formats are local interchange JSON, not authenticated or signed data.

- `tacitus.context-capsule` version 1 wraps the validated case. No stale generated analysis is included. Existing case version 1 stays accepted. Capsule import validates again. Do not send sensitive cases to another service without authorization.
- `tacitus.evidence-graph` version 1 exports a namespaced node for each source, actor, claim, dependency, scenario, relationship or hypothesis. Node records retain original content. Edges preserve evidence references, actor attribution, relationship endpoints and analyst-coded support/counter/ambiguous evidence. Edges do not assert independently verified fact. No automatic identity resolution is performed.
- Network display includes only explicit relationship records, not shared-source co-occurrence. It limits displayed relationships and supports actor selection. The list beneath the SVG retains direction, basis and cited evidence; SVG lines are undirected visual connectors.
- PRAXIS supports local editing and a personal-review label. Editing clears the label, analysis resets the draft, and export is explicit. Personal review is not an approval workflow, digital signature or independent verification.
- Capsule and graph exports do not connect to Neo4j or other services. Browser and interoperability tests still required.

## Future mapping
A versioned conflict-grammar contract should distinguish Actor, Claim, Interest, Constraint, Leverage, Commitment, Event and Narrative. Current case types cover only part of this model; do not claim complete compatibility. The typed graph is a portable starting point for grounding/context/reasoning adapters.
