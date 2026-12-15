# Wiptok Installation Guide

**Version 0.1.0**

This guide combines the master installation SOP with the step-by-step
instructions for VS Code and IntelliJ IDEA/Android Studio.

---

## 1. Installation SOP

### Purpose

Install and validate Wiptok in a test environment without changing source
files or uploading prompts, source code, or telemetry.

### Supported IDEs

| IDE | Package |
|---|---|
| VS Code | `wiptok-vscode-0.1.0.vsix` |
| IntelliJ IDEA or Android Studio | `wiptok-jetbrains-0.1.0.zip` |

### Common prerequisites

- Windows 10 or Windows 11
- The target IDE installed
- A local copy of this repository
- Permission to install IDE extensions

For source builds, also install:

- Node.js 22.13 or newer
- pnpm 10.14.0
- Java 21
- Gradle 9.2.1

### Option A: Install a prebuilt package

No Node.js, pnpm, Java, or Gradle installation is required.

1. Open the folder for your IDE:
   - `vscode`
   - `jetbrains`
2. Read the IDE-specific instructions.
3. Follow every numbered installation step.
4. Complete the validation checklist.
5. Record the IDE version and test result.

### Option B: Build both packages from source

From the repository root:

```powershell
.\wiptok-installation\build-artifacts.ps1
```

The script:

1. Runs the Wiptok core tests.
2. Runs the VS Code manifest and build checks.
3. Builds `vscode\wiptok-vscode-0.1.0.vsix`.
4. Runs the JetBrains plugin checks and tests.
5. Builds `jetbrains\wiptok-jetbrains-0.1.0.zip`.

### Validation checklist

For both IDEs:

- [ ] Wiptok is listed as installed and enabled.
- [ ] The Wiptok command or tool window appears.
- [ ] A sample selection is analyzed without changing the source.
- [ ] Input tokens, estimated output tokens, saved tokens, and reduction appear.
- [ ] The dashboard or tool window shows the result.
- [ ] No source code or telemetry leaves the machine.
- [ ] The exact source can be recovered by the core API.

### Rollback

- VS Code: uninstall **Wiptok** from the Extensions view.
- IntelliJ IDEA or Android Studio: uninstall **Wiptok** from
  **Settings > Plugins**.
- Delete generated package files only if they are no longer needed.

### Escalation

Record:

- IDE name and version;
- operating system version;
- package filename;
- exact step where the failure occurred;
- complete error text;
- whether the source build or prebuilt package was used.

---

## 2. VS Code installation

### What you need

- Windows 10 or Windows 11
- VS Code 1.95 or newer
- `wiptok-vscode-0.1.0.vsix`

### Install the prebuilt package

1. Open VS Code.
2. Press `Ctrl+Shift+P`.
3. Run **Extensions: Install from VSIX...**.
4. Select `wiptok-vscode-0.1.0.vsix` from the `vscode` folder.
5. Wait for the installation confirmation.
6. Restart VS Code.

### Automated install

From the repository root:

```powershell
.\wiptok-installation\vscode\install-vscode.ps1
```

The script requires the `code` command to be available on `PATH`.

### Verify the installation

1. Press `Ctrl+Shift+P`.
2. Confirm **Wiptok: Analyze Current Selection** appears.
3. Confirm **Wiptok: Open Token Dashboard** appears.
4. Open a text or source file.
5. Select at least ten lines.
6. Run **Wiptok: Analyze Current Selection**.
7. Enter a query such as `Why did checkout fail?`.
8. Confirm the result shows input, estimated output, saved tokens, and reduction.
9. Run **Wiptok: Open Token Dashboard**.
10. Confirm the dashboard displays the result.
11. Confirm the selected text remains unchanged.

### Build from source

From the repository root:

```powershell
pnpm install --frozen-lockfile
pnpm --filter wiptok-vscode test
```

The package is rebuilt by:

```powershell
.\wiptok-installation\build-artifacts.ps1
```

### Uninstall

1. Open the Extensions view.
2. Find **Wiptok**.
3. Select **Uninstall**.
4. Restart VS Code.

---

## 3. IntelliJ IDEA and Android Studio installation

### What you need

- Windows 10 or Windows 11
- IntelliJ IDEA or Android Studio 2024.2 or newer
- `wiptok-jetbrains-0.1.0.zip`

### Install the prebuilt package

1. Open IntelliJ IDEA or Android Studio.
2. Open **Settings**.
3. Select **Plugins**.
4. Select the gear icon.
5. Choose **Install Plugin from Disk...**.
6. Select `wiptok-jetbrains-0.1.0.zip` from the `jetbrains` folder.
7. Confirm the plugin is enabled.
8. Restart the IDE.

### Automated helper

From the repository root:

```powershell
.\wiptok-installation\jetbrains\install-jetbrains.ps1
```

The helper locates the IDE and prints the package path. JetBrains requires
the ZIP to be selected in its plugin UI.

### Verify the installation

1. Open a source file.
2. Select at least ten lines.
3. Open the editor context menu.
4. Run **Wiptok: Analyze Selection**.
5. Enter a query such as `Why did checkout fail?`.
6. Confirm the result shows input, estimated output, saved tokens, and reduction.
7. Open the **Wiptok** tool window from the right-side tool window area.
8. Paste context and select **Analyze context**.
9. Confirm the dashboard metrics appear.
10. Confirm the selected text remains unchanged.

### Build from source

From the repository root:

```powershell
cd packages\wiptok-jetbrains
node scripts\check-plugin.mjs
gradle clean test buildPlugin
```

The package is rebuilt by:

```powershell
.\wiptok-installation\build-artifacts.ps1
```

The generated ZIP is copied to the `jetbrains` folder.

### Uninstall

1. Open **Settings > Plugins**.
2. Find **Wiptok** under **Installed**.
3. Select **Uninstall**.
4. Restart the IDE.
