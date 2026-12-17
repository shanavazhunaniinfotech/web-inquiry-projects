/* Le Maniot — homepage concept V2 */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => "$" + n.toFixed(2).replace(/\.00$/, "");
  const money2 = n => "$" + n.toFixed(2);
  const html = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Catalog (real products & prices) ---------------- */
  const P = {
    original: { name: "Le Maniot Original", short: "Original", sub: "500 mL · filtered", price: 44.99, img: "../img/cut-original.webp",
      desc: "Our everyday bottle and NYIOOC Gold winner. Smooth at first, with ripe apple and banana, then a peppery finish.",
      per: "$9.00 / 100 mL", badges: [["NYIOOC Gold 2026", "gold"]], up: "Gold winner" },
    three: { name: "Three Bottles", short: "Three Bottles", sub: "3 × 500 mL · 1.5 L", price: 90, compare: 134.97, img: "../img/p-three.webp",
      desc: "Three bottles of the Original. Open one, keep two sealed, or give them away. Works out at $30 a bottle.",
      per: "$6.00 / 100 mL", badges: [["Save 33%", "olive"], ["Keep one, give two", ""]], up: "Save 33%" },
    ancetre: { name: "L'Ancêtre Unfiltered", short: "L'Ancêtre", sub: "750 mL · unfiltered", price: 54.99, img: "../img/cut-ancetre.webp",
      desc: "Our unfiltered oil. Grassy, a hint of bitterness and a long peppery finish. Let the sediment settle and pour slowly.",
      per: "$7.33 / 100 mL", badges: [["Unfiltered", ""]], up: "Bold & unfiltered" },
    tin: { name: "Extra Virgin Olive Oil Tin", short: "3 L Tin", sub: "3 L · six bottles' worth", price: 126, compare: 269.94, img: "../img/p-tin.webp", cover: true,
      desc: "The same single-estate oil in a 3-liter tin, for kitchens that pour every day. Close it after pouring and keep it away from heat and light.",
      per: "$4.20 / 100 mL", badges: [["Best value", "olive"]], up: "Best value per mL" },
    giftcard: { name: "Le Maniot Gift Card", short: "Gift Card", sub: "Delivered by email instantly", price: 40, variants: [40, 90, 150], img: null,
      desc: "Not sure which bottle? It arrives by email right away, so it works even when it's too late to ship. They pick the oil.",
      per: "$40 · $90 · $150", badges: [["Instant", ""]], up: "Instant email" }
  };
  const ORDER = ["original", "three", "ancetre", "tin", "giftcard"];
  const thumb = (id, v, cls = "ci__img") => {
    const p = P[id];
    const inner = p.img ? `<img src="${p.img}" alt="" ${p.cover ? 'class="cov"' : ""} loading="lazy">` : `<div class="gcm">$${v || 40}</div>`;
    return `<div class="${cls}">${inner}</div>`;
  };

  /* ---------------- Showroom ---------------- */
  const list = $("#showList"), stage = $("#showStage");
  let gcVal = 40;
  list.innerHTML = ORDER.map((id, i) => {
    const p = P[id];
    return `<li class="srow ${i ? "" : "is-on"}" role="presentation"><button role="tab" aria-selected="${!i}" data-show="${id}">
      <span class="srow__n">0${i + 1}</span>
      <span class="srow__t">${p.short}<small>${p.sub}</small></span>
      <span class="srow__p">${p.variants ? "from $40" : money(p.price)}<i><svg><use href="#i-arrow"/></svg></i></span></button></li>`;
  }).join("");
  function showProduct(id) {
    const p = P[id];
    const badges = p.badges.map(([t, c]) => `<span class="tag ${c ? "tag--" + c : ""}">${t}</span>`).join("");
    const media = p.img ? `<img src="${p.img}" alt="${p.name}" class="${p.cover ? "cover" : ""}">` :
      `<div class="gcard"><svg><use href="#logo-full"/></svg><span>Le Maniot gift card</span><b class="js-gcb">$${gcVal}</b></div>`;
    const price = p.compare ? `${money(p.price)}<s>${money(p.compare)}</s>` : (p.variants ? `<span class="js-gcp">$${gcVal}</span>` : money(p.price));
    const vars = p.variants ? `<div class="stg__vars">${p.variants.map(v => `<button class="${v === gcVal ? "is-on" : ""}" data-gc="${v}">$${v}</button>`).join("")}</div>` : "";
    stage.innerHTML = `<div class="stg__media stg-anim"><div class="stg__badges">${badges}</div><span class="stg__per">${p.per}</span>${media}</div>
      <div class="stg__info stg-anim"><div><h3>${p.name}</h3><p>${p.desc}</p></div>
      <div class="stg__buy">${vars}<span class="price">${price}</span><button class="btn btn--dark" data-add="${id}" ${p.variants ? `data-variant="${gcVal}"` : ""}>Add to bag</button></div></div>`;
  }
  list.addEventListener("click", e => {
    const b = e.target.closest("[data-show]"); if (!b) return;
    $$(".srow", list).forEach(r => { const on = r.contains(b); r.classList.toggle("is-on", on); $("button", r).setAttribute("aria-selected", on); });
    showProduct(b.dataset.show);
  });
  stage.addEventListener("click", e => {
    const g = e.target.closest("[data-gc]"); if (!g) return;
    gcVal = +g.dataset.gc;
    $$("[data-gc]", stage).forEach(x => x.classList.toggle("is-on", x === g));
    $(".js-gcb", stage).textContent = "$" + gcVal; $(".js-gcp", stage).textContent = "$" + gcVal;
    $("[data-add]", stage).dataset.variant = gcVal;
  });
  showProduct("original");

  /* ---------------- Cart ---------------- */
  const KEY = "lm_cart_v2";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  const unit = l => (l.id === "giftcard" ? +l.v : P[l.id].price);

  function add(id, v, open = true) {
    if (id === "giftcard" && !v) v = 40;
    const k = id + (v ? ":" + v : "");
    const l = cart.find(x => x.k === k);
    l ? l.q++ : cart.push({ k, id, v: v || null, q: 1 });
    save(); render();
    const c = $(".nav__bag .js-count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    open ? openCart() : toast(`${P[id].name} added`);
  }
  function setQty(k, q) {
    const l = cart.find(x => x.k === k); if (!l) return;
    l.q = q; if (l.q <= 0) cart = cart.filter(x => x !== l);
    save(); render();
  }
  function render() {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const sub = cart.reduce((a, l) => a + l.q * unit(l), 0);
    const saved = cart.reduce((a, l) => a + (P[l.id].compare ? l.q * (P[l.id].compare - P[l.id].price) : 0), 0);
    $$(".js-count").forEach(e => (e.textContent = count));
    $(".js-count-text").textContent = count === 1 ? "1 item" : count + " items";
    $(".js-subtotal").textContent = money2(sub);
    const sv = $(".js-saved"); sv.hidden = saved <= 0; sv.textContent = `You're saving ${money2(saved)} with bundle pricing`;
    $("#cartEmpty").hidden = count > 0;
    $(".cart__foot").style.display = count ? "" : "none";
    $(".cart__gift").style.display = count ? "" : "none";
    $("#giftNote").hidden = !(count && $("#giftToggle").checked);

    $("#cartItems").innerHTML = cart.map(l => {
      const p = P[l.id];
      return `<li class="ci">${thumb(l.id, l.v)}
        <div><p class="ci__t">${p.name}</p><p class="ci__v">${l.id === "giftcard" ? "$" + l.v + " · emailed instantly" : p.sub}</p>
        <div class="qty"><button aria-label="Decrease" data-q="${l.k}" data-d="-1"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button aria-label="Increase" data-q="${l.k}" data-d="1"><svg><use href="#i-plus"/></svg></button></div></div>
        <div class="ci__r"><span class="ci__p">${p.compare ? `<s>${money2(p.compare * l.q)}</s>` : ""}${money2(unit(l) * l.q)}</span><button class="ci__rm" data-rm="${l.k}">Remove</button></div></li>`;
    }).join("");

    const orig = cart.find(l => l.id === "original");
    const deal = $("#cartUpgrade");
    if (orig && !cart.some(l => l.id === "three")) {
      const b = $(".cart__deal-t b", deal), s = $(".cart__deal-t small", deal);
      if (orig.q === 1) { b.textContent = "Make it three, save $44.97"; s.textContent = "Swap for Three Bottles at $30 a bottle."; }
      else if (orig.q === 2) { b.textContent = "Third bottle for 2¢"; s.textContent = "Two singles are $89.98. Three Bottles is $90."; }
      else { b.textContent = "Switch 3 singles to the bundle"; s.textContent = "Same three bottles, $44.97 less."; }
      deal.hidden = false;
    } else deal.hidden = true;

    const inBag = new Set(cart.map(l => l.id));
    const pool = ["ancetre", "three", "tin", "giftcard", "original"].filter(id => !inBag.has(id)).slice(0, 3);
    $("#cartUpsell").hidden = !pool.length;
    $(".cart__lbl").textContent = count ? "Pairs beautifully" : "Most loved";
    $("#upsellTrack").innerHTML = pool.map(id => `<div class="up">${thumb(id, 40, "up__img")}<div><b>${P[id].name}</b><span>${P[id].up} · ${money(P[id].price)}</span></div>
      <button class="up__add" data-add="${id}" ${id === "giftcard" ? 'data-variant="40"' : ""} data-stay="1" aria-label="Add ${P[id].name}"><svg><use href="#i-plus"/></svg>Add</button></div>`).join("");
  }
  $("#upgradeBtn").addEventListener("click", () => {
    const o = cart.find(l => l.id === "original"); if (!o) return;
    o.q -= o.q <= 2 ? o.q : 3;
    if (o.q <= 0) cart = cart.filter(l => l !== o);
    const t = cart.find(l => l.id === "three"); t ? t.q++ : cart.push({ k: "three", id: "three", v: null, q: 1 });
    save(); render(); toast("Upgraded to Three Bottles");
  });

  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    html.classList.add("cart-open"); $("#cart").setAttribute("aria-hidden", "false");
    if (window.__lenis) window.__lenis.stop();
    setTimeout(() => $("#cart .cart__x").focus({ preventScroll: true }), 60);
  }
  function closeCart() {
    html.classList.remove("cart-open"); $("#cart").setAttribute("aria-hidden", "true");
    if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]");
    if (a) { e.preventDefault(); add(a.dataset.add, a.dataset.variant ? +a.dataset.variant : null, a.dataset.stay !== "1"); return; }
    const q = e.target.closest("[data-q]");
    if (q) { const l = cart.find(x => x.k === q.dataset.q); if (l) setQty(l.k, l.q + +q.dataset.d); return; }
    const rm = e.target.closest("[data-rm]"); if (rm) { setQty(rm.dataset.rm, 0); return; }
    if (e.target.closest("[data-open-cart]")) { openCart(); return; }
    if (e.target.closest("[data-close-cart]")) closeCart();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { if (html.classList.contains("cart-open")) closeCart(); closeOffer(); } });
  $("#giftToggle").addEventListener("change", e => { $("#giftNote").hidden = !e.target.checked; if (e.target.checked) $("#giftNote").focus(); });
  $("#checkoutBtn").addEventListener("click", () => toast("Concept demo: goes to Shopify checkout"));
  render();

  let tt;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2400); }

  /* ---------------- Hero picker ---------------- */
  const hf = $("#heroBuy"), seg = $(".pick__seg");
  hf.addEventListener("change", () => {
    const three = hf.heroSize.value === "three";
    seg.classList.toggle("is-b", three);
    $(".js-hero-cta").textContent = three ? "Add 3 bottles — $90" : "Add to bag — $44.99";
  });
  hf.addEventListener("submit", e => { e.preventDefault(); add(hf.heroSize.value); });

  /* ---------------- Radar chart ---------------- */
  const AX = ["Fruit", "Smooth", "Pepper", "Grassy", "Bitter"];
  const VAL = { original: [4, 5, 3, 2, 2], ancetre: [3, 3, 5, 5, 3] };
  const R = 110, C = 150, pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / AX.length; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const svgR = $("#radar");
  $(".radar__grid", svgR).innerHTML = [1, 2, 3, 4, 5].map(k => `<polygon points="${AX.map((_, i) => pt(i, R * k / 5).join(",")).join(" ")}"/>`).join("") +
    AX.map((_, i) => `<line x1="${C}" y1="${C}" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}"/>`).join("");
  $(".radar__labels", svgR).innerHTML = AX.map((t, i) => { const [x, y] = pt(i, R + 24); return `<text x="${x}" y="${y + 4}" text-anchor="middle">${t}</text>`; }).join("");
  const shape = (id, s = 1) => VAL[id].map((v, i) => pt(i, R * v / 5 * s).join(",")).join(" ");
  const polyA = $(".radar__shape--a", svgR), polyB = $(".radar__shape--b", svgR);
  polyA.setAttribute("points", shape("original")); polyB.setAttribute("points", shape("ancetre"));
  const radar = $(".radar");
  function focusOil(o) {
    radar.dataset.focus = o;
    $$(".radar__legend button").forEach(b => b.classList.toggle("is-on", b.dataset.oil === o));
    $$(".oil").forEach(c => c.classList.toggle("is-on", c.dataset.oil === o));
  }
  focusOil("original");
  $$(".radar__legend button").forEach(b => b.addEventListener("click", () => focusOil(b.dataset.oil)));
  $$(".oil").forEach(c => { c.addEventListener("mouseenter", () => focusOil(c.dataset.oil)); c.addEventListener("focusin", () => focusOil(c.dataset.oil)); });

  /* ---------------- Sticky story ---------------- */
  const steps = $$(".st"), imgs = $$(".story__imgs img");
  const io = new IntersectionObserver(ents => ents.forEach(en => {
    if (!en.isIntersecting) return;
    const i = +en.target.dataset.step;
    steps.forEach(s => s.classList.toggle("is-on", s === en.target));
    imgs.forEach(im => im.classList.toggle("is-on", +im.dataset.step === i));
    $(".js-step").textContent = "0" + (i + 1);
  }), { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(s => io.observe(s));

  /* ---------------- Reviews marquee (placeholder copy) ---------------- */
  const RV = [
    ["You can taste the pepper at the back of your throat. We finished the first bottle in two weeks.", "Original 500 mL"],
    ["I liked reading the lab report before buying. The white bottle looks beautiful on the counter.", "Three Bottles"],
    ["Gave two as hostess gifts and kept one. Everyone asked where it was from.", "Three Bottles"],
    ["L'Ancêtre is grassy and bold. Over grilled vegetables it's unreal.", "L'Ancêtre 750 mL"],
    ["The tin lives next to the stove now. Same oil, much better value.", "3 L Tin"],
    ["Sent the gift card on Christmas Eve. Arrived instantly.", "Gift Card"]
  ];
  const PH = ["https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=500&q=60", "../img/hero-bottle.webp",
    "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=500&q=60"];
  const rc = ([q, p]) => `<figure class="rcard"><div class="rcard__s" aria-label="5 out of 5">★★★★★</div><p>"${q}"</p><footer><i>S</i><div><b>Sample customer</b><br><span>${p} · verified buyer</span></div></footer></figure>`;
  const ri = (src) => `<div class="rimg"><img src="${src}" alt="" loading="lazy"></div>`;
  const row1 = rc(RV[0]) + ri(PH[0]) + rc(RV[1]) + rc(RV[2]) + ri(PH[1]);
  const row2 = rc(RV[3]) + ri(PH[2]) + rc(RV[4]) + ri(PH[3]) + rc(RV[5]);
  $("#mq1").innerHTML = row1 + row1; $("#mq2").innerHTML = row2 + row2;

  /* ---------------- Countdown ---------------- */
  const CUT = new Date("2026-12-23T04:59:59Z").getTime(), pad = n => String(n).padStart(2, "0");
  function tick() {
    const ms = CUT - Date.now();
    if (ms <= 0) {
      $("#clock").classList.add("is-over"); $(".clock__k").textContent = "Christmas shipping has closed. Gift cards still arrive instantly.";
      $(".js-cutoff").textContent = "· gift cards arrive instantly"; $(".js-gift-perk").lastChild.textContent = "Gift cards arrive instantly";
      return;
    }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    $(".js-d").textContent = d; $(".js-h").textContent = pad(h); $(".js-m").textContent = pad(m); $(".js-s").textContent = pad(s);
    $(".js-cutoff").textContent = `(${d}d ${h}h left)`;
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- Nav, mobile menu, sticky bar ---------------- */
  const nav = $("#nav"), burger = $("#burger"), mnav = $("#mnav"), mbar = $("#mbar");
  burger.addEventListener("click", () => { const o = burger.getAttribute("aria-expanded") !== "true"; burger.setAttribute("aria-expanded", o); mnav.classList.toggle("is-open", o); });
  $$("a", mnav).forEach(a => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", "false"); mnav.classList.remove("is-open"); }));
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", scrollY > 30);
    document.documentElement.classList.toggle("past-hero", hf.getBoundingClientRect().bottom < 0);
    const on = hf.getBoundingClientRect().bottom < 0 && $(".foot").getBoundingClientRect().top > innerHeight;
    mbar.classList.toggle("is-on", on); mbar.setAttribute("aria-hidden", !on); $("button", mbar).tabIndex = on ? 0 : -1;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------------- Email capture + exit intent (existing WELCOME10) ---------------- */
  $("#joinForm").addEventListener("submit", e => { e.preventDefault(); e.target.hidden = true; $("#joinCode").hidden = false; sessionStorage.setItem("lm_offer", "1"); });
  const offer = $("#offer");
  function openOffer() {
    if (sessionStorage.getItem("lm_offer") || html.classList.contains("cart-open") || document.body.classList.contains("notes-on")) return;
    sessionStorage.setItem("lm_offer", "1"); offer.hidden = false;
    setTimeout(() => $("#offerEmail").focus({ preventScroll: true }), 100);
  }
  function closeOffer() { offer.hidden = true; }
  $$("[data-close-offer]").forEach(b => b.addEventListener("click", closeOffer));
  offer.addEventListener("click", e => { if (e.target === offer) closeOffer(); });
  $("#offerForm").addEventListener("submit", e => { e.preventDefault(); e.target.hidden = true; $("#offerCode").hidden = false; $(".modal__no").textContent = "Continue shopping"; });
  const armed = Date.now();
  document.addEventListener("mouseout", e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - armed > 8000) openOffer(); });
  if (matchMedia("(hover: none)").matches) setTimeout(openOffer, 45000);

  /* ---------------- Design notes ---------------- */
  const NOTES = {
    1: ["Top line", "<p>Free shipping and the live Christmas cutoff in one quiet line. Unexpected costs are the top reason carts get abandoned (Baymard), so we answer it first. After the holidays it switches to evergreen trust messages.</p>"],
    2: ["Hero: product as the hero", "<p>V2 puts the <b>bottle itself</b> center stage, cut out and floating on a gold disc, like a gallery piece. Premium brands (Aesop, Le Labo) sell this way: the object is the story.</p><p>The headline pairs the two reasons to buy: <b>taste</b> and <b>proof</b>. The three proof cards on the right (Gold, acidity, 4th generation) answer \"why pay $45?\" before anyone scrolls.</p>"],
    3: ["One-tap buy in the hero", "<p>A segmented switch between 1 bottle and 3 bottles (save 33%) plus a single button. Fewer choices = faster decisions, and showing the bundle next to the single nudges order value up.</p>"],
    4: ["Proof in numbers", "<p>Five numbers anyone can scan in two seconds. Numbers feel factual, which builds trust faster than adjectives.</p>"],
    5: ["Showroom shop", "<p>Instead of a grid of tiny cards, each product gets a <b>full stage</b>: big image, honest description, price per 100 mL and the add button. Visitors compare by clicking down the list without leaving the section.</p><p>It feels like a boutique, not a catalogue, which suits a $45 bottle.</p>"],
    6: ["Bento: every claim, checked", "<p>A modern bento grid lets one section carry five proof points at once: single estate, acidity gauge, NYIOOC Gold, HPLC polyphenols and the founders. Different sizes create a natural reading order, with the biggest claim first.</p><p>The certificate request link builds trust even for people who never click it.</p>"],
    7: ["Flavor radar", "<p>Two bottles that look alike are hard to choose between. The radar chart shows the difference at a glance (fruit vs pepper vs grassy), and both bottles have their own add button. It also introduces L'Ancêtre, which isn't on today's homepage.</p>"],
    8: ["Sticky story", "<p>The image stays pinned while the five steps scroll past and the picture changes with each one. Each step answers an objection: origin, freshness, testing, shipping. It ends on an add-to-bag button.</p>"],
    9: ["Holiday gifting (seasonal)", "<p>A dark, premium block with the six-bottle family, the real Christmas cutoff counting down, $30-a-bottle bundle math, and a gift card fallback so late shoppers still convert. After the season this becomes subscribe & save or recipes.</p>"],
    10: ["Founders' words", "<p>The founders' real line, set big, with their photo and the family archive inside the sentence. It's an editorial, award-style detail that makes the brand feel human in one glance.</p>"],
    11: ["The shelf vs Le Maniot", "<p>Two cards side by side reframe the price: next to what you can actually verify, Le Maniot is the safe choice. The CTA sits on the winning card.</p>"],
    12: ["Reviews (needs setup)", "<p>The store has <b>no product reviews</b> yet, so these are placeholders for layout. We'd connect a review app (Judge.me has a free plan) and ask for reviews after delivery. Moving rows of reviews and food photos feel alive without taking much space.</p>"],
    13: ["FAQ", "<p>The last objections, answered with their own FAQ content, in soft cards that are easy to tap on mobile.</p>"],
    14: ["Email capture", "<p>Uses their existing WELCOME10 offer. The code appears instantly on the page, so there's no inbox step to lose people. An exit-intent version shows once per visit.</p>"],
    15: ["Floating side cart", "<p>A floating, rounded cart panel (a bottom sheet on phones). It confirms free shipping and the dispatch time, offers a one-tap <b>upgrade to Three Bottles</b> (with two singles it's 2¢ for a third bottle), suggests what's missing and includes a gift message.</p>"]
  };
  $(".cart__perks").setAttribute("data-note", "15");
  $$("[data-note]").forEach(el => {
    const n = el.dataset.note, d = NOTES[n]; if (!d) return;
    const pin = document.createElement("div");
    pin.className = "note-pin";
    pin.innerHTML = `<button class="note-pin__b" type="button" aria-expanded="false"><i>${n}</i>${d[0]}</button><div class="note-pin__c">${d[1]}</div>`;
    el.appendChild(pin);
    $("button", pin).addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); const o = !pin.classList.contains("is-open"); pin.classList.toggle("is-open", o); $("button", pin).setAttribute("aria-expanded", o); });
  });
  const nb = $("#notesBtn");
  nb.addEventListener("click", () => {
    const on = !document.body.classList.contains("notes-on");
    document.body.classList.toggle("notes-on", on); nb.setAttribute("aria-pressed", on);
    $(".notes-btn__t").textContent = on ? "Hide design notes" : "Why this layout?";
    if (on) toast("Tap a gold label to see why it's there");
  });
  if (/[?&]notes=1/.test(location.search)) nb.click();

  /* ---------------- Motion ---------------- */
  function motion() {
    if (!window.gsap || !window.ScrollTrigger || reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    html.classList.add("anim");
    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
        const id = a.getAttribute("href"), t = id.length > 1 && $(id);
        if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -90 });
      }));
    }
    // hero intro
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__h .ln > span", { yPercent: 115, duration: 1.4, stagger: .14 })
      .fromTo(".hero .rv", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: .08 }, .3)
      .from(".disc", { scale: .6, autoAlpha: 0, duration: 1.8 }, 0)
      .from(".bottle", { yPercent: 18, autoAlpha: 0, duration: 1.8 }, .15)
      .from(".leaf", { scale: 0, rotate: 0, duration: 1.4, stagger: .15, ease: "back.out(1.7)" }, .8);
    // bottle float + parallax
    gsap.to(".bottle img", { y: -12, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".bottle", { yPercent: 12, rotate: 4, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".disc", { scale: 1.15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    const stg = $(".hero__stage"), bottle = $("#heroBottle");
    if (matchMedia("(hover:hover)").matches) {
      stg.addEventListener("mousemove", e => {
        const r = stg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(bottle.firstElementChild, { rotateY: x * 14, rotateX: -y * 8, x: x * 14, duration: .8, ease: "power3.out", transformPerspective: 900 });
      });
      stg.addEventListener("mouseleave", () => gsap.to(bottle.firstElementChild, { rotateY: 0, rotateX: 0, x: 0, duration: 1, ease: "power3.out" }));
    }
    // reveals
    ScrollTrigger.batch($$(".rv").filter(el => !el.closest(".hero")), {
      start: "top 88%", once: true,
      onEnter: b => gsap.fromTo(b, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: .07, overwrite: true })
    });
    // numbers count
    $$(".js-num").forEach(el => {
      const to = +el.dataset.to, o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => (el.textContent = Math.round(o.v)) });
    });
    // gauge
    const g = $(".js-gauge");
    if (g) gsap.fromTo(g, { strokeDasharray: "0 100" }, { strokeDasharray: "37.5 100", duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: g, start: "top 85%", once: true } });
    // radar draw
    gsap.from(".radar__shape", { scale: 0, transformOrigin: "50% 50%", duration: 1.4, stagger: .2, ease: "expo.out", scrollTrigger: { trigger: ".radar", start: "top 80%", once: true } });
    // gift bottles + footer word
    gsap.from(".trio img", { y: 60, stagger: .08, ease: "none", scrollTrigger: { trigger: ".gift__card", start: "top bottom", end: "center center", scrub: true } });
    gsap.from(".foot__word", { yPercent: 40, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".foot__word", start: "top 95%", once: true } });
    gsap.from(".join__bottle", { y: 80, rotate: 20, ease: "none", scrollTrigger: { trigger: ".join__card", start: "top bottom", end: "center center", scrub: true } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }
  motion();
})();
