# Template Map

Use `scripts/install.mjs` for normal installation. Manual copying is only needed when the target environment cannot run Node.

| Source | Target | Purpose |
|---|---|---|
| `templates/AGENTS.md` | `AGENTS.md` | Common agent entrypoint |
| `templates/CLAUDE.md` | `CLAUDE.md` | Claude Code workflow authority |
| `templates/CODEX.md` | `CODEX.md` | Codex-specific adapter |
| `templates/agent_context.json` | `agent_context.json` | Machine-readable context routing |
| `templates/docs/CURRENT.compact.json` | `docs/CURRENT.compact.json` | Machine-readable current state |
| `templates/docs/INDEX.md` | `docs/INDEX.md` | Human documentation routing |
| `templates/scripts/*.mjs` | `scripts/*.mjs` | Health, budget, sync, and gate helpers |

Localize placeholders after copying. Do not leave `<...>` values in a finished install.
