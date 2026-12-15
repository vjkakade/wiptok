# Simmiller Installation Package

This folder contains the installation SOP and Windows packaging scripts for
Simmiller. It is intentionally separate from the source packages.

## Contents

- `SOP.md` - tested installation and validation procedure.
- `build-artifacts.ps1` - builds the VS Code VSIX and JetBrains plugin ZIP.
- `install-vscode.ps1` - installs the VS Code VSIX.
- `install-jetbrains.ps1` - installs the JetBrains plugin ZIP.
- `artifacts/` - generated IDE packages.

## Install without building

Use the prebuilt files in `artifacts/`:

- VS Code: run **Extensions: Install from VSIX...** and select
  `simmiller-vscode-0.1.0.vsix`.
- IntelliJ IDEA/Android Studio: use **Settings > Plugins > Install Plugin from
  Disk...** and select `simmiller-jetbrains-0.1.0.zip`.

No standalone `.exe` installer is included.

## Repository locations

- Core package: [`packages/simmiller`](../packages/simmiller/)
- VS Code extension: [`packages/simmiller-vscode`](../packages/simmiller-vscode/)
- JetBrains plugin: [`packages/simmiller-jetbrains`](../packages/simmiller-jetbrains/)

## Artifact format

Simmiller is an IDE extension, not a standalone application. It does not have
an `.exe` installer:

- VS Code installs a `.vsix` package.
- IntelliJ IDEA and Android Studio install a `.zip` plugin archive.

Do not use a standalone `.exe` unless a future release explicitly publishes
one.
