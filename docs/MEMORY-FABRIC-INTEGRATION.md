# The-Hive ↔ GAIA Memory Fabric

Status: declarative integration binding; central Memory Fabric v2 is merged in `machackabook/NEXUS-SENTINEL-LEDGER` main. Runtime transport remains disabled pending authenticated endpoint, scoped credentials and integration tests.

## Project role

agent collaboration and task coordination.

## Shared contract

Use `GAIA_MEMORY_EVENT_V1` from `machackabook/NEXUS-SENTINEL-LEDGER`. Emit only the event classes listed in `.gaia/memory-fabric.json`; consume only explicitly approved event classes listed there.

## Safety and provenance

- Local-first operation; cross-repository transport remains disabled until an authenticated endpoint and scoped credentials are configured outside Git.
- Default cross-project read is deny. No raw chat ingestion, secrets, cookies, credentials, private keys or unnecessary personal data.
- Preserve project-specific functionality and existing security controls.
- Events are observations/receipts, not authorization to execute actions or mutate another repository.
- ADAM promotion remains Observe → Propose → Validate → Promote. Unverified data stays quarantined.
- Every shared artifact must carry source reference, revision/commit, digest and validation status.

## Allowed event classes

Emit: `agent.task.receipt`, `agent.decision.summary`.  
Consume: `approved.knowledge.card`, `project.status`.

No remote service is presumed to exist. Enable federation only after transport, identity, authorization, idempotency, quarantine, audit and recovery tests pass.
