/* Arshad Lab — home page interactions */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const fmt = (n) => Math.round(n).toLocaleString("en-US");
  const money = (n) => "$" + n.toFixed(2);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Data ---------------- */
  const PRODUCTS = [
    { id: "ignite", name: "IGNITE", type: "Pre-Performance", goal: "strength", c: "#C6FF1A", k: "#0A0A0B", price: 49, servings: 30, caffeine: 200, serving: "1 scoop (15.2 g)", slot: "AM",
      actives: [["L-Citrulline", 6000], ["Beta-Alanine", 3200], ["Creatine Monohydrate", 3000], ["Tart Cherry Extract", 480], ["Sodium", 250], ["Caffeine", 200]],
      other: "Citric acid, natural flavors, malic acid, silica, sucralose, beet root powder (color)." },
    { id: "formula01", name: "FORMULA 01", type: "Creatine Monohydrate", goal: "strength", c: "#F5F5F0", k: "#0A0A0B", price: 34, servings: 60, caffeine: 0, serving: "1 scoop (5 g)", slot: "AM",
      actives: [["Creatine Monohydrate", 5000]], other: "None. Unflavored — one ingredient." },
    { id: "nightshift", name: "NIGHTSHIFT", type: "Sleep Support", goal: "sleep", c: "#7C4DFF", k: "#F5F5F0", price: 44, servings: 30, caffeine: 0, serving: "1 scoop (6.1 g)", slot: "PM",
      actives: [["Glycine", 3000], ["Tart Cherry Extract", 480], ["Magnesium (bisglycinate)", 200], ["L-Theanine", 200]],
      other: "Natural berry flavor, citric acid, stevia leaf extract. Stimulant-free. No melatonin." },
    { id: "clearhead", name: "CLEARHEAD", type: "Focus Formula", goal: "focus", c: "#E4DBFF", k: "#0A0A0B", price: 46, servings: 30, caffeine: 100, serving: "2 capsules", slot: "AM",
      actives: [["Lion's Mane (fruiting body)", 500], ["L-Tyrosine", 500], ["Citicoline", 250], ["L-Theanine", 200], ["Caffeine", 100]],
      other: "Hypromellose (capsule), rice flour." },
    { id: "rebuild", name: "REBUILD", type: "EAA Recovery", goal: "recovery", c: "#2A2B30", k: "#C6FF1A", price: 52, servings: 30, caffeine: 0, serving: "1 scoop (12.4 g)", slot: "PM",
      actives: [["Essential Amino Acids", 9000], ["Tart Cherry Extract", 500], ["Sodium", 300], ["Potassium", 200]],
      other: "Citric acid, natural flavors, sunflower lecithin, stevia leaf extract." },
    { id: "hydra", name: "HYDRA", type: "Electrolyte Mix", goal: "recovery", c: "#A98BFF", k: "#0A0A0B", price: 29, servings: 30, caffeine: 0, serving: "1 stick (6 g)", slot: "AM",
      actives: [["Sodium", 500], ["Potassium", 200], ["Magnesium", 60]],
      other: "Citric acid, natural lemon-lime flavor, stevia leaf extract." },
  ];
  const EXTRAS = [
    { id: "shaker", name: "LAB SHAKER", type: "700 ml · Graduated", c: "#C6FF1A", k: "#0A0A0B", price: 14, extra: true },
    { id: "samples", name: "SAMPLE KIT", type: "6 single servings", c: "#7C4DFF", k: "#F5F5F0", price: 12, extra: true },
  ];
  const ALL = PRODUCTS.concat(EXTRAS);
  const byId = (id) => ALL.find((p) => p.id === id);
  const PAIRS = {
    ignite: [["formula01", "Pairs with IGNITE"], ["rebuild", "Post-session"]],
    formula01: [["ignite", "Pre-session"], ["hydra", "Daily hydration"]],
    nightshift: [["rebuild", "Evening recovery"], ["hydra", "Daytime pair"]],
    clearhead: [["nightshift", "Bookend your day"], ["hydra", "Hydrate + focus"]],
    rebuild: [["hydra", "Pairs with REBUILD"], ["formula01", "Daily creatine"]],
    hydra: [["rebuild", "Recovery pair"], ["ignite", "Pre-session"]],
  };

  const HERO = [
    { n: "Creatine Monohydrate", d: 3000, u: "mg", cat: "Performance", p: "Supports strength and power output in repeated high-intensity exercise.*", img: "ing-creatine", alt: "Close-up of white crystalline powder" },
    { n: "Tart Cherry Extract", d: 480, u: "mg", cat: "Botanical", p: "Montmorency cherry polyphenols that may help support post-training recovery.*", img: "ing-cherry", alt: "Tart cherries on stems" },
    { n: "L-Citrulline", d: 6000, u: "mg", cat: "Amino acid", p: "First identified in watermelon. Helps support blood flow and the training pump.*", img: "ing-melon", alt: "Watermelon wedge" },
    { n: "Caffeine", d: 200, u: "mg", cat: "Stimulant", p: "Helps increase alertness and perceived energy.*", img: "ing-coffee", alt: "Roasted coffee beans" },
    { n: "Cold Water", d: 400, u: "ml", cat: "Mix", p: "One scoop into 400 ml. 250 mg sodium helps replace electrolytes lost in sweat.*", img: "ing-water", alt: "Water splashing in a glass" },
  ];

  /* ---------------- Tub SVG ---------------- */
  let uidN = 0;
  function tubParts(p) {
    const u = "t" + uidN++;
    const big = p.name.length > 8 ? 42 : 52;
    const lid = `
      <defs><linearGradient id="l${u}" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0d"/><stop offset=".2" stop-color="#303136"/><stop offset=".45" stop-color="#16171a"/><stop offset=".85" stop-color="#0a0a0b"/><stop offset="1" stop-color="#202125"/></linearGradient></defs>
      <path d="M10 30 L10 54 Q150 92 290 54 L290 30 Z" fill="url(#l${u})"/>
      <path d="M10 30 L10 54 Q150 92 290 54 L290 30" fill="none" stroke="${p.c}" stroke-opacity=".35"/>
      <g stroke="#fff" stroke-opacity=".07" stroke-width="2">${Array.from({ length: 27 }, (_, i) => { const x = 22 + i * 10; const y2 = 54 + 18 * Math.sin((Math.PI * (x - 10)) / 280); return `<line x1="${x}" y1="${36 + 2 * Math.sin((Math.PI * (x - 10)) / 280)}" x2="${x}" y2="${y2.toFixed(1)}"/>`; }).join("")}</g>
      <ellipse cx="150" cy="30" rx="140" ry="24" fill="#1b1c20" stroke="${p.c}" stroke-opacity=".55" stroke-width="1.5"/>
      <ellipse cx="150" cy="30" rx="108" ry="17" fill="none" stroke="#33343a"/>
      <text x="150" y="36" text-anchor="middle" font-family="Big Shoulders Display, Impact, sans-serif" font-weight="900" font-size="17" letter-spacing="9" fill="${p.c}" transform="matrix(1 0 0 .7 0 10.8)">ARSHAD</text>`;
    const body = `
      <defs>
        <linearGradient id="b${u}" x1="0" x2="1"><stop offset="0" stop-color="#0a0a0b"/><stop offset=".16" stop-color="#2d2e33"/><stop offset=".4" stop-color="#141518"/><stop offset=".85" stop-color="#08080a"/><stop offset="1" stop-color="#1c1d21"/></linearGradient>
        <linearGradient id="s${u}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".18" stop-color="#000" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".22"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
        <clipPath id="c${u}"><path d="M14 24 Q150 52 286 24 L272 300 Q150 332 28 300 Z"/></clipPath>
      </defs>
      <path d="M14 24 Q150 52 286 24 L272 300 Q150 332 28 300 Z" fill="url(#b${u})"/>
      <g clip-path="url(#c${u})">
        <rect x="0" y="92" width="300" height="150" fill="${p.c}"/>
        <text x="150" y="128" text-anchor="middle" font-family="Big Shoulders Display, Impact, sans-serif" font-weight="800" font-size="15" letter-spacing="7" fill="${p.k}">ARSHAD LAB</text>
        <text x="150" y="${big > 45 ? 182 : 178}" text-anchor="middle" font-family="Big Shoulders Display, Impact, sans-serif" font-weight="900" font-size="${big}" fill="${p.k}">${p.name}</text>
        <text x="150" y="206" text-anchor="middle" font-family="Barlow, sans-serif" font-weight="600" font-size="10.5" letter-spacing="2.6" fill="${p.k}" opacity=".85">${p.type.toUpperCase()}</text>
        <text x="150" y="228" text-anchor="middle" font-family="Barlow, sans-serif" font-weight="500" font-size="8.5" letter-spacing="2" fill="${p.k}" opacity=".7">${p.servings ? p.servings + " SERVINGS · " : ""}0 BLENDS</text>
        <rect x="0" y="92" width="300" height="150" fill="url(#s${u})"/>
        <rect x="0" y="262" width="300" height="2" fill="${p.c}" opacity=".5"/>
        <rect x="0" y="0" width="300" height="340" fill="url(#s${u})" opacity=".5"/>
      </g>
      <g class="mouth"><ellipse cx="150" cy="24" rx="136" ry="21" fill="#050506" stroke="#2c2d31" stroke-width="2"/><ellipse cx="150" cy="31" rx="112" ry="13" fill="${p.c === "#2A2B30" ? "#C6FF1A" : p.c}" opacity=".9"/></g>`;
    return { lid, body };
  }
  const SNAP = {};
  function tubVis(p) {
    if (SNAP[p.id]) return `<img class="tubimg" src="${SNAP[p.id]}" alt="${p.name} ${p.type || ""} tub">`;
    return tubSVG(p);
  }
  function tubSVG(p) {
    if (p.id === "shaker") return `<svg viewBox="0 0 160 300"><path d="M30 60 L130 60 L118 286 Q80 298 42 286 Z" fill="#141518" stroke="#C6FF1A" stroke-opacity=".5"/><rect x="24" y="22" width="112" height="42" rx="10" fill="#C6FF1A"/><rect x="62" y="4" width="36" height="22" rx="6" fill="#9fd400"/>${[110, 150, 190, 230].map((y) => `<line x1="40" x2="62" y1="${y}" y2="${y}" stroke="#C6FF1A" stroke-width="2"/>`).join("")}<text x="80" y="268" text-anchor="middle" font-family="Big Shoulders Display" font-weight="900" font-size="22" fill="#C6FF1A">ARSHAD</text></svg>`;
    if (p.id === "samples") return `<svg viewBox="0 0 220 220"><rect x="10" y="40" width="200" height="150" rx="14" fill="#7C4DFF"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${24 + i * 30}" y="20" width="22" height="120" rx="4" fill="${["#C6FF1A", "#F5F5F0", "#A98BFF", "#E4DBFF", "#2A2B30", "#C6FF1A"][i]}" stroke="#0a0a0b"/>`).join("")}<rect x="10" y="110" width="200" height="80" rx="14" fill="#5a2ee0"/><text x="110" y="162" text-anchor="middle" font-family="Big Shoulders Display" font-weight="900" font-size="30" fill="#F5F5F0">SAMPLE KIT</text></svg>`;
    const t = tubParts(p);
    return `<svg viewBox="0 0 300 380" aria-hidden="true"><g>${t.lid}</g><g transform="translate(0 32)">${t.body.replace('class="mouth"', 'class="mouth" opacity="0"')}</g></svg>`;
  }

  /* ---------------- Count-up ---------------- */
  function countTo(el, to, dur = 1600, from) {
    const start = from != null ? from : parseFloat(el.dataset.cur || el.dataset.from || 0);
    if (reduce) { el.textContent = fmt(to); el.dataset.cur = to; return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(start + (to - start) * e);
      if (k < 1) requestAnimationFrame(step); else el.dataset.cur = to;
    };
    requestAnimationFrame(step);
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      countTo(el, parseFloat(el.dataset.to), 1800);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$(".numbers .count").forEach((el) => io.observe(el));

  /* ---------------- Heartbeat dividers ---------------- */
  const ECG = "M0 40 H470 l10 0 l7 -7 l7 7 l14 0 l6 8 l10 -46 l10 62 l8 -24 l12 0 l10 -10 l12 10 H700 l8 0 l5 -5 l5 5 l10 0 l5 6 l7 -30 l7 42 l6 -18 l8 0 l8 -7 l9 7 H1200";
  $$(".pulse").forEach((el, i) => {
    el.innerHTML = `<svg viewBox="0 0 1200 80" preserveAspectRatio="none"><path class="base" d="${ECG}"/><path class="beat" pathLength="1000" d="${ECG}"/><path class="beat beat--v" pathLength="1000" d="${ECG}"/></svg><span class="pulse__bpm">${[62, 74, 58, 81, 66][i % 5]} BPM</span>`;
  });

  /* ---------------- Products grid ---------------- */
  const grid = $("#products");
  grid.innerHTML = PRODUCTS.map((p) => {
    const glow = p.id === "rebuild" ? "rgba(198,255,26,.22)" : hexA(p.c, 0.28);
    const keys = p.actives.slice(0, 3).map(([n, d]) => `<span><b>${fmt(d)} mg</b> ${n.replace(/ \(.+\)/, "")}</span>`).join("");
    return `<article class="pcard" data-goal="${p.goal}" style="--c:${p.c === "#2A2B30" ? "#C6FF1A" : p.c};--k:${p.c === "#2A2B30" ? "#0A0A0B" : p.k};--glow:${glow}" tabindex="0">
      <div class="pcard__inner">
        <div class="pcard__face pcard__front">
          <div class="pcard__vis"><span class="pcard__tag">${p.goal}</span><span class="pcard__badge">${p.servings} servings</span><span class="pcard__slot" data-id="${p.id}">${tubSVG(p)}</span></div>
          <div class="pcard__info">
            <div class="pcard__row"><h3 class="pcard__name">${p.name}</h3><span class="pcard__price">$${p.price}</span></div>
            <p class="pcard__type">${p.type}${p.caffeine ? ` · ${p.caffeine} mg caffeine` : " · Stimulant-free"}</p>
            <div class="pcard__keys">${keys}</div>
            <button class="btn btn--lime btn--block" data-add="${p.id}">Add to cart</button>
          </div>
        </div>
        <div class="pcard__face pcard__back">
          <div class="facts">
            <h4>Supplement Facts</h4>
            <p class="serv">Serving size ${p.serving}<br>Servings per container ${p.servings}</p>
            <div class="th"><span>Amount per serving</span><span>%DV</span></div>
            <ul>${p.actives.map(([n, d]) => `<li><span>${n}</span><span><b>${fmt(d)} mg</b> ${dv(n, d)}</span></li>`).join("")}</ul>
            <p class="dagger">† Daily Value not established.</p>
            <p class="other"><b>Other ingredients:</b> ${p.other}</p>
          </div>
          <button class="btn btn--dark btn--block" data-add="${p.id}">Add ${p.name} — $${p.price}</button>
        </div>
      </div>
    </article>`;
  }).join("");
  function dv(n, d) {
    if (n === "Sodium") return Math.round((d / 2300) * 100) + "%";
    if (n === "Potassium") return Math.round((d / 4700) * 100) + "%";
    if (n.startsWith("Magnesium")) return Math.round((d / 420) * 100) + "%";
    return "†";
  }
  function hexA(hex, a) {
    const h = hex.replace("#", "");
    const n = parseInt(h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  $$(".pcard").forEach((c) => c.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    if (window.matchMedia("(hover: none)").matches) c.classList.toggle("is-flipped");
  }));
  $$(".filters .chip").forEach((b) => b.addEventListener("click", () => {
    $$(".filters .chip").forEach((x) => x.classList.toggle("is-on", x === b));
    const f = b.dataset.filter;
    $$(".pcard").forEach((c) => c.classList.toggle("is-hidden", f !== "all" && c.dataset.goal !== f));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  /* ---------------- Goal panes (touch) ---------------- */
  const panes = $("#panes");
  $$(".pane").forEach((p) => p.addEventListener("click", (e) => {
    if (e.target.closest("button,a")) return;
    const on = !p.classList.contains("is-active");
    $$(".pane").forEach((x) => x.classList.remove("is-active"));
    p.classList.toggle("is-active", on);
    panes.classList.toggle("has-active", on);
  }));

  /* ---------------- Cart ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  let cart = store.get("al_cart", []);
  let sub = store.get("al_sub", false);
  const cartEl = $("#cart");
  const FREE = 75;

  function addToCart(id, qty = 1, open = true) {
    const it = cart.find((x) => x.id === id);
    if (it) it.qty += qty; else cart.push({ id, qty });
    saveCart();
    const b = $("#cartOpen"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    if (open) openCart(); else toast(byId(id).name + " added");
  }
  function saveCart() { store.set("al_cart", cart); renderCart(); }
  function renderCart() {
    const count = cart.reduce((s, x) => s + x.qty, 0);
    $("#cartCount").textContent = count;
    $("#cartTitleCount").textContent = `(${count})`;
    cartEl.classList.toggle("is-empty", !cart.length);
    cartEl.classList.toggle("is-sub", sub);
    $("#subToggle").checked = sub;
    $("#cartItems").innerHTML = cart.map(({ id, qty }) => {
      const p = byId(id);
      const unit = sub && !p.extra ? p.price * 0.85 : p.price;
      const glow = hexA(p.c === "#2A2B30" ? "#C6FF1A" : p.c, 0.35);
      return `<li class="citem" style="--glow:${glow}">
        <div class="citem__img">${tubVis(p)}</div>
        <div><p class="citem__name">${p.name}</p><p class="citem__type">${p.type}${sub && !p.extra ? " · every 30 days" : ""}</p>
          <div class="qty"><button data-q="-1" data-id="${id}" aria-label="Decrease">−</button><span>${qty}</span><button data-q="1" data-id="${id}" aria-label="Increase">+</button></div></div>
        <div class="citem__right"><span class="citem__price">${sub && !p.extra ? `<s>$${(p.price * qty).toFixed(0)}</s>` : ""}${money(unit * qty)}</span><button class="citem__rm" data-rm="${id}">Remove</button></div>
      </li>`;
    }).join("");
    const subtotal = cart.reduce((s, x) => s + byId(x.id).price * x.qty, 0);
    const save = sub ? cart.reduce((s, x) => s + (byId(x.id).extra ? 0 : byId(x.id).price * 0.15 * x.qty), 0) : 0;
    const total = subtotal - save;
    $("#cartSub").textContent = money(subtotal);
    $("#cartSave").textContent = "−" + money(save);
    $("#cartTotal").textContent = money(total);
    $("#checkout").disabled = !cart.length;
    const left = Math.max(0, FREE - total);
    $("#shipMsg").innerHTML = left > 0 ? `You're <b>${money(left)}</b> away from free shipping` : `<b>Free US shipping unlocked</b> — nice stack.`;
    $("#shipBar").style.width = Math.min(100, (total / FREE) * 100) + "%";
    renderUpsell();
  }
  function renderUpsell() {
    const inCart = new Set(cart.map((x) => x.id));
    const picks = [];
    cart.forEach(({ id }) => (PAIRS[id] || []).forEach(([pid, why]) => { if (!inCart.has(pid) && !picks.find((p) => p.id === pid)) picks.push({ id: pid, why }); }));
    ["formula01", "ignite", "nightshift", "hydra"].forEach((pid) => { if (!inCart.has(pid) && !picks.find((p) => p.id === pid)) picks.push({ id: pid, why: "Best seller" }); });
    if (!inCart.has("shaker")) picks.splice(Math.min(picks.length, 1), 0, { id: "shaker", why: "Add-on" });
    const list = picks.slice(0, cart.length ? 4 : 4);
    $("#upsell").style.display = list.length ? "" : "none";
    $("#upsellRow").innerHTML = list.map(({ id, why }) => {
      const p = byId(id);
      const c = p.c === "#2A2B30" ? "#C6FF1A" : p.c;
      return `<div class="ucard" style="--c:${c};--glow:${hexA(c, 0.3)}">
        <div class="ucard__vis">${tubVis(p)}</div>
        <span class="ucard__why">${why}</span>
        <p class="ucard__name">${p.name}</p>
        <p class="ucard__meta">${p.actives ? fmt(p.actives[0][1]) + " mg " + p.actives[0][0].replace(/ \(.+\)/, "") : p.type}</p>
        <div class="ucard__row"><b>$${p.price}</b><button class="ucard__add" data-up="${id}" aria-label="Add ${p.name}">+</button></div>
      </div>`;
    }).join("");
  }
  let lenis;
  function openCart() {
    document.body.classList.add("cart-open");
    cartEl.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop();
    setTimeout(() => $("#cartClose").focus({ preventScroll: true }), 300);
  }
  function closeCart() {
    document.body.classList.remove("cart-open");
    cartEl.setAttribute("aria-hidden", "true");
    if (lenis) lenis.start();
  }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#scrim").addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
  cartEl.addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]"), up = e.target.closest("[data-up]"), cl = e.target.closest("[data-close]");
    if (q) { const it = cart.find((x) => x.id === q.dataset.id); it.qty += +q.dataset.q; if (it.qty < 1) cart = cart.filter((x) => x !== it); saveCart(); }
    if (rm) { cart = cart.filter((x) => x.id !== rm.dataset.rm); saveCart(); }
    if (up) { addToCart(up.dataset.up, 1, true); toast(byId(up.dataset.up).name + " added to your stack"); }
    if (cl) closeCart();
  });
  $("#subToggle").addEventListener("change", (e) => { sub = e.target.checked; store.set("al_sub", sub); renderCart(); });
  $("#checkout").addEventListener("click", () => toast("Demo checkout — connects to your store at launch"));
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]");
    if (a) { e.preventDefault(); addToCart(a.dataset.add); }
  });
  let tt;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("is-on");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2400);
  }
  renderCart();

  /* ---------------- Stack builder ---------------- */
  const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const LIDS = ["#C6FF1A", "#A98BFF", "#F5F5F0", "#C6FF1A", "#A98BFF", "#F5F5F0", "#7C4DFF"];
  const SB = PRODUCTS;
  let org = store.get("al_org", null) || DAYS.map(() => ({ AM: [], PM: [] }));
  let picked = null;
  const organizer = $("#organizer");
  const sbRoot = $(".sb");
  const pc = (p) => (p.c === "#2A2B30" ? "#4a4c55" : p.c);

  $("#sbChips").innerHTML = SB.map((p) => `<button class="pillchip" draggable="true" data-id="${p.id}" style="--c:${pc(p)}"><span class="pill"></span><span><b>${p.name}</b><small>Best ${p.slot}</small></span></button>`).join("");

  function renderOrg(flash) {
    organizer.innerHTML = DAYS.map((d, i) => `<div class="day"><div class="day__lid" style="--lc:${LIDS[i]}">${d}</div>${["AM", "PM"].map((s) => `
      <div class="cell" data-day="${i}" data-slot="${s}" role="gridcell" tabindex="0" aria-label="${d} ${s}: ${org[i][s].map((id) => byId(id).name).join(", ") || "empty"}"><span class="cell__slot">${s === "AM" ? "☀ AM" : "☾ PM"}</span>
        ${org[i][s].map((id, k) => `<span class="pill${flash && flash.d === i && flash.s === s && k === org[i][s].length - 1 ? " is-new" : ""}" style="--c:${pc(byId(id))}" data-k="${k}" title="Remove ${byId(id).name}"></span><span class="cell__name">${byId(id).name}</span>`).join("")}
      </div>`).join("")}</div>`).join("");
    computeRoutine();
    store.set("al_org", org);
  }
  function drop(id, d, s) {
    if (org[d][s].length >= 4) { hint("That compartment is full (max 4)."); return; }
    org[d][s].push(id);
    renderOrg({ d, s });
    const cell = $(`.cell[data-day="${d}"][data-slot="${s}"]`); cell && cell.classList.add("is-pop");
    const p = byId(id);
    if (p.caffeine && s === "PM") hint(`${p.name} has ${p.caffeine} mg caffeine — most people prefer it earlier in the day.`);
    else hint(`${p.name} → ${DAYS[d]} ${s}`);
  }
  function hint(t) { $("#sbHint").textContent = t; }

  $$(".pillchip").forEach((ch) => {
    ch.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", ch.dataset.id); e.dataTransfer.effectAllowed = "copy"; });
    ch.addEventListener("click", () => {
      picked = picked === ch.dataset.id ? null : ch.dataset.id;
      $$(".pillchip").forEach((x) => x.classList.toggle("is-sel", x.dataset.id === picked));
      sbRoot.classList.toggle("is-picking", !!picked);
      hint(picked ? `Now tap a compartment to drop ${byId(picked).name}.` : "Drag a formula onto a day.");
    });
  });
  organizer.addEventListener("dragover", (e) => { const c = e.target.closest(".cell"); if (!c) return; e.preventDefault(); $$(".cell.is-over").forEach((x) => x !== c && x.classList.remove("is-over")); c.classList.add("is-over"); });
  organizer.addEventListener("dragleave", (e) => { const c = e.target.closest(".cell"); if (c && !c.contains(e.relatedTarget)) c.classList.remove("is-over"); });
  organizer.addEventListener("drop", (e) => { const c = e.target.closest(".cell"); if (!c) return; e.preventDefault(); c.classList.remove("is-over"); const id = e.dataTransfer.getData("text/plain"); if (byId(id)) drop(id, +c.dataset.day, c.dataset.slot); });
  organizer.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill"), c = e.target.closest(".cell");
    if (!c) return;
    const d = +c.dataset.day, s = c.dataset.slot;
    if (pill && !picked) { const id = org[d][s][+pill.dataset.k]; org[d][s].splice(+pill.dataset.k, 1); renderOrg(); hint(`Removed ${byId(id).name} from ${DAYS[d]} ${s}.`); return; }
    if (picked) drop(picked, d, s);
  });
  organizer.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("cell") && picked) { e.preventDefault(); drop(picked, +e.target.dataset.day, e.target.dataset.slot); } });

  const PRESETS = {
    strength: { AM: ["formula01"], train: ["ignite"], PM: ["rebuild"] },
    sleep: { AM: [], PM: ["nightshift"] },
    focus: { AM: ["clearhead"], PM: [] },
    full: { AM: ["formula01", "clearhead"], train: ["ignite"], PM: ["nightshift"], rest: ["hydra"] },
  };
  $$("[data-preset]").forEach((b) => b.addEventListener("click", () => {
    const pr = PRESETS[b.dataset.preset];
    org = DAYS.map((_, i) => {
      const train = [0, 2, 4].includes(i); // Mon/Wed/Fri
      const AM = [...pr.AM]; const PM = [...pr.PM];
      if (pr.train && train) AM.unshift(...pr.train);
      if (b.dataset.preset === "full" && train) { const ci = AM.indexOf("clearhead"); if (ci > -1) AM.splice(ci, 1); }
      if (pr.rest && !train) AM.push(...pr.rest);
      if (b.dataset.preset === "strength" && !train) return { AM, PM: [] };
      return { AM, PM };
    });
    renderOrg();
    hint(`Loaded the ${b.textContent} preset — tweak any day.`);
  }));
  $("#sbClear").addEventListener("click", () => { org = DAYS.map(() => ({ AM: [], PM: [] })); renderOrg(); hint("Organizer cleared."); });
  $("#sbCopy").addEventListener("click", () => { const m = org[0]; org = DAYS.map(() => ({ AM: [...m.AM], PM: [...m.PM] })); renderOrg(); hint("Monday copied to every day."); });

  let routineUsed = [];
  function computeRoutine() {
    const counts = {}; const actives = {}; let peak = 0; const flags = [];
    let pmCaf = false;
    org.forEach((day) => {
      let caf = 0;
      ["AM", "PM"].forEach((s) => day[s].forEach((id) => {
        const p = byId(id);
        counts[id] = (counts[id] || 0) + 1;
        p.actives.forEach(([n, d]) => { const key = n.replace(/ \(.+\)/, ""); actives[key] = (actives[key] || 0) + d; });
        caf += p.caffeine;
        if (s === "PM" && p.caffeine) pmCaf = true;
      }));
      peak = Math.max(peak, caf);
    });
    const servings = Object.values(counts).reduce((a, b) => a + b, 0);
    let cost = 0;
    Object.entries(counts).forEach(([id, n]) => { const p = byId(id); cost += Math.ceil((n * 4.345) / p.servings) * p.price; });
    countTo($("#rtServ"), servings, 700);
    const costEl = $("#rtCost");
    const prevCost = +(costEl.dataset.v || 0); costEl.dataset.v = cost;
    animMoney(costEl, prevCost, cost);
    const sorted = Object.entries(actives).sort((a, b) => b[1] - a[1]).slice(0, 7);
    const ul = $("#rtActives");
    if (!sorted.length) ul.innerHTML = `<li class="rt-empty">Your totals appear here.</li>`;
    else {
      const prev = {}; $$("li[data-k]", ul).forEach((li) => (prev[li.dataset.k] = +li.dataset.v));
      ul.innerHTML = sorted.map(([n, v]) => `<li data-k="${n}" data-v="${v}"><span>${n}</span><b><span class="c">${fmt(prev[n] || 0)}</span> mg</b></li>`).join("");
      $$("li", ul).forEach((li) => countTo($(".c", li), +li.dataset.v, 900, prev[li.dataset.k] || 0));
    }
    $("#cafBar").style.width = Math.min(100, (peak / 600) * 100) + "%";
    $("#cafVal").textContent = peak + " mg";
    $(".caf").classList.toggle("is-hi", peak > 400);
    if (pmCaf) flags.push(["", "Caffeine is scheduled in a PM slot. Consider moving it to the morning or pre-training."]);
    if (peak > 400) flags.push(["", `Peak day hits ${peak} mg caffeine from this stack alone — above the 400 mg/day reference. Consider spacing formulas out.`]);
    if (counts.nightshift && org.some((d) => d.AM.includes("nightshift"))) flags.push(["", "NIGHTSHIFT is designed for your wind-down — PM is the usual slot."]);
    if (servings && !flags.length) flags.push(["ok", "Timing looks clean. Every dose is disclosed above."]);
    $("#rtFlags").innerHTML = flags.map(([c, t]) => `<li class="${c}">${t}</li>`).join("");
    $("#sbWeek").innerHTML = org.map((day, i) => {
      const ids = day.AM.concat(day.PM);
      const caf = ids.reduce((a, id) => a + byId(id).caffeine, 0);
      const mg = ids.reduce((a, id) => a + byId(id).actives.reduce((x, y) => x + y[1], 0), 0);
      return `<div class="wk"><b>${DAYS[i]}</b><span class="wk__bar"><i style="height:${Math.min(100, mg / 300)}%"></i></span><span>${(mg / 1000).toFixed(1)} g</span><small>${caf ? caf + " mg caf" : "no caf"}</small></div>`;
    }).join("");
    routineUsed = Object.keys(counts);
    $("#sbAdd").disabled = !routineUsed.length;
    $("#sbAdd").textContent = routineUsed.length ? `Add stack to cart (${routineUsed.length} formula${routineUsed.length > 1 ? "s" : ""})` : "Add stack to cart";
  }
  function animMoney(el, a, b) {
    if (reduce) { el.textContent = "$" + fmt(b); return; }
    const t0 = performance.now();
    const f = (t) => { const k = Math.min(1, (t - t0) / 800); el.textContent = "$" + fmt(a + (b - a) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  $("#sbAdd").addEventListener("click", () => {
    routineUsed.forEach((id) => { if (!cart.find((x) => x.id === id)) cart.push({ id, qty: 1 }); });
    saveCart(); openCart(); toast("Your stack is in the cart");
  });
  renderOrg();

  /* ---------------- Hero: exploded tub ---------------- */
  const hp = PRODUCTS[0];
  const ht = tubParts(hp);
  $("#tubLid").innerHTML = `<svg viewBox="0 0 300 90">${ht.lid}</svg>`;
  $("#tubBody").innerHTML = `<svg viewBox="0 0 300 340">${ht.body}</svg>`;
  const ingsEl = $("#ings");
  ingsEl.innerHTML = HERO.map((g, i) => `<div class="ing ${i < 3 ? "ing--l" : "ing--r"}" data-i="${i}">
    <span class="ing-photo"><img src="img/${g.img}.webp" alt="${g.alt}"></span>
    <div class="ing-card"><small>0${i + 1} / ${g.cat}</small><h4>${g.n}</h4><p class="dose"><span class="hc">0</span><small>${g.u}</small></p><p>${g.p}</p></div>
  </div>`).join("");

  /* ---------------- 3D renders ---------------- */
  const heroState = { lidY: 0, lidX: 0, lidRot: 0, lidTilt: 0, spin: 0 };
  let r3dStarted = false;
  async function start3D() {
    if (r3dStarted || !window.Arshad3D) return;
    r3dStarted = true;
    try {
      await window.Arshad3D.hero($("#heroTub"), PRODUCTS[0], heroState);
      for (const p of PRODUCTS) {
        SNAP[p.id] = await window.Arshad3D.snap(p);
        const slot = $(`.pcard__slot[data-id="${p.id}"]`);
        if (slot) slot.innerHTML = tubVis(p);
      }
      $("#ritualTubs").innerHTML = ["ignite", "nightshift", "formula01"].map((id) => `<img src="${SNAP[id]}" alt="">`).join("");
      renderCart();
    } catch (e) { console.warn("3D render unavailable", e); }
  }
  window.addEventListener("arshad3d", start3D);
  start3D();

  if (!window.gsap || !window.ScrollTrigger) {
    document.documentElement.classList.add("no-gsap");
    $$(".hc").forEach((el, i) => (el.textContent = fmt(HERO[i].d)));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const id = a.getAttribute("href"); if (id.length < 2) return;
      const t = $(id); if (!t) return; e.preventDefault(); closeCart(); lenis.scrollTo(t, { offset: -70 });
    }));
  }

  const stage = $("#exStage");
  const mobile = () => window.innerWidth < 761;
  // target positions, fractions of stage size relative to tub centre
  const DESK = [[-1, -0.28], [-1, 0.0], [-1, 0.28], [1, -0.2], [1, 0.12]];
  const MOB = [[-0.245, -0.1], [-0.245, 0.04], [-0.245, 0.18], [0.245, -0.1], [0.245, 0.04]];
  const ings = $$(".ing");
  gsap.set(ings, { xPercent: -50, yPercent: -50 });

  const tl = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    scrollTrigger: {
      trigger: "#explode",
      start: "top top+=75",
      end: () => "+=" + window.innerHeight * 2.4,
      scrub: 0.8,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (st) => { $("#scanPct").textContent = String(Math.round(st.progress * 100)).padStart(3, "0"); },
    },
  });
  // tub location at the start (desktop: right of copy) and during explode (centre)
  const tub = $("#heroTub");
  gsap.set(tub, { x: 0, y: () => (mobile() ? stage.clientHeight * 0.12 : stage.clientHeight * 0.06), scale: () => (mobile() ? 0.62 : 0.9), autoAlpha: 0 });

  tl.to("#exScroll", { autoAlpha: 0, duration: 0.1 }, 0)
    .to("#exCopy", { autoAlpha: 0, y: -60, duration: 0.3 }, 0)
    .to("#exPhoto", { scale: 1.12, autoAlpha: 0.08, duration: 0.5, ease: "power1.in" }, 0)
    .to(tub, { autoAlpha: 1, duration: 0.25 }, 0.12)
    .to(tub, { y: () => (mobile() ? -stage.clientHeight * 0.3 : stage.clientHeight * 0.02), scale: () => (mobile() ? 0.5 : 1), duration: 0.45 }, 0.12)
    .to(heroState, { spin: Math.PI * 2, duration: 1.1, ease: "power2.inOut" }, 0.15)
    .to(heroState, { lidY: 1.5, lidX: -0.35, lidRot: 0.28, lidTilt: 0.5, duration: 0.45, ease: "power3.out" }, 0.45)
    .to("#tubLid", { y: -150, rotation: -14, x: -30, duration: 0.45, ease: "power3.out" }, 0.45);

  ings.forEach((el, i) => {
    const at = 0.62 + i * 0.18;
    const card = $(".ing-card", el);
    tl.fromTo(el,
      { x: 0, y: () => (mobile() ? -stage.clientHeight * 0.36 : -stage.clientHeight * 0.12), scale: 0.15, opacity: 0, rotation: i % 2 ? 25 : -25 },
      { x: () => (mobile() ? MOB[i][0] * stage.clientWidth : DESK[i][0] * (stage.clientWidth / 2 - el.offsetWidth / 2 - (i === 1 ? 40 : 90))), y: () => (mobile() ? MOB[i][1] * stage.clientHeight : DESK[i][1] * stage.clientHeight), scale: 1, opacity: 1, rotation: 0, duration: 0.55, ease: "power3.out" }, at)
      .fromTo(card, { autoAlpha: 0, x: i < 3 ? -16 : 16 }, { autoAlpha: 1, x: 0, duration: 0.3 }, at + 0.25);
    const proxy = { v: 0 }; const hc = $(".hc", el);
    tl.to(proxy, { v: HERO[i].d, duration: 0.5, ease: "none", onUpdate: () => (hc.textContent = fmt(proxy.v)) }, at + 0.2);
  });
  tl.to(tub, { y: () => (mobile() ? -stage.clientHeight * 0.32 : -stage.clientHeight * 0.07), scale: () => (mobile() ? 0.46 : 0.82), duration: 0.4 }, 1.4)
    .fromTo("#exEnd", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 1.7)
    .to({}, { duration: 0.35 });

  // ex-end counter when it appears
  let endDone = false;
  tl.eventCallback("onUpdate", () => {
    if (!endDone && tl.progress() > 0.85) { endDone = true; countTo($("#exEnd .count"), 6, 800); }
  });


  // section reveals
  gsap.utils.toArray(".section-head, .step, .review, .num, .pcard, .sb > *, .ritual").forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
