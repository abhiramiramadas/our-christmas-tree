import { getStore } from "@netlify/blobs";
import { handle } from "../../lib/tree.js";

export default (req, context) =>
  handle(req, {
    store: getStore({ name: "christmas-tree", consistency: "strong" }),
    hostKey: Netlify.env.get("HOST_KEY"),
    later: (p) => context.waitUntil(p),
    ip: context.ip || req.headers.get("x-forwarded-for") || "",
  });

export const config = { path: "/api/*" };
