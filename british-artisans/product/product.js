/* British Artisans: product page. Shared code is in ../core.js */
(() => {
  "use strict";
  const { $, $$, U, params, gbp, MAKERS, P, byId, OCC, ROOT, extSVG, heartSVG, productUrl, shopUrl, brandUrl, recent, addRecent, card, toggleList, inList, syncHearts, scrollToEl, toast, openModal, proj, mapDots, runNotes } = window.BA;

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
  const MADE = { p1: "Speckled stoneware, glazed by hand", p2: "Full-grain bridle leather", p3: "Soy wax with fig, cedar and wood smoke", p4: "Raw wildflower honey", p5: "12-year single malt, hand-cut crystal tumblers", p6: "Hand-glazed stoneware, loose-leaf tea", p7: "Freshwater pearls, silk, recycled gold clasp", p8: "Brass pen, cloth-bound notebook", p9: "Fallen Cumbrian oak, natural oils", p10: "Seaweed, heather and wild rose oils", p11: "Six single-origin dark chocolate bars", p12: "Recycled 9ct gold", p13: "Stoneware with a satin glaze", p14: "Brass case, bridle-leather strap", p15: "All-butter shortbread, keepsake tin", p16: "Waxed canvas and bridle leather", p17: "Irish linen", p18: "Spun brass", p19: "Somerset willow, wool cushion", p20: "Honey, shortbread, tea, chocolate and a malt miniature", p21: "Soap with lavender and farm honey", p22: "Soap with heather and sea salt", p23: "Plant oils with cedar and wild herbs", p24: "Woven towel, wooden brush and soap" };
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
  $("#pMaker").innerHTML = `<a href="${brandUrl(p.maker)}">${m.name}</a><span>${m.place}</span>`;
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
  // The two best matches come first, then small gifts for the same kind of person
  const shared = (x) => x.for.filter((f) => p.for.includes(f)).length;
  const small = P.filter((x) => x !== p && !p.pairs.includes(x.id) && x.price <= 60).sort((a, b) => shared(b) - shared(a) || b.saves - a.saves);
  const options = [...p.pairs.map((id) => byId[id]), ...small].slice(0, 6);
  let extra = [options[0]];
  const board = $("#setBoard");
  const gtag = (x, label) => `<a class="gpic__tag" href="${productUrl(x)}"><b>${label || x.name}</b><span>${gbp(x.price)}</span></a>`;
  $("#setItems").innerHTML = options.map((x) => `<button class="gopt" type="button" data-opt="${x.id}"><img src="${U(x.img, 220)}" alt="" width="220" height="220" loading="lazy"><span><b>${x.name}</b><small>${gbp(x.price)}</small></span><i aria-hidden="true"></i></button>`).join("");
  board.innerHTML = `<figure class="gpic gpic--main"><img src="${U(p.img, 900)}" alt="${p.name}" loading="lazy"><figcaption class="gpic__tag"><b>This gift</b><span>${gbp(p.price)}</span></figcaption></figure><div class="gslot"></div><div class="gslot"></div>`;
  const drawSet = () => {
    $$(".gslot", board).forEach((slot, i) => {
      const x = extra[i], key = x ? x.id : "empty";
      if (slot.dataset.has === key) return; // leave a photo alone if it has not changed
      slot.dataset.has = key;
      slot.innerHTML = x
        ? `<figure class="gpic"><img src="${U(x.img, 600)}" alt="${x.name}">${gtag(x)}<button class="gpic__x" type="button" data-out="${x.id}" aria-label="Take out ${x.name}">×</button></figure>`
        : '<button class="gempty" type="button" data-more><i aria-hidden="true"></i><span></span></button>';
    });
    const free = 2 - extra.length;
    $$(".gempty span", board).forEach((x) => (x.textContent = free === 2 ? "Add a gift" : "Room for one more"));
    $$(".gopt").forEach((b) => { const on = extra.some((x) => x.id === b.dataset.opt); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    const all = [p, ...extra], makers = new Set(all.map((x) => x.maker)).size;
    $("#setCount").textContent = `${all.length} gift${all.length > 1 ? "s" : ""}`;
    $("#setTotal").textContent = gbp(all.reduce((t, x) => t + x.price, 0));
    $("#setAdd").textContent = ["Save this gift", "Save both to Gift List", "Save all 3 to Gift List"][all.length - 1];
    $("#setNote").textContent = makers > 1 ? `From ${makers} makers. You check out with each one on their own site.` : "You check out on the maker’s own site.";
  };
  $("#setItems").addEventListener("click", (e) => {
    const b = e.target.closest("[data-opt]"); if (!b) return;
    const x = byId[b.dataset.opt];
    if (extra.includes(x)) extra = extra.filter((y) => y !== x);
    else if (extra.length < 2) extra = [...extra, x];
    else { toast(`Swapped in <b>${x.name}</b>`); extra = [extra[0], x]; }
    drawSet();
  });
  board.addEventListener("click", (e) => {
    const out = e.target.closest("[data-out]"), more = e.target.closest("[data-more]");
    if (out) { extra = extra.filter((x) => x.id !== out.dataset.out); drawSet(); $(`[data-opt="${out.dataset.out}"]`).focus({ preventScroll: true }); }
    if (more) { if (innerWidth <= 1024) scrollToEl("#setItems"); $(".gopt:not(.is-on)").focus({ preventScroll: true }); }
  });
  $("#setAdd").addEventListener("click", () => { [p, ...extra].forEach((x) => toggleList(x.id, true)); window.BA.openDrawer(); });
  drawSet();

  /* =================== MAKER =================== */
  const others = P.filter((x) => x.maker === p.maker && x.id !== p.id);
  $("#mName").innerHTML = `Made by <em>${m.name}.</em>`;
  $("#mBlurb").textContent = m.blurb;
  $("#mFacts").innerHTML = `<li><b>${m.est}</b>established</li><li><b>${town}</b>${m.nation}</li><li><b>${others.length + 1}</b>gift${others.length ? "s" : ""} with us</li>`;
  $("#mLink").href = brandUrl(p.maker); $("#mLink").textContent = others.length ? `See all ${others.length + 1} gifts from this maker` : `More about ${m.name}`;
  $("#mImg").src = U(m.img, 900); $("#mImg").alt = `Work by ${m.name}`;
  const D = window.BA_MAP, [mx, my] = proj(m.ll);
  $("#mMap").innerHTML = `<g>${mapDots(D.ie, "ie")}${mapDots(D.uk, "uk")}</g><g class="pin is-on" transform="translate(${mx.toFixed(0)},${my.toFixed(0)})"><circle class="p" r="16"/><circle class="c" r="14"/></g>`;
  $("#mMap").setAttribute("aria-label", `Map of Britain with a pin on ${town}`);
  $$(".d.uk", $("#mMap")).forEach((d) => { if (Math.hypot(d.cx.baseVal.value - mx, d.cy.baseVal.value - my) < 60) d.classList.add("lit"); });
  $("#mPlace").textContent = m.place;

  /* =================== REVIEWS (samples, see reviews.js) =================== */
  const RV = window.BA_REVIEWS, first = P.indexOf(p) * 3;
  const reviews = [RV.own[p.id], ...[0, 1, 2, 3, 4].map((i) => RV.any[(first + i) % RV.any.length])].map(([stars, title, text, name, place], i) => ({ stars, title, text, name, place, when: RV.months[i] }));
  const avg = (reviews.reduce((t, r) => t + r.stars, 0) / reviews.length).toFixed(1);
  const starRow = (n) => `<span class="srow" style="--fill:${n * 20}%" role="img" aria-label="${n} out of 5 stars">★★★★★</span>`;
  $("#pMaker").insertAdjacentHTML("beforeend", `<a class="pmaker__rate" href="#reviews" aria-label="Rated ${avg} out of 5. Read ${reviews.length} reviews"><i aria-hidden="true">★</i> ${avg} (${reviews.length} reviews)</a>`);
  $("#rFor").textContent = `Customer reviews of the ${p.name}`;
  $("#rAvg").textContent = avg; $("#rStars").innerHTML = starRow(avg); $("#rCount").textContent = `From ${reviews.length} reviews`;
  $("#rBars").innerHTML = [5, 4, 3, 2, 1].map((n) => { const c = reviews.filter((r) => r.stars === n).length; return `<li><span>${n}<span class="sr"> stars</span></span><i><em style="width:${(c / reviews.length) * 100}%"></em></i><span>${c}<span class="sr"> reviews</span></span></li>`; }).join("");
  $("#rList").innerHTML = reviews.map((r) => `<article class="prcard"><header><span class="av" aria-hidden="true">${r.name.split(" ").map((x) => x[0]).join("")}</span><div><b>${r.name}</b><small>${r.place}, ${r.when}</small></div>${starRow(r.stars)}</header><h3>${r.title}</h3><p>${r.text}</p></article>`).join("");
  $("#rMore").textContent = `Show all ${reviews.length} reviews`;
  $("#rMore").addEventListener("click", (e) => { $("#rList").classList.add("is-all"); e.currentTarget.hidden = true; const c = $$(".prcard")[3]; c.tabIndex = -1; c.focus({ preventScroll: true }); });

  // Write a review
  const modal = $("#rModal"), form = $("#rForm"), done = $("#rDone"), WORDS = ["", "Not for me", "It was okay", "Good", "Really good", "Loved it"];
  $("#rmImg").src = U(p.img, 200); $("#rmName").textContent = p.name;
  $("#rPick").innerHTML = [1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="stars" value="${n}"><span aria-hidden="true">★</span><span class="sr">${n} star${n > 1 ? "s" : ""}</span></label>`).join("");
  const setErr = (el, box, bad) => { box.hidden = !bad; [].concat(el).forEach((x) => { x.classList.toggle("is-invalid", bad); x.setAttribute("aria-invalid", bad); }); };
  const checks = () => [[$$("[name=stars]", form), $("#rStarSet .rvform__err"), !form.stars.value], ...[["title", "#rErrTitle"], ["text", "#rErrText"], ["name", "#rErrName"]].map(([n, err]) => [form.elements[n], $(err), !form.elements[n].value.trim()])];
  let tried = false;
  $("#writeReview").addEventListener("click", () => {
    if (!done.hidden) { form.reset(); $("#rWord").textContent = ""; tried = false; done.hidden = true; form.hidden = false; }
    openModal(modal);
  });
  form.addEventListener("input", () => { $("#rWord").textContent = WORDS[+form.stars.value || 0]; if (tried) checks().forEach((c) => setErr(...c)); });
  form.addEventListener("submit", (e) => {
    e.preventDefault(); tried = true;
    const all = checks(); all.forEach((c) => setErr(...c));
    const bad = all.find((c) => c[2]);
    if (bad) { [].concat(bad[0])[0].focus(); return; }
    // Preview only: nothing is sent. The Shopify review app takes over from here
    $("#rThanks").textContent = `Thank you, ${form.elements.name.value.trim().split(" ")[0]}.`;
    form.hidden = true; done.hidden = false; modal.firstElementChild.scrollTop = 0; done.focus();
  });
  // Keep the Tab key inside the pop-up
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = $$("button,input,textarea", modal).filter((x) => x.offsetParent), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });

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
    ["Gift set", "Shoppers build their own set. The photos and the total change as they pick, so it feels like making a present. One good match is already in, and one tap saves the whole set to the Gift List. This is the upsell."],
    ["Maker story", "People pay more when they know who made it. The map pin shows exactly where."],
    ["Reviews", "The score, the spread of stars and real gifting stories, close to the point where people decide. The score also shows next to the maker name at the top. All reviews are samples until launch, so they are not shared with Google."],
    ["How buying works", "Three short steps explain that you check out on the maker’s site. This removes the main worry before the click."],
    ["Questions", "Written the way people search on Google, and shared with Google as FAQ data."],
    ["More gifts", "Keeps people on the site if this gift is not right. Links go to similar gifts and the full category."]
  ]);
})();
