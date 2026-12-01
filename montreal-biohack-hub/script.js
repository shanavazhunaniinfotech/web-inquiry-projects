/* =========================================================
   Montreal Biohack Hub — homepage prototype logic
   Data below (products, events, services) is placeholder
   content taken from the current site; on the live build it
   comes from WooCommerce / the events plugin.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- product art (inline SVG bottles) ---------------- */
  function bottleSVG(o) {
    const { bg, bg2, body, label, ink, cap, name, sub, two } = o;
    const words = name.split(" ");
    const l1 = words.slice(0, Math.ceil(words.length / 2)).join(" ");
    const l2 = words.slice(Math.ceil(words.length / 2)).join(" ");
    const bottle = (x, s) => `
      <g transform="translate(${x} 0) scale(${s})" style="transform-origin:200px 330px">
        <ellipse cx="200" cy="332" rx="86" ry="12" fill="#000" opacity=".16"/>
        <rect x="150" y="80" width="100" height="44" rx="9" fill="${cap}"/>
        <rect x="150" y="80" width="100" height="10" rx="5" fill="#fff" opacity=".18"/>
        <rect x="128" y="118" width="144" height="214" rx="30" fill="${body}"/>
        <rect x="140" y="128" width="16" height="190" rx="8" fill="#fff" opacity=".22"/>
        <rect x="128" y="168" width="144" height="122" fill="${label}"/>
        <path d="M152 196c0-9 7-15 16-15 0 9-6 16-15 16" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
        <text x="174" y="194" font-family="Manrope,Arial" font-size="9" font-weight="800" letter-spacing="1.6" fill="${ink}">BIOHACK HUB</text>
        <text x="150" y="228" font-family="Georgia,serif" font-size="${l1.length > 9 ? 17 : 20}" fill="${ink}">${l1}</text>
        <text x="150" y="252" font-family="Georgia,serif" font-style="italic" font-size="${l2.length > 9 ? 17 : 20}" fill="${ink}">${l2}</text>
        <text x="150" y="276" font-family="Manrope,Arial" font-size="8.5" font-weight="700" letter-spacing="1" fill="${ink}" opacity=".7">${sub}</text>
      </g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <defs><radialGradient id="g" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${bg2}"/></radialGradient></defs>
      <rect width="400" height="400" fill="url(#g)"/>
      <circle cx="200" cy="200" r="150" fill="#fff" opacity=".18"/>
      ${two ? bottle(-62, .86) + bottle(70, .94) : bottle(0, 1)}
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ---------------- data ---------------- */
  const PRODUCTS = [
    { id: "p4", cat: "stack", price: 24.99, rating: 4.9, n: 212, badge: "best",
      name: { en: "Focus Stack Pro", fr: "Focus Stack Pro" },
      desc: { en: "Lion's Mane, Alpha-GPC & Bacopa for deep focus and mental clarity.", fr: "Crinière de lion, Alpha-GPC et bacopa pour une concentration profonde et un esprit clair." },
      ben: { en: ["Enhanced focus", "Mental clarity"], fr: ["Concentration", "Clarté mentale"] },
      art: { bg: "#CFF5E4", bg2: "#8EDDBB", body: "#0D1C17", label: "#F3EFE5", ink: "#0D1C17", cap: "#34E0A1", sub: "60 CAPS · NPN 80123456" } },
    { id: "p5", cat: "nootropic", price: 18.99, rating: 4.8, n: 141, badge: "featured",
      name: { en: "Lion's Mane Pure", fr: "Crinière de lion pure" },
      desc: { en: "Organic Lion's Mane extract for neurogenesis and cognitive support.", fr: "Extrait biologique de crinière de lion pour la neurogenèse et la cognition." },
      ben: { en: ["Neurogenesis", "Brain health"], fr: ["Neurogenèse", "Santé cérébrale"] },
      art: { bg: "#FBEBD3", bg2: "#F0C58C", body: "#F7F3EA", label: "#7A4A1E", ink: "#FBEBD3", cap: "#2A1A0E", sub: "90 CAPS · ORGANIC" } },
    { id: "p1", cat: "nootropic", price: 22.99, rating: 4.7, n: 88,
      name: { en: "Alpha-GPC 600", fr: "Alpha-GPC 600" },
      desc: { en: "High-potency choline for memory, learning and athletic output.", fr: "Choline haute puissance pour la mémoire, l'apprentissage et la performance." },
      ben: { en: ["Memory", "Learning"], fr: ["Mémoire", "Apprentissage"] },
      art: { bg: "#E3EBFA", bg2: "#A9BEEA", body: "#FFFFFF", label: "#1D2B53", ink: "#E3EBFA", cap: "#1D2B53", sub: "60 CAPS · 600 MG" } },
    { id: "p2", cat: "nootropic", price: 12.99, rating: 4.8, n: 176,
      name: { en: "Caffeine + L-Theanine", fr: "Caféine + L-théanine" },
      desc: { en: "The classic smart-caffeine stack. Clean energy, no jitters or crash.", fr: "Le duo caféine intelligent. Énergie propre, sans nervosité ni crash." },
      ben: { en: ["Clean energy", "Calm focus"], fr: ["Énergie propre", "Calme"] },
      art: { bg: "#FFE2D6", bg2: "#FF9F7A", body: "#151515", label: "#FF6B3D", ink: "#151515", cap: "#FF6B3D", sub: "60 CAPS · 100/200 MG" } },
    { id: "p3", cat: "bundle", price: 34.99, was: 42.99, rating: 4.9, n: 64, badge: "featured",
      name: { en: "Coffee + Supplement Bundle", fr: "Ensemble café + supplément" },
      desc: { en: "Focus Stack Pro plus 5 high-fat café drinks. Best value for new members.", fr: "Focus Stack Pro et 5 cafés performance. Le meilleur rapport qualité-prix." },
      ben: { en: ["Best value", "Café credits"], fr: ["Meilleure valeur", "Crédits café"] },
      art: { bg: "#E8F2EC", bg2: "#B5D3C1", body: "#0D1C17", label: "#F3EFE5", ink: "#0D1C17", cap: "#34E0A1", sub: "STACK + 5 CAFÉ", two: true } },
    { id: "p6", cat: "bundle", price: 45.99, was: 54.99, rating: 4.8, n: 57,
      name: { en: "Longevity Bundle", fr: "Ensemble Longévité" },
      desc: { en: "NMN, Resveratrol & CoQ10 for cellular health and energy production.", fr: "NMN, resvératrol et CoQ10 pour la santé cellulaire et l'énergie." },
      ben: { en: ["Healthy aging", "Cellular health"], fr: ["Vieillissement sain", "Santé cellulaire"] },
      art: { bg: "#EDE4F7", bg2: "#C3A9E6", body: "#2B1E40", label: "#F1EAF9", ink: "#2B1E40", cap: "#C3A9E6", sub: "NMN · RESV · COQ10", two: true } },
    { id: "p8", cat: "stack", price: 19.99, rating: 4.9, n: 133,
      name: { en: "Sleep Optimizer", fr: "Optimiseur de sommeil" },
      desc: { en: "Magnesium glycinate, L-Theanine & Apigenin for deep, restorative sleep.", fr: "Glycinate de magnésium, L-théanine et apigénine pour un sommeil réparateur." },
      ben: { en: ["Deep sleep", "Relaxation"], fr: ["Sommeil profond", "Détente"] },
      art: { bg: "#DCE3F5", bg2: "#7F8FC4", body: "#141B33", label: "#DCE3F5", ink: "#141B33", cap: "#7F8FC4", sub: "60 CAPS · NIGHT" } },
    { id: "p7", cat: "nootropic", price: 24.99, rating: 4.7, n: 92,
      name: { en: "Omega-3 Ultra", fr: "Oméga-3 Ultra" },
      desc: { en: "Triple-strength EPA & DHA for brain, heart and inflammation support.", fr: "EPA et DHA triple concentration pour le cerveau, le cœur et l'inflammation." },
      ben: { en: ["Brain health", "Heart health"], fr: ["Cerveau", "Cœur"] },
      art: { bg: "#FFF3C9", bg2: "#F5CF55", body: "#FFFFFF", label: "#0F4C5C", ink: "#FFF3C9", cap: "#0F4C5C", sub: "120 SOFTGELS" } }
  ];
  PRODUCTS.forEach(p => { p.img = bottleSVG({ ...p.art, name: p.name.en }); });
  const P = id => PRODUCTS.find(p => p.id === id);
  $$("[data-prod-img]").forEach(i => { i.src = P(i.dataset.prodImg).img; });

  const LOC = { en: "The Hub · Plateau", fr: "Le Hub · Plateau" };
  const EVENTS = [
    { id: "e1", date: "2026-12-12T14:00", dur: 90, price: 0, cap: 20, taken: 13,
      t: { en: "Red Light Therapy Demo", fr: "Démo de thérapie par lumière rouge" },
      d: { en: "Try the devices, learn the science and ask our team anything.", fr: "Essayez les appareils, découvrez la science et posez toutes vos questions." } },
    { id: "e2", date: "2026-12-16T18:00", dur: 90, price: 15, cap: 30, taken: 21,
      t: { en: "Metabolic Optimization 101", fr: "Optimisation métabolique 101" },
      d: { en: "Glucose, mitochondria and fat adaptation — the fundamentals, made practical.", fr: "Glycémie, mitochondries et adaptation aux graisses — les bases, en pratique." } },
    { id: "e3", date: "2026-12-19T10:00", dur: 75, price: 25, cap: 12, taken: 9,
      t: { en: "Cold Plunge & Breathwork Morning", fr: "Matinée bain froid et respiration" },
      d: { en: "Guided breathwork followed by a safe, coached cold exposure session.", fr: "Respiration guidée suivie d'une séance d'exposition au froid encadrée." } },
    { id: "e4", date: "2027-01-08T18:00", dur: 120, price: 15, cap: 40, taken: 34, featured: true,
      t: { en: "Sleep Optimization Masterclass", fr: "Classe de maître : optimiser son sommeil" },
      d: { en: "Circadian biology, sleep architecture and the protocols that actually work — with a take-home plan.", fr: "Biologie circadienne, architecture du sommeil et protocoles qui fonctionnent vraiment — avec un plan à emporter." } },
    { id: "e5", date: "2027-01-14T18:30", dur: 120, price: 0, cap: 50, taken: 22,
      t: { en: "Biohackers Social: Nootropic Tasting", fr: "Soirée biohackers : dégustation de nootropiques" },
      d: { en: "Meet the community, sample our café menu and swap protocols.", fr: "Rencontrez la communauté, goûtez notre menu café et échangez vos protocoles." } },
    { id: "e6", date: "2027-01-23T11:00", dur: 90, price: 30, cap: 16, taken: 10,
      t: { en: "HRV Biofeedback Workshop", fr: "Atelier de biofeedback VFC" },
      d: { en: "Learn to read your nervous system and train it with breath.", fr: "Apprenez à lire votre système nerveux et à l'entraîner par la respiration." } }
  ];
  const E = id => EVENTS.find(e => e.id === id);

  const ICO = {
    hrv: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    snow: '<path d="M12 2v20M4 6l16 12M20 6 4 18"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    wave: '<path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/><path d="M2 17c2-4 4-4 6 0s4 4 6 0 4-4 6 0" opacity=".5"/>',
    red: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity=".6"/><circle cx="12" cy="12" r="10.5" opacity=".3"/>'
  };
  const SERVICES = [
    { id: "s6", ico: "red", glow: "rgba(255,107,61,.3)", min: 20, price: 25,
      t: { en: "Red Light Therapy", fr: "Thérapie par lumière rouge" },
      d: { en: "Full-body red light for cellular regeneration, skin health and muscle recovery.", fr: "Lumière rouge corps entier pour la régénération cellulaire, la peau et la récupération musculaire." } },
    { id: "s1", ico: "hrv", min: 45, price: 30,
      t: { en: "HRV Biofeedback Training", fr: "Entraînement biofeedback VFC" },
      d: { en: "Control your stress response with personalised breathing protocols.", fr: "Maîtrisez votre réponse au stress grâce à des protocoles respiratoires personnalisés." } },
    { id: "s3", ico: "snow", glow: "rgba(120,180,255,.3)", min: 20, price: 20,
      t: { en: "Cold Exposure Protocol", fr: "Protocole d'exposition au froid" },
      d: { en: "Guided cold session with breathwork. Boost dopamine and build resilience.", fr: "Séance de froid guidée avec respiration. Plus de dopamine, plus de résilience." } },
    { id: "s5", ico: "wave", min: 30, price: 28,
      t: { en: "PEMF Therapy", fr: "Thérapie PEMF" },
      d: { en: "Pulsed electromagnetic fields for pain relief and energy.", fr: "Champs électromagnétiques pulsés pour soulager la douleur et regagner de l'énergie." } },
    { id: "s2", ico: "sun", glow: "rgba(255,194,97,.35)", min: 60, price: 35,
      t: { en: "Circadian Rhythm Consultation", fr: "Consultation rythme circadien" },
      d: { en: "A personal sleep-wake assessment with light and timing protocols.", fr: "Évaluation personnalisée de votre cycle veille-sommeil avec protocoles de lumière." } },
    { id: "s4", ico: "chip", min: 45, price: 15,
      t: { en: "Gadget Demo Day", fr: "Journée démo gadgets" },
      d: { en: "Try red light, PEMF, neurofeedback and more in one session.", fr: "Essayez lumière rouge, PEMF, neurofeedback et plus en une seule séance." } }
  ];
  const S = id => SERVICES.find(s => s.id === id);

  /* ---------------- i18n ---------------- */
  const EN = {};
  $$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
  let lang = store.get("bh_lang", null) || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en");
  const ui = (k, vars) => { let s = (UI[lang] && UI[lang][k]) || UI.en[k] || k; if (vars) Object.keys(vars).forEach(v => { s = s.replace("{" + v + "}", vars[v]); }); return s; };
  const money = v => new Intl.NumberFormat(lang === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD", minimumFractionDigits: v % 1 ? 2 : 0 }).format(v);
  const money2 = v => new Intl.NumberFormat(lang === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD" }).format(v);
  const loc = () => (lang === "fr" ? "fr-CA" : "en-CA");

  function applyLang(animate) {
    const run = () => {
      $$("[data-i18n]").forEach(el => {
        const k = el.dataset.i18n;
        el.innerHTML = lang === "fr" && window.I18N_FR[k] != null ? window.I18N_FR[k] : EN[k];
      });
      document.documentElement.lang = lang === "fr" ? "fr-CA" : "en";
      $$(".lang").forEach(g => g.classList.toggle("is-fr", lang === "fr"));
      $$(".lang button").forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      $$("[data-money]").forEach(el => { el.textContent = money(+el.dataset.money); });
      renderAll();
      document.body.classList.remove("lang-switching");
    };
    if (animate) { document.body.classList.add("lang-switching"); setTimeout(run, 180); } else run();
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; store.set("bh_lang", lang); applyLang(true);
  }));

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $("[data-toast]"); t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  /* ---------------- shop ---------------- */
  let shopFilter = "all";
  function renderProducts() {
    const list = PRODUCTS.filter(p => shopFilter === "all" || p.cat === shopFilter);
    const catName = { nootropic: { en: "Nootropic", fr: "Nootropique" }, stack: { en: "Stack", fr: "Stack" }, bundle: { en: "Bundle", fr: "Ensemble" } };
    $("[data-products]").innerHTML = list.map((p, i) => `
      <article class="pcard" style="animation-delay:${i * 60}ms">
        <div class="pcard__img">
          <img src="${p.img}" alt="${p.name[lang]}" loading="lazy">
          <div class="pcard__badges">
            ${p.badge === "best" ? `<span class="tag tag--hot">${ui("best")}</span>` : ""}
            ${p.badge === "featured" ? `<span class="tag tag--dark">${ui("featured")}</span>` : ""}
            ${p.was ? `<span class="tag tag--hot">${ui("save")} ${money(p.was - p.price)}</span>` : ""}
          </div>
          <button class="btn btn--dark btn--block pcard__quick" data-add="${p.id}">${ui("addToCart")}</button>
        </div>
        <div class="pcard__body">
          <span class="pcard__cat">${catName[p.cat][lang]}</span>
          <h3>${p.name[lang]}</h3>
          <p>${p.desc[lang]}</p>
          <div class="pcard__benefits">${p.ben[lang].map(b => `<span>${b}</span>`).join("")}</div>
          <div class="pcard__foot">
            <div><div class="pcard__price">${money2(p.price)}${p.was ? `<s>${money2(p.was)}</s>` : ""}</div>
            <div class="pcard__rating"><b>★ ${p.rating.toLocaleString(loc())}</b> · ${p.n} ${ui("reviews")}</div></div>
            <button class="add-btn" data-add="${p.id}">+ ${ui("add")}</button>
          </div>
        </div>
      </article>`).join("");
  }
  $$("[data-shop-tabs] button").forEach(b => b.addEventListener("click", () => {
    $$("[data-shop-tabs] button").forEach(x => x.classList.remove("is-on")); b.classList.add("is-on");
    shopFilter = b.dataset.filter; renderProducts();
  }));

  /* ---------------- cart ---------------- */
  const SHIP_FREE = 75, ADDON = 19;
  let cart = store.get("bh_cart", {});
  let addon = store.get("bh_addon", false);
  const save = () => { store.set("bh_cart", cart); store.set("bh_addon", addon); };
  const subtotal = () => Object.keys(cart).reduce((s, id) => s + (P(id) ? P(id).price * cart[id] : 0), 0) + (addon && count() ? ADDON : 0);
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);

  function addToCart(id, btn) {
    cart[id] = (cart[id] || 0) + 1; save(); renderCart();
    const cb = $(".cart-btn"); cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
    if (btn && btn.classList.contains("add-btn")) { btn.classList.add("added"); btn.textContent = ui("added"); setTimeout(() => { btn.classList.remove("added"); btn.textContent = "+ " + ui("add"); }, 1400); }
    toast(P(id).name[lang] + " " + ui("toastAdd"));
    openCart();
  }

  function renderCart() {
    const n = count();
    $$("[data-cart-count]").forEach(el => { el.textContent = n; el.classList.toggle("has", n > 0); });
    const items = Object.keys(cart).filter(id => P(id));
    $("[data-cart-items]").innerHTML = items.map(id => {
      const p = P(id);
      return `<div class="citem">
        <img src="${p.img}" alt="">
        <div><h4>${p.name[lang]}</h4><small>${money2(p.price)} ${ui("each")}</small><br>
          <div class="qty"><button data-dec="${id}" aria-label="-">−</button><span>${cart[id]}</span><button data-inc="${id}" aria-label="+">+</button></div></div>
        <div class="citem__right"><b>${money2(p.price * cart[id])}</b><button class="remove" data-rm="${id}">${ui("remove")}</button></div>
      </div>`;
    }).join("");
    $("[data-cart-empty]").style.display = n ? "none" : "block";
    $(".addon").style.display = n ? "grid" : "none";
    $("[data-addon]").checked = addon;
    const sub = subtotal();
    $("[data-cart-sub]").textContent = money2(sub);
    const left = Math.max(0, SHIP_FREE - sub);
    $("[data-ship-msg]").innerHTML = left > 0 ? ui("shipLeft", { x: money2(left) }) : ui("shipDone");
    $("[data-ship-bar]").style.width = Math.min(100, (sub / SHIP_FREE) * 100) + "%";
    $("[data-checkout]").disabled = !n;
    // upsells: items not in cart, bundles & bestsellers first
    const ups = PRODUCTS.filter(p => !cart[p.id]).sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    $("[data-upsell]").innerHTML = ups.map(p => `
      <div class="ucard"><img src="${p.img}" alt=""><small>${p.was ? ui("save") + " " + money(p.was - p.price) : p.ben[lang][0]}</small>
      <h5>${p.name[lang]}</h5><div class="ucard__foot"><b>${money2(p.price)}</b><button class="add-mini" data-add="${p.id}" aria-label="${ui("add")}">+</button></div></div>`).join("");
    $(".upsell").style.display = ups.length ? "block" : "none";
  }

  function openCart() { $("[data-cart]").classList.add("is-open"); $("[data-cart]").setAttribute("aria-hidden", "false"); $("[data-scrim]").classList.add("is-on"); document.body.classList.add("locked"); }
  function closeCart() { $("[data-cart]").classList.remove("is-open"); $("[data-cart]").setAttribute("aria-hidden", "true"); $("[data-scrim]").classList.remove("is-on"); if (!$("[data-modal]").classList.contains("is-open")) document.body.classList.remove("locked"); }
  $$("[data-open-cart]").forEach(b => b.addEventListener("click", openCart));
  $("[data-close-cart]").addEventListener("click", closeCart);
  $("[data-scrim]").addEventListener("click", closeCart);
  $("[data-addon]").addEventListener("change", e => { addon = e.target.checked; save(); renderCart(); });
  $("[data-up-prev]").addEventListener("click", () => { $("[data-upsell]").scrollLeft -= 182; });
  $("[data-up-next]").addEventListener("click", () => { $("[data-upsell]").scrollLeft += 182; });

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"); if (a) { e.preventDefault(); addToCart(a.dataset.add, a); return; }
    const inc = e.target.closest("[data-inc]"); if (inc) { cart[inc.dataset.inc]++; save(); renderCart(); return; }
    const dec = e.target.closest("[data-dec]"); if (dec) { const id = dec.dataset.dec; cart[id]--; if (cart[id] <= 0) delete cart[id]; save(); renderCart(); return; }
    const rm = e.target.closest("[data-rm]"); if (rm) { delete cart[rm.dataset.rm]; save(); renderCart(); return; }
    const reg = e.target.closest("[data-register],[data-quick-register]"); if (reg) { openRegister(reg.dataset.register || reg.dataset.quickRegister); return; }
    const bk = e.target.closest("[data-book]"); if (bk) { openBooking(bk.dataset.book); return; }
    const cp = e.target.closest("[data-copy]"); if (cp) { try { navigator.clipboard.writeText(cp.dataset.copy); } catch (x) {} toast(ui("copied")); }
  });

  /* ---------------- modal ---------------- */
  const modal = $("[data-modal]"), mc = $("[data-modal-content]");
  function openModal(html) { mc.innerHTML = html; modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("locked"); setTimeout(() => { const f = $("input", mc); if (f) f.focus(); }, 350); }
  function closeModal() { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); if (!$("[data-cart]").classList.contains("is-open")) document.body.classList.remove("locked"); }
  $("[data-close-modal]").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); closeCart(); closeOwner(); } });

  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const ref = p => p + "-" + Math.floor(1000 + Math.random() * 9000);
  const lockSVG = '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  const mailSVG = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  const cardFields = () => `
    <div class="paybar"><button type="button" data-wallet>Apple Pay</button><button type="button" data-wallet>Google Pay</button></div>
    <div class="divider">${ui("orPay")}</div>
    <div class="stripe"><input name="card" inputmode="numeric" placeholder="${ui("card")}  ·  4242 4242 4242 4242" autocomplete="cc-number" maxlength="19">
      <div class="stripe__row"><input name="exp" placeholder="${ui("exp")}" maxlength="7" autocomplete="cc-exp"><input name="cvc" placeholder="${ui("cvc")}" maxlength="4" autocomplete="cc-csc"></div></div>`;
  function checkReq(form, names) {
    let ok = true;
    names.forEach(n => { const i = form.elements[n]; const bad = !i.value.trim() || (n === "email" && !validEmail(i.value)); i.classList.toggle("err", bad); if (bad) ok = false; });
    return ok;
  }
  function busy(btn) { btn.disabled = true; btn.dataset.txt = btn.innerHTML; btn.innerHTML = "•••"; }
  function attachCardFormat(form) {
    const c = form.elements.card; if (!c) return;
    c.addEventListener("input", () => { c.value = c.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); });
    const ex = form.elements.exp; ex.addEventListener("input", () => { let v = ex.value.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + " / " + v.slice(2); ex.value = v; });
    $$("[data-wallet]", form).forEach(w => w.addEventListener("click", () => { c.value = "4242 4242 4242 4242"; ex.value = "12 / 28"; form.elements.cvc.value = "123"; form.requestSubmit(); }));
  }

  /* --- checkout --- */
  function openCheckout() {
    closeCart();
    const subs = store.get("bh_subs", []);
    let promo = subs.length > 0;
    const render = () => {
      const f = $("form", mc), method = f ? f.elements.ship.value : "pickup";
      const sub = subtotal();
      const ship = method === "pickup" ? 0 : method === "local" ? (sub >= SHIP_FREE ? 0 : 6.99) : 12.99;
      const disc = promo ? +(sub * 0.1).toFixed(2) : 0;
      const base = sub - disc + ship, gst = base * 0.05, qst = base * 0.09975, total = base + gst + qst;
      $("[data-sum]", mc).innerHTML = `
        <div><span>${ui("sub")}</span><span>${money2(sub)}</span></div>
        ${disc ? `<div style="color:var(--em-d)"><span>${ui("disc")}</span><span>−${money2(disc)}</span></div>` : ""}
        <div><span>${ui("ship")}</span><span>${ship ? money2(ship) : ui("free")}</span></div>
        <div><span>${ui("gst")}</span><span>${money2(gst)}</span></div>
        <div><span>${ui("qst")}</span><span>${money2(qst)}</span></div>
        <div class="total"><span>${ui("total")}</span><span>${money2(total)}</span></div>`;
      $("[data-pay]", mc).innerHTML = lockSVG + ui("pay", { x: money2(total) });
      return total;
    };
    openModal(`
      <span class="m-eyebrow">${ui("co_eyebrow")}</span>
      <h3>${ui("co_title")}</h3><p class="m-sub">${ui("co_sub")}</p>
      <form class="mform" novalidate>
        <div class="mrow"><label class="mfield">${ui("name")}<input name="name" autocomplete="name"></label><label class="mfield">${ui("email")}<input name="email" type="email" autocomplete="email"></label></div>
        <div class="mfield">${ui("deliv")}<div class="opts">
          <label class="opt"><input type="radio" name="ship" value="pickup" checked>${ui("pickup")}<b>${ui("free")}</b></label>
          <label class="opt"><input type="radio" name="ship" value="local">${ui("local")}<b>${subtotal() >= SHIP_FREE ? ui("free") : money2(6.99)}</b></label>
          <label class="opt"><input type="radio" name="ship" value="post">${ui("post")}<b>${money2(12.99)}</b></label></div></div>
        ${cardFields()}
        <div class="mrow" style="grid-template-columns:1fr auto"><input class="mfield-in" name="promo" placeholder="${ui("promo")}" style="padding:12px 14px;border-radius:12px;border:1px solid var(--line)"><button type="button" class="btn btn--line btn--sm" data-promo>${ui("apply")}</button></div>
        <div class="summary" data-sum></div>
        <button class="btn btn--glow btn--block btn--lg" data-pay type="submit"></button>
        <p class="secure">${lockSVG}${ui("secure")}</p>
      </form>`);
    const f = $("form", mc); attachCardFormat(f); render();
    $$("input[name=ship]", f).forEach(r => r.addEventListener("change", render));
    $("[data-promo]", f).addEventListener("click", () => { if (f.elements.promo.value.trim().toUpperCase() === "BIOHUB10") { promo = true; render(); toast("BIOHUB10 ✓"); } else f.elements.promo.classList.add("err"); });
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!checkReq(f, ["name", "email", "card", "exp", "cvc"])) return;
      const total = render(), btn = $("[data-pay]", f); busy(btn);
      setTimeout(() => {
        const r = ref("BH");
        const orders = store.get("bh_orders", []);
        orders.unshift({ ref: r, date: new Date().toISOString(), name: f.elements.name.value, email: f.elements.email.value,
          items: Object.keys(cart).map(id => P(id).name.en + " ×" + cart[id]).join("; ") + (addon ? "; Red Light session" : ""),
          delivery: f.elements.ship.value, total: total.toFixed(2) });
        store.set("bh_orders", orders);
        const email = f.elements.email.value;
        cart = {}; addon = false; save(); renderCart();
        mc.innerHTML = `<div class="done"><div class="check">✓</div><h3>${ui("ok_order")}</h3><p>${ui("ok_order_p", { e: email })}</p>
          <span class="ref">${ui("ref")} #${r}</span>
          <div class="done__acts"><button class="btn btn--glow btn--block" data-close-modal2>${ui("keep")}</button></div>
          <p class="notify">${mailSVG}${ui("notifyOwner")}</p></div>`;
        $("[data-close-modal2]", mc).addEventListener("click", closeModal);
        renderOwner();
      }, 1300);
    });
  }
  $("[data-checkout]").addEventListener("click", openCheckout);

  /* --- event registration --- */
  const fmtDate = (iso, o) => new Date(iso).toLocaleString(loc(), o);
  function icsFor(ev) {
    const s = new Date(ev.date), en = new Date(s.getTime() + ev.dur * 60000);
    const f = d => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Montreal Biohack Hub//EN", "BEGIN:VEVENT", "UID:" + ev.id + "@biohubmtl.ca", "DTSTAMP:" + f(new Date()),
      "DTSTART:" + f(s), "DTEND:" + f(en), "SUMMARY:" + ev.t[lang], "LOCATION:Montreal Biohack Hub, Plateau-Mont-Royal, Montréal QC H2W 1Y8", "DESCRIPTION:" + ev.d[lang], "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    return URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  }
  function openRegister(id) {
    const ev = E(id); if (!ev) return;
    const paid = ev.price > 0, left = ev.cap - ev.taken;
    openModal(`
      <span class="m-eyebrow">${ui("reg_eyebrow")} · ${fmtDate(ev.date, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</span>
      <h3>${ev.t[lang]}</h3><p class="m-sub">${paid ? ui("reg_paid_sub") : ui("reg_free_sub")} · ${ui("spotsLeft", { n: left })}</p>
      <form class="mform" novalidate>
        <div class="mrow"><label class="mfield">${ui("name")}<input name="name" autocomplete="name"></label><label class="mfield">${ui("email")}<input name="email" type="email" autocomplete="email"></label></div>
        <div class="mrow">
          <label class="mfield">${ui("lang")}<select name="lang"><option value="fr" ${lang === "fr" ? "selected" : ""}>Français</option><option value="en" ${lang === "en" ? "selected" : ""}>English</option></select></label>
          <div class="mfield">${ui("tix")}<div class="stepper"><span data-unit>${paid ? money2(ev.price) : ui("free")}</span><div class="qty"><button type="button" data-q="-1">−</button><span data-qn>1</span><button type="button" data-q="1">+</button></div></div></div>
        </div>
        ${paid ? cardFields() + `<div class="summary" data-sum></div>` : ""}
        <button class="btn btn--glow btn--block btn--lg" data-go type="submit"></button>
        ${paid ? `<p class="secure">${lockSVG}${ui("secure")}</p>` : ""}
      </form>`);
    const f = $("form", mc); let q = 1;
    const upd = () => {
      $("[data-qn]", f).textContent = q;
      const tot = ev.price * q * 1.14975;
      if (paid) $("[data-sum]", f).innerHTML = `<div><span>${q} × ${money2(ev.price)}</span><span>${money2(ev.price * q)}</span></div><div><span>${ui("gst")} + ${ui("qst")}</span><span>${money2(ev.price * q * 0.14975)}</span></div><div class="total"><span>${ui("total")}</span><span>${money2(tot)}</span></div>`;
      $("[data-go]", f).innerHTML = paid ? lockSVG + ui("payTix", { x: money2(tot) }) : ui("confirmRsvp");
      return tot;
    };
    $$("[data-q]", f).forEach(b => b.addEventListener("click", () => { q = Math.min(Math.max(1, q + +b.dataset.q), Math.min(6, left)); upd(); }));
    if (paid) attachCardFormat(f);
    upd();
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!checkReq(f, paid ? ["name", "email", "card", "exp", "cvc"] : ["name", "email"])) return;
      const tot = upd(); busy($("[data-go]", f));
      setTimeout(() => {
        const r = ref("EV"), email = f.elements.email.value;
        const regs = store.get("bh_regs", []);
        regs.unshift({ ref: r, date: new Date().toISOString(), type: "event", item: ev.t.en, when: ev.date, name: f.elements.name.value, email, lang: f.elements.lang.value, qty: q, paid: paid ? tot.toFixed(2) : "0 (RSVP)" });
        store.set("bh_regs", regs);
        ev.taken = Math.min(ev.cap, ev.taken + q); renderEvents();
        mc.innerHTML = `<div class="done"><div class="check">✓</div><h3>${ui("ok_reg")}</h3><p>${ui("ok_reg_p", { e: email })}</p>
          <span class="ref">#${r} · ${fmtDate(ev.date, { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}</span>
          <div class="done__acts"><a class="btn btn--dark btn--block" href="${icsFor(ev)}" download="${ev.id}-biohack-hub.ics">${ui("addCal")}</a>
          <button class="btn btn--line btn--block" data-close-modal2>${ui("keep")}</button></div>
          <p class="notify">${mailSVG}${ui("notifyOwner")}</p></div>`;
        $("[data-close-modal2]", mc).addEventListener("click", closeModal);
        renderOwner();
      }, paid ? 1300 : 700);
    });
  }

  /* --- service booking --- */
  function openBooking(id) {
    const s = S(id); if (!s) return;
    const days = []; const d = new Date(); d.setHours(12);
    while (days.length < 8) { d.setDate(d.getDate() + 1); if (d.getDay() > 0 && d.getDay() < 6) days.push(new Date(d)); }
    const slots = ["8:00", "10:30", "12:00", "14:30", "16:00", "17:30"];
    openModal(`
      <span class="m-eyebrow">${ui("bk_eyebrow")} · ${s.min} ${ui("min")} · ${money(s.price)}</span>
      <h3>${s.t[lang]}</h3><p class="m-sub">${ui("bk_sub")}</p>
      <form class="mform" novalidate>
        <div class="mrow"><label class="mfield">${ui("name")}<input name="name" autocomplete="name"></label><label class="mfield">${ui("email")}<input name="email" type="email" autocomplete="email"></label></div>
        <label class="mfield">${ui("day")}<select name="day">${days.map(x => `<option value="${x.toISOString().slice(0, 10)}">${x.toLocaleDateString(loc(), { weekday: "long", month: "long", day: "numeric" })}</option>`).join("")}</select></label>
        <div class="mfield">${ui("time")}<div class="slots">${slots.map((t, i) => `<label><input type="radio" name="slot" value="${t}" ${i === 1 ? "checked" : ""}><span>${lang === "fr" ? t.replace(":", " h ") : t}</span></label>`).join("")}</div></div>
        <div class="opts"><label class="opt"><input type="radio" name="pay" value="later" checked>${ui("payLater")}<b>${money(s.price)}</b></label>
          <label class="opt"><input type="radio" name="pay" value="now">${ui("payNow")}<b>${money2(s.price * .95)}</b></label></div>
        <button class="btn btn--glow btn--block btn--lg" type="submit">${ui("confirmBk")}</button>
      </form>`);
    const f = $("form", mc);
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!checkReq(f, ["name", "email"])) return;
      busy($("button[type=submit]", f));
      setTimeout(() => {
        const r = ref("SV"), email = f.elements.email.value;
        const regs = store.get("bh_regs", []);
        regs.unshift({ ref: r, date: new Date().toISOString(), type: "service", item: s.t.en, when: f.elements.day.value + " " + f.elements.slot.value, name: f.elements.name.value, email, lang, qty: 1, paid: f.elements.pay.value === "now" ? (s.price * .95).toFixed(2) : "at visit" });
        store.set("bh_regs", regs);
        mc.innerHTML = `<div class="done"><div class="check">✓</div><h3>${ui("ok_bk")}</h3><p>${ui("ok_bk_p", { e: email })}</p><span class="ref">#${r}</span>
          <div class="done__acts"><button class="btn btn--glow btn--block" data-close-modal2>${ui("keep")}</button></div><p class="notify">${mailSVG}${ui("notifyOwner")}</p></div>`;
        $("[data-close-modal2]", mc).addEventListener("click", closeModal);
        renderOwner();
      }, 800);
    });
  }

  /* ---------------- events ---------------- */
  let evFilter = "all";
  const clockSVG = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  const pinSVG = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  function renderEvents() {
    const list = EVENTS.filter(e => evFilter === "all" || (evFilter === "free" ? !e.price : e.price));
    $("[data-events]").innerHTML = list.length ? list.map((e, i) => {
      const d = new Date(e.date), left = e.cap - e.taken;
      return `<article class="erow" style="animation-delay:${i * 70}ms">
        <div class="erow__date"><small>${d.toLocaleDateString(loc(), { month: "short" }).replace(".", "")}</small><b>${d.getDate()}</b><i>${d.toLocaleDateString(loc(), { weekday: "short" }).replace(".", "")}</i></div>
        <div class="erow__main">
          <span class="tag ${e.price ? "tag--paid" : "tag--free"}">${e.price ? money(e.price) : ui("free")}</span>
          <h3>${e.t[lang]}</h3>
          <div class="erow__meta"><span>${clockSVG}${d.toLocaleTimeString(loc(), { hour: "numeric", minute: "2-digit" })} · ${e.dur} min</span><span>${pinSVG}${LOC[lang]}</span></div>
        </div>
        <div class="erow__act">
          <span class="erow__spots">${left <= 8 ? ui("spotsLeft", { n: left }) : ""}</span>
          <button class="btn ${e.price ? "btn--glow" : "btn--ghost"} btn--sm" data-register="${e.id}">${left > 0 ? (e.price ? ui("tickets") : ui("rsvp")) : ui("full")}</button>
        </div>
      </article>`;
    }).join("") : `<p class="empty-note">${ui("noEvents")}</p>`;
    const f = EVENTS.find(e => e.featured);
    $("[data-feat-title]").textContent = f.t[lang];
    $("[data-feat-desc]").textContent = f.d[lang] + " — " + fmtDate(f.date, { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }) + " · " + money(f.price);
    $("[data-feat-bar]").style.width = (f.taken / f.cap) * 100 + "%";
    $("[data-feat-spots]").textContent = ui("spotsOf", { t: f.taken, c: f.cap }) + " · " + ui("spotsLeft", { n: f.cap - f.taken });
    $("[data-feat-btn]").dataset.register = f.id;
  }
  $$("[data-ev-tabs] button").forEach(b => b.addEventListener("click", () => {
    $$("[data-ev-tabs] button").forEach(x => x.classList.remove("is-on")); b.classList.add("is-on");
    evFilter = b.dataset.filter; renderEvents();
  }));

  /* hero next-event countdown */
  function nextEvent() { const now = Date.now(); return EVENTS.find(e => new Date(e.date).getTime() > now) || EVENTS[0]; }
  function tick() {
    const ev = nextEvent(); const el = $("[data-countdown]"); if (!el) return;
    $("[data-hero-event]").textContent = ev.t[lang];
    $("[data-quick-register]").dataset.quickRegister = ev.id;
    const tag = $(".float--event .tag"); tag.className = "tag " + (ev.price ? "tag--paid" : "tag--free"); tag.textContent = ev.price ? money(ev.price) : ui("free");
    const ms = new Date(ev.date).getTime() - Date.now();
    if (ms <= 0) { el.textContent = ""; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5);
    el.textContent = d ? ui("countdownIn", { d, h }) : ui("today");
  }

  /* ---------------- services ---------------- */
  function renderServices() {
    $("[data-services]").innerHTML = SERVICES.map(s => `
      <article class="svc" style="${s.glow ? "--glow:" + s.glow : ""}" data-reveal>
        <div class="svc__top"><span class="svc__ico"><svg viewBox="0 0 24 24">${ICO[s.ico]}</svg></span><span class="svc__meta">${s.min} ${ui("min")}</span></div>
        <h3>${s.t[lang]}</h3><p>${s.d[lang]}</p>
        <div class="svc__foot"><span class="svc__price">${money(s.price)}</span><button class="btn btn--dark btn--sm" data-book="${s.id}">${ui("book")} →</button></div>
      </article>`).join("");
    observe();
  }

  /* ---------------- newsletter ---------------- */
  function addSub(o) {
    const subs = store.get("bh_subs", []);
    if (!subs.some(s => s.email.toLowerCase() === o.email.toLowerCase())) subs.unshift(o);
    store.set("bh_subs", subs); renderOwner();
  }
  const nf = $("[data-news-form]");
  nf.addEventListener("submit", e => {
    e.preventDefault();
    const err = $("[data-news-error]"); err.textContent = "";
    const email = nf.elements.email, first = nf.elements.first;
    email.classList.toggle("err", !validEmail(email.value));
    if (!validEmail(email.value)) { err.textContent = ui("err_email"); return; }
    if (!nf.elements.consent.checked) { err.textContent = ui("err_consent"); return; }
    addSub({ date: new Date().toISOString(), first: first.value.trim(), email: email.value.trim(), lang: nf.elements.lang.value,
      interests: $$("input[name=int]:checked", nf).map(i => i.value).join("|"), source: "homepage", consent: "yes" });
    $("[data-news-success]").hidden = false; toast(ui("subOk"));
  });
  $("[data-mini-form]").addEventListener("submit", e => {
    e.preventDefault(); const i = $("input", e.target);
    if (!validEmail(i.value)) { toast(ui("err_email")); return; }
    addSub({ date: new Date().toISOString(), first: "", email: i.value.trim(), lang, interests: "", source: "footer", consent: "yes" });
    i.value = ""; toast(ui("miniOk"));
  });

  /* ---------------- owner demo panel ---------------- */
  let otab = "subs";
  const owner = $("[data-owner]");
  function closeOwner() { owner.classList.remove("is-open"); owner.setAttribute("aria-hidden", "true"); }
  $("[data-owner-open]").addEventListener("click", () => { owner.classList.toggle("is-open"); owner.setAttribute("aria-hidden", !owner.classList.contains("is-open")); renderOwner(); });
  $("[data-owner-close]").addEventListener("click", closeOwner);
  $$("[data-owner-tabs] button").forEach(b => b.addEventListener("click", () => { $$("[data-owner-tabs] button").forEach(x => x.classList.remove("is-on")); b.classList.add("is-on"); otab = b.dataset.otab; renderOwner(); }));
  function csv(rows, name) {
    if (!rows.length) return;
    const keys = Object.keys(rows[0]);
    const esc = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
    const text = [keys.join(",")].concat(rows.map(r => keys.map(k => esc(r[k])).join(","))).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + text], { type: "text/csv" })); a.download = name; a.click();
  }
  function renderOwner() {
    const body = $("[data-owner-body]"); if (!body) return;
    const map = {
      subs: { rows: store.get("bh_subs", []), label: ui("o_subs"), cols: ["email", "lang", "interests"], file: "subscribers.csv" },
      orders: { rows: store.get("bh_orders", []), label: ui("o_orders"), cols: ["ref", "email", "total"], file: "orders.csv" },
      regs: { rows: store.get("bh_regs", []), label: ui("o_regs"), cols: ["item", "email", "paid"], file: "registrations.csv" }
    }[otab];
    const extra = otab === "orders" && map.rows.length ? ` · ${money2(map.rows.reduce((s, r) => s + +r.total, 0))} ${ui("o_rev")}` : "";
    body.innerHTML = `<div class="ostat"><div><b>${map.rows.length}</b><small>${map.label}${extra}</small></div>
      <button class="btn btn--glow btn--sm" data-export ${map.rows.length ? "" : "disabled"}>↓ ${ui("export")}</button></div>
      ${map.rows.length ? `<table class="otable"><thead><tr>${map.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${map.rows.slice(0, 12).map(r => `<tr>${map.cols.map(c => `<td>${r[c] ?? ""}</td>`).join("")}</tr>`).join("")}</tbody></table>` : `<p class="oempty">${ui("o_empty")}</p>`}`;
    const ex = $("[data-export]", body); if (ex) ex.addEventListener("click", () => csv(map.rows, map.file));
  }

  /* ---------------- nav / misc ---------------- */
  const burger = $("[data-burger]"), mnav = $("[data-mnav]");
  burger.addEventListener("click", () => { burger.classList.toggle("is-open"); mnav.classList.toggle("is-open"); });
  $$("a", mnav).forEach(a => a.addEventListener("click", () => { burger.classList.remove("is-open"); mnav.classList.remove("is-open"); }));

  let io;
  function observe() {
    if (!("IntersectionObserver" in window)) { $$("[data-reveal]").forEach(el => el.classList.add("is-in")); return; }
    io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    $$("[data-reveal]:not(.is-in)").forEach(el => io.observe(el));
  }
  // count-up stats
  const cio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; const el = en.target, to = +el.dataset.count; let t0;
    const step = ts => { t0 = t0 || ts; const p = Math.min(1, (ts - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cio.unobserve(el);
  }), { threshold: .5 }) : null;
  $$("[data-count]").forEach(el => cio ? cio.observe(el) : (el.textContent = el.dataset.count));

  function renderAll() { renderProducts(); renderCart(); renderEvents(); renderServices(); renderOwner(); tick(); }
  applyLang(false);
  observe();
  setInterval(tick, 60000);
})();
