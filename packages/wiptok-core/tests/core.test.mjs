import assert from "node:assert/strict";
import test from "node:test";

import { Wiptok, estimateTokens } from "../dist/index.js";

test("reports inferred token estimates", () => {
  assert.equal(estimateTokens(""), 0);
  assert.equal(estimateTokens("12345678"), 2);
  assert.equal(estimateTokens("😀"), 1);
});

test("passes through short and vague input", () => {
  const wiptok = new Wiptok();
  const text = "alpha\nbeta\ngamma";
  const result = wiptok.analyze({ text, query: "alpha" });

  assert.equal(result.output, text);
  assert.equal(result.passedThrough, true);
  assert.equal(result.recoveryHandle, undefined);
});

test("keeps query matches and errors, then recovers exact source", () => {
  const wiptok = new Wiptok();
  const text = [
    "INFO request started",
    "INFO request 1",
    "INFO request 2",
    "ERROR payment failed: ledger timeout",
    "INFO request 3",
    "INFO request 4",
    "INFO request 5",
    "INFO request 6",
    "TRACE checkout worker",
    "INFO request 7",
  ].join("\n");

  const result = wiptok.analyze({
    text,
    query: "Why did checkout payment fail?",
    level: "balanced",
  });

  assert.equal(result.passedThrough, false);
  assert.match(result.output, /payment failed/);
  assert.match(result.output, /omitted by Wiptok/);
  assert.ok(result.metrics.savedTokens > 0);
  assert.equal(result.metrics.omittedLines, text.split("\n").length - 4);
  assert.equal(wiptok.recover(result.recoveryHandle), text);
});

test("passes through when the candidate is not smaller", () => {
  const wiptok = new Wiptok();
  const text = Array.from({ length: 12 }, (_, index) => `alpha ${index}`).join("\n");
  const result = wiptok.analyze({ text, query: "missing query", level: "conservative" });

  assert.equal(result.output, text);
  assert.equal(result.passedThrough, true);
});
