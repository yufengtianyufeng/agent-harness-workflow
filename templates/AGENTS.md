# Agent Startup Guide

This file is the common entrypoint for Codex, Claude Code, and other coding agents. It does not replace `CLAUDE.md`; it tells agents what to read and which mode applies.

Use `agent_context.json` for task-specific context routing.

## Source Of Truth

- `CLAUDE.md` is the workflow authority for implementation and high-risk work.
- `agent_context.json` is the machine-readable context route.
- `docs/CURRENT.compact.json` is the machine-readable current-state snapshot.
- `docs/INDEX.md` explains documentation routing.
- `docs/HANDOFF.md` records cross-agent handoff.
- `docs/TESTING.md` records test strategy and preferences.
- Runtime memory is advisory only. Repository files are the source of truth.

## Startup Protocol

Choose the lightest safe mode:

| Mode | Read | Behavior |
|---|---|---|
| Read-only light mode | `AGENTS.md` + `docs/CURRENT.compact.json` | Answer, analyze, plan, or review without GATE. |
| Execution mode | Add `CLAUDE.md`, tracking files, and SSOT docs | Modify files only after pre-change checks, then run GATE. |
| High-risk mode | Add architecture/security/spec/ADR docs | Use execution mode plus explicit confirmation and security review. |

If uncertain, upgrade to the higher-risk mode.

## Memory Rule

Claude Code and Codex do not share runtime memory. If memory contains a stable rule, migrate the distilled rule into repository docs. Do not rely on raw memory for cross-agent behavior.

## Search Constraints

Exclude dependencies and build output by default:

```bash
rg --files -g '!node_modules' -g '!dist' -g '!build' -g '!coverage'
```

Do not default-read archives, generated output, dependency folders, or raw memory dumps.
