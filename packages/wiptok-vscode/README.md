# Wiptok for VS Code

Local-first token estimates and query-aware context pruning.

## Commands

- **Wiptok: Open Token Dashboard** — paste or select context and inspect
  inferred token usage.
- **Wiptok: Analyze Current Selection** — analyze the selected editor text
  without changing the source.

The extension never uploads source code or telemetry. Token counts are inferred
and are not provider-reported usage.

## Development

```bash
pnpm --filter wiptok-vscode build
pnpm --filter wiptok-vscode test
```

Press `F5` in VS Code with this package opened as an extension development host.
