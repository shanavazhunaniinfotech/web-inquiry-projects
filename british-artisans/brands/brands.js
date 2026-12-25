/* British Artisans: all brands and every brand page. Shared code is in ../core.js
   The words are in each HTML page. This file adds the gifts, the map and the brand filter */
(() => {
  "use strict";
  const { $, $$, MAKERS, P, card, featureCard, syncHearts, productUrl, ROOT, reduced, toast, proj, mapDots, runNotes } = window.BA;
  const abs = (u) => new URL(u, location.href).href, url = abs("./");
  const key = $("[data-brand]")?.dataset.brand, m = MAKERS[key];
  const graph = [];

  if (m) {
    /* =================== ONE BRAND =================== */
    const gifts = P.filter((p) => p.maker === key).sort((a, b) => b.saves - a.saves);
    $("#bGifts").innerHTML = featureCard(gifts[0]) + gifts.slice(1).map((p) => card(p)).join("");

    // Live build: open the brand's own site from its Shopify metafield, in a new tab
    $$("[data-visit]").forEach((b) => b.addEventListener("click", () => toast(`<span class="spin"></span>Taking you to <b>${m.name}</b>…`)));

    const D = window.BA_MAP, map = $("#bMap"), [x, y] = proj(m.ll);
    map.innerHTML = `<g>${mapDots(D.ie, "ie")}${mapDots(D.uk, "uk")}</g><g class="pin is-on" transform="translate(${x.toFixed(0)},${y.toFixed(0)})"><circle class="p" r="16"/><circle class="c" r="14"/></g>`;
    $$(".d.uk", map).forEach((d) => { if (Math.hypot(d.cx.baseVal.value - x, d.cy.baseVal.value - y) < 60) d.classList.add("lit"); });

    graph.push(
      { "@type": "Brand", "@id": url + "#brand", name: m.name, slogan: $("#bIntro").textContent, description: $("#story .bstory__copy p:not(.eyebrow)").textContent, url, image: $(".bhead__banner img").src },
      { "@type": "ItemList", name: `Gifts by ${m.name}`, numberOfItems: gifts.length, itemListElement: gifts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(productUrl(p)) })) }
    );
  } else {
    /* =================== ALL BRANDS =================== */
    const tiles = $$("#bAll .brand"), btns = $$("[data-show]");
    const show = (nation) => {
      let n = 0;
      tiles.forEach((t) => { t.hidden = !!nation && t.dataset.nation !== nation; if (!t.hidden) n++; });
      btns.forEach((b) => { const on = b.dataset.show === nation; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      $("#bCount").textContent = `${n} brand${n > 1 ? "s" : ""}`;
      $("#bAll").classList.remove("is-new"); void $("#bAll").offsetWidth; $("#bAll").classList.add("is-new");
    };
    btns.forEach((b) => b.addEventListener("click", () => show(b.dataset.show)));
    // The four checks: a map with a pin for every maker, and cards that slide in when you scroll to them
    const D = window.BA_MAP;
    $("#hubMap").innerHTML = mapDots(D.ie, "ie") + mapDots(D.uk, "uk") + Object.values(MAKERS).map((x) => { const [a, b] = proj(x.ll); return `<g class="pin" transform="translate(${a.toFixed(0)},${b.toFixed(0)})"><circle class="p" r="13"/><circle class="c" r="9"/></g>`; }).join("");
    const why = $("#bWhy");
    if (!reduced && why.getBoundingClientRect().top > innerHeight) {
      why.classList.add("is-wait");
      new IntersectionObserver(([e], io) => { if (e.isIntersecting) { why.classList.replace("is-wait", "is-in"); io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" }).observe(why);
    }
    graph.push({ "@type": "CollectionPage", name: document.title.split(" | ")[0], description: $('meta[name="description"]').content, url, mainEntity: { "@type": "ItemList", numberOfItems: tiles.length, itemListElement: tiles.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: $(".brand__logo b", t).textContent, url: t.href })) } });
  }
  syncHearts();

  /* =================== SEO (built from what is on the page, so it always matches) =================== */
  $('link[rel="canonical"]').href = url; $('meta[property="og:url"]').content = url;
  graph.push(
    { "@type": "BreadcrumbList", itemListElement: $$("#crumbs li").map((li, i) => ({ "@type": "ListItem", position: i + 1, name: li.textContent, item: $("a", li)?.href || url })) },
    { "@type": "FAQPage", mainEntity: $$("#faq details").map((d) => ({ "@type": "Question", name: $("summary", d).textContent, acceptedAnswer: { "@type": "Answer", text: $("p", d).textContent } })) }
  );
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });

  runNotes(m ? [
    ["Banner", "A large photo of the craft. It tells people in one second what this brand makes."],
    ["Logo, name and website link", "The logo, the name and the main button sit together, so the link to the brand’s own site is always easy to find.", ["The second button goes to the gifts, for people who are ready to shop."]],
    ["Story", "People pay more when they know who made it. The text also gives Google something real to read about the brand."],
    ["Their gifts", "The most saved gift is shown big, with the reason we love it."],
    ["How it is made", "Three short steps show the skill and time behind the price."],
    ["Where they are", "The map pin proves it is made in Britain, and the place name helps with local searches."],
    ["Questions", "Written the way people search on Google, and shared with Google as FAQ data."],
    ["More makers", "Keeps people on the site and links the brand pages together."]
  ] : [
    ["Heading", "Uses the words people search for: British brands and independent makers."],
    ["All brands", "Each card shows the logo, what they make and where. The buttons filter by nation.", ["The green card invites new makers to join, as asked for in the brief."]],
    ["How we choose", "Four checks, each shown with a picture instead of only text: the real maker map, brand logos and photos. It builds trust, and links to the map and guides."],
    ["Questions", "Explains that people buy direct, and that no brand pays to be here."]
  ]);
})();
