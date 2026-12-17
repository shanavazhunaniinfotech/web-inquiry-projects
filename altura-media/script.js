const MP_VERSION = "0.10.14";
const MP_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VERSION}`;
const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => "$" + n.toFixed(2);

/* ---------------- products ---------------- */
const SHADES = {
  lips: [
    { id: "l-bare-rose", name: "Bare Rose", color: "#b5656b", price: 24, type: "Satin Lipstick" },
    { id: "l-velvet-fig", name: "Velvet Fig", color: "#6e2436", price: 24, type: "Matte Lipstick" },
    { id: "l-coral-kiss", name: "Coral Kiss", color: "#e0614f", price: 24, type: "Satin Lipstick" },
    { id: "l-mocha", name: "Mocha", color: "#8a4b3c", price: 24, type: "Matte Lipstick" },
    { id: "l-classic-red", name: "Classic Red", color: "#b3121f", price: 24, type: "Matte Lipstick" },
    { id: "l-berry-bliss", name: "Berry Bliss", color: "#8e2453", price: 24, type: "Satin Lipstick" },
  ],
  blush: [
    { id: "b-peach", name: "Peach Glow", color: "#f29a7e", price: 28, type: "Cream Blush" },
    { id: "b-rose", name: "Soft Rose", color: "#e27688", price: 28, type: "Cream Blush" },
    { id: "b-bronze", name: "Sun Bronze", color: "#c07452", price: 28, type: "Cream Blush" },
    { id: "b-berry", name: "Berry Flush", color: "#b0466a", price: 28, type: "Cream Blush" },
  ],
};
const UPSELLS = [
  { id: "u-liner", name: "Precision Lip Liner", color: "#a4535a", price: 16, kind: "lips" },
  { id: "u-gloss", name: "Glass Gloss Topper", color: "#f1c7c0", price: 18, kind: "blush" },
  { id: "u-spray", name: "Dewy Setting Spray", color: "#d9c3b0", price: 26, kind: "blush" },
  { id: "u-brush", name: "Kabuki Blush Brush", color: "#c49a6c", price: 22, kind: "blush" },
];
const FREE_SHIP = 60;

/* ---------------- try-on state ---------------- */
const state = {
  tab: "lips",
  lips: SHADES.lips[0],
  blush: null,
  intensity: 0.65,
  mode: null,          // "camera" | "image"
  landmarks: null,
  compare: false,
  split: 0.5,
};

const canvas = $("[data-canvas]");
const ctx = canvas.getContext("2d");
const video = $("[data-video]");
const stage = $("[data-stage]");
let landmarker = null;
let stream = null;
let image = null;
let rafId = 0;
let lastVideoTime = -1;
let lostFrames = 0;

/* ---------------- swatches ---------------- */
function renderSwatches() {
  for (const group of ["lips", "blush"]) {
    const box = $(`[data-group="${group}"]`);
    const list = group === "blush" ? [{ id: "none", name: "None", color: "transparent" }, ...SHADES.blush] : SHADES.lips;
    box.innerHTML = list.map(s => `
      <button class="swatch" type="button" data-shade="${s.id}" data-kind="${group}">
        <span class="swatch__dot" style="--c:${s.color};${s.id === "none" ? "border:1.5px dashed #bba;box-shadow:none" : ""}"></span>
        <span class="swatch__name">${s.name}</span>
      </button>`).join("");
  }
  syncSwatches();
}

function syncSwatches() {
  $$(".swatch").forEach(b => {
    const cur = state[b.dataset.kind];
    b.classList.toggle("is-active", cur ? cur.id === b.dataset.shade : b.dataset.shade === "none");
  });
  const pick = state.tab === "blush" && state.blush ? state.blush : state.lips;
  $("[data-pick-dot]").style.background = pick.color;
  $("[data-pick-name]").textContent = pick.name;
  $("[data-pick-sub]").textContent = `${pick.type} · $${pick.price}`;
}

document.addEventListener("click", e => {
  const sw = e.target.closest(".swatch");
  if (sw) {
    const kind = sw.dataset.kind;
    state[kind] = sw.dataset.shade === "none" ? null : SHADES[kind].find(s => s.id === sw.dataset.shade);
    syncSwatches();
    redraw();
  }
  const tab = e.target.closest("[data-tab]");
  if (tab) {
    state.tab = tab.dataset.tab;
    $$("[data-tab]").forEach(t => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on);
    });
    $$("[data-group]").forEach(g => (g.hidden = g.dataset.group !== state.tab));
    if (state.tab === "blush" && !state.blush) state.blush = SHADES.blush[0];
    syncSwatches();
    redraw();
  }
});

$("[data-intensity]").addEventListener("input", e => {
  state.intensity = e.target.value / 100;
  redraw();
});

/* ---------------- face model ---------------- */
async function getLandmarker() {
  if (landmarker) return landmarker;
  const { FaceLandmarker, FilesetResolver } = await import(`${MP_URL}/vision_bundle.mjs`);
  const fileset = await FilesetResolver.forVisionTasks(`${MP_URL}/wasm`);
  const opts = { baseOptions: { modelAssetPath: MODEL_URL, delegate: "GPU" }, runningMode: "VIDEO", numFaces: 1 };
  try {
    landmarker = await FaceLandmarker.createFromOptions(fileset, opts);
  } catch {
    opts.baseOptions.delegate = "CPU";
    landmarker = await FaceLandmarker.createFromOptions(fileset, opts);
  }
  return landmarker;
}

function loading(on, text) {
  $("[data-loading]").hidden = !on;
  if (text) $("[data-loading-text]").textContent = text;
}

function showLive() {
  $("[data-empty]").hidden = true;
  $("[data-bar]").hidden = false;
}

async function startCamera() {
  stop();
  loading(true, "Asking for your camera…");
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 960 }, height: { ideal: 1200 } },
      audio: false,
    });
  } catch {
    loading(false);
    toast("Camera blocked. You can upload a selfie instead.");
    return;
  }
  video.srcObject = stream;
  await video.play();
  loading(true, "Getting the mirror ready…");
  try {
    const lm = await getLandmarker();
    await lm.setOptions({ runningMode: "VIDEO" });
  } catch {
    loading(false);
    toast("Couldn't load the try-on. Check your connection and try again.");
    stop();
    return;
  }
  loading(false);
  state.mode = "camera";
  canvas.classList.add("is-mirrored");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  showLive();
  loop();
}

function loop() {
  if (state.mode !== "camera") return;
  if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {
    lastVideoTime = video.currentTime;
    const res = landmarker.detectForVideo(video, performance.now());
    const face = res.faceLandmarks && res.faceLandmarks[0];
    if (face) { state.landmarks = face; lostFrames = 0; }
    else if (++lostFrames > 8) state.landmarks = null;
    $("[data-hint]").hidden = !!state.landmarks;
    draw(video);
  }
  rafId = requestAnimationFrame(loop);
}

async function useImage(file) {
  stop();
  loading(true, "Finding your face…");
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  try { await img.decode(); } catch { loading(false); toast("That image couldn't be opened."); return; }
  // keep processing light on phones
  const max = 1200;
  const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const off = document.createElement("canvas");
  off.width = Math.round(img.naturalWidth * scale);
  off.height = Math.round(img.naturalHeight * scale);
  off.getContext("2d").drawImage(img, 0, 0, off.width, off.height);
  URL.revokeObjectURL(url);
  try {
    const lm = await getLandmarker();
    await lm.setOptions({ runningMode: "IMAGE" });
    const res = lm.detect(off);
    state.landmarks = res.faceLandmarks && res.faceLandmarks[0] || null;
  } catch {
    loading(false);
    toast("Couldn't load the try-on. Check your connection and try again.");
    return;
  }
  loading(false);
  image = off;
  state.mode = "image";
  canvas.classList.remove("is-mirrored");
  canvas.width = off.width;
  canvas.height = off.height;
  showLive();
  $("[data-hint]").hidden = true;
  if (!state.landmarks) toast("I couldn't spot a face. Try a clear, front-facing photo.");
  draw(image);
}

function stop() {
  cancelAnimationFrame(rafId);
  if (stream) stream.getTracks().forEach(t => t.stop());
  stream = null;
  image = null;
  state.mode = null;
  state.landmarks = null;
  lastVideoTime = -1;
  $("[data-empty]").hidden = false;
  $("[data-bar]").hidden = true;
  $("[data-hint]").hidden = true;
  setCompare(false);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function redraw() {
  if (state.mode === "image" && image) draw(image);
}

/* ---------------- drawing ---------------- */
const LIP_OUTER = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
const LIP_INNER = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];
const CHEEKS = [[50, 123], [280, 352]]; // apple of cheek, toward cheekbone

function pt(lm, i, w, h) { return [lm[i].x * w, lm[i].y * h]; }

function tracePath(lm, idx, w, h) {
  idx.forEach((i, n) => {
    const [x, y] = pt(lm, i, w, h);
    n ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.closePath();
}

function draw(source) {
  const w = canvas.width, h = canvas.height;
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.filter = "none";
  ctx.drawImage(source, 0, 0, w, h);
  const lm = state.landmarks;
  if (!lm) return;

  ctx.save();
  if (state.compare) {
    // "after" region is visually right of the divider; the camera canvas is mirrored
    const s = state.split;
    ctx.beginPath();
    if (state.mode === "camera") ctx.rect(0, 0, (1 - s) * w, h);
    else ctx.rect(s * w, 0, (1 - s) * w, h);
    ctx.clip();
  }

  const [lx] = pt(lm, 234, w, h);
  const [rx] = pt(lm, 454, w, h);
  const faceW = Math.abs(rx - lx);
  const k = state.intensity;

  if (state.blush) {
    const r = faceW * 0.15;
    ctx.globalCompositeOperation = "multiply";
    for (const [a, b] of CHEEKS) {
      const [ax, ay] = pt(lm, a, w, h);
      const [bx, by] = pt(lm, b, w, h);
      const cx = ax * 0.6 + bx * 0.4, cy = ay * 0.6 + by * 0.4;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, hexA(state.blush.color, 0.55 * k));
      g.addColorStop(0.55, hexA(state.blush.color, 0.25 * k));
      g.addColorStop(1, hexA(state.blush.color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (state.lips) {
    const blur = Math.max(1, faceW / 160);
    ctx.filter = `blur(${blur}px)`;
    ctx.beginPath();
    tracePath(lm, LIP_OUTER, w, h);
    tracePath(lm, LIP_INNER, w, h);
    ctx.fillStyle = state.lips.color;
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = 0.75 * k;
    ctx.fill("evenodd");
    ctx.globalCompositeOperation = "soft-light";
    ctx.globalAlpha = 0.6 * k;
    ctx.fill("evenodd");
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 0.25 * k;
    ctx.fill("evenodd");
  }
  ctx.restore();
  ctx.filter = "none";
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

/* ---------------- compare slider ---------------- */
const compareEl = $("[data-compare]");
function setCompare(on) {
  state.compare = on;
  compareEl.hidden = !on;
  $("[data-compare-toggle]").classList.toggle("is-on", on);
  redraw();
}
$("[data-compare-toggle]").addEventListener("click", () => setCompare(!state.compare));

let dragging = false;
function moveSplit(e) {
  const r = stage.getBoundingClientRect();
  // canvas uses object-fit: cover, map the pointer into canvas space
  const scale = Math.max(r.width / canvas.width, r.height / canvas.height);
  const shownW = canvas.width * scale;
  const offX = (r.width - shownW) / 2;
  const xIn = Math.min(Math.max(e.clientX - r.left, 0), r.width);
  state.split = Math.min(Math.max((xIn - offX) / shownW, 0), 1);
  compareEl.style.setProperty("--x", (xIn / r.width) * 100 + "%");
  redraw();
}
compareEl.addEventListener("pointerdown", e => { dragging = true; compareEl.setPointerCapture(e.pointerId); moveSplit(e); });
compareEl.addEventListener("pointermove", e => dragging && moveSplit(e));
compareEl.addEventListener("pointerup", () => (dragging = false));

/* ---------------- buttons ---------------- */
$("[data-start]").addEventListener("click", startCamera);
$("[data-stop]").addEventListener("click", stop);
$("[data-upload]").addEventListener("change", e => {
  const f = e.target.files[0];
  if (f) useImage(f);
  e.target.value = "";
});

/* ---------------- side cart ---------------- */
const cart = []; // {id, name, sub, color, price, qty, kind}
const cartEl = $("[data-cart]");
const overlay = $("[data-cart-overlay]");

function openCart() {
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("is-open"));
  cartEl.classList.add("is-open");
  cartEl.setAttribute("aria-hidden", "false");
  cartEl.focus();
  document.body.style.overflow = "hidden";
}
function closeCart() {
  overlay.classList.remove("is-open");
  cartEl.classList.remove("is-open");
  cartEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  setTimeout(() => (overlay.hidden = true), 350);
}

function addToCart(p, open = true) {
  const line = cart.find(l => l.id === p.id);
  if (line) line.qty++;
  else cart.push({ ...p, qty: 1 });
  renderCart();
  const c = $("[data-cart-count]");
  c.classList.add("bump");
  setTimeout(() => c.classList.remove("bump"), 300);
  if (open) openCart();
}

function thumb(p) {
  return `<span class="thumb ${p.kind === "lips" ? "thumb--lips" : ""}"><i style="--c:${p.color}"></i></span>`;
}

function renderCart() {
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const sub = cart.reduce((n, l) => n + l.qty * l.price, 0);
  $("[data-cart-count]").textContent = count;
  $("[data-cart-count-label]").textContent = `(${count})`;
  $("[data-subtotal]").textContent = money(sub);
  $("[data-cart-empty]").hidden = cart.length > 0;

  const left = FREE_SHIP - sub;
  $("[data-ship-text]").innerHTML = left > 0
    ? `You're <strong>${money(left)}</strong> away from free shipping`
    : `🎉 You've unlocked <strong>free shipping</strong>`;
  $("[data-ship-bar]").style.width = Math.min(100, (sub / FREE_SHIP) * 100) + "%";

  $("[data-cart-items]").innerHTML = cart.map(l => `
    <li class="item" data-line="${l.id}">
      ${thumb(l)}
      <div>
        <p class="item__name">${l.name}</p>
        <p class="item__sub">${l.sub}</p>
        <div class="qty">
          <button type="button" data-dec aria-label="Decrease">−</button>
          <span>${l.qty}</span>
          <button type="button" data-inc aria-label="Increase">+</button>
        </div>
      </div>
      <div>
        <p class="item__price">${money(l.price * l.qty)}</p>
        <button class="item__remove" type="button" data-remove>Remove</button>
      </div>
    </li>`).join("");

  // upsells: hide anything already in the bag, lead with ones matching what's in it
  const kinds = new Set(cart.map(l => l.kind));
  let ups = UPSELLS.filter(u => !cart.some(l => l.id === u.id))
    .sort((a, b) => kinds.has(b.kind) - kinds.has(a.kind))
    .slice(0, 4);
  if (ups.length === 3) ups.pop(); // keep the 2-column grid even
  $("[data-upsells]").innerHTML = ups.map(u => `
    <div class="up">
      ${thumb(u)}
      <p class="up__name">${u.name}</p>
      <div class="up__row"><span>$${u.price}</span><button class="up__add" type="button" data-up="${u.id}">+ Add</button></div>
    </div>`).join("");
  $(".upsell").hidden = ups.length === 0;
}

$("[data-add-current]").addEventListener("click", () => {
  const p = state.tab === "blush" && state.blush ? state.blush : state.lips;
  addToCart({ id: p.id, name: p.name, sub: p.type, color: p.color, price: p.price, kind: state.tab === "blush" && state.blush ? "blush" : "lips" });
});

cartEl.addEventListener("click", e => {
  const up = e.target.closest("[data-up]");
  if (up) {
    const u = UPSELLS.find(x => x.id === up.dataset.up);
    addToCart({ ...u, sub: "Pairs with your shade" }, false);
    toast(`${u.name} added`);
    return;
  }
  const li = e.target.closest("[data-line]");
  if (!li) return;
  const line = cart.find(l => l.id === li.dataset.line);
  if (e.target.closest("[data-inc]")) line.qty++;
  if (e.target.closest("[data-dec]")) line.qty--;
  if (e.target.closest("[data-remove]")) line.qty = 0;
  if (line.qty <= 0) cart.splice(cart.indexOf(line), 1);
  renderCart();
});

$$("[data-cart-open]").forEach(b => b.addEventListener("click", openCart));
$$("[data-cart-close]").forEach(b => b.addEventListener("click", closeCart));
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e => e.key === "Escape" && cartEl.classList.contains("is-open") && closeCart());
$("[data-checkout]").addEventListener("click", () => toast("In your store, this goes straight to Shopify checkout."));

/* ---------------- toast ---------------- */
let toastT;
function toast(msg) {
  const t = $("[data-toast]");
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("is-on"), 2800);
}

renderSwatches();
renderCart();
