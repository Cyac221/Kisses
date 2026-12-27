const $ = (sel, root = document) => root.querySelector(sel);
const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const bouquet = $("#bouquet");
const statusEl = $("#status");
// El ramo se dibuja en un espacio de 500 × 700 px.
const arrangement = $(".arrangement");
new ResizeObserver(([entry]) => {
  arrangement.style.setProperty("--scale", Math.min(1, entry.contentRect.width / 500));
}).observe(arrangement);

const FLOWER_COUNT = 12;
const INSERT_IN_VASE = 74;

function makeStem(heightPx) {
  const stem = document.createElement("div");
  stem.className = "stem";
  stem.style.height = `${heightPx}px`;
  return stem;
}

// ===== Girasol: doble corona + centro más grande + semillas más marcadas =====
function makeSunflower() {
  const root = document.createElement("div");
  root.className = "bloom sunflower nod";

  const petals = document.createElement("div");
  petals.className = "petals";

  const petals2 = document.createElement("div");
  petals2.className = "petals2";

  const outerCount = 24;
  const innerCount = 18;

  // Corona exterior
  for (let i = 0; i < outerCount; i++) {
    const p = document.createElement("div");
    p.className = "petal";
    const deg = (360 / outerCount) * i + rand(-1.6, 1.6);
    p.style.setProperty("--deg", `${deg}deg`);
    p.style.setProperty("--pd", `${rand(0, 1.0)}s`);
    // más abierto: se nota la “estrella” del girasol
    petals.appendChild(p);
  }

  // Corona interior (rotada)
  const offset = 360 / (outerCount * 2);
  for (let i = 0; i < innerCount; i++) {
    const p = document.createElement("div");
    p.className = "petal";
    const deg = (360 / innerCount) * i + offset + rand(-1.2, 1.2);
    p.style.setProperty("--deg", `${deg}deg`);
    p.style.setProperty("--pd", `${rand(0, 1.0)}s`);
    petals2.appendChild(p);
  }

  const center = document.createElement("div");
  center.className = "center";
  const seeds = document.createElement("div");
  seeds.className = "seeds";
  center.appendChild(seeds);

  root.appendChild(petals);
  root.appendChild(petals2);
  root.appendChild(center);
  return { root };
}

function makeCarnation() {
  const root = document.createElement("div");
  root.className = "bloom carnation nod";

  const ruffles = document.createElement("div");
  ruffles.className = "ruffles";

  const layers = 6;
  for (let i = 0; i < layers; i++) {
    const rf = document.createElement("div");
    rf.className = "ruffle";
    rf.style.setProperty("--r", `${rand(0, 360)}deg`);
    rf.style.setProperty("--k", `${0.92 - i * 0.07}`);
    rf.style.setProperty("--pd", `${rand(0, 1.2)}s`);
    const hueShift = rand(-6, 6);
    rf.style.filter = `saturate(1.12) hue-rotate(${hueShift}deg)`;
    ruffles.appendChild(rf);
  }

  const core = document.createElement("div");
  core.className = "core";

  root.appendChild(ruffles);
  root.appendChild(core);
  return { root };
}

function bouquetSlots() {
  return [
    { x: 0, y: 0, h: 290, s: 1.0, z: 95, kind: "carnation" },
    { x: -28, y: 6, h: 285, s: 0.98, z: 92, kind: "carnation" },
    { x: 28, y: 6, h: 285, s: 0.98, z: 92, kind: "carnation" },

    { x: -58, y: 14, h: 275, s: 0.95, z: 86, kind: "carnation" },
    { x: 58, y: 14, h: 275, s: 0.95, z: 86, kind: "carnation" },
    { x: -86, y: 20, h: 265, s: 0.92, z: 80, kind: "carnation" },
    { x: 86, y: 20, h: 265, s: 0.92, z: 80, kind: "carnation" },

    { x: -40, y: 28, h: 305, s: 0.9, z: 74, kind: "carnation" },
    { x: 40, y: 28, h: 305, s: 0.9, z: 74, kind: "carnation" },

    { x: -78, y: 34, h: 430, s: 1.05, z: 70, kind: "sunflower" },
    { x: 78, y: 34, h: 450, s: 1.08, z: 70, kind: "sunflower" },

    { x: 0, y: 40, h: 320, s: 0.88, z: 68, kind: "carnation" },
  ];
}

function makeFlowerInstance(kind, slot) {
  const wrapper = document.createElement("div");
  wrapper.className = "flower sway";
  wrapper.style.left = "50%";
  wrapper.style.bottom = "0";
  wrapper.style.zIndex = String(slot.z);

  const jitterX = kind === "sunflower" ? 2 : 3;
  const jitterY = 3;

  const x = slot.x + (Math.random() * 2 - 1) * jitterX;
  const base = clamp((x / 200) * 9 + (Math.random() * 2 - 1) * 1.2, -12, 12);
  const t = 4.9 + Math.random() * 0.8;
  const delay = Math.random() * 0.7;

  wrapper.style.setProperty("--x", `${x}px`);
  wrapper.style.setProperty("--base", `${base}deg`);
  wrapper.style.setProperty("--t", `${t}s`);
  wrapper.style.setProperty("--d", `${delay}s`);

  const stemH =
    kind === "sunflower" ? Math.round(slot.h + randi(-8, 16)) : Math.round(slot.h + randi(-16, 26));

  const stem = makeStem(stemH);
  const parts = kind === "sunflower" ? makeSunflower() : makeCarnation();

  const scale = slot.s * (kind === "sunflower" ? 1.03 : 1.0);
  parts.root.style.setProperty("--s", scale.toFixed(3));

  parts.root.style.bottom = `${stemH - INSERT_IN_VASE - (slot.y + (Math.random() * 2 - 1) * jitterY)}px`;

  wrapper.appendChild(stem);
  wrapper.appendChild(parts.root);
  wrapper.dataset.open = "0";
  return { wrapper, kind };
}

function setOpen(flower, open01) {
  const v = clamp(open01, 0, 1);
  const open = (0.2 + 0.8 * v).toFixed(3);
  flower.wrapper.querySelectorAll(".petals, .petals2, .center, .ruffles, .core").forEach((node) => {
    node.style.setProperty("--open", open);
  });
  flower.wrapper.dataset.open = String(v);
}

function buildBouquet() {
  bouquet.innerHTML = "";
  const slots = bouquetSlots();
  const take = Math.min(FLOWER_COUNT, slots.length);
  const flowers = [];

  for (let i = 0; i < take; i++) {
    const slot = slots[i];
    const f = makeFlowerInstance(slot.kind, slot);
    bouquet.appendChild(f.wrapper);
    flowers.push(f);
  }
  return flowers;
}

async function bloomSequence(flowers, id) {
  statusEl.textContent = "Están naciendo las flores de isabelita";
  for (const f of flowers) {
    const target = f.kind === "sunflower" ? rand(0.92, 1.0) : rand(0.8, 0.98);
    setOpen(f, 0.12);
    await sleep(randi(90, 140));
    if (id !== sequence) return;
    setOpen(f, 0.55);
    await sleep(randi(140, 210));
    if (id !== sequence) return;
    setOpen(f, target);
    await sleep(randi(80, 140));
    if (id !== sequence) return;
  }
  statusEl.textContent = ":)";
}

async function resetSequence(flowers) {
  statusEl.textContent = "Reiniciando…";
  flowers.forEach((f) => setOpen(f, 0));
  await sleep(220);
  flowers.forEach((f) => setOpen(f, 0.08));
  statusEl.textContent = ":)";
}

let flowers = buildBouquet();
let sequence = 0;
const grow = document.querySelector("#btnGrow");
const reset = document.querySelector("#btnReset");
async function start(delay = 0) {
  const id = ++sequence;
  grow.disabled = true;
  if (delay) await sleep(delay);
  if (id !== sequence) return;
  await bloomSequence(flowers, id);
  if (id === sequence) grow.disabled = false;
}
grow.addEventListener("click", () => start());
reset.addEventListener("click", async () => {
  sequence++;
  grow.disabled = reset.disabled = true;
  await resetSequence(flowers);
  flowers = buildBouquet();
  flowers.forEach((f) => setOpen(f, 0.08));
  statusEl.textContent = "Para ti, siempre.";
  grow.disabled = reset.disabled = false;
});
flowers.forEach((f) => setOpen(f, 0.1));
start(240);
