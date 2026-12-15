# Simmiller Installation SOP

## Scope

This procedure installs the Simmiller IDE packages for testing in a
non-production environment.

## Package types

- VS Code: `simmiller-vscode-0.1.0.vsix`
- IntelliJ IDEA/Android Studio:
  `simmiller-jetbrains-0.1.0.zip`
- No standalone `.exe` is provided.

## Prerequisites

- Windows 10 or Windows 11
- VS Code 1.95 or newer, or IntelliJ IDEA/Android Studio 2024.2 or newer
- Node.js 22.13 or newer
- pnpm 10.14.0
- Java 21 for the JetBrains build
- Gradle 9.2.1 for the JetBrains build

## Option A: Use the prebuilt packages

No development tools are required for this option.

### Install in VS Code

1. Open VS Code.
2. Press `Ctrl+Shift+P`.
3. Run **Extensions: Install from VSIX...**.
4. Select
   `simmiller-installation\artifacts\simmiller-vscode-0.1.0.vsix`.
5. Restart VS Code.

### Install in IntelliJ IDEA or Android Studio

1. Open **Settings > Plugins**.
2. Select the gear icon.
3. Choose **Install Plugin from Disk...**.
4. Select
   `simmiller-installation\artifacts\simmiller-jetbrains-0.1.0.zip`.
5. Restart the IDE.

## Option B: Build the packages from source

This option requires the prerequisites above.

From the repository root:

```powershell
.\simmiller-installation\build-artifacts.ps1
```

The script writes:

- `simmiller-installation\artifacts\simmiller-vscode-0.1.0.vsix`
- `simmiller-installation\artifacts\simmiller-jetbrains-0.1.0.zip`

You can then install them using the steps in Option A.

## Automated install scripts

From the repository root:

```powershell
.\simmiller-installation\install-vscode.ps1
```

The VS Code script installs the VSIX through the `code` CLI.

```powershell
.\simmiller-installation\install-jetbrains.ps1
```

The JetBrains script locates the IDE and displays the exact package path.
JetBrains requires the plugin ZIP to be selected through its UI.

## Functional validation

1. Restart the IDE after installation.
2. Open a source file with at least ten lines.
3. Select several lines.
4. In VS Code, press `Ctrl+Shift+P` and run
   **Simmiller: Analyze Current Selection**.
5. In JetBrains, run **Simmiller: Analyze Selection**.
6. Confirm the result shows input tokens, estimated tokens, saved tokens, and
   reduction.
7. Open **Simmiller: Open Token Dashboard** in VS Code or the **Simmiller**
   tool window in JetBrains.
8. Confirm the selected source remains unchanged.
9. Confirm no source code or telemetry is uploaded.

## Automated checks

```powershell
pnpm --filter @simmiller/core test
pnpm --filter simmiller-vscode test
```

For JetBrains:

```powershell
cd packages\simmiller-jetbrains
node scripts\check-plugin.mjs
gradle clean buildPlugin
```

## Rollback

- VS Code: uninstall **Simmiller** from the Extensions view.
- JetBrains: uninstall **Simmiller** from **Settings > Plugins**.
- Remove generated packages from `simmiller-installation\artifacts`.
