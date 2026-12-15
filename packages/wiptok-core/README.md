# Wiptok

Wiptok is a local-first, open-source context pruning tool. It keeps the
lines most relevant to a query, preserves source order, and stores the exact
original so omitted context can be recovered.

The first release is deliberately narrow:

- deterministic query-aware line selection;
- exact in-memory recovery;
- inferred token estimates;
- a local browser dashboard;
- no account, telemetry, cloud API, or prompt upload.

IDE integrations:

- [VS Code](../wiptok-vscode/README.md)
- [IntelliJ IDEA and Android Studio](../wiptok-jetbrains/README.md)

## Run the dashboard

```bash
pnpm --filter @wiptok/core build
pnpm --filter @wiptok/core dashboard
```

Open <http://127.0.0.1:4173>. The dashboard stores recent runs only in the
browser's local storage.

## Core API

```ts
import { Wiptok } from "@wiptok/core";

const wiptok = new Wiptok();
const result = wiptok.analyze({
  text: toolOutput,
  query: "Why did checkout fail?",
  level: "balanced",
});

console.log(result.metrics);
console.log(result.output);

const original = wiptok.recover(result.recoveryHandle);
```

Token counts are **inferred** estimates using an offline characters-per-token
approximation. They are not provider-reported usage or billing.

## Safety

- The user prompt is never rewritten.
- A result that is not smaller passes through unchanged.
- A lossy result includes a recovery handle.
- Empty or vague queries pass through unchanged.
- Exact source remains available until the in-memory recovery store is cleared.

## Build and test

```bash
pnpm --filter @wiptok/core build
pnpm --filter @wiptok/core test
```
