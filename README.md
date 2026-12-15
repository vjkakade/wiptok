# Wiptok

Wiptok is a local-first context-pruning tool for developers. It keeps the
lines most relevant to a query, preserves source order, and stores the exact
original so omitted context can be recovered.

## Quick start for testers

1. Install [VS Code](https://code.visualstudio.com/) 1.95 or newer.
2. Download [`wiptok-vscode-0.1.0.vsix`](wiptok-installation/artifacts/wiptok-vscode-0.1.0.vsix).
3. In VS Code, open the Command Palette with `Ctrl+Shift+P`.
4. Run **Extensions: Install from VSIX...**.
5. Select the downloaded VSIX.
6. Restart VS Code.
7. Open a text or source file, select several lines, and run
   **Wiptok: Analyze Current Selection**.
8. Run **Wiptok: Open Token Dashboard** to review the result.

For IntelliJ IDEA or Android Studio, use the
[`wiptok-jetbrains-0.1.0.zip`](wiptok-installation/artifacts/wiptok-jetbrains-0.1.0.zip)
through **Settings > Plugins > Gear icon > Install Plugin from Disk...**.

The packages are IDE plugins, not standalone `.exe` applications.

## Use with AI tools

Wiptok reduces the context sent to an AI tool by keeping query-relevant lines,
preserving source order, and retaining the exact original locally. It can be
used before sending context to GitHub Copilot, ChatGPT, Claude, Gemini,
Cursor, or another AI tool.

The dashboard lets you select the AI tool for each run and shows:

- total runs;
- inferred input and output tokens;
- inferred tokens saved;
- reduction percentage;
- savings grouped by AI tool.

This monitoring is local to the dashboard. Wiptok does not call an AI
provider, access provider billing data, or claim provider-reported token
counts. The values are inferred estimates from UTF-8 byte size.

### Validation

The automated core tests verify:

- inferred token estimates;
- pass-through when input is short, vague, or not smaller;
- query-aware selection;
- exact recovery of omitted source;
- aggregate and per-AI-tool dashboard totals.

Run the validation:

```powershell
pnpm --filter @wiptok/core test
pnpm --filter wiptok-vscode test
```

## Products

- `@wiptok/core` - query-aware context pruning and exact recovery.
- Wiptok for VS Code - editor selection analysis and a local dashboard.
- Wiptok for IntelliJ IDEA and Android Studio - selection analysis and a
  local tool window.

## Installation and testing

Follow the [Wiptok installation SOP](wiptok-installation/SOP.md) for:

- prerequisite checks;
- automated package builds;
- VS Code and JetBrains installation;
- functional validation;
- rollback steps.

Prebuilt IDE packages are in
[wiptok-installation/artifacts](wiptok-installation/artifacts/).

## Developer validation

```powershell
pnpm install --frozen-lockfile
pnpm --filter @wiptok/core test
pnpm --filter wiptok-vscode test
```

The JetBrains plugin build requires Java 21 and Gradle 9.2.1:

```powershell
cd packages/wiptok-jetbrains
gradle clean buildPlugin
```

The plugin archive is written to
`packages/wiptok-jetbrains/build/distributions`.

## Privacy

Wiptok runs locally. It does not upload source code or telemetry. Token counts
are inferred estimates, not provider-reported usage or billing.
