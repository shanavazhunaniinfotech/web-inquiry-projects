/* Sidepath — homepage interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("sp_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("sp_" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------------- DATA ---------------- */
  // time: hours/week it suits · budget: minimum budget level · goals it suits
  var OPPS = [
    { id: "writing", name: "Freelance writing", cat: "Freelancing", icon: "✍️", desc: "Write blog posts, website copy or newsletters for small businesses.", skills: ["writing"], time: ["low", "mid", "high"], budget: "none", goals: ["side", "steady"], cost: "Low", effort: 2, start: "Days", tags: ["low", "skill"], why: "Uses your writing directly and needs only a laptop." },
    { id: "design", name: "Freelance design", cat: "Freelancing", icon: "🎨", desc: "Social graphics, logos and simple brand kits for local businesses and creators.", skills: ["design"], time: ["low", "mid", "high"], budget: "none", goals: ["side", "steady"], cost: "Low", effort: 2, start: "Days", tags: ["low", "skill"], why: "Small, repeatable projects are a good way to build a portfolio." },
    { id: "va", name: "Virtual assistance", cat: "Freelancing", icon: "🗂️", desc: "Inbox, calendar, research and admin support for busy founders.", skills: ["organising"], time: ["mid", "high"], budget: "none", goals: ["side", "steady"], cost: "Low", effort: 2, start: "Weeks", tags: ["low", "skill"], why: "Organised people are in demand, and clients often stay long term." },
    { id: "tutoring", name: "Online tutoring", cat: "Freelancing", icon: "📚", desc: "Teach a school subject, language, instrument or software over video calls.", skills: ["teaching"], time: ["low", "mid", "high"], budget: "none", goals: ["side", "steady"], cost: "Low", effort: 2, start: "Days", tags: ["low", "skill"], why: "Flexible hours that you can fit around other commitments." },
    { id: "webdev", name: "Websites for small businesses", cat: "Freelancing", icon: "💻", desc: "Build or refresh simple websites using no-code tools or code.", skills: ["tech", "design"], time: ["mid", "high"], budget: "none", goals: ["side", "steady", "build"], cost: "Low", effort: 3, start: "Weeks", tags: ["skill"], why: "Many small businesses need a better site and ongoing help." },
    { id: "printables", name: "Printable templates", cat: "Digital products", icon: "🗒️", desc: "Planners, checklists and worksheets sold on marketplaces or your own page.", skills: ["design", "organising", "writing"], time: ["low", "mid"], budget: "none", goals: ["side", "build"], cost: "Low", effort: 2, start: "Weeks", tags: ["low", "build"], why: "Make once and list many times, a good low-time starting point." },
    { id: "course", name: "Mini online course", cat: "Digital products", icon: "🎓", desc: "Package what you know into a short, focused course or workshop.", skills: ["teaching", "camera", "writing"], time: ["mid", "high"], budget: "some", goals: ["build"], cost: "Low–mid", effort: 3, start: "Months", tags: ["build", "skill"], why: "Turns knowledge into an asset, best once you know your audience." },
    { id: "newsletter", name: "Niche newsletter", cat: "Content creation", icon: "✉️", desc: "A regular email on a topic you love, earning later through sponsors or products.", skills: ["writing"], time: ["low", "mid"], budget: "none", goals: ["build"], cost: "Low", effort: 2, start: "Days", tags: ["low", "build"], why: "Builds an audience you own. Patience required." },
    { id: "ugc", name: "UGC video creator", cat: "Content creation", icon: "🎥", desc: "Short product videos that brands use in their ads and social posts.", skills: ["camera"], time: ["low", "mid"], budget: "none", goals: ["side"], cost: "Low", effort: 2, start: "Weeks", tags: ["low", "skill"], why: "You don't need a big following, just a phone and good lighting." },
    { id: "pod", name: "Print-on-demand shop", cat: "E-commerce", icon: "👕", desc: "Your designs on shirts, mugs and posters, printed and shipped only when ordered.", skills: ["design", "selling"], time: ["low", "mid"], budget: "some", goals: ["side", "build"], cost: "Low–mid", effort: 2, start: "Weeks", tags: ["build"], why: "No stock to hold. Your designs and niche do the work." },
    { id: "handmade", name: "Handmade online shop", cat: "E-commerce", icon: "🧶", desc: "Sell crafts, art or home goods you make on marketplaces or your own store.", skills: ["crafts", "selling"], time: ["mid", "high"], budget: "some", goals: ["side", "build"], cost: "Mid", effort: 3, start: "Weeks", tags: ["build", "skill"], why: "Turns a hobby into products. Remember to price in your time." },
    { id: "support", name: "Remote customer support", cat: "Remote jobs", icon: "🎧", desc: "Help customers by chat or email for companies that hire remotely.", skills: ["organising", "selling", "writing"], time: ["mid", "high"], budget: "none", goals: ["steady"], cost: "None", effort: 2, start: "Weeks", tags: ["low", "skill"], why: "A predictable schedule and regular pay from an employer." },
    { id: "affsite", name: "Affiliate review content", cat: "Affiliate marketing", icon: "🔗", desc: "Honest reviews and comparisons of products you know, with disclosed affiliate links.", skills: ["writing", "tech", "camera"], time: ["low", "mid", "high"], budget: "none", goals: ["build"], cost: "Low", effort: 3, start: "Months", tags: ["low", "build"], why: "Works best in a niche you know well. Results build slowly." },
    { id: "resell", name: "Resale & thrift flipping", cat: "E-commerce", icon: "🏷️", desc: "Source second-hand items and resell them online with great photos and listings.", skills: ["selling", "organising"], time: ["low", "mid", "high"], budget: "some", goals: ["side"], cost: "Low–mid", effort: 2, start: "Days", tags: ["skill"], why: "A hands-on way to learn selling, pricing and listings." }
  ];
  var OPP = {}; OPPS.forEach(function (o) { OPP[o.id] = o; });

  var GUIDES = {
    freelancing: { title: "Start freelancing", icon: "✎", intro: "Turn a skill you already have into paid client work, one small project at a time.", steps: [
      ["Pick one service", "Choose a single, clear offer, like “blog posts for cafés”, instead of “anything writing”."],
      ["Make 3 sample pieces", "No clients yet? Create examples for imaginary or friendly businesses."],
      ["Build a simple portfolio page", "One page with your samples, what you offer and how to contact you."],
      ["Work out your rate", "Use the rate calculator below so your price covers costs, tax and unpaid admin time."],
      ["Reach out to 10 potential clients", "Send short, personal messages. Mention something specific about their business."],
      ["Deliver, then ask for feedback", "Do great work, ask what could be better, and request permission to share it."]
    ]},
    digital: { title: "Sell a digital product", icon: "▤", intro: "Create something useful once and make it available to many people.", steps: [
      ["Find a small, specific problem", "Look at questions people ask in your niche. Pick one you can solve well."],
      ["Validate before you build", "Ask a few people if they would find it useful, and what they'd expect inside."],
      ["Create a simple first version", "A focused checklist or template beats a giant unfinished course."],
      ["Choose where to sell", "Compare marketplaces and storefront tools, and read their fee pages."],
      ["Write a clear product page", "Explain who it's for, what's included and show preview images."],
      ["Share it and improve", "Tell your audience, collect feedback and update the product over time."]
    ]},
    affiliate: { title: "Start affiliate content", icon: "∞", intro: "Recommend products you genuinely use, honestly and transparently.", steps: [
      ["Choose a niche you know", "Pick a topic you use products in daily, so your advice is real."],
      ["Pick a content format", "A blog, YouTube channel, newsletter or social account. Start with one."],
      ["Join relevant programs", "Apply to programs for products you've actually used and trust."],
      ["Create genuinely helpful content", "Comparisons, how-tos and honest pros and cons. Always disclose affiliate links."],
      ["Track what helps people", "See which content gets read and improve it. Expect slow, steady growth."]
    ]},
    remote: { title: "Land a remote job", icon: "◎", intro: "Find legitimate remote roles and present yourself well.", steps: [
      ["List your transferable skills", "Communication, organisation, tools you know, and languages you speak."],
      ["Tailor your CV for remote work", "Highlight self-management, written communication and async tools."],
      ["Use reputable job boards", "Stick to known boards and company career pages. Never pay to apply."],
      ["Prepare for video interviews", "Test your setup, lighting and sound, and have examples ready."],
      ["Follow up professionally", "Send a short thank-you note and keep applying while you wait."]
    ]}
  };

  var RESOURCES = {
    scam: { title: "Scam-spotting checklist", sub: "5 red flags to check first", icon: "🛡️", tags: ["all"] },
    portfolio: { title: "Portfolio in a weekend", sub: "Guide · 6 min read", icon: "🖼️", tags: ["freelancing", "Freelancing"] },
    pitch: { title: "Client pitch template", sub: "Copy, adapt, send", icon: "💬", tags: ["freelancing", "Freelancing"] },
    pricing: { title: "Pricing worksheet", sub: "Pairs with the rate calculator", icon: "🧮", tags: ["freelancing", "Freelancing", "digital", "Digital products"] },
    launch: { title: "Product launch checklist", sub: "From draft to first listing", icon: "🚀", tags: ["digital", "Digital products", "E-commerce"] },
    disclose: { title: "Affiliate disclosure guide", sub: "Stay transparent with readers", icon: "📝", tags: ["affiliate", "Affiliate marketing", "Content creation"] },
    cv: { title: "Remote-ready CV checklist", sub: "What remote employers look for", icon: "📄", tags: ["remote", "Remote jobs"] },
    week: { title: "5-hour weekly planner", sub: "Fit side work around life", icon: "🗓️", tags: ["all"] }
  };

  /* ---------------- PLAN (side cart) ---------------- */
  var plan = store.get("plan", []);
  var GOAL = 3;
  var drawer = $("#drawer"), scrim = $("#scrim"), lastFocus = null;

  function planHas(id) { return plan.some(function (p) { return p.id === id; }); }
  function itemFor(id) {
    if (id.indexOf("opp:") === 0) { var o = OPP[id.slice(4)]; return o && { id: id, title: o.name, sub: o.cat, icon: o.icon, tag: o.cat }; }
    if (id.indexOf("guide:") === 0) { var g = GUIDES[id.slice(6)]; return g && { id: id, title: g.title + " guide", sub: "Step-by-step guide", icon: "📘", tag: id.slice(6) }; }
    if (id.indexOf("res:") === 0) { var r = RESOURCES[id.slice(4)]; return r && { id: id, title: r.title, sub: "Resource", icon: r.icon, tag: "res" }; }
    return null;
  }
  function addToPlan(id, silent) {
    if (planHas(id)) { removeFromPlan(id); return false; }
    var it = itemFor(id); if (!it) return false;
    plan.push(it); store.set("plan", plan); renderPlan(true);
    if (!silent) toast("Saved “" + it.title + "” to your plan", "View plan", openDrawer);
    return true;
  }
  function removeFromPlan(id) {
    plan = plan.filter(function (p) { return p.id !== id; }); store.set("plan", plan); renderPlan();
  }
  function syncButtons() {
    $$("[data-plan-id]").forEach(function (b) {
      var on = planHas(b.getAttribute("data-plan-id"));
      b.classList.toggle("is-saved", on);
      var lbl = b.getAttribute(on ? "data-on" : "data-off"); if (lbl) b.textContent = lbl;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function renderUpsells() {
    var tags = plan.map(function (p) { return p.tag; });
    var list = Object.keys(RESOURCES).filter(function (k) { return !planHas("res:" + k); }).map(function (k) {
      var r = RESOURCES[k], score = r.tags.indexOf("all") > -1 ? 1 : 0;
      tags.forEach(function (t) { if (r.tags.indexOf(t) > -1) score += 3; });
      return { k: k, r: r, s: score };
    }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
    $("#upsellList").innerHTML = list.map(function (x) {
      return '<li class="up"><span class="up__ic">' + x.r.icon + '</span><span><b>' + esc(x.r.title) + '</b><small>' + esc(x.r.sub) + '</small></span>' +
        '<button class="up__add" data-plan-id="res:' + x.k + '" data-off="+ Add" data-on="Added" aria-label="Add ' + esc(x.r.title) + ' to plan">+ Add</button></li>';
    }).join("");
  }
  function renderPlan(bump) {
    var n = plan.length;
    $("#planCount").textContent = n; $("#drawerCount").textContent = n;
    if (bump) { var pb = $("#planOpen"); pb.classList.remove("bump"); void pb.offsetWidth; pb.classList.add("bump"); }
    $("#planList").innerHTML = plan.map(function (p) {
      return '<li class="plan-item" data-id="' + esc(p.id) + '"><span class="plan-item__ic">' + p.icon + '</span><span><b>' + esc(p.title) + '</b><small>' + esc(p.sub) + '</small></span>' +
        '<button class="plan-item__x" data-remove="' + esc(p.id) + '" aria-label="Remove ' + esc(p.title) + '">✕</button></li>';
    }).join("");
    $("#planEmpty").hidden = n > 0;
    var pct = Math.min(100, n / GOAL * 100);
    $("#goalFill").style.width = pct + "%";
    var left = GOAL - n;
    $("#goalText").innerHTML = left > 0
      ? "Save <b>" + left + " more item" + (left > 1 ? "s" : "") + "</b> to unlock your printable starter roadmap"
      : "🎉 <b>Roadmap unlocked!</b> Add your email to get it as a checklist.";
    $("#unlockBox").classList.toggle("is-on", left <= 0);
    $("#unlockBox .unlock__ic").textContent = left <= 0 ? "🔓" : "🔒";
    $("#unlockText").textContent = left <= 0 ? "Starter roadmap unlocked" : "Roadmap unlocks at " + GOAL + " saved items";
    renderUpsells(); syncButtons();
  }
  function openDrawer() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(function () { scrim.classList.add("is-on"); });
    drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock"); setTimeout(function () { drawer.focus(); }, 60);
  }
  function closeDrawer() {
    scrim.classList.remove("is-on"); drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock"); setTimeout(function () { scrim.hidden = true; }, 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $("#planOpen").addEventListener("click", openDrawer);
  $("#planClose").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
    if (e.key === "Tab" && drawer.classList.contains("is-open")) {
      var f = $$("button, a[href], input", drawer).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  drawer.addEventListener("click", function (e) {
    var rm = e.target.closest("[data-remove]");
    if (rm) {
      var li = rm.closest(".plan-item"), id = rm.getAttribute("data-remove");
      li.classList.add("is-leaving"); setTimeout(function () { removeFromPlan(id); }, 260); return;
    }
    if (e.target.closest("[data-close]")) closeDrawer();
  });
  // global delegate for any "add to plan" button
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-plan-id]");
    if (!b) return;
    e.preventDefault();
    addToPlan(b.getAttribute("data-plan-id"), !!b.closest(".drawer"));
  });
  // resource cards
  $$(".res__add").forEach(function (b) {
    b.setAttribute("data-plan-id", "res:" + b.getAttribute("data-add"));
    b.setAttribute("data-off", "+ Add to plan"); b.setAttribute("data-on", "✓ In your plan");
  });
  $("#planForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("#planEmail").value.trim(), msg = $("#planMsg");
    if (!plan.length) { msg.textContent = "Save at least one item first."; msg.className = "drawer__fine err"; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = "Please enter a valid email address."; msg.className = "drawer__fine err"; return; }
    msg.textContent = "✓ Thanks! Your plan is on its way (demo, nothing sent)."; msg.className = "drawer__fine ok"; $("#planEmail").value = "";
  });

  /* ---------------- TOAST ---------------- */
  var toastEl = $("#toast"), toastT;
  function toast(text, action, fn) {
    toastEl.innerHTML = "<span>" + esc(text) + "</span>" + (action ? "<button type='button'>" + esc(action) + "</button>" : "");
    if (action) toastEl.querySelector("button").onclick = function () { toastEl.classList.remove("is-on"); fn(); };
    toastEl.classList.add("is-on"); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 3200);
  }

  /* ---------------- HEADER / NAV ---------------- */
  var header = $("#header"), burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open"); burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }); });
  document.addEventListener("click", function (e) { if (nav.classList.contains("is-open") && !e.target.closest(".header")) { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); } });

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { header.classList.toggle("is-scrolled", window.scrollY > 20); ticking = false; });
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    var links = {}; $$("#nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) { $$("#nav a").forEach(function (a) { a.classList.remove("is-active"); }); links[en.target.id].classList.add("is-active"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------------- REVEALS ---------------- */
  function initReveal() {
    var els = $$(".reveal");
    // stagger siblings
    els.forEach(function (el) {
      var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
      if (el.parentNode.classList.contains("bento") || el.parentNode.classList.contains("res-grid")) el.style.setProperty("--d", (sib % 4) * 0.08 + "s");
      else if (el.closest(".hero__copy")) el.style.setProperty("--d", sib * 0.08 + "s");
    });
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- FLOATING (hero) ---------------- */
  function initFloat() {
    if (reduce) return;
    var items = $$(".hero .float"), t0 = performance.now(), mx = 0, my = 0, cx = 0, cy = 0, visible = true;
    var hero = $(".hero");
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(hero);
    if (window.matchMedia("(hover: hover)").matches) {
      hero.addEventListener("mousemove", function (e) { var r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5; });
      hero.addEventListener("mouseleave", function () { mx = my = 0; });
    }
    (function loop(t) {
      if (visible) {
        cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06;
        var s = (t - t0) / 1000;
        items.forEach(function (el, i) {
          var d = +el.getAttribute("data-depth") || 10;
          var y = Math.sin(s * 1.1 + i * 1.7) * (d * 0.35);
          el.style.transform = "translate3d(" + (cx * d * 1.4).toFixed(2) + "px," + (y + cy * d * 1.2).toFixed(2) + "px,0)";
        });
      }
      requestAnimationFrame(loop);
    })(t0);
  }

  /* ---------------- FINDER ---------------- */
  var ans = { skills: [], time: "mid", budget: "none", goal: "side" };
  var BUD = { none: 0, some: 1, more: 2 };
  function score(o) {
    var s = 0, max = 0;
    if (ans.skills.length) {
      var hit = o.skills.filter(function (k) { return ans.skills.indexOf(k) > -1; }).length;
      s += hit ? 4 + hit * 2 : 0; max += 4 + Math.min(o.skills.length, ans.skills.length) * 2;
    }
    s += o.time.indexOf(ans.time) > -1 ? 3 : 0; max += 3;
    s += BUD[o.budget] <= BUD[ans.budget] ? 3 : -2; max += 3;
    s += o.goals.indexOf(ans.goal) > -1 ? 4 : 0; max += 4;
    return Math.max(0, Math.round(s / max * 100));
  }
  function renderResults() {
    var ranked = OPPS.map(function (o) { return { o: o, s: score(o) }; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
    $("#resultsCount").textContent = ans.skills.length ? "Top 3 of " + OPPS.length : "Add skills for sharper matches";
    $("#results").innerHTML = ranked.map(function (r, i) {
      var id = "opp:" + r.o.id;
      return '<li class="result"><span class="result__rank">' + (i + 1) + '</span><div><h4>' + esc(r.o.name) + '</h4><p>' + esc(r.o.why) + '</p></div>' +
        '<div class="fitbar"><span>Fit</span><span class="fitbar__t"><i data-w="' + r.s + '"></i></span><span>' + r.s + '%</span></div>' +
        '<div class="result__tags"><span>' + esc(r.o.cat) + '</span><span>Cost: ' + r.o.cost + '</span><span>Start: ' + r.o.start + '</span>' +
        '<button class="result__add" data-plan-id="' + id + '" data-off="+ Save" data-on="✓ Saved">+ Save</button></div></li>';
    }).join("");
    requestAnimationFrame(function () { $$("#results .fitbar__t i").forEach(function (i) { i.style.width = i.getAttribute("data-w") + "%"; }); });
    syncButtons();
  }
  $$(".chips[data-name='skills'] .chip").forEach(function (c) {
    c.setAttribute("aria-pressed", "false");
    c.addEventListener("click", function () {
      var v = c.getAttribute("data-v"), i = ans.skills.indexOf(v);
      if (i > -1) ans.skills.splice(i, 1); else ans.skills.push(v);
      c.classList.toggle("is-on", i < 0); c.setAttribute("aria-pressed", i < 0);
      renderResults();
    });
  });
  $$(".seg").forEach(function (g) {
    var name = g.getAttribute("data-name");
    $$(".seg__b", g).forEach(function (b) {
      b.setAttribute("aria-pressed", b.classList.contains("is-on"));
      b.addEventListener("click", function () {
        $$(".seg__b", g).forEach(function (x) { x.classList.remove("is-on"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("is-on"); b.setAttribute("aria-pressed", "true"); ans[name] = b.getAttribute("data-v"); renderResults();
      });
    });
  });
  $("#finderReset").addEventListener("click", function () {
    ans = { skills: [], time: "mid", budget: "none", goal: "side" };
    $$(".chip").forEach(function (c) { c.classList.remove("is-on"); c.setAttribute("aria-pressed", "false"); });
    $$(".seg").forEach(function (g) { $$(".seg__b", g).forEach(function (b, i) { var on = g.getAttribute("data-name") === "time" ? i === 1 : i === 0; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); }); });
    renderResults();
  });

  /* ---------------- GUIDES ---------------- */
  var done = store.get("steps", {}), curGuide = "freelancing";
  var tick = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function renderGuide(key) {
    curGuide = key; var g = GUIDES[key], d = done[key] || [];
    $("#guideTitle").textContent = g.title; $("#guideIntro").textContent = g.intro;
    $("#guideSteps").innerHTML = g.steps.map(function (s, i) {
      var on = d.indexOf(i) > -1;
      return '<li class="step' + (on ? " is-done" : "") + '" role="checkbox" tabindex="0" aria-checked="' + on + '" data-i="' + i + '" style="animation-delay:' + i * 0.05 + 's">' +
        '<span class="step__n">' + String(i + 1).padStart(2, "0") + '</span><div><h4>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p></div><span class="step__box">' + tick + '</span></li>';
    }).join("");
    updateProgress();
    var sv = $("#guideSave"); sv.setAttribute("data-plan-id", "guide:" + key);
    sv.setAttribute("data-off", "Save guide to my plan"); sv.setAttribute("data-on", "✓ Guide saved to plan");
    syncButtons();
    // syncButtons replaces textContent; keep span wrapper for button styling
    sv.innerHTML = "<span>" + esc(sv.textContent) + "</span>";
  }
  function updateProgress() {
    var g = GUIDES[curGuide], d = done[curGuide] || [], pct = Math.round(d.length / g.steps.length * 100);
    $("#guidePct").textContent = pct + "%"; $("#guideBar").style.width = pct + "%";
  }
  function toggleStep(li) {
    var i = +li.getAttribute("data-i"), d = done[curGuide] || (done[curGuide] = []), k = d.indexOf(i);
    if (k > -1) d.splice(k, 1); else d.push(i);
    li.classList.toggle("is-done", k < 0); li.setAttribute("aria-checked", k < 0);
    store.set("steps", done); updateProgress();
    if (d.length === GUIDES[curGuide].steps.length) toast("Guide complete. Nice work! 🎉");
  }
  $("#guideSteps").addEventListener("click", function (e) { var li = e.target.closest(".step"); if (li) toggleStep(li); });
  $("#guideSteps").addEventListener("keydown", function (e) { var li = e.target.closest(".step"); if (li && (e.key === " " || e.key === "Enter")) { e.preventDefault(); toggleStep(li); } });
  function selectGuideTab(key) {
    $$(".gtab").forEach(function (t) { var on = t.getAttribute("data-guide") === key; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", on); });
    renderGuide(key);
  }
  $$(".gtab").forEach(function (t) { t.addEventListener("click", function () { selectGuideTab(t.getAttribute("data-guide")); }); });
  $$("[data-guide].tile__link").forEach(function (a) { a.addEventListener("click", function () { selectGuideTab(a.getAttribute("data-guide")); }); });
  // after plan click on guide save, restore span wrapper
  $("#guideSave").addEventListener("click", function () { var s = this; setTimeout(function () { s.innerHTML = "<span>" + esc(s.textContent) + "</span>"; }, 0); });

  /* ---------------- FEATURED RAIL ---------------- */
  var FEATURED = ["writing", "printables", "va", "ugc", "tutoring", "pod", "newsletter", "support", "webdev", "resell", "affsite", "handmade"];
  function dots(n) { var h = '<span class="dots3" aria-label="Effort ' + n + ' of 3">'; for (var i = 1; i <= 3; i++) h += '<i class="' + (i <= n ? "on" : "") + '"></i>'; return h + "</span>"; }
  $("#rail").innerHTML = FEATURED.map(function (k) {
    var o = OPP[k];
    return '<article class="feat" data-tags="' + o.tags.join(" ") + '"><div class="feat__top"><span class="feat__ic">' + o.icon + '</span><span class="feat__cat">' + esc(o.cat) + '</span></div>' +
      '<h3>' + esc(o.name) + '</h3><p>' + esc(o.desc) + '</p>' +
      '<div class="feat__meta"><div><b>Startup cost</b><span>' + o.cost + '</span></div><div><b>Effort</b><span>' + dots(o.effort) + '</span></div>' +
      '<div><b>First step</b><span>' + o.start + '</span></div><div><b>Good for</b><span>' + (o.goals.indexOf("steady") > -1 ? "Steady work" : o.goals.indexOf("build") > -1 ? "Building" : "Side income") + '</span></div></div>' +
      '<button class="feat__save" data-plan-id="opp:' + k + '" data-off="+ Save to plan" data-on="✓ Saved to plan">+ Save to plan</button></article>';
  }).join("");
  $$("#featFilters .filter").forEach(function (f) {
    f.setAttribute("aria-pressed", f.classList.contains("is-on"));
    f.addEventListener("click", function () {
      $$("#featFilters .filter").forEach(function (x) { x.classList.remove("is-on"); x.setAttribute("aria-pressed", "false"); });
      f.classList.add("is-on"); f.setAttribute("aria-pressed", "true");
      var v = f.getAttribute("data-f");
      $$("#rail .feat").forEach(function (c) { c.classList.toggle("is-hidden", v !== "all" && c.getAttribute("data-tags").split(" ").indexOf(v) < 0); });
      $("#rail").scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
    });
  });
  function railStep(dir) { var r = $("#rail"), c = $(".feat:not(.is-hidden)", r); r.scrollBy({ left: dir * (c ? c.offsetWidth + 16 : 300), behavior: reduce ? "auto" : "smooth" }); }
  $("#railPrev").addEventListener("click", function () { railStep(-1); });
  $("#railNext").addEventListener("click", function () { railStep(1); });

  /* ---------------- CALCULATORS ---------------- */
  var money = function (n) { return "$" + (isFinite(n) ? Math.round(n).toLocaleString("en-US") : "0"); };
  var money2 = function (n) { return "$" + (isFinite(n) ? n.toFixed(2) : "0.00"); };
  var num = function (id) { var v = parseFloat($(id).value); return isFinite(v) && v > 0 ? v : 0; };
  function setOut(id, txt) { var el = $(id); if (el.textContent !== txt) { el.textContent = txt; el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); } }
  function fillRange(r) { var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty("--fill", p + "%"); }
  function calcRate() {
    var hours = +$("#r_hours").value, tax = +$("#r_tax").value / 100;
    $("#r_hours_o").textContent = hours; $("#r_tax_o").textContent = Math.round(tax * 100) + "%";
    var bh = hours * 52 / 12, pre = (num("#r_goal") / (1 - tax)) + num("#r_cost");
    $("#r_bh").textContent = Math.round(bh); $("#r_pre").textContent = money(pre);
    setOut("#r_out", money(bh ? pre / bh : 0));
  }
  function calcBreak() {
    var fee = +$("#b_fee").value / 100, price = num("#b_price");
    $("#b_fee_o").textContent = Math.round(fee * 100) + "%";
    var keep = price * (1 - fee); $("#b_keep").textContent = money2(keep); $("#b_fees").textContent = money2(price * fee);
    setOut("#b_out", keep > 0 ? String(Math.ceil(num("#b_cost") / keep)) : "–");
  }
  function calcGoal() {
    var need = Math.max(0, num("#g_goal") - num("#g_have")), m = num("#g_month");
    var months = need === 0 ? 0 : m > 0 ? Math.ceil(need / m) : Infinity;
    setOut("#g_out", isFinite(months) ? String(months) : "–");
    var html = ""; for (var i = 0; i < 12; i++) html += '<i class="' + (isFinite(months) && i < months ? "on" : "") + '" style="animation-delay:' + i * 0.03 + 's"></i>';
    $("#g_months").innerHTML = html;
  }
  $$(".calc input").forEach(function (inp) {
    inp.addEventListener("input", function () {
      if (inp.type === "range") fillRange(inp);
      var p = inp.closest(".calc__panel").getAttribute("data-panel");
      ({ rate: calcRate, breakeven: calcBreak, goal: calcGoal })[p]();
    });
  });
  $$(".calc input[type=range]").forEach(fillRange);
  $$(".ctab").forEach(function (t) {
    t.addEventListener("click", function () {
      var k = t.getAttribute("data-calc");
      $$(".ctab").forEach(function (x) { x.classList.toggle("is-on", x === t); x.setAttribute("aria-selected", x === t); });
      $$(".calc__panel").forEach(function (p) { p.classList.toggle("is-on", p.getAttribute("data-panel") === k); });
    });
  });

  /* ---------------- SCAM CHECKLIST ---------------- */
  $$("#scamList button").forEach(function (b) {
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () {
      b.classList.toggle("is-on"); b.setAttribute("aria-pressed", b.classList.contains("is-on"));
      var n = $$("#scamList .is-on").length, out = $("#scamOut");
      out.className = "check__out" + (n ? " warn" : "");
      out.textContent = n === 0 ? "Tick any that apply." : n === 1 ? "⚠ 1 red flag. Slow down and research before you commit." : "⚠ " + n + " red flags. This looks risky, so it's best to walk away.";
    });
  });

  /* ---------------- NEWSLETTER ---------------- */
  $("#newsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("#newsEmail").value.trim(), m = $("#newsMsg");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { m.textContent = "Please enter a valid email address."; m.className = "news__msg err"; $("#newsEmail").focus(); return; }
    m.textContent = "✓ You're on the list! Check your inbox to confirm (demo)."; m.className = "news__msg ok"; $("#newsEmail").value = "";
  });

  /* ---------------- INIT ---------------- */
  $("#year").textContent = new Date().getFullYear();
  initReveal(); initFloat(); renderResults(); renderGuide("freelancing"); calcRate(); calcBreak(); calcGoal(); renderPlan();
})();
