/* Taylor Mafia Surf Gang · V2 inner pages (needs core.js) */
(() => {
  const TM = window.TM;
  const { $, $$, money, url, IMG, ICON, PRODUCTS, ORDER, CATS, LOOKS, REVIEWS, FREE_SHIP, lookSum, initials, addToCart, cardHTML, bindGrid, toast, observe } = TM;
  const page = document.body.className.match(/page-(\w+)/)[1];
  const params = new URLSearchParams(location.search);

  /* =================== SHOP / COLLECTION =================== */
  if (page === "shop") {
    const q = (params.get("q") || "").trim().toLowerCase();
    let cat = params.get("c") || "all"; if (!CATS[cat]) cat = "all";
    const state = { price: new Set(), size: new Set(), colour: new Set(), sale: false, sort: "featured" };
    const C = CATS[cat];
    if (q) {
      $("#catTitle").innerHTML = `Results for <em>“${q.replace(/[<>&"]/g, "")}”</em>`;
      $("#catSub").textContent = "Search"; $("#catLead").textContent = "Here’s everything that matches your search.";
      $("#searchInput").value = params.get("q");
    } else {
      const words = C.name.split(" "); const last = words.pop();
      $("#catTitle").innerHTML = (words.length ? words.join(" ") + " " : "") + `<em>${last.toLowerCase() === "all" ? "all" : last}</em>`;
      $("#catSub").textContent = C.sub;
      if (cat !== "all") $("#catLead").textContent = `${C.name} from Taylor Mafia Surf Gang, designed in-house and printed to order just for you.`;
      document.title = `${C.name} · Taylor Mafia Surf Gang`;
    }
    $("#catImg").src = IMG + C.img;
    $(".crumbs span[aria-current]").textContent = q ? "Search" : C.name;
    $$(".cchip").forEach(a => a.classList.toggle("is-on", a.dataset.c === cat && !q));
    const on = $(".cchip.is-on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
    if (["new", "best"].includes(cat)) $$(".hd__link").forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === `../shop/?c=${cat}`));

    // colour swatches built from the catalogue
    const colours = new Map();
    ORDER.forEach(id => PRODUCTS[id].colors.forEach(([n, hex]) => { const key = n.split(" ").pop(); if (!colours.has(key)) colours.set(key, hex); }));
    $("#fColours").innerHTML = [...colours].map(([n, hex]) => `<button type="button" class="fswatch" data-f="colour" data-v="${n}" title="${n}" aria-label="${n}"><i style="background:${hex}"></i></button>`).join("");

    const base = ORDER.filter(id => {
      const p = PRODUCTS[id];
      if (q) return (p.name + " " + p.type + " " + p.tags.join(" ")).toLowerCase().includes(q);
      return cat === "all" || p.tags.includes(cat);
    });
    const grid = $("#shopGrid"); bindGrid(grid);
    function render() {
      let list = base.filter(id => {
        const p = PRODUCTS[id];
        if (state.price.size && ![...state.price].some(r => { const [a, b] = r.split("-").map(Number); return p.price >= a && p.price < b; })) return false;
        if (state.size.size && !p.sizes.some(s => state.size.has(s))) return false;
        if (state.colour.size && !p.colors.some(([n]) => state.colour.has(n.split(" ").pop()))) return false;
        if (state.sale && !p.was) return false;
        return true;
      });
      const s = state.sort;
      if (s === "low") list.sort((a, b) => PRODUCTS[a].price - PRODUCTS[b].price);
      if (s === "high") list.sort((a, b) => PRODUCTS[b].price - PRODUCTS[a].price);
      if (s === "rating") list.sort((a, b) => PRODUCTS[b].rating - PRODUCTS[a].rating || PRODUCTS[b].count - PRODUCTS[a].count);
      if (s === "new") list.sort((a, b) => PRODUCTS[b].tags.includes("new") - PRODUCTS[a].tags.includes("new"));
      grid.innerHTML = list.map(cardHTML).join("");
      $("#resultCount").textContent = `${list.length} ${list.length === 1 ? "style" : "styles"}`;
      const empty = !list.length; $("#shopEmpty").hidden = !empty; grid.hidden = empty;
      if (empty) {
        const filtered = base.length > 0;
        $("#emptyTitle").innerHTML = filtered ? "Nothing matches <em>those filters.</em>" : q ? "No results <em>for that search.</em>" : "New styles are <em>on the way.</em>";
        $("#emptyText").textContent = filtered ? "Try removing a filter or two." : q ? "Try another word, or browse our bestsellers below." : `Fresh ${C.name.toLowerCase()} pieces are dropping soon. Join the list and be first to know.`;
        $("#emptyForm").hidden = filtered || !!q;
      }
      // applied chips
      const chips = [];
      state.price.forEach(v => chips.push(["price", v, { "0-30": "Under $30", "30-60": "$30 – $60", "60-999": "$60+" }[v]]));
      state.size.forEach(v => chips.push(["size", v, "Size " + v]));
      state.colour.forEach(v => chips.push(["colour", v, v]));
      if (state.sale) chips.push(["sale", "1", "On sale"]);
      $("#applied").innerHTML = chips.map(([f, v, l]) => `<button type="button" data-rmf="${f}" data-v="${v}">${l} ×</button>`).join("") + (chips.length > 1 ? `<button type="button" class="applied__clear" data-clear>Clear all</button>` : "");
      $("#fCount").textContent = chips.length ? `(${chips.length})` : "";
      syncControls();
    }
    function syncControls() {
      $$('#filters input[data-f="price"]').forEach(i => i.checked = state.price.has(i.value));
      $$('#filters input[data-f="sale"]').forEach(i => i.checked = state.sale);
      $$('#filters [data-f="size"]').forEach(b => b.classList.toggle("is-on", state.size.has(b.dataset.v)));
      $$('#filters [data-f="colour"]').forEach(b => b.classList.toggle("is-on", state.colour.has(b.dataset.v)));
    }
    const toggle = (set, v) => set.has(v) ? set.delete(v) : set.add(v);
    $("#filters").addEventListener("change", e => {
      const i = e.target; if (i.dataset.f === "price") toggle(state.price, i.value); if (i.dataset.f === "sale") state.sale = i.checked; render();
    });
    $("#filters").addEventListener("click", e => {
      const b = e.target.closest("button[data-f]"); if (!b) return;
      toggle(b.dataset.f === "size" ? state.size : state.colour, b.dataset.v); render();
    });
    $("#applied").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.clear !== undefined) return clearAll();
      const f = b.dataset.rmf, v = b.dataset.v;
      if (f === "sale") state.sale = false; else state[f].delete(v);
      render();
    });
    const clearAll = () => { state.price.clear(); state.size.clear(); state.colour.clear(); state.sale = false; render(); };
    $("#clearAll").addEventListener("click", clearAll);
    $("#sortSel").addEventListener("change", e => { state.sort = e.target.value; render(); });
    if (cat === "new") { state.sort = "new"; $("#sortSel").value = "new"; }
    const filters = $("#filters");
    const closeF = () => { filters.classList.remove("is-open"); document.body.classList.remove("lock"); };
    $("#filterOpen").addEventListener("click", () => { filters.classList.add("is-open"); document.body.classList.add("lock"); });
    $("#filterClose").addEventListener("click", closeF);
    $("#filterApply").addEventListener("click", closeF);
    $("#emptyForm").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("You’re on the list. We’ll let you know 🌊"); });
    render();
  }

  /* =================== PRODUCT =================== */
  if (page === "product") {
    let id = params.get("p"); if (!PRODUCTS[id]) id = "hood";
    const p = PRODUCTS[id];
    let colour = 0, size = Math.min(1, p.sizes.length - 1), qty = 1;
    document.title = `${p.name} · Taylor Mafia Surf Gang`;
    const mainCat = ["men", "women", "hats", "shoes", "bags", "mugs"].find(t => p.tags.includes(t)) || "all";
    $("#crumbCat").textContent = CATS[mainCat].name; $("#crumbCat").parentElement.href = url.cat(mainCat);
    $("#crumbName").textContent = p.name;
    $("#pName").textContent = p.name;
    $("#pRating").textContent = `${p.rating} · ${p.count} reviews`;
    $("#pPrice").textContent = money(p.price);
    if (p.was) { $("#pWas").hidden = false; $("#pWas").textContent = money(p.was); $("#pSave").hidden = false; $("#pSave").textContent = `Save ${Math.round((1 - p.price / p.was) * 100)}%`; }
    if (p.badge) { const b = $("#pBadge"); b.hidden = false; b.textContent = { best: "Bestseller", new: "New", sale: "On sale" }[p.badge]; b.classList.add("pbadge--" + p.badge); }
    $("#pDesc").textContent = p.desc; $("#accDesc").textContent = p.desc;
    $("#accType").textContent = `Product type: ${p.type}`; $("#accSizes").textContent = p.sizes.join(", ");

    // gallery
    const pics = [p.img, p.alt].filter(Boolean);
    $("#galleryMain").innerHTML = pics.map((s, i) => `<figure class="gallery__slide${i === 0 ? " is-on" : ""}${s === p.img ? " is-product" : ""}"><img src="${s}" alt="${p.name}${i ? " – view " + (i + 1) : ""}"></figure>`).join("")
      + (pics.length > 1 ? `<div class="gallery__dots">${pics.map((_, i) => `<i class="${i === 0 ? "is-on" : ""}"></i>`).join("")}</div>` : "")
      + `<button type="button" class="gallery__zoom" aria-label="Zoom image"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg></button>`;
    $("#thumbs").innerHTML = pics.length > 1 ? pics.map((s, i) => `<button type="button" class="${i === 0 ? "is-on" : ""}" data-i="${i}"><img src="${s}" alt=""></button>`).join("") : "";
    if (pics.length < 2) $("#gallery").classList.add("gallery--single");
    const showPic = i => { $$(".gallery__slide").forEach((f, k) => f.classList.toggle("is-on", k === i)); $$("#thumbs button, .gallery__dots i").forEach(b => b.classList.toggle("is-on", +(b.dataset.i ?? [...b.parentElement.children].indexOf(b)) === i)); };
    $("#thumbs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showPic(+b.dataset.i); });
    let gx = null, gi = 0;
    const gm = $("#galleryMain");
    gm.addEventListener("touchstart", e => { gx = e.touches[0].clientX; }, { passive: true });
    gm.addEventListener("touchend", e => { if (gx === null || pics.length < 2) return; const dx = e.changedTouches[0].clientX - gx; if (Math.abs(dx) > 40) { gi = (gi + (dx < 0 ? 1 : -1) + pics.length) % pics.length; showPic(gi); } gx = null; });
    gm.addEventListener("mousemove", e => { const f = $(".gallery__slide.is-on", gm); if (!gm.classList.contains("is-zoom")) return; const r = gm.getBoundingClientRect(); f.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; });
    gm.addEventListener("click", () => gm.classList.toggle("is-zoom"));
    gm.addEventListener("mouseleave", () => gm.classList.remove("is-zoom"));

    // options
    const renderOpts = () => {
      $("#pColours").innerHTML = p.colors.map(([n, hex], i) => `<button type="button" class="${i === colour ? "is-on" : ""}" data-c="${i}" aria-label="${n}" title="${n}"><i style="background:${hex}"></i></button>`).join("");
      $("#colourName").textContent = p.colors[colour][0];
      $("#pSizes").innerHTML = p.sizes.map((s, i) => `<button type="button" class="${i === size ? "is-on" : ""}" data-s="${i}">${s}</button>`).join("");
      $("#qVal").textContent = qty; $("#addPrice").textContent = money(p.price * qty);
      $("#sbMeta").textContent = `${p.colors[colour][0]} · ${p.sizes[size]} · ${money(p.price)}`;
      const net = TM.totals().net, left = Math.max(0, FREE_SHIP - net - p.price * qty);
      $("#pdpShip").innerHTML = left === 0 ? `${ICON.check}<span>This order qualifies for <b>free shipping</b></span>` : `${ICON.check}<span>Add <b>${money(left)}</b> more after this for <b>free shipping</b></span>`;
    };
    $("#pColours").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { colour = +b.dataset.c; renderOpts(); } });
    $("#pSizes").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { size = +b.dataset.s; renderOpts(); } });
    $("#qMinus").addEventListener("click", () => { qty = Math.max(1, qty - 1); renderOpts(); });
    $("#qPlus").addEventListener("click", () => { qty = Math.min(10, qty + 1); renderOpts(); });
    const add = () => addToCart(id, p.sizes[size], qty);
    $("#addBtn").addEventListener("click", add);
    $("#sbAdd").addEventListener("click", add);
    $("#buyNow").addEventListener("click", () => { addToCart(id, p.sizes[size], qty, { open: false }); location.href = url.cart; });
    $("#wishBtn").addEventListener("click", e => { const b = e.currentTarget; b.classList.toggle("is-on"); toast(b.classList.contains("is-on") ? "Saved to your wishlist ♥" : "Removed from wishlist"); });
    TM.onCart(renderOpts);
    renderOpts();

    // size guide modal
    const modal = $("#sizeModal");
    const closeModal = () => { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); };
    $("#sizeGuideBtn").addEventListener("click", () => { modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); });
    modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close-modal]")) closeModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
    if (p.sizes.length === 1) $("#sizeGuideBtn").hidden = true;

    // sticky add-to-bag bar
    $("#sbImg").src = p.img; $("#sbName").textContent = p.name;
    const sb = $("#stickyBuy");
    new IntersectionObserver(([en]) => { const show = !en.isIntersecting && en.boundingClientRect.top < 0; sb.classList.toggle("is-on", show); sb.setAttribute("aria-hidden", !show); }).observe($("#addBtn"));

    // complete the look
    const L = LOOKS.find(l => l.items.some(it => it.id === id));
    if (L) {
      $("#pdpLook").hidden = false;
      $("#lookItems").innerHTML = L.items.map(it => { const q2 = PRODUCTS[it.id];
        return `<a href="${url.product(it.id)}" class="lb${it.id === id ? " is-this" : ""}"><span class="lb__img"><img src="${q2.img}" alt="${q2.name}" loading="lazy"></span><span class="lb__name">${q2.name}</span><span class="lb__price">${money(q2.price)}</span></a>`; }).join('<i class="lb__plus">+</i>');
      $("#lbWas").textContent = money(lookSum(L)); $("#lbTotal").textContent = money(lookSum(L) * 0.9);
      $("#lbAdd").addEventListener("click", () => { L.items.forEach(it => addToCart(it.id, null, 1, { open: false })); TM.openCart(); toast("Full look added · 10% bundle saving applied"); });
    }

    // reviews
    const mine = REVIEWS.filter(r => r.p === id);
    const list = mine.length ? [...mine, ...REVIEWS.filter(r => r.p !== id)].slice(0, 6) : REVIEWS.slice(0, 6);
    $("#rAvg").textContent = p.rating; $("#rCount").textContent = `${p.count} verified reviews`;
    $("#rGrid").innerHTML = list.map(r => { const rp = PRODUCTS[r.p];
      return `<article class="rv rv--grid"><div class="rv__top"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><span class="rv__verified">${ICON.check}Verified buyer</span></div>
        <h3>${r.t}</h3><p>${r.b}</p>
        <div class="rv__who"><span class="rv__av">${initials(r.n)}</span><div><strong>${r.n}</strong><span>Purchased: ${rp.name}</span></div></div></article>`; }).join("");
    $("#writeReview").addEventListener("click", () => toast("Reviews are collected after purchase via your review app"));

    // related
    const rel = ORDER.filter(k => k !== id).sort((a, b) => PRODUCTS[b].tags.filter(t => p.tags.includes(t)).length - PRODUCTS[a].tags.filter(t => p.tags.includes(t)).length).slice(0, 4);
    const rg = $("#relatedGrid"); rg.innerHTML = rel.map(cardHTML).join(""); bindGrid(rg);
  }

  /* =================== CART =================== */
  if (page === "cart") {
    let code = null; try { code = localStorage.getItem("tmsg-code"); } catch (e) {}
    function renderPage() {
      const cart = TM.cart(), { count, sub, saving, net } = TM.totals();
      const gift = $("#cpGift").checked && count ? 4 : 0;
      const disc = code ? (net) * 0.10 : 0;
      const after = net - disc;
      $("#cpCount").textContent = `(${count})`;
      $("#cpFull").hidden = !count; $("#cpEmpty").hidden = !!count;
      $("#cpLines").innerHTML = cart.map((l, i) => { const p = PRODUCTS[l.id];
        return `<li class="cpline"><a href="${url.product(l.id)}" class="cpline__img"><img src="${p.img}" alt="${p.name}"></a>
          <div class="cpline__info"><a href="${url.product(l.id)}"><strong>${p.name}</strong></a><span>${l.size} · ${money(p.price)}</span><button type="button" class="line__remove" data-rm="${i}">Remove</button></div>
          <div class="qty"><button type="button" data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button type="button" data-inc="${i}" aria-label="Increase">+</button></div>
          <strong class="cpline__total">${money(p.price * l.qty)}</strong></li>`; }).join("");
      const left = Math.max(0, FREE_SHIP - after), pct = Math.min(100, after / FREE_SHIP * 100);
      $("#cpShipMsg").innerHTML = TM.shipMsg(left); $("#cpShipBar").style.width = pct + "%"; $("#cpShipWave").style.left = pct + "%";
      $("#sSub").textContent = money(sub);
      $("#sBundleRow").hidden = !saving; $("#sBundle").textContent = "−" + money(saving);
      $("#sCodeRow").hidden = !code; $("#sCodeName").textContent = code || ""; $("#sCode").textContent = "−" + money(disc);
      $("#sGiftRow").hidden = !gift;
      $("#sShip").textContent = left === 0 ? "Free" : "Calculated at checkout";
      $("#sTotal").textContent = money(after + gift);
      const ups = TM.cart().length ? ["rope", "tumbler", "mug", "cross", "coaster", "bucket", "snap", "fanny"].filter(id => !cart.some(l => l.id === id)).slice(0, 4) : ["hood", "jacket", "snap", "shoes"];
      $("#cpUpsell").innerHTML = ups.map(cardHTML).join("");
    }
    $("#cpLines").addEventListener("click", e => TM.lineAction(e.target));
    $("#cpGift").addEventListener("change", renderPage);
    $("#codeForm").addEventListener("submit", e => {
      e.preventDefault(); const v = $("#codeIn").value.trim().toUpperCase();
      if (v === "WAVE10") { code = v; try { localStorage.setItem("tmsg-code", v); } catch (er) {} toast("WAVE10 applied · 10% off"); $("#codeIn").value = ""; }
      else toast(v ? "That code isn’t valid" : "Enter a discount code");
      renderPage();
    });
    $("#sCodeRm").addEventListener("click", () => { code = null; try { localStorage.removeItem("tmsg-code"); } catch (er) {} renderPage(); });
    $("#cpCheckout").addEventListener("click", () => toast("Prototype: this goes to Shopify checkout"));
    bindGrid($("#cpUpsell"));
    TM.onCart(renderPage);
    renderPage();
  }

  /* =================== ABOUT =================== */
  if (page === "about") {
    const shots = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12];
    const html = shots.map(n => `<figure><img src="${IMG}ugc-u${n}.jpg" alt="Taylor Mafia Surf Gang customer photo" loading="lazy"></figure>`).join("");
    $("#aGallery").innerHTML = `<div class="agallery__row">${html}${html}</div>`;
  }

  /* =================== CONTACT =================== */
  if (page === "contact") {
    $("#contactForm").addEventListener("submit", e => {
      e.preventDefault(); const f = e.target;
      const ok = f.name.value.trim() && /\S+@\S+\.\S+/.test(f.email.value) && f.message.value.trim();
      $("#cErr").hidden = !!ok;
      $$(".field input[required], .field textarea", f).forEach(i => i.classList.toggle("is-bad", !i.value.trim() || (i.type === "email" && !/\S+@\S+\.\S+/.test(i.value))));
      if (!ok) return;
      f.hidden = true; $("#contactOk").hidden = false; window.scrollTo({ top: $("#contactOk").getBoundingClientRect().top + scrollY - 140, behavior: "smooth" });
    });
  }

  /* =================== FAQ =================== */
  if (page === "faq") {
    let group = "all";
    const filter = () => {
      const q = $("#faqQ").value.trim().toLowerCase(); let any = false;
      $$(".faq__group").forEach(g => {
        let vis = 0;
        $$(".acc__item", g).forEach(it => { const m = !q || it.textContent.toLowerCase().includes(q); it.hidden = !m; if (m) vis++; });
        const show = (group === "all" || g.dataset.g === group) && vis > 0; g.hidden = !show; if (show) any = true;
      });
      $("#faqNone").hidden = any;
    };
    $$(".ftab").forEach(t => t.addEventListener("click", () => { group = t.dataset.g; $$(".ftab").forEach(x => x.classList.toggle("is-active", x === t)); filter(); }));
    $("#faqQ").addEventListener("input", filter);
    $("#faqSearch").addEventListener("submit", e => e.preventDefault());
    const h = location.hash.slice(1);
    if (h && $(`.ftab[data-g="${h}"]`)) { $(`.ftab[data-g="${h}"]`).click(); const first = $(`#${h} .acc__q`); if (first) first.click(); }
  }

  /* =================== ACCOUNT =================== */
  if (page === "account") {
    $$(".atab").forEach(t => t.addEventListener("click", () => {
      $$(".atab").forEach(x => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t); });
      $$(".aform").forEach(f => f.hidden = f.dataset.t !== t.dataset.t);
    }));
    $("#formIn").addEventListener("submit", e => { e.preventDefault(); toast("Prototype: sign-in connects to Shopify customer accounts"); });
    $("#formUp").addEventListener("submit", e => { e.preventDefault(); toast("Welcome to the gang 🌊 (prototype)"); });
    $("#forgot").addEventListener("click", e => { e.preventDefault(); toast("We’ll email you a reset link (prototype)"); });
    $("#trackForm").addEventListener("submit", e => { e.preventDefault(); toast("Prototype: this opens your Shopify order status page"); });
    if (location.hash === "#track") $("#tOrder").focus({ preventScroll: true });
  }

  observe();
})();
