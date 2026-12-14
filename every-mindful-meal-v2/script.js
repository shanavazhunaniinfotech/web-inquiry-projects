/* emm · every mindful moment — homepage concept, version B */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const money = n => "$" + n.toLocaleString("en-US");

  /* ---------- Data: real treatments & prices from her current site ---------- */
  const T = [
    { id: "abhyanga", name: "Full Body Abhyanga", cat: "massage", min: 75, price: 140, img: "img/abhyanga-oil.webp", tag: "Most loved",
      desc: "A traditional Ayurvedic massage with warm herbal oil and long, rhythmic strokes. An unhurried way to settle in and let your whole body rest." },
    { id: "reiki", name: "Reiki & Guided Meditation", cat: "energy", min: 60, price: 90, img: "img/reiki.webp",
      desc: "Begin with a guided meditation to settle in and set an intention, then rest into a gentle reiki session. A quiet hour to breathe and reconnect." },
    { id: "fourhands", name: "Four-Hands Abhyanga", cat: "massage", min: 75, price: 240, img: "img/four-hands.webp", tag: "Signature", note: "Please book at least 1 week ahead",
      desc: "Nikki and Sierra Dobson, intuitive healer and reiki master, work in sync with warm oil and flowing strokes. The shared rhythm leaves you completely supported." },
    { id: "soundbowls", name: "Abhyanga, Reiki & Live Sound Bowls", cat: "energy", min: 80, price: 260, img: "img/sound-bowl.webp", tag: "Full retreat", note: "Please book at least 1 week ahead",
      desc: "A luxurious warm-oil Abhyanga while Tina, The Graceful Warrior, plays live sound bowls, with reiki from both. Space to slow down, let go and feel deeply cared for." },
    { id: "fascia", name: "Fascia Release", cat: "massage", min: 60, price: 125, img: "img/fascia.webp",
      desc: "Slow, sustained pressure into the connective tissue, easing stiffness. Firmer than Abhyanga, with little or no oil." },
    { id: "pada", name: "Warm Oil Padabhyanga", cat: "massage", min: 45, price: 70, img: "img/foot-ritual.webp", tag: "Lovely add-on", soft: true,
      desc: "A warm soak, then oil worked into the feet and lower legs with attention to the marma points." },
    { id: "sinus", name: "Sinus Relief", cat: "massage", min: 45, price: 85, img: "img/sinus.webp",
      desc: "Gentle steam, warm compresses and pressure-point massage of the face, head and neck to ease seasonal congestion." },
    { id: "consult-online", name: "Health Consultation & Meal Plan", sub: "Online · Google Meet · + 7 days support", cat: "food", min: 60, price: 200, img: "img/meal-bowl-2.webp", full: true,
      desc: "An unhurried hour about your health, digestion, sleep and energy, then 7 days of follow-up calls and messages with a personal meal plan, recipes and grocery guides." },
    { id: "consult-person", name: "Health Consultation & Meal Plan", sub: "In person · Fairfield · + 7 days support", cat: "food", min: 60, price: 220, img: "img/meal-bowl.webp", full: true,
      desc: "The same unhurried hour, in person at the studio, with a week of follow-up support, a personal meal plan, recipes and grocery guides." }
  ];
  /* Proposed “take the ritual home” products (concept, prices to confirm) */
  const P = [
    { id: "oil", name: "Warm Abhyanga Body Oil", meta: "100 ml · daily self-massage", price: 38, img: "img/oil-drop.webp" },
    { id: "tea", name: "Digestive CCF Tea", meta: "Cumin, coriander & fennel", price: 18, img: "img/tea.webp" },
    { id: "kitchari", name: "Kitchari Spice Kit", meta: "Recipe card included", price: 24, img: "img/spices.webp" }
  ];
  const byId = id => T.find(t => t.id === id) || P.find(p => p.id === id);
  const PAIRS = {
    abhyanga: [["pada", "Make it a full 2-hour retreat"], ["sinus", "Clear your head as well as your body"]],
    fourhands: [["pada", "Finish with warm-oil feet"]],
    soundbowls: [["pada", "Finish with warm-oil feet"]],
    reiki: [["abhyanga", "Deepen the calm with warm oil"], ["pada", "Grounding for a busy mind"]],
    fascia: [["pada", "Soothe tired legs and feet"], ["abhyanga", "Follow firm work with softness"]],
    pada: [["abhyanga", "Treat the whole body"], ["reiki", "Rest the mind too"]],
    sinus: [["pada", "Warm feet, clear head"], ["reiki", "Rest the mind too"]],
    "consult-online": [["abhyanga", "Begin your reset in the body"]],
    "consult-person": [["abhyanga", "Begin your reset in the body"]]
  };

  /* ---------- State ---------- */
  const KEY = "emm-visit-b";
  let state = { items: [], pay: "deposit", day: null, time: null };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.items)) state = Object.assign(state, s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  /* ---------- Ritual cards ---------- */
  const SHORT = {
    abhyanga: "Warm herbal oil and long, rhythmic strokes. An unhurried way to let your whole body rest.",
    reiki: "A guided meditation to settle in, then gentle reiki. A quiet hour to breathe and reconnect.",
    fourhands: "Nikki and Sierra Dobson work in sync with warm oil and flowing strokes. Completely supported.",
    soundbowls: "Warm-oil Abhyanga with live sound bowls from Tina, The Graceful Warrior, and reiki from both.",
    fascia: "Slow, sustained pressure into connective tissue to ease stiffness. Firmer, with little oil.",
    pada: "A warm soak, then oil worked into feet and lower legs with attention to the marma points.",
    sinus: "Steam, warm compresses and pressure points for face, head and neck to ease congestion.",
    "consult-online": "An hour on health, digestion, sleep and energy, then 7 days of support and a personal meal plan.",
    "consult-person": "The same unhurried hour in person at the studio, with a week of support and your meal plan."
  };
  const cardsEl = $("#cards");
  cardsEl.innerHTML = T.map(t => `
    <article class="card" data-cat="${t.cat}">
      <div class="card__img"><img src="${t.img}" alt="${t.name}" loading="lazy">
        ${t.tag ? `<div class="card__tags"><span class="tag${t.soft ? " tg--soft" : ""}">${t.tag}</span></div>` : ""}
        <span class="card__min">${t.min} min</span></div>
      <div class="card__body">
        <h3>${t.name}</h3>
        ${t.sub ? `<p class="card__sub">${t.sub.split(" · ").slice(0, 2).join(" · ")}</p>` : ""}
        <p>${SHORT[t.id]}</p>
        ${t.note ? `<p class="card__note">${t.note}</p>` : ""}
        <div class="card__foot">
          <span class="card__price">${money(t.price)}<small>${t.full ? "paid in full" : "$25 deposit holds it"}</small></span>
          <button class="card__add" type="button" data-add="${t.id}" aria-label="Add ${t.name} to your visit">Add <span aria-hidden="true">+</span></button>
        </div>
      </div>
    </article>`).join("");

  const tabs = $(".tabs"), ink = $(".tabs__ink");
  const moveInk = () => { const on = $('[aria-selected="true"]', tabs); if (!on) return; ink.style.width = on.offsetWidth + "px"; ink.style.transform = `translateX(${on.offsetLeft}px)`; };
  $$("[data-filter]", tabs).forEach(b => b.addEventListener("click", () => {
    $$("[data-filter]", tabs).forEach(x => x.setAttribute("aria-selected", x === b)); moveInk();
    const f = b.dataset.filter;
    $$(".card", cardsEl).forEach(c => c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f));
    cardsEl.scrollLeft = 0;
    if (window.gsap && !reduce) gsap.fromTo($$(".card:not(.is-hidden)", cardsEl), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .7, ease: "expo.out" });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));
  addEventListener("resize", moveInk); setTimeout(moveInk, 60); document.fonts && document.fonts.ready.then(moveInk);

  /* ---------- Quick book (hero) ---------- */
  let qb = "abhyanga";
  $$("[data-qb]").forEach(b => b.addEventListener("click", () => { qb = b.dataset.qb; $$("[data-qb]").forEach(x => x.setAttribute("aria-checked", x === b)); }));
  $("[data-qb-go]").addEventListener("click", () => { add(qb, { silent: true }); openCart(); });

  /* ---------- Cart ---------- */
  const cart = $("#cart"), scrim = $(".scrim");
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-on"));
    cart.classList.add("is-open"); cart.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; if (window.__lenis) window.__lenis.stop();
    setTimeout(() => $(".cart__x", cart).focus({ preventScroll: true }), 150);
  }
  function closeCart() {
    scrim.classList.remove("is-on"); setTimeout(() => (scrim.hidden = true), 450);
    cart.classList.remove("is-open"); cart.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$("[data-open-cart]").forEach(b => b.addEventListener("click", openCart));
  $$("[data-close-cart]").forEach(b => b.addEventListener("click", () => {
    if (b.hasAttribute("data-reset")) { state.items = []; state.day = state.time = null; save(); render(); step(1); }
    closeCart();
  }));
  document.addEventListener("keydown", e => {
    if (!cart.classList.contains("is-open")) return;
    if (e.key === "Escape") closeCart();
    if (e.key === "Tab") {
      const f = $$("button:not([disabled]),input,select,textarea,a[href]", cart).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function add(id, opts = {}) {
    const ex = state.items.find(i => i.id === id);
    const isProduct = P.some(p => p.id === id) || id.startsWith("gift-");
    if (ex) { if (isProduct) ex.qty++; else { if (!opts.silent) { toast("Already in your visit"); if (!opts.stay) openCart(); } return; } }
    else state.items.push({ id, qty: 1 });
    if (id === "consult-online") state.items = state.items.filter(i => i.id !== "consult-person");
    if (id === "consult-person") state.items = state.items.filter(i => i.id !== "consult-online");
    save(); render();
    const vb = $(".bag"); vb.classList.remove("bump"); void vb.offsetWidth; vb.classList.add("bump");
    if (opts.silent) return;
    if (!opts.stay) openCart(); else toast("Added to your visit");
  }
  const remove = id => { state.items = state.items.filter(i => i.id !== id); save(); render(); };
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]");
    if (a) { e.preventDefault(); add(a.dataset.add, { stay: !!a.closest(".cart") }); }
  });

  function info(i) {
    if (i.id.startsWith("gift-")) return { name: "emm Gift Card", sub: "Sent by email with your note", price: +i.id.split("-")[1], img: "img/logo.png", logo: true, gift: true, min: 0 };
    const t = byId(i.id); if (!t) return null;
    return { name: t.name, sub: t.min ? `${t.min} min${t.sub ? " · " + t.sub.split(" · ")[0] : ""}` : t.meta, price: t.price, img: t.img, product: !t.min, min: t.min || 0, full: !!t.full };
  }

  function render() {
    const items = state.items.map(i => Object.assign({ id: i.id, qty: i.qty }, info(i))).filter(x => x.name);
    const count = items.reduce((n, i) => n + i.qty, 0);
    $("[data-count]").textContent = count;
    $(".bag").classList.toggle("has", count > 0);

    $("[data-items]").innerHTML = items.map(i => `
      <li class="citem">
        <img src="${i.img}" alt="" class="${i.logo ? "logo" : ""}" width="64" height="64">
        <div><strong>${i.name}</strong><span>${i.sub}</span>
          ${i.product || i.gift ? `<div class="qty"><button type="button" data-q="-1" data-id="${i.id}" aria-label="Decrease">−</button><span>${i.qty}</span><button type="button" data-q="1" data-id="${i.id}" aria-label="Increase">+</button></div>` : ""}
        </div>
        <div class="citem__r"><span class="citem__price">${money(i.price * i.qty)}</span><button type="button" class="citem__rm" data-rm="${i.id}">Remove</button></div>
      </li>`).join("");
    $("[data-empty]").hidden = items.length > 0;

    const mins = items.reduce((n, i) => n + i.min, 0);
    $("[data-meter-fill]").style.width = Math.min(100, mins / 120 * 100) + "%";
    $("[data-meter-min]").textContent = mins + " min";
    const hasPada = state.items.some(i => i.id === "pada");
    $("[data-meter-title]").textContent = mins >= 120 ? "A full 2-hour retreat ✺" : mins ? `${mins} minutes just for you` : "Your retreat";
    $("[data-meter-txt]").textContent = !mins ? "Add a ritual to begin"
      : mins >= 120 ? "Beautiful. Nothing else to do but arrive."
      : (!hasPada && 120 - mins <= 45) ? "Add the 45-min foot ritual for a full 2 hours"
      : `${120 - mins} min from a full 2-hour retreat`;

    const inCart = new Set(state.items.map(i => i.id));
    const seen = new Set(), ups = [];
    state.items.forEach(i => (PAIRS[i.id] || []).forEach(([id, why]) => { if (!inCart.has(id) && !seen.has(id)) { seen.add(id); ups.push([id, why]); } }));
    if (!items.length) ups.push(["pada", "Our gentlest, most affordable ritual"], ["reiki", "A quiet hour for a busy mind"]);
    $("[data-upsell]").innerHTML = ups.slice(0, 2).map(([id, why]) => { const t = byId(id); return `
      <div class="ucard"><img src="${t.img}" alt="" width="56" height="56">
        <div><strong>${t.name}</strong><span>${t.min} min · ${money(t.price)}</span><span class="why">${why}</span></div>
        <button type="button" data-add="${id}">+ Add</button></div>`; }).join("");
    $("[data-upsell-wrap]").hidden = !ups.length;

    $("[data-home]").innerHTML = P.map(p => `
      <div class="pcard"><img src="${p.img}" alt="" loading="lazy">
        <div><strong>${p.name}</strong><span>${p.meta}</span><b>${money(p.price)}</b>
        <button type="button" data-add="${p.id}">${inCart.has(p.id) ? "Add another" : "Add"}</button></div></div>`).join("");

    const total = items.reduce((n, i) => n + i.price * i.qty, 0);
    const depositable = items.some(i => i.min && !i.full);
    const fullNow = items.filter(i => !i.min || i.full).reduce((n, i) => n + i.price * i.qty, 0);
    const pay = depositable ? state.pay : "full";
    $$("[data-pay-opt]").forEach(b => { b.setAttribute("aria-checked", b.dataset.payOpt === pay); if (b.dataset.payOpt === "deposit") b.disabled = !depositable; });
    const due = pay === "full" ? total : fullNow + 25;
    $("[data-total]").textContent = money(total);
    $("[data-due]").textContent = money(due);
    $("[data-due-2]").textContent = money(due);
    $("[data-bal]").textContent = money(total - due);
    $("[data-bal-row]").hidden = total - due <= 0;
    $("[data-foot]").style.display = items.length ? "" : "none";
    $("[data-mini-sum]").innerHTML = `<span>${items.length} item${items.length === 1 ? "" : "s"}${mins ? " · " + mins + " min" : ""}</span><span>Due today <b>${money(due)}</b></span>`;

    $$(".card__add").forEach(b => { const on = inCart.has(b.dataset.add); b.classList.toggle("is-added", on); b.innerHTML = on ? "✓ Added" : `Add <span aria-hidden="true">+</span>`; });

    const sc = $("[data-sticky-cta]");
    if (count) { sc.textContent = `Your visit (${count}) →`; sc.setAttribute("href", "#cart"); sc.onclick = e => { e.preventDefault(); e.stopPropagation(); openCart(); }; }
    else { sc.textContent = "Book a ritual"; sc.setAttribute("href", "#rituals"); sc.onclick = null; }
  }

  $("[data-items]").addEventListener("click", e => {
    const rm = e.target.closest("[data-rm]"); if (rm) return remove(rm.dataset.rm);
    const q = e.target.closest("[data-q]");
    if (q) { const it = state.items.find(i => i.id === q.dataset.id); if (!it) return; it.qty += +q.dataset.q; if (it.qty < 1) return remove(it.id); save(); render(); }
  });
  $$("[data-pay-opt]").forEach(b => b.addEventListener("click", () => { if (b.disabled) return; state.pay = b.dataset.payOpt; save(); render(); }));
  $("[data-is-gift]").addEventListener("change", e => ($("[data-gift-note]").hidden = !e.target.checked));

  /* steps */
  function step(n) {
    $$(".cart__panel").forEach(p => p.classList.toggle("is-active", p.dataset.panel == n));
    $$("[data-stepdot]").forEach(d => d.classList.toggle("on", +d.dataset.stepdot <= n));
    $("[data-progbar]").style.width = (n * 33.34) + "%";
    const sc = $(".cart__panel.is-active .cart__scroll"); if (sc) sc.scrollTop = 0;
  }
  $$("[data-to-step]").forEach(b => b.addEventListener("click", () => {
    const n = +b.dataset.toStep;
    if (n === 2 && !state.items.length) return toast("Add a ritual first");
    if (n === 2) buildDays();
    step(n);
  }));
  function buildDays() {
    const wrap = $("[data-days]"), d0 = new Date(), out = [];
    for (let i = 1; out.length < 12 && i < 30; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); if (d.getDay() !== 0) out.push(d); }
    wrap.innerHTML = out.map((d, i) => `<button type="button" aria-pressed="${i === 0}" data-day="${d.toDateString()}"><small>${d.toLocaleDateString("en-US", { weekday: "short" })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString("en-US", { month: "short" })}</small></button>`).join("");
    state.day = out[0].toDateString();
    $$("button", wrap).forEach(b => b.addEventListener("click", () => { $$("button", wrap).forEach(x => x.setAttribute("aria-pressed", x === b)); state.day = b.dataset.day; buildTimes(); }));
    buildTimes();
  }
  function buildTimes() {
    const slots = ["9:00 am", "10:30 am", "12:00 pm", "1:30 pm", "3:00 pm", "4:30 pm"];
    const seed = state.day ? new Date(state.day).getDate() : 0;
    $("[data-times]").innerHTML = slots.map((s, i) => `<button type="button" aria-pressed="false" ${((i + seed) % 4 === 0) ? "disabled" : ""}>${s}</button>`).join("");
    state.time = null;
    $$("[data-times] button").forEach(b => b.addEventListener("click", () => { $$("[data-times] button").forEach(x => x.setAttribute("aria-pressed", x === b)); state.time = b.textContent; }));
  }
  const validEmail = v => /^\S+@\S+\.\S+$/.test(v);
  function check(form) {
    let ok = true;
    $$("[required]", form).forEach(i => { const bad = !i.value.trim() || (i.type === "email" && !validEmail(i.value)); i.classList.toggle("err", bad); if (bad) ok = false; });
    return ok;
  }
  $("[data-request]").addEventListener("click", () => {
    if (!state.time) return toast("Pick a time that suits you");
    const f = $("[data-details]"); if (!check(f)) return toast("Please add your name and email");
    const first = $("input[name=first]", f).value.trim();
    $("[data-done-txt]").textContent = `Thank you, ${first}. You asked for ${new Date(state.day).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at ${state.time}. Nikki will personally confirm within 12 hours, and your confirmation will include the studio address.`;
    step(3);
  });

  /* ---------- Ritual match (live) ---------- */
  const WHY = {
    abhyanga: "Long, rhythmic strokes with warm herbal oil to settle a tight, busy body. The perfect first ritual.",
    fascia: "Slow, sustained pressure melts deep stiffness. Firmer than Abhyanga, for bodies that hold tension.",
    pada: "A warm soak and oil worked into feet and legs. Grounding, and perfect when time is short.",
    reiki: "A guided meditation, then gentle reiki. Made for minds that can't switch off.",
    sinus: "Steam, warm compresses and pressure points to help you breathe easy again.",
    fourhands: "Two practitioners moving in sync. The most supported you will ever feel.",
    soundbowls: "Warm oil, reiki and live sound bowls. The full retreat, for when you need to let go completely.",
    "consult-online": "An hour on your health, digestion, sleep and energy, then a week of support with a meal plan made just for you."
  };
  const TIMES = ["45 minutes", "60 minutes", "75 minutes", "80+ minutes"];
  const m = { feel: "tight", time: 2, with: "solo" };
  let pick = "abhyanga";
  const resEl = $(".res"), range = $("[data-time]");
  function compute() {
    const { feel, time, with: w } = m;
    if (w === "four") return "fourhands";
    if (w === "sound") return "soundbowls";
    if (feel === "food") return "consult-online";
    if (feel === "stuffy") return "sinus";
    if (feel === "wired") return time === 0 ? "pada" : "reiki";
    return time === 0 ? "pada" : time === 1 ? "fascia" : "abhyanga";
  }
  function showMatch(animate) {
    const next = compute(); const r = byId(next);
    const paint = () => {
      pick = next;
      $("[data-r-img]").src = r.img; $("[data-r-name]").textContent = r.name;
      $("[data-r-meta]").textContent = `${r.min} min · ${money(r.price)}${r.sub ? " · online" : ""}`;
      $("[data-r-why]").textContent = WHY[next];
      $("[data-r-add]").textContent = `Add to my visit · ${money(r.price)}`;
    };
    if (!animate || next === pick) return paint();
    resEl.classList.add("swap"); setTimeout(() => { paint(); requestAnimationFrame(() => resEl.classList.remove("swap")); }, 280);
  }
  $$("[data-mq]").forEach(g => $$("button", g).forEach(b => b.addEventListener("click", () => {
    $$("button", g).forEach(x => x.setAttribute("aria-pressed", x === b)); m[g.dataset.mq] = b.dataset.v; showMatch(true);
  })));
  const setRange = () => { m.time = +range.value; range.style.setProperty("--p", (m.time / 3 * 100) + "%"); $("[data-time-out]").textContent = TIMES[m.time]; };
  range.addEventListener("input", () => { setRange(); showMatch(true); });
  setRange(); showMatch(false);
  $("[data-r-add]").addEventListener("click", () => add(pick));

  /* ---------- Consultation + gift ---------- */
  let mode = "consult-online";
  $$("[data-mode]").forEach(b => b.addEventListener("click", () => {
    mode = b.dataset.mode; $$("[data-mode]").forEach(x => x.setAttribute("aria-checked", x === b));
    $("[data-mode-price]").textContent = money(byId(mode).price);
  }));
  $("[data-add-mode]").addEventListener("click", () => add(mode));
  let gamt = 140;
  $$("[data-amt]").forEach(b => b.addEventListener("click", () => {
    gamt = +b.dataset.amt; $$("[data-amt]").forEach(x => x.setAttribute("aria-checked", x === b));
    $("[data-gift-amt]").textContent = money(gamt); $("[data-gift-for]").textContent = b.dataset.for;
    if (window.gsap && !reduce) gsap.fromTo("[data-gift-amt]", { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: "power3.out" });
  }));
  $("[data-add-gift]").addEventListener("click", () => add("gift-" + gamt));

  /* ---------- Dialog + demo forms ---------- */
  $$("[data-open-dialog]").forEach(b => b.addEventListener("click", () => { const d = document.getElementById(b.dataset.openDialog); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }));
  $$("[data-close-dialog]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
  $$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));
  $$("[data-demo-form]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault(); if (!check(f)) return toast("Please check the highlighted fields");
    $(".form-ok", f).hidden = false; $("button[type=submit]", f).disabled = true;
  }));

  /* ---------- Toast ---------- */
  let tt; function toast(msg) { const t = $("[data-toast]"); t.textContent = msg; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2200); }

  /* ---------- Nav, menu, sticky ---------- */
  const nav = $("#nav"), sticky = $("[data-sticky]"), hero = $(".hero");
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 30);
    nav.classList.toggle("is-hidden", y > 600 && y > lastY + 4 && mnav.hidden);
    if (y < lastY - 4 || y < 600) nav.classList.remove("is-hidden");
    lastY = y;
    const past = y > hero.offsetTop + hero.offsetHeight * .6;
    const nearEnd = y + innerHeight > document.documentElement.scrollHeight - 200;
    sticky.classList.toggle("is-on", past && !nearEnd);
  };
  const burger = $(".burger"), mnav = $("#mnav");
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const setMenu = open => { burger.setAttribute("aria-expanded", open); mnav.hidden = !open; nav.classList.remove("is-hidden"); document.body.style.overflow = open ? "hidden" : ""; if (window.__lenis) open ? __lenis.stop() : __lenis.start(); };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", mnav).forEach(a => a.addEventListener("click", () => setMenu(false)));
  const navLinks = $$(".nav__links a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("is-on", a.getAttribute("href") === "#" + en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    ["rituals", "match", "meals", "nikki", "gatherings"].forEach(id => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
  $$("[data-year]").forEach(e => (e.textContent = new Date().getFullYear()));

  /* ---------- CRO notes (?notes=1) ---------- */
  const NOTES = {
    hero: ["Hero · booking above the fold", "A clear promise in six words, then who, what and where in one line. The Quick book card lets a returning or decided visitor pick a ritual and reach a time slot in two taps, without scrolling. The primary button books; the second helps undecided visitors. Price, deposit and the 12-hour personal confirmation sit right under the buttons to remove the main booking worries early. Her own icons (Jaipur, private 1:1, warm oils, coaching) form the trust bar beneath."],
    bento: ["The emm difference", "A modern bento grid shows in one glance why emm is different from a spa: private 1:1, Jaipur training, her philosophy and the food side. The biggest tile is her most loved ritual with a one-tap add, and the full-width bar sends unsure visitors to the matcher."],
    rituals: ["Ritual menu", "Every treatment as a clean card with photo, time, price and an Add button, so people can compare and choose without reading a wall of text. Tabs filter by need. On mobile the cards swipe sideways, which keeps the page short. The deposit and cancellation reassurance sits right under the cards."],
    match: ["Ritual match", "A live recommender instead of a quiz: every tap or slider move instantly updates the suggestion, which feels playful and takes the pressure off choosing. It covers all signature rituals and the consultation, and adds the match in one click."],
    meals: ["Mindful meals", "The coaching side ('Every Mindful Meal') gets a pricing-table layout everyone understands. The consultation has a real price and an online / in-person switch; the 6-week program is highlighted as 'Most complete' to anchor value. Programs lead to a free intro call, a low-commitment next step."],
    journey: ["How your visit works", "Booking into someone's home can feel uncertain. Four steps light up as you scroll and answer 'what happens after I pay?', with the 12-hour personal confirmation front and centre."],
    nikki: ["Meet Nikki", "People book a person, not a service. Her Jaipur photo, the studio, three quick facts and her own words build trust right before the reviews, ending with a soft 'Book a moment with me'."],
    reviews: ["Reviews", "Two gently moving rows of reviews feel abundant without taking much space. These are SAMPLE reviews for layout only; her real Google reviews go here."],
    duo: ["Gatherings & gift cards", "Two higher-value offers side by side. Gatherings open a short enquiry form in a pop-up, so planners never leave the page. Gift cards are a proposed new revenue stream, with amounts that match real treatments."],
    faq: ["Policies & FAQ", "Her clear, kind policies become four small cards next to the questions that usually stop someone from booking, with a direct 'Message Nikki' link for anything else."],
    final: ["Final call to action", "A calm, image-led last booking moment, plus her existing free info packet as an email capture for visitors who aren't ready yet."]
  };
  if (new URLSearchParams(location.search).get("notes") === "1") {
    $$("[data-note]").forEach(sec => {
      const n = NOTES[sec.dataset.note]; if (!n) return;
      const d = document.createElement("div"); d.className = "cro-note"; d.innerHTML = `<b>Why this section · ${n[0]}</b><p>${n[1]}</p>`;
      if (sec.classList.contains("hero")) $(".hero__grid", sec).before(d); else sec.parentNode.insertBefore(d, sec);
    });
    const tg = document.createElement("button"); tg.className = "notes-toggle"; tg.type = "button"; tg.textContent = "Hide layout notes";
    tg.addEventListener("click", () => { const off = document.body.classList.toggle("notes-off"); tg.textContent = off ? "Show layout notes" : "Hide layout notes"; });
    document.body.appendChild(tg);
  }

  render(); step(1);

  /* ---------- Motion ---------- */
  function motion() {
    if (reduce || !window.gsap || !window.ScrollTrigger) { document.documentElement.classList.add("no-motion"); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      document.addEventListener("click", e => {
        const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
        const id = a.getAttribute("href"); if (id.length < 2) return; const el = $(id); if (!el) return;
        e.preventDefault(); lenis.scrollTo(id === "#top" ? 0 : el, { offset: -90, duration: 1.3 });
      });
    }

    // hero intro
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(".hero__title .ln > span", { yPercent: 110, duration: 1.4, stagger: .1 })
      .from(".pill-live, .hero__lead, .hero__ctas, .hero__proof li", { y: 24, opacity: 0, duration: 1.1, stagger: .07 }, .3)
      .from(".hero__img", { clipPath: "inset(100% 0 0 0 round 220px 220px 28px 28px)", duration: 1.6, ease: "expo.inOut" }, 0)
      .from(".hero__img img", { scale: 1.4, duration: 2, ease: "expo.out" }, .3)
      .from(".qbook", { x: -40, opacity: 0, duration: 1.2 }, .9)
      .from(".hero__chip", { y: -20, opacity: 0, duration: 1 }, 1.05)
      .from(".hero__seal", { scale: 0, rotate: -90, duration: 1.2 }, 1.1)
      .from(".trust li", { y: 20, opacity: 0, stagger: .07, duration: 1 }, 1);

    gsap.to(".hero__img img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // generic reveals
    ScrollTrigger.batch("[data-reveal]", { start: "top 88%", once: true, onEnter: b => gsap.to(b, { y: 0, opacity: 1, stagger: .08, duration: 1.1, ease: "expo.out" }) });
    const rv = $$(".sec .eyebrow, .sec .h2, .sec .lead, .tabs, .assure-line, .score, .meals__collage, .faq__side .pols, .acc details, .facts li, .nikki__sign, .final__card, .journey__side .btn, .nikki__copy > .btn")
      .filter(el => !el.closest(".hero") && !el.closest("[data-reveal]") && !el.closest(".final__card .packet"));
    const uniq = rv.filter(el => !rv.some(o => o !== el && o.contains(el)));
    uniq.forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
    ScrollTrigger.batch(".card", { start: "top 92%", once: true, onEnter: b => gsap.from(b, { y: 50, opacity: 0, stagger: .08, duration: 1.1, ease: "expo.out", clearProps: "transform,opacity" }) });

    // match box scale in
    gsap.from(".match__box", { scale: .94, borderRadius: 80, ease: "none", scrollTrigger: { trigger: ".match", start: "top bottom", end: "top 30%", scrub: true } });
    gsap.matchMedia().add("(min-width: 961px)", () => {
      gsap.from(".mc--1", { y: 60, rotate: -3, ease: "none", scrollTrigger: { trigger: ".meals", start: "top bottom", end: "top 20%", scrub: true } });
      gsap.from(".mc--2", { y: 120, rotate: 4, ease: "none", scrollTrigger: { trigger: ".meals", start: "top bottom", end: "top 20%", scrub: true } });
      gsap.from(".nikki__small", { y: 80, ease: "none", scrollTrigger: { trigger: ".nikki", start: "top bottom", end: "center center", scrub: true } });
    });

    // journey line + steps
    gsap.to(".steps__line i", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".steps", start: "top 65%", end: "bottom 65%", scrub: true } });
    $$(".stp").forEach(s => ScrollTrigger.create({ trigger: s, start: "top 66%", onEnter: () => s.classList.add("on"), onLeaveBack: () => s.classList.remove("on") }));

    // parallax
    $$("[data-parallax]").forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
    gsap.from(".foot__word", { yPercent: 50, opacity: 0, ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true } });

    ScrollTrigger.refresh();
  }

  /* ---------- Pointer niceties ---------- */
  function pointer() {
    if (!fine || reduce) return;
    $$(".magnetic").forEach(mg => {
      mg.addEventListener("pointermove", e => { const r = mg.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; mg.style.transform = `translate(${x * .2}px,${y * .3}px)`; });
      mg.addEventListener("pointerleave", () => { mg.style.transform = ""; });
    });
    const card = $("[data-tilt]"), stage = card.parentElement;
    stage.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(); const px = Math.max(-.5, Math.min(.5, (e.clientX - r.left) / r.width - .5)), py = Math.max(-.5, Math.min(.5, (e.clientY - r.top) / r.height - .5));
      card.style.setProperty("--rx", (-py * 16) + "deg"); card.style.setProperty("--ry", (px * 22) + "deg");
      card.style.setProperty("--mx", (px + .5) * 100 + "%"); card.style.setProperty("--my", (py + .5) * 100 + "%");
    });
    stage.addEventListener("pointerleave", () => { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); });
  }

  const start = () => { motion(); pointer(); };
  if (document.readyState === "complete") start(); else addEventListener("load", start);
  setTimeout(() => { if (!window.gsap) document.documentElement.classList.add("no-motion"); }, 5000);
})();
