<div align="center">

<img src="https://img.shields.io/badge/Wiptok-local%20context%20pruning-orange?style=flat-square" alt="Wiptok">

# Less context. Same answer.

**Wiptok keeps the lines your AI question needs and leaves the rest behind.**

<a href="https://github.com/vjkakade/wiptok"><img src="https://img.shields.io/github/stars/vjkakade/wiptok?style=flat-square&color=F0A63C&label=stars" alt="GitHub stars"></a>
<a href="#license"><img src="https://img.shields.io/badge/license-Apache--2.0-green?style=flat-square" alt="License"></a>
<a href="#open-source"><img src="https://img.shields.io/badge/open%20source-general%20use-blue?style=flat-square" alt="Open source"></a>

Local-first. Open source. No account. No telemetry. No prompt upload.

**[Install](#install) · [How it works](#how-it-works) · [Dashboard](#dashboard) · [Validate](#validate) · [Privacy](#privacy) · [License](#license)**

</div>

---

## Before and after

| Full context | Wiptok context |
|---|---|
| Logs, source, diffs, JSON, and repeated tool output all reach the AI tool. | Query-relevant lines stay in source order. Repeated or unrelated lines can be omitted. |
| The original is easy to lose when context is manually shortened. | The exact original stays available locally for recovery. |
| Token use is difficult to compare across AI tools. | The dashboard records inferred savings by AI tool. |

Wiptok is a context-pruning layer. It does not rewrite your prompt and does not
change the source you selected.

## Install

### VS Code

1. Install [VS Code](https://code.visualstudio.com/) 1.95 or newer.
2. Download [`wiptok-vscode-0.1.0.vsix`](wiptok-installation/artifacts/wiptok-vscode-0.1.0.vsix).
3. Open the Command Palette with `Ctrl+Shift+P`.
4. Run **Extensions: Install from VSIX...**.
5. Select the downloaded VSIX and restart VS Code.

Use:

- **Wiptok: Analyze Current Selection**
- **Wiptok: Open Token Dashboard**

### IntelliJ IDEA and Android Studio

1. Download [`wiptok-jetbrains-0.1.0.zip`](wiptok-installation/artifacts/wiptok-jetbrains-0.1.0.zip).
2. Open **Settings > Plugins**.
3. Select the gear icon and choose **Install Plugin from Disk...**.
4. Select the ZIP and restart the IDE.

Use **Wiptok: Analyze Selection** or open the **Wiptok** tool window.

No standalone `.exe` installer is provided because Wiptok is an IDE plugin.
See the [installation SOP](wiptok-installation/SOP.md) for source builds,
validation, and rollback.

For one downloadable document, use the
[combined Wiptok installation guide](wiptok-installation/WIPTOK-INSTALLATION-GUIDE.pdf).

## How it works

Wiptok reads your query and selected context, scores lines by relevance, keeps
query matches and error lines, and preserves the original source order.

| Part | What it does |
|---|---|
| **Query-aware selection** | Keeps lines most relevant to the question |
| **Source-order preservation** | Keeps the selected context understandable |
| **Exact recovery** | Stores the original locally until recovery is cleared |
| **Fail toward original** | Passes the original through when pruning is not smaller |
| **Inferred estimates** | Estimates tokens without provider billing or usage data |
| **Local dashboard** | Shows runs and savings by AI tool |

Wiptok supports three pruning levels:

| Level | Intended behavior |
|---|---|
| Conservative | Keep more context |
| Balanced | Default balance of relevance and reduction |
| Aggressive | Keep less context |

## Use with AI tools

Wiptok can prepare context before you send it to:

- GitHub Copilot
- ChatGPT
- Claude
- Gemini
- Cursor
- Other AI tools

Wiptok does not call these providers or access their billing systems. Select
the AI tool in the dashboard to group local results and compare inferred
savings.

## Dashboard

The dashboard monitors:

- total runs;
- inferred input tokens;
- inferred output tokens;
- inferred tokens saved;
- inferred reduction percentage;
- savings grouped by AI tool;
- recent local runs.

Run it from source:

```powershell
pnpm --filter @wiptok/core build
pnpm --filter @wiptok/core dashboard
```

Open <http://127.0.0.1:4173>.

The dashboard stores recent runs only in browser local storage. It does not
send context, prompts, or telemetry anywhere.

## Validate

The automated tests verify:

- inferred token estimates;
- pass-through for short or vague input;
- pass-through when a candidate is not smaller;
- query-aware selection;
- exact source recovery;
- aggregate and per-AI-tool dashboard totals;
- VS Code extension manifest and build;
- JetBrains plugin structure, tests, and build.

Run:

```powershell
pnpm install --frozen-lockfile
pnpm --filter @wiptok/core test
pnpm --filter wiptok-vscode test
```

For JetBrains:

```powershell
cd packages\wiptok-jetbrains
node scripts\check-plugin.mjs
gradle clean test buildPlugin
```

The JetBrains plugin archive is written to
`packages\wiptok-jetbrains\build\distributions`.

## Products

| Product | Purpose |
|---|---|
| [`@wiptok/core`](packages/wiptok-core/) | Query-aware context pruning and exact recovery |
| [Wiptok for VS Code](packages/wiptok-vscode/) | Editor selection analysis and local dashboard |
| [Wiptok for IntelliJ IDEA and Android Studio](packages/wiptok-jetbrains/) | Selection analysis and local tool window |
| [Installation package](wiptok-installation/) | Prebuilt IDE artifacts and Windows setup SOP |

## Privacy

Wiptok runs locally.

- Source code and prompts are not uploaded.
- No account or API key is required.
- No telemetry is collected.
- Token counts are inferred estimates, not provider usage or billing.
- The dashboard stores recent runs in browser local storage only.

## Open source

Wiptok is public and open source for general use. You may inspect, use,
modify, and redistribute it under the Apache-2.0 license.

The project is independently maintained and does not depend on an external
service or account.

## License

Wiptok is licensed under the [Apache License 2.0](LICENSE).
