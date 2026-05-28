# Codex Adapter

Use this file for Codex-specific collaboration guidance. Keep shared workflow rules in `AGENTS.md`, `CLAUDE.md`, and `agent_context.json`.

## Review Mode

Default to read-only for review. Prioritize bugs, regressions, security risks, and missing tests. Do not edit files during review unless the user explicitly asks for implementation.

## Implementation Mode

Follow `AGENTS.md` startup routing, then `CLAUDE.md` execution rules. Prefer repository-local helpers and public indexes over new abstractions.

## Memory

Codex memory is not shared with Claude Code. Stable preferences must be written into repository docs. Treat memory as a hint, not authority.
