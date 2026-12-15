# Wiptok for VS Code

Local-first token estimates and query-aware context pruning.

## Premium workspace experience

- Branded Wiptok activity-bar panel.
- Rich token dashboard with clear savings and reduction metrics.
- Status-bar savings after each analysis.
- Context-menu analysis for selected text.
- Local-only processing with no account or telemetry.

## Commands

- **Wiptok: Open Token Dashboard** — paste or select context and inspect
  inferred token usage.
- **Wiptok: Analyze Current Selection** — analyze the selected editor text
  without changing the source.

## Settings

- `wiptok.showStatusBar` — show or hide Wiptok savings in the status bar.

The extension never uploads source code or telemetry. Token counts are inferred
and are not provider-reported usage.

## Development

```bash
pnpm --filter wiptok-vscode build
pnpm --filter wiptok-vscode test
```

Press `F5` in VS Code with this package opened as an extension development host.
