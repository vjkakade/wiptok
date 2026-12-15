export function summarizeRuns(items) {
  const totals = items.reduce(
    (result, item) => {
      result.inputTokens += item.inputTokens;
      result.outputTokens += item.outputTokens;
      result.savedTokens += item.savedTokens;
      return result;
    },
    { inputTokens: 0, outputTokens: 0, savedTokens: 0 },
  );

  const byTool = new Map();
  for (const item of items) {
    const current = byTool.get(item.aiTool) ?? {
      runs: 0,
      inputTokens: 0,
      outputTokens: 0,
      savedTokens: 0,
    };
    current.runs += 1;
    current.inputTokens += item.inputTokens;
    current.outputTokens += item.outputTokens;
    current.savedTokens += item.savedTokens;
    byTool.set(item.aiTool, current);
  }

  return {
    runs: items.length,
    ...totals,
    reductionPct:
      totals.inputTokens === 0
        ? 0
        : Math.round((totals.savedTokens / totals.inputTokens) * 1000) / 10,
    byTool: [...byTool.entries()].sort((left, right) =>
      right[1].savedTokens - left[1].savedTokens,
    ),
  };
}
