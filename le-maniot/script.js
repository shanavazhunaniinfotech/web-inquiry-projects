/* Le Maniot — CRO homepage concept */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => "$" + n.toFixed(2).replace(/\.00$/, "");
  const money2 = n => "$" + n.toFixed(2);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Catalog (real products & prices from lemaniot.com) ---------------- */
  const P = {
    original: { name: "Le Maniot Original", sub: "500 mL · filtered", price: 44.99, img: "img/p-original.webp", alt: "img/hero-bottle.webp",
      note: "Delicate and smooth, ripe fruit, peppery finish.", per: "$9.00 / 100 mL", tags: ["everyday", "gift"], badges: [["NYIOOC Gold 2026", "gold"]] },
    three: { name: "Three Bottles", sub: "3 × 500 mL · 1.5 L", price: 90, compare: 134.97, img: "img/p-three.webp",
      note: "Keep one, give two. $30 a bottle.", per: "$6.00 / 100 mL", tags: ["gift", "value"], badges: [["Save 33%", "olive"], ["Keep one, give two", ""]] },
    ancetre: { name: "L'Ancêtre Unfiltered", sub: "750 mL · unfiltered", price: 54.99, img: "img/p-ancetre.webp",
      note: "Grassy, bold, with a long peppery finish.", per: "$7.33 / 100 mL", tags: ["everyday"], badges: [["Unfiltered", ""]] },
    tin: { name: "Extra Virgin Olive Oil Tin", sub: "3 L · six bottles' worth", price: 126, compare: 269.94, img: "img/p-tin.webp",
      note: "The same oil for kitchens that pour daily.", per: "$4.20 / 100 mL", tags: ["value", "everyday"], badges: [["Best value", "olive"]] },
    giftcard: { name: "Le Maniot Gift Card", sub: "Delivered by email instantly", price: 40, variants: [40, 90, 150], img: null,
      note: "Emailed instantly. They pick the oil.", per: "$40 · $90 · $150", tags: ["gift"], badges: [["Instant", ""]] }
  };
  const thumb = (id, v) => P[id].img
    ? `<img src="${P[id].img}" alt="" loading="lazy" width="200" height="200">`
    : `<div class="gc-thumb"><svg><use href="#logo-crown"/></svg><b>${v ? "$" + v : "Gift"}</b></div>`;

  /* ---------------- Product grid ---------------- */
  const grid = $("#productGrid");
  const cardHTML = (id, feature) => {
    const p = P[id];
    const badges = p.badges.map(([t, c]) => `<span class="badge ${c ? "badge--" + c : ""}">${t}</span>`).join("");
    const media = id === "giftcard"
      ? `<div class="gc-art"><svg><use href="#logo-full"/></svg><span>Gift card</span><b class="js-gc-amt">$40</b></div>`
      : `<img src="${feature ? p.alt : p.img}" alt="${p.name}" loading="lazy" width="900" height="900">`;
    const price = `<span class="price">${p.compare ? `${money(p.price)} <s>${money(p.compare)}</s>` : `<span class="js-price">${money(p.price)}</span>`}<small>${p.per}</small></span>`;
    const vars = p.variants ? `<div class="card__vars" role="group" aria-label="Amount">${p.variants.map((v, i) => `<button class="${i ? "" : "is-on"}" data-v="${v}">$${v}</button>`).join("")}</div>` : "";
    return `<article class="card ${feature ? "card--feature" : ""} reveal" data-id="${id}" data-tags="${p.tags.join(" ")}">
      <div class="card__media">${media}<div class="card__badges">${badges}</div>
        <button class="btn btn--primary btn--block card__quick" data-add="${id}">Quick add · ${money(p.price)}</button></div>
      <div class="card__body">
        <h3 class="card__title">${p.name}</h3>
        <p class="card__note">${feature ? "Our everyday bottle and NYIOOC Gold winner. Smooth at first, with ripe apple and banana, then a peppery finish." : p.note}</p>
        ${feature ? `<ul class="feat-list"><li><svg><use href="#i-check"/></svg>100% Koroneiki, single estate</li><li><svg><use href="#i-check"/></svg>Free acidity under 0.3%</li><li><svg><use href="#i-check"/></svg>Free US shipping, ships in 1–2 days</li></ul>` : ""}
        ${vars}
        <div class="card__row">${price}<button class="card__add" data-add="${id}" aria-label="Add ${p.name} to bag">${feature ? "Add to bag" : ""}<svg><use href="#i-plus"/></svg></button></div>
      </div></article>`;
  };
  grid.innerHTML = cardHTML("original", true) + cardHTML("three") + cardHTML("ancetre") + cardHTML("tin") + cardHTML("giftcard") +
    `<article class="card card--promo reveal" data-tags="gift">
      <div class="promo__img"><img src="img/hands.webp" alt="" loading="lazy" width="1000" height="1056"></div>
      <div class="promo__body"><p class="eyebrow eyebrow--light">Corporate gifting</p><h3>Gifting ten people or two hundred?</h3>
      <p>Send us a list of names and addresses and we ship each gift to its own door.</p>
      <a class="btn btn--gold btn--sm" href="mailto:info@lemaniot.com?subject=Corporate%20gifts">Ask about corporate gifts<svg><use href="#i-arrow"/></svg></a></div>
    </article>`;
  // feature card: hover swaps lifestyle -> packshot
  const feat = $(".card--feature img", grid);
  if (feat) {
    const card = feat.closest(".card");
    card.addEventListener("mouseenter", () => { feat.style.opacity = 0; setTimeout(() => { feat.src = P.original.img; feat.style.objectFit = "contain"; feat.style.opacity = 1; }, 250); });
    card.addEventListener("mouseleave", () => { feat.style.opacity = 0; setTimeout(() => { feat.src = P.original.alt; feat.style.objectFit = ""; feat.style.opacity = 1; }, 250); });
  }
  // gift card variants in grid
  const gcCard = $('.card[data-id="giftcard"]', grid);
  gcCard.dataset.variant = "40";
  $$(".card__vars button", gcCard).forEach(b => b.addEventListener("click", () => {
    $$(".card__vars button", gcCard).forEach(x => x.classList.toggle("is-on", x === b));
    gcCard.dataset.variant = b.dataset.v;
    $(".js-price", gcCard).textContent = "$" + b.dataset.v;
    $(".js-gc-amt", gcCard).textContent = "$" + b.dataset.v;
    $$("[data-add]", gcCard).forEach(x => (x.dataset.variant = b.dataset.v));
    $(".card__quick", gcCard).textContent = "Quick add · $" + b.dataset.v;
  }));
  $$("[data-add]", gcCard).forEach(x => (x.dataset.variant = "40"));

  // filters
  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t); });
    const f = t.dataset.filter;
    $$(".card", grid).forEach(c => {
      const show = f === "all" || c.dataset.tags.split(" ").includes(f);
      c.classList.toggle("is-hidden", !show);
      c.classList.toggle("card--feature", c.dataset.id === "original" && f === "all");
    });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  /* ---------------- Cart ---------------- */
  const KEY = "lm_cart_v1";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  const lineKey = (id, v) => id + (v ? ":" + v : "");
  const unitPrice = l => (l.id === "giftcard" ? +l.v : P[l.id].price);

  function add(id, v, qty = 1, open = true) {
    if (id === "giftcard" && !v) v = 40;
    const k = lineKey(id, v);
    const l = cart.find(x => x.k === k);
    l ? (l.q += qty) : cart.push({ k, id, v: v || null, q: qty });
    save(); render();
    const bc = $(".js-count");
    bc.classList.remove("bump"); void bc.offsetWidth; bc.classList.add("bump");
    if (open) openCart();
  }
  function setQty(k, q) {
    const l = cart.find(x => x.k === k);
    if (!l) return;
    l.q = q;
    if (l.q <= 0) cart = cart.filter(x => x.k !== k);
    save(); render();
  }

  const elItems = $("#cartItems"), elEmpty = $("#cartEmpty"), elUp = $("#upsellTrack"), elUpgrade = $("#cartUpgrade");
  function render() {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const sub = cart.reduce((a, l) => a + l.q * unitPrice(l), 0);
    const saved = cart.reduce((a, l) => a + (P[l.id].compare ? l.q * (P[l.id].compare - P[l.id].price) : 0), 0);
    $$(".js-count").forEach(e => { e.textContent = count; e.classList.toggle("has", count > 0); });
    $(".js-count-text").textContent = `(${count})`;
    $(".js-subtotal").textContent = money2(sub);
    const sv = $(".js-saved");
    sv.hidden = saved <= 0;
    sv.textContent = `You're saving ${money2(saved)} with bundle pricing`;
    elEmpty.hidden = count > 0;
    $("#cartUpsell").hidden = false;
    $(".cart__foot").style.display = count ? "" : "none";
    $(".cart__gift").style.display = count ? "" : "none";
    $("#giftNote").hidden = !(count && $("#giftToggle").checked);
    $(".js-ship-bar").style.width = count ? "100%" : "0%";
    $(".js-ship-msg").textContent = count ? "Free US shipping unlocked" : "Free US shipping on every order through Dec 31";

    elItems.innerHTML = cart.map(l => {
      const p = P[l.id];
      const unit = unitPrice(l);
      return `<li class="ci">
        ${thumb(l.id, l.v)}
        <div><p class="ci__t">${p.name}</p><p class="ci__v">${l.id === "giftcard" ? "$" + l.v + " · emailed instantly" : p.sub}</p>
          <div class="qty"><button aria-label="Decrease" data-q="${l.k}" data-d="-1"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button aria-label="Increase" data-q="${l.k}" data-d="1"><svg><use href="#i-plus"/></svg></button></div></div>
        <div class="ci__r"><span class="ci__p">${p.compare ? `<s>${money2(p.compare * l.q)}</s>` : ""}${money2(unit * l.q)}</span><button class="ci__rm" data-rm="${l.k}">Remove</button></div>
      </li>`;
    }).join("");

    // smart upgrade: singles of Original -> Three Bottles
    const orig = cart.find(l => l.id === "original");
    const hasThree = cart.some(l => l.id === "three");
    if (orig && !hasThree) {
      const q = orig.q;
      const t = $("b", elUpgrade), s = $("span", elUpgrade);
      if (q === 1) { t.textContent = "Make it three, save $44.97"; s.textContent = "Swap for Three Bottles: $30 a bottle."; }
      else if (q === 2) { t.textContent = "Add a third bottle for 2¢"; s.textContent = `Two singles are $89.98. Three Bottles is $90.`; }
      else { t.textContent = "Switch 3 singles to the bundle"; s.textContent = "Same three bottles, $44.97 less."; }
      elUpgrade.hidden = false;
    } else elUpgrade.hidden = true;

    // upsells: what's not in the bag yet
    const inBag = new Set(cart.map(l => l.id));
    const pool = ["ancetre", "three", "tin", "original", "giftcard"].filter(id => !inBag.has(id)).slice(0, 4);
    $("#cartUpsell").hidden = pool.length === 0;
    $(".cart__label").textContent = count ? "Complete the table" : "Most loved";
    elUp.innerHTML = pool.map(id => {
      const p = P[id];
      return `<div class="up">${thumb(id, id === "giftcard" ? 40 : null)}<b>${p.name}</b><span>${id === "ancetre" ? "Bold & unfiltered" : id === "tin" ? "Best value per mL" : id === "three" ? "Save 33%" : id === "giftcard" ? "Instant email" : "NYIOOC Gold"}</span>
        <div class="up__row"><em>${money(p.price)}</em><button class="up__add" data-add="${id}" data-variant="${id === "giftcard" ? 40 : ""}" data-stay="1" aria-label="Add ${p.name}"><svg><use href="#i-plus"/></svg></button></div></div>`;
    }).join("");
  }

  $("#upgradeBtn").addEventListener("click", () => {
    const orig = cart.find(l => l.id === "original");
    if (!orig) return;
    const use = orig.q <= 2 ? orig.q : 3;
    orig.q -= use;
    if (orig.q <= 0) cart = cart.filter(l => l !== orig);
    add("three", null, 1, false);
    toast("Upgraded to Three Bottles");
  });

  const html = document.documentElement;
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    html.classList.add("cart-open");
    $("#cart").setAttribute("aria-hidden", "false");
    if (window.__lenis) window.__lenis.stop();
    setTimeout(() => $("#cart .cart__head .icon-btn").focus({ preventScroll: true }), 50);
  }
  function closeCart() {
    html.classList.remove("cart-open");
    $("#cart").setAttribute("aria-hidden", "true");
    if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]");
    if (a) {
      e.preventDefault();
      const stay = a.dataset.stay === "1";
      add(a.dataset.add, a.dataset.variant ? +a.dataset.variant : null, 1, !stay);
      if (stay) toast(`${P[a.dataset.add].name} added`);
      return;
    }
    const q = e.target.closest("[data-q]");
    if (q) { const l = cart.find(x => x.k === q.dataset.q); if (l) setQty(l.k, l.q + +q.dataset.d); return; }
    const rm = e.target.closest("[data-rm]");
    if (rm) { setQty(rm.dataset.rm, 0); return; }
    if (e.target.closest("[data-open-cart]")) { openCart(); return; }
    if (e.target.closest("[data-close-cart]")) { closeCart(); return; }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (html.classList.contains("cart-open")) closeCart(); closeOffer(); }
  });
  $("#giftToggle").addEventListener("change", e => { $("#giftNote").hidden = !e.target.checked; if (e.target.checked) $("#giftNote").focus(); });
  $("#checkoutBtn").addEventListener("click", () => toast("Concept demo: this goes to Shopify checkout with Shop Pay, Apple Pay and PayPal"));
  render();

  /* ---------------- Toast ---------------- */
  let tt;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  /* ---------------- Hero buy box ---------------- */
  const heroForm = $("#heroBuy");
  const heroCta = $(".js-hero-cta");
  heroForm.addEventListener("change", () => {
    const v = heroForm.heroSize.value;
    heroCta.textContent = v === "three" ? "Add Three Bottles · $90" : "Add to bag · $44.99";
  });
  heroForm.addEventListener("submit", e => { e.preventDefault(); add(heroForm.heroSize.value); });

  /* ---------------- Taste switch ---------------- */
  const sw = $(".switch");
  $$(".switch__btn").forEach(b => b.addEventListener("click", () => {
    const o = b.dataset.oil;
    sw.dataset.active = o;
    $$(".switch__btn").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
    $$(".taste__img, .taste__pane").forEach(x => x.classList.toggle("is-active", x.dataset.oil === o));
  }));

  /* ---------------- Holiday cutoff (Dec 22, 11:59pm ET) ---------------- */
  const CUTOFF = new Date("2026-12-23T04:59:59Z").getTime();
  const pad = n => String(n).padStart(2, "0");
  function tick() {
    const ms = CUTOFF - Date.now();
    const cd = $("#countdown");
    if (ms <= 0) {
      cd.classList.add("is-over");
      $(".countdown__label", cd).textContent = "Christmas shipping has closed. A gift card arrives instantly.";
      $(".js-cutoff").textContent = "gift cards still arrive instantly";
      return;
    }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    $(".js-d").textContent = d; $(".js-h").textContent = pad(h); $(".js-m").textContent = pad(m); $(".js-s").textContent = pad(s);
    $(".js-cutoff").textContent = `${d}d ${h}h left`;
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- Announcement rotation ---------------- */
  const msgs = $$(".announce__msg");
  let ai = 0;
  setInterval(() => {
    if (document.body.classList.contains("notes-on")) return;
    const cur = msgs[ai]; ai = (ai + 1) % msgs.length; const nxt = msgs[ai];
    cur.classList.remove("is-active"); cur.classList.add("is-out");
    nxt.classList.remove("is-out"); nxt.classList.add("is-active");
    setTimeout(() => cur.classList.remove("is-out"), 700);
  }, 4200);

  /* ---------------- Header / mobile nav ---------------- */
  const header = $("#header");
  const burger = $("#burger"), mnav = $("#mnav");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    mnav.classList.toggle("is-open", open);
  });
  $$("#mnav a").forEach(a => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", "false"); mnav.classList.remove("is-open"); }));

  /* ---------------- Sticky ATC (mobile) ---------------- */
  const sticky = $("#stickyAtc");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 20);
    const heroBottom = heroForm.getBoundingClientRect().bottom;
    document.documentElement.classList.toggle("past-hero", heroBottom < 0);
    const footTop = $(".footer").getBoundingClientRect().top;
    const on = heroBottom < 0 && footTop > innerHeight;
    sticky.classList.toggle("is-on", on);
    sticky.setAttribute("aria-hidden", !on);
    $("button", sticky).tabIndex = on ? 0 : -1;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------------- Email capture (existing WELCOME10 offer) ---------------- */
  $("#joinForm").addEventListener("submit", e => { e.preventDefault(); e.target.hidden = true; $("#joinCode").hidden = false; sessionStorage.setItem("lm_offer", "1"); });

  const offer = $("#offer");
  function openOffer() {
    if (sessionStorage.getItem("lm_offer") || html.classList.contains("cart-open") || document.body.classList.contains("notes-on")) return;
    sessionStorage.setItem("lm_offer", "1");
    offer.hidden = false;
    setTimeout(() => $("#offerEmail").focus({ preventScroll: true }), 100);
  }
  function closeOffer() { offer.hidden = true; }
  $$("[data-close-offer]").forEach(b => b.addEventListener("click", closeOffer));
  offer.addEventListener("click", e => { if (e.target === offer) closeOffer(); });
  $("#offerForm").addEventListener("submit", e => { e.preventDefault(); e.target.hidden = true; $("#offerCode").hidden = false; $(".modal__no").textContent = "Continue shopping"; });
  const armedAt = Date.now();
  document.addEventListener("mouseout", e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - armedAt > 8000) openOffer(); });
  if (matchMedia("(hover: none)").matches) setTimeout(openOffer, 45000);

  /* ---------------- Design notes (client review layer) ---------------- */
  const NOTES = {
    1: ["Announcement bar", "<p>Unexpected costs, mostly shipping, are the top reason shoppers abandon carts (Baymard Institute), so we answer it before they ask. The real Dec 22 Christmas cutoff counts down live, which is honest urgency during the biggest gifting week of the year.</p><p><b>After the holidays</b> this rotates to evergreen messages (lab report, NYIOOC Gold).</p>"],
    2: ["Hero: the promise + the proof", "<p>Most olive oil brands say \"premium\". Le Maniot can <b>prove</b> it, so the headline says exactly that: taste it, and verify it.</p><p>The real bottle sits in the arch, with the NYIOOC Gold seal and the actual lab number (under 0.3% acidity vs the 0.8% limit) visible in the first 3 seconds, before anyone scrolls.</p>"],
    3: ["Buy box in the hero", "<p>Today the hero button sends people to a product page first. Here they can add to bag from the <b>first screen</b>, in one tap. Showing the single bottle next to Three Bottles (\"Save 33%\") anchors the price: many shoppers pick the bundle once they see $30 a bottle, which lifts average order value.</p><p>Shipping, dispatch time and wallet logos sit right under the button to remove last-second doubt.</p>"],
    4: ["Proof ticker", "<p>Seven reasons to trust the brand, readable in a glance while people decide whether to keep scrolling.</p>"],
    5: ["Shop: everything on one screen", "<p>All five products in one place, filtered by why people buy (everyday, gifting, best value). Quick add drops items into the bag without leaving the page.</p><p><b>Price per 100 mL</b> makes the value of the tin and three-pack obvious. The corporate-gifting tile catches high-value B2B orders.</p>"],
    6: ["The Lab: their biggest advantage", "<p>Independent lab testing is what separates Le Maniot from a $15 supermarket bottle, but on the current homepage it's one short paragraph and a link. Here it gets a full, dark, high-contrast section.</p><p>The meter turns a chemistry number into something anyone understands in one look. The \"request your certificate\" button builds trust even for people who never click it.</p>"],
    7: ["Find your oil", "<p>Two oils that look alike on a shelf create choice paralysis. A simple toggle with taste profiles and food pairings helps people pick, and the add button sits right there.</p><p>It also introduces L'Ancêtre, which isn't on today's homepage at all.</p>"],
    8: ["Holiday gifting (seasonal)", "<p>December is the highest-intent month for a gift-friendly product. Live countdown to the real shipping cutoff, $30-a-bottle bundle math, and \"ship straight to them\" cover the three gift-buyer questions.</p><p>When shipping closes, the <b>gift card</b> catches late shoppers who would otherwise leave. After the season this slot becomes \"Subscribe & save\" or recipes.</p>"],
    9: ["Grove to table (story as proof)", "<p>Each of the five steps quietly answers an objection: where is it from, is it fresh, is it tested, how fast does it ship.</p><p>The horizontal scroll is the memorable, award-style moment on the page, and it keeps people engaged right before the founder story.</p>"],
    10: ["Founders", "<p>People buy from people. The founders' photo, the family archive and a short personal note make a $45 bottle feel like a family product, not a commodity. The three pillars are the brand's own proof points.</p>"],
    11: ["\"Six things to check\" comparison", "<p>This reframes the price. Next to a supermarket bottle, Le Maniot looks expensive. Next to what you can actually <b>verify</b>, it's the only sensible choice. The CTA right after converts that moment.</p>"],
    12: ["Reviews (needs setup)", "<p>The store has <b>no product reviews</b> today, and that's the biggest gap we found. These cards are placeholders for layout.</p><p>We'd connect a review app (Judge.me has a free plan) and send a review request after delivery. Real reviews usually move conversion more than any design change.</p>"],
    13: ["FAQ", "<p>The last objections, all from their own FAQ: shipping, lab proof, cooking, storage. The add-to-bag button stays beside the questions so the answer and the action sit together.</p>"],
    14: ["Email capture", "<p>Most visitors won't buy on the first visit. The existing WELCOME10 offer turns them into subscribers for harvest emails. An exit-intent version shows once per visit when someone moves to leave.</p>"],
    15: ["Premium side cart", "<p>Opens on every add so the shopper never loses their place. It confirms free shipping, offers a one-tap <b>upgrade to Three Bottles</b> (with 2 singles it's literally 2¢ more for a third bottle), suggests what's not in the bag yet, and has a gift-message toggle.</p>"]
  };
  $("#cart .cart__ship").setAttribute("data-note", "15");
  $$("[data-note]").forEach(el => {
    const n = el.dataset.note, [t, c] = NOTES[n] || [];
    if (!t) return;
    const pin = document.createElement("div");
    pin.className = "note-pin";
    pin.innerHTML = `<button class="note-pin__b" aria-expanded="false"><i>${n}</i>${t}</button><div class="note-pin__c">${c}</div>`;
    el.appendChild(pin);
    $(".note-pin__b", pin).addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      const open = !pin.classList.contains("is-open");
      pin.classList.toggle("is-open", open);
      $(".note-pin__b", pin).setAttribute("aria-expanded", open);
    });
  });
  const notesBtn = $("#notesBtn");
  notesBtn.addEventListener("click", () => {
    const on = !document.body.classList.contains("notes-on");
    document.body.classList.toggle("notes-on", on);
    notesBtn.setAttribute("aria-pressed", on);
    $(".notes-btn__t").textContent = on ? "Hide design notes" : "Why this layout?";
    if (on) toast("Tap a gold label to see why each section is there");
  });
  if (/[?&]notes=1/.test(location.search)) notesBtn.click();

  /* ---------------- Motion (GSAP + ScrollTrigger + Lenis) ---------------- */
  function motion() {
    const journey = $("#journey");
    if (!window.gsap || !window.ScrollTrigger || reduce) { journey.classList.add("no-pin"); return; }
    gsap.registerPlugin(ScrollTrigger);
    html.classList.add("anim");

    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
        const id = a.getAttribute("href");
        if (id.length < 2) { e.preventDefault(); lenis.scrollTo(0); return; }
        const t = $(id); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -70 });
      }));
    }

    // hero intro
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__title .line > span", { yPercent: 110, duration: 1.3, stagger: .12 })
      .fromTo(".hero .reveal", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: .1 }, "-=1")
      .fromTo(".arch", { clipPath: "inset(100% 0 0 0 round 999px 999px 26px 26px)", autoAlpha: 1 }, { clipPath: "inset(0% 0 0 0 round 999px 999px 26px 26px)", duration: 1.6, ease: "expo.inOut" }, 0)
      .from(".arch img", { scale: 1.35, duration: 2 }, 0)
      .from(".seal", { scale: 0, rotate: -90, duration: 1.2, ease: "back.out(1.6)" }, .8)
      .from(".chip", { y: 30, autoAlpha: 0, duration: 1 }, 1);
    gsap.set(".hero .reveal-img", { visibility: "visible" });

    // parallax
    gsap.to(".arch img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__watermark", { yPercent: -20, rotate: 6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // generic reveals
    const rev = $$(".reveal").filter(el => !el.closest(".hero"));
    ScrollTrigger.batch(rev, {
      start: "top 88%", once: true,
      onEnter: b => gsap.fromTo(b, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: .08, overwrite: true })
    });
    $$(".reveal-img").filter(el => !el.closest(".hero")).forEach(el => {
      gsap.fromTo(el, { autoAlpha: 1, clipPath: "inset(12% 12% 12% 12% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      const img = $("img", el); if (img) gsap.from(img, { scale: 1.2, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });

    // lab meter
    $$(".js-meter").forEach(m => gsap.from(m, { width: 0, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: m, start: "top 85%", once: true } }));
    gsap.from(".meter__limit", { autoAlpha: 0, y: -10, duration: .8, delay: .6, scrollTrigger: { trigger: ".meter", start: "top 85%", once: true } });

    // horizontal journey (desktop)
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      journey.classList.remove("no-pin");
      const track = $(".journey__track");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tween = gsap.to(track, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: ".journey__pin", start: () => "top " + (header.offsetHeight - 6), end: () => "+=" + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1 } });
      gsap.to(".journey__progress i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".journey__pin", start: () => "top " + (header.offsetHeight - 6), end: () => "+=" + dist(), scrub: true } });
      return () => tween.kill();
    });
    mm.add("(max-width: 900px)", () => { journey.classList.add("no-pin"); });

    addEventListener("load", () => ScrollTrigger.refresh());
  }
  motion();
})();
