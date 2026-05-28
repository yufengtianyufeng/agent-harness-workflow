# Memory Migration

Runtime memory is useful input, not workflow authority. Claude Code and Codex do not share memory, and new projects may have none. Stable behavior must be written into repository files.

## Migratable Rules

| Memory signal | Repository destination |
|---|---|
| Run GATE after code changes and commit when required | `CLAUDE.md` and `docs/checklists/gate.md` |
| GATE failures block completion | `CLAUDE.md` |
| Bugs require evidence/root cause before fixing | `CLAUDE.md` |
| E2E tests default to headless; headed only when user asks to watch | `docs/TESTING.md` |
| Do not add `Co-Authored-By` unless desired | `CLAUDE.md` |
| Execution tasks require instruction review | `CLAUDE.md` |
| Cross-agent state must be repository handoff, not memory | `AGENTS.md` and `docs/HANDOFF.md` |

## Do Not Migrate

| Do not copy | Reason |
|---|---|
| Business-specific product facts | Not portable across projects |
| Local machine paths | Breaks on other machines |
| Session IDs or transient reminders | Not stable workflow rules |
| Personal identity details | Privacy and portability risk |
| Expired phase status | Becomes stale quickly |
| Credentials, auth secrets, or private access material | Security risk |
| Raw memory files | Memory is not a shared source of truth |

## Migration Procedure

1. Ask the user before reading local memory.
2. Read only likely summary/rule files.
3. Extract stable, cross-project preferences.
4. Map each accepted rule to a repository file.
5. Ask for confirmation before writing distilled rules.
6. Never copy original memory files into the target repository.

If memory conflicts with repository docs, repository docs win unless the user explicitly asks to update them.

