# Agent Harness Workflow

Install a production-ready `AGENTS.md` / `CLAUDE.md` workflow in one command, with health checks, context routing, and Codex + Claude Code compatibility.

```text
node path\to\agent-harness-workflow\scripts\install.mjs

[postinstall] PASS harness health - [HARNESS] score: 10/10
[postinstall] PASS context budget - within limits
[postinstall] PASS compact sync - JSON files parse
```

Agent Harness Workflow is a beginner-friendly template for using coding agents such as Codex and Claude Code in the same repository.

You do not need to understand "vibe coding" first. The intended experience is:

1. Give this README to your coding agent.
2. Say: **"Install this workflow into my current project."**
3. Let the agent run the installer and health check.
4. Read the generated `docs/AGENT_HARNESS_INSTALL_REPORT.md`.

The template gives your project:

- a lightweight read-only mode for questions and reviews
- a stricter execution mode for code changes
- a high-risk mode for schema, security, and cross-module changes
- shared rules for Codex, Claude Code, and other agents
- health checks that tell you when the workflow is getting too heavy

## Use Cases

Use this when:

- you use both Codex and Claude Code
- agents keep forgetting project rules
- your `CLAUDE.md` or `AGENTS.md` is getting too large
- reviews accidentally trigger full implementation workflow
- handoff is scattered across chat history or runtime memory
- you want a reusable harness across multiple repositories
- you need lightweight read-only mode plus strict execution gates

## Before / After

| Before | After |
|---|---|
| Every agent reads everything | Read-only tasks stay light |
| Rules live in memory or chat | Rules live in repository files |
| Review, planning, and implementation use the same heavy flow | Work is routed by task type |
| Handoff is scattered | Handoff lives in `docs/HANDOFF.md` |
| There is no signal when the harness bloats | `harness:health` reports the problem |
| Codex and Claude Code drift apart | Both share `AGENTS.md`, `CLAUDE.md`, and `agent_context.json` |

## Easiest Install: Ask An Agent

Copy this section into Codex, Claude Code, or another coding agent while the agent is opened inside your target project:

```text
Install Agent Harness Workflow into this repository.

Use the workflow README I provided as the source of truth.
Do the install automatically:
1. Locate the workflow folder that contains this README.
2. Run: node <workflow-folder>/scripts/install.mjs <target-repo>
3. Let the installer infer project name, dev server, typecheck, quick test, and release test from package.json.
4. If inference is wrong, rerun with explicit --project, --dev-server, --typecheck, --quick-test, or --release-test.
5. Let the installer run post-install checks automatically.
6. Read docs/AGENT_HARNESS_INSTALL_REPORT.md.
7. Report only the health score, post-install checks, and any commands the user still needs to customize.

Do not upload to GitHub. Do not copy raw Claude Code or Codex memory. Distill memory only if I explicitly allow it.
```

## Manual Install

From the project where you want to install the workflow:

```powershell
node path\to\agent-harness-workflow\scripts\install.mjs
```

Then run:

```powershell
npm run harness:health
```

The installer already runs post-install checks automatically. Manual checks are only needed if the installer reports `CHECK`.

If your project does not use npm, the files are still installed. Run the scripts directly:

```powershell
node scripts\harness-health.mjs
```

Usually no options are needed. The installer reads `package.json` and guesses common commands.

## Optional Settings

Use explicit settings only when auto-detection is wrong:

```powershell
node path\to\agent-harness-workflow\scripts\install.mjs --project=my-app --dev-server=http://localhost:3000 --typecheck="npm run typecheck"
```

Available options:

| Option | Default |
|---|---|
| `--project` | current folder name |
| `--dev-server` | inferred from framework, fallback `http://localhost:3000` |
| `--typecheck` | inferred from package scripts |
| `--quick-test` | inferred from package scripts |
| `--release-test` | inferred from package scripts |
| `--skip-postinstall` | do not run automatic checks |

## What Gets Added

```text
AGENTS.md                  Agent entrypoint
CLAUDE.md                  Claude Code workflow rules
CODEX.md                   Codex-specific adapter
agent_context.json         Machine-readable context route
docs/CURRENT.compact.json  Small project status snapshot
docs/INDEX.md              Human docs route
docs/HANDOFF.md            Cross-agent handoff log
docs/TESTING.md            Test preferences
scripts/*.mjs              Health, budget, sync, and gate helpers
docs/AGENT_HARNESS_INSTALL_REPORT.md  Install result and next-agent prompt
```

## Examples

See [examples/README.md](examples/README.md) for minimal install scenarios and expected output.

## After Install

Open `docs/AGENT_HARNESS_INSTALL_REPORT.md`. If all checks pass, tell your future coding agent:

```text
Follow AGENTS.md.
```

If the report contains `CHECK`, give the report to your agent and ask it to fix the listed command or configuration.

## Memory Policy

Claude Code memory and Codex memory are useful hints, not shared truth. Stable rules must live in repository files. Do not copy raw memory files into a project.

## GitHub Upload

This folder is ready to become a GitHub repository, but it does not initialize git or upload anything for you.

## Recommended GitHub Topics

```text
ai-agents
coding-agent
codex
claude-code
vibe-coding
agent-workflow
agent-harness
developer-tools
prompt-engineering
repository-template
automation
```

## Recommended Repository Description

```text
Beginner-friendly agent workflow template for Codex, Claude Code, and multi-agent coding projects.
```
