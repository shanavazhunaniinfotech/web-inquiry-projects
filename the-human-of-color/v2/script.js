/* =========================================================
   The Human of Color · Version 2 "Atelier" (script)
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "");
  const money2 = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const U = (id, w = 800, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}&fit=crop` : ""}&q=75&auto=format`;
  const params = new URLSearchParams(location.search);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isDesk = () => innerWidth > 960;
  if (reduced) document.documentElement.classList.add("reduced");

  /* ============ PRODUCTS (placeholders until the real catalog) ============ */
  const P = {
    "curl-cream":  { name: "Hibiscus Curl Cream", short: "Soft, frizz-free definition for 3A–4C", price: 24, size: "8 fl oz", img: "1599305090598-fe179d501227", alt: "1619451334792-150fd785ee74", tags: ["define", "moisture"], badge: "Best seller", rating: 4.9, rev: 412, ing: "Hibiscus extract, shea butter, baobab oil, aloe, flaxseed gel.", step: "Define" },
    "growth-oil":  { name: "Rosemary Growth Oil", short: "Scalp-first growth for edges and ends", price: 19, size: "2 fl oz", img: "1608571423539-e951b9b3871e", alt: "1515377905703-c4788e51af15", tags: ["growth"], badge: "#1 Trending", rating: 4.9, rev: 538, ing: "Rosemary, peppermint, Jamaican black castor oil, jojoba.", step: "Nourish" },
    "hair-elixir": { name: "Baobab Shine Elixir", short: "Leave-in slip, softness and shine", price: 22, size: "4 fl oz", img: "1617897903246-719242758050", alt: "1620916297397-a4a5402a3c6c", tags: ["moisture", "define"], badge: "Most loved", rating: 4.9, rev: 351, ing: "Baobab oil, shea butter, marshmallow root, glycerin.", step: "Hydrate" },
    "scalp-serum": { name: "Calm Scalp Serum", short: "Soothes itch and flakes under styles", price: 26, size: "2 fl oz", img: "1576426863848-c21f53c60b19", alt: "1573461160327-b450ce3d8e7f", tags: ["growth"], badge: "", rating: 4.8, rev: 144, ing: "Tea tree, niacinamide, aloe, chamomile.", step: "Soothe" },
    "butter":      { name: "Whipped Shea Butter", short: "Seals moisture into 4C for days", price: 20, size: "6 oz", img: "1624454002302-36b824d7bd0a", alt: "1619451334792-150fd785ee74", tags: ["moisture"], badge: "", rating: 4.8, rev: 176, ing: "Shea butter, mango butter, avocado oil, aloe.", step: "Seal" },
    "cleanse-bar": { name: "Shea Cleansing Bar", short: "Gentle, sulfate-free wash-day cleanse", price: 16, size: "4.5 oz", img: "1590439471364-192aa70c0b53", alt: "1517487881594-2787fef5ebf7", tags: ["moisture"], badge: "", rating: 4.8, rev: 286, ing: "Shea butter, African black soap, coconut oil, oat.", step: "Cleanse" },
    "clay-wash":   { name: "Rhassoul Clay Detox", short: "Monthly reset for build-up and locs", price: 18, size: "5 oz", img: "1503236823255-94609f598e71", alt: "1590439471364-192aa70c0b53", tags: ["define", "growth"], badge: "New", rating: 4.7, rev: 88, ing: "Moroccan rhassoul clay, rose water, aloe, hibiscus.", step: "Detox" },
    "edge-oil":    { name: "Silk Edge Oil", short: "Fuller-looking edges and brows", price: 14, size: "1 fl oz", img: "1600428877878-1a0fd85beda8", alt: "1608571423902-eed4a5ad8108", tags: ["growth"], badge: "", rating: 4.8, rev: 220, ing: "Castor oil, rosemary, biotin, vitamin E.", step: "Edges" },
    "kit-washday": { name: "The Wash Day Ritual", short: "Cleansing Bar + Shine Elixir + Curl Cream", price: 52, compare: 62, size: "3 full sizes", img: "1590439471364-192aa70c0b53", alt: "1599305090598-fe179d501227", items: ["cleanse-bar", "hair-elixir", "curl-cream"], kit: true, tags: [], rating: 4.9, rev: 189, ing: "Shea Cleansing Bar, Baobab Shine Elixir, Hibiscus Curl Cream." },
    "kit-growth":  { name: "The Growth Ritual", short: "Growth Oil + Scalp Serum + Edge Oil", price: 49, compare: 59, size: "3 full sizes", img: "1608571423539-e951b9b3871e", alt: "1576426863848-c21f53c60b19", items: ["growth-oil", "scalp-serum", "edge-oil"], kit: true, tags: [], rating: 4.8, rev: 121, ing: "Rosemary Growth Oil, Calm Scalp Serum, Silk Edge Oil." }
  };
  const SHOP = ["curl-cream", "growth-oil", "hair-elixir", "scalp-serum", "butter", "cleanse-bar", "clay-wash", "edge-oil"];

  /* ============ CURSOR + MAGNETIC ============ */
  if (fine && !reduced) {
    document.documentElement.classList.add("has-cursor");
    const cur = $("#cursor"), lab = $("#cursorLabel");
    let x = -100, y = -100, cx = x, cy = y;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; cur.style.opacity = 1; }, { passive: true });
    const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.setProperty("--x", cx + "px"); cur.style.setProperty("--y", cy + "px"); requestAnimationFrame(loop); };
    loop();
    document.addEventListener("mouseover", (e) => {
      const l = e.target.closest("[data-cursor]"), b = e.target.closest("button,a,input,select,label");
      if (l && !(b && l.contains(b) && b !== l)) { lab.textContent = l.dataset.cursor; cur.classList.add("is-label"); cur.classList.remove("is-link"); }
      else { cur.classList.remove("is-label"); cur.classList.toggle("is-link", !!b); }
    });
    document.addEventListener("mouseleave", () => (cur.style.opacity = 0));
    $$(".magnetic").forEach((m) => {
      m.addEventListener("mousemove", (e) => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      m.addEventListener("mouseleave", () => (m.style.transform = ""));
    });
  }

  /* ============ MODE ============ */
  const TIERS = [{ min: 144, pct: .5 }, { min: 48, pct: .45 }, { min: 0, pct: .4 }];
  const tierFor = (u) => TIERS.find((t) => u >= t.min);
  let mode = params.get("mode") === "business" ? "business" : (localStorage.getItem("hoc-mode") || "personal");
  const isB2B = () => mode === "business";
  const unitPrice = (id) => (isB2B() ? P[id].price * .6 : P[id].price);
  function placePill() { $$(".mode").forEach((g) => { const on = $(".mode__btn.is-on", g), pill = $(".mode__pill", g); if (!on || !on.offsetWidth) return; pill.style.setProperty("--pw", on.offsetWidth + "px"); pill.style.setProperty("--px", on.offsetLeft - 3 + "px"); }); }
  function setMode(m, silent) {
    mode = m; localStorage.setItem("hoc-mode", m);
    document.body.classList.toggle("is-b2b", m === "business");
    $$(".mode__btn").forEach((b) => b.classList.toggle("is-on", b.dataset.mode === m));
    placePill(); renderProducts(); updatePrices(); renderCart();
    if (!silent) toast(m === "business" ? "Business pricing on · wholesale prices shown" : "Personal shopping · retail prices");
  }
  $$(".mode__btn").forEach((b) => b.addEventListener("click", () => { setMode(b.dataset.mode); if (b.closest(".menu")) setTimeout(closeMenu, 500); }));
  $$("[data-setmode]").forEach((b) => b.addEventListener("click", () => { setMode(b.dataset.setmode); goTo("#shop"); }));
  addEventListener("resize", placePill);
  function updatePrices() { $$(".price-js").forEach((el) => { const id = el.dataset.id; el.textContent = isB2B() ? money2(unitPrice(id)) : money(P[id].price); }); }

  /* ============ HEADER / SEARCH / MENU ============ */
  const hdr = $("#hdr");
  const onHdr = () => hdr.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onHdr, { passive: true }); onHdr();
  const search = $("#search"), sIn = $("#searchInput"), sRes = $("#searchResults");
  const openSearch = () => { search.hidden = false; runSearch(""); setTimeout(() => sIn.focus(), 60); };
  const closeSearch = () => (search.hidden = true);
  $("#searchBtn").addEventListener("click", () => (search.hidden ? openSearch() : closeSearch()));
  $("#searchClose").addEventListener("click", closeSearch);
  function runSearch(q) {
    q = q.trim().toLowerCase();
    if (/wholesale|bulk|salon|b2b/.test(q)) { sRes.innerHTML = `<a class="sres" href="#wholesale"><img src="${U("1567894340315-735d7c361db0", 120, 140)}" alt=""><span><b>Wholesale & bulk ordering</b><small>Up to 50% off retail →</small></span></a>`; return; }
    const hit = Object.keys(P).filter((id) => { const p = P[id]; const hay = `${p.name} ${p.short} ${p.ing} ${p.tags.join(" ")} ${p.tags.includes("moisture") ? "4c 4a 4b coily dry" : ""} ${p.tags.includes("define") ? "3a 3b 3c curly frizz curl cream" : ""} ${p.tags.includes("growth") ? "edges scalp locs" : ""}`.toLowerCase(); return !q || q.split(/\s+/).every((w) => hay.includes(w)); }).slice(0, 6);
    sRes.innerHTML = hit.length ? hit.map((id) => `<button class="sres" data-qv="${id}"><img src="${U(P[id].img, 120, 140)}" alt=""><span><b>${P[id].name}</b><small>${isB2B() ? money2(unitPrice(id)) + "/unit" : money(P[id].price)} · ★ ${P[id].rating}</small></span></button>`).join("") : `<p class="tiny">No matches yet. Try “curl cream” or “4C”.</p>`;
  }
  sIn.addEventListener("input", () => runSearch(sIn.value));
  $$(".search__chips button").forEach((b) => b.addEventListener("click", () => { sIn.value = b.textContent; runSearch(b.textContent); }));
  sRes.addEventListener("click", (e) => { const b = e.target.closest("[data-qv]"); if (b) { closeSearch(); openQV(b.dataset.qv); } if (e.target.closest("a")) closeSearch(); });
  const menu = $("#menu");
  const closeMenu = () => (menu.hidden = true);
  $("#burger").addEventListener("click", () => { menu.hidden = false; requestAnimationFrame(placePill); });
  $("#menuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", (e) => { if (e.target === menu || e.target.closest("a")) closeMenu(); });

  /* ============ ANNOUNCEMENT ============ */
  (() => {
    const msgs = $$("#annMsgs p"); let ai = 0, at;
    const show = (i) => { ai = (i + msgs.length) % msgs.length; msgs.forEach((m, k) => m.classList.toggle("is-on", k === ai)); clearTimeout(at); at = setTimeout(() => show(ai + 1), 4500); };
    $$("[data-an]").forEach((b) => b.addEventListener("click", () => show(ai + +b.dataset.an)));
    show(0);
  })();

  /* ============ HERO ============ */
  function heroIn() {
    if (!window.gsap || reduced) return;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__chip", { y: 20, opacity: 0, duration: 1 })
      .from(".hero__h .ln>span", { yPercent: 110, duration: 1.5, stagger: .12 }, .1)
      .from(".hero__sub, .hero__cta", { y: 24, opacity: 0, duration: 1.1, stagger: .1 }, .5)
      .from(".tri__b", { clipPath: "inset(12% 12% 12% 12% round 22px)", duration: 1.8, ease: "expo.inOut" }, .2)
      .from(".tri__b img", { scale: 1.25, duration: 2.2 }, .2)
      .from(".tri__a, .tri__c", { y: 120, opacity: 0, duration: 1.6, stagger: .1 }, .6)
      .from(".tri__rev, .tri__prod, .tri__quiz", { y: 20, opacity: 0, duration: 1, stagger: .1 }, 1.3);
  }
  requestAnimationFrame(heroIn);

  /* ============ PRODUCT SLIDER ============ */
  const track = $("#products"), slider = $("#slider"); let activeTab = "all";
  const wish = new Set(JSON.parse(localStorage.getItem("hoc-wish") || "[]"));
  const TINT = { "curl-cream": "#F3E0D5", "growth-oil": "#EFE3D0", "hair-elixir": "#E7E9DE", "scalp-serum": "#ECE6E1", "butter": "#F1E7DA", "cleanse-bar": "#EEE5DA", "clay-wash": "#F2DCD2", "edge-oil": "#E9E4DC" };
  function renderProducts() {
    const b2b = isB2B();
    track.innerHTML = SHOP.map((id) => { const p = P[id]; return `<article class="pd" data-tags="${p.tags.join(" ")}">
      <div class="pd__media" data-qv="${id}" data-cursor="View" style="--tint:${TINT[id]}">
        ${p.badge ? `<span class="chip pd__badge">${p.badge}</span>` : ""}
        <button class="pd__wish ${wish.has(id) ? "is-on" : ""}" data-wish="${id}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
        <img class="main" src="${U(p.img, 700, 875)}" alt="${p.name}" loading="lazy">
        <img class="alt" src="${U(p.alt, 700, 875)}" alt="" loading="lazy">
        <button class="pd__add" data-add="${id}">${b2b ? "Add case of 12" : "Add to bag"} · ${b2b ? money2(unitPrice(id) * 12) : money(p.price)}</button>
      </div>
      <div class="pd__info">
        <div class="pd__top"><h3 class="pd__name">${p.name}</h3><span class="pd__price">${b2b ? money2(unitPrice(id)) + `<small>/unit · MSRP ${money(p.price)}</small>` : money(p.price)}</span></div>
        <p class="pd__short">${p.short}</p>
        <span class="pd__meta"><span class="st">★★★★★</span> ${p.rating} (${p.rev}) · ${p.size}</span>
      </div></article>`; }).join("") +
      `<article class="pd pd--end"><h3>Not sure which one? <em>Ask your hair.</em></h3><p>Take the 60-second quiz and get a routine built for your texture, with 10% off the set.</p><a href="#quiz" class="btn btn--ink btn--sm"><span>Take the quiz</span><i>↗</i></a></article>`;
    filterProducts(activeTab, true);
    if (typeof renderCrown === "function" && crownReady) renderCrown(crownI, true);
    if (typeof renderSteps === "function") renderSteps();
  }
  function filterProducts(tab, instant) {
    activeTab = tab;
    $$("#shopTabs button").forEach((b) => b.classList.toggle("is-on", b.dataset.tab === tab));
    const cards = $$(".pd:not(.pd--end)", track);
    cards.forEach((c) => c.classList.toggle("is-hidden", tab !== "all" && !c.dataset.tags.split(" ").includes(tab)));
    const n = cards.filter((c) => !c.classList.contains("is-hidden")).length; $("#shopCount").textContent = `${String(n).padStart(2, "0")} products`;
    slider.scrollLeft = 0; shopProg();
    if (!instant && window.gsap && !reduced) gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hidden")), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .05, ease: "expo.out", clearProps: "all" });
  }
  function shopProg() { const m = slider.scrollWidth - slider.clientWidth; const vis = slider.clientWidth / slider.scrollWidth; $("#shopProg").style.width = Math.min(100, (vis + (m > 0 ? slider.scrollLeft / m : 0) * (1 - vis)) * 100) + "%"; }
  slider.addEventListener("scroll", shopProg, { passive: true }); addEventListener("resize", shopProg);
  const step = () => { const c = $(".pd:not(.is-hidden)", track); return c ? c.offsetWidth + 16 : 300; };
  $("#shopPrev").addEventListener("click", () => slider.scrollBy({ left: -step() * 2, behavior: "smooth" }));
  $("#shopNext").addEventListener("click", () => slider.scrollBy({ left: step() * 2, behavior: "smooth" }));
  // drag to scroll (desktop)
  (() => { let down = false, sx = 0, sl = 0, moved = false;
    slider.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.target.closest("button")) return; down = true; moved = false; sx = e.clientX; sl = slider.scrollLeft; slider.style.scrollSnapType = "none"; });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; slider.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { if (!down) return; down = false; slider.style.scrollSnapType = ""; });
    slider.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  })();
  $$("#shopTabs button").forEach((b) => b.addEventListener("click", () => filterProducts(b.dataset.tab)));
  track.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wish]");
    if (w) { const id = w.dataset.wish; wish.has(id) ? wish.delete(id) : wish.add(id); w.classList.toggle("is-on"); localStorage.setItem("hoc-wish", JSON.stringify([...wish])); toast(wish.has(id) ? "Saved to your wishlist" : "Removed from wishlist"); return; }
    if (e.target.closest("[data-add]")) return;
    const q = e.target.closest("[data-qv]"); if (q) openQV(q.dataset.qv);
  });
  // ritual step products (re-rendered for Business pricing)
  function renderSteps() {
    $$("[data-sp]").forEach((el) => { const id = el.dataset.sp, p = P[id]; el.innerHTML = `<img src="${U(p.img, 120, 120)}" alt="${p.name}" data-qv="${id}"><div><b>${p.name}</b><small>${p.size} · ★ ${p.rating} (${p.rev})</small></div><button data-add="${id}" aria-label="Add ${p.name}"><span>${isB2B() ? money2(unitPrice(id)) + "/unit" : money(p.price)}</span><i>+</i></button>`; });
    $$("[data-acc-price]").forEach((el) => { const id = el.dataset.accPrice; el.textContent = isB2B() ? money2(unitPrice(id)) + "/unit" : money(P[id].price); });
  }

  /* ============ RITUAL (accordion) ============ */
  const RIT = [
    { t: "Cleanse", d: "The Shea Cleansing Bar lifts build-up without stripping, so hair stays soft from the very first step.", time: "2 min", where: "In the shower", p: "cleanse-bar", img: "1590439471364-192aa70c0b53", tips: ["Soak hair and scalp completely", "Glide the bar from roots to mid-lengths", "Massage, then rinse with lukewarm water"] },
    { t: "Hydrate", d: "Baobab Shine Elixir pours slip and moisture into every strand. Detangling takes minutes, not hours.", time: "3 min", where: "On soaking-wet hair", p: "hair-elixir", img: "1617897903246-719242758050", tips: ["Apply to soaking-wet hair", "Work it through in four sections", "Finger-detangle from the ends up"] },
    { t: "Define", d: "Hibiscus Curl Cream clumps and seals for soft, frizz-free definition that lasts up to five days.", time: "5 min", where: "Section by section", p: "curl-cream", img: "1599305090598-fe179d501227", tips: ["Rake a nickel-size amount through each section", "Shingle or twist for bigger clumps", "Air-dry or diffuse, then hands off"] }
  ];
  $("#ritAcc").innerHTML = RIT.map((r, i) => `<article class="acc__item ${i === 0 ? "is-open" : ""}">
    <button class="acc__head" aria-expanded="${i === 0}"><span class="acc__n">0${i + 1}</span><span class="acc__t">${r.t}</span><span class="acc__meta"><b>${r.time}</b>${r.where}</span><span class="acc__price" data-acc-price="${r.p}">${money(P[r.p].price)}</span><i class="acc__ico">+</i></button>
    <div class="acc__body"><div><div class="acc__in">
      <div class="acc__img"><img src="${U(r.img, 1100, 690)}" alt="${P[r.p].name}" loading="lazy"></div>
      <div class="acc__copy"><p>${r.d}</p><ol class="acc__tips">${r.tips.map((x) => `<li>${x}</li>`).join("")}</ol><div class="sp" data-sp="${r.p}"></div></div>
    </div></div></div></article>`).join("");
  $("#ritAcc").addEventListener("click", (e) => {
    const q = e.target.closest("img[data-qv]"); if (q) return openQV(q.dataset.qv);
    const h = e.target.closest(".acc__head"); if (!h) return;
    const item = h.parentElement, open = !item.classList.contains("is-open");
    $$("#ritAcc .acc__item").forEach((x) => { x.classList.toggle("is-open", x === item && open); $(".acc__head", x).setAttribute("aria-expanded", x === item && open); });
  });

  /* ============ CROWNS (avatars + routine card) ============ */
  const CROWNS = [
    { t: "Coily, 4A–4C", d: "Shrinkage, dryness and breakage. Your hair drinks moisture fast, so seal it in.", r: ["cleanse-bar", "butter", "curl-cream"] },
    { t: "Curly, 3A–3C", d: "Frizz and lost definition. Light moisture plus a cream that clumps without crunch.", r: ["cleanse-bar", "hair-elixir", "curl-cream"] },
    { t: "Locs & braids", d: "Build-up and itchy scalp under styles. Detox monthly, soothe and refresh weekly.", r: ["clay-wash", "scalp-serum", "hair-elixir"] },
    { t: "Growth & edges", d: "Thinning edges and slow length. Feed the scalp and protect the hairline.", r: ["growth-oil", "scalp-serum", "edge-oil"] },
    { t: "For him", d: "Beards, waves and short coils. Soft, clean and sharp without the grease.", r: ["cleanse-bar", "growth-oil", "butter"] }
  ];
  let crownI = 0, crownReady = false;
  function renderCrown(i, instant) {
    crownI = i; const c = CROWNS[i], b2b = isB2B();
    $$("#crownTabs button").forEach((b) => { b.classList.toggle("is-on", +b.dataset.c === i); b.setAttribute("aria-selected", +b.dataset.c === i); });
    $("#crownName").textContent = c.t; $("#crownDesc").textContent = c.d;
    $("#crownProds").innerHTML = c.r.map((id, k) => `<div class="rpc"><div class="rpc__img" data-qv="${id}"><img src="${U(P[id].img, 500, 500)}" alt="${P[id].name}" loading="lazy"><span>Step ${k + 1} · ${P[id].step}</span></div><div class="rpc__b"><div><b>${P[id].name}</b><small>${b2b ? money2(unitPrice(id)) + "/unit" : money(P[id].price)} · ★ ${P[id].rating}</small></div><button data-add="${id}" aria-label="Add ${P[id].name}">+</button></div></div>`).join("");
    const tot = c.r.reduce((s, id) => s + P[id].price, 0);
    $("#crownTotal").innerHTML = b2b ? `${money2(c.r.reduce((s, id) => s + unitPrice(id), 0))}<small style="font-size:.8rem;color:var(--ink-3);font-weight:500"> /unit set</small>` : `<s>${money2(tot)}</s>${money2(tot * .9)} <span class="save">−10%</span>`;
  }
  $$("#crownTabs button").forEach((b) => b.addEventListener("click", () => renderCrown(+b.dataset.c)));
  $("#crownProds").addEventListener("click", (e) => { if (e.target.closest("[data-add]")) return; const q = e.target.closest("[data-qv]"); if (q) openQV(q.dataset.qv); });
  $("#crownAdd").addEventListener("click", () => { CROWNS[crownI].r.forEach((id) => addToCart(id, isB2B() ? 12 : 1, isB2B() ? { silent: true } : { pct: .1, tag: "Routine −10%", silent: true })); openCart(); });
  crownReady = true;

  /* ============ INGREDIENTS (index list) ============ */
  const INGS = [
    { n: "Shea butter", t: "Seals hydration into thirsty 4C strands and keeps it there for days.", from: "West Africa", best: "4B–4C, dry ends", img: "1624454002302-36b824d7bd0a", in: ["butter", "cleanse-bar"] },
    { n: "Baobab oil", t: "Featherlight omegas that soften and add shine without weighing hair down.", from: "Senegal", best: "All textures, shine", img: "1608571423902-eed4a5ad8108", in: ["hair-elixir"] },
    { n: "Hibiscus", t: "Nature's curl definer. Helps coils clump with a glossy finish.", from: "North Africa", best: "3C–4B, definition", img: "1617897903246-719242758050", in: ["curl-cream"] },
    { n: "Rosemary", t: "A scalp-stimulating classic for fuller-looking edges and length.", from: "Mediterranean", best: "Edges & length", img: "1515377905703-c4788e51af15", in: ["growth-oil", "edge-oil"] },
    { n: "Aloe vera", t: "Soothes itchy scalps and adds slip for gentler detangling.", from: "Sun-grown", best: "Itchy, flaky scalp", img: "1573461160327-b450ce3d8e7f", in: ["scalp-serum", "clay-wash"] }
  ];
  $("#ingList").innerHTML = INGS.map((g, i) => `<li class="${i === 0 ? "is-on" : ""}"><button data-i="${i}" aria-expanded="${i === 0}"><span class="ing__n">0${i + 1}</span><span class="ing__name">${g.n}</span><span class="ing__from">${g.from}</span></button><div class="ing__more"><div><p>${g.t}</p><small>Best for: <b>${g.best}</b></small></div></div></li>`).join("");
  let ingI = -1;
  function showIng(i) {
    if (i === ingI) return; ingI = i; const g = INGS[i];
    $$("#ingList li").forEach((li, k) => { li.classList.toggle("is-on", k === i); $("button", li).setAttribute("aria-expanded", k === i); });
    $("#ingProds").innerHTML = g.in.map((id) => `<button data-qv="${id}"><img src="${U(P[id].img, 80, 80)}" alt="">${P[id].name}</button>`).join("");
    const fr = $("#ingFrame"), img = $("#ingImg");
    fr.classList.add("is-swap"); setTimeout(() => { img.src = U(g.img, 1000, 1100); img.alt = g.n; const done = () => fr.classList.remove("is-swap"); img.complete ? done() : (img.onload = done); }, 300);
  }
  $$("#ingList button").forEach((b) => { b.addEventListener("click", () => showIng(+b.dataset.i)); if (fine) b.addEventListener("mouseenter", () => showIng(+b.dataset.i)); });
  $("#ingProds").addEventListener("click", (e) => { const q = e.target.closest("[data-qv]"); if (q) openQV(q.dataset.qv); });
  showIng(0);

  /* ============ BUNDLE BUILDER ============ */
  (() => {
    let picks = [];
    const slots = $("#builderSlots"), list = $("#builderList"), msg = $("#builderMsg"), btn = $("#builderAdd"), meter = $("#builderMeter");
    const pct = () => (picks.length >= 4 ? .2 : picks.length === 3 ? .15 : 0);
    function draw() {
      slots.innerHTML = [0, 1, 2, 3].map((i) => picks[i] ? `<div class="slot is-full"><img src="${U(P[picks[i]].img, 200, 250)}" alt="${P[picks[i]].name}"><button class="slot__x" data-x="${i}" aria-label="Remove ${P[picks[i]].name}">×</button></div>` : `<div class="slot">${i + 1}</div>`).join("");
      list.innerHTML = SHOP.map((id) => `<button data-pick="${id}" class="${picks.includes(id) ? "is-in" : ""}"><img src="${U(P[id].img, 90, 110)}" alt=""><span>${P[id].name}<small>${money(P[id].price)}</small></span></button>`).join("");
      const tot = picks.reduce((s, id) => s + P[id].price, 0);
      meter.style.width = picks.length * 25 + "%";
      msg.innerHTML = picks.length < 3 ? `Pick ${3 - picks.length} more to unlock 15% off` : `${pct() * 100}% off · ${money2(tot * (1 - pct()))} <s style="opacity:.5">${money2(tot)}</s>${picks.length === 3 ? " · add 1 more for 20%" : ""}`;
      btn.disabled = picks.length < 3;
    }
    list.addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (!b) return; const id = b.dataset.pick; if (picks.includes(id)) picks = picks.filter((x) => x !== id); else if (picks.length < 4) picks.push(id); else toast("Bundles hold up to 4 items"); draw(); });
    slots.addEventListener("click", (e) => { const x = e.target.closest("[data-x]"); if (x) { picks.splice(+x.dataset.x, 1); draw(); } });
    btn.addEventListener("click", () => { const p = pct(); picks.forEach((id) => addToCart(id, 1, { pct: p, tag: `Bundle −${p * 100}%`, silent: true })); picks = []; draw(); openCart(); });
    draw();
  })();

  /* ============ QUIZ ============ */
  (() => {
    const steps = $$(".qstep"), bar = $("#quizBar"), back = $("#quizBack"), txt = $("#quizStepTxt");
    const ans = []; let cur = 0, routine = [];
    const show = (i) => { cur = i; steps.forEach((s) => s.classList.toggle("is-on", +s.dataset.step === i)); bar.style.width = [10, 42, 74, 100][i] + "%"; back.hidden = i === 0 || i === 3; txt.textContent = i < 3 ? `0${i + 1} / 03` : "Your match ✿"; };
    steps.forEach((s, i) => $$(".qopts button", s).forEach((b) => b.addEventListener("click", () => { $$(".qopts button", s).forEach((x) => x.classList.remove("is-sel")); b.classList.add("is-sel"); ans[i] = b.dataset.v; setTimeout(() => (i < 2 ? show(i + 1) : result()), 320); })));
    back.addEventListener("click", () => show(Math.max(0, cur - 1)));
    $("#quizRestart").addEventListener("click", () => { $$(".qopts button").forEach((x) => x.classList.remove("is-sel")); show(0); });
    function result() {
      const [type, goal, por] = ans;
      let a = type === "locs" ? "clay-wash" : "cleanse-bar";
      let b = por === "high" || type === "coily" ? "butter" : "hair-elixir";
      let c = goal === "definition" ? "curl-cream" : goal === "growth" ? "growth-oil" : goal === "repair" ? "hair-elixir" : type === "coily" ? "curl-cream" : "hair-elixir";
      if (type === "locs") { b = "scalp-serum"; c = goal === "growth" ? "growth-oil" : "hair-elixir"; }
      routine = [...new Set([a, b, c])]; if (routine.length < 3) routine.push(goal === "growth" ? "edge-oil" : "curl-cream");
      $("#quizTitle").textContent = `Your ${{ wavy: "Wavy", curly: "Curly", coily: "Coily", locs: "Locs" }[type]} ${{ moisture: "Moisture", definition: "Definition", growth: "Growth", repair: "Repair" }[goal]} Ritual`;
      $("#quizRoutine").innerHTML = routine.map((id, i) => `<div class="qr"><img src="${U(P[id].img, 120, 140)}" alt=""><div><small>Step ${i + 1} · ${P[id].step}</small><b>${P[id].name}</b></div><span class="qr__p">${money(P[id].price)}</span></div>`).join("");
      const tot = routine.reduce((s, id) => s + P[id].price, 0);
      $("#quizWas").textContent = money2(tot); $("#quizNow").textContent = money2(tot * .9);
      show(3);
    }
    $("#quizAdd").addEventListener("click", () => { routine.forEach((id) => addToCart(id, 1, { pct: .1, tag: "Quiz ritual −10%", silent: true })); openCart(); });
  })();

  /* ============ REVIEWS (score + grid) ============ */
  const REVS = [
    { n: "Aaliyah M.", t: "4", h: "4C · high porosity", q: "First curl cream that doesn't leave my 4C crunchy or white. Day four and it's still soft.", p: "curl-cream", img: "1530785602389-07594beb8b73" },
    { n: "Keisha D.", t: "biz", h: "Salon owner, Atlanta", q: "Clients kept asking what I used, so we started retailing it. We reorder every month, and wholesale was easy to set up.", p: "kit-washday", img: "1611432579402-7037e3e2c1e4" },
    { n: "Jasmine R.", t: "3", h: "3B · fine strands", q: "Defined, bouncy and light. My curls finally clump without feeling heavy.", p: "hair-elixir", img: "1517365830460-955ce3ccd263" },
    { n: "Nia W.", t: "4", h: "4A · thinning edges", q: "Three months on the growth oil and my edges are filling back in. I'm not going back.", p: "growth-oil", img: "1531123897727-8f129e1688ce" },
    { n: "Marcus T.", t: "locs", h: "Locs · 6 years", q: "The clay detox keeps my locs fresh with zero build-up. My scalp has never felt this clean.", p: "clay-wash", img: "1507152832244-10d45c7eda57" },
    { n: "Tasha L.", t: "3", h: "3C · mom of two", q: "I use the elixir on me and both my girls. It's gentle, and detangling takes minutes now.", p: "hair-elixir", img: "1611432579699-484f7990b127" },
    { n: "Dr. Renée P.", t: "biz", h: "Cosmetology instructor", q: "Our students learn textured-hair care with these kits. Finally, products that match what we teach.", p: "kit-growth", img: "1589156280159-27698a70f29e" },
    { n: "Brianna S.", t: "4", h: "4B · wigs & braids", q: "Shea butter plus the cleansing bar is my wash-day combo. Moisture lasts all week.", p: "butter", img: "1523824921871-d6f1a15151f1" },
    { n: "Imani K.", t: "locs", h: "Starter locs", q: "The scalp serum stopped the itch in about a week, and it isn't greasy at all.", p: "scalp-serum", img: "1531384441138-2736e62e0919" }
  ];
  const PH = ["1619451334792-150fd785ee74", "1599305090598-fe179d501227", "1573461160327-b450ce3d8e7f", "1608571423539-e951b9b3871e"];
  const rc = (r) => `<article class="rc"><div class="rc__top"><span class="st">★★★★★</span><span>✓ Verified ${r.t === "biz" ? "business" : "buyer"}</span></div><q>${r.q}</q><div class="rc__who"><img src="${U(r.img, 80, 80)}" alt=""><div><b>${r.n}</b><small>${r.h}</small></div><button class="rc__prod" data-qv="${r.p}">${P[r.p].name}</button></div></article>`;
  const REV0 = matchMedia("(max-width: 640px)").matches ? 3 : 6; let revF = "all", revN = REV0;
  function renderRevs(f = revF) {
    if (f !== revF) revN = REV0; revF = f;
    const list = REVS.filter((r) => f === "all" || r.t === f);
    $("#revList").innerHTML = list.slice(0, revN).map((r, i) => rc(r) + (i === 1 ? `<article class="rc rc--photo"><img src="${U(PH[0], 700, 560)}" alt="Customer photo" loading="lazy"></article>` : i === 4 ? `<article class="rc rc--photo"><img src="${U(PH[2], 700, 560)}" alt="Customer photo" loading="lazy"></article>` : "")).join("");
    $("#revMore").hidden = list.length <= revN;
  }
  $("#revList").addEventListener("click", (e) => { const b = e.target.closest("[data-qv]"); if (b) openQV(b.dataset.qv); });
  $("#revMore").addEventListener("click", () => { revN += 6; renderRevs(); });
  $$("#revFilters button").forEach((b) => b.addEventListener("click", () => { $$("#revFilters button").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); renderRevs(b.dataset.f); }));
  renderRevs();

  /* ============ WHOLESALE ============ */
  (() => {
    const r = $("#calcUnits"), AVG = 20;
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

  /* ============ FAQ ============ */
  const FAQ = {
    shop: [["Will this work on my hair type?", "Our range is made first for 3A–4C curls and coils, plus locs and protective styles. Not sure where to start? The 60-second quiz builds your routine."], ["How fast is shipping?", "Orders placed before 3pm ET ship the same day. US delivery takes 2–5 business days and is free over $50."], ["What if it doesn't work for me?", "Our 30-day happy hair promise: if you don't love it, we'll refund or exchange it, even if it's opened."], ["Is it safe for kids and color-treated hair?", "Yes. Every formula is free from sulfates, silicones and parabens, and gentle enough for kids and color-treated hair."], ["Can I pay in installments?", "Yes. Split any order into 4 interest-free payments with Shop Pay Installments at checkout."]],
    biz: [["What's the minimum order?", "12 units in total, mixed across any products. Discounts start at 40% off retail and go up to 50%."], ["Who can open a wholesale account?", "Salons, barbers, stylists, cosmetology schools, retailers, boutiques, nonprofits and organizations. Approval takes about one business day."], ["Do you offer payment terms?", "Approved accounts can pay by card or request Net 30 invoicing after their first order."], ["Can we try samples first?", "Yes. Tick “send me a free sample box” in the application and we'll ship a sampler."], ["Do you make custom kits for schools or events?", "Yes: student kits, gift sets and event bundles. Tell us your numbers in the application."]]
  };
  const renderFAQ = (k) => { $("#faqList").innerHTML = FAQ[k].map(([q, a], i) => `<div class="qa ${i === 0 ? "is-open" : ""}"><button aria-expanded="${i === 0}">${q}<i>+</i></button><div class="qa__a"><div><p>${a}</p></div></div></div>`).join(""); };
  $("#faqList").addEventListener("click", (e) => { const b = e.target.closest(".qa button"); if (!b) return; const o = b.parentElement.classList.toggle("is-open"); b.setAttribute("aria-expanded", o); });
  $$("#faqTabs button").forEach((b) => b.addEventListener("click", () => { $$("#faqTabs button").forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on"); renderFAQ(b.dataset.ft); }));
  renderFAQ("shop");

  /* ============ QUICK VIEW ============ */
  const qv = $("#qv"); let qvQty = 1, qvLast;
  function openQV(id) {
    const p = P[id]; qvQty = isB2B() && !p.kit ? 12 : 1; qvLast = document.activeElement;
    $("#qvMedia").innerHTML = `<div class="qv__main"><img id="qvMain" src="${U(p.img, 900, 1125)}" alt="${p.name}"></div><div class="qv__thumbs"><button class="is-on" data-src="${p.img}"><img src="${U(p.img, 130, 150)}" alt=""></button><button data-src="${p.alt}"><img src="${U(p.alt, 130, 150)}" alt=""></button></div>`;
    $("#qvCopy").innerHTML = `<span class="tiny"><span class="stars">★★★★★</span> ${p.rating} · ${p.rev} reviews</span>
      <h3 id="qvTitle">${p.name}</h3><p style="color:var(--ink-2);margin:0">${p.short}. ${p.size}</p>
      <p class="qv__price">${isB2B() && !p.kit ? money2(unitPrice(id)) + ` <small>per unit · MSRP ${money(p.price)}</small>` : (p.compare ? `<s style="color:var(--ink-3);font-size:1.2rem">${money(p.compare)}</s> ` : "") + money(p.price)}</p>
      <div class="qv__ing"><b>Key ingredients:</b> ${p.ing}</div>
      <div class="qv__tags"><span>Sulfate-free</span><span>Silicone-free</span><span>Paraben-free</span><span>Cruelty-free</span></div>
      <div class="qv__row"><div class="qv__q"><button data-q="-1" aria-label="Less">−</button><span id="qvQ">${qvQty}</span><button data-q="1" aria-label="More">+</button></div><button class="btn btn--ink" style="flex:1" id="qvAdd"><span>Add to bag</span><i>→</i></button></div>
      <p class="tiny" style="margin-top:14px">Free US shipping $50+ · 30-day happy hair promise · Pay in 4</p>`;
    qv.hidden = false; $("#qvClose").focus();
    $("#qvMedia").onclick = (e) => { const t = e.target.closest("[data-src]"); if (!t) return; $$(".qv__thumbs button").forEach((x) => x.classList.toggle("is-on", x === t)); $("#qvMain").src = U(t.dataset.src, 900, 1125); };
    $("#qvCopy").onclick = (e) => { const b = e.target.closest("[data-q]"); if (b) { const st = isB2B() && !p.kit ? 12 : 1; qvQty = Math.max(st, qvQty + +b.dataset.q * st); $("#qvQ").textContent = qvQty; } if (e.target.closest("#qvAdd")) { addToCart(id, qvQty); closeQV(); } };
  }
  const closeQV = () => { qv.hidden = true; qvLast && qvLast.focus && qvLast.focus(); };
  $("#qvClose").addEventListener("click", closeQV);
  qv.addEventListener("click", (e) => { if (e.target === qv) closeQV(); });

  /* ============ CART ============ */
  let cart = JSON.parse(localStorage.getItem("hoc3-cart") || "[]").filter((l) => P[l.id]);
  const cartEl = $("#cart"), veil = $("#cartOverlay");
  const save = () => localStorage.setItem("hoc3-cart", JSON.stringify(cart));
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
  function openCart() { lastFocus = document.activeElement; veil.hidden = false; cartEl.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; window.lenis && lenis.stop(); setTimeout(() => $("#cartClose").focus(), 400); $("#stickyBar").classList.remove("is-on"); }
  function closeCart() { veil.hidden = true; cartEl.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; window.lenis && lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus(); }
  $("#cartBtn").addEventListener("click", openCart); $("#cartClose").addEventListener("click", closeCart); veil.addEventListener("click", closeCart);
  $("#optGift").addEventListener("change", renderCart); $("#optNet").addEventListener("change", renderCart);
  const PAIRS = { "cleanse-bar": ["hair-elixir", "curl-cream", "butter"], "hair-elixir": ["curl-cream", "cleanse-bar", "butter"], "curl-cream": ["hair-elixir", "cleanse-bar", "edge-oil"], "butter": ["hair-elixir", "curl-cream"], "growth-oil": ["scalp-serum", "edge-oil", "clay-wash"], "scalp-serum": ["growth-oil", "clay-wash"], "edge-oil": ["growth-oil", "curl-cream"], "clay-wash": ["scalp-serum", "hair-elixir"], "kit-washday": ["butter", "growth-oil", "edge-oil"], "kit-growth": ["clay-wash", "curl-cream"] };
  const WHY = { "hair-elixir": "Step 2 of your ritual", "curl-cream": "Most re-ordered", "cleanse-bar": "Start wash day right", "butter": "Seals in moisture", "growth-oil": "Best seller", "scalp-serum": "Completes scalp care", "edge-oil": "Finish the look", "clay-wash": "Monthly reset" };
  function upsells() {
    const inC = new Set(cart.map((l) => l.id)); cart.forEach((l) => P[l.id].items && P[l.id].items.forEach((i) => inC.add(i)));
    const sc = {}; cart.forEach((l, i) => (PAIRS[l.id] || []).forEach((u, j) => { if (!inC.has(u)) sc[u] = (sc[u] || 0) + 10 - j + i; }));
    const list = Object.keys(sc).sort((a, b) => sc[b] - sc[a]);
    ["curl-cream", "growth-oil", "hair-elixir", "edge-oil", "butter"].forEach((d) => !inC.has(d) && !list.includes(d) && list.push(d));
    return list.slice(0, 6);
  }
  function renderCart() {
    const n = cart.reduce((s, l) => s + l.qty, 0), b2b = isB2B(); const { sub, sv } = totals();
    $("#cartCount").textContent = n; $("#cartHeadCount").textContent = n;
    const prog = $("#cartProgress");
    if (b2b) {
      const u = units(), max = 144, t = tierFor(u), next = [...TIERS].reverse().find((x) => x.min > u && x.min > 0);
      const msg = u < 12 ? `Add <b>${12 - u} more units</b> to reach the 12-unit minimum` : next ? `<b>${t.pct * 100}% off</b> unlocked · add <b>${next.min - u} units</b> for <b>${next.pct * 100}% off</b>` : `Top tier unlocked: <b>50% off</b> everything`;
      prog.innerHTML = `<p class="cp__msg">${msg}</p><div class="cp__bar"><div class="cp__fill" style="width:${Math.min(100, u / max * 100)}%"></div>${[12, 48, 144].map((m) => `<span class="cp__m ${u >= m ? "is-hit" : ""}" style="left:${m / max * 100}%">${u >= m ? "✓" : ""}</span>`).join("")}</div><div class="cp__lab"><span style="left:${12 / max * 100}%">40%</span><span style="left:${48 / max * 100}%">45%</span><span style="left:100%">50%</span></div>`;
    } else {
      const G = [{ at: 50, l: "free shipping" }, { at: 75, l: "a free satin scrunchie" }], max = 75, next = G.find((g) => sub < g.at);
      const msg = !cart.length ? `Free US shipping on orders over <b>$50</b>` : next ? `You're <b>${money2(next.at - sub)}</b> away from <b>${next.l}</b>` : `You've unlocked <b>free shipping + a free gift</b> ✿`;
      prog.innerHTML = `<p class="cp__msg">${msg}</p><div class="cp__bar"><div class="cp__fill" style="width:${Math.min(100, sub / max * 100)}%"></div>${G.map((g) => `<span class="cp__m ${sub >= g.at ? "is-hit" : ""}" style="left:${g.at / max * 100}%">${sub >= g.at ? "✓" : ""}</span>`).join("")}</div><div class="cp__lab"><span style="left:${50 / max * 100}%">Free shipping</span><span style="left:100%">Free gift</span></div>`;
    }
    const items = $("#cartItems");
    if (!cart.length) {
      items.innerHTML = `<div class="cart__empty"><img src="${U("1599305090598-fe179d501227", 280, 340)}" alt=""><h4>Your bag is waiting</h4><p>Start with our best seller, or let the quiz build your ritual.</p><a href="#quiz" class="btn btn--ink btn--sm" id="emptyQuiz"><span>Take the 60-sec quiz</span><i>→</i></a></div>`;
      $("#emptyQuiz").addEventListener("click", closeCart);
    } else {
      items.innerHTML = cart.map((l) => { const p = P[l.id], { unit, compare } = linePrice(l); return `<div class="ci"><div class="ci__img"><img src="${U(p.img, 160, 190)}" alt=""></div><div><b>${p.name}</b><small>${p.size}${l.tag ? " · " + l.tag : ""}${b2b ? " · " + money2(unit) + "/unit" : ""}</small><div class="ci__q"><button data-cq="-1" data-k="${l.key}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-cq="1" data-k="${l.key}" aria-label="Increase">+</button></div></div><div class="ci__r"><span class="ci__p">${compare && compare > unit ? `<s>${money2(compare * l.qty)}</s>` : ""}${money2(unit * l.qty)}</span><button class="ci__rm" data-rm="${l.key}">Remove</button></div></div>`; }).join("") +
        (!b2b && sub >= 75 ? `<div class="ci"><div class="ci__img" style="display:grid;place-items:center;font-family:var(--serif);font-size:1.6rem;color:var(--wine)">✿</div><div><b>Satin Scrunchie</b><small>Free gift unlocked</small></div><div class="ci__r"><span class="ci__p" style="color:var(--leaf)">FREE</span></div></div>` : "");
    }
    const nudge = $("#cartNudge"), ids = cart.map((l) => l.id);
    const kitHit = ["kit-washday", "kit-growth"].find((k) => !ids.includes(k) && P[k].items.filter((i) => ids.includes(i)).length >= 2);
    if (!b2b && kitHit) { const k = P[kitHit], miss = k.items.find((i) => !ids.includes(i)); nudge.hidden = false; nudge.innerHTML = miss ? `<span>Add <b>${P[miss].name}</b> and switch to <b>${k.name}</b> to save <b>$${k.compare - k.price}</b></span><button data-kit="${kitHit}">Upgrade</button>` : `<span>You have the full <b>${k.name}</b>. Switch to the kit and pay <b>${money(k.price)}</b> instead.</span><button data-kit="${kitHit}">Switch</button>`; }
    else if (b2b && cart.length && units() < 48) { nudge.hidden = false; nudge.innerHTML = `<span>Most salons open with <b>48+ units</b> for <b>45% off</b>. Want help building your first order?</span><button data-scroll="wholesale">Talk to us</button>`; }
    else nudge.hidden = true;
    $("#upsTrack").innerHTML = upsells().map((id) => `<div class="up"><div class="up__img"><img src="${U(P[id].img, 280, 350)}" alt="" loading="lazy"><button data-up="${id}" aria-label="Add ${P[id].name}">+</button></div><small>${WHY[id] || "Pairs well"}</small><b>${P[id].name}</b><span>${b2b ? money2(unitPrice(id)) + "/unit" : money(P[id].price)}</span></div>`).join("");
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
    if (k) { const kit = P[k.dataset.kit]; kit.items.forEach((i) => { const l = cart.find((x) => x.id === i); if (l) l.qty -= 1; }); cart = cart.filter((l) => l.qty > 0); addToCart(k.dataset.kit, 1, { silent: true }); toast(`Upgraded to ${kit.name} · saved $${kit.compare - kit.price}`); return; }
    const s = e.target.closest("[data-scroll]"); if (s) { closeCart(); goTo("#" + s.dataset.scroll); }
  });
  $$(".cart__ups-h button").forEach((b) => b.addEventListener("click", () => $("#upsTrack").scrollBy({ left: +b.dataset.u * 150, behavior: "smooth" })));
  $("#checkout").addEventListener("click", () => toast("Concept checkout · hands off to Shopify Checkout & Shop Pay"));
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-add]"); if (!a || a.closest("#cart")) return; e.stopPropagation(); addToCart(a.dataset.add); });
  (() => { const el = $("#cutoff"); const t = () => { const now = new Date(), c = new Date(now); c.setHours(15, 0, 0, 0); if (now > c) c.setDate(c.getDate() + 1); const m = Math.floor((c - now) / 60000); el.textContent = `${Math.floor(m / 60)}h ${m % 60}m`; }; t(); setInterval(t, 30000); })();

  /* ============ JOIN / EXIT / TOAST / STICKY ============ */
  $("#newsForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.hidden = true; $("#newsOk").hidden = false; });
  const exit = $("#exit"); const closeExit = () => (exit.hidden = true);
  $("#exitClose").addEventListener("click", closeExit); $("#exitNo").addEventListener("click", closeExit);
  exit.addEventListener("click", (e) => { if (e.target === exit) closeExit(); });
  $("#exitForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.outerHTML = `<p class="join__ok" style="margin:14px 0">Your code: <b>CROWN15</b> ✿</p>`; setTimeout(closeExit, 2400); });
  if (params.get("popup") === "1") setTimeout(() => (exit.hidden = false), 1500);
  else if (fine && !sessionStorage.getItem("hoc-v2-exit")) document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY < 8 && scrollY > innerHeight && !sessionStorage.getItem("hoc-v2-exit")) { sessionStorage.setItem("hoc-v2-exit", 1); exit.hidden = false; } });
  let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2600); }
  document.addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (!qv.hidden) return closeQV(); if (!exit.hidden) return closeExit(); if (cartEl.classList.contains("is-open")) return closeCart(); if (!search.hidden) return closeSearch(); if (!menu.hidden) closeMenu(); });
  (() => { const bar = $("#stickyBar"), hero = $(".hero"), foot = $(".foot"); addEventListener("scroll", () => { bar.classList.toggle("is-on", hero.getBoundingClientRect().bottom < 0 && foot.getBoundingClientRect().top > innerHeight && !cartEl.classList.contains("is-open")); }, { passive: true }); })();

  /* ============ SCROLL HELPERS ============ */
  function scrollToY(y) { window.lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: "smooth" }); }
  function goTo(hash) { const el = $(hash); if (!el) return; scrollToY(el.getBoundingClientRect().top + scrollY - 84); }
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute("href"); if (h.length < 2) return; e.preventDefault(); closeMenu(); goTo(h); });

  /* ============ NOTES (?notes=1) ============ */
  const NOTES = [
    ["Announcement bar + header", "A calm rotating message bar answers the top questions one at a time (shipping, quiz discount, wholesale, guarantee). The centered logo header keeps the brand front and center, with the <b>Personal / Business switch</b> and bag always one tap away.", ["Business mode swaps every price to wholesale, adds by the case and turns the cart into a volume-tier tracker"], "Shopify B2B catalogs and company price lists power Business mode."],
    ["Hero (big type + image triptych)", "A confident editorial headline sits on top, with three images underneath: real people on the left and center, the #1 product on the right. Each image also does a job: social proof (4.9 from 1,248), a guided path (quiz) and a one-click add for the best seller.", ["Shoppers can buy without scrolling", "The quiz card catches people who don't know what to buy"], "Custom Online Store 2.0 section with editable image blocks."],
    ["Numbers strip", "Four quick facts in a clean ruled row answer 'does it work and is it clean?' before the shop starts.", null, null],
    ["Best sellers (product slider)", "A classic, familiar shop row that's easy to use on any device: drag, swipe or use the arrows. Each card has a soft colour, a second photo on hover and an 'Add to bag' button that slides up, so buying takes one click.", ["Tabs filter by need; a progress bar shows how much is left", "Ends with a quiz card so undecided shoppers aren't lost"], "Shopify collections sorted by best selling + quantity rules for case packs."],
    ["Shop by hair type", "Shoppers tap the photo that looks like their hair, and a routine card shows three matched products with a 10% routine price. Faces make it personal and easy to choose.", null, "Collections + hair-type metafields, bundle discount."],
    ["Wash-day ritual (editorial accordion)", "Big, magazine-style rows for each step. Opening a step shows the photo, how-to tips and the product with its own add button. It reads like a guide, not an ad, and the kit bar underneath turns three buys into one box.", null, "Shopify Bundles for the ritual kit; step content from a metaobject."],
    ["Ingredients (index list)", "An elegant list of the five hero botanicals. Hover or tap one to change the large photo and see what it does, what hair it's best for and which products contain it.", ["Claims, origins and 'best for' notes are placeholders until we have the brand's real data"], "Product metafields for ingredients."],
    ["Kits & bundle builder", "Two side-by-side kit cards with clear savings, then a build-your-own bundle with tiered discounts. Bundles are the fastest way to raise average order value.", null, "Shopify Bundles + automatic volume discounts."],
    ["Routine quiz", "A warm, light card with a real photo next to the quiz. Three questions turn 'I don't know what to buy' into a 3-product basket with 10% off.", ["Answers can feed email segments for personalised follow-ups"], "Native section or Octane AI, synced to Klaviyo / Shopify Email."],
    ["Reviews (score + grid)", "A rating summary with star bars builds instant trust, and filters let people find reviews from their own hair type or from professionals. Review cards mix with customer photos, with 'Show more' to keep the page tidy.", ["All names, quotes and numbers are placeholders"], "Judge.me or Okendo with hair-type fields."],
    ["Our story", "A layered photo collage with the logo badge and a short founder quote builds an emotional connection after the proof sections.", ["Copy is a draft for the founder to personalise"], null],
    ["Wholesale hub", "A soft green section so pros instantly know 'this part is for me': tiers, perks, a profit calculator and a short 3-step application, all side by side.", ["'Switch to wholesale prices' sends pros straight into Business mode"], "Shopify B2B: company accounts, price lists, Net 30, quantity rules + Shopify Forms."],
    ["FAQ", "A clean centered list with shopper and business tabs handles the last objections, with a real-person help row.", null, null],
    ["Crown Club signup", "A bold split card turns not-ready visitors into subscribers with 15% off. The exit popup (?popup=1) makes the same offer.", null, "Shopify Email or Klaviyo welcome flow."],
    ["Footer", "Clear paths for shoppers, businesses and help, plus a large wordmark and payment icons as a final trust signal.", null, null]
  ];
  if (params.get("notes") === "1") {
    document.body.classList.add("notes-on");
    const panel = $("#notes"), body = $("#notesBody");
    $$("[data-note]").forEach((s) => (s.dataset.noteLabel = "Why? " + (+s.dataset.note + 1)));
    const show = (n) => { const [t, p, l, s] = NOTES[n]; body.innerHTML = `<h3>${n + 1}. ${t}</h3><p>${p}</p>${l ? `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${s ? `<p class="shopify"><b>Shopify:</b> ${s}</p>` : ""}<div class="notes__nav"><button ${n ? "" : "disabled"} data-nn="${n - 1}">← Previous</button><button ${n < NOTES.length - 1 ? "" : "disabled"} data-nn="${n + 1}">Next →</button></div>`; panel.hidden = false; };
    body.addEventListener("click", (e) => { const b = e.target.closest("[data-nn]"); if (b) { const n = +b.dataset.nn; show(n); const s = $(`[data-note="${n}"]`); if (s) scrollToY(s.getBoundingClientRect().top + scrollY - 90); } });
    $("#notesClose").addEventListener("click", () => (panel.hidden = true));
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting && !panel.hidden) show(+en.target.dataset.note); }), { rootMargin: "-45% 0px -45% 0px" });
    $$("[data-note]").forEach((s) => io.observe(s));
    show(0);
  }

  /* ============ INIT ============ */
  setMode(mode, true);
  if (document.fonts) document.fonts.ready.then(placePill);

  /* ============ MOTION ============ */
  if (window.Lenis && !reduced) {
    window.lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
  }
  // reveals (IntersectionObserver: robust to jump-scrolling)
  const RV = [".head > *", ".head > div > *", ".val", ".avatars", ".routine", ".acc__item", ".kitbar", ".ing__media", ".ing__list li", ".free", ".kit", ".bld", ".qz", ".score", ".ugc", ".story2__media", ".story2__copy > *", ".pro2__copy > *", ".pro2__side > *", ".faq2__tabs", ".qa", ".help", ".join2", ".foot__top > *"];
  if (!reduced) {
    $$(RV.join(",")).forEach((el) => { if (el.classList.contains("rv") || el.classList.contains("rv-sc")) return; el.classList.add(el.matches(".routine,.kit,.bld,.qz,.join2,.ing__media,.story2__media,.pro2__side > *") ? "rv-sc" : "rv"); el.style.transitionDelay = Math.min([...el.parentElement.children].indexOf(el), 6) * 70 + "ms"; });
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting || en.boundingClientRect.top < 0) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".rv, .rv-sc").forEach((el) => io.observe(el));
  }
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.matchMedia({
      "(min-width: 961px)": () => {
        const a = gsap.to(".tri__a", { y: -110, ease: "none", scrollTrigger: { trigger: ".tri", start: "top bottom", end: "bottom top", scrub: true } });
        const c = gsap.to(".tri__c", { y: -170, ease: "none", scrollTrigger: { trigger: ".tri", start: "top bottom", end: "bottom top", scrub: true } });
        const b = gsap.to(".tri__b img", { scale: 1.08, ease: "none", scrollTrigger: { trigger: ".tri", start: "top bottom", end: "bottom top", scrub: true } });
        return () => { a.kill(); c.kill(); b.kill(); };
      }
    });
    gsap.to(".join__bg", { yPercent: -14, ease: "none", scrollTrigger: { trigger: ".join2", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".story2__media .s-b", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".story2", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".foot__word", { yPercent: 40, opacity: 0, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: ".foot__word", start: "top 98%", once: true } });
    $$("[data-count]").forEach((el) => { const end = +el.dataset.count, dec = +(el.dataset.dec || 0); ScrollTrigger.create({ trigger: el, start: "top 95%", once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: end, duration: 2, ease: "expo.out", onUpdate: () => (el.textContent = end >= 1000 ? Math.round(o.v).toLocaleString() : o.v.toFixed(dec)) }); } }); });
    addEventListener("load", () => ScrollTrigger.refresh());
  } else {
    $$("[data-count]").forEach((el) => (el.textContent = (+el.dataset.count).toLocaleString()));
  }
})();
