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

  /* =================== SEO (built from what is on the page, so it always matches) =================== */
  const abs = (u) => new URL(u, location.href).href, url = abs("./"), home = abs(ROOT);
  $('link[rel="canonical"]').href = url; $('meta[property="og:url"]').content = url;
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "AboutPage", name: document.title.split(" | ")[0], description: $('meta[name="description"]').content, url, inLanguage: "en-GB", mainEntity: { "@id": home + "#organization" } },
    { "@type": "Organization", "@id": home + "#organization", name: "British Artisans", url: home, description: $("#aIntro").textContent, areaServed: "GB", knowsAbout: ["British-made gifts", "British craft", "Independent makers"] },
    { "@type": "BreadcrumbList", itemListElement: $$("#crumbs li").map((li, i) => ({ "@type": "ListItem", position: i + 1, name: li.textContent, item: $("a", li)?.href || url })) },
    { "@type": "FAQPage", mainEntity: $$("#faq details").map((d) => ({ "@type": "Question", name: $("summary", d).textContent, acceptedAnswer: { "@type": "Answer", text: $("p", d).textContent } })) }
  ] });

  runNotes([
    ["Heading", "One line says what the site does, using the words people search for. The card explains the rest and leads to the makers."],
    ["Our story", "People trust a site more when they know why it was started.", ["This is sample text. The client’s own story will be even stronger here."]],
    ["Three promises", "The main worries are paid places, extra cost and fake “British” products. Each card answers one, and the cards stack as you scroll."],
    ["Four nations", "Shows that the site covers the whole UK, and links to every brand page. Good for people and for Google."],
    ["What is different", "A simple table makes the reason to use this site clear in a few seconds."],
    ["Questions", "Explains in plain words how the site earns money. This honesty builds trust."],
    ["Next step", "Two clear choices: one for people who need a gift, and one for brands who want to join."]
  ]);
})();
