/* British Artisans: gift guides (the main page and every guide). Shared code is in ../core.js
   The words are in each HTML page. This file adds the gifts, using the ids in data-gifts and data-picks */
(() => {
  "use strict";
  const { $, $$, U, gbp, MAKERS, P, byId, OCC, inDays, ROOT, productUrl, brandUrl, featureCard, card, syncHearts, runNotes } = window.BA;
  const ids = [...new Set($$("[data-gifts]").flatMap((x) => x.dataset.gifts.split(",")))];
  const gifts = ids.map((id) => byId[id]);

  /* =================== ONE GUIDE =================== */
  if (gifts.length) {
    $$("[data-gift]").forEach((a) => (a.href = productUrl(byId[a.dataset.gift])));

    $$(".gtip").forEach((a) => { const p = byId[a.dataset.gift]; a.innerHTML = `<img src="${U(p.img, 140)}" alt="" width="60" height="60" loading="lazy"><span>${p.name}</span><small>${gbp(p.price)}</small>`; });

    const prices = gifts.map((p) => p.price), makers = new Set(gifts.map((p) => p.maker)).size;
    $("#gFacts").innerHTML = `<li><b>${gifts.length}</b>gift ideas</li><li><b>${gbp(Math.min(...prices))}</b>and up</li><li><b>${makers}</b>British makers</li>`;

    $("[data-picks]").innerHTML = $("[data-picks]").dataset.picks.split("|").map((x) => {
      const [label, id] = x.split(":"), p = byId[id];
      return `<article class="gpick"><a class="gpick__img" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img src="${U(p.img, 500)}" alt="" loading="lazy"></a><div><p>${label}</p><h3><a href="${productUrl(p)}">${p.name}</a></h3><span>${gbp(p.price)} · ${MAKERS[p.maker].name}</span></div></article>`;
    }).join("");

    // The first gift in each group is shown big, with the reason we chose it
    const finder = `<div class="ptile ptile--finder"><h3>Find the right gift <em>in 3 taps.</em></h3><p>Tell us who it is for and your budget.</p><button class="btn btn--cream" type="button" data-open-concierge>Find a gift</button></div>`;
    $$("[data-gifts]").forEach((box) => {
      const [first, ...rest] = box.dataset.gifts.split(",").map((id) => byId[id]);
      box.innerHTML = featureCard(first) + rest.map((p) => card(p)).join("") + (rest.length < 2 ? finder : "");
    });

    $("#gTable").innerHTML = `<table class="gtable"><thead><tr><th scope="col">Gift</th><th scope="col">Made by</th><th scope="col">Made in</th><th scope="col">Price</th></tr></thead><tbody>${[...gifts].sort((a, b) => a.price - b.price).map((p) => {
      const m = MAKERS[p.maker];
      return `<tr><th scope="row"><a href="${productUrl(p)}"><img src="${U(p.img, 120)}" alt="" width="52" height="52" loading="lazy"><span>${p.name}</span></a></th><td><a href="${brandUrl(p.maker)}">${m.name}</a></td><td>${m.place}</td><td>${gbp(p.price)}</td></tr>`;
    }).join("")}</tbody></table>`;
  }

  /* =================== ALL GUIDES =================== */
  const GUIDE = { "guide=christmas": "christmas-gifts", "category=food": "gifts-for-foodies", "for=her": "gifts-for-her", "for=him": "gifts-for-him" };
  if ($("#gDates")) {
    // The guide you point at (or reach with the keyboard) opens up
    const panels = $$("#gAll .gx__a"), open = (a) => panels.forEach((x) => x.classList.toggle("is-on", x === a));
    panels.forEach((a) => {
      a.addEventListener("pointermove", (e) => e.pointerType === "mouse" && innerWidth > 720 && open(a));
      a.addEventListener("focus", () => a.matches(":focus-visible") && open(a));
    });

    // Which guide: one tab for each way to finish the sentence
    const tabs = $$("#gTabs [role=tab]");
    const pick = (t) => tabs.forEach((x) => {
      const on = x === t, panel = document.getElementById(x.getAttribute("aria-controls"));
      x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
      panel.hidden = !on; panel.classList.toggle("is-new", on);
    });
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => pick(t));
      t.addEventListener("keydown", (e) => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault(); const n = tabs[(i + step + tabs.length) % tabs.length]; pick(n); n.focus();
      });
    });

    $("#gDates").innerHTML = OCC.filter((o) => o.days > 0).map((o) => `<li><a href="${GUIDE[o.q]}/"><time datetime="${o.date.toLocaleDateString("en-CA")}"><b>${o.date.getDate()}</b>${o.date.toLocaleDateString("en-GB", { month: "long" })}</time><span><b>${o.name}</b><small>${inDays(o.days)}</small></span></a></li>`).join("");
    $("#topGrid").innerHTML = [...P].sort((a, b) => b.saves - a.saves).slice(0, 4).map((p) => card(p)).join("");
  }
  syncHearts();

  /* =================== SEO (built from what is on the page, so it always matches) =================== */
  const abs = (u) => new URL(u, location.href).href, url = abs("./");
  $('link[rel="canonical"]').href = url; $('meta[property="og:url"]').content = url;
  const name = document.title.split(" | ")[0], description = $('meta[name="description"]').content;
  const list = gifts.length ? gifts.map((p) => [p.name, abs(productUrl(p))]) : $$("#gAll .gx__a").map((a) => [$("h2", a).textContent, a.href]);
  const trail = $$("#crumbs li").map((li) => [li.textContent, $("a", li) ? $("a", li).href : url]);
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", name, description, url, inLanguage: "en-GB", image: $('meta[property="og:image"]').content, isPartOf: { "@type": "WebSite", name: "British Artisans", url: abs(ROOT) }, mainEntity: { "@type": "ItemList", numberOfItems: list.length, itemListElement: list.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, url: u })) } },
    { "@type": "BreadcrumbList", itemListElement: trail.map(([n, item], i) => ({ "@type": "ListItem", position: i + 1, name: n, item })) },
    { "@type": "FAQPage", mainEntity: $$("#faq details").map((d) => ({ "@type": "Question", name: $("summary", d).textContent, acceptedAnswer: { "@type": "Answer", text: $("p", d).textContent } })) }
  ] });

  runNotes(gifts.length ? [
    ["Clear heading", "The main search words are in the heading, the page title and the address. The short facts tell people what they will get before they scroll.", ["The links under the photo jump to each part of the guide."]],
    ["Top picks", "Three quick answers for people in a hurry. Each one has a clear reason, such as “Best under £50”."],
    ["Gifts in groups", "Gifts are grouped by how people really shop. Each group has its own heading and text for Google, with links to the products.", ["The first gift is shown big, with the reason we love it.", "Every gift can be saved or opened at the maker."]],
    ["Compare prices", "A simple table, lowest price first. It helps people decide and is easy for Google to read."],
    ["Buying advice", "Real help that a normal product list does not give. Each tip has a gift that fits, so people can act on it right away."],
    ["Questions", "Written the way people search on Google, and shared with Google as FAQ data."],
    ["More guides", "Keeps people on the site, and links all of the guides together."]
  ] : [
    ["Heading", "Says what the page is in a few words, using the words people search for."],
    ["All guides", "Six guides side by side. The one you point at opens up, so all six fit on one screen. Each guide has its own page and address, so each one can rank on its own."],
    ["Dates coming up", "Uses the real next gifting dates, and links each one to the right guide."],
    ["Most saved gifts", "Shows popular gifts to people who do not want to read a guide."],
    ["Which guide", "People finish the sentence “I know…” and see the guides that fit. All the text and links are in the page for Google."],
    ["Gift finder", "Catches people who still cannot decide."],
    ["Questions", "Answers the main worries, and is shared with Google as FAQ data."]
  ]);
})();
