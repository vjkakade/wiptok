# Wiptok for VS Code

## What you need

- Windows 10 or Windows 11
- VS Code 1.95 or newer
- [`wiptok-vscode-0.1.0.vsix`](wiptok-vscode-0.1.0.vsix)

## Install the prebuilt package

1. Open VS Code.
2. Press `Ctrl+Shift+P`.
3. Run **Extensions: Install from VSIX...**.
4. Select `wiptok-vscode-0.1.0.vsix` from this folder.
5. Wait for the installation confirmation.
6. Restart VS Code.

## Automated install

From the repository root:

```powershell
.\wiptok-installation\vscode\install-vscode.ps1
```

The script requires the `code` command to be available on `PATH`.

## Verify the installation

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

## Build from source

From the repository root:

```powershell
pnpm install --frozen-lockfile
pnpm --filter wiptok-vscode test
```

The package is rebuilt by:

```powershell
.\wiptok-installation\build-artifacts.ps1
```

## Uninstall

1. Open the Extensions view.
2. Find **Wiptok**.
3. Select **Uninstall**.
4. Restart VS Code.
