// =======================
// CONFIG: CARGA TUS EVENTOS AQUÍ (solo lectura)
// img puede ser URL (https://...) o vacío ""
// =======================
const EVENTS = [
  {
    date: "2020-02-10", //Ok
    title: "La primera foto memorable de los 2.",
    text: "Una foto que nos tomamos por tomarnos sin saber lo que iba a pasar después\nUn recuerdo muy prepandémico la verdad.\nTremendos pollitos :3",
    img: "src/2019.jpg",
  },
  {
    date: "2020-02-18", //Ok
    title: "Otra fotico prepandémica.",
    text: "Esta foto siempre me gustó mucho.\nHabía mas gente en la foto pero no quedaron tan espectaculares :)",
    img: "src/2019-2.jpg",
  },
  {
    date: "2020-11-27", //Ok
    title: "La primera vez que nos volvimos a ver después de tantos meses de pandemia.",
    text: "Nunca entendí por que nos tomamos esta foto tu y yo, una casualidad?",
    img: "src/2020-2.jpg",
  },
  {
    date: "2021-04-06", //Ok
    title: "Videollamadas y mas videollamadas.",
    text: "Siempre fueron muy especiales. Me acompañaron y me acompañaste en los cambios de mi nueva vida de adulto independiente\nFueron cercanía en mi lejanía monteriana",
    img: "src/2020.jpg",
  },
  {
    date: "2021-12-23", //Ok
    title: "La primera vez que fuimos a san pedro.",
    text: "Nuestra primera vez conociendo uno de tus lugares favoritos en la tierra.\nEse día algo cambió\n",
    img: "src/2021-2.jpg",
  },
  {
    date: "2021-12-23", //Ok
    title: "La primera vez que fuimos a san pedro parte 2,",
    text: " ",
    img: "src/2021.jpg",
  },
  {
    date: "2025-12-06", //Ok
    title: "Nuestra primera salida tu y yo solos.",
    text: "No tengo foto de nosotros, asi que pongo una foto de la valla que fuimos a visitar jajajajajaja :)\nAmbos ibamos sin intención de nada, sin saber que esto se nos iba a terminar saliendo un poquito de las manos",
    img: "src/VALLA.jpg",
  },
  {
    date: "2025-12-28", //Ok
    title: "Siendo nosotros :)",
    text: "Mi primera vez tinturando un cabello. Y tu primera vez siendo tinturada por este estilista profesional",
    img: "src/2025.jpg",
  },
  {
    date: "2025-12-28", //Ok
    title: "Unos lindos :)",
    text: "Siendo nosotros, siendo lindossss!",
    img: "src/2025-2.jpg",
  },
  {
    date: "2026-01-10", //Ok
    title: "Isabelita conociendo a mi familia :).",
    text: ":P",
    img: "src/15-juli.jpg",
  },
  {
    date: "2026-02-02", //Ok
    title: "Siendo felices :)",
    text: " ",
    img: "src/lindos.jpg",
  },
  {
    date: "2026-02-21", //Ok
    title: "Mi primer 21 de febrero con isabelita",
    text: "Lograste transfotmar  un dia tan normal para mi, en uno que siempre voy a recordar, en donde me di cuenta lo importante que soy\nUn dìa en donde me hiciste sentir muy amado",
    img: "src/CUMPLEAÑOS.jpg",
  },
  {
    date: "2026-02-21", //Ok
    title: "Mi primer 21 de febrero con isabelita",
    text: "Recuerdo mi cumpleaños y me emociona saber que te emociona mas que a mi, es raro de explicar pero lindo\n:)",
    img: "src/21febrero.jpg",
  },
  {
    date: "2026-02-21", //Ok
    title: "Mi primer 21 de febrero con isabelita",
    text: "❤️❤️❤️",
    img: "src/final.jpeg",
  },
];

const MODAL_TEXT = {
  yesToast: " ",
  noToast: " ",
};

// =======================
// APP (solo navegación)
// =======================
const state = { index: 0 };

const vTitle = document.getElementById("vTitle");
const vDate = document.getElementById("vDate");
const vText = document.getElementById("vText");
const vIndex = document.getElementById("vIndex");
const vTag = document.getElementById("vTag");

const vImg = document.getElementById("vImg");
const vImgEmpty = document.getElementById("vImgEmpty");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const hintEl = document.getElementById("hint");

const finaleBox = document.getElementById("finaleBox");
const finaleText = document.getElementById("finaleText");
const askBtn = document.getElementById("askBtn");

const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalBtn = document.getElementById("closeModalBtn");
const yesChoice = document.getElementById("yesChoice");
const noChoice = document.getElementById("noChoice");

const toast = document.getElementById("toast");

const fmtDate = (iso) => {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" });
};

function clampIndex() {
  state.index = Math.max(0, Math.min(state.index, EVENTS.length - 1));
}

function current() {
  return EVENTS[state.index];
}

function toastMsg(msg) {
  toast.textContent = msg;
  toast.style.display = "block";
  toast.animate(
    [
      { transform: "translateY(10px)", opacity: 0 },
      { transform: "translateY(0)", opacity: 1 },
    ],
    { duration: 180, easing: "ease-out" },
  );
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (toast.style.display = "none"), 1700);
}

function spark(x, y) {
  const s = document.createElement("div");
  s.className = "spark";
  s.style.left = x + "px";
  s.style.top = y + "px";
  const hue = Math.floor(165 + Math.random() * 25); // teal-ish
  s.style.background = `hsl(${hue} 85% 58%)`;
  s.style.boxShadow = `0 0 18px hsl(${hue} 85% 58% / .85)`;
  const size = 6 + Math.random() * 10;
  s.style.width = s.style.height = size + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 700);
}

function burst() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < 18; i++) {
    spark(cx + (Math.random() * 240 - 120), cy + (Math.random() * 200 - 100));
  }
}

function render() {
  if (EVENTS.length === 0) {
    vTitle.textContent = "No hay eventos";
    vDate.textContent = "—";
    vText.textContent = "Carga tus eventos en la constante EVENTS dentro del código.";
    vIndex.textContent = "0/0";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    finaleBox.style.display = "none";
    vImg.style.display = "none";
    vImgEmpty.style.display = "block";
    hintEl.textContent = "—";
    return;
  }

  clampIndex();
  const ev = current();
  const isLast = state.index === EVENTS.length - 1;

  vTitle.textContent = ev.title || "—";
  vDate.textContent = ev.date ? fmtDate(ev.date) : "—";
  vText.textContent = ev.text || "—";
  vIndex.textContent = `${state.index + 1} / ${EVENTS.length}`;

  vTag.textContent = isLast ? "💞 Final" : "✨ Recuerdo";

  if (ev.img) {
    vImg.src = ev.img;
    vImg.alt = ev.title || "Foto";
    vImg.style.display = "block";
    vImgEmpty.style.display = "none";
  } else {
    vImg.removeAttribute("src");
    vImg.style.display = "none";
    vImgEmpty.style.display = "block";
  }

  prevBtn.disabled = state.index === 0;
  nextBtn.disabled = isLast;

  hintEl.textContent = isLast ? "" : "";

  finaleBox.style.display = isLast ? "grid" : "none";
  if (isLast) {
    finaleText.textContent = "...";
  }
}

function go(delta) {
  state.index += delta;
  clampIndex();
  render();
}

function openModal() {
  modalBackdrop.style.display = "flex";
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.querySelector(".app").inert = true;
  document.querySelector(".nav").inert = true;
  closeModalBtn.focus();
  burst();
}
function closeModal() {
  modalBackdrop.style.display = "none";
  document.querySelector(".app").inert = false;
  document.querySelector(".nav").inert = false;
  askBtn.focus();
  modalBackdrop.setAttribute("aria-hidden", "true");
}

prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));

window.addEventListener("keydown", (e) => {
  if (modalBackdrop.style.display === "flex") {
    if (e.key === "Escape") closeModal();
    return;
  }
  if (e.key === "ArrowLeft") go(-1);
  if (e.key === "ArrowRight") go(1);
});

window.addEventListener("click", (e) => {
  if (Math.random() < 0.22) spark(e.clientX, e.clientY);
});

askBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

yesChoice.addEventListener("click", () => {
  burst();

  setTimeout(() => {
    window.location.href = "flowers.html";
  }, 100);
});
noChoice.addEventListener("click", () => {
  window.location.href = "no.html";
});

render();
