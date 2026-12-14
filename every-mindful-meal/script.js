/* emm · every mindful moment — homepage concept v2 */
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
  const KEY = "emm-visit-v2";
  let state = { items: [], pay: "deposit", day: null, time: null };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.items)) state = Object.assign(state, s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  /* ---------- Ritual menu ---------- */
  const menu = $("#menu");
  menu.innerHTML = T.map((t, i) => `
    <li class="ritual" data-cat="${t.cat}" data-img="${t.img}">
      <div class="ritual__row">
        <button class="ritual__head" type="button" aria-expanded="false" aria-controls="rb-${t.id}">
          <span class="ritual__n">${String(i + 1).padStart(2, "0")}</span>
          <span class="ritual__name">${t.name}${t.tag ? ` <span class="tg${t.soft ? " tg--soft" : ""}">${t.tag}</span>` : ""}${t.sub ? `<small>${t.sub}</small>` : ""}</span>
          <span class="ritual__min">${t.min} min</span>
          <span class="ritual__price">${money(t.price)}</span>
        </button>
        <button class="ritual__add" type="button" data-add="${t.id}" aria-label="Add ${t.name} to your visit">+</button>
      </div>
      <div class="ritual__body" id="rb-${t.id}"><div class="ritual__inner"><div class="ritual__content">
        <img src="${t.img}" alt="" loading="lazy">
        <div>
          <p>${t.desc}</p>
          ${t.note ? `<p class="ritual__note">${t.note}</p>` : ""}
          <p class="micro">${t.min} min · ${t.full ? "paid in full when you book" : "$25 deposit holds your time"}</p>
          <div class="ritual__actions"><button type="button" class="btn btn--dark btn--sm" data-add="${t.id}">Add to my visit · ${money(t.price)}</button></div>
        </div>
      </div></div></div>
    </li>`).join("");

  $$(".ritual__head", menu).forEach(h => h.addEventListener("click", () => {
    const li = h.closest(".ritual"); const open = !li.classList.contains("is-open");
    $$(".ritual.is-open", menu).forEach(o => { if (o !== li) { o.classList.remove("is-open"); $(".ritual__head", o).setAttribute("aria-expanded", "false"); } });
    li.classList.toggle("is-open", open); h.setAttribute("aria-expanded", open);
    setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 650);
  }));
  $$(".chips button").forEach(b => b.addEventListener("click", () => {
    $$(".chips button").forEach(x => x.setAttribute("aria-selected", x === b));
    const f = b.dataset.filter;
    $$(".ritual", menu).forEach(r => { r.classList.toggle("is-hidden", f !== "all" && r.dataset.cat !== f); r.style.opacity = 1; r.style.transform = "none"; });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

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
    if (ex) { if (isProduct) ex.qty++; else { toast("Already in your visit"); if (!opts.stay) openCart(); return; } }
    else state.items.push({ id, qty: 1 });
    if (id === "consult-online") state.items = state.items.filter(i => i.id !== "consult-person");
    if (id === "consult-person") state.items = state.items.filter(i => i.id !== "consult-online");
    save(); render();
    const vb = $(".visit-btn"); vb.classList.remove("bump"); void vb.offsetWidth; vb.classList.add("bump");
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
    $(".visit-btn").classList.toggle("has", count > 0);

    $("[data-items]").innerHTML = items.map(i => `
      <li class="citem">
        <img src="${i.img}" alt="" class="${i.logo ? "logo" : ""}" width="70" height="70">
        <div><strong>${i.name}</strong><span>${i.sub}</span>
          ${i.product || i.gift ? `<div class="qty"><button type="button" data-q="-1" data-id="${i.id}" aria-label="Decrease">−</button><span>${i.qty}</span><button type="button" data-q="1" data-id="${i.id}" aria-label="Increase">+</button></div>` : ""}
        </div>
        <div class="citem__r"><span class="citem__price">${money(i.price * i.qty)}</span><button type="button" class="citem__rm" data-rm="${i.id}">Remove</button></div>
      </li>`).join("");
    $("[data-empty]").hidden = items.length > 0;

    const mins = items.reduce((n, i) => n + i.min, 0);
    const pct = Math.min(1, mins / 120);
    $("[data-meter-ring]").style.strokeDashoffset = 119.4 * (1 - pct);
    $("[data-meter-min]").textContent = mins + "′";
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
      <div class="ucard"><img src="${t.img}" alt="" width="60" height="60">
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

    $$(".ritual__add").forEach(b => { const on = inCart.has(b.dataset.add); b.classList.toggle("is-added", on); b.textContent = on ? "✓" : "+"; });
    $$(".ritual__actions [data-add]").forEach(b => { const t = byId(b.dataset.add); b.textContent = inCart.has(t.id) ? "✓ In your visit" : `Add to my visit · ${money(t.price)}`; });

    const sc = $("[data-sticky-cta]");
    if (count) { sc.textContent = `Your visit (${count}) →`; sc.setAttribute("href", "#cart"); sc.onclick = e => { e.preventDefault(); e.stopPropagation(); openCart(); }; }
    else { sc.textContent = "Book a visit"; sc.setAttribute("href", "#rituals"); sc.onclick = null; }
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

  /* ---------- Finder ---------- */
  const ans = {}; let pick = "abhyanga";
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
  function showQ(q) {
    $$(".qstep").forEach(s => s.classList.toggle("is-active", s.dataset.q == q));
    const n = q === "result" ? 3 : q;
    $$("[data-qdot]").forEach(d => d.classList.toggle("on", +d.dataset.qdot <= n));
  }
  $$(".qstep:not(.qresult) .qopts button").forEach(b => b.addEventListener("click", () => {
    const q = +b.closest(".qstep").dataset.q; ans[q] = b.dataset.v;
    if (q < 3) return showQ(q + 1);
    const [a, t, c] = [ans[1], ans[2], ans[3]];
    if (c === "four") pick = "fourhands";
    else if (c === "sound") pick = "soundbowls";
    else if (a === "food") pick = "consult-online";
    else if (a === "stuffy") pick = "sinus";
    else if (a === "wired") pick = t === "short" ? "pada" : "reiki";
    else pick = t === "short" ? "pada" : t === "mid" ? "fascia" : "abhyanga";
    const r = byId(pick);
    $("[data-r-img]").src = r.img; $("[data-r-name]").textContent = r.name;
    $("[data-r-meta]").textContent = `${r.min} min · ${money(r.price)}${r.sub ? " · online" : ""}`;
    $("[data-r-why]").textContent = WHY[pick];
    showQ("result");
  }));
  $("[data-result-add]").addEventListener("click", () => add(pick));
  $("[data-quiz-restart]").addEventListener("click", () => showQ(1));

  /* ---------- Consultation + gift ---------- */
  let mode = "consult-online";
  $$("[data-mode]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; $$("[data-mode]").forEach(x => x.setAttribute("aria-checked", x === b)); }));
  $("[data-add-mode]").addEventListener("click", () => add(mode));
  let gamt = 140;
  $$("[data-amt]").forEach(b => b.addEventListener("click", () => {
    gamt = +b.dataset.amt; $$("[data-amt]").forEach(x => x.setAttribute("aria-checked", x === b));
    $("[data-gift-amt]").textContent = money(gamt); $("[data-gift-for]").textContent = b.dataset.for;
    if (window.gsap && !reduce) gsap.fromTo("[data-gift-amt]", { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: "power3.out" });
  }));
  $("[data-add-gift]").addEventListener("click", () => add("gift-" + gamt));

  /* ---------- Demo forms ---------- */
  $$("[data-demo-form]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault(); if (!check(f)) return toast("Please check the highlighted fields");
    $(".form-ok", f).hidden = false; $("button[type=submit]", f).disabled = true;
  }));

  /* ---------- Toast ---------- */
  let tt; function toast(m) { const t = $("[data-toast]"); t.textContent = m; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2200); }

  /* ---------- Header, nav, sticky ---------- */
  const header = $("#header"), sticky = $("#sticky"), hero = $(".hero");
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 30);
    const past = y > hero.offsetTop + hero.offsetHeight - 120;
    const nearEnd = y + innerHeight > document.documentElement.scrollHeight - 260;
    sticky.classList.toggle("is-on", past && !nearEnd);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const mb = $(".menu-btn"), mn = $("#mnav");
  const setMenu = open => { mb.setAttribute("aria-expanded", open); mn.hidden = !open; document.body.style.overflow = open ? "hidden" : ""; if (window.__lenis) open ? __lenis.stop() : __lenis.start(); };
  mb.addEventListener("click", () => setMenu(mb.getAttribute("aria-expanded") !== "true"));
  $$("a", mn).forEach(a => a.addEventListener("click", () => setMenu(false)));
  const navLinks = $$(".nav a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    ["rituals", "meals", "gatherings", "story", "faq"].forEach(id => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
  $$("[data-year]").forEach(e => (e.textContent = new Date().getFullYear()));

  /* ---------- Drag rail ---------- */
  const rail = $("[data-drag]");
  if (rail && fine) {
    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener("pointerdown", e => { down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; rail.classList.add("is-drag"); });
    addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true; rail.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { down = false; rail.classList.remove("is-drag"); });
    rail.addEventListener("click", e => { if (moved) e.preventDefault(); }, true);
  }

  /* ---------- Story words ---------- */
  const big = $("[data-words]");
  if (big) big.innerHTML = big.textContent.trim().split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(" ");

  /* ---------- CRO notes (?notes=1) ---------- */
  const NOTES = {
    hero: ["Hero", "Nikki's own words, set big and editorial so the brand feels premium from the first second. The subline says exactly what she offers and where. One primary button (Book) and one for undecided visitors (Find my ritual). Price, deposit, 12-hour confirmation and privacy sit directly under the buttons to answer the four biggest booking worries before anyone scrolls."],
    reveal: ["Signature image", "As you scroll, the arch opens into a full-screen image of Nikki at work. It's the 'wow' moment that builds desire, and it ends on a one-tap card to add her most loved ritual."],
    rituals: ["Ritual menu", "Laid out like a spa menu: every treatment, time and price scannable in seconds. Hovering shows a photo; tapping opens details; the + adds it to the visit without leaving the page. Filters and a shortcut to the finder sit beside it for anyone who feels unsure."],
    finder: ["Ritual finder", "Nine treatments can feel like a menu in another language. Three tap-only questions recommend one ritual and add it in a single click. This removes choice paralysis for first-time visitors, who are the people most likely to leave."],
    meals: ["Mindful meals", "The coaching side of the business ('Every Mindful Meal') gets its own stage so it isn't lost among massages. The cards stack as you scroll, guiding people from a single consultation up to the 4 and 6-week programs."],
    how: ["How your visit works", "Booking into someone's home can feel uncertain. Four calm steps answer 'what happens after I pay?' and highlight the personal 12-hour confirmation."],
    space: ["The space", "The studio photo opens to full screen so visitors can picture themselves there. Privacy (address shared on confirmation) is framed as care, not a barrier."],
    story: ["Founder story", "People book a person, not a service. Her Jaipur photos and words light up as you read, then a soft 'Book a moment with me' button."],
    words: ["Reviews", "Social proof just before the bigger offers. These are SAMPLE reviews for layout only; her real Google reviews go here."],
    gather: ["Gatherings", "A higher-value group offer with the enquiry form built in, so planners never have to click away."],
    gift: ["Gift cards", "A proposed new revenue stream, especially for holidays and Mother's Day. Amounts match real treatments so it feels like an experience, not a number."],
    faq: ["Policies & FAQ", "Her clear, kind policies are a real strength, so they get a bold strip. The FAQ answers what usually stops someone booking."],
    final: ["Final call to action", "One last big, confident booking moment, plus her existing free info packet as an email capture for visitors who aren't ready yet."]
  };
  if (new URLSearchParams(location.search).get("notes") === "1") {
    $$("[data-note]").forEach(sec => {
      const n = NOTES[sec.dataset.note]; if (!n) return;
      const d = document.createElement("div"); d.className = "cro-note"; d.innerHTML = `<b>Why this section · ${n[0]}</b><p>${n[1]}</p>`;
      sec.parentNode.insertBefore(d, sec);
    });
    const tg = document.createElement("button"); tg.className = "notes-toggle"; tg.type = "button"; tg.textContent = "Hide layout notes";
    tg.addEventListener("click", () => { const off = document.body.classList.toggle("notes-off"); tg.textContent = off ? "Show layout notes" : "Hide layout notes"; });
    document.body.appendChild(tg);
  }

  render();

  /* ---------- Loader ---------- */
  const loader = $(".loader");
  function hideLoader(cb) {
    try { sessionStorage.setItem("emm-seen", "1"); } catch (e) {}
    if (!loader || getComputedStyle(loader).display === "none") return cb();
    const c = $(".loader__count"); let n = 0;
    const iv = setInterval(() => { n = Math.min(100, n + 7); c.textContent = n; if (n >= 100) { clearInterval(iv); done(); } }, 40);
    function done() {
      if (window.gsap && !reduce) gsap.to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut", onComplete: () => { loader.remove(); } , onStart: () => setTimeout(cb, 350) });
      else { loader.remove(); cb(); }
    }
  }

  /* ---------- Motion ---------- */
  function motion() {
    if (reduce || !window.gsap || !window.ScrollTrigger) { document.documentElement.classList.add("no-motion"); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      document.addEventListener("click", e => {
        const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
        const id = a.getAttribute("href"); if (id.length < 2) return; const el = $(id); if (!el) return;
        e.preventDefault(); lenis.scrollTo(id === "#top" ? 0 : el, { offset: -80, duration: 1.4 });
      });
    }

    // hero intro
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(".hero__title .w", { yPercent: 60, opacity: 0, duration: 1.4, stagger: .08 })
      .from(".hero__title .pill", { scale: 0, duration: 1.2, stagger: .12 }, .25)
      .from(".hero__top, .hero__row, .hero__proof li", { y: 30, opacity: 0, duration: 1.1, stagger: .06 }, .4);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px)", () => {
      // expanding image
      gsap.timeline({ scrollTrigger: { trigger: ".reveal__pin", start: "top top", end: "+=130%", pin: true, scrub: 1 } })
        .fromTo(".reveal__frame", { clipPath: "inset(6% 22% 0% 22% round 46vw 46vw 36px 36px)" }, { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0px 0px)", ease: "none" })
        .fromTo(".reveal__frame > img", { scale: 1.25 }, { scale: 1, ease: "none" }, 0)
        .to(".badge", { scale: .4, opacity: 0, ease: "none", duration: .3 }, 0)
        .to(".reveal__shade", { opacity: 1, duration: .4 }, .5)
        .fromTo(".reveal__copy", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .4 }, .6)
        .to(".hcard", { y: 0, opacity: 1, duration: .4 }, .7);

      // horizontal how-it-works
      const track = $(".how__track");
      const dist = () => track.scrollWidth - innerWidth;
      gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".how", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });

      // space zoom
      gsap.timeline({ scrollTrigger: { trigger: ".space__pin", start: "top top", end: "+=110%", pin: true, scrub: 1 } })
        .fromTo(".space__img", { clipPath: "inset(14% 30% 14% 30% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" })
        .fromTo(".space__img img", { scale: 1.2 }, { scale: 1, ease: "none" }, 0)
        .fromTo(".space__img", { "--shade": 0 }, { "--shade": 1, duration: .4 }, .5)
        .fromTo(".space__copy", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: .4 }, .6);

      // stacked cards
      const cards = $$(".scard");
      cards.forEach((c, i) => { if (i === cards.length - 1) return;
        gsap.to(c, { scale: .95 - (cards.length - i) * .01, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 160px", scrub: true } });
      });

      // final title drift
      gsap.fromTo(".final__title span", { xPercent: -8 }, { xPercent: 4, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".final__title em", { xPercent: 10 }, { xPercent: -4, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "bottom top", scrub: true } });
    });

    // story words light up
    gsap.to(".story__big .wd", { opacity: 1, stagger: .05, ease: "none", scrollTrigger: { trigger: ".story__big", start: "top 80%", end: "bottom 50%", scrub: true } });
    // photos parallax
    gsap.fromTo(".ph--1", { y: 40, rotate: -8 }, { y: -30, rotate: -4, ease: "none", scrollTrigger: { trigger: ".story", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(".ph--2", { y: 90, rotate: 10 }, { y: -10, rotate: 5, ease: "none", scrollTrigger: { trigger: ".story", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".gather__bg img", { yPercent: -16, ease: "none", scrollTrigger: { trigger: ".gather", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".footer__word", { yPercent: 40, opacity: 0, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });

    // generic reveals
    const rv = $$(".sec .eyebrow, .sec .h2, .sec .lead, .side-finder, .side-note, .chips, .finder__head, .meals__head, .policies > div, .acc details, .gform, .gather__copy, .gift__stage, .gift__copy > *, .packet, .roundbtn, .final__lead, .words__score, .word, .how__intro > *, .marquee")
      .filter(el => !el.closest(".hero") && !el.closest(".finder .qstep"));
    const uniq = [...new Set(rv)];
    rv.length = 0; uniq.forEach(el => { if (!uniq.some(o => o !== el && o.contains(el))) rv.push(el); });
    rv.forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
    ScrollTrigger.batch(".ritual", { start: "top 92%", once: true, onEnter: b => gsap.from(b, { y: 30, opacity: 0, stagger: .06, duration: .9, ease: "expo.out" }) });

    ScrollTrigger.refresh();
  }

  /* ---------- Pointer niceties ---------- */
  function pointer() {
    if (!fine || reduce) return;
    const cur = $(".cursor"), lab = $(".cursor__label"), flt = $(".menu-float"), fimg = $("img", flt);
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, fx = mx, fy = my;
    addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function loop() {
      cx += (mx - cx) * .22; cy += (my - cy) * .22; fx += (mx - fx) * .1; fy += (my - fy) * .1;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
      flt.style.transform = flt.classList.contains("is-on") ? `translate(${fx + 40}px,${fy}px) rotate(${(mx - fx) * .05}deg)` : `translate(${fx + 40}px,${fy}px) scale(.6) rotate(-6deg)`;
      requestAnimationFrame(loop);
    })();
    const big = (el, txt) => { el.addEventListener("mouseenter", () => { cur.classList.add("is-big"); lab.textContent = txt; }); el.addEventListener("mouseleave", () => cur.classList.remove("is-big")); };
    $$("[data-cursor]").forEach(el => big(el, el.dataset.cursor));
    big($(".words__rail"), "Drag");
    $$(".ritual").forEach(r => {
      r.addEventListener("mouseenter", () => { fimg.src = r.dataset.img; flt.classList.add("is-on"); });
      r.addEventListener("mouseleave", () => flt.classList.remove("is-on"));
    });
    $$("input,textarea,select,.cart").forEach(el => { el.addEventListener("mouseenter", () => cur.classList.add("is-hidden")); el.addEventListener("mouseleave", () => cur.classList.remove("is-hidden")); });
    // magnetic
    $$(".magnetic").forEach(m => {
      m.addEventListener("pointermove", e => { const r = m.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; m.style.transform = `translate(${x * .25}px,${y * .35}px)`; });
      m.addEventListener("pointerleave", () => { m.style.transform = ""; });
    });
    // gift tilt
    const stage = $(".gift__stage"), card = $("[data-tilt]");
    stage.addEventListener("pointermove", e => {
      const r = stage.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `rotateX(${-py * 18}deg) rotateY(${px * 24}deg)`;
      card.style.setProperty("--mx", (px + .5) * 100 + "%"); card.style.setProperty("--my", (py + .5) * 100 + "%");
    });
    stage.addEventListener("pointerleave", () => { card.style.transform = ""; });
  }

  const start = () => hideLoader(() => { motion(); pointer(); });
  if (document.readyState === "complete") start(); else addEventListener("load", start);
  // safety nets
  setTimeout(() => { if (loader && document.body.contains(loader)) { loader.remove(); } if (!window.gsap) document.documentElement.classList.add("no-motion"); }, 6000);
})();
