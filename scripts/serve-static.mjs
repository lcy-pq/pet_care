import { createServer } from "node:http";
import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../out", import.meta.url)));
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp"
};

function resolveRequestPath(url) {
  const pathname = decodeURIComponent(new URL(url, `http://${host}:${port}`).pathname);
  const safePath = normalize(pathname).replace(/^(\.\.[/\\])+/, "");
  const filePath = resolve(join(root, safePath));

  if (filePath !== root && !filePath.startsWith(root + sep)) {
    return null;
  }

  return filePath;
}

async function findFile(filePath) {
  if (!filePath) return null;

  if (existsSync(filePath)) {
    const info = await stat(filePath);
    if (info.isDirectory()) return join(filePath, "index.html");
    return filePath;
  }

  const htmlPath = `${filePath}.html`;
  if (existsSync(htmlPath)) return htmlPath;

  return null;
}

const server = createServer(async (request, response) => {
  try {
    const requestedFile = resolveRequestPath(request.url || "/");
    const filePath = (await findFile(requestedFile)) || join(root, "404.html");
    const statusCode = filePath.endsWith(`${sep}404.html`) ? 404 : 200;

    response.writeHead(statusCode, {
      "Content-Type": types[extname(filePath)] || "application/octet-stream"
    });

    createReadStream(filePath).pipe(response);
  } catch {
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Internal server error");
  }
});

server.listen(port, host, () => {
  console.log(`Serving static export from ${root}`);
  console.log(`Local: http://${host}:${port}`);
});
