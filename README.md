# Wiptok

Wiptok is a local-first context-pruning tool for developers. It keeps the
lines most relevant to a query, preserves source order, and stores the exact
original so omitted context can be recovered.

## Products

- `@simmiller/core` - query-aware context pruning and exact recovery.
- Simmiller for VS Code - editor selection analysis and a local dashboard.
- Simmiller for IntelliJ IDEA and Android Studio - selection analysis and a
  local tool window.

## Installation

See the [Simmiller installation SOP](simmiller-installation/SOP.md). Prebuilt
IDE packages are stored in
[simmiller-installation/artifacts](simmiller-installation/artifacts/).

## Development

```powershell
pnpm install --frozen-lockfile
pnpm --filter @simmiller/core test
pnpm --filter simmiller-vscode test
```

The JetBrains plugin build requires Java 21 and Gradle 9:

```powershell
cd packages/simmiller-jetbrains
gradle clean buildPlugin
```

## Privacy

Wiptok runs locally. It does not upload source code or telemetry. Token counts
are inferred estimates, not provider-reported usage or billing.
