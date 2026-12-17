/* 4ORTY — product page (?p=cap|polo|jacket|tee&c=colourIndex) */
(function () {
  "use strict";
  var F = window.FOURTY, $ = F.$, $$ = F.$$;
  F.init();

  var params = new URLSearchParams(location.search);
  var p = F.byId(params.get("p")) || F.byId("cap");
  var ci = Math.min(Math.max(+(params.get("c") || 0), 0), p.colors.length - 1);
  var size = p.sizes.length === 1 ? p.sizes[0] : "";

  document.title = p.name + " — 4ORTY";
  $("#pdpCrumb").textContent = p.name;
  $("#pdpKicker").textContent = p.kicker;
  $("#pdpName").textContent = p.name;
  $("#pdpPrice").textContent = "$" + p.price;
  $("#pdpStory").textContent = p.story;
  $("#pdpDetails").innerHTML = p.details.map(function (d) { return "<li>" + d + "</li>"; }).join("");
  $("#pdpFabric").textContent = p.fabric;
  $("#pdpFit").textContent = p.fit;

  function gallery() {
    var imgs = [p.colors[ci].img].concat(p.gallery);
    $("#pdpGallery").innerHTML = imgs.map(function (src, k) {
      return '<figure class="pdp__img' + (k === 0 ? " pdp__img--main" : "") + '"><img src="' + F.src(src) + '" alt="' + p.name + (k === 0 ? " in " + p.colors[ci].name : " detail") + '"' + (k ? ' loading="lazy"' : "") + "></figure>";
    }).join("");
    $("#pdpColor").textContent = p.colors[ci].name;
    $$("#pdpSwatches .sw").forEach(function (s, k) { s.classList.toggle("is-on", k === ci); });
    if (window.gsap) gsap.fromTo(".pdp__img--main img", { scale: 1.06, autoAlpha: .4 }, { scale: 1, autoAlpha: 1, duration: 1, ease: "expo.out" });
  }

  $("#pdpSwatches").innerHTML = p.colors.map(function (c, k) { return '<button type="button" class="sw" style="--c:' + c.hex + '" data-k="' + k + '" aria-label="' + c.name + '"></button>'; }).join("");
  $$("#pdpSwatches .sw").forEach(function (s) {
    s.addEventListener("click", function () {
      ci = +s.getAttribute("data-k");
      var u = new URL(location.href); u.searchParams.set("c", ci); history.replaceState(null, "", u);
      gallery();
    });
  });

  $("#pdpSizes").innerHTML = p.sizes.map(function (s) { return '<button type="button" class="sz' + (s === size ? " is-on" : "") + '">' + s + "</button>"; }).join("");
  if (size) $("#pdpSize").textContent = size;
  $$("#pdpSizes .sz").forEach(function (b) {
    b.addEventListener("click", function () {
      size = b.textContent;
      $$("#pdpSizes .sz").forEach(function (x) { x.classList.toggle("is-on", x === b); });
      $("#pdpSize").textContent = size;
      $("#pdpSizes").classList.remove("is-err");
    });
  });

  $("#pdpAdd").addEventListener("click", function () {
    if (!size) { $("#pdpSizes").classList.add("is-err"); $("#pdpSize").textContent = "Please choose a size"; F.toast("Please choose a size first"); return; }
    F.add({ name: p.name, price: p.price, img: p.colors[ci].img, variant: p.colors[ci].name + " · " + size });
    document.body.classList.add("cart-open"); $(".cart").setAttribute("aria-hidden", "false");
  });

  $$("[data-acc-open]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); var d = $('details[data-acc="' + a.getAttribute("data-acc-open") + '"]'); d.open = true; d.scrollIntoView({ behavior: "smooth", block: "center" }); });
  });

  // complete the look: the other three pieces
  $("#ctlGrid").innerHTML = F.PRODUCTS.filter(function (x) { return x.id !== p.id; }).map(function (x) {
    var url = "../product/?p=" + x.id + "&c=0";
    return '<a class="ctl__item" href="' + url + '"><span class="ctl__img"><img src="' + F.src(x.colors[0].img) + '" alt="' + x.name + '" loading="lazy"></span>' +
      '<span class="card__kicker">' + x.kicker + '</span><span class="card__row"><b class="card__name">' + x.name + '</b><span class="card__price">$' + x.price + "</span></span>" +
      '<span class="card__spec">' + x.spec + "</span></a>";
  }).join("");

  gallery();

  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".pdp__sticky > *", { y: 24, autoAlpha: 0, duration: .9, stagger: .05, ease: "expo.out" });
    gsap.from(".ctl__item", { y: 60, autoAlpha: 0, duration: 1.1, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: ".ctl__grid", start: "top 85%" } });
  }
})();
