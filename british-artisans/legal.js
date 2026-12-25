/* British Artisans: Privacy and Terms pages. Shared code is in core.js */
(() => {
  "use strict";
  const { $, $$, ROOT, syncHearts, runNotes } = window.BA;
  syncHearts();

  /* =================== CONTENTS MENU =================== */
  const toc = $("#ltoc"), small = matchMedia("(max-width:1024px)");
  const fit = () => (toc.open = !small.matches);
  fit(); small.addEventListener("change", fit);

  const links = $$("a", toc), parts = $$(".ltext article");
  links.forEach((a) => a.addEventListener("click", () => small.matches && (toc.open = false)));
  const spy = () => {
    let now = 0;
    parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.3) now = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = parts.length - 1;
    links.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  addEventListener("scroll", spy, { passive: true }); spy();

  $("#lPrint").addEventListener("click", () => print());

  /* =================== SEO =================== */
  const abs = (u) => new URL(u, location.href).href, url = abs("./"), home = abs(ROOT);
  $('link[rel="canonical"]').href = url; $('meta[property="og:url"]').content = url;
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", name: document.title.split(" | ")[0], description: $('meta[name="description"]').content, url, inLanguage: "en-GB", dateModified: $("time").dateTime, publisher: { "@type": "Organization", "@id": home + "#organization", name: "British Artisans", url: home } },
    { "@type": "BreadcrumbList", itemListElement: $$("#crumbs li").map((li, i) => ({ "@type": "ListItem", position: i + 1, name: li.textContent, item: $("a", li)?.href || url })) }
  ] });

  runNotes([
    ["The short version", "Most people do not read legal pages. Four short points tell them what matters and build trust."],
    ["Easy to read", "The menu shows where you are, and the text is in plain English.", ["The yellow parts are details that you need to give us.", "This is a first draft. Please ask a legal adviser to check it before launch."]],
    ["Contact", "People with a question can reach you in one tap."]
  ]);
})();
