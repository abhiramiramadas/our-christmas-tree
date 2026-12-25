// The whole tree lives in blob *key names*, so one list() call returns everything
// and two friends saving at once can never overwrite each other.
// Global room keys: o/<id>/..., p/<cid>/..., g/<id>/..., s/tree/..., gift/..., pic/...
// Custom 4-digit room keys: r/<room>/o/<id>/..., r/<room>/p/<cid>/..., etc.
const TYPES = ["star","stocking","bell","santa","cane","bauble","gold","horse","ginger","mitten","photo","cookie","gone"];
const TREE = { topper: ["star","bow","angel","flake"], look: ["green","snowy","blush","red","gold","mint","blue","lilac","candy","midnight"], skirt: ["none","red","cream","plaid"] };
const EMOJIS = ["❤️", "🎄", "⭐", "❄️", "🎁", "✨"];
const EFFECTS = ["snow", "twinkle", "sparkle"];
const SNOW = /^(ball|man)\d\d$/;
const MAX_ORNAMENTS = 400, HERE = 40e3, BEAT = 15e3, HOUR = 36e5, FX_TTL = 6e3, MAX_HISTORY = 20;
const enc = (s) => encodeURIComponent(s).replace(/[!'()*.]/g, (c) => "%" + c.charCodeAt(0).toString(16));
const clean = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n).toWellFormed();
const same = (a, b) => clean(a, 40).toLowerCase() === clean(b, 40).toLowerCase();
const isId = (s) => /^[a-z0-9]{6,24}$/.test(s);
const isRoom = (s) => s === "global" || /^\d{4}$/.test(s);
const json = (d, status = 200) => Response.json(d, { status, headers: { "cache-control": "no-store" } });
const randToken = (len = 12) => {
  const chars = "abcdefghijkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
};

// Sliding-window in-memory rate limiter per IP/key.
const buckets = new Map();
export function rateLimit(key, limit = 120, windowMs = 60e3, now = Date.now()) {
  if (!key) return true;
  let arr = buckets.get(key);
  if (!arr) { arr = []; buckets.set(key, arr); }
  const cutoff = now - windowMs;
  while (arr.length && arr[0] <= cutoff) arr.shift();
  if (arr.length >= limit) return false;
  arr.push(now);
  return true;
}

const prefixOf = (room) => (room === "global" ? "" : `r/${room}/`);

export async function readAll(store, room = "global") {
  const prefix = prefixOf(room);
  const { blobs } = await store.list(prefix ? { prefix } : undefined);
  const o = new Map(), g = new Map(), p = new Map(), s = new Map(), fx = [], old = [];
  let pics = 0;
  const keep = (m, id, v) => {
    const was = m.get(id);
    if (!was || v.ver > was.ver) { if (was) old.push(was); m.set(id, v); } else old.push(v);
  };
  for (const { key } of blobs) {
    if (room === "global" && key.startsWith("r/")) continue;
    const rel = prefix ? key.slice(prefix.length) : key;
    const [k, id, ver, ...r] = rel.split("/");
    if (k === "o") keep(o, id, { key, id, ver: +ver, type: r[0], x: +r[1], y: +r[2], by: decodeURIComponent(r[3]) });
    if (k === "p") keep(p, id, { key, id, ver: +ver, name: decodeURIComponent(r[0]) });
    if (k === "g") keep(g, id, { key, id, ver: +ver, name: decodeURIComponent(r[0]), locked: r[1] === "1", kind: r[2] || "box", paper: r[3] ? +r[3] : null, openAt: +(r[4] || 0), by: decodeURIComponent(r[5] || "") });
    if (k === "s") keep(s, id, { key, id, ver: +ver, topper: r[0], look: r[1], skirt: r[2] });
    if (k === "fx") fx.push({ key, id, ver: +ver, type: r[0], x: +(r[1] || 0.5), y: +(r[2] || 0.5), by: decodeURIComponent(r[3] || "") });
    if (k === "pic") pics++;
  }
  return { o, g, p, fx, old, pics, tree: s.get("tree") };
}

async function getRoomMeta(store, room) {
  if (room === "global") return null;
  return await store.get(`r/${room}/meta`, { type: "json" });
}

async function pushHistory(store, room, entry) {
  const key = `${prefixOf(room)}history`;
  const list = (await store.get(key, { type: "json" })) || [];
  list.unshift(entry);
  if (list.length > MAX_HISTORY) list.length = MAX_HISTORY;
  await store.setJSON(key, list);
}

export async function handle(req, { store, hostKey, later = () => {}, ip = "" }) {
  const url = new URL(req.url);
  const path = url.pathname;
  const now = Date.now();

  if (ip && !rateLimit(ip, 180, 60e3, now)) {
    return json({ error: "Too many requests. Please slow down." }, 429);
  }

  // Dynamic OG preview card (SVG) per room
  if (req.method === "GET" && path === "/api/og") {
    const room = isRoom(url.searchParams.get("room")) ? url.searchParams.get("room") : "global";
    const { o } = await readAll(store, room);
    const count = [...o.values()].filter((e) => e.type !== "gone").length;
    const title = room === "global" ? "Our Christmas Tree" : `Christmas Tree · Room ${room}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b2a22"/><stop offset="100%" stop-color="#143d32"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <polygon points="600,90 430,360 770,360" fill="#1e5c45"/>
  <polygon points="600,190 390,460 810,460" fill="#174c39"/>
  <rect x="570" y="460" width="60" height="70" fill="#6b4423"/>
  <circle cx="600" cy="85" r="22" fill="#f1d9a2"/>
  <text x="600" y="565" text-anchor="middle" fill="#f4efe0" font-family="Georgia,serif" font-size="44">${title}</text>
  <text x="600" y="605" text-anchor="middle" fill="#b9cfc3" font-family="system-ui,sans-serif" font-size="24">${count} ornament${count === 1 ? "" : "s"} on the tree</text>
</svg>`;
    return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=60" } });
  }

  // Picture GET: /api/pic/<id>?room=1234
  if (req.method === "GET" && /^\/api\/pic\/[a-z0-9]{6,24}$/.test(path)) {
    const room = isRoom(url.searchParams.get("room")) ? url.searchParams.get("room") : "global";
    const d = await store.get(`${prefixOf(room)}pic/${path.slice(9)}`, { type: "json" });
    if (!d) return json({ error: "Not found" }, 404);
    const [, type, data] = /^data:(image\/(?:jpeg|png));base64,(.+)$/.exec(d.data);
    return new Response(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)), {
      headers: { "content-type": type, "cache-control": "private, max-age=86400", "x-content-type-options": "nosniff" },
    });
  }

  if (req.method !== "POST") return json({ error: "Not found" }, 404);
  let b;
  try { b = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  if (!b || typeof b !== "object") return json({ error: "Bad request" }, 400);

  const isHost = !!hostKey && b.host === hostKey;

  // Room creation
  if (path === "/api/room/create") {
    let room = clean(b.room, 4);
    if (room && !/^\d{4}$/.test(room)) return json({ error: "Room code must be 4 digits." }, 400);
    if (!room) {
      for (let i = 0; i < 10; i++) {
        const candidate = String(1000 + Math.floor(Math.random() * 9000));
        if (!(await getRoomMeta(store, candidate))) { room = candidate; break; }
      }
      if (!room) return json({ error: "Could not allocate a room. Try again." }, 503);
    } else if (await getRoomMeta(store, room)) {
      return json({ error: "That room code is already taken." }, 409);
    }
    const viewToken = randToken(10);
    const editToken = randToken(12);
    await store.setJSON(`r/${room}/meta`, { viewToken, editToken, createdAt: now });
    return json({ room, viewToken, editToken });
  }

  const room = b.room ? String(b.room) : "global";
  if (!isRoom(room)) return json({ error: "Invalid room code." }, 400);
  const pfx = prefixOf(room);
  const meta = await getRoomMeta(store, room);
  if (room !== "global" && !meta) return json({ error: "Room not found." }, 404);

  const token = String(b.token || req.headers.get("x-room-token") || "");
  const canView = room === "global" || isHost || (meta && (token === meta.viewToken || token === meta.editToken));
  const canEdit = room === "global" || isHost || (meta && token === meta.editToken);

  if (path === "/api/room/info") {
    if (!canView) return json({ error: "Invalid room passcode." }, 403);
    return json({ room, canEdit, mode: canEdit ? "decorate" : "view" });
  }

  if (!canView) return json({ error: "Invalid room passcode." }, 403);

  const writePaths = new Set(["/api/ornament", "/api/pic", "/api/tree", "/api/gift/save", "/api/ornament/note", "/api/ornament/react", "/api/effect", "/api/undo"]);
  if (writePaths.has(path) && !canEdit) {
    return json({ error: "View-only mode: decorating is disabled." }, 403);
  }

  if (path === "/api/sync") {
    const { o, g, p, fx, old, tree } = await readAll(store, room);
    const name = clean(b.name, 24);
    if (name && isId(b.cid)) {
      const me = p.get(b.cid);
      if (!me || now - me.ver > BEAT || me.name !== name) {
        const key = `${pfx}p/${b.cid}/${now}/${enc(name)}`;
        await store.set(key, "1");
        p.set(b.cid, { key, id: b.cid, ver: now, name });
        const dead = old.filter((e) => now - e.ver > 60e3).map((e) => e.key);
        for (const e of p.values()) if (now - e.ver > HOUR) dead.push(e.key);
        for (const e of fx) if (now - e.ver > FX_TTL * 2) dead.push(e.key);
        const busy = new Set(old.map((e) => e.id));
        for (const e of o.values()) if (e.type === "gone" && now - e.ver > HOUR && !busy.has(e.id)) dead.push(e.key, `${pfx}pic/${e.id}`);
        later(Promise.allSettled(dead.slice(0, 40).map((k) => store.delete(k))));
      }
    }

    // Load ornament notes & reactions, redacting locked notes server-side
    const notesMap = (await store.get(`${pfx}notes`, { type: "json" })) || {};
    const notes = {};
    for (const [oid, n] of Object.entries(notesMap)) {
      const locked = !!(n.unlockAt && now < n.unlockAt);
      notes[oid] = {
        from: n.from || "",
        note: locked ? null : (n.note || ""),
        locked,
        unlockAt: n.unlockAt || 0,
        reactions: n.reactions || {},
      };
    }

    return json({
      room,
      canEdit,
      ornaments: [...o.values()].map(({ key, ...e }) => e),
      friends: [...p.values()].filter((e) => now - e.ver < HERE).map(({ id, name }) => ({ id, name })),
      gifts: [...g.values()].filter((e) => e.name !== "-").map(({ key, ver, ...e }) => e),
      tree: tree && { ver: tree.ver, topper: tree.topper, look: tree.look, skirt: tree.skirt },
      notes,
      effects: fx.filter((e) => now - e.ver < FX_TTL).map(({ key, ...e }) => e),
      host: isHost,
    });
  }

  if (path === "/api/ornament") {
    const x = Number(b.x), y = Number(b.y), by = clean(b.by, 24);
    if (!isId(b.id) || !(TYPES.includes(b.type) || SNOW.test(b.type)) || !(x >= 0 && x <= 1 && y >= 0 && y <= 1) || !by) return json({ error: "Bad ornament" }, 400);
    const { o } = await readAll(store, room);
    const was = o.get(b.id);
    if (!was && [...o.values()].filter((e) => e.type !== "gone").length >= MAX_ORNAMENTS) return json({ error: "The tree and snow are full. Remove something first." }, 409);
    const ver = Math.max(now, (was?.ver ?? 0) + 1);
    await store.set(`${pfx}o/${b.id}/${ver}/${b.type}/${x.toFixed(4)}/${y.toFixed(4)}/${enc(was?.by || by)}`, "1");
    later(pushHistory(store, room, {
      id: b.id, type: b.type, x, y, by,
      prevType: was?.type ?? "gone", prevX: was?.x ?? x, prevY: was?.y ?? y, at: now,
    }));
    return json({ ver });
  }

  if (path === "/api/ornament/note") {
    const id = String(b.id || "");
    if (!isId(id)) return json({ error: "Bad ornament" }, 400);
    const note = clean(b.note, 200);
    const from = clean(b.from, 24);
    const unlockAt = Math.max(0, Math.min(now + 400 * 864e5, Math.floor(+b.unlockAt) || 0));
    const notesMap = (await store.get(`${pfx}notes`, { type: "json" })) || {};
    const prev = notesMap[id] || {};
    notesMap[id] = { note, from, unlockAt, reactions: prev.reactions || {} };
    await store.setJSON(`${pfx}notes`, notesMap);
    return json({ ok: true });
  }

  if (path === "/api/ornament/react") {
    const id = String(b.id || ""), emoji = String(b.emoji || ""), cid = String(b.cid || "");
    if (!isId(id) || !EMOJIS.includes(emoji) || !isId(cid)) return json({ error: "Bad reaction" }, 400);
    const notesMap = (await store.get(`${pfx}notes`, { type: "json" })) || {};
    const entry = notesMap[id] || { note: "", from: "", unlockAt: 0, reactions: {} };
    const reactors = entry.reactions[emoji] || [];
    const idx = reactors.indexOf(cid);
    if (idx >= 0) reactors.splice(idx, 1);
    else reactors.push(cid);
    if (reactors.length) entry.reactions[emoji] = reactors;
    else delete entry.reactions[emoji];
    notesMap[id] = entry;
    await store.setJSON(`${pfx}notes`, notesMap);
    return json({ ok: true, reactions: entry.reactions });
  }

  if (path === "/api/effect") {
    const type = String(b.type || "");
    if (!EFFECTS.includes(type)) return json({ error: "Bad effect" }, 400);
    const x = Math.max(0, Math.min(1, Number(b.x) || 0.5));
    const y = Math.max(0, Math.min(1, Number(b.y) || 0.5));
    const by = clean(b.by, 24) || "Someone";
    const id = randToken(8);
    await store.set(`${pfx}fx/${id}/${now}/${type}/${x.toFixed(3)}/${y.toFixed(3)}/${enc(by)}`, "1");
    return json({ ok: true });
  }

  if (path === "/api/history") {
    const list = (await store.get(`${pfx}history`, { type: "json" })) || [];
    return json({ history: list });
  }

  if (path === "/api/undo") {
    const key = `${pfx}history`;
    const list = (await store.get(key, { type: "json" })) || [];
    const last = list.shift();
    if (!last) return json({ error: "Nothing to undo." }, 404);
    const { o } = await readAll(store, room);
    const was = o.get(last.id);
    const ver = Math.max(now, (was?.ver ?? 0) + 1);
    const owner = was?.by || last.by || "Friend";
    await store.set(`${pfx}o/${last.id}/${ver}/${last.prevType}/${Number(last.prevX).toFixed(4)}/${Number(last.prevY).toFixed(4)}/${enc(owner)}`, "1");
    await store.setJSON(key, list);
    return json({ ok: true, undone: last });
  }

  if (path === "/api/pic") {
    const data = String(b.data ?? "");
    if (!isId(b.id) || data.length > 6e5 || !/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(data)) return json({ error: "That picture can't be used." }, 400);
    const { pics } = await readAll(store, room);
    if (pics >= 120) return json({ error: "The tree has all the pictures it can hold." }, 409);
    await store.set(`${pfx}pic/${b.id}`, JSON.stringify({ data }), { onlyIfNew: true });
    return json({ ok: true });
  }

  if (path === "/api/tree") {
    for (const k in TREE) if (!TREE[k].includes(b[k])) return json({ error: "Bad choice" }, 400);
    const { tree } = await readAll(store, room), ver = Math.max(now, (tree?.ver ?? 0) + 1);
    await store.set(`${pfx}s/tree/${ver}/${b.topper}/${b.look}/${b.skirt}`, "1");
    return json({ ver });
  }

  if (path === "/api/gift/open") {
    const { g } = await readAll(store, room);
    const gift = g.get(String(b.id));
    if (!gift || gift.name === "-") return json({ error: "That gift is gone." }, 404);
    const d = await store.get(`${pfx}gift/${gift.id}/${gift.ver}`, { type: "json" });
    if (!d) return json({ error: "That gift didn't load. Try again." }, 404);
    const { word, owner, ...rest } = d;
    if (isHost || (owner && b.owner === owner)) return json({ ...rest, word });
    if (!same(gift.name, b.name)) return json({ error: `This one is for ${gift.name}. No peeking!` }, 403);
    if (now < gift.openAt) return json({ wait: gift.openAt }, 403);
    if (word && !same(word, b.word)) return json({ needWord: true, error: b.word ? "That's not the secret word." : "" }, 403);
    return json(rest);
  }

  if (path === "/api/gift/save") {
    const id = String(b.id || "");
    if (!isId(id)) return json({ error: "Bad gift" }, 400);
    const { g } = await readAll(store, room);
    const was = g.get(id), ver = Math.max(now, (was?.ver ?? 0) + 1), owner = String(b.owner || "");
    const before = was && was.name !== "-" ? await store.get(`${pfx}gift/${id}/${was.ver}`, { type: "json" }) : null;
    if (was && !isHost && !(before?.owner && before.owner === owner)) return json({ error: "Only the person who wrapped this can change it." }, 403);
    if (!was && [...g.values()].filter((e) => e.name !== "-").length >= 80) return json({ error: "There's no more room under the tree." }, 409);
    if (b.remove) {
      await store.set(`${pfx}g/${id}/${ver}/-/0`, "1");
    } else {
      const name = clean(b.name, 24), word = clean(b.word, 40), from = clean(b.from, 24);
      const note = String(b.note ?? "").trim().slice(0, 2000), photo = String(b.photo ?? "");
      if (!name || name === "-" || !note) return json({ error: "Add a name and a note." }, 400);
      if (photo && (photo.length > 2e6 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(photo))) return json({ error: "That photo can't be used." }, 400);
      const kind = ["box", "letter", "candy"].includes(b.kind) ? b.kind : "box", paper = Math.max(0, Math.min(5, Math.floor(+b.paper) || 0));
      const openAt = Math.max(0, Math.min(now + 400 * 864e5, Math.floor(+b.openAt) || 0)), game = !!b.game;
      if (!isHost && !/^[a-z0-9]{16,40}$/.test(owner)) return json({ error: "Bad gift" }, 400);
      await store.setJSON(`${pfx}gift/${id}/${ver}`, { name, note, from, word, photo, kind, paper, openAt, game, owner: before?.owner || owner });
      await store.set(`${pfx}g/${id}/${ver}/${enc(name)}/${word ? 1 : 0}/${kind}/${paper}/${openAt}/${enc(from || "-")}`, "1");
    }
    if (was) later(store.delete(`${pfx}gift/${id}/${was.ver}`));
    return json({ ok: true });
  }
  return json({ error: "Not found" }, 404);
}
