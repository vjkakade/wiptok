import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
if (manifest.main !== "./dist/extension.js") throw new Error("extension entrypoint is invalid");
if (!manifest.contributes?.commands?.some((command) => command.command === "wiptok.openDashboard")) {
  throw new Error("dashboard command is missing");
}
if (!manifest.contributes?.commands?.some((command) => command.command === "wiptok.analyzeSelection")) {
  throw new Error("selection command is missing");
}
if (!manifest.contributes?.viewsContainers?.activitybar?.some((container) => container.id === "wiptok")) {
  throw new Error("Wiptok activity bar container is missing");
}
if (!manifest.contributes?.views?.wiptok?.some((view) => view.id === "wiptok.dashboardView")) {
  throw new Error("Wiptok dashboard view is missing");
}
if (!manifest.contributes?.configuration?.properties?.["wiptok.showStatusBar"]) {
  throw new Error("Wiptok status bar setting is missing");
}
