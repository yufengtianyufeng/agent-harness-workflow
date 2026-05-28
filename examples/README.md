# Examples

These examples show what the installer is expected to handle.

## Minimal Node

`examples/minimal-node/` contains only a tiny `package.json` and `agent_context.json`.

Expected behavior:

```text
node path\to\agent-harness-workflow\scripts\install.mjs
[postinstall] PASS harness health - [HARNESS] score: 10/10
```

## Vite App

For projects with a `vite` dependency or `dev: vite` script, the installer infers:

```text
dev server: http://localhost:5173
```

## Next App

For projects with a `next` dependency or `dev: next dev` script, the installer infers:

```text
dev server: http://localhost:3000
```

## Plain Repository

If no `package.json` exists, the installer still copies the workflow files and runs:

```text
node scripts\harness-health.mjs
```

The install report marks typecheck as `CHECK` so the next agent knows what to configure.
