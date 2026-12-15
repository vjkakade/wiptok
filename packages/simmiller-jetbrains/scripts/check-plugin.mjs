import { access, readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const required = [
  "build.gradle.kts",
  "src/main/resources/META-INF/plugin.xml",
  "src/main/resources/icons/simmiller.svg",
  "src/main/java/so/simmiller/jetbrains/SimmillerCore.java",
  "src/main/java/so/simmiller/jetbrains/SimmillerPanel.java",
  "src/main/java/so/simmiller/jetbrains/SimmillerToolWindowFactory.java",
  "src/main/java/so/simmiller/jetbrains/SimmillerAnalyzeAction.java",
];

await Promise.all(required.map((path) => access(new URL(path, root))));

const pluginXml = await readFile(new URL("src/main/resources/META-INF/plugin.xml", root), "utf8");
const requiredXml = [
  '<id>so.simmiller.jetbrains</id>',
  'factoryClass="so.simmiller.jetbrains.SimmillerToolWindowFactory"',
  'class="so.simmiller.jetbrains.SimmillerAnalyzeAction"',
];
for (const fragment of requiredXml) {
  if (!pluginXml.includes(fragment)) throw new Error(`plugin.xml is missing ${fragment}`);
}

const build = await readFile(new URL("build.gradle.kts", root), "utf8");
if (!build.includes('sinceBuild = "242"')) throw new Error("plugin compatibility floor is missing");
if (!build.includes('untilBuild = "253.*"')) throw new Error("plugin compatibility ceiling is missing");
