/* Chosen Family Services: homepage concept interactions */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = (n) => "$" + n.toFixed(0);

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
  const ICONS = {
    cook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 13h12v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M6 13a4 4 0 0 1 1-7.9A5 5 0 0 1 17 5a4 4 0 0 1 1 8"/></svg>',
    money: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/></svg>',
    friends: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a5 5 0 0 1 7-4.5"/></svg>',
    art: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.8-9-7.8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.2-4.4A8 8 0 1 1 21 12z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.6-8-10.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8 2.8C20 15.4 12 20 12 20z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>'
  };

  /* ---------- Data (placeholders) ---------- */
  const CLASSES = [
    { id: "c1", cat: "life", tag: "Life skills", title: "Life Skills Saturday: Cooking Basics", when: "Sat, Jan 10 · 4 weeks", time: "10:00am–12:00pm", where: "Marlton community kitchen", price: 120, seats: 4, img: "images/community-shopping.jpg" },
    { id: "c2", cat: "life", tag: "Life skills", title: "Money & Budgeting for Everyday Life", when: "Tue, Jan 13 · 6 weeks", time: "6:00–7:30pm", where: "Online (Zoom)", price: 90, seats: 9, icon: "money", bg: "linear-gradient(135deg,#1663c7,#0d4a9c)" },
    { id: "c3", cat: "social", tag: "Social", title: "Friday Friends Social Club", when: "Fridays · monthly pass", time: "5:30–7:30pm", where: "Cherry Hill", price: 45, seats: 12, icon: "friends", bg: "linear-gradient(135deg,#3a9f33,#2a7a25)" },
    { id: "c4", cat: "social", tag: "Social", title: "Creative Arts & Expression", when: "Wed, Jan 14 · 5 weeks", time: "4:00–5:30pm", where: "Marlton studio", price: 110, seats: 3, icon: "art", bg: "linear-gradient(135deg,#e23a72,#b81e55)" },
    { id: "c5", cat: "family", tag: "For families", title: "Guardianship 101 Family Workshop", when: "Thu, Jan 22 · 1 evening", time: "6:30–8:30pm", where: "Online (Zoom)", price: 35, seats: 20, img: "images/advocate-conversation.jpg" },
    { id: "c6", cat: "family", tag: "For families", title: "IEP Boot Camp for Parents", when: "Sat, Feb 7 · half day", time: "9:00am–1:00pm", where: "Marlton", price: 65, seats: 6, img: "images/iep-meeting.jpg" }
  ];
  const UPSELLS = [
    { id: "u1", title: "1:1 Family Planning Session", sub: "45 min with an advocate", price: 75, icon: "chat", cls: "ico--blue" },
    { id: "u2", title: "Turning 18 Toolkit (printed)", sub: "Checklists, forms & guide", price: 25, icon: "book", cls: "ico--orange" },
    { id: "u3", title: "Support-person seat", sub: "Bring a parent or aide along", price: 20, icon: "heart", cls: "ico--pink" },
    { id: "u4", title: "Guardianship 101 Workshop", sub: "Thu, Jan 22 · Online", price: 35, icon: "shield", cls: "ico--green", classId: "c5" }
  ];
  const ALL = {};
  CLASSES.forEach((c) => (ALL[c.id] = c));
  UPSELLS.forEach((u) => (ALL[u.id] = u));

  /* ---------- Render class cards ---------- */
  const grid = $("#classGrid");
  grid.innerHTML = CLASSES.map((c) => {
    const media = c.img
      ? `<img src="${c.img}" alt="" loading="lazy">`
      : `<div class="class-card__art" style="--bg:${c.bg}">${ICONS[c.icon]}</div>`;
    const low = c.seats <= 4;
    return `<article class="class-card reveal" data-cat="${c.cat}">
      <div class="class-card__top">${media}
        <span class="class-card__tag">${c.tag}</span>
        <span class="class-card__seats${low ? " low" : ""}">${low ? "Only " + c.seats + " spots left" : c.seats + " spots open"}</span>
      </div>
      <div class="class-card__body">
        <h3>${c.title}</h3>
        <ul class="class-meta">
          <li>${ICONS.cal}${c.when}</li>
          <li>${ICONS.clock}${c.time}</li>
          <li>${ICONS.pin}${c.where}</li>
        </ul>
        <div class="class-card__foot">
          <div class="price">${money(c.price)}<small>per participant</small></div>
          <button class="btn btn--primary btn--sm add-btn" data-add="${c.id}" aria-label="Register for ${c.title}">${ICONS.plus} Register</button>
        </div>
      </div>
    </article>`;
  }).join("");

  /* ---------- Filters ---------- */
  $$(".chip[data-filter]").forEach((chip) =>
    chip.addEventListener("click", () => {
      $$(".chip[data-filter]").forEach((c) => { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      const f = chip.dataset.filter;
      $$(".class-card").forEach((card) => card.classList.toggle("is-hidden", f !== "all" && card.dataset.cat !== f));
    })
  );

  /* ---------- Cart ---------- */
  const STORE = "cfs-cart";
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
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#cartClose").focus(), 80);
  }
  function closeCart() {
    overlay.classList.remove("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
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
    }
    if (e.key === "Tab" && drawer.classList.contains("is-open")) {
      const f = $$('button, a[href], input', drawer).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function add(id, open = true) {
    const found = cart.find((i) => i.id === id);
    if (found) found.qty++;
    else cart.push({ id, qty: 1 });
    save();
    const b = $("#cartCount");
    b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    if (open) openCart();
    else toast("Added: " + ALL[id].title);
  }
  function save() {
    localStorage.setItem(STORE, JSON.stringify(cart));
    renderCart();
  }

  function thumb(item) {
    if (item.img) return `<div class="cart-item__thumb"><img src="${item.img}" alt=""></div>`;
    if (item.bg) return `<div class="cart-item__thumb" style="--bg:${item.bg}">${ICONS[item.icon]}</div>`;
    return `<div class="cart-item__thumb ico ${item.cls}" style="width:72px;height:72px">${ICONS[item.icon]}</div>`;
  }

  function renderCart() {
    const list = $("#cartItems");
    const classCount = cart.filter((i) => i.id.startsWith("c")).length;
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    list.innerHTML = cart.map((i) => {
      const it = ALL[i.id];
      const sub = it.when ? it.when : it.sub;
      return `<li class="cart-item">
        ${thumb(it)}
        <div>
          <h4>${it.title}</h4><small>${sub}</small>
          <div class="qty" role="group" aria-label="Participants for ${it.title}">
            <button data-dec="${i.id}" aria-label="Remove one">−</button><span>${i.qty}</span><button data-inc="${i.id}" aria-label="Add one">+</button>
          </div>
        </div>
        <div class="cart-item__right"><span class="cart-item__price">${money(it.price * i.qty)}</span><button class="remove" data-rm="${i.id}">Remove</button></div>
      </li>`;
    }).join("");

    const empty = cart.length === 0;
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
      ? "🎉 Bundle unlocked: <strong>10% off</strong> your whole registration."
      : `Add <strong>${2 - classCount} more class</strong> to unlock <strong>10% off</strong> your registration.`;

    $("#cartSub").textContent = totalQty + (totalQty === 1 ? " item" : " items");
    $("#cartCount").textContent = totalQty;
    $("#cartCount").hidden = totalQty === 0;
    $("#cartOpen").setAttribute("aria-label", "Open class registration, " + totalQty + " items");

    // Upsells: hide ones already in cart; when empty, suggest classes
    const inCart = new Set(cart.map((i) => i.id));
    const pool = empty
      ? CLASSES.filter((c) => c.seats <= 4 || c.cat === "family").slice(0, 3).map((c) => ({ ...c, sub: c.when }))
      : UPSELLS.filter((u) => !inCart.has(u.id) && !(u.classId && inCart.has(u.classId)));
    $("#upsells").querySelector("h3").textContent = empty ? "Popular right now" : "Families also add";
    $("#upsellList").innerHTML = pool.map((u) => {
      const icon = u.img
        ? `<span class="upsell__ico" style="overflow:hidden;padding:0"><img src="${u.img}" alt="" style="width:100%;height:100%;object-fit:cover"></span>`
        : u.bg
          ? `<span class="upsell__ico" style="background:${u.bg};color:#fff">${ICONS[u.icon]}</span>`
          : `<span class="upsell__ico ico ${u.cls}">${ICONS[u.icon]}</span>`;
      return `<div class="upsell">${icon}<div><strong>${u.title}</strong><small>${u.sub} · ${money(u.price)}</small></div><button class="upsell__add" data-upsell="${u.classId || u.id}">+ Add</button></div>`;
    }).join("");
    $("#upsells").hidden = pool.length === 0;

    // Card button states
    $$("[data-add]").forEach((b) => {
      const added = inCart.has(b.dataset.add);
      b.classList.toggle("is-added", added);
      b.innerHTML = added ? ICONS.check + " Added" : ICONS.plus + " Register";
    });
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-rm],[data-upsell]");
    if (!t) return;
    if (t.dataset.add) add(t.dataset.add, true);
    if (t.dataset.upsell) add(t.dataset.upsell, false);
    if (t.dataset.inc) { cart.find((i) => i.id === t.dataset.inc).qty++; save(); }
    if (t.dataset.dec) {
      const it = cart.find((i) => i.id === t.dataset.dec);
      it.qty--; if (it.qty < 1) cart = cart.filter((i) => i !== it);
      save();
    }
    if (t.dataset.rm) { cart = cart.filter((i) => i.id !== t.dataset.rm); save(); }
  });
  $("#checkoutBtn").addEventListener("click", () =>
    toast("Demo only: checkout will connect to WooCommerce / Stripe on the live WordPress site.")
  );
  renderCart();

  /* ---------- Header ---------- */
  const header = $("#header"), sticky = $("#stickyCta");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 30);
    sticky.classList.toggle("is-show", y > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    burger.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    nav.classList.toggle("is-open", !open);
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    $(".has-mega").classList.remove("is-open");
    $(".nav__trigger").setAttribute("aria-expanded", "false");
  }));
  const trig = $(".nav__trigger");
  trig.addEventListener("click", () => {
    const li = trig.parentElement;
    const open = li.classList.toggle("is-open");
    trig.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-mega") && window.innerWidth > 1024) {
      $(".has-mega").classList.remove("is-open");
      trig.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Pathway tabs ---------- */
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
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        selectTab(n); n.focus();
      }
    });
  });

  /* ---------- Turning-18 planner ---------- */
  const MILESTONES = [14, 16, 17.5, 18, 21];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  $("#plannerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const m = +$("#p-month").value, yEl = $("#p-year"), y = +yEl.value;
    if (!y || y < 1980 || y > 2026) { yEl.classList.add("is-invalid"); yEl.focus(); return; }
    yEl.classList.remove("is-invalid");
    const now = new Date();
    const age = (now.getFullYear() - y) + (now.getMonth() - m) / 12;
    let nextIdx = -1;
    $$("#timeline li").forEach((li, i) => {
      const a = MILESTONES[i];
      const d = new Date(y, m + Math.round(a * 12), 1);
      li.classList.remove("is-done", "is-now");
      if (age >= a) li.classList.add("is-done");
      else if (nextIdx === -1) { nextIdx = i; li.classList.add("is-now"); }
      let tag = li.querySelector(".tl__when");
      if (!tag) { tag = document.createElement("span"); tag.className = "tl__when"; li.querySelector("strong").appendChild(tag); }
      tag.textContent = MONTHS[d.getMonth()] + " " + d.getFullYear();
    });
    const summary = $("#plannerSummary");
    if (nextIdx === -1) summary.textContent = "Your loved one is past 21. We can help with adult services and DDD planning.";
    else {
      const a = MILESTONES[nextIdx];
      const d = new Date(y, m + Math.round(a * 12), 1);
      const months = Math.max(0, (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth());
      summary.textContent = `Next milestone in about ${months} month${months === 1 ? "" : "s"}. Let's make a plan.`;
    }
  });

  /* ---------- Testimonials ---------- */
  const track = $("#tTrack");
  const step = () => (track.querySelector(".t-card").offsetWidth + 24);
  $("#tNext").addEventListener("click", () => track.scrollBy({ left: step() }));
  $("#tPrev").addEventListener("click", () => track.scrollBy({ left: -step() }));

  /* ---------- Forms ---------- */
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  function simpleEmailForm(id, okMsg) {
    const f = $(id);
    if (!f) return;
    const msg = f.parentElement.querySelector(".form-msg");
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = f.querySelector("input");
      if (!emailOk(inp.value.trim())) { msg.textContent = "Please enter a valid email address."; msg.className = "form-msg err"; inp.classList.add("is-invalid"); inp.focus(); return; }
      inp.classList.remove("is-invalid");
      msg.textContent = okMsg; msg.className = "form-msg ok"; f.reset();
    });
  }
  simpleEmailForm("#waitlist", "You're on the list. We'll email you when DDD services launch.");
  simpleEmailForm("#guideForm", "Thank you! The guide is on its way to your inbox (demo).");
  simpleEmailForm("#newsForm", "Subscribed. Thanks for joining us!");

  const cf = $("#consultForm");
  cf.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = cf.querySelector(".form-msg");
    const name = $("#c-name"), email = $("#c-email");
    const helps = $$('input[name="help"]:checked', cf);
    const errs = [];
    [name, email].forEach((el) => el.classList.remove("is-invalid"));
    if (!name.value.trim()) { errs.push("your name"); name.classList.add("is-invalid"); }
    if (!emailOk(email.value.trim())) { errs.push("a valid email"); email.classList.add("is-invalid"); }
    if (!helps.length) errs.push("what you'd like help with");
    if (errs.length) {
      msg.textContent = "Please add " + errs.join(", ") + ".";
      msg.className = "form-msg err";
      (cf.querySelector(".is-invalid") || cf.querySelector('input[name="help"]')).focus();
      return;
    }
    msg.textContent = `Thank you, ${name.value.trim().split(" ")[0]}! We'll be in touch within 1–2 business days. (Demo form)`;
    msg.className = "form-msg ok";
    cf.reset();
  });

  /* ---------- Accessibility panel ---------- */
  const panel = $("#a11yPanel"), a11yBtn = $("#a11yOpen");
  const A11Y = "cfs-a11y";
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(A11Y)) || {}; } catch (e) { prefs = {}; }
  prefs.size = prefs.size || 100;
  function applyA11y() {
    document.documentElement.style.setProperty("--fs", prefs.size / 100);
    $("#sizeOut").textContent = prefs.size + "%";
    ["contrast", "readable", "motion", "links"].forEach((k) => {
      document.body.classList.toggle("a11y-" + k, !!prefs[k]);
      $(`[data-a11y="${k}"]`).checked = !!prefs[k];
    });
    localStorage.setItem(A11Y, JSON.stringify(prefs));
  }
  function closeA11y() { panel.hidden = true; a11yBtn.setAttribute("aria-expanded", "false"); a11yBtn.focus(); }
  a11yBtn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    a11yBtn.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) $("#a11yClose").focus();
  });
  $("#a11yClose").addEventListener("click", closeA11y);
  $$("[data-size]").forEach((b) => b.addEventListener("click", () => {
    prefs.size = Math.min(140, Math.max(90, prefs.size + 10 * +b.dataset.size));
    applyA11y();
  }));
  $$("[data-a11y]").forEach((c) => c.addEventListener("change", () => { prefs[c.dataset.a11y] = c.checked; applyA11y(); }));
  $("#a11yReset").addEventListener("click", () => { prefs = { size: 100 }; applyA11y(); });
  applyA11y();

  /* ---------- Placeholder note ---------- */
  const note = $("#previewNote"), phBtn = $("#phToggle");
  phBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("show-ph");
    phBtn.setAttribute("aria-pressed", String(on));
    phBtn.textContent = on ? "Hide highlights" : "Highlight placeholders";
  });
  $("#previewClose").addEventListener("click", () => note.classList.add("is-hidden"));

  /* ---------- Reveal & counters ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function countUp(el) {
    const end = +el.dataset.count;
    if (reduce || document.body.classList.contains("a11y-motion")) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        $$("[data-count]", en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
    $$("[data-count]").forEach(countUp);
  }
})();
