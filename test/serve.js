// Local run without Netlify: node test/serve.js  (host key: test)
import { createServer } from "node:http"; import { readFile } from "node:fs/promises";
import { handle } from "../lib/tree.js"; import { mem } from "./mem.js";
const store = mem();
createServer(async (q, s) => {
  if (!q.url.startsWith("/api/")) { s.setHeader("content-type", "text/html"); return s.end(await readFile(new URL("../public/index.html", import.meta.url))); }
  const chunks = []; for await (const c of q) chunks.push(c);
  const r = await handle(new Request("http://x" + q.url, { method: q.method, body: q.method === "POST" ? Buffer.concat(chunks) : undefined }), { store, hostKey: "test", later() {} });
  s.statusCode = r.status; s.setHeader("content-type", r.headers.get("content-type")); s.end(Buffer.from(await r.arrayBuffer()));
}).listen(8787);
