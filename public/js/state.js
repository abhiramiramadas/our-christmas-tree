export const $ = (id) => document.getElementById(id);
export const uid = (n = 10) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => b.toString(36).padStart(2, "0")).join("").slice(0, n);
export const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
};

export const params = new URLSearchParams(location.search);
export const DEMO = !/^https?:$/.test(location.protocol) || params.has("demo");
export const hostKey = params.get("host") || "";
export let room = /^\d{4}$/.test(params.get("room") || "") ? params.get("room") : "global";
export let token = params.get("token") || store.get(`tree-token-${room}`) || "";

export function setRoom(newRoom, newToken = "") {
  room = newRoom;
  token = newToken;
  if (newToken) store.set(`tree-token-${newRoom}`, newToken);
  const u = new URL(location.href);
  if (newRoom === "global") {
    u.searchParams.delete("room");
    u.searchParams.delete("token");
  } else {
    u.searchParams.set("room", newRoom);
    if (newToken) u.searchParams.set("token", newToken);
    else u.searchParams.delete("token");
  }
  history.replaceState(null, "", u.toString());
}

export const cid = uid();
export let me = store.get("tree-name") || "";
export function setMe(name) {
  me = name;
  store.set("tree-name", name);
}

const demo = {
  o: [["star", .5, .27, "Meera"], ["santa", .4, .42, "Sam"], ["bauble", .6, .46, "Meera"], ["horse", .3, .62, "Dev"], ["cane", .52, .6, "Sam"], ["bell", .7, .67, "Dev"], ["stocking", .42, .76, "Meera"], ["mitten", .62, .79, "Sam"]]
    .map((a, i) => ({ id: "sample" + i, type: a[0], x: (a[1] * 1.6 + i * .31 + .05) % 1, y: a[2], by: a[3], ver: 1 }))
    .concat([["man36", .8, .62], ["ball40", .17, .7], ["ball27", .29, .86]].map((a, i) => ({ id: "snow" + (10 + i), type: a[0], x: a[1], y: a[2], by: "Sam", ver: 1 }))),
  g: [["Meera", 0, "letter"], ["Sam", 1, "box"], ["Dev", 0, "candy"], ["Abhi", 0, "box"]].map((a, i) => ({
    kind: a[2], paper: [0, 1, 2, 4][i], game: i === 3, id: "sample" + i, name: a[0], word: a[1] ? "cocoa" : "",
    note: `Dear ${a[0]},\n\nThis is a sample note. Yours goes here, in this handwriting, with a photo above it.\n\nMerry Christmas!`, from: "your friend", photo: "",
  })),
};

export async function api(path, body) {
  if (DEMO) {
    if (path === "sync") {
      return {
        room,
        canEdit: true,
        ornaments: demo.o,
        friends: [{ id: cid, name: me }, { id: "a", name: "Meera" }, { id: "b", name: "Sam" }].filter((f) => f.name),
        gifts: demo.g.map((g) => ({ id: g.id, name: g.name, locked: !!g.word, kind: g.kind, paper: g.paper, openAt: g.openAt || 0, by: g.from })),
        notes: {},
        effects: [],
        host: false,
      };
    }
    if (path === "gift/open") return demo.g.find((g) => g.id === body.id) || { error: "Not found" };
    return { ok: true };
  }
  const payload = path === "room/create" ? body : { ...body, room, token: token || undefined };
  const r = await fetch("/api/" + path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const d = await r.json();
  if (!r.ok) throw Object.assign(new Error(d.error || "Something went wrong."), { status: r.status, data: d });
  return d;
}
