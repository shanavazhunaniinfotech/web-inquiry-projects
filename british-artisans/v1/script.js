/* British Artisans — homepage concept interactions */
(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
  const params = new URLSearchParams(location.search);
  const isMobile = () => matchMedia("(max-width:720px)").matches;

  /* ---------------- DATA (placeholder makers & products) ---------------- */
  const MAKERS = {
    thornbury: { name: "Thornbury Pottery", place: "Bridport, Dorset", est: 1998, mono: "TP", img: "1610701596007-11502861dcfa", blurb: "Hand-thrown stoneware made in a converted Dorset dairy, using clay dug twelve miles away.", count: 14 },
    ashcombe: { name: "Ashcombe Leather", place: "Northampton", est: 1921, mono: "AL", img: "1600857062241-98e5dba7f214", blurb: "Four generations of saddlers making bridle-leather bags and wallets that last a lifetime.", count: 11 },
    hearth: { name: "Highland Hearth", place: "Perthshire, Scotland", est: 2016, mono: "HH", img: "1603006905003-be475563bc59", blurb: "Small-batch candles hand-poured in a stone bothy, scented with Scottish botanicals.", count: 9 },
    kestrel: { name: "Kestrel Distillery", place: "Speyside, Scotland", est: 1887, mono: "KD", img: "1470337458703-46ad1756a187", blurb: "A family-run Speyside distillery, still using its original copper stills.", count: 6 },
    wren: { name: "Wren & Bramble", place: "Herefordshire", est: 2009, mono: "W&B", img: "1558642452-9d2a7deb7f62", blurb: "Raw wildflower honey and all-butter shortbread from a working Herefordshire farm.", count: 12 },
    harlow: { name: "Harlow Studio", place: "Jewellery Quarter, Birmingham", est: 2012, mono: "HS", img: "1617038220319-276d3cfab638", blurb: "Recycled gold and freshwater pearls, hand-finished in Birmingham's historic Jewellery Quarter.", count: 18 },
    penrose: { name: "Penrose Stationers", place: "Falmouth, Cornwall", est: 1974, mono: "PS", img: "1517842645767-c639042777db", blurb: "Cloth-bound notebooks and fountain pens, made by hand by the Cornish coast.", count: 8 },
    coppice: { name: "Coppice Workshop", place: "Lake District, Cumbria", est: 2005, mono: "CW", img: "1611486212557-88be5ff6f941", blurb: "Furniture made from fallen Cumbrian oak and ash, finished with natural oils.", count: 7 },
    skye: { name: "Sea & Heather", place: "Isle of Skye", est: 2018, mono: "S&H", img: "1608571423902-eed4a5ad8108", blurb: "Botanical bath and body oils, blended in small batches on the Isle of Skye.", count: 10 },
    brindle: { name: "Brindle Chocolate", place: "Bristol", est: 2014, mono: "BC", img: "1606312619070-d48b4c652a52", blurb: "Bean-to-bar chocolate made in a Bristol railway arch, wrapped by hand.", count: 9 }
  };

  const P = [
    { id: "p1", name: "Hand-thrown Stoneware Mug Set", maker: "thornbury", price: 48, img: "1610701596007-11502861dcfa", cat: "home", for: ["her", "home"], saves: 412, badge: ["Most saved", "gold"], wrap: true, desc: "A set of four speckled stoneware mugs, each thrown and glazed by hand. No two are quite the same.", why: "The thumbprint left in every glaze makes them feel like a personal gift, not a shop-bought one.", pairs: ["p13", "p6"] },
    { id: "p2", name: "Bridle Leather Crossbody Bag", maker: "ashcombe", price: 165, img: "1600857062241-98e5dba7f214", cat: "style", for: ["her"], saves: 356, badge: ["Heritage since 1921", "green"], wrap: true, desc: "Full-grain bridle leather, saddle-stitched by hand in Northampton. Ages beautifully with use.", why: "Made by a fourth-generation saddler. It will still look good in twenty years.", pairs: ["p7", "p8"] },
    { id: "p3", name: "Fig & Cedar Candle", maker: "hearth", price: 34, img: "1602874801007-bd458bb1b8b6", cat: "home", for: ["her", "home"], saves: 389, badge: ["Editor's pick", "gold"], wrap: true, desc: "A 60-hour soy candle poured by hand in Perthshire, with notes of ripe fig, cedar and wood smoke.", why: "Smells like a fireside in a Highland lodge. Our team's most re-bought gift.", pairs: ["p10", "p1"] },
    { id: "p4", name: "Wildflower Honey Trio", maker: "wren", price: 24, img: "1558642452-9d2a7deb7f62", cat: "food", for: ["food", "her"], saves: 241, badge: ["Under £25", ""], wrap: false, desc: "Three raw honeys from different Herefordshire meadows, from spring blossom to late heather.", why: "A tasting flight in a box. Brilliant as a thank-you gift.", pairs: ["p15", "p6"] },
    { id: "p5", name: "Speyside Single Malt Gift Set", maker: "kestrel", price: 72, img: "1470337458703-46ad1756a187", cat: "food", for: ["him", "food"], saves: 298, badge: ["Bestseller", "green"], wrap: true, desc: "A 12-year single malt with two hand-cut crystal tumblers, in a presentation box.", why: "From a distillery still using its 1887 copper stills. A real conversation piece.", pairs: ["p11", "p14"] },
    { id: "p6", name: "Yorkshire Breakfast Tea & Pot", maker: "thornbury", price: 39, img: "1564890369478-c89ca6d9cde9", cat: "food", for: ["home", "food", "her"], saves: 187, badge: null, wrap: true, desc: "A hand-glazed stoneware teapot paired with a caddy of loose-leaf breakfast tea.", why: "The most British gift there is, made properly.", pairs: ["p4", "p1"] },
    { id: "p7", name: "Freshwater Pearl Necklace", maker: "harlow", price: 120, img: "1515562141207-7a88fb7ce338", cat: "style", for: ["her"], saves: 334, badge: ["Gift boxed", ""], wrap: true, desc: "Hand-knotted freshwater pearls on silk, finished with a recycled gold clasp.", why: "Timeless, and made a few streets from where it's designed.", pairs: ["p12", "p3"] },
    { id: "p8", name: "Fountain Pen & Notebook Set", maker: "penrose", price: 58, img: "1517842645767-c639042777db", cat: "style", for: ["him", "her"], saves: 176, badge: null, wrap: true, desc: "A brass fountain pen with a cloth-bound, hand-stitched notebook made in Cornwall.", why: "For the letter-writer, the journaller or the graduate.", pairs: ["p14", "p6"] },
    { id: "p9", name: "Cumbrian Oak Side Table", maker: "coppice", price: 295, img: "1611486212557-88be5ff6f941", cat: "home", for: ["home", "him"], saves: 143, badge: ["Heirloom", "green"], wrap: false, desc: "Made from a single fallen oak, finished with natural oils. Each grain pattern is unique.", why: "A gift that becomes a family piece. Perfect for weddings and new homes.", pairs: ["p13", "p3"] },
    { id: "p10", name: "Skye Botanical Bath Oil", maker: "skye", price: 28, img: "1608571423902-eed4a5ad8108", cat: "well", for: ["her"], saves: 205, badge: ["Under £30", ""], wrap: true, desc: "Seaweed, heather and wild rose oils, blended in small batches on the Isle of Skye.", why: "Turns an ordinary bath into an island escape.", pairs: ["p3", "p11"] },
    { id: "p11", name: "Dark Chocolate Collection", maker: "brindle", price: 22, img: "1606312619070-d48b4c652a52", cat: "food", for: ["food", "her", "him"], saves: 268, badge: ["Stocking filler", ""], wrap: true, desc: "Six single-origin bars made bean-to-bar in Bristol, wrapped in hand-printed paper.", why: "The easiest yes of any gift on this site.", pairs: ["p5", "p4"] },
    { id: "p12", name: "Recycled Gold Hoop Earrings", maker: "harlow", price: 85, img: "1617038220319-276d3cfab638", cat: "style", for: ["her"], saves: 221, badge: null, wrap: true, desc: "Chunky hoops cast in recycled 9ct gold and hand-polished in Birmingham.", why: "Everyday luxury with a clear conscience.", pairs: ["p7", "p10"] },
    { id: "p13", name: "Stoneware Bud Vase", maker: "thornbury", price: 42, img: "1612196808214-b8e1d6145a8c", cat: "home", for: ["home", "her"], saves: 159, badge: null, wrap: true, desc: "A tall, chalk-white bud vase thrown on the wheel and finished with a satin glaze.", why: "Simple, sculptural and at home anywhere.", pairs: ["p1", "p3"] },
    { id: "p14", name: "Field Watch, Brass & Leather", maker: "ashcombe", price: 245, img: "1524592094714-0f0654e20314", cat: "style", for: ["him"], saves: 197, badge: ["Engravable", "green"], wrap: true, desc: "A brass field watch on an Ashcombe bridle-leather strap. Can be engraved on the back.", why: "A milestone gift that gets more meaningful each year.", pairs: ["p8", "p5"] },
    { id: "p15", name: "All-Butter Shortbread Tin", maker: "wren", price: 14, img: "1558961363-fa8fdf82db35", cat: "food", for: ["food", "him"], saves: 133, badge: ["Under £15", ""], wrap: false, desc: "Rich, crumbly shortbread baked with farm butter, packed in a keepsake tin.", why: "The little extra that makes any gift feel complete.", pairs: ["p4", "p6"] },
    { id: "p16", name: "Leather Weekend Backpack", maker: "ashcombe", price: 189, img: "1491637639811-60e2756cc1c7", cat: "style", for: ["him"], saves: 174, badge: null, wrap: false, desc: "Waxed canvas and bridle leather, built for country weekends.", why: "Made in the same workshop as their 1921 saddles.", pairs: ["p14", "p8"] }
  ];
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const gbp = (n) => "£" + n.toLocaleString("en-GB");
  const heartSVG = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0112 6a5.3 5.3 0 019.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg>';
  const extSVG = '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>';

  /* ---------------- GIFT LIST STATE ---------------- */
  const KEY = "ba_giftlist_v1";
  let list = [];
  try { list = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { list = []; }
  list = list.filter((x) => byId[x.id]);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} };
  const inList = (id) => list.some((x) => x.id === id);

  function toggleList(id, force) {
    const has = inList(id);
    const want = force === undefined ? !has : force;
    if (want && !has) list.push({ id, for: "" });
    if (!want && has) list = list.filter((x) => x.id !== id);
    save();
    syncHearts();
    renderList();
    if (want && !has) {
      $$(".giftlist-count").forEach((b) => { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
    }
    return want;
  }
  function syncHearts() {
    $$("[data-heart]").forEach((h) => {
      const on = inList(h.dataset.heart);
      h.classList.toggle("is-on", on);
      h.setAttribute("aria-pressed", on);
      h.setAttribute("aria-label", on ? "Remove from Gift List" : "Save to Gift List");
    });
    $$("[data-list-count]").forEach((c) => (c.textContent = list.length));
    const qs = $("#qvSave");
    if (qs && qs.dataset.id) qs.innerHTML = inList(qs.dataset.id) ? "&#9829; Saved to your Gift List" : "&#9825; Save to Gift List";
  }

  /* ---------------- PRODUCT CARDS ---------------- */
  const card = (p) => {
    const m = MAKERS[p.maker];
    const badges = [];
    if (p.badge) badges.push(`<span class="badge ${p.badge[1] ? "badge--" + p.badge[1] : ""}">${p.badge[0]}</span>`);
    return `<article class="pcard" data-id="${p.id}">
      <div class="pcard__media">
        <img src="${U(p.img, 700)}" alt="${p.name} by ${m.name}" loading="lazy">
        <div class="pcard__badges">${badges.join("")}</div>
        <button class="heart" type="button" data-heart="${p.id}" aria-pressed="false" aria-label="Save to Gift List">${heartSVG}</button>
        <button class="pcard__quick" type="button" data-quick="${p.id}">Quick look</button>
      </div>
      <div class="pcard__body">
        <p class="pcard__maker">${m.name} <span>&middot; ${m.place.split(",")[0]}</span></p>
        <h3 class="pcard__name"><button type="button" data-quick="${p.id}" style="text-align:left">${p.name}</button></h3>
        <p class="pcard__proof">${heartSVG} Saved ${p.saves} times<span class="hide-m">&nbsp;this month</span></p>
        <div class="pcard__row">
          <span class="pcard__price">${gbp(p.price)}</span>
          <button class="pcard__buy" type="button" data-buy="${p.id}">View at maker ${extSVG}</button>
        </div>
      </div>
    </article>`;
  };

  const grid = $("#pgrid");
  let filter = "all", sort = "pop", expanded = false;
  function matches(p, f) {
    if (f === "all") return true;
    if (f === "u50") return p.price < 50;
    if (["home", "food", "style", "well"].includes(f) && p.cat === f) return true;
    return p.for.includes(f);
  }
  function renderGrid(animate) {
    let items = P.filter((p) => matches(p, filter));
    if (sort === "pop") items.sort((a, b) => b.saves - a.saves);
    if (sort === "low") items.sort((a, b) => a.price - b.price);
    if (sort === "high") items.sort((a, b) => b.price - a.price);
    const total = items.length;
    if (!expanded) items = items.slice(0, 8);
    grid.innerHTML = items.map(card).join("");
    $("[data-shown]").textContent = items.length;
    $("#loadMore").hidden = expanded || total <= 8;
    syncHearts();
    if (animate && window.gsap) gsap.from(".pcard", { y: 24, opacity: 0, duration: .6, stagger: .05, ease: "power3.out", clearProps: "all" });
  }
  function setFilter(f, scroll) {
    filter = f; expanded = false;
    $$(".chip").forEach((c) => c.classList.toggle("is-on", c.dataset.filter === f));
    renderGrid(true);
    if (scroll) scrollToEl("#gifts");
  }
  $$(".chip").forEach((c) => c.addEventListener("click", () => setFilter(c.dataset.filter)));
  $("#sortSel").addEventListener("change", (e) => { sort = e.target.value; renderGrid(true); });
  $("#loadMore").addEventListener("click", () => { expanded = true; renderGrid(true); });
  renderGrid(false);

  /* ---------------- SMOOTH SCROLL ---------------- */
  let lenis = null;
  if (window.Lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
  }
  function scrollToEl(sel) {
    const el = typeof sel === "string" ? $(sel) : sel;
    if (!el) return;
    const off = -($("#header").offsetHeight - 2);
    if (lenis) lenis.scrollTo(el, { offset: off });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: "smooth" });
  }
  document.addEventListener("click", (e) => {
    const fl = e.target.closest("[data-filter-link]");
    if (fl) { e.preventDefault(); closeMenus(); setFilter(fl.dataset.filterLink, true); return; }
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href").length > 1) {
      const t = $(a.getAttribute("href"));
      if (t) { e.preventDefault(); closeMenus(); scrollToEl(t); }
    }
  });

  /* ---------------- ANNOUNCEMENT ---------------- */
  const msgs = $$(".announce__msg");
  let mi = 0;
  setInterval(() => { msgs[mi].classList.remove("is-on"); mi = (mi + 1) % msgs.length; msgs[mi].classList.add("is-on"); }, 4500);
  $(".announce__close").addEventListener("click", () => { $("#announce").remove(); });

  /* ---------------- HEADER ---------------- */
  const header = $("#header");
  const hero = $(".hero");
  const onScroll = () => {
    const y = scrollY;
    const heroEnd = hero.offsetTop + hero.offsetHeight - header.offsetHeight;
    header.classList.toggle("is-solid", y > 40 || $("#mnav").hidden === false);
    $("#mbar").classList.toggle("is-on", y > heroEnd * .6);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const mega = $(".has-mega");
  const megaBtn = $(".nav__link", mega);
  let megaT;
  const openMega = (o) => { mega.classList.toggle("is-open", o); megaBtn.setAttribute("aria-expanded", o); if (o) header.classList.add("is-solid"); else onScroll(); };
  mega.addEventListener("mouseenter", () => { clearTimeout(megaT); openMega(true); });
  mega.addEventListener("mouseleave", () => { megaT = setTimeout(() => openMega(false), 160); });
  megaBtn.addEventListener("click", () => openMega(!mega.classList.contains("is-open")));

  const burger = $("#burger"), mnav = $("#mnav");
  burger.addEventListener("click", () => {
    const o = mnav.hidden;
    mnav.hidden = !o;
    burger.setAttribute("aria-expanded", o);
    document.body.style.overflow = o ? "hidden" : "";
    if (lenis) o ? lenis.stop() : lenis.start();
    onScroll();
  });
  function closeMenus() {
    openMega(false);
    if (!mnav.hidden) { mnav.hidden = true; burger.setAttribute("aria-expanded", false); document.body.style.overflow = ""; if (lenis) lenis.start(); onScroll(); }
  }

  /* ---------------- DRAWER ---------------- */
  const drawer = $("#drawer"), scrim = $("#scrim");
  let lastFocus = null;
  function lockScroll(on) { document.body.style.overflow = on ? "hidden" : ""; if (lenis) on ? lenis.stop() : lenis.start(); }
  function openDrawer() {
    closeMenus(); closeAllModals();
    lastFocus = document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add("is-on"));
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    lockScroll(true);
    setTimeout(() => $(".drawer__close").focus(), 300);
  }
  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    scrim.classList.remove("is-on");
    setTimeout(() => (scrim.hidden = true), 400);
    lockScroll(false);
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-open-list]").forEach((b) => b.addEventListener("click", openDrawer));
  $("[data-close]", drawer).addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);

  function renderList() {
    const items = list.map((x) => ({ ...byId[x.id], for_: x.for }));
    drawer.classList.toggle("is-empty", !items.length);
    $("#listEmpty").hidden = !!items.length;
    $("#listItems").innerHTML = items.map((p) => {
      const m = MAKERS[p.maker];
      return `<li class="ditem">
        <img src="${U(p.img, 200)}" alt="">
        <div>
          <div class="ditem__top"><div><small>${m.name}</small><h4>${p.name}</h4></div><button class="ditem__rm" type="button" data-rm="${p.id}">Remove</button></div>
          <div class="ditem__row">
            <select class="ditem__for" data-for="${p.id}" aria-label="Who is this gift for?">
              ${["", "Partner", "Mum", "Dad", "Friend", "Sibling", "Colleague", "Me!"].map((o) => `<option value="${o}" ${o === p.for_ ? "selected" : ""}>${o || "Gift for…"}</option>`).join("")}
            </select>
            <span class="ditem__price">${gbp(p.price)}</span>
          </div>
          <div class="ditem__row"><small style="text-transform:none;letter-spacing:0;font-weight:600;color:var(--muted)">${p.wrap ? "🎁 Gift wrap available" : "Ships from " + m.place.split(",")[0]}</small><button class="ditem__buy" type="button" data-buy="${p.id}">Buy from maker &rarr;</button></div>
        </div>
      </li>`;
    }).join("");

    const total = items.reduce((s, p) => s + p.price, 0);
    $("#listTotal").textContent = gbp(total);

    // Progress incentive: 3 gifts unlocks printable gift tags (email capture)
    const n = items.length, goal = 3;
    $("#progBar").style.width = Math.min(100, (n / goal) * 100) + "%";
    $("#progTxt").innerHTML = n >= goal
      ? "<b>Unlocked!</b> Email yourself this list below to get our free printable gift-tag set."
      : `Save <b>${goal - n} more gift${goal - n > 1 ? "s" : ""}</b> to unlock our free printable gift-tag set`;

    // Upsells: pairings of saved items not already saved; fallback to popular
    let ups = [];
    items.forEach((p) => p.pairs.forEach((id) => { if (!inList(id) && !ups.includes(id)) ups.push(id); }));
    if (ups.length < 4) P.slice().sort((a, b) => b.saves - a.saves).forEach((p) => { if (!inList(p.id) && !ups.includes(p.id)) ups.push(p.id); });
    ups = ups.slice(0, 6);
    $(".drawer__upsell h3").textContent = items.length ? "Pairs beautifully with" : "Most-loved right now";
    $("#upsellRail").innerHTML = ups.map((id) => {
      const p = byId[id];
      return `<div class="ups"><img src="${U(p.img, 300)}" alt="${p.name}" loading="lazy"><b>${p.name}</b><small>${MAKERS[p.maker].name} &middot; ${gbp(p.price)}</small><button type="button" data-add="${p.id}">+ Add</button></div>`;
    }).join("");
  }
  drawer.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-rm]"); if (rm) toggleList(rm.dataset.rm, false);
    const add = e.target.closest("[data-add]"); if (add) { toggleList(add.dataset.add, true); toast(`<b>Added</b> to your Gift List`); }
  });
  drawer.addEventListener("change", (e) => {
    const s = e.target.closest("[data-for]");
    if (s) { const it = list.find((x) => x.id === s.dataset.for); if (it) { it.for = s.value; save(); } }
  });
  $("#shareList").addEventListener("click", async () => {
    const text = "My British Artisans gift list:\n" + list.map((x) => `• ${byId[x.id].name} (${MAKERS[byId[x.id].maker].name}) ${gbp(byId[x.id].price)}`).join("\n");
    try {
      if (navigator.share) await navigator.share({ title: "My Gift List", text });
      else { await navigator.clipboard.writeText(text); toast("<b>Copied!</b> Paste your Gift List anywhere to share it"); }
    } catch (e) { /* cancelled */ }
  });
  $("#buyAll").addEventListener("click", () => {
    const makers = [...new Set(list.map((x) => MAKERS[byId[x.id].maker].name))];
    toast(`<span class="spin"></span>Opening <b>${makers.length} maker shop${makers.length > 1 ? "s" : ""}</b> in new tabs&hellip;`, 3200);
  });

  /* ---------------- HEART / BUY / QUICK (delegated) ---------------- */
  document.addEventListener("click", (e) => {
    const h = e.target.closest("[data-heart]");
    if (h) {
      const on = toggleList(h.dataset.heart);
      h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
      toast(on ? `<b>Saved</b> to your Gift List &middot; <button type="button" data-open-list-toast>View list</button>` : "Removed from your Gift List");
      return;
    }
    const b = e.target.closest("[data-buy]");
    if (b) { clickOut(b.dataset.buy); return; }
    const q = e.target.closest("[data-quick]");
    if (q) { openQuick(q.dataset.quick); return; }
    if (e.target.closest("[data-open-list-toast]")) { openDrawer(); return; }
    if (e.target.closest("[data-open-finder]")) { e.preventDefault(); closeAllModals(); if (drawer.classList.contains("is-open")) closeDrawer(); closeMenus(); scrollToEl("#finder"); }
  });

  function clickOut(id) {
    const p = byId[id], m = MAKERS[p.maker];
    if (!inList(id)) toggleList(id, true);
    toast(`<span class="spin"></span>Taking you to <b>${m.name}</b>&hellip; saved to your Gift List so you can find it again`, 3400);
    // Live site: window.open(p.url, "_blank", "noopener") — product metafield custom.external_url (affiliate-ready)
  }

  /* ---------------- TOAST ---------------- */
  const toastEl = $("#toast");
  let toastT;
  function toast(html, ms = 2600) {
    toastEl.innerHTML = html;
    toastEl.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("is-on"), ms);
  }

  /* ---------------- MODALS ---------------- */
  function openModal(m) {
    lastFocus = document.activeElement;
    m.hidden = false;
    requestAnimationFrame(() => m.classList.add("is-on"));
    lockScroll(true);
    setTimeout(() => { const c = $(".modal__close", m); if (c) c.focus(); }, 200);
  }
  function closeModal(m) {
    if (m.hidden) return;
    m.classList.remove("is-on");
    setTimeout(() => (m.hidden = true), 350);
    lockScroll(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function closeAllModals() { $$(".modal").forEach((m) => { if (!m.hidden) closeModal(m); }); closeSearch(); }
  $$(".modal").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    $$(".modal").forEach((m) => !m.hidden && closeModal(m));
    if (drawer.classList.contains("is-open")) closeDrawer();
    closeSearch(); closeMenus();
  });

  function openQuick(id) {
    const p = byId[id], m = MAKERS[p.maker];
    $("#qvImg").src = U(p.img, 1000);
    $("#qvImg").alt = p.name;
    $("#qvMaker").textContent = `${m.name} · ${m.place}`;
    $("#qvTitle").textContent = p.name;
    $("#qvPrice").textContent = gbp(p.price);
    $("#qvDesc").textContent = p.desc;
    $("#qvWhy").textContent = p.why;
    $("#qvMeta").innerHTML = [`Made in ${m.place}`, `${m.name}, est. ${m.est}`, p.wrap ? "Gift wrapping offered by the maker" : "Ships direct from the maker", `Saved ${p.saves} times this month`].map((t) => `<li>${t}</li>`).join("");
    $("#qvBuy").innerHTML = `View at ${m.name} ${extSVG.replace("<svg", '<svg style="width:16px;height:16px"')}`;
    $("#qvBuy").dataset.buy = id;
    $("#qvSave").dataset.id = id;
    syncHearts();
    openModal($("#qv"));
  }
  $("#qvSave").addEventListener("click", (e) => { const on = toggleList(e.currentTarget.dataset.id); toast(on ? "<b>Saved</b> to your Gift List" : "Removed from your Gift List"); });

  /* ---------------- SEARCH ---------------- */
  const search = $("#search"), sInput = $("#searchInput");
  function openSearch() { closeMenus(); search.hidden = false; lockScroll(true); renderSearch(""); setTimeout(() => sInput.focus(), 50); }
  function closeSearch() { if (search.hidden) return; search.hidden = true; lockScroll(false); }
  $("#searchBtn").addEventListener("click", openSearch);
  search.addEventListener("click", (e) => { if (e.target === search || e.target.closest("[data-close]")) closeSearch(); });
  function renderSearch(q) {
    q = q.trim().toLowerCase();
    let res;
    if (!q) res = P.slice().sort((a, b) => b.saves - a.saves).slice(0, 4);
    else if (q.includes("under") || q.includes("£50")) res = P.filter((p) => p.price < 50);
    else res = P.filter((p) => (p.name + " " + MAKERS[p.maker].name + " " + MAKERS[p.maker].place + " " + p.cat + " " + p.desc).toLowerCase().includes(q.replace(/s$/, "")));
    $("#searchRes").innerHTML = (q ? "" : '<p class="search__empty" style="grid-column:1/-1;margin:0 0 -4px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:800">Trending gifts</p>') +
      (res.length ? res.slice(0, 8).map((p) => `<button class="sres" type="button" data-quick="${p.id}"><img src="${U(p.img, 300)}" alt="" loading="lazy"><b>${p.name}</b><small>${MAKERS[p.maker].name} &middot; ${gbp(p.price)}</small></button>`).join("")
        : `<p class="search__empty">No matches for “${q}” yet. Try the <button class="link-btn" type="button" data-open-finder>Gift Finder</button>.</p>`);
  }
  sInput.addEventListener("input", () => renderSearch(sInput.value));
  $$(".search__tags button").forEach((b) => b.addEventListener("click", () => { sInput.value = b.textContent; renderSearch(b.textContent); }));
  $("#searchRes").addEventListener("click", (e) => { if (e.target.closest("[data-quick]")) closeSearch(); });

  /* ---------------- GIFT FINDER QUIZ ---------------- */
  const quiz = $("#quiz"), steps = $$(".quiz__step", quiz), back = $("#quizBack");
  let qStep = 1; const ans = {};
  function goStep(n) {
    qStep = n;
    steps.forEach((s) => s.classList.toggle("is-on", +s.dataset.step === n));
    $("#quizBar").style.width = Math.min(100, n * 33.4) + "%";
    back.hidden = n === 1 || n === 4;
  }
  $$(".quiz__opts button", quiz).forEach((b) => b.addEventListener("click", () => {
    const st = +b.closest("[data-step]").dataset.step;
    $$("button", b.parentNode).forEach((x) => x.classList.remove("is-picked"));
    b.classList.add("is-picked");
    ans[st] = b.dataset.v;
    setTimeout(() => { if (st < 3) goStep(st + 1); else showResults(); }, 260);
  }));
  back.addEventListener("click", () => goStep(Math.max(1, qStep - 1)));
  $("#quizRestart").addEventListener("click", () => { $$(".is-picked", quiz).forEach((x) => x.classList.remove("is-picked")); goStep(1); });
  let qMatches = [];
  function showResults() {
    const who = ans[1], max = +ans[2], love = ans[3];
    const loveCat = { cosy: ["home", "well"], style: ["style"], taste: ["food"], make: ["home"] }[love] || [];
    const min = { 30: 0, 75: 25, 150: 60, 999: 140 }[max] || 0;
    const score = (p) => (p.for.includes(who) ? 3 : 0) + (loveCat.includes(p.cat) ? 2 : 0) + (p.price <= max && p.price >= min ? 3 : p.price <= max ? 1 : -2) + p.saves / 1000;
    qMatches = P.slice().sort((a, b) => score(b) - score(a)).slice(0, 3);
    $("#quizRes").innerHTML = qMatches.map((p) => `<div class="qres">
      <div class="qres__img"><img src="${U(p.img, 400)}" alt="${p.name}" loading="lazy"><button class="heart" type="button" data-heart="${p.id}" aria-label="Save to Gift List">${heartSVG}</button></div>
      <b>${p.name}</b><small>${MAKERS[p.maker].name} &middot; ${gbp(p.price)}</small>
      <button class="link-btn" type="button" data-quick="${p.id}">Quick look</button></div>`).join("");
    syncHearts();
    goStep(4);
  }
  $("#quizSaveAll").addEventListener("click", () => {
    qMatches.forEach((p) => toggleList(p.id, true));
    toast(`<b>3 gifts saved</b> to your Gift List &middot; <button type="button" data-open-list-toast>View list</button>`, 3600);
  });

  /* ---------------- MAKERS RAIL ---------------- */
  const rail = $("#makersRail");
  rail.innerHTML = Object.entries(MAKERS).map(([k, m]) => `<a class="maker" href="#gifts" data-maker="${k}">
    <div class="maker__img"><img src="${U(m.img, 700)}" alt="Work by ${m.name}" loading="lazy"><span class="maker__est">EST. ${m.est}</span></div>
    <div class="maker__body"><span class="maker__mono">${m.mono}</span><h3>${m.name}</h3><p class="maker__loc"><span class="pin"></span>${m.place}</p><p>${m.blurb}</p>
    <div class="maker__foot"><span><b>${m.count}</b> gifts featured</span><span>Meet the maker &rarr;</span></div></div></a>`).join("");
  const step = () => (rail.querySelector(".maker")?.offsetWidth || 340) + 22;
  $("#mkNext").addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
  $("#mkPrev").addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
  const prog = $("#mkProg");
  const railProg = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    const vis = rail.clientWidth / rail.scrollWidth;
    prog.style.width = vis * 100 + "%";
    prog.style.transform = `translateX(${max ? (rail.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`;
  };
  rail.addEventListener("scroll", railProg, { passive: true });
  addEventListener("resize", railProg);
  railProg();
  // drag to scroll on desktop
  let drag = null;
  rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; drag = { x: e.clientX, s: rail.scrollLeft, moved: false }; });
  addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 5) drag.moved = true; rail.scrollLeft = drag.s - dx; });
  addEventListener("pointerup", () => { setTimeout(() => (drag = null), 0); });
  rail.addEventListener("click", (e) => { if (drag && drag.moved) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* ---------------- SPOTLIGHT PRODUCTS ---------------- */
  $("#spotProducts").innerHTML = ["p1", "p13", "p6"].map((id) => { const p = byId[id]; return `<button class="sp" type="button" data-quick="${id}"><img src="${U(p.img, 400)}" alt="${p.name}" loading="lazy"><b>${p.name}</b><span>${gbp(p.price)}</span></button>`; }).join("");

  /* ---------------- FORMS ---------------- */
  $$("form[data-form]").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    $$("input[required]", f).forEach((i) => {
      const bad = !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { const first = $(".is-invalid", f); if (first) first.focus(); return; }
    const msg = {
      letter: "You're in! Your free guide is on its way.",
      remind: "Reminder set. We'll email you two weeks before, with ideas.",
      list: "Gift List sent! Check your inbox (and your free gift tags).",
      exit: "Your guide is on its way. Happy gifting!"
    }[f.dataset.form];
    f.outerHTML = `<div class="form-ok" style="${f.dataset.form === "letter" || f.dataset.form === "exit" ? "color:var(--cream)" : ""}">${msg}</div>`;
    if (f.dataset.form === "exit") setTimeout(() => closeModal($("#exitPop")), 1800);
  }));
  document.addEventListener("input", (e) => { if (e.target.classList.contains("is-invalid")) e.target.classList.remove("is-invalid"); });

  /* ---------------- EXIT INTENT ---------------- */
  const exitPop = $("#exitPop");
  let exitShown = false;
  try { exitShown = sessionStorage.getItem("ba_exit") === "1"; } catch (e) {}
  const showExit = () => {
    if (exitShown || drawer.classList.contains("is-open") || !$("#qv").hidden) return;
    exitShown = true;
    try { sessionStorage.setItem("ba_exit", "1"); } catch (e) {}
    openModal(exitPop);
  };
  if (params.get("popup") === "1") setTimeout(() => { exitShown = false; showExit(); }, 900);
  setTimeout(() => {
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY < 8 && !isMobile()) showExit(); });
  }, 8000);

  /* ---------------- MAGNETIC BUTTONS ---------------- */
  if (matchMedia("(hover:hover)").matches) {
    $$(".magnetic").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener("mouseleave", () => (b.style.transform = ""));
    });
  }

  /* ---------------- GSAP ANIMATIONS ---------------- */
  const counters = () => $$("[data-count]").forEach((c) => (c.textContent = c.dataset.count));
  if (window.gsap && window.ScrollTrigger && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero__title .line > span", { yPercent: 110, duration: 1.2, stagger: .12 })
      .from(".hero .reveal-up", { y: 24, opacity: 0, duration: .9, stagger: .08 }, "-=.8")
      .from(".hero__img--main", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut" }, 0.1)
      .from(".hero__img--main img", { scale: 1.25, duration: 1.8, ease: "expo.out" }, 0.3)
      .from(".hero__img--side", { y: 60, opacity: 0, duration: 1.1 }, 0.6)
      .from(".seal", { scale: 0, rotate: -90, duration: 1, ease: "back.out(1.6)" }, 0.9)
      .from(".hero__pick", { x: 40, opacity: 0, duration: .9 }, 1.1);

    gsap.to(".hero__img--main img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__img--side", { y: -40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    $$(".sec-head, .how__head").forEach((h) => gsap.from(h.children, { y: 34, opacity: 0, duration: 1, stagger: .1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 85%" } }));
    const batch = (sel, opts = {}) => ScrollTrigger.batch(sel, { start: "top 88%", once: true, onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: .9, stagger: .09, ease: "power3.out", clearProps: "transform,opacity", ...opts }) });
    batch(".how__step"); batch(".bento__card"); batch(".cat"); batch(".occ__item", { y: 24 }); batch(".stds__list li"); batch(".review"); batch(".letter__card"); batch(".acc details", { y: 20 }); batch(".maker", { x: 60, y: 0 });
    gsap.from(".quiz", { y: 60, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".finder", start: "top 75%" } });
    gsap.from(".spot__copy > *", { y: 30, opacity: 0, duration: .9, stagger: .07, ease: "power3.out", scrollTrigger: { trigger: ".spot", start: "top 70%" } });
    gsap.fromTo("[data-parallax]", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".spot", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".spot__img", { clipPath: "inset(0 0 100% 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: ".spot", start: "top 75%" } });
    gsap.fromTo(".stds__bg img", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".stds", start: "top bottom", end: "bottom top", scrub: true } });
    $$("[data-count]").forEach((c) => {
      const o = { v: 0 };
      ScrollTrigger.create({ trigger: c, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: +c.dataset.count, duration: 1.8, ease: "power2.out", onUpdate: () => (c.textContent = Math.round(o.v)) }) });
    });
    gsap.from(".join__inner > *", { y: 30, opacity: 0, duration: 1, stagger: .12, ease: "power3.out", scrollTrigger: { trigger: ".join", start: "top 80%" } });
    addEventListener("load", () => ScrollTrigger.refresh());
  } else counters();

  /* ---------------- INIT ---------------- */
  renderList();
  syncHearts();

  /* ---------------- CRO DESIGN NOTES (?notes=1) ---------------- */
  const NOTES = [
    ["Announcement bar", "Three rotating messages that each push a different action: browse guides, use the Gift Finder, or look for gift wrap.", ["Sits above everything, so every visitor sees our main promise: every brand is made in Britain.", "One message opens the Gift Finder directly, for visitors who arrive with no idea what to buy."]],
    ["Header & mega menu", "The menu is built around how people shop for gifts: who it's for, the occasion and the budget. It is not organised by product type.", ["A gold “Gift Finder” button stays in the header on every scroll.", "The Gift List icon with a counter works like a cart. Visitors can see their shortlist growing.", "The mega menu has a featured guide card, which gives a visual nudge into a curated edit."]],
    ["Hero", "Answers 3 questions in 3 seconds: what is this (British-made gifts), why trust it (hand-picked, buy direct), and what do I do (find a gift).", ["Main CTA “Find a gift in 60 seconds” targets the biggest gifting pain: not knowing what to buy.", "“Shopping for” chips give a one-click route into a filtered grid.", "Three trust points under the CTAs answer doubts before they come up.", "The floating Editor's Pick card shows a real product and price above the fold."]],
    ["How it works", "Because visitors buy on the maker's website, we explain this early. No one should be surprised when they leave our site.", ["Clear expectations mean more people click through and fewer bounce.", "Saving to the Gift List is shown as a step, which encourages a second, saved visit."]],
    ["Gift guides (bento)", "Gift guides are the client's main focus, so they come first and are biggest. “For Her” is the largest tile because it is usually the busiest gifting search.", ["Product counts on each tile show there's plenty of choice.", "The “Under £50” tile catches price-sensitive visitors and secret-Santa shoppers."]],
    ["Shop by category", "This covers the client's 4 categories. The names are placeholders until the client sends their list.", ["Visitors who know what they want (e.g. “a candle”) skip the guides and go straight here.", "The line “buy at their price, direct from them” removes worries about paying more."]],
    ["Most-loved gifts grid", "This is where we make money: every “View at maker” click is a future affiliate click.", ["Filter chips and sorting, with no page reloads.", "“Saved X times this month” and badges add social proof.", "The heart saves to the Gift List, so visitors who aren't ready yet are captured.", "Quick look opens product details without leaving the page.", "Clicking out also saves the item to the Gift List, so visitors can find it again later."]],
    ["Gift Finder quiz", "A quiz is the strongest converter for undecided gift buyers. Three taps take them to three personal matches.", ["No sign-up wall, so it feels helpful, not salesy.", "“Save all 3” fills the Gift List in one tap and opens the email-capture moment."]],
    ["Featured makers", "People buy into stories. Each maker card shows when they were founded, where they are and what they make, so visitors build trust before they click out.", ["Draggable rail with a progress bar. Mobile-friendly swipe.", "Shopify: one Metaobject per brand (logo, story, location, website)."]],
    ["Maker spotlight", "An editorial feature (“Maker of the month”) gives the site a magazine feel and a reason to come back.", ["The founder quote adds a personal, human voice.", "Three of the maker's products sit right inside the story, so interest turns into a click straight away."]],
    ["Shop by occasion", "Many visitors search by occasion (“anniversary gift”). These tiles are quick, scannable shortcuts. Corporate gifts is a future revenue line."],
    ["Our standards", "This section explains why the site exists, and it is the client's main point of difference from Etsy or Amazon.", ["Four clear standards turn “curated” into something believable.", "“0 paid placements” builds trust for an affiliate site.", "Numbers are placeholders to update at launch."]],
    ["Reviews", "Social proof just before we ask for an email. The quotes name a real use (Dad's 70th, housewarming) so visitors can see themselves in them. Placeholder reviews; we replace them with real ones after launch."],
    ["Newsletter & reminders", "Most gift-browsers aren't ready to buy today, so we capture them for later.", ["A lead magnet (“50 British Gifts Under £50”) gets far more sign-ups than “subscribe”.", "Gift reminders bring visitors back at the exact moment they need to buy. This repeat traffic is what drives affiliate income."]],
    ["FAQ", "Answers the 5 questions that stop clicks: Do I buy here? Will I pay more? Who delivers? How are makers chosen? What is the Gift List? It also covers the affiliate disclosure honestly."],
    ["For makers", "This builds the supply side, with more brands applying to be featured. It also signals that the site is selective, which raises perceived quality."],
    ["Footer", "Repeats the main routes and includes the affiliate disclosure, which UK advertising rules require for affiliate links."],
    ["Gift List drawer (our “side cart”)", "Instead of a normal cart, visitors build a Gift List. It works like a premium side cart for an affiliate site.", ["Items are grouped with a “Buy from maker” button on each.", "“Who is it for?” tags help people plan gifts for the whole family.", "“Pairs beautifully with” upsells come from each product's pairings.", "A progress bar (save 3 gifts → free printable gift tags) encourages more saves and email capture.", "Share list, plus email-me-my-list, which captures leads. Open it with the gift-box icon in the header."]]
  ];
  if (params.get("notes") === "1") {
    document.body.classList.add("notes-on");
    const panel = $("#notes"), body = $("#notesBody"), fab = $("#notesFab");
    const sections = $$("[data-note]").sort((a, b) => a.dataset.note - b.dataset.note);
    sections.forEach((s) => { const pin = document.createElement("button"); pin.className = "note-pin"; pin.type = "button"; pin.textContent = s.dataset.note; pin.addEventListener("click", () => show(+s.dataset.note - 1)); if (getComputedStyle(s).position === "static") s.style.position = "relative"; s.appendChild(pin); });
    const show = (n) => {
      panel.hidden = false;
      const [t, p, l] = NOTES[n];
      body.innerHTML = `<h3>${n + 1}. ${t}</h3><p>${p}</p>${l ? `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}<div class="notes__nav"><button type="button" ${n ? "" : "disabled"} data-nn="${n - 1}">&larr; Previous</button><span style="align-self:center;font-size:12px;color:#777">${n + 1} / ${NOTES.length}</span><button type="button" ${n < NOTES.length - 1 ? "" : "disabled"} data-nn="${n + 1}">Next &rarr;</button></div>`;
      $$(".note-active").forEach((x) => x.classList.remove("note-active"));
      if (n === NOTES.length - 1) { openDrawer(); return; }
      if (drawer.classList.contains("is-open")) closeDrawer();
      const sec = sections[n];
      if (sec) { sec.classList.add("note-active"); scrollToEl(sec); }
    };
    body.addEventListener("click", (e) => { const b = e.target.closest("[data-nn]"); if (b) show(+b.dataset.nn); });
    $("#notesClose").addEventListener("click", () => { panel.hidden = true; fab.hidden = false; });
    fab.addEventListener("click", () => { fab.hidden = true; show(0); });
    setTimeout(() => show(0), 1200);
  }
})();
