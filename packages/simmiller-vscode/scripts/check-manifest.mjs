import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
if (manifest.main !== "./dist/extension.js") throw new Error("extension entrypoint is invalid");
if (!manifest.contributes?.commands?.some((command) => command.command === "simmiller.openDashboard")) {
  throw new Error("dashboard command is missing");
}
if (!manifest.contributes?.commands?.some((command) => command.command === "simmiller.analyzeSelection")) {
  throw new Error("selection command is missing");
}
