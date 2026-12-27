// 1. AJUSTA ESTA FECHA AL INICIO DE SU RELACIÓN (Año, Mes-1, Día, Hora, Minuto)
const START_DATE = new Date(2026, 2, 2, 0, 0, 0);

function updateCounter() {
  const now = new Date();
  const diff = Math.max(0, now - START_DATE);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

// 2. Carta interactiva
document.getElementById("letterCard").addEventListener("click", toggleLetter);
document.getElementById("redeemBtn").addEventListener("click", redeemTicket);
function toggleLetter() {
  const card = document.getElementById("letterCard");
  const hint = document.getElementById("letterHint");
  const open = card.classList.toggle("open");
  hint.setAttribute("aria-expanded", String(open));
  document.getElementById("letterBody").hidden = !open;
  hint.textContent = card.classList.contains("open") ? "Toca para cerrar 💌" : "Toca para leer 💌";
  if (card.classList.contains("open")) {
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 26);
  }
}

// 3. Canje del vale
function redeemTicket() {
  const msg = document.getElementById("redeemMsg");
  const btn = document.getElementById("redeemBtn");
  msg.textContent = "¡Vale canjeado! Nos vemos este (Confirmar planes con isabelitaaaa) ❤️";
  btn.textContent = "Vale canjeado ✓";
  spawnBurst(window.innerWidth / 2, window.innerHeight * 0.75, 34);
}

// 4. Partículas doradas y corazones suaves
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
  constructor(x, y, isHeart = false) {
    this.x = x ?? Math.random() * canvas.width;
    this.y = y ?? Math.random() * canvas.height;
    this.isHeart = isHeart;
    this.size = isHeart ? 10 + Math.random() * 8 : 1.5 + Math.random() * 2.5;
    this.vx = (Math.random() - 0.5) * (isHeart ? 3.2 : 0.45);
    this.vy = isHeart ? -1.5 - Math.random() * 3.2 : -0.25 - Math.random() * 0.55;
    this.alpha = 0.85;
    this.decay = isHeart ? 0.012 + Math.random() * 0.01 : 0.002;
    this.color = isHeart ? "#ff7b9c" : "#e8c97a";
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
    if (!this.isHeart && (this.y < -10 || this.alpha <= 0)) {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 10;
      this.alpha = 0.45 + Math.random() * 0.4;
    }
  }

  draw() {
    if (this.alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    if (this.isHeart) {
      ctx.font = `${this.size}px sans-serif`;
      ctx.fillText("❤️", this.x, this.y);
    } else {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

for (let i = 0; i < 42; i++) {
  particles.push(new Particle(null, null, false));
}

function spawnBurst(x, y, count = 20) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) {
    particles.push(new Particle(x, y, true));
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => (p.isHeart ? p.alpha > 0 : true));
  for (const p of particles) {
    p.update();
    p.draw();
  }
  requestAnimationFrame(animate);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) animate();
