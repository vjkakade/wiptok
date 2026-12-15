# Wiptok Installation SOP

## Purpose

Install and validate Wiptok in a test environment without changing source
files or uploading prompts, source code, or telemetry.

## Supported IDEs

| IDE | Package | Instructions |
|---|---|---|
| VS Code | `wiptok-vscode-0.1.0.vsix` | [`vscode/README.md`](vscode/README.md) |
| IntelliJ IDEA or Android Studio | `wiptok-jetbrains-0.1.0.zip` | [`jetbrains/README.md`](jetbrains/README.md) |

## Common prerequisites

- Windows 10 or Windows 11
- The target IDE installed
- A local copy of this repository
- Permission to install IDE extensions

For source builds, also install:

- Node.js 22.13 or newer
- pnpm 10.14.0
- Java 21
- Gradle 9.2.1

## Option A: Install a prebuilt package

No Node.js, pnpm, Java, or Gradle installation is required.

1. Open the folder for your IDE:
   - [`vscode/`](vscode/)
   - [`jetbrains/`](jetbrains/)
2. Read the IDE-specific `README.md`.
3. Follow every numbered installation step.
4. Complete the validation checklist.
5. Record the IDE version and test result.

## Option B: Build both packages from source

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

## Validation checklist

For both IDEs:

- [ ] Wiptok is listed as installed and enabled.
- [ ] The Wiptok command or tool window appears.
- [ ] A sample selection is analyzed without changing the source.
- [ ] Input tokens, estimated output tokens, saved tokens, and reduction appear.
- [ ] The dashboard or tool window shows the result.
- [ ] No source code or telemetry leaves the machine.
- [ ] The exact source can be recovered by the core API.

## Rollback

- VS Code: uninstall **Wiptok** from the Extensions view.
- IntelliJ IDEA or Android Studio: uninstall **Wiptok** from
  **Settings > Plugins**.
- Delete generated package files only if they are no longer needed.

## Escalation

Record:

- IDE name and version;
- operating system version;
- package filename;
- exact step where the failure occurred;
- complete error text;
- whether the source build or prebuilt package was used.
