/* British Artisans: shop page and the 4 category pages. Shared code is in ../core.js
   A category page sets <html data-cat="food">, and then only shows gifts from that category */
(() => {
  "use strict";
  const { $, $$, U, gbp, hasGSAP, reduced, MAKERS, P, byId, XMAS, ROOT, productUrl, shopUrl, brandUrl, recent, scrollToEl, lock, card, syncHearts, runNotes, desktop } = window.BA;

  const CAT = document.documentElement.dataset.cat;
  const inCat = (p, c) => p.cat === c || p.also === c; // a gift can be in more than one category
  const ALL = CAT ? P.filter((p) => inCat(p, CAT)) : P;
  const TYPES = [["pottery", "Pottery"], ["candles", "Candles"], ["linen", "Linen"], ["furniture", "Furniture & lighting"], ["baskets", "Baskets"], ["sweet", "Honey, chocolate & biscuits"], ["drinks", "Tea & whisky"], ["hampers", "Hampers"], ["bags", "Bags"], ["jewellery", "Jewellery"], ["watches", "Watches"], ["writing", "Pens & notebooks"], ["bath", "Bath"], ["soap", "Soap"], ["grooming", "Shaving & beard"]];

  /* =================== FILTER GROUPS =================== */
  const key = (t) => t.toLowerCase().replace(/ /g, "-");
  let GROUPS = [
    { k: "for", t: "Who it’s for", o: [["her", "For her"], ["him", "For him"], ["home", "A new home"], ["food", "Foodies"], ["dog", "Dog lovers"]], hit: (p, v) => p.for.includes(v) },
    { k: "category", t: "Category", o: [["home", "Home & interiors"], ["food", "Food & drink"], ["style", "Style & accessories"], ["well", "Wellbeing & grooming"]], hit: (p, v) => inCat(p, v) },
    { k: "type", t: "Gift type", o: TYPES, hit: (p, v) => p.type === v },
    { k: "price", t: "Price", one: true, o: [["25", "Under £25"], ["50", "Under £50"], ["100", "Under £100"], ["150plus", "£150 and over"]], hit: (p, v) => (v === "150plus" ? p.price >= 150 : p.price < +v) },
    { k: "guide", t: "Gift ready", all: true, o: [["christmas", "Christmas gifts"], ["wrap", "Gift wrap available"]], hit: (p, v) => (v === "wrap" ? p.wrap : XMAS.includes(p.id)) },
    { k: "nation", t: "Made in", o: [...new Set(Object.values(MAKERS).map((m) => m.nation))].map((n) => [key(n), n]), hit: (p, v) => key(MAKERS[p.maker].nation) === v },
    { k: "brand", t: "Brand", o: Object.entries(MAKERS).map(([k, m]) => [k, m.name]).sort((a, b) => a[1].localeCompare(b[1])), hit: (p, v) => p.maker === v }
  ];
  // Shop page: no gift type (the list would be too long). Category page: no category, and only options that have gifts
  GROUPS = GROUPS.filter((g) => g.k !== (CAT ? "category" : "type"));
  if (CAT) {
    GROUPS = ["type", "price", "brand", "for", "guide", "nation"].map((k) => GROUPS.find((g) => g.k === k));
    GROUPS.forEach((g) => (g.o = g.o.filter(([v]) => ALL.some((p) => g.hit(p, v)))));
  }
  const labelOf = (k, v) => GROUPS.find((g) => g.k === k).o.find((x) => x[0] === v)[1];

  /* =================== COLLECTION TEXT (heading, intro, page title, Google description) =================== */
  const DEF = { h: "Gifts made <em>in Britain.</em>", eb: "The full collection", i: "Pottery, leather, candles, honey and more, each one made by an independent British maker. Choose a gift here, then buy it direct from the person who made it.", t: "British-Made Gifts from Independent Makers | British Artisans", d: "Shop gifts made in Britain by independent makers. Filter by who it’s for, price and brand, then buy direct from the maker at their own price." };
  const TEXT = {
    "for:her": { h: "British gifts <em>for her.</em>", eb: "Gift guide", i: "Pearls, candles, stoneware and bath oils, made by hand in Britain. Good for partners, mums, sisters and best friends.", t: "Gifts for Her, Made in Britain | British Artisans", d: "British-made gifts for her: jewellery, candles, pottery and bath oils from independent makers. Buy direct at the maker’s own price." },
    "for:him": { h: "British gifts <em>for him.</em>", eb: "Gift guide", i: "Watches, whisky, leather and pens, made to be used for years. Good for dads, brothers, partners and friends.", t: "Gifts for Him, Made in Britain | British Artisans", d: "British-made gifts for him: watches, whisky, leather bags and fountain pens from independent makers. Buy direct at the maker’s own price." },
    "for:dog": { h: "Gifts for <em>dog lovers.</em>", eb: "Gift guide", i: "Well-made British gifts for dogs and the people who spoil them.", t: "Gifts for Dog Lovers, Made in Britain | British Artisans", d: "British-made gifts for dogs and dog lovers, from independent makers. Buy direct from the maker." },
    "for:home": { h: "Gifts for a <em>new home.</em>", eb: "Gift guide", i: "Housewarming gifts they will see and use every day, from stoneware mugs to brass lights.", t: "New Home & Housewarming Gifts, Made in Britain | British Artisans", d: "British-made housewarming gifts: pottery, linen, lighting and candles from independent makers. Buy direct from the maker." },
    "for:food": { h: "Gifts for <em>foodies.</em>", eb: "Gift guide", i: "Honey, chocolate, shortbread, tea and whisky from small British makers.", t: "Gifts for Foodies, Made in Britain | British Artisans", d: "British-made food and drink gifts for foodies: chocolate, honey, shortbread, tea and hampers from independent makers." },
    "category:home": { h: "Home & <em>interiors.</em>", eb: "Category", i: "Ceramics, candles, linen and lighting, made in small British workshops.", t: "British-Made Home & Interiors Gifts | British Artisans", d: "British-made homeware gifts: stoneware, candles, Irish linen, brass lighting and oak furniture from independent makers." },
    "category:food": { h: "Food & <em>drink.</em>", eb: "Category", i: "Raw honey, bean-to-bar chocolate, single malt and hand-packed hampers.", t: "British Food & Drink Gifts | British Artisans", d: "Food and drink gifts made in Britain: chocolate, honey, shortbread, whisky and hampers. Buy direct from the maker." },
    "category:style": { h: "Style & <em>accessories.</em>", eb: "Category", i: "Bridle leather, recycled gold, pearls and pens that look better with age.", t: "British-Made Jewellery, Leather & Accessories | British Artisans", d: "British-made accessories: leather bags, jewellery, watches and fountain pens from independent makers. Buy direct." },
    "category:well": { h: "Wellbeing & <em>grooming.</em>", eb: "Category", i: "Small-batch oils and quiet evenings, made with British botanicals.", t: "British-Made Wellbeing Gifts | British Artisans", d: "Wellbeing and self-care gifts made in Britain in small batches. Buy direct from the maker." },
    "price:25": { h: "Gifts under <em>£25.</em>", eb: "By budget", i: "Small gifts, stocking fillers and thank-yous, all made in Britain.", t: "British-Made Gifts Under £25 | British Artisans", d: "Gifts under £25 made in Britain: chocolate, honey and shortbread from independent makers." },
    "price:50": { h: "Gifts under <em>£50.</em>", eb: "By budget", i: "Gifts that feel far more special than the price, all made in Britain.", t: "British-Made Gifts Under £50 | British Artisans", d: "Gifts under £50 made in Britain by independent makers: pottery, candles, bath oil, chocolate and more." },
    "price:100": { h: "Gifts under <em>£100.</em>", eb: "By budget", i: "Birthday and thank-you gifts with a real maker behind them.", t: "British-Made Gifts Under £100 | British Artisans", d: "Gifts under £100 made in Britain by independent makers. Buy direct at the maker’s own price." },
    "price:150plus": { h: "Heirloom gifts, <em>£150+.</em>", eb: "By budget", i: "Gifts for the big moments, made to be kept and passed on.", t: "Heirloom Gifts Made in Britain, £150 and Over | British Artisans", d: "Heirloom gifts made in Britain: watches, leather bags, oak furniture and hampers for milestone moments." },
    "guide:christmas": { h: "Christmas gifts, <em>made in Britain.</em>", eb: "The Christmas edit", i: "Hampers, candles, chocolate and stocking fillers from independent British makers.", t: "Christmas Gifts Made in Britain | British Artisans", d: "British-made Christmas gifts: hampers, candles, chocolate, whisky and stocking fillers. Buy direct from independent makers.", img: "1482517967863-00e15c9b44be" },
    "guide:wrap": { h: "Gifts that come <em>wrapped.</em>", eb: "Gift ready", i: "Every maker here offers gift wrap, so your present arrives ready to give.", t: "British Gifts with Gift Wrap | British Artisans", d: "British-made gifts from makers who offer gift wrap. Buy direct and have it arrive ready to give." }
  };

  /* =================== STATE (kept in the page address, so any view can be shared) =================== */
  const STEP = innerWidth > 720 ? 13 : 12; // 13 gifts and 2 promo tiles fill 5 rows
  let F = {}, sort = "pop", shown = STEP;
  function readUrl() {
    const q = new URLSearchParams(location.search);
    F = {};
    GROUPS.forEach((g) => { const v = (q.get(g.k) || "").split(",").filter((x) => g.o.some((o) => o[0] === x)); F[g.k] = g.one ? v.slice(0, 1) : v; });
    sort = ["pop", "low", "high"].includes(q.get("sort")) ? q.get("sort") : "pop";
  }
  const query = () => GROUPS.filter((g) => F[g.k].length).map((g) => g.k + "=" + F[g.k].join(",")).join("&");
  const active = () => GROUPS.flatMap((g) => F[g.k].map((v) => [g.k, v]));
  const okGroup = (g, p, vals) => !vals.length || (g.all ? vals.every((v) => g.hit(p, v)) : vals.some((v) => g.hit(p, v)));
  const found = () => ALL.filter((p) => GROUPS.every((g) => okGroup(g, p, F[g.k])));
  // How many gifts an option would show with the other groups as they are now
  const countFor = (g, v) => ALL.filter((p) => GROUPS.every((o) => okGroup(o, p, o === g ? (g.all ? [...new Set([...F[g.k], v])] : [v]) : F[o.k]))).length;

  /* =================== FILTER PANEL =================== */
  const panel = $("#filters"), fscrim = $("#fscrim");
  $("#fgroups").innerHTML = GROUPS.map((g, i) => `<fieldset class="fgroup acc"><details ${i < 4 ? "open" : ""}><summary><span>${g.t}</span><i></i></summary><div class="fgroup__in">${g.o.map(([v, t]) => `<label class="fopt"><input type="checkbox" data-g="${g.k}" value="${v}"><span class="fopt__box"></span><span>${t}</span><em></em></label>`).join("")}</div></details></fieldset>`).join("");
  panel.addEventListener("change", (e) => {
    const c = e.target.closest("[data-g]"); if (!c) return;
    const g = GROUPS.find((x) => x.k === c.dataset.g);
    F[g.k] = c.checked ? (g.one ? [c.value] : [...F[g.k], c.value]) : F[g.k].filter((v) => v !== c.value);
    update();
  });
  let backTo;
  function openPanel() { backTo = document.activeElement; fscrim.hidden = false; requestAnimationFrame(() => fscrim.classList.add("is-on")); panel.classList.add("is-open"); lock(true); setTimeout(() => $("#closeFilters").focus(), 300); }
  function closePanel() { if (!panel.classList.contains("is-open")) return; panel.classList.remove("is-open"); fscrim.classList.remove("is-on"); setTimeout(() => (fscrim.hidden = true), 400); lock(false); backTo?.focus({ preventScroll: true }); }
  $("#openFilters").addEventListener("click", openPanel);
  [$("#closeFilters"), $("#applyFilters"), fscrim].forEach((b) => b.addEventListener("click", closePanel));
  addEventListener("keydown", (e) => { if (e.key === "Escape") closePanel(); });
  addEventListener("resize", () => { if (desktop()) closePanel(); });

  /* =================== RENDER =================== */
  const grid = $("#grid");
  const promo = {
    finder: `<div class="ptile ptile--finder"><p class="eyebrow eyebrow--light">Not sure yet?</p><h3>Find the right gift <em>in 3 taps.</em></h3><p>Tell us who it’s for, what they love and your budget.</p><button class="btn btn--cream" type="button" data-open-concierge>Find a gift →</button></div>`,
    maker: `<a class="ptile ptile--maker" href="${brandUrl("thornbury")}"><img src="${U("1493106641515-6b5631de4bb9", 700)}" alt="A potter shaping clay on a wheel" loading="lazy"><span class="glass"><small>Maker of the month</small><b>Thornbury Pottery</b><span>See the pottery →</span></span></a>`
  };
  function render(anim) {
    const items = found();
    items.sort(sort === "low" ? (a, b) => a.price - b.price : sort === "high" ? (a, b) => b.price - a.price : (a, b) => b.saves - a.saves);
    const list = items.slice(0, shown), cards = list.map((p) => card(p));
    // Category page: the extra tiles only fill empty places in the last row
    if (CAT) { if (items.length > 4 && items.length % 3) { cards.splice(4, 0, promo.finder); if (items.length % 3 === 1) cards.push(promo.maker); } }
    else if (items.length > 8) { cards.splice(5, 0, promo.finder); if (!F.brand.length && list.length > 9) cards.splice(10, 0, promo.maker); }
    grid.innerHTML = cards.join("");
    $("#empty").hidden = !!items.length;
    $("#shopFoot").hidden = !items.length;
    const word = items.length === 1 ? "gift" : "gifts";
    $("#count").innerHTML = `<b>${items.length}</b> ${word}`;
    $("#applyFilters").textContent = items.length ? `Show ${items.length} ${word}` : "No gifts match";
    $("[data-shown]").textContent = list.length; $("[data-total]").textContent = items.length;
    $("#meterBar").style.width = (list.length / Math.max(1, items.length)) * 100 + "%";
    $("#loadMore").hidden = list.length >= items.length;
    // filters
    const on = active();
    $$("[data-g]", panel).forEach((c) => {
      const g = GROUPS.find((x) => x.k === c.dataset.g), n = countFor(g, c.value);
      c.checked = F[g.k].includes(c.value); c.disabled = !n && !c.checked;
      $("em", c.parentElement).textContent = n; c.parentElement.classList.toggle("is-off", c.disabled);
    });
    $$("[data-fcount]").forEach((b) => { b.textContent = on.length; b.hidden = !on.length; });
    $("#clearAll").hidden = !on.length;
    $("#achips").innerHTML = on.length ? on.map(([k, v]) => `<button type="button" data-off="${k}:${v}" aria-label="Remove filter ${labelOf(k, v)}">${labelOf(k, v)} <i>×</i></button>`).join("") + '<button class="ulink" type="button" data-clear>Clear all</button>' : "";
    $("#sortSel").value = sort;
    const one = on.length === 1 ? on[0].join(":") : on.length ? null : "all";
    $$("#shortcuts a").forEach((a) => { const me = a.dataset.key === one; a.classList.toggle("is-on", me); me ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    head(on, items);
    syncHearts();
    if (anim && hasGSAP && !reduced) gsap.from("#grid > *", { y: 26, opacity: 0, duration: 0.6, stagger: 0.03, ease: "expo.out", clearProps: "all", overwrite: true });
    if (hasGSAP) ScrollTrigger.refresh();
  }

  /* =================== HEADING + SEO =================== */
  const abs = (u) => new URL(u, location.href).href;
  function head(on, items) {
    if (CAT) { headCat(items); return; }
    let T = DEF, crumb = null, img = null;
    if (on.length === 1) {
      const [k, v] = on[0];
      crumb = labelOf(k, v);
      if (k === "brand") {
        const m = MAKERS[v];
        T = { h: `Gifts by <em>${m.name}.</em>`, eb: `${m.place.split(",")[0]} · Est. ${m.est}`, i: m.blurb, t: `${m.name}: British-Made Gifts | British Artisans`, d: `${m.blurb} See gifts by ${m.name} and buy direct from the maker.` };
        img = m.img;
      } else if (k === "nation") T = { h: `Gifts made in <em>${crumb}.</em>`, eb: "By nation", i: `Gifts from independent makers in ${crumb}. Buy direct from the workshop.`, t: `Gifts Made in ${crumb} | British Artisans`, d: `Gifts made in ${crumb} by independent makers. Buy direct at the maker’s own price.` };
      else T = TEXT[k + ":" + v];
    } else if (on.length) crumb = "Your selection";
    $("#cEyebrow").textContent = T.eb; $("#cTitle").innerHTML = T.h; $("#cIntro").textContent = T.i;
    const top = items.slice().sort((a, b) => b.saves - a.saves)[0] || byId.p1;
    $("#cImg").href = productUrl(top);
    $("#cImg img").src = U(T.img || img || top.img, 900); $("#cImg img").alt = T.img ? "A gold bauble on a Christmas tree" : top.name;
    $("#cImg .glass").innerHTML = `<small>Most saved here</small><b>${top.name}</b><span>${MAKERS[top.maker].name} · ${gbp(top.price)}</span>`;
    // One filter gets its own Google page. A mix of filters points back to the main shop page
    // One brand points to its own brand page, so Google does not see the same thing twice
    const own = abs(on.length === 1 && on[0][0] === "brand" ? brandUrl(on[0][1]) : shopUrl(on.length === 1 ? query() : ""));
    document.title = T.t;
    $('meta[name="description"]').content = T.d;
    $('link[rel="canonical"]').href = own;
    $('meta[property="og:title"]').content = T.t; $('meta[property="og:description"]').content = T.d; $('meta[property="og:url"]').content = own;
    $("#crumbs").innerHTML = `<li><a href="${ROOT}">Home</a></li>` + (crumb ? `<li><a href="${shopUrl()}">Shop</a></li><li aria-current="page">${crumb}</li>` : '<li aria-current="page">Shop</li>');
    const trail = [["Home", abs(ROOT)], ["Shop", abs(shopUrl())]]; if (crumb && on.length === 1) trail.push([crumb, own]);
    $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: T.t.split(" | ")[0], description: T.d, url: own, mainEntity: { "@type": "ItemList", numberOfItems: items.length, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(productUrl(p)) })) } },
      { "@type": "BreadcrumbList", itemListElement: trail.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) }
    ] });
  }

  // Category page: the words are in the HTML. A filtered view always points back to the main category page
  function headCat(items) {
    const url = abs("./"), name = document.title.split(" | ")[0];
    $('link[rel="canonical"]').href = url; $('meta[property="og:url"]').content = url;
    $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name, description: $('meta[name="description"]').content, url, mainEntity: { "@type": "ItemList", numberOfItems: items.length, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(productUrl(p)) })) } },
      { "@type": "BreadcrumbList", itemListElement: $$("#crumbs li").map((li, i) => ({ "@type": "ListItem", position: i + 1, name: li.textContent, item: $("a", li)?.href || url })) },
      { "@type": "FAQPage", mainEntity: $$("#faq details").map((d) => ({ "@type": "Question", name: $("summary", d).textContent, acceptedAnswer: { "@type": "Answer", text: $("p", d).textContent } })) }
    ] });
  }

  /* =================== CHANGES =================== */
  function update(push) {
    shown = STEP;
    const q = [query(), sort !== "pop" ? "sort=" + sort : ""].filter(Boolean).join("&");
    history[push ? "pushState" : "replaceState"](null, "", q ? "?" + q : location.pathname);
    render(true);
    if ($("#results").getBoundingClientRect().top < -40 && !panel.classList.contains("is-open")) scrollToEl("#results");
  }
  const clear = () => { GROUPS.forEach((g) => (F[g.k] = [])); update(); };
  document.addEventListener("click", (e) => {
    const off = e.target.closest("[data-off]");
    if (off) { const [k, v] = off.dataset.off.split(":"); F[k] = F[k].filter((x) => x !== v); update(); return; }
    if (e.target.closest("[data-clear]")) { clear(); return; }
    // Collection links on this page change the list without a page load
    const a = e.target.closest("a[href]");
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && a.origin === location.origin && a.pathname === location.pathname && !a.getAttribute("href").startsWith("#")) {
      e.preventDefault(); window.BA.closeMenus();
      history.pushState(null, "", a.search || location.pathname); readUrl(); shown = STEP; render(true);
      scrollToEl(CAT ? "#results" : "#collection");
    }
  });
  addEventListener("popstate", () => { readUrl(); shown = STEP; render(false); });
  $("#sortSel").addEventListener("change", (e) => { sort = e.target.value; update(); });
  $("#loadMore").addEventListener("click", () => { shown += STEP; render(false); });

  /* =================== RECENTLY VIEWED =================== */
  const seen = recent();
  if (seen.length) { $("#recent").hidden = false; $("#recentRail").innerHTML = seen.map((id) => card(byId[id])).join(""); }

  readUrl(); render(false);

  runNotes(CAT ? [
    ["Category heading", "The heading, page title and Google description use the words people search for. The three arches are real gifts with a price, so people can shop from the first screen."],
    ["Gift types", "One tap shows only one type of gift, for example candles. Most mobile shoppers never open a filter panel."],
    ["Filters", "Gift type, price and brand come first, as asked in the brief.", ["Each option shows how many gifts it will give.", "Options with no gifts in this category are left out."]],
    ["Product cards", "The same cards as the shop page, so people already know how they work."],
    ["Quick picks", "Three good answers for people who do not know what to choose. Each one links to one gift."],
    ["The makers", "Links to the brand pages. People trust a gift more when they know who made it."],
    ["About this category", "Useful text for shoppers and for Google, with links to the matching gift guides."],
    ["Questions", "Answers the questions people have about this type of gift, close to the end of the page."]
  ] : [
    ["Clear heading for every collection", "The heading, intro and photo change with the filter. “Gifts for her” gets its own heading, page title and Google description, so each one can rank for its own search.", ["The breadcrumb helps shoppers and Google understand where they are.", "The photo shows the most-saved gift in that collection."]],
    ["Collection shortcuts", "One tap to the most common gift searches: for her, for him, home, food, under £50 and Christmas. Most mobile shoppers never open a filter panel, so the main choices are always visible."],
    ["Filters that never hit a dead end", "Each option shows how many gifts it will give, and options with no gifts are switched off.", ["On mobile the filters open as a sheet with a “Show 8 gifts” button.", "The page address updates, so any filtered view can be shared or used in an ad."]],
    ["Product cards", "Each card shows maker, price and saves. Quick look keeps people on the list, and the heart saves the gift for later.", ["The gift finder card catches people who cannot decide.", "The maker card adds a story in the middle of the products."]],
    ["Buying guide", "Helpful advice for the shopper that also gives Google real text to read. The links below it point to every main collection."],
    ["Questions", "Answers what stops people from clicking out to a maker: price, delivery, returns and gift wrap."]
  ]);
})();
