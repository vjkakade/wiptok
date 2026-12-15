# Wiptok for IntelliJ IDEA and Android Studio

The plugin adds a local token dashboard and analyzes selected editor text
without changing it or uploading it.

## Features

- **Wiptok** tool window with query-aware context pruning.
- **Wiptok: Analyze Selection** action.
- Inferred token estimates and reduction.
- Compatible with IntelliJ IDEA and Android Studio on the IntelliJ 2024.2+
  platform.

## Build

```bash
node scripts/check-plugin.mjs
gradle buildPlugin
```

The plugin archive is written to `build/distributions`.
