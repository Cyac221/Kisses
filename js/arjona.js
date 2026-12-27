/* ─── BARCODE decorativo ─── */
const bl = document.getElementById("barcodeLines");
const heights = [
  28, 44, 20, 36, 44, 28, 18, 44, 30, 22, 44, 26, 38, 20, 44, 28, 32, 44, 22, 36, 44, 20, 28, 44,
];
heights.forEach((h) => {
  const s = document.createElement("span");
  s.style.height = h + "px";
  bl.appendChild(s);
});

/* ─── COUNTDOWN ─── */
const target = new Date("2026-07-24T20:00:00-05:00");

function pad(n) {
  return String(n).padStart(2, "0");
}

let prevSec = null;

function bump(id) {
  const el = document.getElementById(id);
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
}

function tick() {
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) {
    ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach((id) => {
      document.getElementById(id).textContent = "00";
    });
    document.querySelector(".countdown-footer").textContent = "¡Esta noche es! 🎶✨";
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  document.getElementById("cd-days").textContent = pad(days);
  document.getElementById("cd-hours").textContent = pad(hours);
  document.getElementById("cd-mins").textContent = pad(mins);
  document.getElementById("cd-secs").textContent = pad(secs);

  if (secs !== prevSec) {
    bump("cd-secs");
    if (secs === 59) bump("cd-mins");
    if (secs === 59 && mins === 59) bump("cd-hours");
    prevSec = secs;
  }
}

tick();
setInterval(tick, 1000);

/* ─── CONFETTI ─── */
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

let pieces = [];
let animId = null;

const TEAL_PALETTE = [
  "#00a39d",
  "#bff3ef",
  "#007a76",
  "#005a58",
  "#e8c97a",
  "#f0d89a",
  "#eafffe",
  "#2fbf71",
  "#1e8f54",
  "#ffffff",
];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

function spawnConfetti(n = 140) {
  const cx = window.innerWidth / 2;
  for (let i = 0; i < n; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 8;
    pieces.push({
      x: cx + (Math.random() - 0.5) * 200,
      y: window.innerHeight * 0.35 + (Math.random() - 0.5) * 80,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 5,
      rot: Math.random() * Math.PI * 2,
      rotV: (Math.random() - 0.5) * 0.22,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 4,
      color: TEAL_PALETTE[Math.floor(Math.random() * TEAL_PALETTE.length)],
      life: 1,
      decay: 0.008 + Math.random() * 0.012,
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter((p) => p.life > 0);

  for (const p of pieces) {
    ctx.save();
    ctx.globalAlpha = p.life;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();

    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.18;
    p.vx *= 0.99;
    p.rot += p.rotV;
    p.life -= p.decay;
  }

  if (pieces.length > 0) {
    animId = requestAnimationFrame(drawConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    animId = null;
  }
}

function celebrate() {
  spawnConfetti(200);
  if (!animId) drawConfetti();

  /* Sparks del click */
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement("div");
    spark.className = "spark";
    const size = 6 + Math.random() * 10;
    const hue = 165 + Math.floor(Math.random() * 30);
    spark.style.cssText = `
          left:${cx + (Math.random() * 280 - 140)}px;
          top:${cy + (Math.random() * 200 - 100)}px;
          width:${size}px; height:${size}px;
          background: hsl(${hue} 80% 60%);
        `;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 750);
  }
}

document.getElementById("celebrateBtn").addEventListener("click", celebrate);

/* Auto-celebración al cargar */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(celebrate, 600);
