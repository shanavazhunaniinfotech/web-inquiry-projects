/* Taylor Mafia Surf Gang · V2 homepage (needs core.js) */
(() => {
  const { $, $$, money, url, IMG, ICON, PRODUCTS, LOOKS, REVIEWS, lookSum, initials, addToCart, openCart, cardHTML, bindGrid, toast } = window.TM;

  /* ---------- Hero slider ---------- */
  const hero = $(".hero"), slides = $$(".slide"), tabsH = $$(".hero__tab");
  const DUR = 6500; let si = 0, timer;
  hero.style.setProperty("--dur", DUR + "ms");
  function go(i) {
    slides[si].classList.remove("is-active"); tabsH[si].classList.remove("is-active"); tabsH[si].setAttribute("aria-selected", "false");
    si = (i + slides.length) % slides.length;
    slides[si].classList.add("is-active");
    const t = tabsH[si]; t.classList.add("is-active"); t.setAttribute("aria-selected", "true");
    const u = $("u", t); u.style.animation = "none"; void u.offsetWidth; u.style.animation = "";
    restart();
  }
  function restart() { clearTimeout(timer); timer = setTimeout(() => { if (!hero.classList.contains("is-paused")) go(si + 1); else restart(); }, DUR); }
  tabsH.forEach(t => t.addEventListener("click", () => go(+t.dataset.go)));
  hero.addEventListener("mouseenter", () => hero.classList.add("is-paused"));
  hero.addEventListener("mouseleave", () => { hero.classList.remove("is-paused"); restart(); });
  let tx = null;
  hero.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(si + (dx < 0 ? 1 : -1)); tx = null; });
  restart();

  /* ---------- Category index (hover preview) ---------- */
  const cats = $$(".cat"), catImgs = $$(".cats__media img");
  const setCat = i => {
    cats.forEach((c, k) => c.classList.toggle("is-on", k === i));
    catImgs.forEach((m, k) => m.classList.toggle("is-on", k === i));
    $("#catTag").textContent = cats[i].dataset.tag;
  };
  cats.forEach(c => { c.addEventListener("mouseenter", () => setCat(+c.dataset.i)); c.addEventListener("focus", () => setCat(+c.dataset.i)); });

  /* ---------- Product tabs ---------- */
  const TABS = { best: ["hood", "jacket", "snap", "shoes"], new: ["zip", "fanny", "rope", "bucket"], under: ["swim", "tumbler", "cross", "mug"] };
  const grid = $("#productGrid");
  const renderGrid = tab => { grid.innerHTML = TABS[tab].map(cardHTML).join(""); };
  renderGrid("best"); bindGrid(grid);
  const ink = $(".tabs__ink");
  const moveInk = t => { ink.style.width = t.offsetWidth + "px"; ink.style.transform = `translateX(${t.offsetLeft}px)`; };
  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t); });
    moveInk(t); renderGrid(t.dataset.tab);
    $("#tabMore").href = url.cat(t.dataset.tab === "under" ? "sale" : t.dataset.tab);
  }));
  const initInk = () => moveInk($(".tab.is-active"));
  initInk(); window.addEventListener("resize", initInk); document.fonts && document.fonts.ready.then(initInk);

  /* ---------- Shop the look ---------- */
  let li = 0;
  function renderLook(n) {
    li = n; const L = LOOKS[n];
    $("#lookMedia").innerHTML = `<div class="board ${L.cls}"><div class="board__bg"></div><span class="board__word">${L.word}</span>
      ${L.items.map((it, i) => { const [x, y, w, h] = it.box; const p = PRODUCTS[it.id];
        return `<div class="board__item${it.photo ? " board__item--photo" : ""}" data-i="${i}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">
          <img src="${it.photo ? p.alt || p.img : p.img}" alt="${p.name}"></div>
          <button class="hotspot" data-i="${i}" style="left:${x + w / 2}%;top:${y + h / 2}%" aria-label="${p.name}">${i + 1}</button>`; }).join("")}
    </div>`;
    $("#lookLabel").textContent = L.label; $("#lookDesc").textContent = L.desc;
    $("#lookList").innerHTML = L.items.map((it, i) => { const p = PRODUCTS[it.id];
      return `<li class="look-item" data-i="${i}"><span class="look-item__n">0${i + 1}</span><a href="${url.product(it.id)}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
        <div><a href="${url.product(it.id)}"><strong>${p.name}</strong></a><span>${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</span></div>
        <button type="button" data-look-add="${it.id}" aria-label="Add ${p.name}">${ICON.plus}</button></li>`; }).join("");
    const sum = lookSum(L);
    $("#lookWas").textContent = money(sum); $("#lookTotal").textContent = money(sum * 0.9);
    activateSpot(0);
  }
  function activateSpot(i) { $$("#lookMedia .hotspot, #lookMedia .board__item, .look-item").forEach(el => el.classList.toggle("is-active", +el.dataset.i === i)); }
  $("#lookMedia").addEventListener("mouseover", e => { const t = e.target.closest("[data-i]"); if (t) activateSpot(+t.dataset.i); });
  $("#lookMedia").addEventListener("click", e => { const t = e.target.closest(".hotspot"); if (t) activateSpot(+t.dataset.i); });
  $("#lookList").addEventListener("mouseover", e => { const t = e.target.closest(".look-item"); if (t) activateSpot(+t.dataset.i); });
  $("#lookList").addEventListener("click", e => { const b = e.target.closest("[data-look-add]"); if (b) addToCart(b.dataset.lookAdd); });
  $$(".look__switch button").forEach(b => b.addEventListener("click", () => {
    $$(".look__switch button").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
    renderLook(+b.dataset.look);
  }));
  $("#addLook").addEventListener("click", () => {
    LOOKS[li].items.forEach(it => addToCart(it.id, null, 1, { open: false }));
    openCart(); toast("Full look added · 10% bundle saving applied");
  });
  renderLook(0);

  /* ---------- Reviews (draggable) ---------- */
  $("#revTrack").innerHTML = REVIEWS.map(r => { const p = PRODUCTS[r.p];
    return `<article class="rv">
      <div class="rv__top"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><span class="rv__verified">${ICON.check}Verified buyer</span></div>
      <h3>${r.t}</h3><p>${r.b}</p>
      <div class="rv__who"><span class="rv__av">${initials(r.n)}</span><div><strong>${r.n}</strong><span>Verified purchase</span></div></div>
      <a class="rv__prod" href="${url.product(r.p)}" draggable="false"><img src="${p.img}" alt="" loading="lazy" draggable="false"><span>Purchased<b>${p.name}</b></span>${ICON.arrow}</a>
    </article>`; }).join("");
  const rail = $("#revRail"), bar = $("#revBar"), cur = $("#dragCursor");
  const updBar = () => {
    const max = rail.scrollWidth - rail.clientWidth, vis = rail.clientWidth / rail.scrollWidth;
    bar.style.width = Math.max(12, vis * 100 + (max ? rail.scrollLeft / max : 0) * (100 - vis * 100)) + "%";
  };
  rail.addEventListener("scroll", updBar, { passive: true }); window.addEventListener("resize", updBar); updBar();
  let down = false, sx = 0, sl = 0, moved = false, vel = 0, lastX = 0, raf;
  rail.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch") return;
    down = true; moved = false; sx = lastX = e.clientX; sl = rail.scrollLeft; vel = 0; cancelAnimationFrame(raf);
    rail.classList.add("is-dragging"); cur.classList.add("is-down"); rail.setPointerCapture(e.pointerId);
  });
  rail.addEventListener("pointermove", e => {
    cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px";
    if (!down) return;
    const dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true;
    vel = e.clientX - lastX; lastX = e.clientX; rail.scrollLeft = sl - dx;
  });
  const endDrag = () => {
    if (!down) return; down = false; rail.classList.remove("is-dragging"); cur.classList.remove("is-down");
    const glide = () => { if (Math.abs(vel) < .5) return; rail.scrollLeft -= vel; vel *= .92; raf = requestAnimationFrame(glide); };
    glide();
  };
  rail.addEventListener("pointerup", endDrag); rail.addEventListener("pointercancel", endDrag);
  rail.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  rail.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") cur.classList.add("is-on"); });
  rail.addEventListener("pointerleave", () => cur.classList.remove("is-on"));
  const step = () => $(".rv").offsetWidth + 20;
  $("#revNext").addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
  $("#revPrev").addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
  rail.addEventListener("keydown", e => { if (e.key === "ArrowRight") rail.scrollBy({ left: step(), behavior: "smooth" }); if (e.key === "ArrowLeft") rail.scrollBy({ left: -step(), behavior: "smooth" }); });

  /* ---------- UGC wall ---------- */
  const TALL = [1, 9];
  const shot = n => `<a href="${url.shop}" class="shot${TALL.includes(n) ? " shot--tall" : ""}"><img src="${IMG}ugc-u${n}.jpg" alt="Taylor Mafia Surf Gang customer photo" loading="lazy">
    <span class="shot__cap"><span>#WearYourOwnWave</span><b>Shop the fit →</b></span></a>`;
  const cta = `<div class="shot__cta"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>
    <strong>Show us your wave.</strong><p>Tag <b>#WearYourOwnWave</b> to be featured on our feed and site.</p><a href="#help" class="btn btn--light">Follow the gang</a></div>`;
  const shots = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(shot);
  shots.splice(5, 0, cta);
  $("#ugcWall").innerHTML = shots.join("");

  /* ---------- Story statement word fill ---------- */
  const stmt = $("#storyStatement");
  [...stmt.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
        const sp = document.createElement("span"); sp.className = "w"; sp.textContent = t; frag.appendChild(sp);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName === "EM") n.classList.add("w");
  });
  const words = $$(".w", stmt);
  const fill = () => {
    const r = stmt.getBoundingClientRect(), vh = window.innerHeight;
    const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    const n = Math.round(prog * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  };
  fill(); window.addEventListener("scroll", fill, { passive: true }); window.addEventListener("resize", fill);
})();
