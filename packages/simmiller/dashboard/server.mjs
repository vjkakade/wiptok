import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dashboardDir = dirname(fileURLToPath(import.meta.url));
const packageDir = resolve(dashboardDir, "..");
const host = "127.0.0.1";
const port = Number(process.env.PORT ?? 4173);
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
};

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url ?? "/", `http://${host}:${port}`).pathname;
  const requested = pathname === "/" ? "/index.html" : pathname;
  const normalized = normalize(requested)
    .replaceAll("\\", "/")
    .replace(/^(\.\.(\/|\\|$))+/, "");
  const isDist = normalized.startsWith("/dist/");
  const file = isDist
    ? join(packageDir, normalized.slice(1))
    : join(dashboardDir, normalized.slice(1));

  const allowedRoot = isDist ? join(packageDir, "dist") : dashboardDir;
  if (file !== allowedRoot && !file.startsWith(`${allowedRoot}${process.platform === "win32" ? "\\" : "/"}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  try {
    const info = await stat(file);
    if (!info.isFile()) throw new Error("not a file");
    response.writeHead(200, {
      "cache-control": "no-store",
      "content-type": contentTypes[extname(file)] ?? "application/octet-stream",
      "x-content-type-options": "nosniff",
    });
    createReadStream(file).pipe(response);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

server.listen(port, host, () => {
  console.log(`Simmiller dashboard: http://${host}:${port}`);
});
