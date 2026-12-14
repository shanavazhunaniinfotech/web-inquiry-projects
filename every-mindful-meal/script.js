/* emm · every mindful moment — homepage concept */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  const money = n => "$" + n.toLocaleString("en-US");

  /* ---------- Data (real treatments + prices from the current site) ---------- */
  const T = [
    { id: "abhyanga", name: "Full Body Abhyanga", cat: "massage", min: 75, price: 140, img: "img/abhyanga-oil.webp", badges: ["Most loved", "First visit pick"],
      desc: "Traditional Ayurvedic massage with warm herbal oil and long, rhythmic strokes. An unhurried way to let your whole body rest." },
    { id: "reiki", name: "Reiki & Guided Meditation", cat: "energy", min: 60, price: 90, img: "img/reiki.webp",
      desc: "Begin with a guided meditation to set an intention, then rest into gentle reiki. A quiet hour to breathe and reconnect." },
    { id: "fourhands", name: "Four-Hands Abhyanga", cat: "massage", min: 75, price: 240, img: "img/four-hands.webp", badges: ["Signature"],
      note: "Please book at least 1 week ahead",
      desc: "Nikki and Sierra Dobson, intuitive healer and reiki master, work in sync with warm oil and flowing strokes. Completely supported." },
    { id: "soundbowls", name: "Abhyanga, Reiki & Live Sound Bowls", cat: "energy", min: 80, price: 260, img: "img/sound-bowl.webp", badges: ["The full retreat"],
      note: "Please book at least 1 week ahead",
      desc: "A luxurious warm-oil Abhyanga as Tina, The Graceful Warrior, plays live sound bowls, with reiki from both. Let go completely." },
    { id: "fascia", name: "Fascia Release", cat: "massage", min: 60, price: 125, img: "img/fascia.webp",
      desc: "Slow, sustained pressure into the connective tissue to ease stiffness. Firmer than Abhyanga, with little or no oil." },
    { id: "pada", name: "Warm Oil Padabhyanga", cat: "massage", min: 45, price: 70, img: "img/foot-ritual.webp", badges: ["Lovely add-on"],
      desc: "A warm soak, then oil worked into the feet and lower legs with attention to the marma points." },
    { id: "sinus", name: "Sinus Relief", cat: "massage", min: 45, price: 85, img: "img/sinus.webp",
      desc: "Gentle steam, warm compresses and pressure-point massage of the face, head and neck to ease seasonal congestion." },
    { id: "consult-online", name: "Health Consultation & Meal Plan", sub: "Online · Google Meet", cat: "food", min: 60, price: 200, img: "img/meal-bowl-2.webp", full: true, badges: ["+ 7 days support"],
      desc: "An hour about your health, digestion, sleep and energy, then 7 days of follow-up with a personal meal plan, recipes and grocery guides." },
    { id: "consult-person", name: "Health Consultation & Meal Plan", sub: "In person · Fairfield", cat: "food", min: 60, price: 220, img: "img/meal-bowl.webp", full: true, badges: ["+ 7 days support"],
      desc: "The same unhurried hour, in person at the studio, with a week of follow-up support, recipes and grocery guides." }
  ];
  /* Proposed “take the ritual home” products & gift card (concept, prices to confirm) */
  const P = [
    { id: "oil", name: "Warm Abhyanga Body Oil", meta: "100 ml · for daily self-massage", price: 38, img: "img/oil-drop.webp" },
    { id: "tea", name: "Digestive CCF Tea", meta: "Cumin, coriander & fennel", price: 18, img: "img/tea.webp" },
    { id: "kitchari", name: "Kitchari Spice Kit", meta: "Recipe card included", price: 24, img: "img/spices.webp" }
  ];
  const byId = id => T.find(t => t.id === id) || P.find(p => p.id === id);

  /* Contextual upsells: why this pairs well */
  const PAIRS = {
    abhyanga: [["pada", "Make it a full 2-hour retreat"], ["sinus", "Clear your head as well as your body"]],
    fourhands: [["pada", "Finish with warm-oil feet"]],
    soundbowls: [["pada", "Finish with warm-oil feet"]],
    reiki: [["abhyanga", "Deepen the calm with warm oil"], ["pada", "Grounding for busy minds"]],
    fascia: [["pada", "Soothe tired legs and feet"], ["abhyanga", "Follow firm work with softness"]],
    pada: [["abhyanga", "Treat the whole body"], ["reiki", "Rest the mind too"]],
    sinus: [["pada", "Warm feet, clear head"], ["reiki", "Rest the mind too"]],
    "consult-online": [["abhyanga", "Start your reset in the body"]],
    "consult-person": [["abhyanga", "Start your reset in the body"]]
  };

  /* ---------- State ---------- */
  const KEY = "emm-visit-v1";
  let state = { items: [], pay: "deposit", day: null, time: null };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.items)) state = Object.assign(state, s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  /* ---------- Treatments grid ---------- */
  const grid = $("#tGrid");
  grid.innerHTML = T.map(t => `
    <article class="tcard" data-cat="${t.cat}" data-reveal>
      <div class="tcard__media${t.icon ? " tcard__media--icon" : ""}">
        <img src="${t.icon || t.img}" alt="" loading="lazy" width="600" height="375">
        ${t.badges ? `<div class="tcard__badges">${t.badges.map((b, i) => `<span class="tbadge${i === 0 && /loved|Signature|retreat/.test(b) ? " tbadge--gold" : ""}">${b}</span>`).join("")}</div>` : ""}
      </div>
      <div class="tcard__body">
        <div class="tcard__top"><h3>${t.name}</h3><span class="tcard__price">${money(t.price)}</span></div>
        <p class="tcard__meta">${t.min} min${t.sub ? " · " + t.sub : ""}${t.full ? "" : " · $25 deposit"}</p>
        <p class="desc">${t.desc}</p>
        ${t.note ? `<p class="tcard__note">${t.note}</p>` : ""}
        <div class="tcard__actions"><button type="button" class="btn btn--dark" data-add="${t.id}">Add to my visit</button></div>
      </div>
    </article>`).join("");

  $$(".tabs button").forEach(b => b.addEventListener("click", () => {
    $$(".tabs button").forEach(x => x.setAttribute("aria-selected", x === b));
    const f = b.dataset.filter;
    $$(".tcard").forEach(c => c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f));
    $$(".tcard").forEach(c => { c.style.opacity = 1; c.style.transform = "none"; });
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
    setTimeout(() => $(".cart__x", cart).focus(), 120);
  }
  function closeCart() {
    scrim.classList.remove("is-on"); setTimeout(() => (scrim.hidden = true), 400);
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
    if (e.key === "Tab") { // focus trap
      const f = $$("button:not([disabled]),input,select,textarea,a[href]", cart).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function add(id, opts = {}) {
    const ex = state.items.find(i => i.id === id);
    const isProduct = P.some(p => p.id === id) || id.startsWith("gift-");
    if (ex) { if (isProduct) ex.qty++; else { toast("Already in your visit"); if (!opts.silent) openCart(); return; } }
    else state.items.push({ id, qty: 1 });
    // two consultation types are alternatives
    if (id === "consult-online") state.items = state.items.filter(i => i.id !== "consult-person");
    if (id === "consult-person") state.items = state.items.filter(i => i.id !== "consult-online");
    save(); render();
    const bag = $(".bag-btn"); bag.classList.remove("bump"); void bag.offsetWidth; bag.classList.add("bump");
    if (!opts.stay) openCart();
  }
  function remove(id) { state.items = state.items.filter(i => i.id !== id); save(); render(); }

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]");
    if (a) { e.preventDefault(); add(a.dataset.add, { stay: a.closest(".cart") !== null }); }
  });

  function itemInfo(i) {
    if (i.id.startsWith("gift-")) { const v = +i.id.split("-")[1]; return { name: "emm Gift Card", sub: "Sent by email with your note", price: v, img: "img/logo.png", icon: true, gift: true }; }
    const t = byId(i.id); if (!t) return null;
    return { name: t.name, sub: t.min ? `${t.min} min${t.sub ? " · " + t.sub : ""}` : t.meta, price: t.price, img: t.img || t.icon, icon: !!t.icon && !t.img, product: !t.min, min: t.min || 0, full: !!t.full };
  }

  function render() {
    const items = state.items.map(i => Object.assign({ id: i.id, qty: i.qty }, itemInfo(i))).filter(x => x.name);
    const count = items.reduce((n, i) => n + i.qty, 0);
    const cEl = $("[data-count]"); cEl.textContent = count; cEl.hidden = !count;

    $("[data-items]").innerHTML = items.map(i => `
      <li class="citem">
        <img src="${i.img}" alt="" class="${i.icon ? "icon" : ""}" width="64" height="64">
        <div><strong>${i.name}</strong><span>${i.sub}</span>
          ${i.product || i.gift ? `<div class="qty" aria-label="Quantity"><button type="button" data-q="-1" data-id="${i.id}" aria-label="Decrease">−</button><span>${i.qty}</span><button type="button" data-q="1" data-id="${i.id}" aria-label="Increase">+</button></div>` : ""}
        </div>
        <div class="citem__r"><span class="citem__price">${money(i.price * i.qty)}</span><button type="button" class="citem__rm" data-rm="${i.id}">Remove</button></div>
      </li>`).join("");
    $("[data-empty]").hidden = items.length > 0;

    // ritual meter: time with Nikki toward a 2-hour retreat
    const mins = items.reduce((n, i) => n + (i.min || 0), 0);
    const pct = Math.min(100, (mins / 120) * 100);
    $("[data-meter-bar]").style.width = pct + "%";
    $("[data-meter-min]").textContent = mins + " min";
    const hasPada = state.items.some(i => i.id === "pada");
    $("[data-meter-txt]").textContent = !mins ? "Add a treatment to begin your retreat"
      : mins >= 120 ? "A full 2-hour retreat. Beautiful. ✨"
      : (!hasPada && 120 - mins <= 45) ? "Add a 45-min foot ritual for a full 2-hour retreat"
      : `${120 - mins} min from a full 2-hour retreat`;

    // upsells
    const inCart = new Set(state.items.map(i => i.id));
    const seen = new Set(); const ups = [];
    state.items.forEach(i => (PAIRS[i.id] || []).forEach(([id, why]) => { if (!inCart.has(id) && !seen.has(id)) { seen.add(id); ups.push([id, why]); } }));
    if (!ups.length && !items.length) ups.push(["pada", "Our gentlest, most affordable ritual"], ["reiki", "A quiet hour for a busy mind"]);
    $("[data-upsell]").innerHTML = ups.slice(0, 2).map(([id, why]) => { const t = byId(id); return `
      <div class="ucard"><img src="${t.img || t.icon}" alt="" width="56" height="56">
        <div><strong>${t.name}</strong><span>${t.min} min · ${money(t.price)}</span><span class="ucard__why">${why}</span></div>
        <button type="button" data-add="${id}">+ Add</button></div>`; }).join("");
    $("[data-upsell-wrap]").hidden = !ups.length;

    $("[data-home]").innerHTML = P.map(p => `
      <div class="pcard"><img src="${p.img}" alt="" loading="lazy" width="200" height="166">
        <div><strong>${p.name}</strong><span>${p.meta}</span><b style="color:var(--ink);font-size:13px">${money(p.price)}</b>
        <button type="button" data-add="${p.id}">${inCart.has(p.id) ? "Add another" : "Add"}</button></div></div>`).join("");

    // money
    const total = items.reduce((n, i) => n + i.price * i.qty, 0);
    const svcDeposit = items.filter(i => i.min && !i.full);
    const fullNow = items.filter(i => !i.min || i.full).reduce((n, i) => n + i.price * i.qty, 0);
    const depositAllowed = svcDeposit.length > 0;
    const pay = depositAllowed ? state.pay : "full";
    $$("[data-pay-opt]").forEach(b => {
      b.setAttribute("aria-checked", b.dataset.payOpt === pay);
      if (b.dataset.payOpt === "deposit") b.disabled = !depositAllowed;
    });
    const due = pay === "full" ? total : fullNow + (depositAllowed ? 25 : 0);
    $("[data-total]").textContent = money(total);
    $("[data-due]").textContent = money(due);
    $("[data-due-2]").textContent = money(due);
    $("[data-bal]").textContent = money(total - due);
    $("[data-bal-row]").hidden = total - due <= 0;
    $("[data-foot]").style.display = items.length ? "" : "none";
    $("[data-mini-sum]").innerHTML = `<span>${items.length} item${items.length === 1 ? "" : "s"}${mins ? " · " + mins + " min" : ""}</span><span>Due today <b>${money(due)}</b></span>`;

    // grid button state
    $$(".tcard [data-add]").forEach(b => {
      const on = inCart.has(b.dataset.add);
      b.textContent = on ? "✓ In your visit" : "Add to my visit";
      b.classList.toggle("is-added", on);
    });
    // sticky CTA swaps to the visit once something is added
    const sc = $("[data-sticky-cta]");
    if (count) { sc.textContent = `Your visit (${count}) →`; sc.setAttribute("href", "#"); sc.onclick = e => { e.preventDefault(); openCart(); }; }
    else { sc.textContent = "Book a visit"; sc.setAttribute("href", "#treatments"); sc.onclick = null; }
  }

  $("[data-items]").addEventListener("click", e => {
    const rm = e.target.closest("[data-rm]"); if (rm) return remove(rm.dataset.rm);
    const q = e.target.closest("[data-q]");
    if (q) { const it = state.items.find(i => i.id === q.dataset.id); if (!it) return; it.qty += +q.dataset.q; if (it.qty < 1) return remove(it.id); save(); render(); }
  });
  $$("[data-pay-opt]").forEach(b => b.addEventListener("click", () => { if (b.disabled) return; state.pay = b.dataset.payOpt; save(); render(); }));
  $("[data-is-gift]").addEventListener("change", e => ($("[data-gift-note]").hidden = !e.target.checked));

  /* ---------- Steps (time + details) ---------- */
  function step(n) {
    $$(".cart__panel").forEach(p => p.classList.toggle("is-active", p.dataset.panel == n));
    $$("[data-stepdot]").forEach(d => d.classList.toggle("is-on", +d.dataset.stepdot <= n));
    $(".cart__panel.is-active .cart__scroll").scrollTop = 0;
  }
  $$("[data-to-step]").forEach(b => b.addEventListener("click", () => {
    const n = +b.dataset.toStep;
    if (n === 2 && !state.items.length) return toast("Add a treatment first");
    if (n === 2) buildDays();
    step(n);
  }));

  function buildDays() {
    const wrap = $("[data-days]"); const d0 = new Date(); const out = [];
    for (let i = 1; out.length < 12 && i < 30; i++) {
      const d = new Date(d0); d.setDate(d0.getDate() + i);
      if (d.getDay() === 0) continue; // closed Sundays (sample)
      out.push(d);
    }
    wrap.innerHTML = out.map((d, i) => `<button type="button" aria-pressed="${i === 0}" data-day="${d.toDateString()}"><small>${d.toLocaleDateString("en-US", { weekday: "short" })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString("en-US", { month: "short" })}</small></button>`).join("");
    state.day = out[0].toDateString();
    $$("button", wrap).forEach(b => b.addEventListener("click", () => {
      $$("button", wrap).forEach(x => x.setAttribute("aria-pressed", x === b));
      state.day = b.dataset.day; buildTimes();
    }));
    buildTimes();
  }
  function buildTimes() {
    const slots = ["9:00 am", "10:30 am", "12:00 pm", "1:30 pm", "3:00 pm", "4:30 pm"];
    const seed = state.day ? state.day.length + new Date(state.day).getDate() : 0;
    $("[data-times]").innerHTML = slots.map((s, i) => `<button type="button" aria-pressed="false" ${((i + seed) % 4 === 0) ? "disabled" : ""}>${s}</button>`).join("");
    state.time = null;
    $$("[data-times] button").forEach(b => b.addEventListener("click", () => {
      $$("[data-times] button").forEach(x => x.setAttribute("aria-pressed", x === b));
      state.time = b.textContent;
    }));
  }
  $("[data-request]").addEventListener("click", () => {
    if (!state.time) { toast("Pick a time that suits you"); return; }
    const f = $("[data-details]"); let ok = true;
    $$("input[required]", f).forEach(i => { const bad = !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle("err", bad); if (bad) ok = false; });
    if (!ok) { toast("Please add your name and email"); return; }
    const first = $("input[name=first]", f).value.trim();
    $("[data-done-txt]").textContent = `Thank you, ${first}. You asked for ${new Date(state.day).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at ${state.time}. Nikki will personally confirm within 12 hours, and your confirmation will include the studio address.`;
    step(3);
  });

  /* ---------- Quiz ---------- */
  const quiz = $(".quiz"); const ans = {};
  function showQ(q) {
    $$(".quiz__step", quiz).forEach(s => s.classList.toggle("is-active", s.dataset.q == q));
    $(".quiz__bar span", quiz).style.width = (q === "result" ? 100 : q * 33.3) + "%";
  }
  $$(".quiz__step[data-q='1'] button, .quiz__step[data-q='2'] button, .quiz__step[data-q='3'] button", quiz).forEach(b => b.addEventListener("click", () => {
    const q = +b.closest(".quiz__step").dataset.q; ans[q] = b.dataset.v;
    if (q < 3) showQ(q + 1); else { showResult(); showQ("result"); }
  }));
  let pick = "abhyanga";
  const WHY = {
    abhyanga: "Long, rhythmic strokes with warm herbal oil to settle a tight, busy body. The perfect first ritual.",
    fascia: "Slow, sustained pressure melts deep stiffness. Firmer than Abhyanga, for bodies that hold tension.",
    pada: "A warm soak and oil worked into feet and legs. Grounding, and perfect when time is short.",
    reiki: "A guided meditation, then gentle reiki. For minds that can't switch off.",
    sinus: "Steam, warm compresses and pressure points to help you breathe easy again.",
    fourhands: "Two practitioners in sync. The most supported you'll ever feel.",
    soundbowls: "Warm oil, reiki and live sound bowls. The full retreat, when you need to let go completely.",
    "consult-online": "An hour on your health, digestion, sleep and energy, then a week of support with a meal plan made for you."
  };
  function showResult() {
    const [a, b, c] = [ans[1], ans[2], ans[3]];
    if (c === "four") pick = "fourhands";
    else if (c === "sound") pick = "soundbowls";
    else if (a === "food") pick = "consult-online";
    else if (a === "stuffy") pick = "sinus";
    else if (a === "wired") pick = b === "short" ? "pada" : "reiki";
    else pick = b === "short" ? "pada" : b === "mid" ? "fascia" : "abhyanga";
    const t = byId(pick);
    $(".result__img", quiz).src = t.img || t.icon;
    $(".result__name", quiz).textContent = t.name;
    $(".result__meta", quiz).textContent = `${t.min} min · ${money(t.price)}${t.sub ? " · " + t.sub : ""}`;
    $(".result__why", quiz).textContent = WHY[pick];
  }
  $("[data-result-add]").addEventListener("click", () => add(pick));
  $("[data-quiz-restart]").addEventListener("click", () => showQ(1));

  /* ---------- Consultation mode + gift ---------- */
  let mode = "consult-online";
  $$("[data-mode]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; $$("[data-mode]").forEach(x => x.setAttribute("aria-checked", x === b)); }));
  $("[data-add-mode]").addEventListener("click", () => add(mode));
  let gamt = 140;
  $$("[data-amt]").forEach(b => b.addEventListener("click", () => {
    gamt = +b.dataset.amt; $$("[data-amt]").forEach(x => x.setAttribute("aria-checked", x === b));
    const el = $("[data-gift-amt]"); el.textContent = money(gamt);
    if (window.gsap && !reduce) gsap.fromTo(el, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .45 });
  }));
  $("[data-add-gift]").addEventListener("click", () => add("gift-" + gamt));

  /* ---------- Demo forms ---------- */
  $$("[data-demo-form]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault(); let ok = true;
    $$("[required]", f).forEach(i => { const bad = !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle("err", bad); if (bad) ok = false; });
    if (!ok) return toast("Please check the highlighted fields");
    $(".form-ok", f).hidden = false; $("button[type=submit]", f).disabled = true;
  }));

  /* ---------- Toast ---------- */
  let tt; function toast(msg) { const t = $("[data-toast]"); t.textContent = msg; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2200); }

  /* ---------- Header, mobile nav, sticky ---------- */
  const header = $("#header"), sticky = $("#sticky"), hero = $(".hero");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    const past = y > hero.offsetTop + hero.offsetHeight - 200;
    const nearEnd = y + innerHeight > document.body.scrollHeight - 300;
    sticky.classList.toggle("is-on", past && !nearEnd);
    sticky.setAttribute("aria-hidden", !(past && !nearEnd));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const mb = $(".menu-btn"), mn = $("#mobileNav");
  mb.addEventListener("click", () => { const o = mb.getAttribute("aria-expanded") === "true"; mb.setAttribute("aria-expanded", !o); mn.hidden = o; });
  $$("a", mn).forEach(a => a.addEventListener("click", () => { mb.setAttribute("aria-expanded", "false"); mn.hidden = true; }));
  // active nav
  const navLinks = $$(".nav a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    ["treatments", "nourish", "gatherings", "story", "faq"].forEach(id => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
  $$("[data-year]").forEach(e => (e.textContent = new Date().getFullYear()));

  /* ---------- CRO notes (?notes=1) ---------- */
  const NOTES = {
    hero: ["Hero", "Keeps Nikki's own words, but the subline now says exactly what she offers and where. Two CTAs: one for people ready to book, one for people still deciding. Price, deposit and 12-hour confirmation sit right under the buttons to remove the three biggest worries (cost, commitment, uncertainty) before anyone scrolls."],
    trust: ["Trust strip", "Four reassurances in the first screen on mobile. 'Refunded if I can't take you' is the strongest objection-killer on the current site, so it moves up here instead of sitting near the bottom."],
    finder: ["Ritual finder", "Nine treatments can feel like a menu in another language. Three tap-only questions recommend one ritual and add it to the visit in one click. Quizzes like this usually lift conversion for first-time visitors because they remove choice paralysis."],
    treatments: ["Treatments", "Real prices on every card, filter tabs, 'Most loved / First visit pick' badges to guide the eye, and one clear 'Add to my visit' button. The 1-week-ahead note is shown up front so nobody is disappointed later."],
    nourish: ["Meal plans", "The coaching offer (the 'Every Mindful Meal' side) gets its own section, so it isn't lost among massages. Online vs in-person is a simple toggle with the price, and the 4 and 6-week programs sit underneath as the next step up."],
    how: ["How it works", "Booking a stranger's home studio feels personal. Four short steps answer 'what happens after I pay?' and keep the 12-hour personal confirmation front and centre."],
    space: ["The space", "Shows the actual room so it feels safe and familiar before arriving. Privacy (address shared on confirmation) is framed as care, not a barrier."],
    words: ["Reviews", "Social proof right before the founder story. These are SAMPLE reviews for layout only; we'd swap in her real Google reviews."],
    story: ["Founder story", "People book a person, not a service. Jaipur training plus her real photos build credibility, followed by a soft CTA to 'book a moment with me'."],
    gather: ["Gatherings", "A higher-value offer for groups, with the enquiry form built in so planners don't have to click away. Occasion chips help visitors picture their own event."],
    gift: ["Gift cards", "Proposed new revenue stream. Amounts match real treatments so the gift feels like an experience, not a number. Especially strong around holidays and Mother's Day."],
    faq: ["Policies & FAQ", "Her clear, kind policies are a real strength, so they're shown as four quick tiles. The FAQ answers what stops people booking (deposit, cancelling, where it is)."],
    final: ["Final CTA + lead magnet", "One last booking push, plus her existing free info packet as an email capture for visitors who aren't ready yet, so they can be followed up."]
  };
  if (new URLSearchParams(location.search).get("notes") === "1") {
    $$("[data-note]").forEach(sec => {
      const n = NOTES[sec.dataset.note]; if (!n) return;
      const d = document.createElement("div"); d.className = "cro-note"; d.innerHTML = `<b>Why this section · ${n[0]}</b><p>${n[1]}</p>`;
      sec.prepend(d);
    });
    const tg = document.createElement("button"); tg.className = "notes-toggle"; tg.type = "button"; tg.textContent = "Hide layout notes";
    tg.addEventListener("click", () => { const off = document.body.classList.toggle("notes-off"); tg.textContent = off ? "Show layout notes" : "Hide layout notes"; });
    document.body.appendChild(tg);
  }

  render();

  /* ---------- Motion (GSAP + Lenis), progressive ---------- */
  function motion() {
    if (reduce || !window.gsap) { document.documentElement.classList.add("no-motion"); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
        const id = a.getAttribute("href"); if (id.length < 2) return; const el = $(id); if (!el) return;
        e.preventDefault(); lenis.scrollTo(id === "#top" ? 0 : el, { offset: -84 });
      }));
    }
    // hero intro
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero__title .line > span", { yPercent: 110, duration: 1.1, stagger: .12 })
      .from(".hero .eyebrow, .hero__lead, .hero__ctas, .hero__proof", { y: 24, opacity: 0, duration: .8, stagger: .08 }, "-=.8")
      .from(".arch", { clipPath: "inset(100% 0 0 0 round 320px 320px 28px 28px)", duration: 1.3, ease: "expo.out" }, 0.1)
      .from(".badge-spin", { scale: 0, rotate: -90, duration: .8, ease: "back.out(1.6)" }, "-=.7")
      .fromTo(".float-card", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .8 }, "-=.5");
    gsap.to(".arch img", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    // reveals
    $$("[data-reveal]").forEach(el => {
      if (el.closest(".hero") || el.classList.contains("tcard")) return;
      gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    ScrollTrigger.batch(".tcard", { start: "top 90%", once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, stagger: .08, duration: .9, ease: "power3.out", overwrite: true }) });
    // parallax
    $$("[data-parallax]").forEach(el => gsap.to(el, { y: +el.dataset.parallax, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
    gsap.to(".gather__bg img", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".gather", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".nm-2", { y: 60, ease: "none", scrollTrigger: { trigger: ".nm-2", start: "top bottom", end: "bottom center", scrub: true } });
  }
  if (document.readyState === "complete") motion(); else addEventListener("load", motion);
  // safety net: never leave content hidden
  setTimeout(() => { if (!window.gsap) document.documentElement.classList.add("no-motion"); }, 3500);
})();
