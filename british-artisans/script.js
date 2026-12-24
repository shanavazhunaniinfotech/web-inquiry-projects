/* British Artisans: homepage only. Shared code is in core.js */
(() => {
  "use strict";
  const { $, $$, U, params, reduced, desktop, gbp, hasGSAP, MAKERS, P, byId, BRANDS, OCC, inDays, shopUrl, drawer, scrollToEl, closeMenus, card, toggleList, syncHearts, closeDrawer, toast, openModal, closeModal, closeAllModals, proj, mapDots, hdr, runNotes } = window.BA;

  /* =================== OCCASIONS =================== */
  $("#occRow").innerHTML = OCC.map((o, i) => `<a class="ocard ${i ? "" : "ocard--next"}" href="${shopUrl(o.q)}">
      <div class="ocard__date"><b>${o.date.getDate()}</b><span>${o.date.toLocaleString("en-GB", { month: "short" })}</span></div>
      <h3>${o.name}</h3><span class="ocard__left">${inDays(o.days)}</span><span class="ocard__go">Shop gifts →</span></a>`).join("");

  /* =================== HERO INTRO + PARALLAX =================== */
  if (hasGSAP && !reduced) {
    gsap.set("[data-line]", { yPercent: 110 });
    gsap.set("[data-rise]", { opacity: 0, y: 24 });
    gsap.set("[data-tile]", { opacity: 0, scale: 0.94 });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });
    tl.to("[data-line]", { yPercent: 0, duration: 1.3, stagger: 0.1 })
      .to("[data-tile]", { opacity: 1, scale: 1, duration: 1.4, stagger: 0.08, clearProps: "transform" }, 0.1)
      .to("[data-rise]", { opacity: 1, y: 0, duration: 1, stagger: 0.07, clearProps: "transform" }, 0.35);
    gsap.utils.toArray("[data-par]").forEach((img) => gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true } }));
  }

  /* =================== COUNTERS =================== */
  $$("[data-count]").forEach((c) => {
    if (!hasGSAP || reduced) { c.textContent = c.dataset.count; return; }
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: c, start: "top 95%", once: true, onEnter: () => gsap.to(o, { v: +c.dataset.count, duration: 2, ease: "power2.out", onUpdate: () => (c.textContent = Math.round(o.v)) }) });
  });

  /* =================== GIFT CONCIERGE =================== */
  const answers = { who: "her", love: "cosy", budget: "75" };
  const labels = { who: "my partner", love: "cosy nights in", budget: "£75" };
  // Open the list upwards when there is not enough room below it
  function placeList(pk) {
    const ul = $(".pick__list", pk), r = pk.getBoundingClientRect(), bar = $(".mbar");
    const floor = bar && bar.offsetHeight ? Math.min(innerHeight, bar.getBoundingClientRect().top) : innerHeight;
    const below = floor - r.bottom - 30, above = r.top - Math.max(0, hdr.getBoundingClientRect().bottom) - 50;
    ul.style.maxHeight = "";
    const up = ul.offsetHeight > below && above > below;
    pk.classList.toggle("is-up", up);
    ul.style.maxHeight = Math.max(150, up ? above : below) + "px";
  }
  $$(".pick").forEach((pk) => {
    const btn = $(".pick__btn", pk), key = pk.dataset.pick;
    $$("li", pk)[0] && $$("li", pk).forEach((li) => { if (li.textContent === labels[key]) li.classList.add("is-sel"); });
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !pk.classList.contains("is-open");
      $$(".pick").forEach((x) => { x.classList.remove("is-open"); $(".pick__btn", x).setAttribute("aria-expanded", false); });
      if (open) placeList(pk);
      pk.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open);
    });
    $$("li", pk).forEach((li) => li.addEventListener("click", (e) => {
      e.stopPropagation();
      answers[key] = li.dataset.v; labels[key] = li.textContent;
      $("span", btn).textContent = li.textContent;
      $$("li", pk).forEach((x) => x.classList.toggle("is-sel", x === li));
      pk.classList.remove("is-open"); btn.setAttribute("aria-expanded", false);
      if (hasGSAP) gsap.fromTo($("span", btn), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
    }));
  });
  document.addEventListener("click", () => $$(".pick.is-open").forEach((x) => x.classList.remove("is-open")));

  let cMatches = [];
  $("#concierge").addEventListener("submit", (e) => {
    e.preventDefault();
    const max = +answers.budget, who = answers.who;
    const loveCat = { cosy: ["home", "well"], style: ["style"], taste: ["food"], craft: ["home", "style"], well: ["well", "home"] }[answers.love];
    const score = (p) => (p.for.includes(who) ? 4 : 0) + (loveCat.includes(p.cat) ? 3 : 0) + (p.price <= max ? 3 + (p.price / max) : -6) + p.saves / 1000;
    cMatches = P.slice().sort((a, b) => score(b) - score(a)).slice(0, 4);
    const under = max < 999 ? `, all under <em>${labels.budget}</em>` : "";
    const fits = cMatches.some((p) => p.for.includes(who)), note = $("#cresNote");
    $("#cresTitle").innerHTML = fits ? `Four gifts for <em>${labels.who}</em>, who loves <em>${labels.love}</em>${under}.` : `Four other ideas${under}.`;
    note.hidden = fits;
    if (!fits) {
      const near = P.filter((p) => p.for.includes(who)).sort((a, b) => a.price - b.price)[0];
      note.innerHTML = `We do not have a gift for ${labels.who} under ${labels.budget} yet.` + (near ? ` The closest is the <button class="ulink" type="button" data-quick="${near.id}">${near.name}</button> at ${gbp(near.price)}.` : "");
    }
    $("#cresGrid").innerHTML = cMatches.map((p, i) => card(p, i === 0 && fits ? "Best match" : "")).join("");
    syncHearts();
    openModal($("#cres"));
  });
  $("#cresSave").addEventListener("click", () => { cMatches.forEach((p) => toggleList(p.id, true)); closeModal($("#cres")); toast(`<b>${cMatches.length} gifts saved</b> to your Gift List <button type="button" data-open-list-toast>View list</button>`, 3600); });
  $("#cresEdit").addEventListener("click", () => { closeModal($("#cres")); setTimeout(() => focusConcierge(), 400); });
  function focusConcierge() {
    closeMenus(); closeAllModals(); if (drawer.classList.contains("is-open")) closeDrawer();
    const go = () => {
      const c = $("#concierge");
      if (hasGSAP) gsap.fromTo(c, { boxShadow: "0 0 0 0 rgba(201,164,92,.7)" }, { boxShadow: "0 0 0 18px rgba(201,164,92,0)", duration: 1.2, repeat: 1 });
      setTimeout(() => $(".pick__btn").click(), 250);
    };
    if (scrollY < 60) go(); else scrollToEl("#top", go);
  }

  window.BA.finder = focusConcierge;
  if (params.get("find") === "1") setTimeout(focusConcierge, 1100); // from the finder buttons on other pages

  /* =================== GIFT GRID =================== */
  const grid = $("#grid");
  let filter = "all", sort = "pop", shown = 8;
  function match(p, f) {
    if (f === "all") return true;
    if (f === "u50") return p.price < 50;
    if (f === "style") return p.cat === f;
    if (["home", "food"].includes(f)) return p.cat === f || p.for.includes(f);
    return p.for.includes(f);
  }
  function renderGrid(anim) {
    let items = P.filter((p) => match(p, filter));
    if (sort === "pop") items.sort((a, b) => b.saves - a.saves);
    if (sort === "low") items.sort((a, b) => a.price - b.price);
    if (sort === "high") items.sort((a, b) => b.price - a.price);
    const total = items.length;
    items = items.slice(0, shown);
    grid.innerHTML = items.map((p) => card(p)).join("");
    $("[data-shown]").textContent = items.length;
    $("#meterBar").style.width = (items.length / Math.max(total, 1)) * 100 + "%";
    $("#loadMore").hidden = items.length >= total;
    syncHearts();
    if (anim && hasGSAP && !reduced) gsap.from(".grid .card", { y: 40, opacity: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", clearProps: "all" });
    if (hasGSAP) ScrollTrigger.refresh();
  }
  const tabLine = $("#tabLine");
  function moveLine() { const on = $(".tab.is-on"); if (!on) { tabLine.style.width = 0; return; } tabLine.style.width = on.offsetWidth + "px"; tabLine.style.transform = `translateX(${on.offsetLeft}px)`; }
  function setFilter(f) {
    filter = f; shown = 8;
    $$(".tab").forEach((t) => t.classList.toggle("is-on", t.dataset.filter === f));
    moveLine(); renderGrid(true);
  }
  $$(".tab").forEach((t) => t.addEventListener("click", () => setFilter(t.dataset.filter)));
  $("#sortSel").addEventListener("change", (e) => { sort = e.target.value; renderGrid(true); });
  $("#loadMore").addEventListener("click", () => { shown += 8; renderGrid(true); });
  addEventListener("resize", moveLine);

  /* =================== FEATURED BRANDS =================== */
  $("#brandGrid").innerHTML = BRANDS.map((key) => {
    const m = MAKERS[key], n = P.filter((p) => p.maker === key).length;
    return `<a class="brand" href="${shopUrl("brand=" + key)}">
      <span class="brand__img"><img src="${U(m.img, 600)}" alt="" loading="lazy"><span class="brand__logo"><b>${m.name}</b><small>Est. ${m.est}</small></span></span>
      <span class="brand__row"><span>${m.place.split(",")[0]}</span><span class="brand__go">${n} gift${n > 1 ? "s" : ""} →</span></span></a>`;
  }).join("");

  /* =================== MAP OF MAKERS (list + map) =================== */
  (function map() {
    const svg = $("#ukmap"), D = window.BA_MAP, mlist = $("#mlist"); if (!D) return;
    let html = `<g>${mapDots(D.ie, "ie")}${mapDots(D.uk, "uk")}</g><g>`;
    Object.entries(MAKERS).forEach(([key, m]) => {
      const [x, y] = proj(m.ll);
      html += `<g class="pin" data-key="${key}" data-nation="${m.nation}" transform="translate(${x.toFixed(0)},${y.toFixed(0)})" tabindex="0" role="button" aria-label="${m.name}, ${m.place}"><circle class="p" r="7"/><circle class="c" r="7"/></g>`;
    });
    svg.innerHTML = html + "</g>";
    mlist.innerHTML = Object.entries(MAKERS).map(([key, m]) => `<li data-key="${key}" data-nation="${m.nation}"><button type="button"><img src="${U(m.img, 120)}" alt="" loading="lazy"><span><b>${m.name}</b><small>${m.place.split(",")[0]}</small></span><i>${m.nation === "Northern Ireland" ? "N. Ireland" : m.nation}</i></button></li>`).join("");
    const pins = $$(".pin", svg), items = $$("li", mlist), dotsEls = $$(".d.uk", svg);
    let cur = null, auto = true, autoT;
    function show(key, fromAuto) {
      cur = key; const m = MAKERS[key];
      pins.forEach((p) => p.classList.toggle("is-on", p.dataset.key === key));
      items.forEach((li) => li.classList.toggle("is-on", li.dataset.key === key));
      const [px, py] = proj(m.ll);
      dotsEls.forEach((d) => d.classList.toggle("lit", Math.hypot(d.cx.baseVal.value - px, d.cy.baseVal.value - py) < 42));
      const count = P.filter((p) => p.maker === key).length;
      const c = $("#mcard");
      c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
      c.innerHTML = `<div class="mcard__img"><img src="${U(m.img, 300)}" alt="Work by ${m.name}"></div>
        <div><small>${m.nation} · Est. ${m.est}</small><h3>${m.name}</h3><p>${m.blurb}</p></div>
        <div class="mcard__btns"><a class="btn btn--dark" href="${shopUrl("brand=" + key)}">See ${count} gift${count > 1 ? "s" : ""}</a><button class="ulink" type="button" data-next-maker>Next maker →</button></div>`;
      const li = items.find((x) => x.dataset.key === key);
      if (li && fromAuto) mlist.scrollTo({ top: li.offsetTop - 8, left: li.offsetLeft - 8, behavior: "smooth" });
    }
    const visible = () => pins.filter((p) => !p.classList.contains("is-off")).map((p) => p.dataset.key);
    const next = (a) => { const v = visible(); show(v[(v.indexOf(cur) + 1) % v.length], a); };
    const pick = (key) => { auto = false; show(key); };
    pins.forEach((p) => {
      p.addEventListener("click", () => pick(p.dataset.key));
      p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(p.dataset.key); } });
    });
    items.forEach((li) => $("button", li).addEventListener("click", () => pick(li.dataset.key)));
    $("#mcard").addEventListener("click", (e) => { if (e.target.closest("[data-next-maker]")) { auto = false; next(true); } });
    $$("#nations button").forEach((b) => b.addEventListener("click", () => {
      auto = false;
      $$("#nations button").forEach((x) => x.classList.toggle("is-on", x === b));
      const n = b.dataset.nation;
      pins.forEach((p) => p.classList.toggle("is-off", n !== "all" && p.dataset.nation !== n));
      items.forEach((li) => li.classList.toggle("is-off", n !== "all" && li.dataset.nation !== n));
      show(visible()[0], true);
    }));
    show("thornbury");
    new IntersectionObserver(([en], o) => { if (en.isIntersecting) { svg.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.15 }).observe(svg);
    new IntersectionObserver(([en]) => { clearInterval(autoT); if (en.isIntersecting) autoT = setInterval(() => auto && next(true), 4000); }, { threshold: 0.35 }).observe($("#map"));
  })();

  /* =================== GIFT JOURNEY (how it works) =================== */
  const jWrap = $("#jsteps"), jBg = $("#jpathBg"), jFg = $("#jpathFg"), jTok = $("#jtoken"), jSteps = $$(".jstep");
  let jLen = 0, jStops = [], jProg = 0;
  const buildJourney = () => {
    if (!jWrap) return;
    const r = jWrap.getBoundingClientRect(), vertical = innerWidth <= 1024;
    const pts = jSteps.map((s) => { const b = s.querySelector(".jstep__img").getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2]; });
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      if (vertical) { const k = (y1 - y0) * 0.5, sw = i % 2 ? 70 : -70; d += ` C${x0 + sw},${y0 + k} ${x1 + sw},${y1 - k} ${x1},${y1}`; }
      else { const k = (x1 - x0) * 0.55; d += ` C${x0 + k},${y0} ${x1 - k},${y1} ${x1},${y1}`; }
    }
    jBg.setAttribute("d", d); jFg.setAttribute("d", d);
    jLen = jFg.getTotalLength();
    // where along the path each step centre sits
    jStops = pts.map(([x, y]) => { let best = 0, bd = 1e9; for (let l = 0; l <= jLen; l += 4) { const p = jFg.getPointAtLength(l), dd = (p.x - x) ** 2 + (p.y - y) ** 2; if (dd < bd) { bd = dd; best = l; } } return best / jLen; });
    jFg.style.strokeDasharray = jLen; setJourney(jProg);
  };
  const setJourney = (t) => {
    jProg = t; if (!jLen) return;
    jFg.style.strokeDashoffset = jLen * (1 - t);
    const p = jFg.getPointAtLength(jLen * t);
    jTok.style.transform = `translate(${p.x}px,${p.y}px)`;
    jSteps.forEach((s, i) => s.classList.toggle("is-on", t >= jStops[i] - 0.02));
  };
  if (jWrap) {
    buildJourney();
    addEventListener("resize", () => requestAnimationFrame(buildJourney));
    addEventListener("load", buildJourney);
    $$(".jstep img").forEach((im) => im.addEventListener("load", buildJourney, { once: true }));
    if (hasGSAP && !reduced) {
      ScrollTrigger.create({ trigger: jWrap, start: "top 70%", end: "bottom 60%", scrub: 0.6, onUpdate: (st) => setJourney(st.progress) });
    } else setJourney(1);
  }

  /* =================== SHOPFRONT HOUSES (categories) =================== */
  $$("[data-peek]").forEach((box) => {
    const top = P.filter((p) => p.cat === box.dataset.peek).sort((a, b) => b.saves - a.saves).slice(0, 3);
    box.innerHTML = top.map((p) => `<button type="button" class="peek" data-quick="${p.id}" aria-label="Quick view: ${p.name}"><img src="${U(p.img, 160)}" alt="" loading="lazy"><span>${gbp(p.price)}</span></button>`).join("");
  });
  const houses = $("#houses");
  const hStep = (dir) => { const h = houses.querySelector(".house"); houses.scrollBy({ left: dir * (h.offsetWidth + 16), behavior: "smooth" }); };
  $("#catPrev")?.addEventListener("click", () => hStep(-1));
  $("#catNext")?.addEventListener("click", () => hStep(1));


  /* =================== MAKER OF MONTH =================== */
  $("#motmShop").innerHTML = ["p1", "p13", "p6"].map((id) => { const p = byId[id]; return `<button class="mini" type="button" data-quick="${id}"><span class="mini__img"><img src="${U(p.img, 420)}" alt="${p.name}" loading="lazy"></span><b>${p.name}</b><span>${gbp(p.price)}</span></button>`; }).join("");

  /* =================== EXIT INTENT =================== */
  const exitPop = $("#exitPop");
  let exitShown = (() => { try { return sessionStorage.getItem("ba2_exit") === "1"; } catch (e) { return false; } })();
  function showExit(force) {
    if ((exitShown && !force) || drawer.classList.contains("is-open") || $$(".modal").some((m) => !m.hidden)) return;
    exitShown = true; try { sessionStorage.setItem("ba2_exit", "1"); } catch (e) {}
    openModal(exitPop);
  }
  if (params.get("popup") === "1") setTimeout(() => showExit(true), 2600);
  setTimeout(() => document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY < 6 && desktop()) showExit(); }), 10000);

  /* =================== SCROLL REVEALS =================== */
  if (hasGSAP && !reduced) {
    $$(".shead, .promise__copy, .mapbox__side > :not(.mlist), .faq__grid > div:first-child, .letter__copy, .join__card > *").forEach((el) => {
      const kids = el.matches(".mapbox__side > *") ? [el] : [...el.children];
      gsap.from(kids, { y: 40, opacity: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 86%" } });
    });
    ScrollTrigger.batch(".gtile, .brand, .stat, .ocard, .rcard, .acc details, .house, .chips--lg a", { start: "top 92%", once: true, onEnter: (els) => gsap.from(els, { y: 50, opacity: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity" }) });
    gsap.from(".foot__word", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".foot", start: "top 75%" } });
    gsap.from(".mapbox, .motm__card, .letter__card", { y: 60, duration: 1.4, ease: "expo.out", stagger: 0, scrollTrigger: { trigger: ".mapbox", start: "top 92%" } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* =================== REVIEW DOTS =================== */
  const wall = $("#wall"), wallDots = $("#wallDots");
  if (wall && wallDots) {
    const cardsW = $$(".rcard", wall);
    wallDots.innerHTML = cardsW.map((_, i) => `<button type="button" aria-label="Review ${i + 1}"${i ? "" : ' class="is-on"'}></button>`).join("");
    const dots = $$("button", wallDots);
    dots.forEach((d, i) => d.addEventListener("click", () => wall.scrollTo({ left: cardsW[i].offsetLeft - wall.offsetLeft - 16, behavior: "smooth" })));
    let wt;
    wall.addEventListener("scroll", () => { cancelAnimationFrame(wt); wt = requestAnimationFrame(() => {
      const mid = wall.scrollLeft + wall.clientWidth / 2; let best = 0, bd = 1e9;
      cardsW.forEach((c, i) => { const d = Math.abs(c.offsetLeft - wall.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      dots.forEach((d, i) => d.classList.toggle("is-on", i === best));
    }); }, { passive: true });
  }

  /* =================== INIT =================== */
  renderGrid(false); requestAnimationFrame(moveLine);
  if (document.fonts) document.fonts.ready.then(moveLine);

  /* =================== CRO NOTES (?notes=1) =================== */
  const NOTES = [
    ["Seasonal countdown bar", "Instead of a generic announcement, the top bar counts down to the next big gifting date (it updates itself: Christmas now, then Burns Night, Valentine’s and so on). Honest urgency is one of the strongest gifting triggers, and the link opens the 3-tap gift finder."],
    ["Floating header", "A clean glass “pill” header that floats over the page. It hides while you read and comes back the moment you scroll up.", ["Only two actions stand out: “Find a gift” and the Gift List with a live counter (our side cart).", "The menu is Brands, Categories, Gift Guides and About. Gift Guides opens by who it’s for, season, budget and how to explore."]],
    ["Hero: finder + bento", "Version 2 is shopping-led. The left side sells the idea in one line, gives two clear buttons (Shop Gift Guides and Discover Brands) and puts the gift finder right under them, styled like a search bar people already know (Airbnb style): who, what they love, budget, go.", ["“Popular” quick links under the finder catch people who already know what they want.", "The bento on the right is instant proof: a real maker’s story, a one-tap editor’s pick and “42 independent makers”.", "Four trust tiles answer the big questions before anyone asks: British-made, buy direct, no paid placements, save a Gift List."]],
    ["Gift guides bento", "Right after the maker logos (social proof), we show the six gift guides as a bento grid, with a wide seasonal tile for Christmas. “For Her” is the biggest tile because it’s the biggest gifting search, and “Under £50” gets its own bold tile for budget shoppers."],
    ["Featured brands", "A grid of eight brands with their name on a photo of their work. Tapping one opens the shop page with that brand’s gifts. Later, each one can link to its own brand page."],
    ["Most-loved gifts", "Products appear early, within two scrolls of the top. This suits visitors from Google, Pinterest and ads who want to see products straight away.", ["A modern segmented filter with a sliding pill switches instantly.", "Hover shows Quick look and View at maker. On mobile, “View at maker” is always visible. Tapping a gift opens its product page.", "Badges and saves add social proof. The heart captures visitors who aren’t ready to buy yet."]],
    ["Our promise + numbers", "Once people have seen the products, we explain why they can trust us: who we pick, no paid placements, buy direct at the maker’s price. Big numbers make it believable at a glance."],
    ["Map of makers", "Our signature feature in a new form: a maker list beside a live map. Tap a maker (or a pin) to see their story and gifts. Filter by nation.", ["On mobile the list becomes a swipeable row, so it’s easy to use with a thumb.", "It tours the makers on its own until someone interacts."]],
    ["How it works: the gift journey", "A gold path draws itself as you scroll, and a little gift box travels from the workshop to your door, lighting up each step on the way: Made by hand, Chosen by us, Bought direct, Given with love. It makes the link-out model easy to understand, so nobody is surprised when they land on the maker’s site.", ["The strip underneath repeats the three big trust points: maker’s price, every maker checked, one gift list.", "Ends with a Find your gift button that opens the gift finder."]],
    ["Shop by category: shopfronts", "Each category is a clean square shop window with its own soft colour. Hover one and its three most-saved gifts pop up, so people can quick-view a product without leaving the homepage. One tap on the window opens the full category.", ["On mobile the shopfronts swipe sideways, with arrow buttons for desktop-sized tablets.", "Category names and counts are placeholders until the client confirms them."]],
    ["Maker of the month", "An editorial story card with a founder quote and three shoppable products. People buy stories, and it gives returning visitors something new each month."],
    ["Coming up: occasions", "Cards count down to the next gifting dates automatically, with the nearest one highlighted. This turns “someday” browsing into “I need to sort this now”. Other occasions sit below as quick chips."],
    ["Review wall", "A modern masonry wall that mixes written reviews with product photos (like user posts). Each review names a real buying situation, so visitors can picture themselves. Reviews are placeholders until launch."],
    ["Free guide + reminders", "Most visitors aren’t buying today, so we capture them for later.", ["The guide “50 British Gifts Under £50” is a lead magnet that converts much better than a plain “subscribe”.", "Birthday reminders bring people back exactly when they need to buy."]],
    ["FAQ", "Answers the 5 questions that stop clicks, including an honest note about affiliate commission, which builds trust."],
    ["For makers", "A calm band inviting makers to apply. It grows the catalogue and shows the site is selective."],
    ["Footer", "Clear routes, the affiliate disclosure needed for UK affiliate links, and a large wordmark finish."],
    ["Gift List drawer (premium side cart)", "A floating rounded drawer that replaces a normal cart.", ["Reward bar: 3 saves unlock free printable gift tags, 5 unlock a hand-wrapping guide.", "“Who’s it for?” tags help plan for the whole family.", "“Pairs beautifully with” upsells come from each product’s pairings, one tap to add.", "Share list and email-me-my-list capture leads."]]
  ];
  runNotes(NOTES, true);
})();
