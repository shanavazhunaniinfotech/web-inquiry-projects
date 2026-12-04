/* Kiddies Eye Care – service tab illustrations (round 4)
   Every drawing is ONE continuous line: a single path, one flat colour,
   no fills, no shading – minimal, like the client's stethoscope example. */

const COLOURS = {
  rose:  { name: "Rose",     hex: "#DE7480" },
  sun:   { name: "Sunshine", hex: "#EBBE3A" },
  sky:   { name: "Sky",      hex: "#7EA8DE" },
  sage:  { name: "Sage",     hex: "#6FB096" },
  lilac: { name: "Lilac",    hex: "#A68BD3" }
};
const MIXED = ["rose", "sky", "sun", "sage", "lilac"];

/* An eye drawn in one go: start at the left corner, upper lid, lower lid
   to the middle, loop the iris, lower lid back to the left corner. */
function eye(cx, cy, hw, r, lift = 0.62) {
  const L = cx - hw, R = cx + hw, top = cy - hw * lift, bot = cy + hw * lift * 0.92;
  const ib = cy + r;
  return `C ${L + hw * 0.35} ${top}, ${R - hw * 0.35} ${top}, ${R} ${cy} ` +
    `C ${R - hw * 0.3} ${bot}, ${cx + hw * 0.25} ${ib + 4}, ${cx} ${ib} ` +
    `A ${r} ${r} 0 1 1 ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${ib} ` +
    `C ${cx - hw * 0.25} ${ib + 4}, ${L + hw * 0.3} ${bot}, ${L} ${cy}`;
}
// a round lens drawn as a full loop that ends where it can carry on to the right
const lens = (cx, cy, r) =>
  `A ${r} ${r} 0 1 1 ${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

const SERVICES = [
  {
    key: "childrens-eye-care",
    title: "Children's Eye Care",
    idea: "A happy little face: a curl of hair, round glasses and a big smile.",
    d: `M206 56 C 222 50, 228 72, 212 76 C 200 78, 196 68, 202 64
        C 140 64, 95 105, 95 165 C 95 226, 140 266, 200 266 C 260 266, 305 226, 305 165
        C 305 152, 302 146, 296 144 L 275 152
        A 30 30 0 1 1 215 152 A 30 30 0 1 1 275 152 A 30 30 0 1 1 215 152
        Q 200 140 185 152 A 30 30 0 1 1 125 152 A 30 30 0 1 1 185 152 A 30 30 0 0 1 155 182
        C 158 194, 162 202, 170 208 Q 200 236 230 208`
  },
  {
    key: "behavioural-optometry",
    title: "Behavioural Optometry",
    idea: "A thinking head with a bright eye. How vision shapes learning and behaviour.",
    d: `M238 284 L 240 246 C 252 228, 284 230, 296 216 L 300 202
        C 296 196, 304 192, 300 186 C 296 180, 304 178, 300 172 L 316 158
        C 306 150, 300 142, 300 134 C 290 126, 270 126, 260 134 C 270 142, 290 142, 300 134
        C 306 110, 298 82, 272 64 C 236 40, 168 44, 138 76 C 108 106, 106 162, 128 198
        C 142 216, 178 216, 198 196 C 222 172, 214 132, 186 124 C 160 118, 150 150, 168 162
        C 184 170, 198 154, 188 146`
  },
  {
    key: "myopia-control",
    title: "Myopia Control",
    idea: "An eye looking out to faraway hills. Healthy distance vision as kids grow.",
    d: `M30 222 C 56 186, 74 152, 94 152 C 112 152, 114 178, 128 178
        C 140 150, 150 120, 168 120 C 188 120, 196 156, 214 160 ${eye(290, 160, 76, 30)}`
  },
  {
    key: "vision-therapy",
    title: "Vision Therapy",
    idea: "The lazy-eight tracking loop, a favourite vision therapy exercise.",
    d: `M70 150 C 70 100, 160 104, 200 150 C 240 196, 330 200, 330 150
        C 330 100, 240 104, 200 150 C 160 196, 66 204, 68 158
        L 52 178 L 68 158 L 88 174`
  },
  {
    key: "visual-processing",
    title: "Visual Processing",
    idea: "A puzzle piece fitting into an eye. Making sense of what we see.",
    d: `M150 105 L 122 105 C 128 96, 120 84, 110 84 C 100 84, 92 96, 98 105 L 66 105
        L 66 138 C 74 132, 86 140, 86 150 C 86 160, 74 168, 66 162 L 66 195
        L 98 195 C 92 204, 100 216, 110 216 C 120 216, 128 204, 122 195 L 154 195
        L 154 162 C 162 168, 174 160, 174 150 C 174 140, 162 132, 154 138 L 154 112
        C 170 98, 196 116, 212 150 ${eye(290, 150, 76, 28)}`
  },
  {
    key: "neuro-optometric-care",
    title: "Neuro-optometric Care",
    idea: "An eye held inside the brain. Vision care that looks after the whole brain.",
    d: `M232 268 C 228 246, 230 230, 238 216 C 272 222, 312 210, 320 186
        C 344 180, 348 146, 330 132 C 340 106, 316 82, 290 90 C 278 66, 238 62, 222 78
        C 200 60, 158 66, 154 92 C 124 92, 104 118, 118 140 C 96 158, 108 194, 138 194
        C 150 214, 190 216, 210 206 C 190 196, 170 172, 168 150 ${eye(226, 148, 58, 20)}`
  },
  {
    key: "sports-vision",
    title: "Sports Vision",
    idea: "A ball looping in fast. Sharper tracking and quicker reactions for sport.",
    d: `M36 226 C 84 232, 120 206, 112 184 C 104 164, 78 178, 94 194
        C 120 216, 168 196, 188 150 A 62 62 0 1 1 312 150 A 62 62 0 1 1 188 150
        A 62 62 0 0 1 219 96.3 C 252 128, 252 172, 219 203.7`
  },
  {
    key: "adult-eye-care",
    title: "Adult Eye Care",
    idea: "Reading glasses resting on an open book. Clear, comfortable sight for grown-ups.",
    d: `M92 152 C 106 146, 122 152, 132 164 ${lens(165, 164, 33)}
        Q 200 148 211 164 ${lens(244, 164, 33)}
        C 300 164, 316 180, 314 200 C 313 214, 312 222, 310 230
        C 270 214, 230 214, 200 228 C 170 214, 130 214, 90 230 L 90 270
        C 130 254, 170 254, 200 270 L 200 228 L 200 270 C 230 254, 270 254, 310 270 L 310 230`
  },
  {
    key: "contact-lenses-dry-eye",
    title: "Contact Lenses & Dry Eye",
    idea: "A soothing drop for a comfy eye. Easy wear for contacts and dry eyes.",
    d: `M118 128 C 106 128, 96 120, 96 107 C 96 94, 108 82, 118 62 C 128 82, 140 94, 140 107
        C 140 120, 130 128, 118 128 C 112 150, 106 166, 118 180 ${eye(220, 180, 102, 30, 0.58)}`
  }
];

/* ---------- SVG builder ---------- */
function buildSVG(s, hex, { width, height, animate } = {}) {
  const size = width ? ` width="${width}" height="${height}"` : "";
  const d = s.d.replace(/\s+/g, " ").trim();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 30 360 270"${size} role="img" aria-label="${s.title} illustration">` +
    `<path${animate ? ' class="draw"' : ""} d="${d}" fill="none" stroke="${hex}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/* ---------- page ---------- */
let mode = "mixed";
try { mode = localStorage.getItem("kec-colour-r4") || "mixed"; } catch (e) {}
if (mode !== "mixed" && !COLOURS[mode]) mode = "mixed";
const colourFor = (i) => COLOURS[mode === "mixed" ? MIXED[i % MIXED.length] : mode];

const grid = document.getElementById("concepts");
const strip = document.getElementById("strip");
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const io = "IntersectionObserver" in window && !reduceMotion
  ? new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { io.unobserve(en.target); drawIn(en.target); }
    }), { threshold: 0.35 })
  : null;

function prime(root) {
  // hide each line until its card scrolls into view
  root.querySelectorAll("path.draw").forEach((p) => {
    const len = p.getTotalLength();
    p.style.transition = "none";
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
  });
}

function drawIn(root) {
  if (reduceMotion) return;
  root.querySelectorAll("path.draw").forEach((p, i) => {
    const len = p.getTotalLength();
    p.style.transition = "none";
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
    p.getBoundingClientRect();
    p.style.transition = `stroke-dashoffset 2.2s ease-in-out ${i * 0.1}s`;
    p.style.strokeDashoffset = "0";
  });
}

function render() {
  grid.innerHTML = SERVICES.map((s, i) => `
    <article class="concept">
      <button type="button" class="art" data-replay="${i}" aria-label="Replay the ${s.title} line drawing">${buildSVG(s, colourFor(i).hex, { animate: true })}</button>
      <div class="meta">
        <h3><span class="opt">${String(i + 1).padStart(2, "0")}</span> ${s.title}</h3>
        <p>${s.idea}</p>
        <div class="dl">
          <button type="button" data-dl="svg" data-i="${i}">Download SVG</button>
          <button type="button" data-dl="png" data-i="${i}">Download PNG</button>
        </div>
      </div>
    </article>`).join("");

  strip.innerHTML = SERVICES.map((s, i) => `
    <figure class="tab-card">
      <div class="tab-art">${buildSVG(s, colourFor(i).hex)}</div>
      <figcaption><strong>${s.title}</strong></figcaption>
    </figure>`).join("");

  document.querySelectorAll("[data-col]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.col === mode)));
  if (io) {
    grid.querySelectorAll(".art").forEach((a) => { prime(a); io.observe(a); });
  }
}

document.getElementById("palettes").addEventListener("click", (e) => {
  const b = e.target.closest("[data-col]");
  if (!b) return;
  mode = b.dataset.col;
  try { localStorage.setItem("kec-colour-r4", mode); } catch (err) {}
  render();
});

function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

grid.addEventListener("click", (e) => {
  const replay = e.target.closest("[data-replay]");
  if (replay) return drawIn(replay);
  const b = e.target.closest("[data-dl]");
  if (!b) return;
  const i = +b.dataset.i, s = SERVICES[i], col = colourFor(i);
  const name = `kiddies-${s.key}-${col.name.toLowerCase()}`;
  const svg = buildSVG(s, col.hex, { width: 1440, height: 1080 });
  if (b.dataset.dl === "svg") return save(new Blob([svg], { type: "image/svg+xml" }), name + ".svg");
  const img = new Image();
  img.onload = () => {
    const cv = document.createElement("canvas");
    cv.width = 1440; cv.height = 1080;
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    cv.toBlob((blob) => save(blob, name + ".png"), "image/png");
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
});

render();
