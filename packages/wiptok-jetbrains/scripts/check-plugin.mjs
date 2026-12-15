import { access, readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const required = [
  "build.gradle.kts",
  "src/main/resources/META-INF/plugin.xml",
  "src/main/resources/icons/wiptok.svg",
  "src/main/java/so/wiptok/jetbrains/WiptokCore.java",
  "src/main/java/so/wiptok/jetbrains/WiptokPanel.java",
  "src/main/java/so/wiptok/jetbrains/WiptokToolWindowFactory.java",
  "src/main/java/so/wiptok/jetbrains/WiptokAnalyzeAction.java",
];

await Promise.all(required.map((path) => access(new URL(path, root))));

const pluginXml = await readFile(new URL("src/main/resources/META-INF/plugin.xml", root), "utf8");
const requiredXml = [
  '<id>so.wiptok.jetbrains</id>',
  'factoryClass="so.wiptok.jetbrains.WiptokToolWindowFactory"',
  'class="so.wiptok.jetbrains.WiptokAnalyzeAction"',
];
for (const fragment of requiredXml) {
  if (!pluginXml.includes(fragment)) throw new Error(`plugin.xml is missing ${fragment}`);
}

const build = await readFile(new URL("build.gradle.kts", root), "utf8");
if (!build.includes('sinceBuild = "242"')) throw new Error("plugin compatibility floor is missing");
if (!build.includes('untilBuild = "253.*"')) throw new Error("plugin compatibility ceiling is missing");
