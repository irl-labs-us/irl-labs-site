import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";
const mime = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
};
createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file = resolve(
    "dist",
    `.${path}${path.endsWith("/") ? "index.html" : ""}`,
  );
  try {
    if (!file.startsWith(`${resolve("dist")}/`)) throw Error();
    const bytes = await readFile(file);
    res
      .writeHead(200, { "Content-Type": mime[extname(file)] || "text/plain" })
      .end(bytes);
  } catch {
    res.writeHead(404).end();
  }
}).listen(4381, "127.0.0.1");
