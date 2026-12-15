import assert from "node:assert/strict";
import test from "node:test";

import { summarizeRuns } from "../dashboard/monitor.mjs";

test("summarizes aggregate and per-tool token savings", () => {
  const summary = summarizeRuns([
    {
      aiTool: "GitHub Copilot",
      inputTokens: 100,
      outputTokens: 40,
      savedTokens: 60,
    },
    {
      aiTool: "Claude",
      inputTokens: 50,
      outputTokens: 30,
      savedTokens: 20,
    },
    {
      aiTool: "GitHub Copilot",
      inputTokens: 80,
      outputTokens: 50,
      savedTokens: 30,
    },
  ]);

  assert.equal(summary.runs, 3);
  assert.equal(summary.savedTokens, 110);
  assert.equal(summary.reductionPct, 47.8);
  assert.deepEqual(summary.byTool[0], [
    "GitHub Copilot",
    {
      runs: 2,
      inputTokens: 180,
      outputTokens: 90,
      savedTokens: 90,
    },
  ]);
});
