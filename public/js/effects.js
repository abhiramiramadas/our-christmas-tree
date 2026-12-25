// Synced sparkle/twinkle/snow bursts and PNG snapshot export

const particles = [];
let fxCanvas, fxCtx, fxRaf = 0;

export function initEffects(stageEl) {
  fxCanvas = document.createElement("canvas");
  fxCanvas.id = "fx-layer";
  fxCanvas.setAttribute("aria-hidden", "true");
  fxCanvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5";
  stageEl.appendChild(fxCanvas);
  fxCtx = fxCanvas.getContext("2d");
  const resize = () => {
    const r = stageEl.getBoundingClientRect();
    fxCanvas.width = Math.max(1, Math.floor(r.width));
    fxCanvas.height = Math.max(1, Math.floor(r.height));
  };
  new ResizeObserver(resize).observe(stageEl);
  resize();
}

export function spawnBurst(type = "sparkle", nx = 0.5, ny = 0.45) {
  if (!fxCanvas) return;
  const w = fxCanvas.width, h = fxCanvas.height;
  const cx = nx * w, cy = ny * h;
  const count = type === "snow" ? 36 : 28;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = type === "snow" ? 0.8 + Math.random() * 1.8 : 1.2 + Math.random() * 3.2;
    particles.push({
      x: type === "snow" ? Math.random() * w : cx,
      y: type === "snow" ? -10 - Math.random() * 40 : cy,
      vx: type === "snow" ? (Math.random() - 0.5) * 0.8 : Math.cos(ang) * spd,
      vy: type === "snow" ? 1.2 + Math.random() * 1.8 : Math.sin(ang) * spd - 0.5,
      r: type === "snow" ? 2 + Math.random() * 3 : 2 + Math.random() * 2.5,
      life: 1,
      decay: type === "snow" ? 0.008 : 0.018 + Math.random() * 0.015,
      color: type === "snow" ? "#ffffff" : type === "twinkle" ? "#ffe999" : ["#f1d9a2", "#ff9ebd", "#9fe3d0", "#ffffff"][i % 4],
    });
  }
  if (!fxRaf) fxRaf = requestAnimationFrame(tick);
}

function tick() {
  fxRaf = 0;
  if (!fxCtx) return;
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= p.decay;
    if (p.life <= 0 || p.y > fxCanvas.height + 20) {
      particles.splice(i, 1);
      continue;
    }
    fxCtx.globalAlpha = Math.max(0, p.life);
    fxCtx.fillStyle = p.color;
    fxCtx.beginPath();
    fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    fxCtx.fill();
  }
  fxCtx.globalAlpha = 1;
  if (particles.length) fxRaf = requestAnimationFrame(tick);
}

export function exportSnapshot(treeCanvas, roomName = "global") {
  if (!treeCanvas) return;
  const out = document.createElement("canvas");
  out.width = treeCanvas.width;
  out.height = treeCanvas.height;
  const ctx = out.getContext("2d");
  ctx.fillStyle = "#0b2a22";
  ctx.fillRect(0, 0, out.width, out.height);
  ctx.drawImage(treeCanvas, 0, 0);
  ctx.fillStyle = "rgba(244, 239, 224, 0.85)";
  ctx.font = "600 18px Georgia, serif";
  ctx.fillText(roomName === "global" ? "Our Christmas Tree" : `Christmas Tree · Room ${roomName}`, 18, out.height - 18);
  const a = document.createElement("a");
  a.download = `christmas-tree-${roomName}.png`;
  a.href = out.toDataURL("image/png");
  a.click();
}
