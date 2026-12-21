/* =========================================================
   The Human of Color — CRO homepage concept (script)
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "");
  const money2 = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2);
  const params = new URLSearchParams(location.search);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) document.documentElement.classList.add("reduced");

  /* ---------------- PRODUCT DATA (placeholder range) ---------------- */
  const P = {
    "shampoo":   { name: "Moisture Rich Hydrating Shampoo", short: "Cleans without stripping", label: "Hydrating Shampoo", price: 18, size: "12 oz", pack: "bottle", c: "#6B1A2B", c2: "#F2A33A", tags: ["curly", "coily", "locs", "men"], badge: "", rating: 4.8, rev: 286, ing: "Aloe vera, African black soap, coconut-derived cleansers, panthenol.", step: "Cleanse" },
    "leave-in":  { name: "Shea & Baobab Leave-In Conditioner", short: "All-day softness & slip", label: "Leave-In Conditioner", price: 22, size: "8 oz", pack: "pump", c: "#F2A33A", c2: "#6B1A2B", tags: ["curly", "coily", "men"], badge: "Most loved", rating: 4.9, rev: 351, ing: "Shea butter, baobab oil, marshmallow root, glycerin.", step: "Hydrate" },
    "curl-cream":{ name: "Hibiscus Curl Defining Cream", short: "Defines 3A–4C, zero crunch", label: "Curl Defining Cream", price: 24, size: "8 oz", pack: "jar", c: "#E2552F", c2: "#FBF4EC", tags: ["curly", "coily"], badge: "Best seller", rating: 4.9, rev: 412, ing: "Hibiscus extract, shea butter, baobab oil, aloe, flaxseed gel.", step: "Define" },
    "mask":      { name: "Avocado Deep Repair Mask", short: "Weekly strength treatment", label: "Deep Repair Mask", price: 28, size: "8 oz", pack: "tub", c: "#6E7B2A", c2: "#F5E1D6", tags: ["curly", "coily", "locs"], badge: "New", rating: 4.8, rev: 97, ing: "Avocado oil, hydrolyzed quinoa protein, mango butter, honey.", step: "Repair" },
    "oil":       { name: "Rosemary & Mint Growth Oil", short: "Scalp-first growth support", label: "Growth Oil", price: 19, size: "2 oz", pack: "dropper", c: "#24533A", c2: "#F2A33A", tags: ["growth", "locs", "men"], badge: "Trending", rating: 4.9, rev: 538, ing: "Rosemary, peppermint, Jamaican black castor oil, jojoba.", step: "Nourish" },
    "serum":     { name: "Soothing Scalp Serum", short: "Calms itch & flakes", label: "Scalp Serum", price: 26, size: "2 oz", pack: "dropper", c: "#B03A6E", c2: "#FBF4EC", tags: ["growth", "locs"], badge: "", rating: 4.7, rev: 144, ing: "Tea tree, niacinamide, aloe, chamomile.", step: "Soothe" },
    "edge":      { name: "Silk Hold Edge Control", short: "Sleek edges, no flakes", label: "Edge Control", price: 14, size: "2.5 oz", pack: "mini", c: "#4A1D3F", c2: "#F2A33A", tags: ["growth", "coily"], badge: "", rating: 4.8, rev: 220, ing: "Castor oil, beeswax, flaxseed, vitamin E.", step: "Style" },
    "butter":    { name: "Whipped Mango Hair Butter", short: "Seals moisture for 4C", label: "Mango Hair Butter", price: 20, size: "6 oz", pack: "jar", c: "#D9822B", c2: "#4A1D3F", tags: ["coily", "locs", "men"], badge: "", rating: 4.8, rev: 176, ing: "Mango butter, shea butter, avocado oil, aloe.", step: "Seal" },
    "mist":      { name: "Locs Refresh Mist", short: "Light, no build-up", label: "Locs Refresh Mist", price: 16, size: "8 oz", pack: "spray", c: "#2F7A86", c2: "#FBF4EC", tags: ["locs", "men"], badge: "", rating: 4.7, rev: 88, ing: "Rose water, aloe, peppermint, vegetable glycerin.", step: "Refresh" },
    "bonnet":    { name: "Satin-Lined Bonnet", short: "Protects your style overnight", label: "Satin Bonnet", price: 16, size: "One size", pack: "bonnet", c: "#6B1A2B", c2: "#F2A33A", tags: ["acc"], badge: "", rating: 4.9, rev: 203, ing: "Double-layer satin, soft adjustable band.", step: "Protect" },
    "brush":     { name: "Flex Detangling Brush", short: "Glides through 4C knots", label: "Detangling Brush", price: 12, size: "", pack: "brush", c: "#F2A33A", c2: "#6B1A2B", tags: ["acc"], badge: "", rating: 4.8, rev: 167, ing: "Flexible vented bristles, non-slip handle.", step: "Detangle" },
    "pillow":    { name: "Satin Pillowcase", short: "Less frizz, less breakage", label: "Satin Pillowcase", price: 22, size: "Standard", pack: "pillow", c: "#E9B9A8", c2: "#6B1A2B", tags: ["acc"], badge: "", rating: 4.8, rev: 95, ing: "Silky satin weave, hidden zip.", step: "Protect" },
    "kit-washday": { name: "Wash Day Ritual Kit", short: "Shampoo + Leave-In + Curl Cream", label: "Wash Day Kit", price: 54, compare: 64, size: "3 full sizes", pack: "kit", items: ["shampoo", "leave-in", "curl-cream"], c: "#6B1A2B", tags: [], kit: true, rating: 4.9, rev: 189, ing: "Hydrating Shampoo, Leave-In Conditioner, Curl Defining Cream." },
    "kit-growth":  { name: "Growth & Edges Kit", short: "Growth Oil + Scalp Serum + Edge Control", label: "Growth Kit", price: 49, compare: 59, size: "3 full sizes", pack: "kit2", items: ["oil", "serum", "edge"], c: "#24533A", tags: [], kit: true, rating: 4.8, rev: 121, ing: "Growth Oil, Scalp Serum, Edge Control." }
  };
  const SHOP = ["curl-cream", "leave-in", "oil", "shampoo", "butter", "mask", "edge", "serum", "mist", "bonnet", "brush", "pillow"];

  /* ---------------- PACKAGING SVG ---------------- */
  let gid = 0;
  const label = (x, y, w, h, p, fs = 13) => {
    const short = p.label || p.name;
    const words = short.split(" ");
    const mid = Math.ceil(words.length / 2);
    const l1 = words.slice(0, mid).join(" "), l2 = words.slice(mid).join(" ");
    const cx = x + w / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FFFBF6" opacity=".96"/>
      <image href="../images/logo-sm.png" x="${cx - 14}" y="${y + 6}" width="28" height="28"/>
      <text x="${cx}" y="${y + 44}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="5.4" font-weight="800" letter-spacing="1.4" fill="#6B1A2B">THE HUMAN OF COLOR</text>
      <text x="${cx}" y="${y + 44 + fs + 3}" text-anchor="middle" font-family="Fraunces,serif" font-size="${fs}" fill="#1E1114">${l1}</text>
      ${l2 ? `<text x="${cx}" y="${y + 44 + fs * 2 + 5}" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-size="${fs}" fill="#1E1114">${l2}</text>` : ""}
      ${p.size ? `<text x="${cx}" y="${y + h - 8}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="6" font-weight="700" fill="#86716F">${p.size}</text>` : ""}`;
  };
  const shine = (id) => `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".18" stop-color="#fff" stop-opacity=".38"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>`;
  const shadow = (cx, y, rx) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="7" fill="#3E0D18" opacity=".16"/>`;

  function packSVG(id, opts = {}) {
    const p = P[id]; if (!p) return "";
    const g = "s" + ++gid;
    let body = "";
    switch (p.pack) {
      case "bottle":
        body = `${shadow(100, 232, 50)}<rect x="78" y="22" width="44" height="40" rx="8" fill="${p.c2}"/><rect x="74" y="54" width="52" height="12" rx="4" fill="${p.c2}" opacity=".85"/>
        <rect x="56" y="62" width="88" height="168" rx="30" fill="${p.c}"/><rect x="56" y="62" width="88" height="168" rx="30" fill="url(#${g})"/>${label(66, 100, 68, 104, p, 11)}`; break;
      case "pump":
        body = `${shadow(100, 232, 48)}<path d="M96 30h30v10h-30z" fill="#1E1114"/><rect x="92" y="26" width="10" height="34" rx="3" fill="#1E1114"/><rect x="84" y="56" width="32" height="18" rx="5" fill="#1E1114"/>
        <rect x="58" y="72" width="84" height="158" rx="26" fill="${p.c}"/><rect x="58" y="72" width="84" height="158" rx="26" fill="url(#${g})"/>${label(67, 104, 66, 104, p, 10.5)}`; break;
      case "spray":
        body = `${shadow(100, 232, 46)}<path d="M84 34h36l10 8h-46z" fill="#FFFBF6"/><rect x="84" y="30" width="30" height="34" rx="6" fill="#FFFBF6" stroke="#ddd"/><rect x="86" y="62" width="28" height="12" rx="4" fill="#FFFBF6"/>
        <rect x="60" y="72" width="80" height="158" rx="22" fill="${p.c}"/><rect x="60" y="72" width="80" height="158" rx="22" fill="url(#${g})"/>${label(68, 104, 64, 104, p, 10.5)}`; break;
      case "jar":
        body = `${shadow(100, 226, 70)}<rect x="30" y="92" width="140" height="34" rx="10" fill="${p.c2 === "#FBF4EC" ? "#3E0D18" : p.c2}"/><rect x="30" y="92" width="140" height="34" rx="10" fill="url(#${g})"/>
        <rect x="36" y="122" width="128" height="100" rx="18" fill="${p.c}"/><rect x="36" y="122" width="128" height="100" rx="18" fill="url(#${g})"/>${label(54, 128, 92, 88, p, 10.5)}`; break;
      case "tub":
        body = `${shadow(100, 226, 76)}<rect x="24" y="104" width="152" height="28" rx="10" fill="#FFFBF6" stroke="${p.c}" stroke-width="2"/>
        <path d="M30 128h140l-8 92a8 8 0 0 1-8 7H46a8 8 0 0 1-8-7z" fill="${p.c}"/><path d="M30 128h140l-8 92a8 8 0 0 1-8 7H46a8 8 0 0 1-8-7z" fill="url(#${g})"/>${label(56, 136, 88, 82, p, 10)}`; break;
      case "mini":
        body = `${shadow(100, 220, 62)}<rect x="38" y="120" width="124" height="28" rx="10" fill="${p.c2}"/><rect x="42" y="144" width="116" height="74" rx="16" fill="${p.c}"/><rect x="42" y="144" width="116" height="74" rx="16" fill="url(#${g})"/>
        <rect x="58" y="150" width="84" height="62" rx="8" fill="#FFFBF6"/><image href="../images/logo-sm.png" x="66" y="156" width="20" height="20"/><text x="90" y="170" font-family="Fraunces,serif" font-size="10" fill="#1E1114">Edge</text><text x="66" y="190" font-family="Fraunces,serif" font-style="italic" font-size="10" fill="#1E1114">Control</text><text x="66" y="204" font-family="Manrope" font-size="6" font-weight="700" fill="#86716F">${p.size}</text>`; break;
      case "dropper":
        body = `${shadow(100, 232, 40)}<ellipse cx="100" cy="40" rx="15" ry="20" fill="#1E1114"/><rect x="84" y="52" width="32" height="34" rx="5" fill="${p.c2 === "#FBF4EC" ? "#C9A15A" : "#C9A15A"}"/><rect x="84" y="52" width="32" height="34" rx="5" fill="url(#${g})"/>
        <rect x="64" y="84" width="72" height="146" rx="18" fill="${p.c}"/><rect x="64" y="84" width="72" height="146" rx="18" fill="url(#${g})"/>${label(70, 112, 60, 100, p, 10)}`; break;
      case "bonnet":
        body = `${shadow(100, 214, 80)}<path d="M22 170c0-70 36-112 78-112s78 42 78 112z" fill="${p.c}"/><path d="M22 170c0-70 36-112 78-112s78 42 78 112z" fill="url(#${g})"/>
        <path d="M18 168h164a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6v-18a6 6 0 0 1 6-6z" fill="${p.c2}"/><path d="M60 100c20-18 60-18 80 0" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linecap="round"/><image href="../images/logo-sm.png" x="84" y="112" width="32" height="32"/>`; break;
      case "brush":
        body = `${shadow(100, 226, 60)}<rect x="88" y="126" width="24" height="98" rx="12" fill="${p.c2}"/><rect x="50" y="28" width="100" height="114" rx="44" fill="${p.c}"/><rect x="50" y="28" width="100" height="114" rx="44" fill="url(#${g})"/>
        ${Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<circle cx="${70 + c * 20}" cy="${50 + r * 18}" r="4" fill="#1E1114" opacity=".75"/>`).join("")).join("")}`; break;
      case "pillow":
        body = `${shadow(100, 214, 84)}<path d="M20 92q80-16 160 0v96q-80 16-160 0z" fill="${p.c}"/><path d="M20 92q80-16 160 0v96q-80 16-160 0z" fill="url(#${g})"/><path d="M40 120q60-12 120 0M40 160q60 12 120 0" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/>
        <rect x="74" y="122" width="52" height="34" rx="6" fill="#FFFBF6"/><image href="../images/logo-sm.png" x="88" y="124" width="24" height="24"/>`; break;
      case "kit": case "kit2": {
        const it = p.items;
        const one = (i, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${packInner(it[i])}</g>`;
        body = `<rect x="6" y="150" width="188" height="80" rx="14" fill="${p.c}"/><rect x="6" y="150" width="188" height="80" rx="14" fill="url(#${g})"/><text x="100" y="206" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-size="17" fill="#FBF4EC">${p.label}</text>
        ${one(0, -2, 52, .55)}${one(2, 92, 52, .55)}${one(1, 40, 14, .6)}`;
        break;
      }
    }
    return `<svg viewBox="0 0 200 240" role="img" aria-label="${p.name}"><defs>${shine(g)}</defs>${body}</svg>`;
  }
  // inner (without wrapping svg) for kits
  function packInner(id) { return packSVG(id).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""); }
  function paintPacks(root = document) {
    $$("[data-pack]", root).forEach((el) => { if (!el.dataset.painted) { el.innerHTML = packSVG(el.dataset.pack === "kit" ? "kit-washday" : el.dataset.pack === "kit2" ? "kit-growth" : el.dataset.pack); el.dataset.painted = 1; } });
  }

  /* ---------------- MODE (Personal / Business) ---------------- */
  const TIERS = [{ min: 144, pct: .5 }, { min: 48, pct: .45 }, { min: 0, pct: .4 }];
  let mode = localStorage.getItem("hoc-mode") || (params.get("mode") === "business" ? "business" : "personal");
  if (params.get("mode")) mode = params.get("mode") === "business" ? "business" : "personal";
  const isB2B = () => mode === "business";
  const tierFor = (units) => TIERS.find((t) => units >= t.min);

  function placePill() {
    $$(".mode").forEach((g) => {
      const on = $(".mode__btn.is-on", g), pill = $(".mode__pill", g);
      if (!on || !pill || !on.offsetWidth) return;
      pill.style.setProperty("--pw", on.offsetWidth + "px");
      pill.style.setProperty("--px", on.offsetLeft - 4 + "px");
    });
  }
  function setMode(m, silent) {
    mode = m; localStorage.setItem("hoc-mode", m);
    document.body.classList.toggle("is-b2b", m === "business");
    $$(".mode__btn").forEach((b) => b.classList.toggle("is-on", b.dataset.mode === m));
    placePill(); renderProducts(); updatePrices(); renderCart();
    if (!silent) toast(m === "business" ? "Business pricing on · wholesale prices shown" : "Personal shopping · retail prices shown");
  }
  $$(".mode__btn").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));
  window.addEventListener("resize", placePill);

  /* price display helper */
  function unitPrice(id) {
    const p = P[id];
    return isB2B() ? p.price * (1 - TIERS[2].pct) : p.price;
  }
  function updatePrices() {
    $$(".price-js").forEach((el) => {
      const id = el.dataset.id; if (!P[id]) return;
      el.textContent = isB2B() ? money2(unitPrice(id)) + "/unit" : money(P[id].price);
    });
  }

  /* ---------------- ANNOUNCEMENT ---------------- */
  (() => {
    const ps = $$(".announce__track p"); let i = 0, t;
    const go = (d) => {
      const cur = ps[i]; cur.classList.remove("is-on"); cur.classList.add("is-out");
      setTimeout(() => cur.classList.remove("is-out"), 500);
      i = (i + d + ps.length) % ps.length; ps[i].classList.add("is-on");
    };
    const loop = () => { clearInterval(t); t = setInterval(() => go(1), 4500); };
    $$(".announce__arrow").forEach((b) => b.addEventListener("click", () => { go(+b.dataset.dir); loop(); }));
    loop();
  })();

  /* ---------------- HEADER ---------------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const megaBtn = $(".nav__item--mega .nav__link");
  megaBtn.addEventListener("click", () => {
    const item = megaBtn.parentElement; const open = item.classList.toggle("is-open");
    megaBtn.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".nav__item--mega")) { $(".nav__item--mega").classList.remove("is-open"); megaBtn.setAttribute("aria-expanded", false); } });
  $$(".mega a").forEach((a) => a.addEventListener("click", () => $(".nav__item--mega").classList.remove("is-open")));

  // mobile menu
  const menu = $("#menu");
  $("#burger").addEventListener("click", () => { menu.hidden = false; requestAnimationFrame(placePill); });
  $("#menuClose").addEventListener("click", () => { menu.hidden = true; });
  menu.addEventListener("click", (e) => { if (e.target === menu || e.target.tagName === "A") menu.hidden = true; if (e.target.closest(".mode__btn")) setTimeout(() => (menu.hidden = true), 450); });

  // search
  const search = $("#search"), sIn = $("#searchInput"), sRes = $("#searchResults");
  const openSearch = () => { search.hidden = false; setTimeout(() => sIn.focus(), 50); runSearch(""); };
  const closeSearch = () => { search.hidden = true; };
  $("#searchBtn").addEventListener("click", () => (search.hidden ? openSearch() : closeSearch()));
  $("#searchClose").addEventListener("click", closeSearch);
  function runSearch(q) {
    q = q.trim().toLowerCase();
    if (q.includes("wholesale") || q.includes("bulk") || q.includes("salon")) {
      sRes.innerHTML = `<a class="sres" href="#wholesale"><span class="sres__art" data-pack="kit"></span><span><b>Wholesale &amp; bulk ordering</b><small>Volume pricing up to 50% off →</small></span></a>`;
      paintPacks(sRes); sRes.querySelector("a").addEventListener("click", closeSearch); return;
    }
    const hits = Object.keys(P).filter((id) => { const p = P[id]; return !q || (p.name + " " + p.short + " " + p.tags.join(" ") + " " + p.ing + (p.tags.includes("coily") ? " 4c 4a 4b" : "") + (p.tags.includes("curly") ? " 3a 3b 3c" : "")).toLowerCase().includes(q); }).slice(0, 6);
    sRes.innerHTML = hits.length ? hits.map((id) => `<button class="sres" data-qv="${id}"><span class="sres__art" data-pack="${id}"></span><span><b>${P[id].name}</b><small>${isB2B() ? money2(unitPrice(id)) + "/unit" : money(P[id].price)} · ★ ${P[id].rating}</small></span></button>`).join("") : `<p class="muted">No matches. Try “curl cream” or “4C”.</p>`;
    paintPacks(sRes);
  }
  sIn.addEventListener("input", () => runSearch(sIn.value));
  $$(".search__chips button").forEach((b) => b.addEventListener("click", () => { sIn.value = b.textContent; runSearch(b.textContent); }));
  sRes.addEventListener("click", (e) => { const b = e.target.closest("[data-qv]"); if (b) { closeSearch(); openQV(b.dataset.qv); } });

  /* ---------------- PRODUCTS GRID ---------------- */
  const grid = $("#products");
  let activeTab = "all";
  const wish = new Set(JSON.parse(localStorage.getItem("hoc-wish") || "[]"));
  const tagName = { curly: "3A–3C", coily: "4A–4C", locs: "Locs", growth: "Growth", men: "Men", acc: "Accessory" };
  function renderProducts() {
    grid.innerHTML = SHOP.map((id) => {
      const p = P[id];
      const b2b = isB2B();
      const priceHTML = b2b
        ? `<span class="card__price">${money2(unitPrice(id))}<small>per unit · MSRP ${money(p.price)} · case of 12</small></span>`
        : `<span class="card__price">${money(p.price)}<small>${p.size || "&nbsp;"}</small></span>`;
      const bcls = p.badge === "New" ? "card__badge--new" : p.badge === "Trending" ? "card__badge--hot" : "";
      return `<article class="card" data-tags="${p.tags.join(" ")}">
        <div class="card__media">
          ${p.badge ? `<span class="card__badge ${bcls}">${p.badge}</span>` : ""}
          <button class="card__wish ${wish.has(id) ? "is-on" : ""}" data-wish="${id}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
          <div class="card__pack" data-pack="${id}"></div>
          <button class="card__qv" data-qv="${id}">Quick view</button>
        </div>
        <div class="card__body">
          <span class="card__meta"><span class="stars sm">★★★★★</span> ${p.rating} (${p.rev})</span>
          <h3 class="card__name">${p.name}</h3>
          <p class="card__short">${p.short}</p>
          <div class="card__tags">${p.tags.slice(0, 3).map((t) => `<span>${tagName[t]}</span>`).join("")}</div>
          <div class="card__foot">${priceHTML}<button class="card__add" data-add="${id}">${b2b ? "+ Case" : "+ Add"}</button></div>
        </div>
      </article>`;
    }).join("");
    paintPacks(grid); filterProducts(activeTab, true);
  }
  function filterProducts(tab, instant) {
    activeTab = tab;
    $$("#prodTabs button").forEach((b) => b.classList.toggle("is-on", b.dataset.tab === tab));
    const cards = $$(".card", grid);
    cards.forEach((c) => c.classList.toggle("is-hidden", tab !== "all" && !c.dataset.tags.split(" ").includes(tab)));
    if (!instant && window.gsap && !reduced) gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hidden")), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .05, ease: "power3.out" });
  }
  $$("#prodTabs button").forEach((b) => b.addEventListener("click", () => filterProducts(b.dataset.tab)));
  $$(".type").forEach((t) => t.addEventListener("click", () => { const f = t.dataset.filter; filterProducts(f === "men" ? "men" : f === "locs" ? "locs" : f); }));
  grid.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wish]");
    if (w) { const id = w.dataset.wish; wish.has(id) ? wish.delete(id) : wish.add(id); w.classList.toggle("is-on"); localStorage.setItem("hoc-wish", JSON.stringify([...wish])); toast(wish.has(id) ? "Saved to your wishlist ♥" : "Removed from wishlist"); return; }
    const q = e.target.closest("[data-qv]"); if (q) openQV(q.dataset.qv);
  });

  /* ---------------- QUICK VIEW ---------------- */
  const qv = $("#qv"); let qvQty = 1, qvLast;
  function openQV(id) {
    const p = P[id]; qvQty = isB2B() ? 12 : 1; qvLast = document.activeElement;
    $("#qvArt").innerHTML = `<div data-pack="${id}" style="height:100%"></div>`; paintPacks($("#qvArt"));
    $("#qvCopy").innerHTML = `
      <span class="card__meta"><span class="stars sm">★★★★★</span> ${p.rating} · ${p.rev} reviews</span>
      <h3 id="qvTitle">${p.name}</h3>
      <p class="card__short">${p.short}. ${p.size ? p.size + "." : ""}</p>
      <div class="card__tags">${p.tags.map((t) => `<span>${tagName[t]}</span>`).join("")}</div>
      <p class="card__price" style="font-size:1.5rem">${isB2B() ? money2(unitPrice(id)) + " <small>per unit · MSRP " + money(p.price) + "</small>" : money(p.price)}</p>
      <div class="qv__ing"><b>Key ingredients:</b> ${p.ing}</div>
      <div class="qv__row"><div class="qv__qty"><button data-q="-1" aria-label="Less">−</button><span id="qvQ">${qvQty}</span><button data-q="1" aria-label="More">+</button></div>
      <button class="btn btn--primary" style="flex:1" id="qvAdd">Add to bag</button></div>
      <p class="muted small" style="margin-top:12px">Free shipping $50+ · 30-day happy hair promise</p>`;
    qv.hidden = false; $("#qvClose").focus();
    $("#qvCopy").onclick = (e) => {
      const b = e.target.closest("[data-q]");
      if (b) { const step = isB2B() ? 12 : 1; qvQty = Math.max(step, qvQty + +b.dataset.q * step); $("#qvQ").textContent = qvQty; }
      if (e.target.closest("#qvAdd")) { addToCart(id, qvQty); closeQV(); }
    };
  }
  const closeQV = () => { qv.hidden = true; qvLast && qvLast.focus && qvLast.focus(); };
  $("#qvClose").addEventListener("click", closeQV);
  qv.addEventListener("click", (e) => { if (e.target === qv) closeQV(); });

  /* ---------------- CART ---------------- */
  let cart = JSON.parse(localStorage.getItem("hoc-cart") || "[]");
  const cartEl = $("#cart"), overlay = $("#cartOverlay");
  const save = () => localStorage.setItem("hoc-cart", JSON.stringify(cart));
  const units = () => cart.reduce((s, l) => s + l.qty * (P[l.id].kit ? 3 : 1), 0);

  function linePrice(l) {
    const p = P[l.id];
    if (isB2B()) { const t = tierFor(units()); return { unit: p.price * (1 - t.pct), compare: p.price }; }
    if (l.pct) return { unit: p.price * (1 - l.pct), compare: p.price };
    return { unit: p.price, compare: p.compare || null };
  }
  function totals() {
    let sub = 0, save = 0;
    cart.forEach((l) => { const { unit, compare } = linePrice(l); sub += unit * l.qty; if (compare) save += (compare - unit) * l.qty; });
    if ($("#optGift").checked && cart.length) sub += 4;
    return { sub, save };
  }
  function addToCart(id, qty, opts = {}) {
    if (qty == null) qty = isB2B() ? 12 : 1;
    const key = id + (opts.pct ? "-b" + opts.pct : "");
    const ex = cart.find((l) => l.key === key);
    ex ? (ex.qty += qty) : cart.push({ key, id, qty, pct: opts.pct || 0, tag: opts.tag || "" });
    save(); renderCart(); bump();
    if (!opts.silent) openCart();
  }
  function bump() { const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  let lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    overlay.hidden = false; cartEl.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; window.lenis && lenis.stop();
    setTimeout(() => $("#cartClose").focus(), 300);
    $("#stickyBar").classList.remove("is-on");
  }
  function closeCart() {
    overlay.hidden = true; cartEl.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; window.lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!qv.hidden) return closeQV();
    if (!$("#exit").hidden) return ($("#exit").hidden = true);
    if (cartEl.classList.contains("is-open")) return closeCart();
    if (!search.hidden) return closeSearch();
    if (!menu.hidden) menu.hidden = true;
  });
  $("#optGift").addEventListener("change", renderCart);
  $("#optNet").addEventListener("change", renderCart);

  // complementary map for smart upsells
  const PAIRS = {
    "shampoo": ["leave-in", "curl-cream", "mask"], "leave-in": ["curl-cream", "bonnet", "shampoo"], "curl-cream": ["leave-in", "bonnet", "brush"],
    "mask": ["shampoo", "leave-in", "pillow"], "oil": ["serum", "edge", "bonnet"], "serum": ["oil", "shampoo"], "edge": ["oil", "bonnet", "brush"],
    "butter": ["leave-in", "bonnet", "pillow"], "mist": ["oil", "bonnet"], "bonnet": ["pillow", "curl-cream"], "brush": ["leave-in", "curl-cream"], "pillow": ["bonnet", "mask"],
    "kit-washday": ["bonnet", "mask", "brush"], "kit-growth": ["bonnet", "shampoo"]
  };
  const WHY = { "bonnet": "Protects your results", "pillow": "Less overnight frizz", "brush": "Pairs with any styler", "leave-in": "Step 2 of your routine", "curl-cream": "Customers also bought", "mask": "Weekly boost", "shampoo": "Start your wash day", "serum": "Completes scalp care", "oil": "Most re-ordered", "edge": "Finish the look" };
  function upsellIds() {
    const inCart = new Set(cart.map((l) => l.id));
    cart.forEach((l) => P[l.id].items && P[l.id].items.forEach((i) => inCart.add(i)));
    const scores = {};
    cart.forEach((l, i) => (PAIRS[l.id] || []).forEach((u, j) => { if (!inCart.has(u)) scores[u] = (scores[u] || 0) + (10 - j) + i; }));
    let list = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
    ["curl-cream", "leave-in", "oil", "bonnet", "edge", "brush"].forEach((d) => { if (!inCart.has(d) && !list.includes(d)) list.push(d); });
    return list.slice(0, 6);
  }

  function renderCart() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    $("#cartCount").textContent = n; $("#cartHeadCount").textContent = `(${n})`;
    const { sub, save: saved } = totals();
    const b2b = isB2B();

    // progress
    const prog = $("#cartProgress");
    if (b2b) {
      const u = units(); const max = 144;
      const t = tierFor(u); const next = TIERS.slice().reverse().find((x) => x.min > u);
      const msg = u < 12 ? `Add <b>${12 - u} more units</b> to reach the 12-unit wholesale minimum`
        : next ? `<b>${Math.round(t.pct * 100)}% off</b> unlocked · add <b>${next.min - u} units</b> for <b>${Math.round(next.pct * 100)}% off</b>` : `🎉 Top tier unlocked: <b>50% off</b> everything`;
      prog.innerHTML = `<p class="cp__msg">${msg}</p><div class="cp__bar"><div class="cp__fill" style="width:${Math.min(100, (u / max) * 100)}%"></div>
        ${[12, 48, 144].map((m) => `<span class="cp__mile ${u >= m ? "is-hit" : ""}" style="left:${(m / max) * 100}%">${u >= m ? "✓" : ""}</span>`).join("")}</div>
        <div class="cp__labels"><span style="left:${(12 / max) * 100}%">40%</span><span style="left:${(48 / max) * 100}%">45%</span><span style="left:100%">50%</span></div>`;
    } else {
      const goals = [{ at: 50, l: "Free shipping", i: "🚚" }, { at: 75, l: "Free satin scrunchie", i: "🎁" }];
      const max = 75; const next = goals.find((g) => sub < g.at);
      const msg = !cart.length ? `Free shipping on orders <b>$50+</b>` : next ? `You're <b>${money2(next.at - sub)}</b> away from <b>${next.l.toLowerCase()}</b>` : `🎉 You unlocked <b>free shipping + a free satin scrunchie</b>`;
      prog.innerHTML = `<p class="cp__msg">${msg}</p><div class="cp__bar"><div class="cp__fill" style="width:${Math.min(100, (sub / max) * 100)}%"></div>
        ${goals.map((g) => `<span class="cp__mile ${sub >= g.at ? "is-hit" : ""}" style="left:${(g.at / max) * 100}%">${g.i}</span>`).join("")}</div>
        <div class="cp__labels"><span style="left:${(50 / max) * 100}%">Free shipping</span><span style="left:100%">Free gift</span></div>`;
    }

    // items
    const items = $("#cartItems");
    if (!cart.length) {
      items.innerHTML = `<div class="cart__empty"><div class="cart__empty-art" data-pack="curl-cream"></div><h4>Your bag is waiting</h4><p>Start with our #1 best seller, or let the quiz build your routine.</p><a href="#quiz" class="btn btn--ghost" id="emptyQuiz">Take the 60-sec quiz</a></div>`;
      $("#emptyQuiz").addEventListener("click", closeCart);
    } else {
      items.innerHTML = cart.map((l) => {
        const p = P[l.id]; const { unit, compare } = linePrice(l);
        return `<div class="citem"><div class="citem__art" data-pack="${l.id}"></div>
          <div><b>${p.name}</b><small>${p.size}${l.tag ? " · " + l.tag : ""}${b2b ? " · " + money2(unit) + "/unit" : ""}</small>
            <div class="citem__qty"><button data-cq="-1" data-k="${l.key}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-cq="1" data-k="${l.key}" aria-label="Increase">+</button></div></div>
          <div class="citem__right"><span class="citem__price">${compare && compare > unit ? `<s>${money2(compare * l.qty)}</s>` : ""}${money2(unit * l.qty)}</span><button class="citem__rm" data-rm="${l.key}">Remove</button></div></div>`;
      }).join("") + (!b2b && sub >= 75 ? `<div class="citem"><div class="citem__art" style="display:grid;place-items:center;font-size:2rem">🎁</div><div><b>Satin Scrunchie</b><small>Free gift unlocked</small></div><div class="citem__right"><span class="citem__price" style="color:var(--leaf)">FREE</span></div></div>` : "");
    }
    paintPacks(items);

    // bundle nudge
    const nudge = $("#cartNudge"); const ids = cart.map((l) => l.id);
    const kitHit = ["kit-washday", "kit-growth"].find((k) => !ids.includes(k) && P[k].items.filter((i) => ids.includes(i)).length >= 2);
    if (!b2b && kitHit) {
      const k = P[kitHit]; const missing = k.items.find((i) => !ids.includes(i));
      nudge.hidden = false;
      nudge.innerHTML = `<span style="font-size:1.6rem">✨</span><span>Add <b>${P[missing].name}</b> and switch to the <b>${k.name}</b> to save <b>$${k.compare - k.price}</b></span><button data-kit="${kitHit}">Upgrade</button>`;
    } else if (b2b && cart.length && units() < 48) {
      nudge.hidden = false;
      nudge.innerHTML = `<span style="font-size:1.6rem">📦</span><span>Most salons order <b>48+ units</b> for <b>45% off</b>. Need help building an opening order?</span><button data-scroll="wholesale">Talk to us</button>`;
    } else nudge.hidden = true;

    // upsells
    const ups = upsellIds();
    $("#upsTrack").innerHTML = ups.map((id) => `<div class="ups"><div class="ups__art" data-pack="${id}"></div><span class="ups__why">${WHY[id] || "Pairs well"}</span><b>${P[id].name}</b><div class="ups__row"><span>${b2b ? money2(unitPrice(id)) : money(P[id].price)}</span><button data-up="${id}">+ Add</button></div></div>`).join("");
    paintPacks($("#upsTrack"));
    $("#cartUps").hidden = false;

    // totals
    const fin = sub;
    $("#cartSub").textContent = money2(fin);
    $("#cartBtnTotal").textContent = money2(fin);
    $("#cartPay4").textContent = money2(fin / 4);
    $("#cartSaveRow").hidden = saved <= 0; $("#cartSave").textContent = "−" + money2(saved);
    $("#checkout").disabled = !cart.length;
    $(".cart__pay").hidden = b2b && $("#optNet").checked;
  }
  cartEl.addEventListener("click", (e) => {
    const q = e.target.closest("[data-cq]");
    if (q) { const l = cart.find((x) => x.key === q.dataset.k); const step = isB2B() && !P[l.id].kit ? 12 : 1; l.qty += +q.dataset.cq * step; if (l.qty <= 0) cart = cart.filter((x) => x !== l); save(); renderCart(); return; }
    const r = e.target.closest("[data-rm]"); if (r) { cart = cart.filter((x) => x.key !== r.dataset.rm); save(); renderCart(); return; }
    const u = e.target.closest("[data-up]"); if (u) { addToCart(u.dataset.up, null, { silent: true }); toast("Added to your routine ✓"); return; }
    const k = e.target.closest("[data-kit]");
    if (k) { const kit = P[k.dataset.kit]; cart = cart.filter((l) => !kit.items.includes(l.id) || l.qty > 1 ? true : false); cart.forEach((l) => { if (kit.items.includes(l.id)) l.qty -= 1; }); cart = cart.filter((l) => l.qty > 0); addToCart(k.dataset.kit, 1, { silent: true }); toast(`Upgraded to ${kit.name} · saved $${kit.compare - kit.price}`); return; }
    const s = e.target.closest("[data-scroll]"); if (s) { closeCart(); goTo("#" + s.dataset.scroll); }
  });
  $$(".ups-arrow").forEach((b) => b.addEventListener("click", () => $("#upsTrack").scrollBy({ left: +b.dataset.u * 200, behavior: "smooth" })));
  $("#checkout").addEventListener("click", () => toast("Demo checkout · this hands off to Shopify Checkout / Shop Pay"));

  // global add buttons
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]"); if (!a || a.closest("#cart")) return;
    const id = a.dataset.add;
    if (a.id === "spotAdd") { const sel = $(".size-pick .is-on"); addToCart(id, null, { tag: sel.dataset.size === "16 oz" ? "16 oz" : "" }); }
    else addToCart(id);
    if (a.classList.contains("card__add")) { a.classList.add("is-done"); a.textContent = "✓ Added"; setTimeout(() => { a.classList.remove("is-done"); a.textContent = isB2B() ? "+ Case" : "+ Add"; }, 1400); }
  });

  // ship-today cutoff
  (() => {
    const el = $("#cutoff");
    const tick = () => { const now = new Date(); const cut = new Date(now); cut.setHours(15, 0, 0, 0); if (now > cut) cut.setDate(cut.getDate() + 1); const m = Math.floor((cut - now) / 60000); el.textContent = `${Math.floor(m / 60)}h ${m % 60}m`; };
    tick(); setInterval(tick, 30000);
  })();

  /* ---------------- QUIZ ---------------- */
  (() => {
    const steps = $$(".quiz__step"), bar = $("#quizBar"), back = $("#quizBack");
    const ans = []; let cur = 0, routine = [];
    const show = (i) => { cur = i; steps.forEach((s) => s.classList.toggle("is-on", +s.dataset.step === i)); bar.style.width = [8, 40, 72, 100][i] + "%"; back.hidden = i === 0 || i === 3; };
    steps.forEach((s, i) => $$(".quiz__opts button", s).forEach((b) => b.addEventListener("click", () => {
      $$(".quiz__opts button", s).forEach((x) => x.classList.remove("is-sel")); b.classList.add("is-sel");
      ans[i] = b.dataset.v; setTimeout(() => (i < 2 ? show(i + 1) : result()), 260);
    })));
    back.addEventListener("click", () => show(Math.max(0, cur - 1)));
    $("#quizRestart").addEventListener("click", () => { ans.length = 0; $$(".quiz__opts button").forEach((x) => x.classList.remove("is-sel")); show(0); });
    function result() {
      const [type, goal, por] = ans;
      let r2 = por === "high" || goal === "repair" ? "mask" : "leave-in";
      let r3 = goal === "definition" ? "curl-cream" : goal === "growth" ? "oil" : goal === "repair" ? "leave-in" : (type === "coily" ? "butter" : "curl-cream");
      if (type === "locs") { r2 = "mist"; r3 = goal === "growth" ? "oil" : goal === "repair" ? "mask" : "butter"; }
      if (type === "wavy" && r3 === "butter") r3 = "curl-cream";
      routine = [...new Set(["shampoo", r2, r3])];
      if (routine.length < 3) routine.push(goal === "growth" ? "serum" : "bonnet");
      const tName = { wavy: "Wavy", curly: "Curly", coily: "Coily", locs: "Locs" }[type];
      const gName = { moisture: "Moisture", definition: "Definition", growth: "Growth", repair: "Repair" }[goal];
      $("#quizTitle").textContent = `Your ${tName} ${gName} Routine`;
      const labels = ["Step 1 · Cleanse", "Step 2 · " + (P[routine[1]].step || "Hydrate"), "Step 3 · " + (P[routine[2]].step || "Style")];
      $("#quizRoutine").innerHTML = routine.map((id, i) => `<div class="qr"><div class="qr__art" data-pack="${id}"></div><div><span class="qr__step">${labels[i]}</span><b>${P[id].name}</b></div><span class="qr__p">${money(P[id].price)}</span></div>`).join("");
      paintPacks($("#quizRoutine"));
      const tot = routine.reduce((s, id) => s + P[id].price, 0);
      $("#quizWas").textContent = money2(tot); $("#quizNow").textContent = money2(tot * .9);
      show(3);
    }
    $("#quizAdd").addEventListener("click", () => { routine.forEach((id) => addToCart(id, 1, { pct: .1, tag: "Quiz routine −10%", silent: true })); openCart(); });
  })();

  /* ---------------- SPOTLIGHT ---------------- */
  (() => {
    const HOT = [["Hibiscus", "Nature's “botox” for curls. Helps clump coils and adds shine."], ["Shea butter", "Rich, ethically sourced moisture that seals in hydration."], ["Baobab oil", "Lightweight omegas that soften without weighing down."], ["Aloe vera", "Soothes the scalp and adds slip for easy detangling."]];
    const card = $("#hotCard");
    $$(".hot").forEach((h) => h.addEventListener("click", () => {
      const on = h.classList.contains("is-on");
      $$(".hot").forEach((x) => x.classList.remove("is-on"));
      if (on) { card.hidden = true; return; }
      h.classList.add("is-on"); const [t, d] = HOT[+h.dataset.hot];
      card.innerHTML = `<b>${t}</b><p>${d}</p>`; card.hidden = false;
    }));
    $$(".size-pick button").forEach((b) => b.addEventListener("click", () => { $$(".size-pick button").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); }));
  })();

  /* ---------------- BUNDLE BUILDER ---------------- */
  (() => {
    const pool = ["shampoo", "leave-in", "curl-cream", "mask", "oil", "serum", "edge", "butter", "mist", "bonnet"];
    let picks = [];
    const slots = $("#builderSlots"), list = $("#builderList"), msg = $("#builderMsg"), btn = $("#builderAdd");
    const pct = () => (picks.length >= 4 ? .2 : picks.length === 3 ? .15 : 0);
    function draw() {
      slots.innerHTML = [0, 1, 2, 3].map((i) => picks[i] ? `<div class="slot is-full"><div data-pack="${picks[i]}"></div><button class="slot__x" data-x="${i}" aria-label="Remove">×</button></div>` : `<div class="slot">+</div>`).join("");
      list.innerHTML = pool.map((id) => `<button data-pick="${id}" class="${picks.includes(id) ? "is-in" : ""}"><span class="bl-art" data-pack="${id}"></span>${P[id].label}<br>${money(P[id].price)}</button>`).join("");
      paintPacks(slots); paintPacks(list);
      const tot = picks.reduce((s, id) => s + P[id].price, 0);
      msg.innerHTML = picks.length < 3 ? `Pick ${3 - picks.length} more to unlock 15% off` : `${Math.round(pct() * 100)}% off · ${money2(tot * (1 - pct()))} <s style="opacity:.6">${money2(tot)}</s>${picks.length === 3 ? " · add 1 more for 20%" : ""}`;
      btn.disabled = picks.length < 3;
    }
    list.addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (!b) return; const id = b.dataset.pick; if (picks.includes(id)) picks = picks.filter((x) => x !== id); else if (picks.length < 4) picks.push(id); else toast("Max 4 items in a bundle"); draw(); });
    slots.addEventListener("click", (e) => { const x = e.target.closest("[data-x]"); if (x) { picks.splice(+x.dataset.x, 1); draw(); } });
    btn.addEventListener("click", () => { const p = pct(); picks.forEach((id) => addToCart(id, 1, { pct: p, tag: `Bundle −${p * 100}%`, silent: true })); picks = []; draw(); openCart(); });
    draw();
  })();

  /* ---------------- REVIEWS ---------------- */
  const REVS = [
    { n: "Aaliyah M.", t: "4", h: "4C · high porosity", q: "First curl cream that doesn't leave my 4C hair crunchy or white. Day 4 and still soft.", p: "curl-cream", c: "#6B1A2B" },
    { n: "Jasmine R.", t: "3", h: "3B · fine strands", q: "Defined, bouncy and light. My curls finally clump without feeling heavy.", p: "curl-cream", c: "#E2552F" },
    { n: "Keisha D.", t: "biz", h: "Salon owner · Atlanta", q: "My clients kept asking what I used, so we started retailing it. Reorders every month, easy wholesale process.", p: "kit-washday", c: "#24533A" },
    { n: "Marcus T.", t: "locs", h: "Locs · 6 years", q: "The mist keeps my locs fresh between washes with zero build-up. Smells amazing too.", p: "mist", c: "#2F7A86" },
    { n: "Nia W.", t: "4", h: "4A · edges", q: "Three months on the growth oil and my edges are filling in. I'm not going back.", p: "oil", c: "#4A1D3F" },
    { n: "Tasha L.", t: "3", h: "3C · mom of two", q: "I use the leave-in on myself and my daughters. Gentle enough for the kids, detangles in minutes.", p: "leave-in", c: "#D9822B" },
    { n: "Dr. Renée P.", t: "biz", h: "Cosmetology instructor", q: "We use the student kits to teach textured hair care. Finally, products that match what we teach.", p: "kit-growth", c: "#B03A6E" },
    { n: "Imani K.", t: "locs", h: "Starter locs", q: "Scalp serum stopped the itch in about a week. Love that it's not greasy.", p: "serum", c: "#6E7B2A" },
    { n: "Brianna S.", t: "4", h: "4B · protective styles", q: "Mango butter + bonnet is my wash-day combo now. Moisture lasts all week under my wigs.", p: "butter", c: "#6B1A2B" }
  ];
  function renderRevs(f = "all") {
    const list = REVS.filter((r) => f === "all" || r.t === f);
    $("#revTrack").innerHTML = list.map((r, i) => `<article class="rev" style="animation-delay:${i * 60}ms"><div class="rev__top"><span class="stars">★★★★★</span><span class="rev__v">✓ Verified ${r.t === "biz" ? "business" : "buyer"}</span></div>
      <q>${r.q}</q><span class="rev__prod">${P[r.p].name}</span>
      <div class="rev__who"><span class="rev__av" style="background:${r.c}">${r.n[0]}</span><div><b>${r.n}</b><small>${r.h}</small></div></div></article>`).join("");
  }
  $$("#revFilters button").forEach((b) => b.addEventListener("click", () => { $$("#revFilters button").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); renderRevs(b.dataset.f); }));
  renderRevs();
  $("#revMore").addEventListener("click", (e) => { $("#revTrack").classList.add("is-all"); e.target.closest(".rev-more").hidden = true; });

  /* ---------------- B2B CALCULATOR + APPLY ---------------- */
  (() => {
    const r = $("#calcUnits"); const AVG_RETAIL = 20.5;
    const draw = () => {
      const u = +r.value; const t = tierFor(u); const unit = AVG_RETAIL * (1 - t.pct);
      $("#calcU").textContent = u; $("#calcUnit").textContent = money2(unit);
      $("#calcTotal").textContent = "$" + Math.round(unit * u).toLocaleString();
      $("#calcMargin").textContent = "$" + Math.round((AVG_RETAIL - unit) * u).toLocaleString();
      $$(".tier").forEach((el, i) => el.classList.toggle("is-active", [0, 48, 144][i] <= u && (i === 2 || u < [48, 144][i])));
      $$(".tier").forEach((el) => el.classList.remove("tier--hot"));
      r.style.background = "";
    };
    r.addEventListener("input", draw); draw();

    const f = $("#applyForm"); const st = $$(".apply__step", f); const dots = $$(".apply__steps span", f); let s = 0;
    const go = (i) => { s = i; st.forEach((x) => x.classList.toggle("is-on", +x.dataset.s === i)); dots.forEach((d, j) => d.classList.toggle("is-on", j <= i)); };
    f.addEventListener("click", (e) => {
      if (e.target.closest("[data-next]")) {
        if (s === 1) {
          let ok = true;
          ["fName", "fBiz", "fEmail"].forEach((id) => { const el = $("#" + id); const bad = !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value)); el.parentElement.classList.toggle("is-err", bad); if (bad) ok = false; });
          if (!ok) return toast("Please fill in the highlighted fields");
        }
        go(s + 1);
      }
      if (e.target.closest("[data-prev]")) go(s - 1);
    });
    f.addEventListener("submit", (e) => { e.preventDefault(); st.forEach((x) => x.classList.remove("is-on")); $(".apply__head", f).hidden = true; $(".apply__done", f).hidden = false; });
  })();

  /* ---------------- FAQ ---------------- */
  const FAQ = {
    shop: [
      ["Will this work on my hair type?", "Our range is formulated for 3A–4C curls and coils, plus locs and protective styles. Not sure where to start? The 60-second quiz matches you to a routine."],
      ["How fast is shipping?", "Orders placed before 3pm ET ship the same day. US delivery takes 2–5 business days, free on orders over $50."],
      ["What if it doesn't work for me?", "Our 30-day happy hair promise: if you don't love it, we'll refund or exchange it, even if it's opened."],
      ["Are your products safe for kids and color-treated hair?", "Yes. Our formulas are sulfate-, silicone- and paraben-free and gentle enough for kids and color-treated hair."],
      ["Can I pay in installments?", "Yes. Split any order into 4 interest-free payments with Shop Pay Installments at checkout."]
    ],
    biz: [
      ["What's the minimum order?", "12 units total, mixed across any products. Volume discounts start at 40% off retail and go up to 50%."],
      ["Who can open a wholesale account?", "Salons, stylists, barbers, cosmetology schools, retailers, boutiques, nonprofits and organizations. Approval takes about 1 business day."],
      ["Do you offer payment terms?", "Approved accounts can pay by card or request Net 30 invoicing after their first order."],
      ["Can we get samples first?", "Yes. Tick 'send me a sample box' on the application and we'll ship a free sampler to your business."],
      ["Do you make custom kits for schools or events?", "Yes. We build student kits, gift sets and event bundles. Tell us your numbers in the application form."]
    ]
  };
  function renderFAQ(k) {
    $("#faqList").innerHTML = FAQ[k].map(([q, a], i) => `<div class="qa ${i === 0 ? "is-open" : ""}"><button aria-expanded="${i === 0}">${q}<i>+</i></button><div class="qa__a"><div><p>${a}</p></div></div></div>`).join("");
  }
  $("#faqList").addEventListener("click", (e) => { const b = e.target.closest(".qa button"); if (!b) return; const qa = b.parentElement; const o = qa.classList.toggle("is-open"); b.setAttribute("aria-expanded", o); });
  $$("#faqTabs button").forEach((b) => b.addEventListener("click", () => { $$("#faqTabs button").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); renderFAQ(b.dataset.ft); }));
  renderFAQ("shop");

  /* ---------------- NEWSLETTER + EXIT ---------------- */
  $("#newsForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.hidden = true; $("#newsOk").hidden = false; });
  const exit = $("#exit");
  const closeExit = () => { exit.hidden = true; sessionStorage.setItem("hoc-exit", 1); };
  $("#exitClose").addEventListener("click", closeExit); $("#exitNo").addEventListener("click", closeExit);
  exit.addEventListener("click", (e) => { if (e.target === exit) closeExit(); });
  $("#exitForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.outerHTML = `<p class="news__ok" style="background:var(--blush)">You're in! Use code <b style="color:var(--wine)">CROWN15</b> at checkout.</p>`; setTimeout(closeExit, 2200); });
  if (params.get("popup") === "1") setTimeout(() => (exit.hidden = false), 1200);

  /* ---------------- TOAST ---------------- */
  let tt;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2400); }

  /* ---------------- STICKY BAR ---------------- */
  (() => {
    const bar = $("#stickyBar"), hero = $(".hero"), foot = $(".footer");
    addEventListener("scroll", () => {
      const past = hero.getBoundingClientRect().bottom < 0;
      const nearFoot = foot.getBoundingClientRect().top < innerHeight;
      bar.classList.toggle("is-on", past && !nearFoot && !cartEl.classList.contains("is-open"));
    }, { passive: true });
  })();

  /* ---------------- SMOOTH SCROLL ---------------- */
  function goTo(hash) {
    const el = $(hash); if (!el) return;
    const y = el.getBoundingClientRect().top + scrollY - (header.offsetHeight + 4);
    window.lenis ? lenis.scrollTo(y) : scrollTo({ top: y, behavior: "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute("href"); if (h.length < 2) return;
    e.preventDefault(); menu.hidden = true; goTo(h);
  });

  /* ---------------- NOTES (?notes=1) ---------------- */
  const NOTES = [
    ["Announcement bar + header", "Three rotating offers answer the top questions before anyone scrolls: shipping cost, wholesale, and 'where do I start'. The header has a <b>Personal / Business switch</b>, the single most important idea in this redesign: one store, two shopping experiences.", ["Business mode swaps prices to wholesale, adds by the case and changes the cart's goals to volume tiers", "Mega menu lets people shop by category <i>or</i> hair type, the way textured-hair customers actually think", "Search suggests popular terms and routes 'wholesale' searches straight to the B2B section"], "Shopify B2B catalogs + customer-specific price lists power the business view; Search &amp; Discovery app powers search and filters."],
    ["Hero", "The headline speaks to the customer's identity (curl, coil, crown) instead of a generic 'shop now'. Two CTAs for two mindsets: people who know what they want, and people who need guidance.", ["Trust row (rating, free shipping, guarantee) sits right under the buttons, where hesitation happens", "Floating best-seller card lets visitors add the #1 product without leaving the hero", "The brand artwork stays front and centre, so the logo's story becomes the visual identity", "In Business mode the copy and buttons switch to wholesale"], "Built as a custom section in the current Refresh theme (or a newer OS 2.0 theme), fully editable in the theme editor."],
    ["Benefits marquee", "A fast scan of the 'free-from' claims textured-hair shoppers screen for. Removing doubt early lifts add-to-cart further down.", ["Hover pauses it for reading", "Claims are placeholders: we'll confirm each one against the real formulas"], null],
    ["Shop by hair type", "Textured-hair shoppers buy by hair type first, product second. These tiles shorten the path from landing to the right product.", ["Clicking a tile filters the best-seller grid below", "Concern tiles (growth, men) catch high-intent shoppers"], "Collections + metafields for hair type let us filter automatically."],
    ["Best sellers", "Social proof (stars and review count) on every card, quick add, quick view and a wishlist. Customers can buy without opening a product page.", ["Tabs filter by hair type without reloading", "Business mode shows per-unit wholesale price + MSRP and adds a case of 12", "Badges (Best seller, New, Trending) guide attention"], "Shopify quantity rules + volume pricing handle case packs and minimums natively."],
    ["Routine quiz", "Quizzes are one of the best converters in beauty: they turn 'I don't know what to buy' into a 3-product basket. Adding the whole routine gives 10% off, which raises average order value.", ["3 questions only, so completion stays high", "Result shows a step-by-step routine with prices and one 'add all' button", "Answers can feed email segments for personalised follow-up"], "Native quiz section, or an app like Octane AI / Shopify Forms + Klaviyo for segments."],
    ["Hero product spotlight", "Every store has one product that sells the brand. We give it a full section: ingredients you can tap, results, the 3-step routine and a size upgrade.", ["Ingredient hotspots build trust with ingredient-conscious buyers", "16 oz 'best value' option increases order value", "Stats are placeholders until we have the brand's own data"], null],
    ["Kits + build your own bundle", "Bundles are the easiest way to raise average order value. Ready-made kits for quick deciders, a bundle builder for people who like to choose.", ["Tiered discount (3 items 15%, 4 items 20%) nudges one more product", "Kits also make great B2B and gifting products"], "Shopify Bundles app (free) for fixed kits; volume discounts for the builder."],
    ["Reviews + Instagram", "Reviews filtered by hair type answer 'will this work on <i>my</i> hair?'. Salon owners are a filter too, which supports B2B buyers.", ["Verified badges and hair-type tags on every review", "Instagram grid brings real community content into the store", "All names and quotes are placeholders for real reviews"], "Judge.me or Okendo reviews with custom hair-type fields; Instagram feed app."],
    ["Our story", "People buy from brands they connect with. The logo artwork carries the story: hair as a garden to grow. Placed after the proof sections, it builds loyalty once interest is already there.", ["Three values make the mission easy to scan", "Copy is a draft for the founder to personalise, with a founder photo"], null],
    ["Wholesale hub (B2B)", "This replaces 'email us for wholesale' with a real self-serve path: who it's for, transparent tier pricing, a margin calculator and a 3-step application.", ["Calculator shows buyers their profit, the strongest reason to sign up", "Short multi-step form gets more completions than one long form", "Free sample box option lowers the barrier for salons and schools"], "Shopify B2B: company accounts, price lists, payment terms (Net 30), quantity rules, plus a Shopify Forms application that tags approved customers."],
    ["Comparison", "A simple side-by-side answers 'why pay more than drugstore?' without naming competitors.", null, null],
    ["FAQ", "Separate tabs for shoppers and businesses, so each audience finds its answers quickly. Handles the last objections (shipping, returns, minimums, terms) right before the footer.", ["Help card offers a human contact for anyone still unsure"], null],
    ["Email capture", "15% off the first order turns visitors who aren't ready yet into subscribers we can convert later with email flows.", ["Exit-intent popup with the same offer (preview with ?popup=1)"], "Shopify Email or Klaviyo welcome flow."],
    ["Footer", "Clear paths for both audiences: Shop, Business and Help, plus payment icons as a last trust signal.", null, null]
  ];
  if (params.get("notes") === "1") {
    document.body.classList.add("notes-on");
    const panel = $("#notes"), body = $("#notesBody");
    $$("[data-note]").forEach((s) => (s.dataset.noteLabel = "Why? " + (+s.dataset.note + 1)));
    const show = (n) => {
      const [t, p, list, shop] = NOTES[n];
      body.innerHTML = `<h3>${n + 1}. ${t}</h3><p>${p}</p>${list ? `<ul>${list.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${shop ? `<p class="shopify"><b>Shopify:</b> ${shop}</p>` : ""}<div class="notes__nav"><button ${n ? "" : "disabled"} data-nn="${n - 1}">← Previous</button><button ${n < NOTES.length - 1 ? "" : "disabled"} data-nn="${n + 1}">Next →</button></div>`;
      panel.hidden = false;
    };
    body.addEventListener("click", (e) => { const b = e.target.closest("[data-nn]"); if (b) { const n = +b.dataset.nn; show(n); const sec = $(`[data-note="${n}"]`); sec && goTo("#" + (sec.id || (sec.id = "note-" + n))); } });
    $$("[data-note]").forEach((s) => s.addEventListener("click", (e) => { if (e.target.closest("a,button,input,label,select,textarea")) return; show(+s.dataset.note); }));
    $("#notesClose").addEventListener("click", () => (panel.hidden = true));
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting && !panel.hidden) show(+en.target.dataset.note); }), { rootMargin: "-45% 0px -45% 0px" });
    $$("[data-note]").forEach((s) => io.observe(s));
    show(0);
  }

  /* ---------------- INIT ---------------- */
  paintPacks();
  setMode(mode, true);
  renderCart();
  requestAnimationFrame(placePill);
  document.fonts && document.fonts.ready.then(placePill);

  /* ---------------- MOTION (GSAP + Lenis) ---------------- */
  if (window.Lenis && !reduced) {
    window.lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
  }
  if (window.gsap && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero .eyebrow", { y: 20, opacity: 0, duration: .7 })
      .from(".hero__title .line", { yPercent: 110, duration: 1, stagger: .1 }, "-=.4")
      .from(".hero__sub:not([style*='none']), .hero__ctas, .hero__proof", { y: 24, opacity: 0, duration: .8, stagger: .08 }, "-=.6")
      .from(".hero__arch", { clipPath: "inset(100% 0 0 0 round 999px 999px 28px 28px)", duration: 1.3, ease: "expo.out" }, .2)
      .from(".hero__art", { scale: .6, rotate: -20, opacity: 0, duration: 1.2 }, .6)
      .from(".float-card", { y: 40, opacity: 0, duration: .8, stagger: .12 }, .9);
    gsap.to(".hero__arch img", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".float-card--product", { y: -50, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".float-card--chip", { y: -90, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__art", { rotate: 8, y: 40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    ScrollTrigger.batch(".reveal", { start: "top 88%", once: true, onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: .9, stagger: .08, ease: "power3.out" }) });
    $$(".section .head").forEach((h) => gsap.from(h.children, { y: 30, opacity: 0, duration: .9, stagger: .1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 85%", once: true } }));
    gsap.from(".spot__pack", { y: 60, rotate: -8, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".spot", start: "top 70%", once: true } });
    gsap.to(".spot__pack", { y: -12, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.from(".story__art", { scale: .85, rotate: -10, opacity: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: ".story", start: "top 75%", once: true } });
    gsap.from(".grid-products .card", { y: 40, opacity: 0, duration: .8, stagger: .06, ease: "power3.out", scrollTrigger: { trigger: "#products", start: "top 85%", once: true } });
    // counters
    $$("[data-count]").forEach((el) => {
      const end = +el.dataset.count, suf = el.dataset.suffix || "";
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v) + suf) }); } });
    });
    addEventListener("load", () => ScrollTrigger.refresh());
  } else {
    $$(".reveal").forEach((r) => { r.style.opacity = 1; r.style.transform = "none"; });
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count + (el.dataset.suffix || "")));
  }
})();
