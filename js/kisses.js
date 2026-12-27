// DOM
const qty = document.getElementById("qty");
const go = document.getElementById("go");
const stopBtn = document.getElementById("stop");

const panel = document.getElementById("panel");
const kisses = document.getElementById("kisses");

const msg = document.getElementById("msg");
const dot = document.getElementById("dot");

const printedEl = document.getElementById("printed");
const targetEl = document.getElementById("target");

// Async control
let currentOrder = 0;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function setStatus(text, loading = false) {
  msg.textContent = text;
  dot.classList.toggle("pulse", loading);
}

function resetBoard(target) {
  kisses.innerHTML = "";
  printedEl.textContent = "0";
  targetEl.textContent = String(target);
}

function shake() {
  panel.classList.remove("shake");
  // reflow para reiniciar animación
  void panel.offsetWidth;
  panel.classList.add("shake");
}

async function printKisses(n) {
  const order = ++currentOrder;
  resetBoard(n);
  setStatus("Imprimiendo besitos…", true);

  const chunk = 24; // imprime en lotes para rendimiento
  let printed = 0;

  while (printed < n && order === currentOrder) {
    const toAdd = Math.min(chunk, n - printed);

    // Crear en memoria y luego añadir (más rápido que append uno a uno con reflow pesado)
    const frag = document.createDocumentFragment();
    for (let i = 0; i < toAdd; i++) {
      const cell = document.createElement("div");
      cell.className = "kiss";
      const s = document.createElement("span");
      s.textContent = "💋";
      cell.appendChild(s);
      frag.appendChild(cell);
    }
    kisses.appendChild(frag);

    printed += toAdd;
    printedEl.textContent = String(printed);

    // Pausa asíncrona para mantener UI fluida
    await sleep(45);
  }

  if (order !== currentOrder) return;

  setStatus("Pedido completado. Besitos entregados sin sobrecostos logísticos.", false);
}

go.addEventListener("click", async () => {
  const raw = qty.value.trim();
  const n = Number(raw);

  if (!raw || Number.isNaN(n) || !Number.isFinite(n) || n < 0) {
    shake();
    setStatus("Poné un número válido, cansona! No se vale “infinito” ni “depende” ¬¬", false);
    return;
  }

  const intN = Math.floor(n);

  if (intN > 10000) {
    shake();
    setStatus("Te dije que no me rompieras el programa con más de 10.000 besitos!", false);
    return;
  }

  if (intN === 0) {
    currentOrder++;
    resetBoard(0);
    setStatus("¿Cero besitos?… ok. Fuerte decisión.", false);
    return;
  }

  await printKisses(intN);
});

stopBtn.addEventListener("click", () => {
  if (Number(printedEl.textContent) >= Number(targetEl.textContent)) return;
  currentOrder++;
  setStatus("Impresión detenida. Los besos restantes se guardan para luego (o para chantaje).", false);
});

// UX: enter para enviar
qty.addEventListener("keydown", (e) => {
  if (e.key === "Enter") go.click();
});
