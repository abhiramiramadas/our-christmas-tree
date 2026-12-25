import test from "node:test"; import assert from "node:assert/strict";
import { handle } from "../lib/tree.js"; import { mem } from "./mem.js";
const rig = () => { const store = mem(); return async (p, b) => { const r = await handle(new Request("http://x/api/" + p, { method: "POST", body: JSON.stringify(b) }), { store, hostKey: "k", later() {} }); return { s: r.status, ...(await r.json()) }; }; };
test("ornaments: place, move keeps owner, remove", async () => {
  const c = rig(), o = { id: "abc123", type: "star", x: .5, y: .5, by: "Zoë / O'Neil." };
  assert.equal((await c("ornament", o)).s, 200);
  await c("ornament", { ...o, x: .2, by: "Sam" });
  let r = await c("sync", { cid: "client1", name: "Sam" });
  assert.deepEqual([r.ornaments.length, r.ornaments[0].x, r.ornaments[0].by], [1, .2, "Zoë / O'Neil."]);
  assert.equal(r.friends[0].name, "Sam");
  await c("ornament", { ...o, type: "gone" });
  r = await c("sync", {}); assert.equal(r.ornaments[0].type, "gone");
  assert.equal((await c("ornament", { ...o, type: "../x" })).s, 400);
  assert.equal((await c("ornament", { ...o, id: "snow01", type: "ball42" })).s, 200);
  assert.equal((await c("ornament", { ...o, id: "snow02", type: "ball4/2" })).s, 400);
});
test("simultaneous placements all survive", async () => {
  const c = rig(); await Promise.all([...Array(30)].map((_, i) => c("ornament", { id: "orn" + (100 + i), type: "bell", x: .5, y: .5, by: "A" })));
  assert.equal((await c("sync", {})).ornaments.length, 30);
});
test("gifts: anyone can wrap, only the wrapper or host edits, only the named friend opens", async () => {
  const c = rig(), owner = "o".repeat(20), g = { id: "gift01", name: "Meera", note: "hi", word: "Mango", from: "Sam", owner, kind: "letter", paper: 2 };
  assert.equal((await c("gift/save", { ...g, owner: "" })).s, 400);
  assert.equal((await c("gift/save", g)).s, 200);
  assert.equal((await c("gift/save", { ...g, note: "hacked", owner: "x".repeat(20) })).s, 403);
  assert.equal((await c("gift/save", { ...g, remove: true, owner: "" })).s, 403);
  const s = await c("sync", {}); assert.ok(!/Mango|oooo/.test(JSON.stringify(s)));
  assert.deepEqual([s.gifts[0].kind, s.gifts[0].paper, s.gifts[0].by], ["letter", 2, "Sam"]);
  assert.equal((await c("gift/open", { id: "gift01", name: "Sam" })).s, 403);
  assert.equal((await c("gift/open", { id: "gift01", name: "meera" })).needWord, true);
  const ok = await c("gift/open", { id: "gift01", name: " meera ", word: "mango" });
  assert.equal(ok.note, "hi"); assert.equal(ok.word, undefined); assert.equal(ok.owner, undefined);
  assert.equal((await c("gift/open", { id: "gift01", owner })).word, "Mango");
  const h = await c("gift/open", { id: "gift01", host: "k", name: "" });
  assert.equal(h.sealed, true); assert.equal(h.note, undefined);
  assert.equal((await c("gift/save", { ...g, owner: "", host: "k", note: "changed" })).s, 403);
  await c("gift/save", { ...g, word: "", openAt: Date.now() + 1e6 });
  assert.ok((await c("gift/open", { id: "gift01", name: "Meera" })).wait);
  await c("gift/save", { id: "gift01", host: "k", remove: true });
  assert.equal((await c("sync", {})).gifts.length, 0);
});
test("tree style and pictures", async () => {
  const c = rig();
  assert.equal((await c("tree", { topper: "bow", look: "blush", skirt: "red" })).s, 200);
  assert.equal((await c("tree", { topper: "x", look: "blush", skirt: "red" })).s, 400);
  assert.equal((await c("sync", {})).tree.look, "blush");
  assert.equal((await c("pic", { id: "photo01", data: "data:image/png;base64,AAAA" })).s, 200);
  assert.equal((await c("pic", { id: "photo02", data: "data:text/html;base64,AAAA" })).s, 400);
});
