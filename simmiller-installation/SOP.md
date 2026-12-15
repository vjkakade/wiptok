# Simmiller Installation SOP

## Scope

This procedure installs the Simmiller IDE packages for testing in a
non-production environment.

## Prerequisites

- Windows 10 or Windows 11
- VS Code 1.95 or newer, or IntelliJ IDEA/Android Studio 2024.2 or newer
- Node.js 22.13 or newer
- pnpm 10.14.0
- Java 21 for the JetBrains build
- Gradle 8.x for the JetBrains build

## 1. Build the packages

From the repository root:

```powershell
.\simmiller-installation\build-artifacts.ps1
```

The script writes:

- `simmiller-installation\artifacts\simmiller-vscode-0.1.0.vsix`
- `simmiller-installation\artifacts\simmiller-jetbrains-0.1.0.zip`

## 2. Install in VS Code

Run:

```powershell
.\simmiller-installation\install-vscode.ps1
```

Restart VS Code. Confirm that `Simmiller: Open Token Dashboard` and
`Simmiller: Analyze Current Selection` appear in the Command Palette.

## 3. Install in JetBrains

Run:

```powershell
.\simmiller-installation\install-jetbrains.ps1
```

Restart the IDE. Open **Settings > Plugins > Installed**, confirm
**Simmiller** is enabled, and verify the **Simmiller** tool window appears.

## 4. Validate

1. Open a source file with several lines.
2. Select a block of text.
3. Run **Simmiller: Analyze Current Selection** in VS Code or
   **Simmiller: Analyze Selection** in JetBrains.
4. Confirm the analysis reports inferred tokens and reduction.
5. Open the Simmiller dashboard.
6. Confirm the selected source is not changed.
7. Confirm no source code or telemetry is uploaded.

## Rollback

- VS Code: uninstall **Simmiller** from the Extensions view.
- JetBrains: uninstall **Simmiller** from **Settings > Plugins**.
- Remove generated packages from `simmiller-installation\artifacts`.
