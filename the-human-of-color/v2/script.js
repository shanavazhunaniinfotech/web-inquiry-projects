/* =========================================================
   The Human of Color — v2 "Night Garden" (script)
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "");
  const money2 = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const params = new URLSearchParams(location.search);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isDesk = () => innerWidth > 960;
  if (reduced) document.documentElement.classList.add("reduced");

  /* =============== PRODUCTS (placeholder range) =============== */
  const P = {
    "curl-cream": { name: "Hibiscus Curl Defining Cream", hero: "Hibiscus", sub: "Curl Defining Cream", short: "Soft definition for 3A–4C, zero crunch", price: 24, size: "8 fl oz", pack: "jar", c: "#E64A2E", bg: "#F7C9A8", ink: "#F5EDE2", cap: "black", tags: ["define", "moisture"], badge: "Best seller", rating: 4.9, rev: 412, ing: "Hibiscus extract, shea butter, baobab oil, aloe, flaxseed gel.", step: "Define" },
    "leave-in":   { name: "Shea & Baobab Leave-In", hero: "Shea", sub: "Leave-In Conditioner", short: "All-day slip, softness & detangling", price: 22, size: "8 fl oz", pack: "pump", c: "#F2A51E", bg: "#F6E1B5", ink: "#160A0E", cap: "black", tags: ["moisture", "define"], badge: "Most loved", rating: 4.9, rev: 351, ing: "Shea butter, baobab oil, marshmallow root, glycerin.", step: "Hydrate" },
    "oil":        { name: "Rosemary & Mint Growth Oil", hero: "Rosemary", sub: "Growth Oil", short: "Scalp-first growth for edges & ends", price: 19, size: "2 fl oz", pack: "dropper", c: "#1F5B3F", bg: "#CFE0CF", ink: "#F5EDE2", cap: "gold", tags: ["growth"], badge: "Trending", rating: 4.9, rev: 538, ing: "Rosemary, peppermint, Jamaican black castor oil, jojoba.", step: "Nourish" },
    "shampoo":    { name: "Moisture Rich Shampoo", hero: "Moisture", sub: "Hydrating Shampoo", short: "Cleans without stripping", price: 18, size: "12 fl oz", pack: "bottle", c: "#6B1A2B", bg: "#EBC9C6", ink: "#F5EDE2", cap: "gold", tags: ["moisture"], badge: "", rating: 4.8, rev: 286, ing: "Aloe vera, African black soap, coconut-derived cleansers.", step: "Cleanse" },
    "butter":     { name: "Whipped Mango Hair Butter", hero: "Mango", sub: "Whipped Hair Butter", short: "Seals moisture into 4C for days", price: 20, size: "6 oz", pack: "jar", c: "#F08A3C", bg: "#F9D9B8", ink: "#160A0E", cap: "black", tags: ["moisture"], badge: "", rating: 4.8, rev: 176, ing: "Mango butter, shea butter, avocado oil, aloe.", step: "Seal" },
    "mask":       { name: "Avocado Deep Repair Mask", hero: "Avocado", sub: "Deep Repair Mask", short: "Weekly strength for breakage", price: 28, size: "8 oz", pack: "tub", c: "#5E6B2A", bg: "#DCE2BE", ink: "#F5EDE2", cap: "cream", tags: ["moisture"], badge: "New", rating: 4.8, rev: 97, ing: "Avocado oil, quinoa protein, mango butter, honey.", step: "Repair" },
    "edge":       { name: "Silk Hold Edge Control", hero: "Silk", sub: "Edge Control", short: "Sleek, flake-free edges", price: 14, size: "2.5 oz", pack: "mini", c: "#35122B", bg: "#DCC4D6", ink: "#F5EDE2", cap: "gold", tags: ["growth", "define"], badge: "", rating: 4.8, rev: 220, ing: "Castor oil, beeswax, flaxseed, vitamin E.", step: "Style" },
    "serum":      { name: "Soothing Scalp Serum", hero: "Calm", sub: "Scalp Serum", short: "Calms itch & flakes under styles", price: 26, size: "2 fl oz", pack: "dropper", c: "#C2336A", bg: "#F2C6D6", ink: "#F5EDE2", cap: "gold", tags: ["growth"], badge: "", rating: 4.7, rev: 144, ing: "Tea tree, niacinamide, aloe, chamomile.", step: "Soothe" },
    "mist":       { name: "Locs Refresh Mist", hero: "Refresh", sub: "Locs & Braids Mist", short: "Light moisture, zero build-up", price: 16, size: "8 fl oz", pack: "spray", c: "#1C6F75", bg: "#C5E1E0", ink: "#F5EDE2", cap: "cream", tags: ["growth", "moisture"], badge: "", rating: 4.7, rev: 88, ing: "Rose water, aloe, peppermint, vegetable glycerin.", step: "Refresh" },
    "bonnet":     { name: "Satin-Lined Bonnet", hero: "Bonnet", sub: "Satin", short: "Protects your wash-day results", price: 16, size: "One size", pack: "bonnet", c: "#6B1A2B", bg: "#EBD3C3", ink: "#F5EDE2", cap: "gold", tags: ["acc"], badge: "", rating: 4.9, rev: 203, ing: "Double-layer satin, soft adjustable band.", step: "Protect" },
    "brush":      { name: "Flex Detangling Brush", hero: "Brush", sub: "Detangle", short: "Glides through 4C knots", price: 12, size: "", pack: "brush", c: "#F2A51E", bg: "#F3E3CC", ink: "#160A0E", cap: "black", tags: ["acc"], badge: "", rating: 4.8, rev: 167, ing: "Flexible vented bristles, non-slip handle.", step: "Detangle" },
    "pillow":     { name: "Satin Pillowcase", hero: "Pillow", sub: "Satin", short: "Less frizz, less breakage", price: 22, size: "Standard", pack: "pillow", c: "#E9B9A8", bg: "#F4E4DA", ink: "#6B1A2B", cap: "gold", tags: ["acc"], badge: "", rating: 4.8, rev: 95, ing: "Silky satin weave, hidden zip.", step: "Protect" },
    "kit-washday":{ name: "Wash Day Kit", hero: "Wash Day", sub: "Ritual Kit", short: "Shampoo + Leave-In + Curl Cream", price: 54, compare: 64, size: "3 full sizes", pack: "kit", items: ["shampoo", "leave-in", "curl-cream"], c: "#6B1A2B", bg: "#F6D9A6", ink: "#F5EDE2", kit: true, tags: [], rating: 4.9, rev: 189, ing: "Moisture Rich Shampoo, Shea Leave-In, Hibiscus Curl Cream." },
    "kit-growth": { name: "Growth & Edges Kit", hero: "Growth", sub: "Ritual Kit", short: "Growth Oil + Scalp Serum + Edge Control", price: 49, compare: 59, size: "3 full sizes", pack: "kit", items: ["oil", "serum", "edge"], c: "#1F5B3F", bg: "#CFE0CF", ink: "#F5EDE2", kit: true, tags: [], rating: 4.8, rev: 121, ing: "Rosemary Growth Oil, Calm Scalp Serum, Silk Edge Control." }
  };
  const SHOP = ["curl-cream", "leave-in", "oil", "shampoo", "butter", "mask", "edge", "serum", "mist", "bonnet", "brush", "pillow"];

  /* =============== PREMIUM PACKAGING (SVG) =============== */
  const capFill = (p) => (p.cap === "gold" ? "url(#gGold)" : p.cap === "cream" ? "#F5EDE2" : "url(#gBlack)");
  const flower = (cx, cy, r, col) => [0, 72, 144, 216, 288].map((a) => { const rad = (a - 90) * Math.PI / 180; return `<ellipse cx="${cx + Math.cos(rad) * r}" cy="${cy + Math.sin(rad) * r}" rx="${r * .62}" ry="${r * .9}" transform="rotate(${a} ${cx + Math.cos(rad) * r} ${cy + Math.sin(rad) * r})" fill="${col}" opacity=".9"/>`; }).join("") + `<circle cx="${cx}" cy="${cy}" r="${r * .45}" fill="${col}"/>`;
  function print(cx, y, p, k = 1) {
    const ink = p.ink;
    return `<g font-family="Inter Tight,sans-serif" fill="${ink}" text-anchor="middle">
      ${flower(cx, y, 3.2 * k, ink)}
      <text x="${cx}" y="${y + 15 * k}" font-size="${4.6 * k}" font-weight="700" letter-spacing="${1.7 * k}">THE HUMAN OF COLOR</text>
      <text x="${cx}" y="${y + 40 * k}" font-family="Bodoni Moda,serif" font-style="italic" font-size="${(p.hero.length > 8 ? 17 : 21) * k}" letter-spacing="-.3">${p.hero}</text>
      <text x="${cx}" y="${y + 52 * k}" font-size="${5.4 * k}" font-weight="600" letter-spacing="${1.1 * k}">${p.sub.toUpperCase()}</text>
      ${p.size ? `<text x="${cx}" y="${y + 64 * k}" font-size="${4.4 * k}" font-weight="500" opacity=".7" letter-spacing=".6">${p.size.toUpperCase()}</text>` : ""}
    </g>`;
  }
  const shadow = (cx, y, rx) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="8" fill="#160A0E" opacity=".32" filter="url(#fBlur)"/>`;
  const shade = (shape) => `${shape.replace("FILL", "url(#gShine)")}${shape.replace("FILL", "url(#gTop)")}`;

  function packSVG(id) {
    const p = P[id]; if (!p) return "";
    let b = "";
    switch (p.pack) {
      case "bottle": {
        const s = `<rect x="56" y="66" width="88" height="176" rx="36" fill="FILL"/>`;
        b = `${shadow(100, 244, 46)}<rect x="74" y="26" width="52" height="46" rx="12" fill="${capFill(p)}"/><rect x="74" y="26" width="52" height="46" rx="12" fill="url(#gTop)"/>
          ${s.replace("FILL", p.c)}${shade(s)}${print(100, 122, p)}`; break;
      }
      case "pump": {
        const s = `<rect x="58" y="92" width="84" height="150" rx="28" fill="FILL"/>`;
        b = `${shadow(100, 244, 44)}<path d="M93 30h44a4 4 0 0 1 0 8h-30v8H93z" fill="${capFill(p)}"/><rect x="94" y="42" width="12" height="34" rx="3" fill="${capFill(p)}"/><rect x="82" y="72" width="36" height="24" rx="6" fill="${capFill(p)}"/><rect x="82" y="72" width="36" height="24" rx="6" fill="url(#gTop)"/>
          ${s.replace("FILL", p.c)}${shade(s)}${print(100, 136, p, .95)}`; break;
      }
      case "spray": {
        const s = `<rect x="62" y="86" width="76" height="156" rx="26" fill="FILL"/>`;
        b = `${shadow(100, 244, 42)}<rect x="84" y="36" width="32" height="30" rx="8" fill="${capFill(p)}"/><rect x="72" y="42" width="14" height="8" rx="3" fill="${capFill(p)}"/><rect x="84" y="36" width="32" height="30" rx="8" fill="url(#gShine)"/><rect x="80" y="64" width="40" height="24" rx="5" fill="url(#gGold)"/>
          ${s.replace("FILL", p.c)}${shade(s)}${print(100, 128, p, .9)}`; break;
      }
      case "jar": {
        const s = `<rect x="34" y="150" width="132" height="92" rx="24" fill="FILL"/>`;
        b = `${shadow(100, 244, 66)}${s.replace("FILL", p.c)}${shade(s)}
          <rect x="30" y="112" width="140" height="42" rx="14" fill="${capFill(p)}"/><rect x="30" y="112" width="140" height="42" rx="14" fill="url(#gShine)"/><rect x="30" y="148" width="140" height="6" fill="#000" opacity=".18"/>
          ${print(100, 166, p, .82)}`; break;
      }
      case "tub": {
        const s = `<path d="M30 152h140l-9 82a10 10 0 0 1-10 9H49a10 10 0 0 1-10-9z" fill="FILL"/>`;
        b = `${shadow(100, 244, 68)}${s.replace("FILL", p.c)}${shade(s)}
          <rect x="24" y="122" width="152" height="34" rx="12" fill="${capFill(p)}"/><rect x="24" y="122" width="152" height="34" rx="12" fill="url(#gShine)"/>
          ${print(100, 166, p, .8)}`; break;
      }
      case "mini": {
        const s = `<rect x="44" y="176" width="112" height="66" rx="22" fill="FILL"/>`;
        b = `${shadow(100, 244, 56)}${s.replace("FILL", p.c)}${shade(s)}<rect x="40" y="148" width="120" height="32" rx="12" fill="${capFill(p)}"/><rect x="40" y="148" width="120" height="32" rx="12" fill="url(#gTop)"/>
          <g font-family="Inter Tight" fill="${p.ink}" text-anchor="middle">${flower(100, 190, 2.6, p.ink)}<text x="100" y="214" font-family="Bodoni Moda" font-style="italic" font-size="17">${p.hero}</text><text x="100" y="226" font-size="5" font-weight="600" letter-spacing="1">${p.sub.toUpperCase()}</text></g>`; break;
      }
      case "dropper": {
        const s = `<rect x="64" y="94" width="72" height="148" rx="22" fill="FILL"/>`;
        b = `${shadow(100, 244, 40)}<ellipse cx="100" cy="44" rx="15" ry="22" fill="url(#gBlack)"/><rect x="82" y="58" width="36" height="38" rx="6" fill="url(#gGold)"/>
          ${s.replace("FILL", p.c)}${shade(s)}<rect x="72" y="100" width="6" height="130" rx="3" fill="#fff" opacity=".22"/>${print(100, 136, p, .86)}`; break;
      }
      case "bonnet": {
        const s = `<path d="M20 176c0-74 38-120 80-120s80 46 80 120z" fill="FILL"/>`;
        b = `${shadow(100, 222, 80)}${s.replace("FILL", p.c)}${shade(s)}<path d="M64 98c22-20 50-20 72 0" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/>
          <rect x="12" y="170" width="176" height="30" rx="15" fill="url(#gGold)"/><g text-anchor="middle" fill="${p.ink}">${flower(100, 132, 4, p.ink)}<text x="100" y="156" font-family="Inter Tight" font-size="5" font-weight="700" letter-spacing="1.6">THE HUMAN OF COLOR</text></g>`; break;
      }
      case "brush": {
        b = `${shadow(100, 244, 40)}<rect x="88" y="136" width="24" height="104" rx="12" fill="${p.c}"/><rect x="88" y="136" width="24" height="104" rx="12" fill="url(#gShine)"/>
          <rect x="48" y="24" width="104" height="124" rx="48" fill="${p.c}"/><rect x="48" y="24" width="104" height="124" rx="48" fill="url(#gShine)"/><rect x="58" y="34" width="84" height="104" rx="40" fill="#160A0E" opacity=".85"/>
          ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<circle cx="${73 + c * 18}" cy="${48 + r * 16}" r="3.2" fill="${p.c}"/>`).join("")).join("")}`; break;
      }
      case "pillow": {
        const s = `<path d="M16 96q84-20 168 0v96q-84 20-168 0z" fill="FILL"/>`;
        b = `${shadow(100, 222, 86)}${s.replace("FILL", p.c)}${shade(s)}<path d="M36 124q64-12 128 0M36 164q64 12 128 0" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/>
          <g text-anchor="middle" fill="${p.ink}">${flower(100, 134, 3.4, p.ink)}<text x="100" y="154" font-family="Bodoni Moda" font-style="italic" font-size="16">Satin</text></g>`; break;
      }
      case "kit": {
        const one = (pid, x, y, sc) => `<g transform="translate(${x} ${y}) scale(${sc})">${packSVG(pid).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")}</g>`;
        const [a, c2, d] = p.items;
        const s = `<path d="M8 168h184l-8 76a8 8 0 0 1-8 7H24a8 8 0 0 1-8-7z" fill="FILL"/>`;
        b = `${shadow(100, 252, 90)}<path d="M18 150h164l10 18H8z" fill="${p.c}" opacity=".7"/>
          ${one(a, -6, 36, .56)}${one(d, 94, 40, .56)}${one(c2, 42, 14, .6)}
          ${s.replace("FILL", p.c)}${shade(s)}<g text-anchor="middle" fill="${p.ink}">${flower(100, 186, 3, p.ink)}<text x="100" y="216" font-family="Bodoni Moda" font-style="italic" font-size="20">${p.hero}</text><text x="100" y="230" font-family="Inter Tight" font-size="5.4" font-weight="700" letter-spacing="1.6">THE HUMAN OF COLOR · RITUAL</text></g>`; break;
      }
    }
    return `<svg viewBox="0 0 200 260" role="img" aria-label="${p.name}">${b}</svg>`;
  }
  function paint(root = document) {
    $$("[data-pack]", root).forEach((el) => {
      if (el.dataset.painted) return;
      el.innerHTML = packSVG(el.dataset.pack); el.dataset.painted = 1;
      if (el.classList.contains("bl") || el.classList.contains("qr__art") || el.classList.contains("ci__art") || el.classList.contains("up__art-in") || el.classList.contains("sres__art")) el.style.background = P[el.dataset.pack].bg;
    });
  }
  // fonts inside SVG text need to be loaded before first paint for crisp labels
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

  /* =============== LOADER =============== */
  const loader = $("#loader");
  const skipLoader = sessionStorage.getItem("hoc2-seen") || params.get("notes") === "1" || params.get("nopreload") === "1" || reduced;
  function finishLoader() { loader.classList.add("is-done"); document.body.classList.remove("is-loading"); setTimeout(() => loader.remove(), 1100); introHero(); }
  if (skipLoader) { loader.remove(); requestAnimationFrame(introHero); }
  else {
    document.body.classList.add("is-loading"); sessionStorage.setItem("hoc2-seen", 1);
    const cnt = $("#loaderCount"); const t0 = performance.now(); const dur = 1300;
    const tick = (t) => { const k = clamp((t - t0) / dur, 0, 1); cnt.textContent = Math.round((1 - Math.pow(1 - k, 3)) * 100); k < 1 ? requestAnimationFrame(tick) : setTimeout(finishLoader, 150); };
    requestAnimationFrame(tick);
    setTimeout(() => document.body.contains(loader) && !loader.classList.contains("is-done") && finishLoader(), 4000);
  }

  /* =============== CURSOR, MAGNETIC, TILT =============== */
  if (finePointer && !reduced) {
    document.documentElement.classList.add("has-cursor");
    const cur = $("#cursor"), lab = $("#cursorLabel");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    cur.style.opacity = 0;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; cur.style.opacity = 1; }, { passive: true });
    const loop = () => { rx += (x - rx) * .18; ry += (y - ry) * .18; cur.style.setProperty("--x", x + "px"); cur.style.setProperty("--y", y + "px"); cur.style.setProperty("--rx", rx + "px"); cur.style.setProperty("--ry", ry + "px"); requestAnimationFrame(loop); };
    loop();
    document.addEventListener("mouseover", (e) => {
      const l = e.target.closest("[data-cursor]");
      const btnInside = e.target.closest("button,a,input,select,textarea,label");
      if (l && !(btnInside && l.contains(btnInside) && btnInside !== l)) { lab.textContent = l.dataset.cursor; cur.classList.add("is-label"); cur.classList.remove("is-link"); }
      else { cur.classList.remove("is-label"); cur.classList.toggle("is-link", !!btnInside); }
    });
    document.addEventListener("mouseleave", () => cur.style.opacity = 0);
    document.addEventListener("mouseenter", () => cur.style.opacity = 1);
    $$(".magnetic").forEach((m) => {
      m.addEventListener("mousemove", (e) => { const r = m.getBoundingClientRect(); const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2; m.style.transform = `translate(${dx * .22}px,${dy * .3}px)`; });
      m.addEventListener("mouseleave", () => { m.style.transform = ""; });
    });
    $$(".tilt").forEach((t) => {
      t.addEventListener("mousemove", (e) => { const r = t.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; t.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`; });
      t.addEventListener("mouseleave", () => { t.style.transform = ""; });
    });
  }

  /* =============== MODE (Personal / Business) =============== */
  const TIERS = [{ min: 144, pct: .5 }, { min: 48, pct: .45 }, { min: 0, pct: .4 }];
  const tierFor = (u) => TIERS.find((t) => u >= t.min);
  let mode = params.get("mode") === "business" ? "business" : (localStorage.getItem("hoc-mode") || "personal");
  const isB2B = () => mode === "business";
  const unitPrice = (id) => (isB2B() ? P[id].price * .6 : P[id].price);
  function placePill() {
    $$(".mode").forEach((g) => { const on = $(".mode__btn.is-on", g), pill = $(".mode__pill", g); if (!on || !on.offsetWidth) return; pill.style.setProperty("--pw", on.offsetWidth + "px"); pill.style.setProperty("--px", on.offsetLeft - 4 + "px"); });
  }
  function setMode(m, silent) {
    mode = m; localStorage.setItem("hoc-mode", m);
    document.body.classList.toggle("is-b2b", m === "business");
    $$(".mode__btn").forEach((b) => b.classList.toggle("is-on", b.dataset.mode === m));
    placePill(); renderProducts(); updatePrices(); renderCart();
    if (!silent) toast(m === "business" ? "Business pricing on · wholesale prices shown" : "Personal shopping · retail prices");
  }
  $$(".mode__btn").forEach((b) => b.addEventListener("click", () => { setMode(b.dataset.mode); if (b.closest(".mmenu")) setTimeout(closeMenu, 500); }));
  $$("[data-setmode]").forEach((b) => b.addEventListener("click", () => { setMode(b.dataset.setmode); goTo("#shop"); }));
  addEventListener("resize", placePill);
  function updatePrices() { $$(".price-js").forEach((el) => { const id = el.dataset.id; el.textContent = isB2B() ? money2(unitPrice(id)) + "/u" : money(P[id].price); }); }

  /* =============== HEADER / MEGA / SEARCH / MENU =============== */
  const hdr = $("#hdr"), hero = $(".hero");
  const onScrollHdr = () => hdr.classList.toggle("is-light", hero.getBoundingClientRect().bottom < hdr.offsetHeight + 10);
  addEventListener("scroll", onScrollHdr, { passive: true }); onScrollHdr();
  const mega = $("#mega"), shopBtn = $("#shopBtn"), search = $("#search");
  const setMega = (o) => { mega.hidden = !o; shopBtn.setAttribute("aria-expanded", o); if (o) search.hidden = true; };
  shopBtn.addEventListener("click", () => setMega(mega.hidden));
  $(".hdr__mega-wrap").addEventListener("mouseenter", () => finePointer && setMega(true));
  hdr.addEventListener("mouseleave", () => finePointer && setMega(false));
  mega.addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; if (a.dataset.tab) filterProducts(a.dataset.tab); setMega(false); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".hdr")) setMega(false); });
  const sIn = $("#searchInput"), sRes = $("#searchResults");
  const openSearch = () => { search.hidden = false; setMega(false); runSearch(""); setTimeout(() => sIn.focus(), 60); };
  const closeSearch = () => (search.hidden = true);
  $("#searchBtn").addEventListener("click", () => (search.hidden ? openSearch() : closeSearch()));
  $("#searchClose").addEventListener("click", closeSearch);
  function runSearch(q) {
    q = q.trim().toLowerCase();
    if (/wholesale|bulk|salon|b2b/.test(q)) { sRes.innerHTML = `<a class="sres" href="#wholesale"><span class="sres__art" data-pack="kit-washday"></span><span><b>Wholesale &amp; bulk ordering</b><small>Up to 50% off retail →</small></span></a>`; paint(sRes); return; }
    const hit = Object.keys(P).filter((id) => { const p = P[id]; const hay = `${p.name} ${p.short} ${p.ing} ${p.tags.join(" ")} ${p.tags.includes("moisture") ? "4c 4a 4b coily dry" : ""} ${p.tags.includes("define") ? "3a 3b 3c curly frizz" : ""} ${p.tags.includes("growth") ? "edges scalp locs" : ""}`.toLowerCase(); return !q || q.split(/\s+/).every((w) => hay.includes(w)); }).slice(0, 6);
    sRes.innerHTML = hit.length ? hit.map((id) => `<button class="sres" data-qv="${id}"><span class="sres__art" data-pack="${id}"></span><span><b>${P[id].name}</b><small>${isB2B() ? money2(unitPrice(id)) + "/unit" : money(P[id].price)} · ★ ${P[id].rating}</small></span></button>`).join("") : `<p class="tiny">No matches yet. Try “curl cream” or “4C”.</p>`;
    paint(sRes);
  }
  sIn.addEventListener("input", () => runSearch(sIn.value));
  $$(".search__chips button").forEach((b) => b.addEventListener("click", () => { sIn.value = b.textContent; runSearch(b.textContent); }));
  sRes.addEventListener("click", (e) => { const b = e.target.closest("[data-qv]"); if (b) { closeSearch(); openQV(b.dataset.qv); } if (e.target.closest("a")) closeSearch(); });
  const menu = $("#menu");
  const closeMenu = () => (menu.hidden = true);
  $("#burger").addEventListener("click", () => { menu.hidden = false; requestAnimationFrame(placePill); });
  $("#menuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", (e) => { if (e.target === menu || e.target.closest("a")) closeMenu(); });

  /* =============== HERO: word swap + petals + intro =============== */
  (() => {
    const ems = $$("#swap em"); let i = 0;
    if (reduced) return;
    setInterval(() => { const cur = ems[i]; cur.classList.remove("is-on"); cur.classList.add("is-out"); setTimeout(() => cur.classList.remove("is-out"), 900); i = (i + 1) % ems.length; ems[i].classList.add("is-on"); }, 2400);
  })();
  (() => {
    const cv = $("#petals"); if (!cv || reduced) return;
    const ctx = cv.getContext("2d"); const cols = ["#F2A51E", "#E64A2E", "#C2336A", "#6FB58A", "#F08A3C", "#F3D9CC"];
    let W, H, dpr, petals = [], mx = -999, my = -999, running = true;
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);
    const n = innerWidth < 700 ? 14 : 28;
    for (let k = 0; k < n; k++) petals.push({ x: Math.random() * W, y: Math.random() * H, s: 4 + Math.random() * 9, r: Math.random() * 6.28, vr: (Math.random() - .5) * .02, vy: .25 + Math.random() * .55, vx: (Math.random() - .5) * .3, c: cols[k % cols.length], a: .25 + Math.random() * .45, ph: Math.random() * 6.28 });
    hero.addEventListener("mousemove", (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    hero.addEventListener("mouseleave", () => { mx = my = -999; });
    new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) draw(); }).observe(hero);
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of petals) {
        p.ph += .01; p.x += p.vx + Math.sin(p.ph) * .35; p.y += p.vy; p.r += p.vr;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 2.2; p.y += dy / d * 2.2; }
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.bezierCurveTo(p.s * .9, -p.s * .5, p.s * .7, p.s * .7, 0, p.s); ctx.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .5, 0, -p.s); ctx.fill(); ctx.restore();
      }
      requestAnimationFrame(draw);
    }
    draw();
  })();
  function introHero() {
    if (!window.gsap || reduced) return;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__h .ln>span", { yPercent: 115, duration: 1.4, stagger: .09 })
      .from(".hero .pill", { y: 20, opacity: 0, duration: 1 }, .1)
      .from(".hero__sub:not([style]), .hero__cta, .hero__proof", { y: 30, opacity: 0, duration: 1.1, stagger: .08 }, .45)
      .from(".hero__frame", { clipPath: "inset(100% 0% 0% 0% round 400px 400px 32px 32px)", duration: 1.6, ease: "expo.inOut" }, 0)
      .from(".hero__frame img", { scale: 1.3, duration: 2.2 }, 0)
      .from(".hero__bloom", { scale: .5, rotate: -40, opacity: 0, duration: 2 }, .3)
      .from(".seal", { scale: 0, rotate: -90, duration: 1.2 }, .9)
      .from(".hcard", { y: 60, opacity: 0, duration: 1.2 }, 1);
  }

  /* =============== PRODUCT RAIL =============== */
  const railEl = $("#rail"), track = $("#products");
  let activeTab = "all";
  const wish = new Set(JSON.parse(localStorage.getItem("hoc-wish") || "[]"));
  const tagNames = { define: "Definition", moisture: "Moisture", growth: "Growth", acc: "Satin & tools" };
  function renderProducts() {
    const b2b = isB2B();
    track.innerHTML = SHOP.map((id) => {
      const p = P[id];
      return `<article class="pcard" data-tags="${p.tags.join(" ")}">
        <div class="pcard__media" style="--bg:${p.bg}" data-cursor="View">
          ${p.badge ? `<span class="pcard__badge">${p.badge}</span>` : ""}
          <button class="pcard__wish ${wish.has(id) ? "is-on" : ""}" data-wish="${id}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
          <div class="pcard__pack" data-pack="${id}"></div>
          <div class="pcard__quick"><button data-qv="${id}">Quick view</button><button data-add="${id}">${b2b ? "+ Case of 12" : "Quick add +"}</button></div>
        </div>
        <div class="pcard__info">
          <span class="pcard__meta"><span class="stars">★★★★★</span>${p.rating} · ${p.rev} reviews</span>
          <h3 class="pcard__name">${p.name}</h3>
          <span class="pcard__price">${b2b ? money2(unitPrice(id)) + `<small>/unit · MSRP ${money(p.price)}</small>` : money(p.price) + `<small>${p.size}</small>`}</span>
          <p class="pcard__short">${p.short}</p>
          <button class="pcard__add" data-add="${id}"><span>${b2b ? "Add case of 12" : "Add to bag"}</span><span>${b2b ? money2(unitPrice(id) * 12) : money(p.price)}</span></button>
        </div>
      </article>`;
    }).join("");
    paint(track); filterProducts(activeTab, true);
  }
  function filterProducts(tab, instant) {
    activeTab = tab;
    $$("#shopChips button").forEach((b) => b.classList.toggle("is-on", b.dataset.tab === tab));
    const cards = $$(".pcard", track);
    cards.forEach((c) => c.classList.toggle("is-hidden", tab !== "all" && !c.dataset.tags.split(" ").includes(tab)));
    railEl.scrollTo({ left: 0, behavior: instant ? "auto" : "smooth" }); railProg();
    if (!instant && window.gsap && !reduced) gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hidden")), { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: .9, stagger: .06, ease: "expo.out" });
  }
  $$("#shopChips button").forEach((b) => b.addEventListener("click", () => filterProducts(b.dataset.tab)));
  $$("[data-tab]").forEach((a) => a.tagName === "A" && a.addEventListener("click", () => filterProducts(a.dataset.tab)));
  function railProg() { const max = railEl.scrollWidth - railEl.clientWidth; const w = railEl.clientWidth / railEl.scrollWidth; const bar = $("#railBar"); bar.style.width = w * 100 + "%"; bar.style.transform = `translateX(${max > 0 ? (railEl.scrollLeft / max) * ((1 - w) / w) * 100 : 0}%)`; }
  new IntersectionObserver(([en], o) => { if (en.isIntersecting) { railEl.classList.add("is-in"); o.disconnect(); } }, { threshold: .15 }).observe(railEl);
  railEl.addEventListener("scroll", railProg, { passive: true }); addEventListener("resize", railProg);
  $$("[data-rail]").forEach((b) => b.addEventListener("click", () => railEl.scrollBy({ left: +b.dataset.rail * (railEl.clientWidth * .7), behavior: "smooth" })));
  (() => { // drag to scroll
    let down = false, sx = 0, sl = 0, moved = 0;
    railEl.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.target.closest("button")) return; down = true; moved = 0; sx = e.clientX; sl = railEl.scrollLeft; });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; moved = Math.abs(dx); if (moved > 5) railEl.classList.add("is-drag"); railEl.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { if (!down) return; down = false; setTimeout(() => railEl.classList.remove("is-drag"), 0); });
  })();
  track.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wish]");
    if (w) { const id = w.dataset.wish; wish.has(id) ? wish.delete(id) : wish.add(id); w.classList.toggle("is-on"); localStorage.setItem("hoc-wish", JSON.stringify([...wish])); toast(wish.has(id) ? "Saved to wishlist ♥" : "Removed from wishlist"); return; }
    const q = e.target.closest("[data-qv]"); if (q) return openQV(q.dataset.qv);
    const m = e.target.closest(".pcard__media"); if (m && !e.target.closest("button")) openQV($("[data-pack]", m).dataset.pack);
  });

  /* =============== CROWNS ACCORDION =============== */
  $$(".acc__p").forEach((p) => {
    const open = () => { if (p.classList.contains("is-on")) return; $$(".acc__p").forEach((x) => x.classList.remove("is-on")); p.classList.add("is-on"); };
    p.addEventListener("click", (e) => { if (!e.target.closest("a")) open(); });
    if (finePointer) p.addEventListener("mouseenter", open);
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    const a = $("a[data-tab]", p); a && a.addEventListener("click", () => filterProducts(a.dataset.tab));
  });

  /* =============== RITUAL (pinned scroll) =============== */
  (() => {
    const sec = $("#ritual"), steps = $$("#ritualSteps li"), prods = $$(".ritual__prod"), dots = $$(".ritual__dots i"), num = $("#ritualNum"), bg = $("#ritualBg");
    const COLS = ["#6B1A2B", "#8E5410", "#A8331C"]; let cur = -1;
    const set = (i) => {
      if (i === cur) return; cur = i;
      steps.forEach((s, k) => s.classList.toggle("is-on", k === i));
      prods.forEach((p, k) => { p.classList.toggle("is-on", k === i); p.classList.toggle("is-past", k < i); });
      dots.forEach((d, k) => d.classList.toggle("is-on", k === i));
      num.textContent = "0" + (i + 1); bg.style.background = COLS[i];
    };
    const onS = () => {
      if (!isDesk()) { set(0); return; }
      const r = sec.getBoundingClientRect(); const p = clamp(-r.top / (r.height - innerHeight), 0, .999);
      set(Math.floor(p * 3));
    };
    addEventListener("scroll", onS, { passive: true }); addEventListener("resize", onS); onS();
    steps.forEach((s, k) => s.addEventListener("click", () => { if (!isDesk()) return; const top = sec.getBoundingClientRect().top + scrollY + (sec.offsetHeight - innerHeight) * (k + .5) / 3; scrollToY(top); }));
  })();

  /* =============== BUNDLE BUILDER =============== */
  (() => {
    const pool = ["shampoo", "leave-in", "curl-cream", "butter", "mask", "oil", "serum", "edge", "mist", "bonnet"];
    let picks = [];
    const slots = $("#builderSlots"), list = $("#builderList"), msg = $("#builderMsg"), btn = $("#builderAdd"), meter = $("#builderMeter");
    const pct = () => (picks.length >= 4 ? .2 : picks.length === 3 ? .15 : 0);
    function draw() {
      slots.innerHTML = [0, 1, 2, 3].map((i) => picks[i] ? `<div class="slot is-full" style="--sbg:${P[picks[i]].bg}"><div data-pack="${picks[i]}"></div><button class="slot__x" data-x="${i}" aria-label="Remove ${P[picks[i]].name}">×</button></div>` : `<div class="slot">${i + 1}</div>`).join("");
      list.innerHTML = pool.map((id) => `<button data-pick="${id}" class="${picks.includes(id) ? "is-in" : ""}"><span class="bl" data-pack="${id}"></span><span>${P[id].hero} ${P[id].sub.split(" ").slice(-1)}<small>${money(P[id].price)}</small></span></button>`).join("");
      paint(slots); paint(list);
      const tot = picks.reduce((s, id) => s + P[id].price, 0);
      meter.style.width = picks.length * 25 + "%";
      msg.innerHTML = picks.length < 3 ? `Pick ${3 - picks.length} more to unlock 15% off` : `${pct() * 100}% off · ${money2(tot * (1 - pct()))} <s style="opacity:.5">${money2(tot)}</s>${picks.length === 3 ? " · add 1 for 20%" : ""}`;
      btn.disabled = picks.length < 3;
    }
    list.addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (!b) return; const id = b.dataset.pick; if (picks.includes(id)) picks = picks.filter((x) => x !== id); else if (picks.length < 4) picks.push(id); else toast("Bundles hold up to 4 items"); draw(); });
    slots.addEventListener("click", (e) => { const x = e.target.closest("[data-x]"); if (x) { picks.splice(+x.dataset.x, 1); draw(); } });
    btn.addEventListener("click", () => { const p = pct(); picks.forEach((id) => addToCart(id, 1, { pct: p, tag: `Bundle −${p * 100}%`, silent: true })); picks = []; draw(); openCart(); });
    draw();
  })();

  /* =============== QUIZ =============== */
  (() => {
    const steps = $$(".qstep"), bar = $("#quizBar"), back = $("#quizBack"), txt = $("#quizStepTxt");
    const ans = []; let cur = 0, routine = [];
    const show = (i) => { cur = i; steps.forEach((s) => s.classList.toggle("is-on", +s.dataset.step === i)); bar.style.width = [10, 42, 74, 100][i] + "%"; back.hidden = i === 0 || i === 3; txt.textContent = i < 3 ? `0${i + 1} / 03` : "Done ✿"; };
    steps.forEach((s, i) => $$(".qopts button", s).forEach((b) => b.addEventListener("click", () => { $$(".qopts button", s).forEach((x) => x.classList.remove("is-sel")); b.classList.add("is-sel"); ans[i] = b.dataset.v; setTimeout(() => (i < 2 ? show(i + 1) : result()), 320); })));
    back.addEventListener("click", () => show(Math.max(0, cur - 1)));
    $("#quizRestart").addEventListener("click", () => { $$(".qopts button").forEach((x) => x.classList.remove("is-sel")); show(0); });
    function result() {
      const [type, goal, por] = ans;
      let r2 = por === "high" || goal === "repair" ? "mask" : "leave-in";
      let r3 = goal === "definition" ? "curl-cream" : goal === "growth" ? "oil" : goal === "repair" ? "leave-in" : type === "coily" ? "butter" : "curl-cream";
      if (type === "locs") { r2 = "mist"; r3 = goal === "growth" ? "oil" : goal === "repair" ? "mask" : "butter"; }
      if (type === "wavy" && r3 === "butter") r3 = "curl-cream";
      routine = [...new Set(["shampoo", r2, r3])]; if (routine.length < 3) routine.push(goal === "growth" ? "serum" : "bonnet");
      $("#quizTitle").textContent = `Your ${{ wavy: "Wavy", curly: "Curly", coily: "Coily", locs: "Locs" }[type]} ${{ moisture: "Moisture", definition: "Definition", growth: "Growth", repair: "Repair" }[goal]} Ritual`;
      $("#quizRoutine").innerHTML = routine.map((id, i) => `<div class="qr"><div class="qr__art" data-pack="${id}"></div><div><small>Step ${i + 1} · ${P[id].step}</small><b>${P[id].name}</b></div><span class="qr__p">${money(P[id].price)}</span></div>`).join("");
      paint($("#quizRoutine"));
      const tot = routine.reduce((s, id) => s + P[id].price, 0);
      $("#quizWas").textContent = money2(tot); $("#quizNow").textContent = money2(tot * .9);
      show(3);
    }
    $("#quizAdd").addEventListener("click", () => { routine.forEach((id) => addToCart(id, 1, { pct: .1, tag: "Quiz ritual −10%", silent: true })); openCart(); });
  })();

  /* =============== GARDEN =============== */
  (() => {
    const BOT = [["Hibiscus", "Nature's curl definer. Helps coils clump and adds a glossy, healthy shine."], ["Shea butter", "Rich, ethically sourced moisture that seals hydration into thirsty 4C strands."], ["Baobab oil", "Featherlight omegas from the African “tree of life” that soften without weighing hair down."], ["Rosemary", "A scalp-stimulating classic, loved for supporting fuller-looking edges and growth."], ["Aloe vera", "Soothes itchy scalps and gives slip for gentler, faster detangling."]];
    const card = $("#gardenCard");
    $$(".bot").forEach((b) => {
      const show = () => { $$(".bot").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); const [t, d] = BOT[+b.dataset.bot]; card.innerHTML = `<small>Key botanical</small><b>${t}</b><p>${d}</p>`; card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash"); };
      b.addEventListener("click", show); if (finePointer) b.addEventListener("mouseenter", show);
    });
    new IntersectionObserver(([en], o) => { if (en.isIntersecting) { $("#garden").classList.add("is-in"); o.disconnect(); } }, { threshold: .25 }).observe($("#garden"));
  })();

  /* =============== REVIEWS =============== */
  const REVS = [
    { n: "Aaliyah M.", t: "4", h: "4C · high porosity", q: "First curl cream that doesn't leave my 4C crunchy or white. Day four and still soft.", p: "curl-cream", c: "#6B1A2B", img: "1530785602389-07594beb8b73" },
    { n: "Keisha D.", t: "biz", h: "Salon owner · Atlanta", q: "Clients kept asking what I used, so we started retailing it. Reorders every month, and wholesale was easy to set up.", p: "kit-washday", c: "#1F5B3F" },
    { n: "Jasmine R.", t: "3", h: "3B · fine strands", q: "Defined, bouncy and light. My curls finally clump without feeling heavy.", p: "curl-cream", c: "#E64A2E", img: "1517365830460-955ce3ccd263" },
    { n: "Nia W.", t: "4", h: "4A · thinning edges", q: "Three months on the growth oil and my edges are filling back in. Not going back.", p: "oil", c: "#35122B" },
    { n: "Marcus T.", t: "locs", h: "Locs · 6 years", q: "The mist keeps my locs fresh between washes with zero build-up. Smells incredible.", p: "mist", c: "#1C6F75", img: "1507152832244-10d45c7eda57" },
    { n: "Tasha L.", t: "3", h: "3C · mom of two", q: "I use the leave-in on me and both my girls. Gentle, and detangling takes minutes now.", p: "leave-in", c: "#F08A3C" },
    { n: "Dr. Renée P.", t: "biz", h: "Cosmetology instructor", q: "Our students learn textured-hair care with these kits. Finally, products that match what we teach.", p: "kit-growth", c: "#C2336A", img: "1611432579402-7037e3e2c1e4" },
    { n: "Brianna S.", t: "4", h: "4B · wigs & braids", q: "Mango butter plus the bonnet is my wash-day combo. Moisture lasts all week under my wigs.", p: "butter", c: "#6B1A2B" },
    { n: "Imani K.", t: "locs", h: "Starter locs", q: "The scalp serum stopped the itch in about a week. Love that it's not greasy at all.", p: "serum", c: "#5E6B2A" }
  ];
  function renderRevs(f = "all") {
    const list = REVS.filter((r) => f === "all" || r.t === f);
    $("#revTrack").innerHTML = list.map((r, i) => `<article class="rv" style="animation-delay:${i * 60}ms">
      ${r.img ? `<div class="rv__img"><img src="https://images.unsplash.com/photo-${r.img}?w=640&q=72&auto=format&fit=crop" alt="Photo from ${r.n}" loading="lazy"></div>` : ""}
      <div class="rv__b"><div class="rv__top"><span class="stars">★★★★★</span><span>✓ Verified ${r.t === "biz" ? "business" : "buyer"}</span></div>
      <q>${r.q}</q>
      <div class="rv__who"><span class="rv__av" style="background:${r.c}">${r.n[0]}</span><div><b>${r.n}</b><small>${r.h}</small></div><span class="rv__prod">${P[r.p].name}</span></div></div></article>`).join("") +
      (f === "all" ? `<div class="rmore"><button class="btn btn--dark btn--sm" id="revMore"><span>Read all 1,248 reviews</span><i>→</i></button></div>` : "");
    const m = $("#revMore"); m && m.addEventListener("click", () => { $("#revTrack").classList.add("is-all"); toast("Full reviews page connects to Judge.me / Okendo"); });
  }
  $$("#revFilters button").forEach((b) => b.addEventListener("click", () => { $$("#revFilters button").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); renderRevs(b.dataset.f); }));
  renderRevs();

  /* =============== STORY word lighting =============== */
  (() => {
    const el = $("#storyText"); el.innerHTML = el.textContent.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
    const ws = $$(".w", el);
    const onS = () => { const r = el.getBoundingClientRect(); const p = clamp((innerHeight * .85 - r.top) / (r.height + innerHeight * .35), 0, 1); const n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle("is-lit", i < n)); };
    if (reduced) ws.forEach((w) => w.classList.add("is-lit")); else { addEventListener("scroll", onS, { passive: true }); onS(); }
  })();

  /* =============== WHOLESALE =============== */
  (() => {
    const r = $("#calcUnits"), AVG = 20.5;
    const draw = () => { const u = +r.value, t = tierFor(u), unit = AVG * (1 - t.pct); $("#calcU").textContent = u; $("#calcUnit").textContent = money2(unit); $("#calcTotal").textContent = "$" + Math.round(unit * u).toLocaleString(); $("#calcMargin").textContent = "$" + Math.round((AVG - unit) * u).toLocaleString(); $$(".tier").forEach((el, i) => el.classList.toggle("is-active", TIERS[2 - i] === t)); };
    r.addEventListener("input", draw); draw();
    const f = $("#applyForm"), st = $$(".apply__step", f), dots = $$(".apply__steps i", f); let s = 0;
    const go = (i) => { s = i; st.forEach((x) => x.classList.toggle("is-on", +x.dataset.s === i)); dots.forEach((d, j) => d.classList.toggle("is-on", j <= i)); };
    f.addEventListener("click", (e) => {
      if (e.target.closest("[data-next]")) {
        if (s === 1) { let ok = true; ["fName", "fBiz", "fEmail"].forEach((id) => { const el = $("#" + id); const bad = !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value)); el.parentElement.classList.toggle("is-err", bad); if (bad) ok = false; }); if (!ok) return toast("Please complete the highlighted fields"); }
        go(s + 1);
      }
      if (e.target.closest("[data-prev]")) go(s - 1);
    });
    f.addEventListener("submit", (e) => { e.preventDefault(); st.forEach((x) => x.classList.remove("is-on")); $(".apply__head", f).hidden = true; $(".apply__done", f).hidden = false; });
  })();

  /* =============== FAQ =============== */
  const FAQ = {
    shop: [["Will this work on my hair type?", "Our range is formulated first for 3A–4C curls and coils, plus locs and protective styles. Not sure where to start? The 60-second quiz builds your routine."], ["How fast is shipping?", "Orders before 3pm ET ship the same day. US delivery takes 2–5 business days, and it's free over $50."], ["What if it doesn't work for me?", "Our 30-day happy hair promise: if you don't love it, we'll refund or exchange it, even opened."], ["Is it safe for kids and color-treated hair?", "Yes. Every formula is free from sulfates, silicones and parabens, and gentle enough for kids and color-treated hair."], ["Can I pay in installments?", "Yes. Split any order into 4 interest-free payments with Shop Pay Installments at checkout."]],
    biz: [["What's the minimum order?", "12 units in total, mixed across any products. Discounts start at 40% off retail and go up to 50%."], ["Who can open a wholesale account?", "Salons, barbers, stylists, cosmetology schools, retailers, boutiques, nonprofits and organizations. Approval takes about 1 business day."], ["Do you offer payment terms?", "Approved accounts can pay by card or request Net 30 invoicing after their first order."], ["Can we try samples first?", "Yes. Tick “send me a sample box” in the application and we'll ship a free sampler."], ["Do you make custom kits for schools or events?", "Yes: student kits, gift sets and event bundles. Tell us your numbers in the application."]]
  };
  const renderFAQ = (k) => { $("#faqList").innerHTML = FAQ[k].map(([q, a], i) => `<div class="qa ${i === 0 ? "is-open" : ""}"><button aria-expanded="${i === 0}">${q}<i>+</i></button><div class="qa__a"><div><p>${a}</p></div></div></div>`).join(""); };
  $("#faqList").addEventListener("click", (e) => { const b = e.target.closest(".qa button"); if (!b) return; const o = b.parentElement.classList.toggle("is-open"); b.setAttribute("aria-expanded", o); });
  $$("#faqTabs button").forEach((b) => b.addEventListener("click", () => { $$("#faqTabs button").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); renderFAQ(b.dataset.ft); }));
  renderFAQ("shop");

  /* =============== QUICK VIEW =============== */
  const qv = $("#qv"); let qvQty = 1, qvLast;
  function openQV(id) {
    const p = P[id]; qvQty = isB2B() ? 12 : 1; qvLast = document.activeElement;
    const art = $("#qvArt"); art.style.background = p.bg; art.innerHTML = `<div data-pack="${id}" style="height:100%"></div>`; paint(art);
    $("#qvCopy").innerHTML = `<span class="pcard__meta"><span class="stars">★★★★★</span>${p.rating} · ${p.rev} reviews</span>
      <h3 id="qvTitle">${p.name}</h3><p style="color:var(--ink-2);margin:0">${p.short}. ${p.size}</p>
      <p class="qv__price">${isB2B() ? money2(unitPrice(id)) + ` <small>per unit · MSRP ${money(p.price)}</small>` : money(p.price)}</p>
      <div class="qv__ing"><b>Key ingredients:</b> ${p.ing}</div>
      <div class="qv__tags" style="margin-bottom:18px">${p.tags.map((t) => `<span>${tagNames[t]}</span>`).join("")}<span>Sulfate-free</span><span>Silicone-free</span></div>
      <div class="qv__row"><div class="qv__q"><button data-q="-1" aria-label="Less">−</button><span id="qvQ">${qvQty}</span><button data-q="1" aria-label="More">+</button></div><button class="btn btn--dark" style="flex:1" id="qvAdd"><span>Add to bag</span><i>→</i></button></div>
      <p class="tiny" style="margin-top:14px">Free US shipping $50+ · 30-day happy hair promise · Pay in 4</p>`;
    qv.hidden = false; $("#qvClose").focus();
    $("#qvCopy").onclick = (e) => { const b = e.target.closest("[data-q]"); if (b) { const st = isB2B() ? 12 : 1; qvQty = Math.max(st, qvQty + +b.dataset.q * st); $("#qvQ").textContent = qvQty; } if (e.target.closest("#qvAdd")) { addToCart(id, qvQty); closeQV(); } };
  }
  const closeQV = () => { qv.hidden = true; qvLast && qvLast.focus && qvLast.focus(); };
  $("#qvClose").addEventListener("click", closeQV);
  qv.addEventListener("click", (e) => { if (e.target === qv) closeQV(); });

  /* =============== CART =============== */
  let cart = JSON.parse(localStorage.getItem("hoc2-cart") || "[]").filter((l) => P[l.id]);
  const cartEl = $("#cart"), veil = $("#cartOverlay");
  const save = () => localStorage.setItem("hoc2-cart", JSON.stringify(cart));
  const units = () => cart.reduce((s, l) => s + l.qty * (P[l.id].kit ? 3 : 1), 0);
  function linePrice(l) {
    const p = P[l.id];
    if (isB2B()) { const t = tierFor(units()); return { unit: p.price * (1 - t.pct), compare: p.price }; }
    if (l.pct) return { unit: p.price * (1 - l.pct), compare: p.price };
    return { unit: p.price, compare: p.compare || null };
  }
  function totals() { let sub = 0, sv = 0; cart.forEach((l) => { const { unit, compare } = linePrice(l); sub += unit * l.qty; if (compare) sv += (compare - unit) * l.qty; }); if ($("#optGift").checked && cart.length) sub += 4; return { sub, sv }; }
  function addToCart(id, qty, o = {}) {
    if (qty == null) qty = isB2B() && !P[id].kit ? 12 : 1;
    const key = id + (o.pct ? "-b" + o.pct : "");
    const ex = cart.find((l) => l.key === key);
    ex ? (ex.qty += qty) : cart.push({ key, id, qty, pct: o.pct || 0, tag: o.tag || "" });
    save(); renderCart();
    const b = $("#cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    if (!o.silent) openCart();
  }
  let lastFocus;
  function openCart() { lastFocus = document.activeElement; veil.hidden = false; cartEl.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; window.lenis && lenis.stop(); setTimeout(() => $("#cartClose").focus(), 350); $("#stickyBar").classList.remove("is-on"); }
  function closeCart() { veil.hidden = true; cartEl.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; window.lenis && lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus(); }
  $("#cartBtn").addEventListener("click", openCart); $("#cartClose").addEventListener("click", closeCart); veil.addEventListener("click", closeCart);
  $("#optGift").addEventListener("change", renderCart); $("#optNet").addEventListener("change", renderCart);
  const PAIRS = { "shampoo": ["leave-in", "curl-cream", "mask"], "leave-in": ["curl-cream", "bonnet", "shampoo"], "curl-cream": ["leave-in", "bonnet", "brush"], "mask": ["shampoo", "leave-in", "pillow"], "oil": ["serum", "edge", "bonnet"], "serum": ["oil", "shampoo"], "edge": ["oil", "bonnet", "brush"], "butter": ["leave-in", "bonnet", "pillow"], "mist": ["oil", "bonnet"], "bonnet": ["pillow", "curl-cream"], "brush": ["leave-in", "curl-cream"], "pillow": ["bonnet", "mask"], "kit-washday": ["bonnet", "mask", "brush"], "kit-growth": ["bonnet", "shampoo"] };
  const WHY = { bonnet: "Protects results", pillow: "Less overnight frizz", brush: "Pairs with any styler", "leave-in": "Step 2 of your ritual", "curl-cream": "Most re-ordered", mask: "Weekly boost", shampoo: "Start wash day right", serum: "Completes scalp care", oil: "Bestseller", edge: "Finish the look", butter: "Seals in moisture" };
  function upsells() {
    const inC = new Set(cart.map((l) => l.id)); cart.forEach((l) => P[l.id].items && P[l.id].items.forEach((i) => inC.add(i)));
    const sc = {}; cart.forEach((l, i) => (PAIRS[l.id] || []).forEach((u, j) => { if (!inC.has(u)) sc[u] = (sc[u] || 0) + 10 - j + i; }));
    const list = Object.keys(sc).sort((a, b) => sc[b] - sc[a]);
    ["curl-cream", "leave-in", "oil", "bonnet", "edge", "brush"].forEach((d) => !inC.has(d) && !list.includes(d) && list.push(d));
    return list.slice(0, 6);
  }
  function renderCart() {
    const n = cart.reduce((s, l) => s + l.qty, 0), b2b = isB2B(); const { sub, sv } = totals();
    $("#cartCount").textContent = n; $("#cartHeadCount").textContent = n;
    const prog = $("#cartProgress");
    if (b2b) {
      const u = units(), max = 144, t = tierFor(u), next = [...TIERS].reverse().find((x) => x.min > u && x.min > 0);
      const msg = u < 12 ? `Add <b>${12 - u} more units</b> to reach the 12-unit minimum` : next ? `<b>${t.pct * 100}% off</b> unlocked · add <b>${next.min - u} units</b> for <b>${next.pct * 100}% off</b>` : `Top tier: <b>50% off</b> everything ✿`;
      prog.innerHTML = `<p class="cp__msg">${msg}</p><div class="cp__bar"><div class="cp__fill" style="width:${Math.min(100, u / max * 100)}%"></div>${[12, 48, 144].map((m) => `<span class="cp__m ${u >= m ? "is-hit" : ""}" style="left:${m / max * 100}%">${u >= m ? "✓" : ""}</span>`).join("")}</div><div class="cp__lab"><span style="left:${12 / max * 100}%">40%</span><span style="left:${48 / max * 100}%">45%</span><span style="left:100%">50%</span></div>`;
    } else {
      const G = [{ at: 50, l: "free shipping", i: "🚚" }, { at: 75, l: "a free satin scrunchie", i: "🎁" }], max = 75, next = G.find((g) => sub < g.at);
      const msg = !cart.length ? `Free US shipping on orders <b>$50+</b>` : next ? `You're <b>${money2(next.at - sub)}</b> away from <b>${next.l}</b>` : `You've unlocked <b>free shipping + a free gift</b> ✿`;
      prog.innerHTML = `<p class="cp__msg">${msg}</p><div class="cp__bar"><div class="cp__fill" style="width:${Math.min(100, sub / max * 100)}%"></div>${G.map((g) => `<span class="cp__m ${sub >= g.at ? "is-hit" : ""}" style="left:${g.at / max * 100}%">${g.i}</span>`).join("")}</div><div class="cp__lab"><span style="left:${50 / max * 100}%">Free shipping</span><span style="left:100%">Free gift</span></div>`;
    }
    const items = $("#cartItems");
    if (!cart.length) {
      items.innerHTML = `<div class="cart__empty"><div class="ce-art" data-pack="curl-cream"></div><h4>Your bag is waiting</h4><p>Start with our #1 best seller, or let the quiz build your ritual.</p><a href="#quiz" class="btn btn--dark btn--sm" id="emptyQuiz"><span>Take the 60-sec quiz</span><i>→</i></a></div>`;
      $("#emptyQuiz").addEventListener("click", closeCart);
    } else {
      items.innerHTML = cart.map((l) => { const p = P[l.id], { unit, compare } = linePrice(l); return `<div class="ci"><div class="ci__art" data-pack="${l.id}" style="background:${p.bg}"></div><div><b>${p.name}</b><small>${p.size}${l.tag ? " · " + l.tag : ""}${b2b ? " · " + money2(unit) + "/unit" : ""}</small><div class="ci__q"><button data-cq="-1" data-k="${l.key}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-cq="1" data-k="${l.key}" aria-label="Increase">+</button></div></div><div class="ci__r"><span class="ci__p">${compare && compare > unit ? `<s>${money2(compare * l.qty)}</s>` : ""}${money2(unit * l.qty)}</span><button class="ci__rm" data-rm="${l.key}">Remove</button></div></div>`; }).join("") +
        (!b2b && sub >= 75 ? `<div class="ci"><div class="ci__art" style="background:var(--blush);display:grid;place-items:center;font-size:2rem">🎁</div><div><b>Satin Scrunchie</b><small>Free gift unlocked</small></div><div class="ci__r"><span class="ci__p" style="color:var(--leaf)">FREE</span></div></div>` : "");
    }
    paint(items);
    const nudge = $("#cartNudge"), ids = cart.map((l) => l.id);
    const kitHit = ["kit-washday", "kit-growth"].find((k) => !ids.includes(k) && P[k].items.filter((i) => ids.includes(i)).length >= 2);
    if (!b2b && kitHit) { const k = P[kitHit], miss = k.items.find((i) => !ids.includes(i)); nudge.hidden = false; nudge.innerHTML = `<span>Add <b>${P[miss].name}</b> and switch to the <b>${k.name}</b> to save <b>$${k.compare - k.price}</b></span><button data-kit="${kitHit}">Upgrade</button>`; }
    else if (b2b && cart.length && units() < 48) { nudge.hidden = false; nudge.innerHTML = `<span>Most salons open with <b>48+ units</b> for <b>45% off</b>. Want help building your first order?</span><button data-scroll="wholesale">Talk to us</button>`; }
    else nudge.hidden = true;
    $("#upsTrack").innerHTML = upsells().map((id) => `<div class="up"><div class="up__art" style="background:${P[id].bg}"><div data-pack="${id}" style="height:100%"></div><button data-up="${id}" aria-label="Add ${P[id].name}">+</button></div><small>${WHY[id] || "Pairs well"}</small><b>${P[id].name}</b><span>${b2b ? money2(unitPrice(id)) + "/u" : money(P[id].price)}</span></div>`).join("");
    paint($("#upsTrack"));
    $("#cartSub").textContent = money2(sub); $("#cartBtnTotal").textContent = money2(sub); $("#cartPay4").textContent = money2(sub / 4);
    $("#cartSaveRow").hidden = sv <= 0; $("#cartSave").textContent = "−" + money2(sv);
    $("#checkout").disabled = !cart.length;
    $("#cartPayRow").hidden = b2b && $("#optNet").checked;
  }
  cartEl.addEventListener("click", (e) => {
    const q = e.target.closest("[data-cq]");
    if (q) { const l = cart.find((x) => x.key === q.dataset.k); const st = isB2B() && !P[l.id].kit ? 12 : 1; l.qty += +q.dataset.cq * st; if (l.qty <= 0) cart = cart.filter((x) => x !== l); save(); renderCart(); return; }
    const r = e.target.closest("[data-rm]"); if (r) { cart = cart.filter((x) => x.key !== r.dataset.rm); save(); renderCart(); return; }
    const u = e.target.closest("[data-up]"); if (u) { addToCart(u.dataset.up, null, { silent: true }); toast("Added to your ritual ✿"); return; }
    const k = e.target.closest("[data-kit]");
    if (k) { const kit = P[k.dataset.kit]; cart.forEach((l) => { if (kit.items.includes(l.id) && !l.pct) l.qty -= 1; }); cart = cart.filter((l) => l.qty > 0); addToCart(k.dataset.kit, 1, { silent: true }); toast(`Upgraded to ${kit.name} · saved $${kit.compare - kit.price}`); return; }
    const s = e.target.closest("[data-scroll]"); if (s) { closeCart(); goTo("#" + s.dataset.scroll); }
  });
  $$(".cart__ups-h button").forEach((b) => b.addEventListener("click", () => $("#upsTrack").scrollBy({ left: +b.dataset.u * 200, behavior: "smooth" })));
  $("#checkout").addEventListener("click", () => toast("Concept checkout · hands off to Shopify Checkout & Shop Pay"));
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]"); if (!a || a.closest("#cart")) return;
    addToCart(a.dataset.add);
    if (a.classList.contains("pcard__add")) { const s = a.firstElementChild; const o = s.textContent; a.classList.add("is-done"); s.textContent = "Added ✓"; setTimeout(() => { a.classList.remove("is-done"); s.textContent = o; }, 1500); }
  });
  (() => { const el = $("#cutoff"); const t = () => { const now = new Date(), c = new Date(now); c.setHours(15, 0, 0, 0); if (now > c) c.setDate(c.getDate() + 1); const m = Math.floor((c - now) / 60000); el.textContent = `${Math.floor(m / 60)}h ${m % 60}m`; }; t(); setInterval(t, 30000); })();

  /* =============== JOIN / EXIT / TOAST / STICKY =============== */
  $("#newsForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.hidden = true; $("#newsOk").hidden = false; });
  const exit = $("#exit"); const closeExit = () => (exit.hidden = true);
  $("#exitClose").addEventListener("click", closeExit); $("#exitNo").addEventListener("click", closeExit);
  exit.addEventListener("click", (e) => { if (e.target === exit) closeExit(); });
  $("#exitForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.outerHTML = `<p class="join__ok" style="margin-top:18px">Your code: <b>CROWN15</b> ✿</p>`; setTimeout(closeExit, 2400); });
  if (params.get("popup") === "1") setTimeout(() => (exit.hidden = false), 1500);
  let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2600); }
  document.addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (!qv.hidden) return closeQV(); if (!exit.hidden) return closeExit(); if (cartEl.classList.contains("is-open")) return closeCart(); if (!search.hidden) return closeSearch(); if (!mega.hidden) return setMega(false); if (!menu.hidden) closeMenu(); });
  (() => { const bar = $("#stickyBar"), foot = $(".foot"); addEventListener("scroll", () => { bar.classList.toggle("is-on", hero.getBoundingClientRect().bottom < 0 && foot.getBoundingClientRect().top > innerHeight && !cartEl.classList.contains("is-open")); }, { passive: true }); })();

  /* =============== SCROLL HELPERS =============== */
  function scrollToY(y) { window.lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: "smooth" }); }
  function goTo(hash) { const el = $(hash); if (!el) return; scrollToY(el.getBoundingClientRect().top + scrollY - hdr.offsetHeight + 1); }
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute("href"); if (h.length < 2) return; e.preventDefault(); closeMenu(); setMega(false); goTo(h); });

  /* =============== NOTES (?notes=1) =============== */
  const NOTES = [
    ["Announcement bar + header", "A moving ribbon answers the top questions before anyone scrolls: shipping cost, the quiz discount, wholesale and the guarantee. The header holds the <b>Personal / Business switch</b>, the core idea of this redesign: one store, two shopping experiences.", ["Business mode swaps every price to wholesale, adds by the case and turns the cart into a volume-tier tracker", "Mega menu lets people shop by need or by hair type, plus two promo tiles (ritual kit + wholesale)", "Bag button with live count is always one tap away"], "Shopify B2B catalogs and company price lists power Business mode; Search & Discovery powers search and filters."],
    ["Hero", "Dark, editorial and emotional, built around the brand's own artwork: the floral crown blooms behind a real customer portrait. The headline rotates through curl, coil, kink, loc and crown, so every visitor sees their own texture.", ["Two CTAs for two mindsets: buy now, or get guided (quiz)", "Rating, faces and free-shipping proof sit right under the buttons", "The best-seller card lets people add the #1 product without scrolling", "Petals react to the cursor: a memorable, on-brand detail"], "Custom Online Store 2.0 section, editable in the theme editor."],
    ["Benefits marquee", "Big editorial words with inline imagery set the premium tone. The four proof points below answer what textured-hair shoppers check first: what's NOT in it, who it's made for, how long it lasts and what happens if it doesn't work.", null, null],
    ["Best sellers rail", "Products come straight after the hero because most visitors arrive ready to shop. Each product sits on its own colour from the logo's flower palette, so the range feels like a garden.", ["Drag or swipe through, filter by need", "Quick view and quick add on every card, plus a wishlist", "Price, rating and review count visible without clicking", "Business mode shows per-unit wholesale, MSRP and case pricing"], "Shopify quantity rules and volume pricing handle case packs natively."],
    ["Shop by crown", "Textured-hair customers shop by hair type first. This interactive accordion makes choosing your texture feel personal, then recommends the three products for it.", ["Hover (desktop) or tap (mobile) to expand", "Each panel links into the filtered product rail"], "Collections + hair-type metafields."],
    ["The wash-day ritual", "A scroll-driven story: the section pins and walks through Cleanse → Hydrate → Define as you scroll, with the product and background changing at each step. It teaches the routine and ends with one button to buy all three as a kit.", ["Turns three separate products into one bigger order", "Kit price and savings always visible"], "Shopify Bundles app for the kit."],
    ["Rituals & bundle builder", "Bundles are the fastest way to raise average order value. Ready-made kits for quick deciders, a build-your-own for people who like to choose, with tiered savings that nudge one more item.", null, "Shopify Bundles + automatic volume discounts."],
    ["Routine quiz", "Quizzes are one of the best converters in beauty: they turn 'I don't know what to buy' into a 3-product basket with 10% off the full set.", ["Three questions only, so completion stays high", "Answers can feed email segments for personalised follow-ups"], "Native section or Octane AI, synced to Klaviyo / Shopify Email."],
    ["Ingredient garden", "Ingredient-conscious buyers want to know what's inside. Hand-drawn botanicals tie back to the logo and explain each key ingredient in one line.", ["Claims are placeholders until we have the brand's test data"], null],
    ["Reviews & community", "Big rating and score breakdown first, then real-person reviews with photos, filterable by hair type and by professionals (which supports B2B). The Instagram grid brings the community into the store.", ["All names, quotes and numbers here are placeholders"], "Judge.me or Okendo with custom hair-type fields."],
    ["Our story", "Placed after the proof sections, the founder story builds loyalty once interest is there. Words light up as you scroll, which slows people down so the message lands.", ["Copy is a draft for the founder to personalise"], null],
    ["Wholesale hub", "Replaces 'email us for wholesale' with a self-serve path: who it's for, clear tier pricing, a margin calculator showing buyers their profit, and a short 3-step application.", ["'Switch to wholesale prices' sends pros straight into Business mode", "Free sample box option lowers the barrier"], "Shopify B2B: company accounts, price lists, Net 30 terms, quantity rules + a Shopify Forms application."],
    ["FAQ", "Separate tabs for shoppers and businesses handle the last objections (shipping, returns, minimums, terms), with a real-person help card.", null, null],
    ["Crown Club signup", "A bold full-width block turns visitors who aren't ready yet into subscribers with 15% off. The exit popup (?popup=1) makes the same offer.", null, "Shopify Email or Klaviyo welcome flow."],
    ["Footer", "Clear paths for shoppers, businesses and help, a giant wordmark to close on brand, and payment icons as a final trust signal.", null, null]
  ];
  if (params.get("notes") === "1") {
    document.body.classList.add("notes-on");
    const panel = $("#notes"), body = $("#notesBody");
    $$("[data-note]").forEach((s) => (s.dataset.noteLabel = "Why? " + (+s.dataset.note + 1)));
    const show = (n) => { const [t, p, l, s] = NOTES[n]; body.innerHTML = `<h3>${n + 1}. ${t}</h3><p>${p}</p>${l ? `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${s ? `<p class="shopify"><b>Shopify:</b> ${s}</p>` : ""}<div class="notes__nav"><button ${n ? "" : "disabled"} data-nn="${n - 1}">← Previous</button><button ${n < NOTES.length - 1 ? "" : "disabled"} data-nn="${n + 1}">Next →</button></div>`; panel.hidden = false; };
    body.addEventListener("click", (e) => { const b = e.target.closest("[data-nn]"); if (b) { const n = +b.dataset.nn; show(n); const s = $(`[data-note="${n}"]`); if (s) scrollToY(s.getBoundingClientRect().top + scrollY - hdr.offsetHeight); } });
    $("#notesClose").addEventListener("click", () => (panel.hidden = true));
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting && !panel.hidden) show(+en.target.dataset.note); }), { rootMargin: "-45% 0px -45% 0px" });
    $$("[data-note]").forEach((s) => io.observe(s));
    show(0);
  }

  /* =============== INIT =============== */
  setMode(mode, true);
  paint();
  fontsReady.then(() => { $$("[data-painted]").forEach((el) => { el.dataset.painted = ""; }); paint(); placePill(); railProg(); });

  /* =============== MOTION =============== */
  if (window.Lenis && !reduced) {
    window.lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: .95 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
  }
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero__frame img", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__bloom", { rotate: 25, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hcard", { y: -60, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    const rv = [".sec__head > *", ".mq__usp li", ".kit", ".build", ".tiers", ".apply", ".pro__who", ".faq__list .qa", ".ig__grid a", ".story__vals > div", ".rscore > *", ".acc__p", ".qcard", ".quiz__intro > *"];
    $$(rv.join(",")).forEach((el) => el.classList.add("rv-up"));
    ScrollTrigger.batch(".rv-up", { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 1.2, stagger: .08, ease: "expo.out", clearProps: "transform" }) });
    gsap.from(".pro__img1", { clipPath: "inset(100% 0 0 0 round 220px 220px 28px 28px)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".pro__imgs", start: "top 80%", once: true } });
    gsap.from(".pro__img2", { y: 80, opacity: 0, duration: 1.4, ease: "expo.out", delay: .3, scrollTrigger: { trigger: ".pro__imgs", start: "top 80%", once: true } });
    gsap.from(".story__art img", { scale: .6, rotate: -30, opacity: 0, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: ".story", start: "top 70%", once: true } });
    gsap.from(".garden__center", { scale: .7, opacity: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".garden__stage", start: "top 75%", once: true } });
    gsap.from(".bot", { scale: 0, opacity: 0, duration: 1.2, stagger: .1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".garden__stage", start: "top 70%", once: true } });
    gsap.from(".join__h", { y: 80, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".join", start: "top 75%", once: true } });
    gsap.from(".foot__word", { yPercent: 60, opacity: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".foot__word", start: "top 95%", once: true } });
    gsap.to(".mq__track", { x: () => -120, ease: "none", scrollTrigger: { trigger: ".mq", start: "top bottom", end: "bottom top", scrub: true } });
    $$("[data-count]").forEach((el) => { const end = +el.dataset.count, dec = +(el.dataset.dec || 0); ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: end, duration: 1.8, ease: "expo.out", onUpdate: () => (el.textContent = o.v.toFixed(dec)) }); } }); });
    addEventListener("load", () => ScrollTrigger.refresh());
  } else {
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
  }
})();
