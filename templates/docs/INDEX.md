# Documentation Index

Use `agent_context.json` for machine-readable routing. This file explains the human route.

## Read-only Light Mode

```text
Required: AGENTS.md, docs/CURRENT.compact.json
Optional: docs/HANDOFF.md, related docs/code
```

Do not default-read `CLAUDE.md` for pure questions or review.

## Implementation Mode

```text
Required: AGENTS.md, CLAUDE.md, docs/CURRENT.compact.json, docs/INDEX.md
Optional: SSOT docs, active specs, architecture docs, tests, handoff
```

## Code Review

```text
Required: AGENTS.md, docs/CURRENT.compact.json, CODEX.md, relevant diff/code
Optional: CLAUDE.md for workflow review; security docs for security-sensitive changes
```

## Memory Migration

Read `skill/references/memory-migration.md` before importing rules from Claude Code or Codex memory.
