import * as vscode from "vscode";
import { Simmiller } from "@simmiller/core";

const simmiller = new Simmiller();

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function dashboardHtml(result) {
  const nonce = `${Date.now()}${Math.random()}`;
  const metrics = result.metrics;
  const state = result.passedThrough ? "Pass-through" : "Candidate selected";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'">
<style nonce="${nonce}">
body{font:var(--vscode-font-weight) var(--vscode-font-size) var(--vscode-font-family);color:var(--vscode-editor-foreground);background:var(--vscode-editor-background);padding:20px}
h1{font-size:24px;margin:0 0 8px}.muted{color:var(--vscode-descriptionForeground)}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:20px 0}
.card{padding:14px;border:1px solid var(--vscode-widget-border);border-radius:8px;background:var(--vscode-editorWidget-background)}
.card span{display:block;color:var(--vscode-descriptionForeground);font-size:12px}.card strong{font-size:22px}
textarea{width:100%;min-height:220px;box-sizing:border-box;padding:10px;border:1px solid var(--vscode-input-border);background:var(--vscode-input-background);color:var(--vscode-input-foreground);font-family:var(--vscode-editor-font-family)}
.status{padding:10px;border-left:3px solid var(--vscode-textLink-foreground)}
</style>
</head>
<body>
<h1>Simmiller token dashboard</h1>
<p class="muted">Local inferred estimates. No source code leaves this machine.</p>
<div class="grid">
<div class="card"><span>Input tokens</span><strong>${metrics.inputTokens}</strong></div>
<div class="card"><span>Estimated use</span><strong>${metrics.outputTokens}</strong></div>
<div class="card"><span>Tokens saved</span><strong>${metrics.savedTokens}</strong></div>
<div class="card"><span>Reduction</span><strong>${metrics.reductionPct}%</strong></div>
</div>
<p class="status">${state}: ${metrics.outputLines} of ${metrics.inputLines} lines.</p>
<label for="output">Candidate context</label>
<textarea id="output" readonly>${escapeHtml(result.output)}</textarea>
</body>
</html>`;
}

function showResult(result) {
  const panel = vscode.window.createWebviewPanel(
    "simmillerDashboard",
    "Simmiller Token Dashboard",
    vscode.ViewColumn.Beside,
    { enableScripts: false },
  );
  panel.webview.html = dashboardHtml(result);
}

export function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("simmiller.openDashboard", async () => {
      const text = await vscode.window.showInputBox({
        prompt: "Paste context to analyze",
        placeHolder: "Logs, source, diff, JSON, or tool output",
      });
      if (text === undefined) return;
      const query = await vscode.window.showInputBox({
        prompt: "What should Simmiller keep?",
        placeHolder: "Why did checkout fail?",
      });
      if (query === undefined) return;
      showResult(simmiller.analyze({ text, query, level: "balanced" }));
    }),
    vscode.commands.registerCommand("simmiller.analyzeSelection", async () => {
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
      const query = await vscode.window.showInputBox({
        prompt: "What should Simmiller keep?",
        placeHolder: "Find the failing request and root cause",
      });
      if (query === undefined) return;
      showResult(simmiller.analyze({ text, query, level: "balanced" }));
    }),
  );
}

export function deactivate() {}
