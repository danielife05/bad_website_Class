// ====== DATA ======
const PRODUCTS = [
  { id: 1, name: "Teléfono Cuántico 3000X PRO MAX ULTRA", category: "Teléfonos", img: "📱" },
  { id: 2, name: "Laptop Gaming EXPLOSIÓN de 47 pulgadas", category: "Laptops", img: "💻" },
  { id: 3, name: "Audífonos con Cable de 15 Metros", category: "Audífonos", img: "🎧" },
  { id: 4, name: "Teclado Sin Letras (Modo Difícil)", category: "Accesorios", img: "⌨️" },
  { id: 5, name: "Mouse con Sensor de Emociones", category: "Accesorios", img: "🖱️" },
  { id: 6, name: "Monitor CRT Retro 14 pulgadas", category: "Monitores", img: "🖥️" },
  { id: 7, name: "USB que Solo Entra al Tercer Intento", category: "Cables", img: "🔌" },
  { id: 8, name: "Cargador Universal Para Nada", category: "Cables", img: "🔋" },
];

const FILTERS = [
  { label: "Signo zodiacal del producto", options: ["Aries ♈", "Tauro ♉", "Géminis ♊", "Cáncer ♋", "Leo ♌", "Virgo ♍"] },
  { label: "Fase lunar de ensamblaje", options: ["Luna llena 🌕", "Cuarto menguante 🌗", "Luna nueva 🌑", "Eclipse parcial 🌒"] },
  { label: "Sabor", options: ["Fresa 🍓", "Vainilla 🍦", "Pollo asado 🍗", "Tierra mojada 🌧️", "Metal 🔩"] },
  { label: "Nivel de ruido al caer al piso", options: ["Silencioso 🤫", "CLONK 💥", "Destrucción total 🔥", "Agujero negro 🕳️"] },
  { label: "Color del cable interno", options: ["Rojo pasión ❤️", "Azul tristeza 💙", "Verde esperanza 💚", "Transparente 👻"] },
  { label: "Compatibilidad emocional", options: ["Alta 😄", "Media 😐", "Baja 😢", "Tóxica 💀"] },
];

const MATH_PROBLEMS = [
  { q: "∫(3x² + 2x)dx = ?", a: "x³+x²+C" },
  { q: "lim(x→0) sin(x)/x = ?", a: "1" },
  { q: "d/dx(e^(2x)) = ?", a: "2e^(2x)" },
  { q: "√(144) × π ≈ ?", a: "37.7" },
  { q: "∑(n=1 to ∞) 1/2^n = ?", a: "1" },
];

const POPUP_QUESTIONS = [
  "¿Te gustan los gatos? 🐱",
  "¿Cuántos dientes tienes?",
  "¿Alguna vez has soñado con un refrigerador?",
  "¿Cuál es tu opinión sobre las cucharas?",
  "¿Puedes tocar tu codo con tu lengua?",
  "¿Crees en los fantasmas WiFi?",
  "ENCUESTA: ¿La pizza es una ensalada?",
  "¿Tu tostadora te habla por las noches?",
];

const FONTS = ["papyrus", "comic-neue", "dancing", "creepster"];
const BG_COLORS = ["rgba(255,0,0,0.3)","rgba(0,255,0,0.3)","rgba(0,0,255,0.3)","rgba(255,255,0,0.4)","rgba(255,0,255,0.3)","rgba(0,255,255,0.3)"];
const BORDER_COLORS = ["magenta","lime","red","cyan","yellow","blue"];
const SIZES = ["12px","14px","16px","18px","22px"];
const EMOJI_SIZES = ["40px","60px","80px","30px","50px"];
const ASPECTS = [{w:"100%",h:"60px"},{w:"80px",h:"160px"},{w:"100%",h:"100%"},{w:"32px",h:"32px"}];

// ====== RENDER FILTERS ======
const filtersEl = document.getElementById("filters");
FILTERS.forEach(f => {
  const div = document.createElement("div");
  div.className = "filter-group";
  div.innerHTML = `<p class="label">${f.label}:</p>` +
    f.options.map(o => `<label><input type="checkbox"> ${o}</label>`).join("");
  filtersEl.appendChild(div);
});

// ====== RENDER PRODUCTS ======
const grid = document.getElementById("product-grid");
PRODUCTS.forEach((p, i) => {
  const price = (Math.random() * 9999 + 1).toFixed(2);
  const rotation = ((i % 5) - 2) * 4;
  const card = document.createElement("div");
  card.className = "product-card";
  card.style.background = BG_COLORS[i % 6];
  card.style.borderColor = BORDER_COLORS[i % 6];
  card.style.transform = `rotate(${rotation}deg)`;
  card.style.fontFamily = FONTS[i % FONTS.length] === "papyrus" ? "Papyrus, fantasy"
    : FONTS[i % FONTS.length] === "creepster" ? "'Creepster', cursive"
    : FONTS[i % FONTS.length] === "dancing" ? "'Dancing Script', cursive"
    : "'Comic Neue', cursive";

  const aspect = ASPECTS[i % ASPECTS.length];
  card.innerHTML = `
    <div class="product-img-wrap" style="width:${aspect.w};height:${aspect.h}">
      <span style="font-size:${EMOJI_SIZES[i % 5]}">${p.img}</span>
    </div>
    <div class="marquee"><div class="marquee-track" style="animation-duration:${20 / (3 + i)}s">
      <p class="product-name rainbow-text" style="font-size:${SIZES[i % SIZES.length]}">${p.name}</p>
    </div></div>
    <p class="product-cat">Cat: <span class="creepster" style="font-size:${10 + (i % 3) * 8}px">${p.category}</span></p>
    <div class="price-area"></div>
    <div class="action-row">
      <button class="btn-buy">🛒 Comprar</button>
      <button class="btn-empty">🗑️ Vaciar Carrito</button>
    </div>
    <p class="rating">⭐ ${(Math.random()*5).toFixed(1)}/5 (${Math.floor(Math.random()*-10)} reseñas)</p>
  `;
  const priceArea = card.querySelector(".price-area");
  const btn = document.createElement("button");
  btn.className = "price-btn shake";
  btn.textContent = "🔐 RESOLVER ECUACIÓN PARA VER PRECIO 🔐";
  btn.onclick = () => showMathCaptcha(() => {
    priceArea.innerHTML = `<p class="price-display blink">$${price}</p>`;
  });
  priceArea.appendChild(btn);
  grid.appendChild(card);
});

// ====== MODALS ======
const modalRoot = document.getElementById("modal-root");

function showMathCaptcha(onSolve) {
  const problem = MATH_PROBLEMS[Math.floor(Math.random() * MATH_PROBLEMS.length)];
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal">
      <h3>🔒 CAPTCHA MATEMÁTICO PARA VER PRECIO 🔒</h3>
      <p class="question">${problem.q}</p>
      <input type="text" placeholder="Tu respuesta aquí..." />
      <p class="wrong shake" style="display:none">❌ INCORRECTO. VUELVE A LA ESCUELA ❌</p>
      <div class="modal-actions">
        <button class="btn-verify">VERIFICAR 🧮</button>
        <button class="btn-give-up">RENDIRME 😭</button>
      </div>
    </div>`;
  modalRoot.appendChild(overlay);
  const input = overlay.querySelector("input");
  const wrong = overlay.querySelector(".wrong");
  overlay.querySelector(".btn-verify").onclick = () => {
    if (input.value.replace(/\s/g,"").toLowerCase() === problem.a.replace(/\s/g,"").toLowerCase()) {
      overlay.remove();
      onSolve();
    } else {
      wrong.style.display = "block";
      setTimeout(() => wrong.style.display = "none", 2000);
    }
  };
  overlay.querySelector(".btn-give-up").onclick = () => overlay.remove();
}

function showAnnoyingPopup() {
  const q = POPUP_QUESTIONS[Math.floor(Math.random() * POPUP_QUESTIONS.length)];
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay popup-overlay";
  overlay.innerHTML = `
    <div class="modal popup-modal shake">
      <h3 style="color:darkblue">📋 ENCUESTA OBLIGATORIA 📋</h3>
      <p class="question" style="color:purple">${q}</p>
      <div class="modal-actions">
        <button class="btn-yes">Sí</button>
        <button class="btn-yes">También sí</button>
        <button class="btn-close-trick">✕ Cerrar</button>
      </div>
      <p class="popup-trick-note">(El botón "Cerrar" te lleva al inicio 😈)</p>
    </div>`;
  modalRoot.appendChild(overlay);
  overlay.querySelectorAll(".btn-yes").forEach(b => b.onclick = () => overlay.remove());
  overlay.querySelector(".btn-close-trick").onclick = () => {
    overlay.remove();
    window.scrollTo(0, 0);
  };
}

// Pop-up cada 10 segundos
setInterval(showAnnoyingPopup, 10000);

// ====== INVERTED + SLOW SCROLL ======
window.addEventListener("wheel", (e) => {
  e.preventDefault();
  window.scrollBy(0, -e.deltaY * 0.3);
}, { passive: false });

// ====== VISITOR COUNTER ======
document.getElementById("visitor-count").textContent = Math.floor(Math.random() * 999999);

// ====== TOGGLE FLOATING NAV ======
const floatingNav = document.getElementById("floating-nav");
const toggleBtn = document.getElementById("toggle-floating");
toggleBtn.onclick = () => {
  const visible = floatingNav.style.display !== "none";
  floatingNav.style.display = visible ? "none" : "block";
  toggleBtn.textContent = visible ? "🤡" : "cerrar menú flotante (buena suerte encontrando esto)";
};
