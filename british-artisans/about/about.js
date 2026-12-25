/* British Artisans: About page. Shared code is in ../core.js. All of the words are in the HTML page */
(() => {
  "use strict";
  const { $, $$, ROOT, reduced, syncHearts, runNotes } = window.BA;
  syncHearts();

  // Photos and cards slide in softly when you scroll to them
  if (!reduced) {
    const seen = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.replace("is-wait", "is-in"); seen.unobserve(e.target);
    }), { rootMargin: "0px 0px -10% 0px" });
    $$(".abstory__pics img, .abn, .abend__grid > div").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("is-wait"); seen.observe(el); }
    });
  }

  // Three promises: point at one, or tap it, to see its photo
  const promises = $$("#abProm > li");
  const show = (li) => promises.forEach((x) => { const on = x === li; x.classList.toggle("is-on", on); $("button", x).setAttribute("aria-pressed", on); });
  promises.forEach((li) => {
    $("button", li).addEventListener("click", () => show(li));
    $(".abp__txt", li).addEventListener("pointermove", (e) => e.pointerType === "mouse" && show(li));
    $(".abp__txt", li).addEventListener("focusin", () => show(li));
  });

  // One gift, its full story: choose a gift with a tap or the arrow keys
  const tabs = $$(".abg__tabs button");
  const pick = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).classList.toggle("is-on", on);
  });
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => pick(t));
    t.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) { const next = tabs[(i + step + tabs.length) % tabs.length]; pick(next); next.focus(); }
    });
  });

  /* =================== SEO (built from what is on the page, so it always matches) =================== */
  const abs = (u) => new URL(u, location.href).href, url = abs("./"), home = abs(ROOT);
  $('link[rel="canonical"]').href = url; $('meta[property="og:url"]').content = url;
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "AboutPage", name: document.title.split(" | ")[0], description: $('meta[name="description"]').content, url, inLanguage: "en-GB", mainEntity: { "@id": home + "#organization" } },
    { "@type": "Organization", "@id": home + "#organization", name: "British Artisans", url: home, description: $("#aIntro").textContent, areaServed: "GB", knowsAbout: ["British-made gifts", "British craft", "Independent makers"] },
    { "@type": "BreadcrumbList", itemListElement: $$("#crumbs li").map((li, i) => ({ "@type": "ListItem", position: i + 1, name: li.textContent, item: $("a", li)?.href || url })) }
  ] });

  runNotes([
    ["Hero banner", "A full-width photo of a maker at work shows what the site is about in one second. The dark side keeps the words easy to read, and two buttons give a clear next step."],
    ["Our story", "People trust a site more when they know why it was started.", ["This is sample text. The client’s own story will be even stronger here."]],
    ["Three promises", "The main worries are paid places, extra cost and fake “British” products. Each promise has a photo and a small card with real proof, such as the price with £0 added."],
    ["Four nations", "Shows that the site covers the whole UK, and links to every brand page. Good for people and for Google."],
    ["What is different", "This shows the difference with a real gift, and does not only talk about it. People see who made it, where, how and the price, then they can open the gift."],
    ["Next step", "Two clear choices: one for people who need a gift, and one for brands who want to join."]
  ]);
})();
