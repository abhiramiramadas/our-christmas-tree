import { getStore } from "@netlify/blobs";
import { handle } from "../../lib/tree.js";

export default (req, context) =>
  handle(req, {
    store: getStore({ name: "christmas-tree", consistency: "strong" }),
    hostKey: Netlify.env.get("HOST_KEY"),
    later: (p) => context.waitUntil(p),
  });

export const config = { path: "/api/*" };
