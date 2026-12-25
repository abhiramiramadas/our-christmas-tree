import { $, api, cid, me, room, token, setRoom } from "./state.js";
import { initEffects, spawnBurst, exportSnapshot } from "./effects.js";

const EMOJIS = ["❤️", "🎄", "⭐", "❄️", "🎁", "✨"];
let roomNotes = {};
let roomCanEdit = true;
let seenEffects = new Set();
let activeOrnId = null;

export function getCanEdit() {
  return roomCanEdit;
}

export function applySyncExtras(d, onUndo) {
  roomCanEdit = d.canEdit !== false;
  roomNotes = d.notes || {};
  $("room-label").textContent = room === "global" ? "Global tree" : `Room ${room}`;
  $("mode-badge").hidden = roomCanEdit;
  $("globalroom").hidden = room === "global";
  $("undobtn").hidden = !roomCanEdit;
  $("wrapbtn").disabled = !roomCanEdit;

  if (Array.isArray(d.effects)) {
    for (const fx of d.effects) {
      if (seenEffects.has(fx.id)) continue;
      seenEffects.add(fx.id);
      spawnBurst(fx.type, fx.x, fx.y);
    }
  }
  if (onUndo) void onUndo;
}

export function openOrnamentNote(orn) {
  if (!orn) return;
  activeOrnId = orn.id;
  const info = roomNotes[orn.id] || { from: "", note: "", locked: false, unlockAt: 0, reactions: {} };
  $("on-title").textContent = `Ornament by ${orn.by || "Friend"}`;
  $("on-by").textContent = info.from ? `Note from ${info.from}` : "Attach a note, reaction, or scheduled reveal.";

  const reactsEl = $("on-reacts");
  reactsEl.replaceChildren(...EMOJIS.map((em) => {
    const list = info.reactions?.[em] || [];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "react-btn" + (list.includes(cid) ? " on" : "");
    btn.textContent = list.length ? `${em} ${list.length}` : em;
    btn.disabled = !roomCanEdit;
    btn.onclick = async () => {
      try {
        const res = await api("ornament/react", { id: orn.id, emoji: em, cid });
        info.reactions = res.reactions || {};
        roomNotes[orn.id] = info;
        openOrnamentNote(orn);
      } catch (e) {
        alert(e.message);
      }
    };
    return btn;
  }));

  const lockedEl = $("on-locked");
  const form = $("on-form");
  if (info.locked) {
    lockedEl.hidden = false;
    $("on-wait").textContent = `Locked until ${new Date(info.unlockAt).toLocaleString()}.`;
  } else {
    lockedEl.hidden = true;
  }
  form.note.value = info.note || "";
  form.from.value = info.from || me || "";
  form.unlockAt.value = info.unlockAt ? new Date(info.unlockAt - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "";
  form.querySelector("button[type=submit]").hidden = !roomCanEdit;
  $("onoted").showModal();
}

export function initFeatures({ syncNow, treeCanvas }) {
  initEffects($("stage"));

  $("on-close").onclick = () => $("onoted").close();
  $("on-form").onsubmit = async (e) => {
    e.preventDefault();
    if (!activeOrnId || !roomCanEdit) return;
    const f = e.target;
    const unlockAt = f.unlockAt.value ? new Date(f.unlockAt.value).getTime() : 0;
    try {
      await api("ornament/note", {
        id: activeOrnId,
        note: f.note.value,
        from: f.from.value || me,
        unlockAt,
      });
      $("onoted").close();
      syncNow();
    } catch (err) {
      alert(err.message);
    }
  };

  $("newroom").onclick = async () => {
    try {
      const res = await api("room/create", {});
      setRoom(res.room, res.editToken);
      const links = $("room-links");
      links.hidden = false;
      links.dataset.edit = `${location.origin}${location.pathname}?room=${res.room}&token=${res.editToken}`;
      links.dataset.view = `${location.origin}${location.pathname}?room=${res.room}&token=${res.viewToken}`;
      syncNow();
    } catch (err) {
      alert(err.message);
    }
  };

  $("joinroom").onclick = () => $("roomd").showModal();
  $("rd-close").onclick = () => {
    try { sessionStorage.setItem("tree-room-chosen", "1"); } catch {}
    $("roomd").close();
  };
  $("rd-global").onclick = () => {
    try { sessionStorage.setItem("tree-room-chosen", "1"); } catch {}
    setRoom("global", "");
    $("room-links").hidden = true;
    $("roomd").close();
    syncNow();
  };
  $("rd-create").onclick = async () => {
    try { sessionStorage.setItem("tree-room-chosen", "1"); } catch {}
    $("roomd").close();
    await $("newroom").onclick();
  };
  $("rd-form").onsubmit = (e) => {
    e.preventDefault();
    const code = e.target.code.value.trim();
    const pass = e.target.pass.value.trim();
    if (!/^\d{4}$/.test(code)) return;
    try { sessionStorage.setItem("tree-room-chosen", "1"); } catch {}
    setRoom(code, pass);
    $("room-links").hidden = true;
    $("roomd").close();
    syncNow();
  };

  if (room === "global" && !new URLSearchParams(location.search).has("room")) {
    try {
      if (!sessionStorage.getItem("tree-room-chosen")) $("roomd").showModal();
    } catch {}
  }

  $("globalroom").onclick = () => {
    setRoom("global", "");
    $("room-links").hidden = true;
    syncNow();
  };

  $("copy-edit").onclick = () => navigator.clipboard?.writeText($("room-links").dataset.edit || location.href);
  $("copy-view").onclick = () => navigator.clipboard?.writeText($("room-links").dataset.view || location.href);

  $("fx-sparkle").onclick = async () => {
    spawnBurst("sparkle", 0.5, 0.45);
    try { await api("effect", { type: "sparkle", x: 0.5, y: 0.45, by: me || "Friend" }); } catch {}
  };
  $("fx-snow").onclick = async () => {
    spawnBurst("snow", 0.5, 0.1);
    try { await api("effect", { type: "snow", x: 0.5, y: 0.1, by: me || "Friend" }); } catch {}
  };

  $("undobtn").onclick = async () => {
    try {
      await api("undo", {});
      syncNow();
    } catch (err) {
      alert(err.message);
    }
  };

  $("snapbtn").onclick = () => exportSnapshot(treeCanvas(), room);
}
