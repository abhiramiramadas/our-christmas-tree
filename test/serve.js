// Local run without Netlify: node test/serve.js  (host key: test)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, normalize } from "node:path";
import { handle } from "../lib/tree.js";
import { mem } from "./mem.js";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

const store = mem();
createServer(async (q, s) => {
  if (!q.url.startsWith("/api/")) {
    const pathname = new URL(q.url, "http://x").pathname;
    const rel = pathname === "/" ? "index.html" : normalize(pathname).replace(/^[/\\]+/, "");
    try {
      const data = await readFile(new URL("../public/" + rel, import.meta.url));
      s.setHeader("content-type", MIME[extname(rel)] || "application/octet-stream");
      return s.end(data);
    } catch {
      s.statusCode = 404;
      return s.end("Not found");
    }
  }
  const chunks = [];
  for await (const c of q) chunks.push(c);
  const r = await handle(
    new Request("http://x" + q.url, {
      method: q.method,
      headers: q.headers,
      body: q.method === "POST" ? Buffer.concat(chunks) : undefined,
    }),
    { store, hostKey: "test", later() {}, ip: q.socket?.remoteAddress || "127.0.0.1" }
  );
  s.statusCode = r.status;
  s.setHeader("content-type", r.headers.get("content-type") || "application/octet-stream");
  s.end(Buffer.from(await r.arrayBuffer()));
}).listen(8787, () => console.log("Listening on http://localhost:8787"));
