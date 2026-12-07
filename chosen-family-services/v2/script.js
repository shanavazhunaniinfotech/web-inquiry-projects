/* Chosen Family Services: homepage concept, version 2 */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = (n) => "$" + n.toFixed(0);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.body.classList.contains("a11y-motion");

  /* ---------- Toast ---------- */
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("is-show"), 3200);
  }

  /* ---------- Icons ---------- */
  const I = {
    money: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/></svg>',
    friends: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a5 5 0 0 1 7-4.5"/></svg>',
    art: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.8-9-7.8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.2-4.4A8 8 0 1 1 21 12z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.6-8-10.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8 2.8C20 15.4 12 20 12 20z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>'
  };

  /* ---------- Data (placeholders) ---------- */
  const CLASSES = [
    { id: "c1", cat: "life", tag: "Life skills", mon: "Jan", day: "10", title: "Life Skills Saturday: Cooking Basics", when: "Sat, Jan 10 · 4 weeks", time: "10:00am–12:00pm", where: "Marlton community kitchen", price: 120, seats: 4, cap: 12, img: "../images/community-shopping.jpg" },
    { id: "c2", cat: "life", tag: "Life skills", mon: "Jan", day: "13", title: "Money & Budgeting for Everyday Life", when: "Tue, Jan 13 · 6 weeks", time: "6:00–7:30pm", where: "Online (Zoom)", price: 90, seats: 9, cap: 15, icon: "money", bg: "linear-gradient(135deg,#1d5fe0,#1b8fc9)" },
    { id: "c3", cat: "social", tag: "Social", mon: "Jan", day: "16", title: "Friday Friends Social Club", when: "Fridays · monthly pass", time: "5:30–7:30pm", where: "Cherry Hill", price: 45, seats: 12, cap: 20, icon: "friends", bg: "linear-gradient(135deg,#2f9e44,#20a36b)" },
    { id: "c4", cat: "social", tag: "Social", mon: "Jan", day: "14", title: "Creative Arts & Expression", when: "Wed, Jan 14 · 5 weeks", time: "4:00–5:30pm", where: "Marlton studio", price: 110, seats: 3, cap: 10, icon: "art", bg: "linear-gradient(135deg,#e0366f,#f28a12)" },
    { id: "c5", cat: "family", tag: "For families", mon: "Jan", day: "22", title: "Guardianship 101 Family Workshop", when: "Thu, Jan 22 · 1 evening", time: "6:30–8:30pm", where: "Online (Zoom)", price: 35, seats: 20, cap: 40, img: "../images/advocate-conversation.jpg" },
    { id: "c6", cat: "family", tag: "For families", mon: "Feb", day: "07", title: "IEP Boot Camp for Parents", when: "Sat, Feb 7 · half day", time: "9:00am–1:00pm", where: "Marlton", price: 65, seats: 6, cap: 16, img: "../images/iep-meeting.jpg" }
  ];
  const UPSELLS = [
    { id: "u1", title: "1:1 Family Planning Session", sub: "45 min with an advocate", price: 75, icon: "chat", cls: "chip-ico--blue" },
    { id: "u2", title: "Turning 18 Toolkit (printed)", sub: "Checklists, forms & guide", price: 25, icon: "book", cls: "chip-ico--orange" },
    { id: "u3", title: "Support-person seat", sub: "Bring a parent or aide along", price: 20, icon: "heart", cls: "chip-ico--pink" },
    { id: "c5", title: "Guardianship 101 Workshop", sub: "Thu, Jan 22 · Online", price: 35, img: "../images/advocate-conversation.jpg" }
  ];
  const ALL = {};
  CLASSES.forEach((c) => (ALL[c.id] = c));
  UPSELLS.forEach((u) => { if (!ALL[u.id]) ALL[u.id] = u; });

  /* ---------- Render class cards ---------- */
  $("#classGrid").innerHTML = CLASSES.map((c) => {
    const media = c.img ? `<img src="${c.img}" alt="" loading="lazy">` : `<div class="k-card__art" style="--bg:${c.bg}">${I[c.icon]}</div>`;
    const low = c.seats <= 4;
    const pct = Math.round(((c.cap - c.seats) / c.cap) * 100);
    return `<article class="k-card reveal" data-cat="${c.cat}">
      <div class="k-card__media">${media}
        <span class="k-card__date"><small>${c.mon}</small><strong>${c.day}</strong></span>
        <span class="k-card__cat">${c.tag}</span>
      </div>
      <div class="k-card__body">
        <h3>${c.title}</h3>
        <ul class="k-meta"><li>${I.cal}${c.when}</li><li>${I.clock}${c.time}</li><li>${I.pin}${c.where}</li></ul>
        <div class="seats">
          <div class="seats__row"><span>${pct}% booked</span><b class="${low ? "low" : ""}">${low ? "Only " + c.seats + " spots left" : c.seats + " spots open"}</b></div>
          <div class="seats__bar"><span class="${low ? "low" : ""}" style="width:${pct}%"></span></div>
        </div>
        <div class="k-card__foot">
          <div class="price">${money(c.price)}<small>per participant</small></div>
          <button class="btn btn--primary btn--sm add-btn" data-add="${c.id}" aria-label="Register for ${c.title}">${I.plus} Register</button>
        </div>
      </div>
    </article>`;
  }).join("");

  $$(".seg-filter button").forEach((b) => b.addEventListener("click", () => {
    $$(".seg-filter button").forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
    b.classList.add("is-active");
    b.setAttribute("aria-pressed", "true");
    const f = b.dataset.filter;
    $$(".k-card").forEach((k) => k.classList.toggle("is-hidden", f !== "all" && k.dataset.cat !== f));
  }));

  /* ---------- Cart ---------- */
  const STORE = "cfs-v2b-cart";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { cart = []; }
  cart = cart.filter((i) => ALL[i.id]);
  const drawer = $("#cart"), overlay = $("#overlay");
  let lastFocus = null;

  function openCart() {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(() => { overlay.classList.add("is-open"); drawer.classList.add("is-open"); });
    drawer.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => $("#cartClose").focus(), 80);
  }
  function closeCart() {
    overlay.classList.remove("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    setTimeout(() => (overlay.hidden = true), 400);
    if (lastFocus) lastFocus.focus();
  }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $$("[data-close-cart]").forEach((a) => a.addEventListener("click", closeCart));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (drawer.classList.contains("is-open")) closeCart();
      if (!$("#a11yPanel").hidden) closeA11y();
      if (nav.classList.contains("is-open")) toggleNav(false);
    }
    if (e.key === "Tab" && drawer.classList.contains("is-open")) {
      const f = $$("button, a[href], input", drawer).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function add(id, open) {
    const f = cart.find((i) => i.id === id);
    if (f) f.qty++; else cart.push({ id, qty: 1 });
    save();
    const b = $("#cartCount");
    b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    if (open) openCart();
  }
  function remove(id) { cart = cart.filter((i) => i.id !== id); save(); }
  function save() { localStorage.setItem(STORE, JSON.stringify(cart)); renderCart(); }

  function thumb(it) {
    if (it.img) return `<div class="cart-item__thumb"><img src="${it.img}" alt=""></div>`;
    if (it.bg) return `<div class="cart-item__thumb" style="--bg:${it.bg}">${I[it.icon]}</div>`;
    return `<div class="cart-item__thumb chip-ico ${it.cls}">${I[it.icon]}</div>`;
  }

  function renderCart() {
    const classCount = cart.filter((i) => i.id.startsWith("c")).length;
    const qty = cart.reduce((s, i) => s + i.qty, 0);
    $("#cartItems").innerHTML = cart.map((i) => {
      const it = ALL[i.id];
      return `<li class="cart-item">${thumb(it)}
        <div><h4>${it.title}</h4><small>${it.when || it.sub}</small>
          <div class="qty" role="group" aria-label="Participants for ${it.title}"><button data-dec="${i.id}" aria-label="Remove one">−</button><span>${i.qty}</span><button data-inc="${i.id}" aria-label="Add one">+</button></div>
        </div>
        <div class="cart-item__right"><span class="cart-item__price">${money(it.price * i.qty)}</span><button class="remove" data-rm="${i.id}">Remove</button></div>
      </li>`;
    }).join("");

    const empty = !cart.length;
    $("#cartEmpty").hidden = !empty;
    $("#cartFoot").hidden = empty;
    $("#bundleBar").hidden = empty;

    const subtotal = cart.reduce((s, i) => s + ALL[i.id].price * i.qty, 0);
    const disc = classCount >= 2 ? Math.round(subtotal * 0.1) : 0;
    $("#subTotal").textContent = money(subtotal);
    $("#discRow").hidden = !disc;
    $("#discTotal").textContent = "−" + money(disc);
    $("#grandTotal").textContent = money(subtotal - disc);
    $("#bundleFill").style.width = Math.min(classCount / 2, 1) * 100 + "%";
    $("#bundleText").innerHTML = classCount >= 2
      ? "Bundle unlocked! You're saving <strong>10%</strong> on your registration."
      : `Add <strong>${2 - classCount} more class</strong> to unlock <strong>10% off</strong> everything.`;

    $("#cartSub").textContent = qty + (qty === 1 ? " item" : " items");
    $("#cartCount").textContent = qty;
    $("#cartCount").hidden = qty === 0;
    $("#cartOpen").setAttribute("aria-label", "Open class registration, " + qty + " items");

    // Upsells as toggles: checked = in registration
    const inCart = new Set(cart.map((i) => i.id));
    const pool = empty
      ? CLASSES.filter((c) => c.seats <= 4 || c.cat === "family").slice(0, 4).map((c) => ({ ...c, sub: c.when }))
      : UPSELLS;
    $("#upsellTitle").textContent = empty ? "Popular right now" : "Complete your registration";
    $("#upsellList").innerHTML = pool.map((u) => {
      const on = inCart.has(u.id);
      const ico = u.img ? `<span class="upsell__ico"><img src="${u.img}" alt=""></span>`
        : u.bg ? `<span class="upsell__ico" style="background:${u.bg};color:#fff">${I[u.icon]}</span>`
        : `<span class="upsell__ico chip-ico ${u.cls}">${I[u.icon]}</span>`;
      return `<label class="upsell${on ? " is-on" : ""}">${ico}
        <span><strong>${u.title}</strong><small>${u.sub} · +${money(u.price)}</small></span>
        <input type="checkbox" class="switch-mini" data-toggle="${u.id}" ${on ? "checked" : ""} aria-label="Add ${u.title}">
      </label>`;
    }).join("");

    $$("[data-add]").forEach((b) => {
      const on = inCart.has(b.dataset.add);
      b.classList.toggle("is-added", on);
      b.innerHTML = on ? I.check + " Added" : I.plus + " Register";
    });
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-rm]");
    if (!t) return;
    if (t.dataset.add) add(t.dataset.add, true);
    if (t.dataset.inc) { cart.find((i) => i.id === t.dataset.inc).qty++; save(); }
    if (t.dataset.dec) { const it = cart.find((i) => i.id === t.dataset.dec); it.qty--; if (it.qty < 1) cart = cart.filter((i) => i !== it); save(); }
    if (t.dataset.rm) remove(t.dataset.rm);
  });
  document.addEventListener("change", (e) => {
    const t = e.target.closest("[data-toggle]");
    if (!t) return;
    const id = t.dataset.toggle;
    if (t.checked) { add(id, false); toast("Added: " + ALL[id].title); }
    else { remove(id); toast("Removed: " + ALL[id].title); }
    const again = $(`[data-toggle="${id}"]`);
    if (again) again.focus();
  });
  $("#checkoutBtn").addEventListener("click", () => toast("Demo only: checkout will connect to WooCommerce / Stripe on the live WordPress site."));
  renderCart();

  /* ---------- Header & nav ---------- */
  const header = $("#header"), sticky = $("#stickyCta");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
    sticky.classList.toggle("is-show", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger"), nav = $("#nav");
  function toggleNav(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) nav.style.paddingTop = Math.round(header.getBoundingClientRect().bottom + 16) + "px";
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", () => toggleNav(burger.getAttribute("aria-expanded") !== "true"));
  const trig = $(".nav__trigger"), mega = $(".has-mega");
  trig.addEventListener("click", () => trig.setAttribute("aria-expanded", String(mega.classList.toggle("is-open"))));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) toggleNav(false);
    mega.classList.remove("is-open"); trig.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-mega") && innerWidth > 1024) { mega.classList.remove("is-open"); trig.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- Pathways ---------- */
  const tabs = $$('[role="tab"]');
  function selectTab(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!k) return;
      e.preventDefault();
      const n = tabs[(i + k + tabs.length) % tabs.length];
      selectTab(n); n.focus();
    });
  });

  /* ---------- Quick finder ---------- */
  $("#finder").addEventListener("submit", (e) => {
    e.preventDefault();
    const who = $("#f-who").value, need = $("#f-need").value;
    selectTab($("#tab-" + who));
    const target = need === "services" ? "#pathways" : "#" + need;
    if (need === "classes") {
      const map = { parent: "family", adult: "life", pro: "family" };
      const btn = $(`.seg-filter [data-filter="${map[who]}"]`);
      if (btn) btn.click();
    }
    $(target).scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
    toast("Here's where we'd start for you.");
  });

  /* ---------- Planner ---------- */
  const AGES = [14, 16, 17.5, 18, 21];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  $("#plannerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const m = +$("#p-month").value, yEl = $("#p-year"), y = +yEl.value;
    if (!y || y < 1980 || y > 2026) { yEl.classList.add("is-invalid"); yEl.focus(); return; }
    yEl.classList.remove("is-invalid");
    const now = new Date(), age = now.getFullYear() - y + (now.getMonth() - m) / 12;
    let next = -1;
    $$("#timeline li").forEach((li, i) => {
      const d = new Date(y, m + Math.round(AGES[i] * 12), 1);
      li.classList.remove("is-done", "is-now");
      if (age >= AGES[i]) li.classList.add("is-done");
      else if (next === -1) { next = i; li.classList.add("is-now"); }
      let tag = li.querySelector(".tl__when");
      if (!tag) { tag = document.createElement("span"); tag.className = "tl__when"; li.querySelector(".tl__age").after(tag); }
      tag.textContent = MON[d.getMonth()] + " " + d.getFullYear();
    });
    const badge = $("#plannerBadge");
    badge.textContent = "Personalized"; badge.classList.add("on");
    const s = $("#plannerSummary");
    if (next === -1) s.textContent = "Past 21? We can help with adult services and DDD planning.";
    else {
      const d = new Date(y, m + Math.round(AGES[next] * 12), 1);
      const months = Math.max(0, (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth());
      s.textContent = `Next milestone in about ${months} month${months === 1 ? "" : "s"}.`;
    }
  });

  /* ---------- Testimonials ---------- */
  const track = $("#tTrack");
  const step = () => track.querySelector(".r-card").offsetWidth + 20;
  $("#tNext").addEventListener("click", () => track.scrollBy({ left: step() }));
  $("#tPrev").addEventListener("click", () => track.scrollBy({ left: -step() }));

  /* ---------- Forms ---------- */
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  function emailForm(id, ok) {
    const f = $(id), msg = f.parentElement.querySelector(".form-msg");
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = f.querySelector("input");
      if (!emailOk(inp.value.trim())) { msg.textContent = "Please enter a valid email address."; msg.className = "form-msg err"; inp.focus(); return; }
      msg.textContent = ok; msg.className = "form-msg ok"; f.reset();
    });
  }
  emailForm("#waitlist", "You're on the list. We'll email you when DDD services launch.");
  emailForm("#guideForm", "Thank you! The guide is on its way to your inbox (demo).");
  emailForm("#newsForm", "Subscribed. Thanks for joining us!");

  const cf = $("#consultForm");
  cf.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = cf.querySelector(".form-msg"), name = $("#c-name"), email = $("#c-email");
    const errs = [];
    [name, email].forEach((el) => el.classList.remove("is-invalid"));
    if (!name.value.trim()) { errs.push("your name"); name.classList.add("is-invalid"); }
    if (!emailOk(email.value.trim())) { errs.push("a valid email"); email.classList.add("is-invalid"); }
    if (!$$('input[name="help"]:checked', cf).length) errs.push("what you'd like help with");
    if (errs.length) {
      msg.textContent = "Please add " + (errs.length > 1 ? errs.slice(0, -1).join(", ") + " and " + errs[errs.length - 1] : errs[0]) + ".";
      msg.className = "form-msg err";
      (cf.querySelector(".is-invalid") || cf.querySelector('input[name="help"]')).focus();
      return;
    }
    msg.textContent = `Thank you, ${name.value.trim().split(" ")[0]}! We'll be in touch within 1–2 business days. (Demo form)`;
    msg.className = "form-msg ok";
    cf.reset();
  });

  /* ---------- Accessibility ---------- */
  const panel = $("#a11yPanel"), a11yBtn = $("#a11yOpen"), KEY = "cfs-a11y";
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { prefs = {}; }
  prefs.size = prefs.size || 100;
  function applyA11y() {
    document.documentElement.style.setProperty("--fs", prefs.size / 100);
    $("#sizeOut").textContent = prefs.size + "%";
    ["contrast", "readable", "motion", "links"].forEach((k) => {
      document.body.classList.toggle("a11y-" + k, !!prefs[k]);
      $(`[data-a11y="${k}"]`).checked = !!prefs[k];
    });
    localStorage.setItem(KEY, JSON.stringify(prefs));
  }
  function closeA11y() { panel.hidden = true; a11yBtn.setAttribute("aria-expanded", "false"); a11yBtn.focus(); }
  a11yBtn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    a11yBtn.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) $("#a11yClose").focus();
  });
  $("#a11yClose").addEventListener("click", closeA11y);
  $$("[data-size]").forEach((b) => b.addEventListener("click", () => { prefs.size = Math.min(140, Math.max(90, prefs.size + 10 * +b.dataset.size)); applyA11y(); }));
  $$("[data-a11y]").forEach((c) => c.addEventListener("change", () => { prefs[c.dataset.a11y] = c.checked; applyA11y(); }));
  $("#a11yReset").addEventListener("click", () => { prefs = { size: 100 }; applyA11y(); });
  applyA11y();

  /* ---------- Placeholder note ---------- */
  const phBtn = $("#phToggle");
  phBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("show-ph");
    phBtn.setAttribute("aria-pressed", String(on));
    phBtn.textContent = on ? "Hide highlights" : "Highlight placeholders";
  });
  $("#previewClose").addEventListener("click", () => $("#previewNote").classList.add("is-hidden"));

  /* ---------- Reveal & counters ---------- */
  function countUp(el) {
    const end = +el.dataset.count;
    if (reduced()) { el.textContent = end; return; }
    const t0 = performance.now();
    const tick = (t) => { const p = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      $$("[data-count]", en.target).forEach(countUp);
      io.unobserve(en.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
    $$("[data-count]").forEach(countUp);
  }
})();
