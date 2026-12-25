// The whole tree lives in blob *key names*, so one list() call returns everything
// and two friends saving at once can never overwrite each other.
//   o/<id>/<version>/<type>/<x>/<y>/<by>   an ornament; the highest version wins, type "gone" = removed
//   p/<clientId>/<time>/<name>             who is on the page
//   g/<id>/<version>/<name>/<0|1>/<kind>/<paper>/<openAt>/<by>   a gift's label; "-" as the name = removed, 1 = has a secret word
//   s/tree/<version>/<topper>/<look>/<skirt>   how the tree is dressed
// Gift contents are stored separately at gift/<id>/<version> and only sent to whoever may open them.
// Photos and cookies hung on the tree are pictures at pic/<ornament id>.
const TYPES = ["star","stocking","bell","santa","cane","bauble","gold","horse","ginger","mitten","photo","cookie","gone"];
const TREE = { topper: ["star","bow","angel","flake"], look: ["green","snowy","blush","red","gold","mint","blue","lilac","candy","midnight"], skirt: ["none","red","cream","plaid"] };
// Snowballs and snowmen are a kind plus a two-digit size, such as ball42 or man36.
const SNOW = /^(ball|man)\d\d$/;
const MAX_ORNAMENTS = 400, HERE = 600e3, BEAT = 15e3, HOUR = 36e5;
const enc = (s) => encodeURIComponent(s).replace(/[!'()*.]/g, (c) => "%" + c.charCodeAt(0).toString(16));
const clean = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n).toWellFormed();
const same = (a, b) => clean(a, 40).toLowerCase() === clean(b, 40).toLowerCase();
const isId = (s) => /^[a-z0-9]{6,24}$/.test(s);
const json = (d, status = 200) => Response.json(d, { status, headers: { "cache-control": "no-store" } });

export async function readAll(store) {
  const { blobs } = await store.list();
  const o = new Map(), g = new Map(), p = new Map(), s = new Map(), old = [];
  let pics = 0;
  const keep = (m, id, v) => {
    const was = m.get(id);
    if (!was || v.ver > was.ver) { if (was) old.push(was); m.set(id, v); } else old.push(v);
  };
  for (const { key } of blobs) {
    const [k, id, ver, ...r] = key.split("/");
    if (k === "o") keep(o, id, { key, id, ver: +ver, type: r[0], x: +r[1], y: +r[2], by: decodeURIComponent(r[3]) });
    if (k === "p") keep(p, id, { key, id, ver: +ver, name: decodeURIComponent(r[0]) });
    if (k === "g") keep(g, id, { key, id, ver: +ver, name: decodeURIComponent(r[0]), locked: r[1] === "1", kind: r[2] || "box", paper: r[3] ? +r[3] : null, openAt: +(r[4] || 0), by: decodeURIComponent(r[5] || "") });
    if (k === "s") keep(s, id, { key, id, ver: +ver, topper: r[0], look: r[1], skirt: r[2] });
    if (k === "pic") pics++;
  }
  return { o, g, p, old, pics, tree: s.get("tree") };
}

export async function handle(req, { store, hostKey, later }) {
  const path = new URL(req.url).pathname;
  if (req.method === "GET" && /^\/api\/pic\/[a-z0-9]{6,24}$/.test(path)) {
    const d = await store.get("pic/" + path.slice(9), { type: "json" });
    if (!d) return json({ error: "Not found" }, 404);
    const [, type, data] = /^data:(image\/(?:jpeg|png));base64,(.+)$/.exec(d.data);
    return new Response(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)), { headers: { "content-type": type, "cache-control": "private, max-age=86400", "x-content-type-options": "nosniff" } });
  }
  if (req.method !== "POST") return json({ error: "Not found" }, 404);
  let b;
  try { b = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  if (!b || typeof b !== "object") return json({ error: "Bad request" }, 400);
  const now = Date.now();
  const isHost = !!hostKey && b.host === hostKey;

  if (path === "/api/sync") {
    const { o, g, p, old, tree } = await readAll(store);
    const name = clean(b.name, 24);
    if (name && isId(b.cid)) {
      const me = p.get(b.cid);
      if (!me || now - me.ver > BEAT || me.name !== name) {
        const key = `p/${b.cid}/${now}/${enc(name)}`;
        await store.set(key, "1");
        p.set(b.cid, { key, id: b.cid, ver: now, name });
        // Tidy up: replaced versions, people long gone, removed ornaments older than an hour.
        const dead = old.filter((e) => now - e.ver > 60e3).map((e) => e.key);
        for (const e of p.values()) if (now - e.ver > HOUR) dead.push(e.key);
        const busy = new Set(old.map((e) => e.id));
        for (const e of o.values()) if (e.type === "gone" && now - e.ver > HOUR && !busy.has(e.id)) dead.push(e.key, `pic/${e.id}`);
        later(Promise.allSettled(dead.slice(0, 40).map((k) => store.delete(k))));
      }
    }
    return json({
      ornaments: [...o.values()].map(({ key, ...e }) => e),
      friends: [...p.values()].filter((e) => now - e.ver < HERE).map(({ id, name }) => ({ id, name })),
      gifts: [...g.values()].filter((e) => e.name !== "-").map(({ key, ver, ...e }) => e),
      tree: tree && { ver: tree.ver, topper: tree.topper, look: tree.look, skirt: tree.skirt },
      host: isHost,
    });
  }

  if (path === "/api/ornament") {
    const x = Number(b.x), y = Number(b.y), by = clean(b.by, 24);
    if (!isId(b.id) || !(TYPES.includes(b.type) || SNOW.test(b.type)) || !(x >= 0 && x <= 1 && y >= 0 && y <= 1) || !by) return json({ error: "Bad ornament" }, 400);
    const { o } = await readAll(store);
    const was = o.get(b.id);
    if (!was && [...o.values()].filter((e) => e.type !== "gone").length >= MAX_ORNAMENTS) return json({ error: "The tree and snow are full. Remove something first." }, 409);
    const ver = Math.max(now, (was?.ver ?? 0) + 1);
    await store.set(`o/${b.id}/${ver}/${b.type}/${x.toFixed(4)}/${y.toFixed(4)}/${enc(was?.by || by)}`, "1");
    return json({ ver });
  }

  if (path === "/api/pic") {
    const data = String(b.data ?? "");
    if (!isId(b.id) || data.length > 6e5 || !/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(data)) return json({ error: "That picture can't be used." }, 400);
    const { pics } = await readAll(store);
    if (pics >= 120) return json({ error: "The tree has all the pictures it can hold." }, 409);
    await store.set(`pic/${b.id}`, JSON.stringify({ data }), { onlyIfNew: true });
    return json({ ok: true });
  }

  if (path === "/api/tree") {
    for (const k in TREE) if (!TREE[k].includes(b[k])) return json({ error: "Bad choice" }, 400);
    const { tree } = await readAll(store), ver = Math.max(now, (tree?.ver ?? 0) + 1);
    await store.set(`s/tree/${ver}/${b.topper}/${b.look}/${b.skirt}`, "1");
    return json({ ver });
  }

  if (path === "/api/gift/open") {
    const { g } = await readAll(store);
    const gift = g.get(String(b.id));
    if (!gift || gift.name === "-") return json({ error: "That gift is gone." }, 404);
    const d = await store.get(`gift/${gift.id}/${gift.ver}`, { type: "json" });
    if (!d) return json({ error: "That gift didn't load. Try again." }, 404);
    const { word, owner, ...rest } = d;
    // Only whoever wrapped it can open it to edit. The host can't read it, unless it dates from when only the host could wrap.
    if (owner ? b.owner === owner : isHost) return json({ ...rest, word });
    if (isHost) return json({ sealed: true, error: "Only the person who wrapped this can read it." }, 403);
    if (!same(gift.name, b.name)) return json({ error: `This one is for ${gift.name}. No peeking!` }, 403);
    if (now < gift.openAt) return json({ wait: gift.openAt }, 403);
    if (word && !same(word, b.word)) return json({ needWord: true, error: b.word ? "That's not the secret word." : "" }, 403);
    return json(rest);
  }

  if (path === "/api/gift/save") {
    const id = String(b.id || "");
    if (!isId(id)) return json({ error: "Bad gift" }, 400);
    const { g } = await readAll(store);
    const was = g.get(id), ver = Math.max(now, (was?.ver ?? 0) + 1), owner = String(b.owner || "");
    const before = was && was.name !== "-" ? await store.get(`gift/${id}/${was.ver}`, { type: "json" }) : null;
    const wrapper = before?.owner ? before.owner === owner : isHost;
    // The host can take any gift away, but not rewrite one from somebody else.
    if (was && !wrapper && !(isHost && b.remove)) return json({ error: "Only the person who wrapped this can change it." }, 403);
    if (!was && [...g.values()].filter((e) => e.name !== "-").length >= 80) return json({ error: "There's no more room under the tree." }, 409);
    if (b.remove) {
      await store.set(`g/${id}/${ver}/-/0`, "1");
    } else {
      const name = clean(b.name, 24), word = clean(b.word, 40), from = clean(b.from, 24);
      const note = String(b.note ?? "").trim().slice(0, 2000), photo = String(b.photo ?? "");
      if (!name || name === "-" || !note) return json({ error: "Add a name and a note." }, 400);
      if (photo && (photo.length > 2e6 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(photo))) return json({ error: "That photo can't be used." }, 400);
      const kind = ["box", "letter", "candy"].includes(b.kind) ? b.kind : "box", paper = Math.max(0, Math.min(5, Math.floor(+b.paper) || 0));
      const openAt = Math.max(0, Math.min(now + 400 * 864e5, Math.floor(+b.openAt) || 0)), game = !!b.game;
      if (!isHost && !/^[a-z0-9]{16,40}$/.test(owner)) return json({ error: "Bad gift" }, 400);
      await store.setJSON(`gift/${id}/${ver}`, { name, note, from, word, photo, kind, paper, openAt, game, owner: before?.owner || owner });
      await store.set(`g/${id}/${ver}/${enc(name)}/${word ? 1 : 0}/${kind}/${paper}/${openAt}/${enc(from || "-")}`, "1");
    }
    if (was) later(store.delete(`gift/${id}/${was.ver}`));
    return json({ ok: true });
  }
  return json({ error: "Not found" }, 404);
}
