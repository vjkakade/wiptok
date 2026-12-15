# Wiptok TEST Release - Team Email

**Subject:** Wiptok TEST release: download and test the VS Code or JetBrains plugin

---

Hi Team,

We are pleased to share the Wiptok TEST release for testing.

Wiptok helps reduce the context sent to AI tools by keeping only the lines that
are relevant to your question. It works locally and does not upload source code,
prompts, or telemetry.

Please use the links below to download the installation guide and the plugin
for your IDE.

## Download

- [Wiptok installation guide (PDF)](https://github.com/vjkakade/wiptok/blob/main/wiptok-installation/WIPTOK-INSTALLATION-GUIDE.pdf)
- [VS Code plugin](https://github.com/vjkakade/wiptok/tree/main/wiptok-installation/vscode)
- [JetBrains plugin](https://github.com/vjkakade/wiptok/tree/main/wiptok-installation/jetbrains)

## VS Code testing steps

1. Download `wiptok-vscode-0.1.0.vsix`.
2. Open VS Code.
3. Press `Ctrl+Shift+P`.
4. Run **Extensions: Install from VSIX...**.
5. Select the downloaded VSIX file.
6. Restart VS Code.
7. Open a text or source file and select at least ten lines.
8. Press `Ctrl+Shift+P`.
9. Run **Wiptok: Analyze Current Selection**.
10. Enter a query such as `Why did checkout fail?`.
11. Run **Wiptok: Open Token Dashboard**.
12. Check that input tokens, estimated output tokens, saved tokens, and reduction
    are displayed.

## IntelliJ IDEA or Android Studio testing steps

1. Download `wiptok-jetbrains-0.1.0.zip`.
2. Open **Settings > Plugins**.
3. Click the gear icon.
4. Select **Install Plugin from Disk...**.
5. Select the downloaded ZIP file.
6. Restart the IDE.
7. Open a source file and select at least ten lines.
8. Run **Wiptok: Analyze Selection** from the editor context menu.
9. Enter a query such as `Why did checkout fail?`.
10. Open the **Wiptok** tool window.
11. Check that the token metrics appear.

## Please validate

- The selected source remains unchanged.
- The result is relevant to your query.
- Token savings and reduction are shown.
- No source code or prompt is uploaded.
- The plugin works without an account or API key.

## Feedback

Please share the following details:

- IDE name and version
- Operating system and version
- VSIX or ZIP filename
- Steps completed
- Screenshot of the result
- Any error message or issue observed

If you face any issue, please send the exact step where it failed and the complete
error message.

Thank you for testing Wiptok and helping us improve it.

Regards,
Wiptok Team
