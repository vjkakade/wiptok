import { Wiptok } from "../dist/index.js";
import { summarizeRuns } from "./monitor.mjs";

const wiptok = new Wiptok();
const source = document.querySelector("#source");
const query = document.querySelector("#query");
const aiTool = document.querySelector("#ai-tool");
const level = document.querySelector("#level");
const output = document.querySelector("#output");
const status = document.querySelector("#status");
const history = document.querySelector("#history");
const toolSummary = document.querySelector("#tool-summary");
const historyKey = "wiptok-runs-v1";

const fields = {
  input: document.querySelector("#input-tokens"),
  output: document.querySelector("#output-tokens"),
  saved: document.querySelector("#saved-tokens"),
  reduction: document.querySelector("#reduction"),
};
const monitor = {
  runs: document.querySelector("#total-runs"),
  saved: document.querySelector("#total-saved"),
  reduction: document.querySelector("#total-reduction"),
};

function loadHistory() {
  try {
    const value = JSON.parse(localStorage.getItem(historyKey) ?? "[]");
    return Array.isArray(value) ? value.slice(0, 100) : [];
  } catch {
    return [];
  }
}

function renderHistory(items) {
  if (items.length === 0) {
    history.textContent = "No runs yet.";
    return;
  }
  history.replaceChildren(
    ...items.map((item) => {
      const row = document.createElement("div");
      row.className = "history-item";
      const label = document.createElement("span");
      label.textContent = `${item.aiTool} · ${item.query || "No query"}`;
      const value = document.createElement("strong");
      value.textContent = `${item.inputTokens} → ${item.outputTokens} tokens`;
      row.append(label, value);
      return row;
    }),
  );
}

function renderMonitor(items) {
  const summary = summarizeRuns(items);
  monitor.runs.textContent = summary.runs.toLocaleString();
  monitor.saved.textContent = summary.savedTokens.toLocaleString();
  monitor.reduction.textContent = `${summary.reductionPct}%`;

  if (summary.byTool.length === 0) {
    toolSummary.textContent = "No runs yet.";
    return;
  }

  toolSummary.replaceChildren(
    ...summary.byTool.map(([name, totals]) => {
      const row = document.createElement("div");
      row.className = "history-item";
      const label = document.createElement("span");
      label.textContent = `${name} · ${totals.runs} run${totals.runs === 1 ? "" : "s"}`;
      const value = document.createElement("strong");
      const reduction =
        totals.inputTokens === 0
          ? 0
          : Math.round((totals.savedTokens / totals.inputTokens) * 1000) / 10;
      value.textContent = `${totals.savedTokens.toLocaleString()} tokens · ${reduction}%`;
      row.append(label, value);
      return row;
    }),
  );
}

function analyze() {
  const text = source.value;
  if (!text.trim()) {
    status.textContent = "Paste context to begin.";
    output.value = "";
    return;
  }

  const result = wiptok.analyze({
    text,
    query: query.value,
    level: level.value,
  });
  const metrics = result.metrics;
  fields.input.textContent = metrics.inputTokens.toLocaleString();
  fields.output.textContent = metrics.outputTokens.toLocaleString();
  fields.saved.textContent = metrics.savedTokens.toLocaleString();
  fields.reduction.textContent = `${metrics.reductionPct}%`;
  output.value = result.output;

  if (result.passedThrough) {
    status.textContent =
      "Pass-through: the candidate was not smaller or the query was too vague.";
  } else {
    status.textContent =
      `Candidate selected ${metrics.outputLines} of ${metrics.inputLines} lines. Exact source is recoverable locally.`;
  }

  const items = loadHistory();
  items.unshift({
    query: query.value.trim() || "No query",
    aiTool: aiTool.value,
    inputTokens: metrics.inputTokens,
    outputTokens: metrics.outputTokens,
    savedTokens: metrics.savedTokens,
  });
  localStorage.setItem(historyKey, JSON.stringify(items.slice(0, 100)));
  renderHistory(items.slice(0, 8));
  renderMonitor(items);
}

document.querySelector("#analyze").addEventListener("click", analyze);
source.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") analyze();
});

const initialItems = loadHistory();
renderHistory(initialItems);
renderMonitor(initialItems);
