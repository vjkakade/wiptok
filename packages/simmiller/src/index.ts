export type SimmillerLevel = "conservative" | "balanced" | "aggressive";

export interface AnalyzeOptions {
  text: string;
  query?: string;
  level?: SimmillerLevel;
}

export interface SimmillerMetrics {
  basis: "inferred";
  tokenCountBasis: "estimated_utf8_bytes_div_4";
  inputTokens: number;
  outputTokens: number;
  savedTokens: number;
  reductionPct: number;
  inputLines: number;
  outputLines: number;
  omittedLines: number;
}

export interface AnalyzeResult {
  output: string;
  passedThrough: boolean;
  recoveryHandle?: string;
  method: "pass-through" | "query-aware-lines";
  metrics: SimmillerMetrics;
}

interface StoredOriginal {
  text: string;
  createdAt: number;
}

const LEVEL_KEEP_RATIO: Record<SimmillerLevel, number> = {
  conservative: 0.55,
  balanced: 0.35,
  aggressive: 0.22,
};

const ERROR_PATTERN =
  /\b(?:error|exception|failed|failure|fatal|panic|traceback|timeout|refused|denied)\b/i;

function tokenEstimate(text: string): number {
  if (text.length === 0) return 0;
  return Math.max(1, Math.ceil(new TextEncoder().encode(text).length / 4));
}

function normalizeTerms(query: string): string[] {
  const terms = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_-]+/gu, " ")
    .split(/\s+/)
    .filter((term) => term.length >= 3);
  return [...new Set(terms)];
}

function lineScore(line: string, terms: string[]): number {
  const lower = line.toLowerCase();
  let score = 0;
  for (const term of terms) {
    if (lower.includes(term)) score += term.length >= 8 ? 3 : 2;
  }
  if (ERROR_PATTERN.test(line)) score += 5;
  if (/^\s*(?:#{1,6}\s|(?:[A-Za-z][\w.-]*):)/u.test(line)) score += 1;
  return score;
}

function handleFor(text: string, sequence: number): string {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `sm_${(hash >>> 0).toString(16).padStart(8, "0")}${sequence.toString(16).padStart(8, "0")}`;
}

function metrics(
  input: string,
  output: string,
  inputLines: number,
  outputLines: number,
  omittedLines = 0,
): SimmillerMetrics {
  const inputTokens = tokenEstimate(input);
  const outputTokens = tokenEstimate(output);
  const savedTokens = Math.max(0, inputTokens - outputTokens);
  return {
    basis: "inferred",
    tokenCountBasis: "estimated_utf8_bytes_div_4",
    inputTokens,
    outputTokens,
    savedTokens,
    reductionPct: inputTokens === 0 ? 0 : Math.round((savedTokens / inputTokens) * 1000) / 10,
    inputLines,
    outputLines,
    omittedLines,
  };
}

export class Simmiller {
  private readonly originals = new Map<string, StoredOriginal>();
  private sequence = 0;

  analyze(options: AnalyzeOptions): AnalyzeResult {
    const text = options.text;
    const level = options.level ?? "balanced";
    const terms = normalizeTerms(options.query ?? "");
    const lines = text.split(/\r?\n/u);
    const inputLines = lines.length;

    if (terms.length === 0 || lines.length < 8) {
      return {
        output: text,
        passedThrough: true,
        method: "pass-through",
        metrics: metrics(text, text, inputLines, inputLines),
      };
    }

    const scored = lines.map((line, index) => ({
      line,
      index,
      score: lineScore(line, terms),
    }));
    const ranked = scored
      .filter(({ line }) => line.trim().length > 0)
      .sort((left, right) => right.score - left.score || left.index - right.index);
    if (ranked.every(({ score }) => score === 0)) {
      return {
        output: text,
        passedThrough: true,
        method: "pass-through",
        metrics: metrics(text, text, inputLines, inputLines),
      };
    }
    const keepCount = Math.max(
      3,
      Math.min(ranked.length, Math.ceil(ranked.length * LEVEL_KEEP_RATIO[level])),
    );
    const keptIndexes = new Set(ranked.slice(0, keepCount).map(({ index }) => index));

    for (let index = 0; index < lines.length; index += 1) {
      if (ERROR_PATTERN.test(lines[index] ?? "")) keptIndexes.add(index);
    }

    const outputLines: string[] = [];
    let omittedRun = 0;
    for (let index = 0; index < lines.length; index += 1) {
      if (keptIndexes.has(index)) {
        if (omittedRun > 1) {
          outputLines.push(`… ${omittedRun} lines omitted by Simmiller …`);
        }
        omittedRun = 0;
        outputLines.push(lines[index] ?? "");
      } else {
        omittedRun += 1;
      }
    }
    if (omittedRun > 1) {
      outputLines.push(`… ${omittedRun} lines omitted by Simmiller …`);
    }
    const output = outputLines.join("\n");

    if (tokenEstimate(output) >= tokenEstimate(text)) {
      return {
        output: text,
        passedThrough: true,
        method: "pass-through",
        metrics: metrics(text, text, inputLines, inputLines),
      };
    }

    this.sequence += 1;
    const recoveryHandle = handleFor(text, this.sequence);
    this.originals.set(recoveryHandle, { text, createdAt: Date.now() });
    return {
      output,
      passedThrough: false,
      recoveryHandle,
      method: "query-aware-lines",
      metrics: metrics(
        text,
        output,
        inputLines,
        outputLines.length,
        inputLines - keptIndexes.size,
      ),
    };
  }

  recover(handle: string): string | undefined {
    return this.originals.get(handle)?.text;
  }

  clearRecovery(): void {
    this.originals.clear();
  }
}

export function estimateTokens(text: string): number {
  return tokenEstimate(text);
}
