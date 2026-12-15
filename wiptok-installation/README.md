# Wiptok Installation Package

This folder contains the master SOP, build script, and one self-contained
installation folder per supported IDE.

## Choose your IDE

| IDE | Installation folder | Artifact |
|---|---|---|
| VS Code | [`vscode/`](vscode/) | `wiptok-vscode-0.1.0.vsix` |
| IntelliJ IDEA or Android Studio | [`jetbrains/`](jetbrains/) | `wiptok-jetbrains-0.1.0.zip` |

Start with the [master installation SOP](SOP.md). Then follow the
step-by-step instructions in your IDE folder.

## Files

- [`SOP.md`](SOP.md) - complete installation, validation, and rollback procedure.
- [`WIPTOK-INSTALLATION-GUIDE.pdf`](WIPTOK-INSTALLATION-GUIDE.pdf) - combined
  PDF containing the master SOP and both IDE guides.
- [`WIPTOK-INSTALLATION-GUIDE.md`](WIPTOK-INSTALLATION-GUIDE.md) - editable
  source for the combined PDF.
- [`TEST-TEAM-EMAIL.md`](TEST-TEAM-EMAIL.md) - ready-to-send TEST release email.
- [`build-artifacts.ps1`](build-artifacts.ps1) - rebuild both IDE packages.
- [`vscode/`](vscode/) - VS Code package, installer, and instructions.
- [`jetbrains/`](jetbrains/) - JetBrains package, installer, and instructions.

Wiptok is an IDE extension, not a standalone application. There is no
standalone `.exe` installer.
