/* British Artisans: product page. Shared code is in ../core.js */
(() => {
  "use strict";
  const { $, $$, U, params, gbp, MAKERS, P, byId, OCC, ROOT, extSVG, heartSVG, productUrl, shopUrl, recent, addRecent, card, toggleList, inList, syncHearts, toast, openModal, proj, mapDots, runNotes } = window.BA;

  /* =================== WHICH GIFT =================== */
  const want = params.get("item");
  const p = want ? P.find((x) => x.slug === want) : byId.p3;
  const page = $("#pdp"), abs = (u) => new URL(u, location.href).href;
  if (!p) {
    document.title = "Gift not found | British Artisans";
    $("#missing").hidden = false; page.remove(); $("#pbar").remove();
    $("#missingGrid").innerHTML = P.slice().sort((a, b) => b.saves - a.saves).slice(0, 4).map((x) => card(x)).join("");
    syncHearts(); return;
  }
  const m = MAKERS[p.maker], town = m.place.split(",")[0];

  // What each gift is made from (placeholders until the client sends product details)
  const MADE = { p1: "Speckled stoneware, glazed by hand", p2: "Full-grain bridle leather", p3: "Soy wax with fig, cedar and wood smoke", p4: "Raw wildflower honey", p5: "12-year single malt, hand-cut crystal tumblers", p6: "Hand-glazed stoneware, loose-leaf tea", p7: "Freshwater pearls, silk, recycled gold clasp", p8: "Brass pen, cloth-bound notebook", p9: "Fallen Cumbrian oak, natural oils", p10: "Seaweed, heather and wild rose oils", p11: "Six single-origin dark chocolate bars", p12: "Recycled 9ct gold", p13: "Stoneware with a satin glaze", p14: "Brass case, bridle-leather strap", p15: "All-butter shortbread, keepsake tin", p16: "Waxed canvas and bridle leather", p17: "Irish linen", p18: "Spun brass", p19: "Somerset willow, wool cushion", p20: "Honey, shortbread, tea, chocolate and a malt miniature" };
  const CAT = { home: ["Home & interiors", "home"], food: ["Food & drink", "food"], style: ["Style & accessories", "style"], well: ["Wellbeing & grooming", "well"] };
  const FOR = { her: ["For her", "for=her"], him: ["For him", "for=him"], home: ["New home", "for=home"], food: ["Foodies", "for=food"], dog: ["Dog lovers", "for=dog"] };
  const [catName, catKey] = CAT[p.cat];
  const alcohol = ["p5", "p20"].includes(p.id), edible = p.cat === "food";
  addRecent(p.id);

  /* =================== SEO =================== */
  const title = `${p.name} by ${m.name} | British Artisans`;
  const desc = `${p.desc} ${gbp(p.price)}, made in ${town} by ${m.name}. Buy direct from the maker.`;
  const url = abs(productUrl(p));
  document.title = title;
  $('meta[name="description"]').content = desc;
  $('link[rel="canonical"]').href = url;
  Object.entries({ "og:title": title, "og:description": desc, "og:url": url, "og:image": U(p.img, 1200), "product:price:amount": p.price, "product:price:currency": "GBP" }).forEach(([k, v]) => ($(`meta[property="${k}"]`).content = v));

  /* =================== GALLERY =================== */
  const crop = (w, x, y, z) => `https://images.unsplash.com/photo-${p.img}?w=${w}&h=${w}&q=78&auto=format&fit=crop&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${z}`;
  const shots = [
    { s: (w) => crop(w, 0.5, 0.5, 1), alt: `${p.name} by ${m.name}` },
    { s: (w) => crop(w, 0.5, 0.58, 1.7), alt: `Closer view of the ${p.name}` },
    { s: (w) => crop(w, 0.4, 0.62, 2.4), alt: `Detail of the ${p.name}` }
  ];
  const track = $("#gTrack");
  track.innerHTML = shots.map((x, i) => `<button class="pg__slide" type="button" data-zoom="${i}" aria-label="Open photo ${i + 1} larger"><img src="${x.s(1100)}" srcset="${x.s(600)} 600w, ${x.s(1100)} 1100w" sizes="(max-width:1024px) 100vw, 620px" width="1100" height="1100" alt="${x.alt}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></button>`).join("");
  $("#gThumbs").innerHTML = shots.map((x, i) => `<button type="button" data-go="${i}" aria-label="Show photo ${i + 1}"><img src="${x.s(180)}" alt="" width="180" height="180"></button>`).join("");
  $("#gDots").innerHTML = shots.map(() => "<i></i>").join("");
  if (p.badge) { $("#gBadge").textContent = p.badge[0]; $("#gBadge").hidden = false; }
  let cur = -1;
  const mark = () => { const n = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (n === cur) return; cur = n; $$("#gThumbs button").forEach((b, i) => { b.classList.toggle("is-on", i === n); b.setAttribute("aria-current", i === n); }); $$("#gDots i").forEach((b, i) => b.classList.toggle("is-on", i === n)); };
  track.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true }); mark();
  $("#gThumbs").addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) track.scrollTo({ left: +b.dataset.go * track.clientWidth, behavior: "smooth" }); });
  track.addEventListener("click", (e) => { const b = e.target.closest("[data-zoom]"); if (!b) return; const x = shots[+b.dataset.zoom]; $("#zoomImg").src = x.s(1600); $("#zoomImg").alt = x.alt; openModal($("#zoom")); });

  /* =================== BUY BOX =================== */
  $("#crumbs").innerHTML = `<li><a href="${ROOT}">Home</a></li><li><a href="${shopUrl()}">Shop</a></li><li><a href="${shopUrl("category=" + catKey)}">${catName}</a></li><li aria-current="page">${p.name}</li>`;
  $("#pMaker").innerHTML = `<a href="${shopUrl("brand=" + p.maker)}">${m.name}</a><span>${m.place}</span>`;
  $("#pTitle").textContent = p.name;
  $("#pPrice").textContent = gbp(p.price);
  $("#pSaves").innerHTML = `${heartSVG} ${p.saves} saves this month`;
  $("#pDesc").textContent = p.desc;
  $("#pTags").innerHTML = p.for.map((f) => `<a href="${shopUrl(FOR[f][1])}">${FOR[f][0]}</a>`).join("") + (p.price < 50 ? `<a href="${shopUrl("price=50")}">Under £50</a>` : "") + (p.wrap ? `<a href="${shopUrl("guide=wrap")}">Gift wrap</a>` : "");
  $$("[data-cta]").forEach((b) => { b.dataset.buy = p.id; b.innerHTML = `${b.dataset.cta === "short" ? "View at maker" : "View at " + m.name} ${extSVG}`; });
  $("#pWhy").textContent = p.why;
  const next = OCC.find((o) => o.days > 0);
  if (next) $("#pNext").innerHTML = `<b>${next.name} is in ${next.days} day${next.days > 1 ? "s" : ""}.</b> Check the delivery time on the maker’s site before you order.`;
  else $("#pNext").hidden = true;

  const saved = () => { const on = inList(p.id); $$("[data-save]").forEach((b) => { b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); $("span", b).textContent = on ? "Saved to your Gift List" : "Save to Gift List"; }); };
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-save]")) { const on = toggleList(p.id); toast(on ? '<b>Saved</b> to your Gift List <button type="button" data-open-list-toast>View list</button>' : "Removed from your Gift List"); }
  });
  // The heart can also change from the drawer or a card, so follow the shared count
  new MutationObserver(saved).observe($("[data-list-count]"), { childList: true, characterData: true, subtree: true }); saved();

  $("#hint").addEventListener("click", async () => {
    const text = `I have spotted something I would love: ${p.name} by ${m.name} (${gbp(p.price)}).`;
    try {
      if (navigator.share) await navigator.share({ title: p.name, text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); toast("<b>Hint copied.</b> Paste it into a message to someone special"); }
    } catch (e) {}
  });

  /* =================== DETAILS =================== */
  $("#pFacts").innerHTML = [["Made from", MADE[p.id]], ["Made in", m.place.includes(m.nation) ? m.place : `${m.place}, ${m.nation}`], ["Made by", `${m.name}, established ${m.est}`], ["Good for", p.for.map((f) => ({ her: "Her", him: "Him", home: "New homes", food: "Foodies", dog: "Dog lovers" })[f]).join(", ")], ["Gift wrap", p.wrap ? "Offered by the maker" : "Ask the maker"], ...(alcohol ? [["Age limit", "Contains alcohol. You must be 18 or over to buy."]] : [])].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  $("#pCare").textContent = edible ? "Ingredients, allergens and storage advice are listed on the maker’s own product page. Please check them before you buy, above all if this is a gift for someone with an allergy." : "Sizes, care advice and any options are listed on the maker’s own product page. If you are not sure about something, the maker is the best person to ask.";
  $("#pWrap").textContent = p.wrap ? `${m.name} offers gift wrap. You can choose it, and add a message if they offer one, when you check out on their site.` : `${m.name} does not list gift wrap for this one. It is worth asking them, or you can have it sent to you and wrap it yourself.`;

  /* =================== GIFT SET =================== */
  const set = [p, ...p.pairs.map((id) => byId[id])];
  $("#setItems").innerHTML = set.map((x, i) => `<li class="sitem is-on"><label><input type="checkbox" checked data-set="${x.id}" aria-label="Include ${x.name}"><span class="fopt__box"></span></label><a href="${productUrl(x)}" ${i ? "" : 'aria-current="page"'}><img src="${U(x.img, 420)}" alt="${x.name}" loading="lazy"></a><div><small>${i ? MAKERS[x.maker].name : "This gift"}</small><b>${x.name}</b><span>${gbp(x.price)}</span></div></li>`).join("");
  const picked = () => $$("[data-set]").filter((c) => c.checked).map((c) => byId[c.dataset.set]);
  const setTotal = () => { const s = picked(); $$(".sitem").forEach((li) => li.classList.toggle("is-on", $("input", li).checked)); $("#setTotal").textContent = gbp(s.reduce((t, x) => t + x.price, 0)); $("#setAdd").disabled = !s.length; $("#setAdd").textContent = s.length ? `Save ${["", "this gift", "both gifts"][s.length] || "all " + s.length + " gifts"}` : "Choose a gift"; const n = new Set(s.map((x) => x.maker)).size; $("#setNote").textContent = n > 1 ? `From ${n} makers. You check out with each one on their own site.` : "You check out on the maker’s own site."; };
  $("#setItems").addEventListener("change", setTotal); setTotal();
  $("#setAdd").addEventListener("click", () => { const s = picked(); s.forEach((x) => toggleList(x.id, true)); window.BA.openDrawer(); });

  /* =================== MAKER =================== */
  const others = P.filter((x) => x.maker === p.maker && x.id !== p.id);
  $("#mName").innerHTML = `Made by <em>${m.name}.</em>`;
  $("#mBlurb").textContent = m.blurb;
  $("#mFacts").innerHTML = `<li><b>${m.est}</b>established</li><li><b>${town}</b>${m.nation}</li><li><b>${others.length + 1}</b>gift${others.length ? "s" : ""} with us</li>`;
  $("#mLink").href = shopUrl("brand=" + p.maker); $("#mLink").textContent = others.length ? `See all ${others.length + 1} gifts from this maker` : `More about ${m.name}`;
  $("#mImg").src = U(m.img, 900); $("#mImg").alt = `Work by ${m.name}`;
  const D = window.BA_MAP, [mx, my] = proj(m.ll);
  $("#mMap").innerHTML = `<g>${mapDots(D.ie, "ie")}${mapDots(D.uk, "uk")}</g><g class="pin is-on" transform="translate(${mx.toFixed(0)},${my.toFixed(0)})"><circle class="p" r="16"/><circle class="c" r="14"/></g>`;
  $("#mMap").setAttribute("aria-label", `Map of Britain with a pin on ${town}`);
  $$(".d.uk", $("#mMap")).forEach((d) => { if (Math.hypot(d.cx.baseVal.value - mx, d.cy.baseVal.value - my) < 60) d.classList.add("lit"); });
  $("#mPlace").textContent = m.place;

  /* =================== QUESTIONS (also given to Google) =================== */
  const QA = [
    [`Where can I buy the ${p.name}?`, `You buy it direct from ${m.name} on their own website. Tap “View at ${m.name}” and we take you to the right page.`],
    [`How much does the ${p.name} cost?`, `The guide price is ${gbp(p.price)}. ${m.name} sets the price, so please check the final price and delivery cost on their site.`],
    [`Is the ${p.name} made in Britain?`, `${m.nation === "Northern Ireland" ? "It is made in the UK. " : "Yes. "}It is made by ${m.name}, based in ${m.place.includes(m.nation) ? m.place : m.place + ", " + m.nation}.`],
    ["Can it be gift wrapped?", $("#pWrap").textContent],
    ["Who handles delivery and returns?", `${m.name} does. They send the gift and look after any returns, so please read their delivery and returns pages before you order.`]
  ];
  $("#qa").innerHTML = QA.map(([q, a], i) => `<details ${i ? "" : "open"}><summary>${q}<i></i></summary><p>${a}</p></details>`).join("");

  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "Product", name: p.name, description: p.desc, image: shots.map((x) => x.s(1200)), sku: p.id, category: catName, material: MADE[p.id], brand: { "@type": "Brand", name: m.name }, url, offers: { "@type": "Offer", price: p.price.toFixed(2), priceCurrency: "GBP", url, seller: { "@type": "Organization", name: m.name } } },
    { "@type": "BreadcrumbList", itemListElement: [["Home", abs(ROOT)], ["Shop", abs(shopUrl())], [catName, abs(shopUrl("category=" + catKey))], [p.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@type": "FAQPage", mainEntity: QA.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
  ] });

  /* =================== MORE GIFTS =================== */
  const near = (x) => (x.cat === p.cat ? 3 : 0) + x.for.filter((f) => p.for.includes(f)).length * 2 - Math.abs(x.price - p.price) / 60 + x.saves / 1000;
  const like = P.filter((x) => x.id !== p.id && !p.pairs.includes(x.id)).sort((a, b) => near(b) - near(a)).slice(0, 4);
  $("#likeGrid").innerHTML = like.map((x) => card(x)).join("");
  $("#likeAll").href = shopUrl("category=" + catKey); $("#likeAll").textContent = `See all ${catName.toLowerCase()} →`;
  const seen = recent().filter((id) => id !== p.id);
  if (seen.length) { $("#recent").hidden = false; $("#recentRail").innerHTML = seen.map((id) => card(byId[id])).join(""); }

  /* =================== STICKY BAR (mobile: whenever the main button is off screen, desktop: once you scroll past it) =================== */
  const bar = $("#pbar");
  $("#bImg").src = U(p.img, 160); $("#bName").textContent = p.name; $("#bPrice").textContent = `${gbp(p.price)} · ${m.name}`;
  new IntersectionObserver(([en]) => { const on = !en.isIntersecting && (innerWidth <= 720 || en.boundingClientRect.top < 0); bar.classList.toggle("is-on", on); bar.inert = !on; document.body.classList.toggle("pbar-on", on); }, { rootMargin: "-90px 0px 0px" }).observe($("#mainCta"));
  bar.inert = true;

  syncHearts();
  page.classList.add("is-ready");

  runNotes([
    ["Photos first", "Large photo with close-up views. On mobile it is a swipe gallery with dots. Tap any photo to see it bigger."],
    ["Buy box", "Maker, name, price and one main button, all visible without scrolling on desktop. On mobile the button sits in a bar at the bottom until the main one comes into view.", ["The button names the maker, so nobody is surprised to land on another site.", "“Save to Gift List” catches people who are not ready to buy.", "“Drop a hint” lets someone share the gift with a partner or friend. It brings in new visitors for free.", "The date reminder uses the real next gifting date. There are no fake timers."]],
    ["Gift set", "Suggests two gifts that go well with this one. One tap saves the whole set to the Gift List. This is the upsell."],
    ["Maker story", "People pay more when they know who made it. The map pin shows exactly where."],
    ["How buying works", "Three short steps explain that you check out on the maker’s site. This removes the main worry before the click."],
    ["Questions", "Written the way people search on Google, and shared with Google as FAQ data."],
    ["More gifts", "Keeps people on the site if this gift is not right. Links go to similar gifts and the full category."]
  ]);
})();
