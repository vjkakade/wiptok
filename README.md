# Wiptok

Wiptok is a local-first context-pruning tool for developers. It keeps the
lines most relevant to a query, preserves source order, and stores the exact
original so omitted context can be recovered.

## Quick start for testers

1. Install [VS Code](https://code.visualstudio.com/) 1.95 or newer.
2. Download [`simmiller-vscode-0.1.0.vsix`](simmiller-installation/artifacts/simmiller-vscode-0.1.0.vsix).
3. In VS Code, open the Command Palette with `Ctrl+Shift+P`.
4. Run **Extensions: Install from VSIX...**.
5. Select the downloaded VSIX.
6. Restart VS Code.
7. Open a text or source file, select several lines, and run
   **Simmiller: Analyze Current Selection**.
8. Run **Simmiller: Open Token Dashboard** to review the result.

For IntelliJ IDEA or Android Studio, use the
[`simmiller-jetbrains-0.1.0.zip`](simmiller-installation/artifacts/simmiller-jetbrains-0.1.0.zip)
through **Settings > Plugins > Gear icon > Install Plugin from Disk...**.

The packages are IDE plugins, not standalone `.exe` applications.

## Products

- `@simmiller/core` - query-aware context pruning and exact recovery.
- Simmiller for VS Code - editor selection analysis and a local dashboard.
- Simmiller for IntelliJ IDEA and Android Studio - selection analysis and a
  local tool window.

## Installation and testing

Follow the [Simmiller installation SOP](simmiller-installation/SOP.md) for:

- prerequisite checks;
- automated package builds;
- VS Code and JetBrains installation;
- functional validation;
- rollback steps.

Prebuilt IDE packages are in
[simmiller-installation/artifacts](simmiller-installation/artifacts/).

## Developer validation

```powershell
pnpm install --frozen-lockfile
pnpm --filter @simmiller/core test
pnpm --filter simmiller-vscode test
```

The JetBrains plugin build requires Java 21 and Gradle 9.2.1:

```powershell
cd packages/simmiller-jetbrains
gradle clean buildPlugin
```

The plugin archive is written to
`packages/simmiller-jetbrains/build/distributions`.

## Privacy

Wiptok runs locally. It does not upload source code or telemetry. Token counts
are inferred estimates, not provider-reported usage or billing.
