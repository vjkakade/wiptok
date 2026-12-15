# Wiptok for IntelliJ IDEA and Android Studio

## What you need

- Windows 10 or Windows 11
- IntelliJ IDEA or Android Studio 2024.2 or newer
- [`wiptok-jetbrains-0.1.0.zip`](wiptok-jetbrains-0.1.0.zip)

## Install the prebuilt package

1. Open IntelliJ IDEA or Android Studio.
2. Open **Settings**.
3. Select **Plugins**.
4. Select the gear icon.
5. Choose **Install Plugin from Disk...**.
6. Select `wiptok-jetbrains-0.1.0.zip` from this folder.
7. Confirm the plugin is enabled.
8. Restart the IDE.

## Automated helper

From the repository root:

```powershell
.\wiptok-installation\jetbrains\install-jetbrains.ps1
```

The helper locates the IDE and prints the package path. JetBrains requires
the ZIP to be selected in its plugin UI.

## Verify the installation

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

## Build from source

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

The generated ZIP is copied to this folder.

## Uninstall

1. Open **Settings > Plugins**.
2. Find **Wiptok** under **Installed**.
3. Select **Uninstall**.
4. Restart the IDE.
