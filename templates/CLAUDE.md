# <PROJECT_NAME> Agent Harness

## Work Modes

| Mode | Trigger | Behavior |
|---|---|---|
| Read-only light mode | Questions, analysis, planning, review; no file changes | Answer directly. Do not run execution GATE. |
| Execution mode | Any file change | Run instruction review, pre-change checks, implementation, GATE, and commit if appropriate. |
| High-risk mode | Schema, routes/middleware, security, migrations, cross-module changes | Execution mode plus spec, confirmation, and security self-review. |

If a light-mode task discovers it needs edits, upgrade to execution mode before changing files.

## Instruction Review

For execution/high-risk work, first decide whether the request is reasonable:

```text
[Step 0] Instruction review: pass/fail — reason
```

Stop if the request would violate project rules, damage architecture, skip required GATE, introduce irreversible risk, or appears based on a misunderstanding.

## Agent Routing

For execution/high-risk work, state the recommended agent or sequence and the reason. If multiple agents are available, note when serial work is safer than parallel work.

## Hard Rules

| # | Rule |
|---|---|
| 1 | One task or feature per session. Avoid opportunistic scope expansion. |
| 2 | Track implementation work in the project tracking file before committing. |
| 3 | Bugs require evidence and root-cause analysis before fixing. |
| 4 | Reuse existing domain helpers, DTOs, validators, presenters, constants, and public barrels. |
| 5 | Large or high-risk changes require a brief spec before implementation. |
| 6 | GATE failures cannot be skipped; stop and fix. |
| 7 | After code changes, run GATE and commit when the project rules require it. |
| 8 | Do not add `Co-Authored-By` unless the project explicitly wants it. |
| 9 | Cross-agent state must be written to repository handoff docs, not left in runtime memory. |

## Pre-change Checks

Before editing code:

```text
□ Identify tracking ID or document why tracking is not needed.
□ Check SSOT / public indexes for existing implementation.
□ Identify affected tests and docs.
□ For high-risk work, write or read the relevant spec/security docs.
```

## GATE

Before saying work is complete:

```text
[GATE 1] Types/tests: <TYPECHECK_COMMAND>
[GATE 2] Dev server: <DEV_SERVER_URL>
[GATE 3] Diff self-review: no debug leftovers, no unintended files
[GATE 4] Tracking/handoff updated or explicitly N/A
[GATE 5] Docs aligned with behavior changes
```

Print real results. Do not fill in success without running the checks.

## Current State

Read `docs/CURRENT.compact.json` first. Read human docs only when the compact snapshot is insufficient.
