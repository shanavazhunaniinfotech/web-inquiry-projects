/* Tell a Friend – homepage interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- NL | EN translations ---------------- */
  var NL = {
    "skip": "Naar de inhoud",
    "nav.product": "Product", "nav.how": "Zo werkt het", "nav.pricing": "Prijzen", "nav.blog": "Blog", "nav.about": "Over ons", "nav.contact": "Contact",
    "cta.demo": "Plan een demo", "cta.start": "Aan de slag", "cta.watch": "Bekijk de demo", "cta.how": "Bekijk hoe het werkt", "cta.trial": "Start gratis proefperiode",
    "hero.eyebrow": "Community-gedreven marketing",
    "hero.title": "Maak mond&#8209;tot&#8209;mond <span class=\"hl\">meetbaar.</span>",
    "hero.sub": "Zet aanbevelingen van klanten om in bereik, winkelbezoek en omzet die je echt ziet.",
    "hero.c1": "Meer bezoekers in je fysieke winkels",
    "hero.c2": "Geen persoonsgegevens of aanmeldingen nodig",
    "hero.c3": "Werkt bovenop je huidige marketing",
    "mock.title": "Campagne · Smoking-actie", "mock.shares": "Gedeeld", "mock.visits": "Winkelbezoek", "mock.fb": "Live feedback", "mock.fbq": "“Mooie deal, meteen naar mijn broer gestuurd!”",
    "ph.data": "Voorbeelddata", "ph.stat": "Placeholder cijfer", "ph.short": "Placeholder", "ph.quote": "Placeholder quote", "ph.price": "Placeholder prijs", "ph.video": "Video placeholder",
    "ph.blog": "Voorbeeldartikelen. Hier komen straks de nieuwste berichten uit WordPress.",
    "logos.title": "Vertrouwd door retailers en partners",
    "prob.chip": "vertrouwt vrienden meer dan advertenties",
    "prob.eyebrow": "Waarom Tell a Friend bestaat",
    "prob.title": "Mensen vertrouwen mensen, geen advertenties.",
    "prob.p1": "Consumenten worden overspoeld. AI vult het internet met content, en vertrouwen telt nu zwaarder dan bereik. Retailers investeren in acties, advertenties en zichtbaarheid in de winkel, maar zien vaak niet wat het oplevert in hun fysieke winkels.",
    "prob.p2": "Tell a Friend is een nieuwe laag bovenop je bestaande marketing. Je klanten praten al over producten en acties. Wij maken die aanbevelingen makkelijk te delen en laten zien wat ze opleveren aan bereik, bezoek, leads en omzet.",
    "feat.eyebrow": "Product", "feat.title": "Geen zoveelste referral-tool",
    "feat.sub": "Een marketinglaag die meet en verbetert hoe deelbaar je acties echt zijn.",
    "f1.t": "Activatie", "f1.d": "Maak acties makkelijk en natuurlijk te delen, met een QR-code in de winkel of een link online.",
    "f2.t": "Meting", "f2.d": "Zie hoe gedeelde campagnes leiden tot bereik, winkelbezoek, leads en omzet.",
    "f3.t": "Realtime feedback", "f3.d": "Ontdek waarom klanten een actie wel of niet willen delen, en verbeter die direct.",
    "f4.t": "Privacy voorop", "f4.d": "Werkt zonder persoonsgegevens, e-mailaanmeldingen of accounts. AVG-vriendelijk vanaf de basis.",
    "f5.t": "Gemaakt voor fysieke retail", "f5.d": "Verbind online acties eindelijk met wat er in je winkels gebeurt.",
    "f6.t": "Past in je huidige aanpak", "f6.d": "Het vervangt geen advertenties, retail media of e-mail. Het maakt ze sterker.",
    "how.eyebrow": "Zo werkt het", "how.title": "Van actie naar meetbare impact in 3 stappen",
    "s1.t": "Start een vriendenactie", "s1.d": "Kies een bestaande actie. Toon die in de winkel met een QR-code of deel de link online.",
    "s2.t": "Klanten vertellen het door", "s2.d": "Klanten delen de actie via WhatsApp of andere apps. Elke vriend krijgt een unieke code.",
    "s3.t": "Meten en verbeteren", "s3.d": "Zie bereik, bezoek en omzet in je dashboard, plus live feedback op elke actie.",
    "stats.title": "Resultaten in cijfers",
    "st1": "lagere campagnekosten", "st2": "meer campagne-omzet", "st3": "winkellocaties", "st4": "landen",
    "stats.note": "Eerste twee cijfers: resultaten van modeketen GENTS.",
    "t.eyebrow": "Klantverhalen", "t.title": "Wat retailers zeggen",
    "q1": "“We zien welke acties met vrienden worden gedeeld en welke niet. Onze marketingkosten daalden met 30%, terwijl campagnes 23% meer omzet opleverden.”",
    "q1.r": "Oprichter, GENTS",
    "q2": "“Voor het eerst kunnen we een actie op Instagram koppelen aan echt bezoek in onze winkels.”",
    "q2.r": "Marketingmanager, Retailmerk",
    "q3": "“In één middag opgezet. Alleen al de live feedback veranderde hoe wij onze acties maken.”",
    "q3.r": "Eigenaar, keten van tuincentra",
    "p.eyebrow": "Prijzen", "p.title": "Eenvoudige pakketten die meegroeien met je winkels",
    "p.sub": "Begin met één actie en schaal op naar elke vestiging. Geen opstartkosten, altijd opzegbaar.",
    "p.l1": "Onbeperkt delen per campagne", "p.l2": "Analytics en live feedback inbegrepen", "p.l3": "Hulp van een lokale partner",
    "p.from": "Pakketten vanaf", "p.mo": "/maand", "p.cta": "Bekijk prijzen", "p.talk": "Praat met sales",
    "b.eyebrow": "Blog en nieuws", "b.title": "Laatste inzichten", "b.all": "Alle artikelen", "b.more": "Lees meer",
    "b1": "Waarom vertrouwen in 2027 belangrijker is dan bereik",
    "b2": "Zo meet je de impact van online acties in je winkel",
    "b3": "Fogg, Cialdini en Kahneman: de wetenschap van delen",
    "cta.title": "Klaar om mond-tot-mondreclame meetbaar te maken?",
    "cta.sub": "Zie Tell a Friend in actie in een demo van 20 minuten, of start vandaag je gratis proefperiode.",
    "nl.title": "Blijf op de hoogte", "nl.sub": "Eén korte e-mail per maand met inzichten over retailmarketing. Geen spam.",
    "nl.label": "E-mailadres", "nl.ph": "jij@bedrijf.nl", "nl.btn": "Inschrijven",
    "nl.consent": "Ik ga ermee akkoord dat Tell a Friend mijn e-mailadres bewaart om de nieuwsbrief te sturen. Ik kan me altijd afmelden. Zie ons privacybeleid.",
    "nl.ok": "Bedankt! Check je inbox om je inschrijving te bevestigen.",
    "nl.errEmail": "Vul een geldig e-mailadres in.",
    "nl.errConsent": "Geef toestemming om de nieuwsbrief te ontvangen.",
    "f.desc": "Tell a Friend maakt mond-tot-mondreclame meetbaar en schaalbaar voor webshops en fysieke winkels.",
    "f.links": "Snelle links", "f.partner": "Vind een partner", "f.contact": "Contact", "f.country": "Nederland",
    "f.rights": "Alle rechten voorbehouden.", "f.privacy": "Privacybeleid", "f.terms": "Voorwaarden", "f.cookies": "Cookiebeleid",
    "vd.text": "Hier komt de uitlegvideo (privacyvriendelijk, laadt pas na een klik)."
  };
  var EN = { "nl.ok": "Thanks! Check your inbox to confirm your subscription.", "nl.errEmail": "Please enter a valid email address.", "nl.errConsent": "Please give consent to receive the newsletter." };

  // Store the original English from the HTML so we can switch back without a second dictionary.
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (el) { EN[el.getAttribute("data-i18n")] = el.innerHTML; });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { EN[el.getAttribute("data-i18n-ph")] = el.getAttribute("placeholder"); });

  var current = "en";
  function t(key) { return (current === "nl" ? NL : EN)[key] || EN[key] || ""; }

  function setLang(lang) {
    current = lang === "nl" ? "nl" : "en";
    var dict = current === "nl" ? NL : EN;
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k] != null) el.setAttribute("placeholder", dict[k]);
    });
    doc.setAttribute("lang", current);
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === current));
    });
    try { localStorage.setItem("taf-lang", current); } catch (e) {}
  }
  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  var saved = null;
  try { saved = localStorage.getItem("taf-lang"); } catch (e) {}
  if (saved === "nl") setLang("nl");

  /* ---------------- Sticky header ---------------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-solid", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");
  function closeMenu() {
    nav.classList.remove("open"); header.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu");
  }
  toggle.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open); header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); toggle.focus(); } });
  window.addEventListener("resize", function () { if (window.innerWidth > 1024) closeMenu(); });

  /* ---------------- Scroll reveal ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  // Stagger siblings inside grids
  document.querySelectorAll(".card-grid, .steps, .stat-grid").forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty("--d", (i % 3) * 0.09 + "s"); });
  });
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { ro.observe(el); });
  }

  /* ---------------- Count-up numbers ---------------- */
  var counters = document.querySelectorAll(".count");
  function runCount(el) {
    var to = parseFloat(el.getAttribute("data-to")) || 0;
    if (reduceMotion) { el.textContent = to; return; }
    var dur = 1600, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCount(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute("data-to"); });
  }

  /* ---------------- Newsletter (front-end validation only) ---------------- */
  var form = document.querySelector(".nl-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.querySelector(".nl-msg");
      var email = form.querySelector("input[type=email]");
      var consent = form.querySelector("input[name=consent]");
      msg.className = "nl-msg";
      if (!email.value || !email.checkValidity()) { msg.textContent = t("nl.errEmail"); msg.classList.add("err"); email.focus(); return; }
      if (!consent.checked) { msg.textContent = t("nl.errConsent"); msg.classList.add("err"); consent.focus(); return; }
      // TODO: connect to the mailing tool (e.g. Mailchimp / Brevo / WordPress plugin).
      msg.textContent = t("nl.ok"); msg.classList.add("ok");
      form.reset();
    });
  }

  /* ---------------- Demo video dialog ---------------- */
  var dlg = document.getElementById("video-dialog");
  document.querySelectorAll("[data-open-video]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (dlg && typeof dlg.showModal === "function") dlg.showModal();
    });
  });
  if (dlg) {
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-close-video]")) dlg.close(); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
