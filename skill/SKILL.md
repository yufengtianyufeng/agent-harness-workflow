---
name: agent-harness-workflow
description: Install or adapt a portable agent coding harness for repositories, including tiered startup modes, AGENTS/CLAUDE/CODEX templates, machine-readable context routing, GATE scripts, harness health checks, handoff discipline, and optional Claude Code/Codex memory migration. Use when a user asks to create, install, reuse, upload, or adapt a vibe-coding workflow across projects or agents.
---

# Agent Harness Workflow

Use this skill to install or adapt the workflow templates in this package.

## Workflow

1. Inspect the target repository before writing anything.
2. Locate the workflow root directory that contains this `SKILL.md` or README.
3. Run the installer: `node <workflow-root>/scripts/install.mjs <target-repo>`.
4. Let the installer infer project name, dev server, typecheck, quick test, and release test from `package.json`.
5. Rerun with explicit flags only when inference is wrong.
6. Ask whether the user wants to import local Claude Code or Codex memory.
7. If memory import is allowed, follow `references/memory-migration.md`; distill rules, never copy raw memory.
8. Let the installer run post-install checks unless the user explicitly asks for `--skip-postinstall`.
9. Read `docs/AGENT_HARNESS_INSTALL_REPORT.md`.
10. Report the health score, post-install checks, and any commands still needing customization.

## Adapters

- Claude Code reads `CLAUDE.md` as the workflow authority.
- Codex and other agents start from `AGENTS.md` and `agent_context.json`.
- Shared rules must live in repository files, not runtime memory.

## Resources

- Template map: `references/template-map.md`
- Memory migration policy: `references/memory-migration.md`
