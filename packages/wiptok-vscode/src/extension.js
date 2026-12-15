import * as vscode from "vscode";
import { Wiptok } from "@wiptok/core";

const wiptok = new Wiptok();

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function metric(label, value, accent = false) {
  return `<article class="${accent ? "accent" : ""}"><span>${label}</span><strong>${value}</strong></article>`;
}

function dashboardHtml(result, compact = false) {
  const nonce = `${Date.now()}${Math.random()}`;
  const resultHtml = result
    ? `<div class="metrics">
        ${metric("Input tokens", result.metrics.inputTokens)}
        ${metric("Estimated use", result.metrics.outputTokens)}
        ${metric("Tokens saved", result.metrics.savedTokens, true)}
        ${metric("Reduction", `${result.metrics.reductionPct}%`, true)}
      </div>
      <div class="status ${result.passedThrough ? "muted" : ""}">
        <span>${result.passedThrough ? "Pass-through" : "Context optimized"}</span>
        <p>${result.passedThrough
          ? "The original was kept because pruning was not smaller or the query was too vague."
          : `${result.metrics.outputLines} of ${result.metrics.inputLines} lines retained. Exact source is recoverable locally.`}</p>
      </div>
      <label for="output">Candidate context</label>
      <textarea id="output" readonly>${escapeHtml(result.output)}</textarea>`
    : `<div class="empty">
        <div class="empty-icon">W</div>
        <h2>Ready to optimize context</h2>
        <p>Select text in an editor, then run Wiptok analysis.</p>
        <button id="analyze">Analyze current selection</button>
      </div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'">
<style nonce="${nonce}">
:root{color-scheme:light dark}
*{box-sizing:border-box}
body{margin:0;padding:${compact ? "14px" : "24px"};font-family:var(--vscode-font-family);font-size:var(--vscode-font-size);color:var(--vscode-editor-foreground);background:var(--vscode-editor-background)}
.brand{display:flex;align-items:center;gap:12px;margin-bottom:${compact ? "14px" : "22px"}}
.mark{display:grid;place-items:center;width:${compact ? "34px" : "42px"};height:${compact ? "34px" : "42px"};border-radius:11px;background:#f0a63c;color:#151515;font-weight:900;font-size:${compact ? "16px" : "20px"};box-shadow:0 8px 24px rgb(240 166 60 / 22%)}
h1{margin:0;font-size:${compact ? "16px" : "25px"};letter-spacing:-.025em}
.subtitle{margin:4px 0 0;color:var(--vscode-descriptionForeground);font-size:${compact ? "11px" : "13px"}}
.metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:${compact ? "7px" : "10px"};margin-bottom:${compact ? "12px" : "18px"}}
.metrics article{padding:${compact ? "10px" : "14px"};border:1px solid var(--vscode-widget-border);border-radius:${compact ? "9px" : "12px"};background:var(--vscode-editorWidget-background)}
.metrics span{display:block;color:var(--vscode-descriptionForeground);font-size:${compact ? "10px" : "12px"}}
.metrics strong{display:block;margin-top:5px;font-size:${compact ? "19px" : "24px"};line-height:1}
.metrics .accent strong{color:#f0a63c}
.status{padding:${compact ? "10px" : "14px"};margin-bottom:${compact ? "12px" : "18px"};border:1px solid var(--vscode-widget-border);border-left:3px solid #f0a63c;border-radius:10px;background:var(--vscode-editorWidget-background)}
.status span{font-weight:700}.status p{margin:5px 0 0;color:var(--vscode-descriptionForeground);font-size:${compact ? "11px" : "13px"};line-height:1.45}.status.muted{border-left-color:var(--vscode-descriptionForeground)}
label{display:block;margin-bottom:7px;font-weight:700;font-size:${compact ? "11px" : "13px"}}
textarea{width:100%;min-height:${compact ? "180px" : "320px"};resize:vertical;padding:12px;border:1px solid var(--vscode-input-border);border-radius:10px;background:var(--vscode-input-background);color:var(--vscode-input-foreground);font-family:var(--vscode-editor-font-family);font-size:var(--vscode-editor-font-size);line-height:1.45}
.empty{text-align:center;padding:${compact ? "18px 8px" : "48px 24px"}}
.empty-icon{display:grid;place-items:center;width:52px;height:52px;margin:0 auto 14px;border-radius:16px;background:#f0a63c;color:#151515;font-size:24px;font-weight:900}
.empty h2{margin:0 0 8px;font-size:${compact ? "15px" : "22px"}}.empty p{margin:0 auto 18px;max-width:320px;color:var(--vscode-descriptionForeground);line-height:1.5}
button{padding:9px 13px;border:1px solid #f0a63c;border-radius:8px;background:#f0a63c;color:#151515;font:inherit;font-weight:700;cursor:pointer}button:hover{filter:brightness(1.08)}
.footer{margin-top:${compact ? "10px" : "16px"};color:var(--vscode-descriptionForeground);font-size:${compact ? "10px" : "11px"};text-align:center}
</style>
</head>
<body>
<div class="brand">
  <div class="mark">W</div>
  <div><h1>Wiptok</h1><p class="subtitle">Local token dashboard · inferred estimates</p></div>
</div>
${resultHtml}
<div class="footer">No account · no telemetry · no prompt upload</div>
<script nonce="${nonce}">
const vscode = acquireVsCodeApi();
document.getElementById("analyze")?.addEventListener("click", () => {
  vscode.postMessage({ command: "analyzeSelection" });
});
</script>
</body>
</html>`;
}

class WiptokDashboardProvider {
  constructor(statusBar) {
    this.statusBar = statusBar;
    this.result = undefined;
  }

  resolveWebviewView(view) {
    this.view = view;
    view.webview.options = { enableScripts: true };
    view.webview.onDidReceiveMessage((message) => {
      if (message.command === "analyzeSelection") {
        vscode.commands.executeCommand("wiptok.analyzeSelection");
      }
    });
    this.render();
  }

  update(result) {
    this.result = result;
    this.statusBar.update(result);
    this.render();
  }

  render() {
    if (this.view) this.view.webview.html = dashboardHtml(this.result, true);
  }
}

class WiptokStatusBar {
  constructor() {
    this.item = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    this.item.command = "wiptok.openDashboard";
    this.item.tooltip = "Open Wiptok token dashboard";
    this.item.text = "$(graph) Wiptok";
    this.applyVisibility();
  }

  applyVisibility() {
    const enabled = vscode.workspace.getConfiguration("wiptok").get("showStatusBar", true);
    if (enabled) this.item.show();
    else this.item.hide();
  }

  update(result) {
    this.item.text = result
      ? `$(graph) Wiptok: ${result.metrics.savedTokens} saved`
      : "$(graph) Wiptok";
  }

  dispose() {
    this.item.dispose();
  }
}

export function activate(context) {
  const statusBar = new WiptokStatusBar();
  const dashboardProvider = new WiptokDashboardProvider(statusBar);
  let panel;

  const showResult = (result) => {
    dashboardProvider.update(result);
    if (!panel) {
      panel = vscode.window.createWebviewPanel(
        "wiptokDashboard",
        "Wiptok Token Dashboard",
        vscode.ViewColumn.Beside,
        { enableScripts: false },
      );
      panel.onDidDispose(() => {
        panel = undefined;
      });
    }
    panel.webview.html = dashboardHtml(result);
    panel.reveal(vscode.ViewColumn.Beside);
  };

  const analyzeText = async (text) => {
    const query = await vscode.window.showInputBox({
      prompt: "What should Wiptok keep?",
      placeHolder: "Why did checkout fail?",
      ignoreFocusOut: true,
    });
    if (query === undefined) return;
    showResult(wiptok.analyze({ text, query, level: "balanced" }));
  };

  context.subscriptions.push(
    statusBar,
    vscode.window.registerWebviewViewProvider("wiptok.dashboardView", dashboardProvider),
    vscode.commands.registerCommand("wiptok.openDashboard", async () => {
      const text = await vscode.window.showInputBox({
        prompt: "Paste context to analyze",
        placeHolder: "Logs, source, diff, JSON, or tool output",
        ignoreFocusOut: true,
      });
      if (text === undefined) return;
      await analyzeText(text);
    }),
    vscode.commands.registerCommand("wiptok.analyzeSelection", async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage("Open an editor and select context first.");
        return;
      }
      const text = editor.document.getText(editor.selection);
      if (!text.trim()) {
        vscode.window.showWarningMessage("Select context to analyze.");
        return;
      }
      await analyzeText(text);
    }),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration("wiptok.showStatusBar")) {
        statusBar.applyVisibility();
      }
    }),
  );
}

export function deactivate() {}
