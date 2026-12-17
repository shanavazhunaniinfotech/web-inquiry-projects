/* 4ORTY — Collection 001 listing page */
(function () {
  "use strict";
  var F = window.FOURTY, $ = F.$, $$ = F.$$;
  F.init();

  // one tile per colourway, in featured order
  var TILES = [];
  F.PRODUCTS.forEach(function (p, pi) {
    p.colors.forEach(function (c, ci) { TILES.push({ p: p, c: c, ci: ci, order: pi * 10 + ci }); });
  });
  var TITLES = {
    all: ["Collection 001", "Exercise in elegance."],
    men: ["Men", "Court to clubhouse."],
    women: ["Women", "Quietly confident."],
    accessories: ["Accessories", "The finishing touch."]
  };

  var grid = $("#plpGrid"), state = { filter: "all", sort: "featured" };
  var params = new URLSearchParams(location.search);
  if (TITLES[params.get("c")]) state.filter = params.get("c");

  function tileHTML(t) {
    var p = t.p, url = "../product/?p=" + p.id + "&c=" + t.ci;
    return '<article class="tile2" data-cats="' + p.cats.join(" ") + '">' +
      '<a class="tile2__media" href="' + url + '">' +
        '<span class="card__flag">' + p.flag + "</span>" +
        '<img src="' + F.src(t.c.img) + '" alt="' + p.name + " in " + t.c.name + '" loading="lazy">' +
        (p.gallery[0] ? '<img class="alt" src="' + F.src(p.gallery[0]) + '" alt="" loading="lazy">' : "") +
        '<span class="card__tag">' + t.c.name + " · concept colourway</span>" +
      "</a>" +
      '<div class="tile2__body">' +
        '<span class="card__kicker">' + p.kicker + "</span>" +
        '<div class="card__row"><h3 class="card__name"><a href="' + url + '">' + p.name + '</a></h3><span class="card__price">$' + p.price + "</span></div>" +
        '<p class="card__spec">' + p.spec + "</p>" +
        '<div class="tile2__foot"><div class="sw-row">' + p.colors.map(function (c, k) {
          return '<a class="sw' + (k === t.ci ? " is-on" : "") + '" style="--c:' + c.hex + '" href="../product/?p=' + p.id + "&c=" + k + '" aria-label="' + c.name + '"></a>';
        }).join("") + '</div><a class="arrow-link" href="' + url + '">View</a></div>' +
      "</div>" +
    "</article>";
  }

  var FEATURE = '<a class="plp-feature" href="../product/?p=cap&c=0">' +
    '<span class="plp-feature__img"><img src="../assets/tour-cap-detail.jpg" alt="Raised 40 embroidery on the Tour Cap" loading="lazy"></span>' +
    '<span class="plp-feature__txt"><span class="label label--chalk">The hero piece</span><b>The Tour Cap</b><em>Structured. Curved. Perforated.</em><span class="arrow-link">Shop the Tour Cap</span></span>' +
  "</a>";

  function render() {
    var list = TILES.filter(function (t) { return state.filter === "all" || t.p.cats.indexOf(state.filter) > -1; });
    if (state.sort === "low") list.sort(function (a, b) { return a.p.price - b.p.price || a.order - b.order; });
    else if (state.sort === "high") list.sort(function (a, b) { return b.p.price - a.p.price || a.order - b.order; });
    else list.sort(function (a, b) { return a.order - b.order; });
    var html = list.map(tileHTML);
    if (state.filter === "all" && state.sort === "featured" && html.length > 3) html.splice(3, 0, FEATURE);
    grid.innerHTML = html.join("");
    $("#plpCount").textContent = list.length + (list.length === 1 ? " piece" : " pieces");
    var t = TITLES[state.filter];
    $("#plpTitle").innerHTML = t[0] + "<em>" + t[1] + "</em>";
    $("#crumbCat").textContent = state.filter === "all" ? "Collection 001" : t[0];
    $$(".chip").forEach(function (c) { c.classList.toggle("is-on", c.getAttribute("data-filter") === state.filter); });
    if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo("#plpGrid > *", { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .9, stagger: .06, ease: "expo.out" });
    }
  }

  $$(".chip").forEach(function (c) {
    c.addEventListener("click", function () {
      state.filter = c.getAttribute("data-filter");
      var u = new URL(location.href);
      if (state.filter === "all") u.searchParams.delete("c"); else u.searchParams.set("c", state.filter);
      history.replaceState(null, "", u);
      render();
    });
  });
  $("#plpSort").addEventListener("change", function (e) { state.sort = e.target.value; render(); });
  render();

  if (window.gsap) gsap.from(".plp-hero > *", { y: 30, autoAlpha: 0, duration: 1.1, stagger: .1, ease: "expo.out" });
})();
