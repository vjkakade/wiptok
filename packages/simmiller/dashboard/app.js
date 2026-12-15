import { Simmiller } from "../dist/index.js";

const simmiller = new Simmiller();
const source = document.querySelector("#source");
const query = document.querySelector("#query");
const level = document.querySelector("#level");
const output = document.querySelector("#output");
const status = document.querySelector("#status");
const history = document.querySelector("#history");
const historyKey = "simmiller-runs-v1";

const fields = {
  input: document.querySelector("#input-tokens"),
  output: document.querySelector("#output-tokens"),
  saved: document.querySelector("#saved-tokens"),
  reduction: document.querySelector("#reduction"),
};

function loadHistory() {
  try {
    const value = JSON.parse(localStorage.getItem(historyKey) ?? "[]");
    return Array.isArray(value) ? value.slice(0, 8) : [];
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
      label.textContent = item.query || "No query";
      const value = document.createElement("strong");
      value.textContent = `${item.inputTokens} → ${item.outputTokens} tokens`;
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

  const result = simmiller.analyze({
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
    inputTokens: metrics.inputTokens,
    outputTokens: metrics.outputTokens,
  });
  localStorage.setItem(historyKey, JSON.stringify(items.slice(0, 8)));
  renderHistory(items.slice(0, 8));
}

document.querySelector("#analyze").addEventListener("click", analyze);
source.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") analyze();
});

renderHistory(loadHistory());
