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

test("custom 4-digit rooms, view-only vs decorate tokens, and room isolation", async () => {
  const c = rig();
  const created = await c("room/create", { room: "4242" });
  assert.equal(created.s, 200);
  assert.equal(created.room, "4242");
  assert.ok(created.viewToken && created.editToken);

  // Wrong token is rejected
  assert.equal((await c("sync", { room: "4242", token: "wrong" })).s, 403);

  // View-only token can sync but cannot decorate
  const viewSync = await c("sync", { room: "4242", token: created.viewToken });
  assert.equal(viewSync.s, 200);
  assert.equal(viewSync.canEdit, false);
  assert.equal((await c("ornament", { room: "4242", token: created.viewToken, id: "orn001", type: "star", x: .5, y: .5, by: "A" })).s, 403);

  // Edit token can decorate, and global room stays isolated
  assert.equal((await c("ornament", { room: "4242", token: created.editToken, id: "orn001", type: "star", x: .5, y: .5, by: "A" })).s, 200);
  assert.equal((await c("sync", { room: "4242", token: created.viewToken })).ornaments.length, 1);
  assert.equal((await c("sync", {})).ornaments.length, 0);
});

test("ornament notes, reactions, scheduled reveal redaction, effects, and undo", async () => {
  const c = rig();
  await c("ornament", { id: "orn010", type: "bell", x: .4, y: .4, by: "Sam" });

  // Future unlockAt redacts note server-side
  await c("ornament/note", { id: "orn010", note: "Secret surprise!", from: "Sam", unlockAt: Date.now() + 60000 });
  let s = await c("sync", {});
  assert.equal(s.notes.orn010.locked, true);
  assert.equal(s.notes.orn010.note, null);

  // Past unlockAt reveals note
  await c("ornament/note", { id: "orn010", note: "Merry Christmas!", from: "Sam", unlockAt: Date.now() - 1000 });
  s = await c("sync", {});
  assert.equal(s.notes.orn010.locked, false);
  assert.equal(s.notes.orn010.note, "Merry Christmas!");

  // Reactions toggle
  await c("ornament/react", { id: "orn010", emoji: "❤️", cid: "client01" });
  s = await c("sync", {});
  assert.deepEqual(s.notes.orn010.reactions["❤️"], ["client01"]);

  // Synced effect
  assert.equal((await c("effect", { type: "sparkle", x: .5, y: .5, by: "Sam" })).s, 200);
  s = await c("sync", {});
  assert.equal(s.effects.length, 1);

  // Undo reverts ornament
  const hist = await c("history", {});
  assert.ok(hist.history.length >= 1);
  const undone = await c("undo", {});
  assert.equal(undone.s, 200);
  s = await c("sync", {});
  assert.equal(s.ornaments[0].type, "gone");
});

test("dynamic OG preview card", async () => {
  const store = mem();
  const r = await handle(new Request("http://x/api/og?room=global", { method: "GET" }), { store, hostKey: "k", later() {} });
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("content-type"), "image/svg+xml");
  const svg = await r.text();
  assert.ok(svg.includes("Our Christmas Tree"));
});
