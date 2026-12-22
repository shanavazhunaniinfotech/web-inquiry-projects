/* Store review: section highlight + home page previews */
(() => {
  const IMG = {"hero": ["v1-hero", "v2-hero"], "shop": ["v1-shop", "v2-shop"], "crowns": ["v1-crowns", "v2-crowns"], "ritual": ["v1-ritual", "v2-ritual"], "kits": ["v1-kits", "v2-kits"], "wholesale": ["v1-wholesale", "v2-wholesale"], "cart": ["v1-cart", "v2-cart"]};
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const links = $$("#nav a"), secs = links.map((a) => $(a.getAttribute("href")));
  let on = -1;
  const mark = () => {
    let i = -1; secs.forEach((s, k) => { if (s.getBoundingClientRect().top < innerHeight * .35) i = k; });
    if (i === on) return; on = i;
    links.forEach((a, k) => { a.classList.toggle("is-on", k === i); k === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
    const n = $("#nav"); if (i >= 0) n.scrollTo({ left: links[i].offsetLeft - n.offsetLeft - 20 });
  };
  addEventListener("scroll", mark, { passive: true }); mark();

  $("#map").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#map li").forEach((li) => { const a = li.contains(b); li.classList.toggle("is-on", a); li.firstElementChild.setAttribute("aria-pressed", a); });
    const name = b.querySelector("b").textContent, hash = b.dataset.a ? "#" + b.dataset.a : "";
    [["1", "../"], ["2", "../v2/"]].forEach(([n, path], k) => {
      $("#i" + n).src = "img/" + IMG[b.dataset.k][k] + ".jpg"; $("#i" + n).alt = "Version " + n + ": " + name;
      $("#l" + n).href = $("#t" + n).href = path + hash;
    });
  });
  // load the other previews early so switching is instant
  addEventListener("load", () => Object.values(IMG).flat().forEach((f) => { new Image().src = "img/" + f + ".jpg"; }));
})();
