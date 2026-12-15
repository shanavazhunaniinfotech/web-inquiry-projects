/* I-Max Fashions prototype: layout scaling, menus, search, filters, quick add, cart. */
(function () {
  var S = window.SITE || {}, base = S.base || '';
  var URL_HOME = base || './', URL_COLL = base + 'collection/', URL_PDP = base + 'product/';
  var html = document.documentElement;
  var D = document.querySelector('.D.site'), M = document.querySelector('.M.site');
  var cur = D, zoom = 1;

  /* ---------- scale the 1440 / 390 layouts to the screen ---------- */
  function fit() {
    var w = html.clientWidth || window.innerWidth;
    var mob = w < 900;
    cur = mob ? M : D;
    var other = mob ? D : M;
    zoom = w / (mob ? 390 : 1440);
    cur.style.display = 'block'; other.style.display = 'none';
    cur.style.zoom = zoom; other.style.zoom = '';
    cur.style.setProperty('--vh', (window.innerHeight / zoom) + 'px');
    if (other.querySelector('.lay.open')) closeAll();
  }
  fit();
  window.addEventListener('resize', fit);

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || cur).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function money(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  function money2(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2); }
  var toastEl = document.querySelector('.toast'), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 2600); }
  function go(u) { location.href = u; }

  /* ---------- overlays ---------- */
  function lay(k, root) { return (root || cur).querySelector('.lay[data-k="' + k + '"]'); }
  function closeAll() {
    $$('.lay.open').forEach(function (l) { l.classList.remove('open'); });
    $$('.sortm').forEach(function (x) { x.remove(); });
    html.classList.remove('lock');
  }
  function open(k) {
    var l = lay(k);
    if (!l) return false;
    closeAll();
    if (l.classList.contains('anch')) { l.classList.add('open'); return true; }
    if (/^(mega|search)/.test(k) && window.scrollY > 0) window.scrollTo(0, 0);
    l.classList.add('open');
    html.classList.add('lock');
    if (k === 'search') { var i = l.querySelector('.sp-q input'); if (i) setTimeout(function () { i.focus(); }, 30); }
    if (k === 'cart') renderCart();
    return true;
  }
  // anchored dropdowns (V1 size filter) move next to their bar
  $$('.lay.anch').forEach(function (l) { var a = l.closest('.site').querySelector(l.dataset.anchor); if (a) a.appendChild(l); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  /* ---------- form-like bits ---------- */
  $$('.field').forEach(function (f) {
    if (f.tagName === 'INPUT') return;
    var i = document.createElement('input');
    i.className = f.className; i.setAttribute('style', f.getAttribute('style') || '');
    var t = txt(f); i.placeholder = t; i.type = /email/i.test(t) ? 'email' : 'text';
    i.setAttribute('aria-label', t);
    f.replaceWith(i);
  });
  $$('.sp-q').forEach(function (q) {
    var i = document.createElement('input');
    i.value = txt(q); i.setAttribute('aria-label', 'Search');
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(URL_COLL); });
    q.innerHTML = ''; q.appendChild(i);
  });

  /* ---------- cart ---------- */
  var KEY = 'imax-proto-cart-' + S.v, cart;
  try { cart = JSON.parse(localStorage.getItem(KEY)); } catch (e) { cart = null; }
  if (!cart) {
    cart = [
      { k: 'tnfHoodM', b: 'The North Face', n: "Men's Half Dome Hoodie", v: 'Summit Navy / M', p: 65, q: 1, img: S.img.tnfHoodM },
      { k: 'huntPuff', b: 'Hunter', n: 'Puffer Slip-On Mule', v: 'Black / 9', p: 110, q: 1, img: S.img.huntPuff }];
  }
  function abs(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }
  cart.forEach(function (l) { l.img = abs(l.img); });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function count() { return cart.reduce(function (a, l) { return a + l.q; }, 0); }
  function sub() { return cart.reduce(function (a, l) { return a + l.p * l.q; }, 0); }
  var tpl = {};
  $$('.cart').forEach(function (c) {
    var line = c.querySelector('.cline');
    if (line) tpl[c.classList.contains('m') ? 'm' : 'd'] = line.cloneNode(true);
  });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderCart() {
    var n = count(), s = sub();
    $$('.cart').forEach(function (c) {
      var t = tpl[c.classList.contains('m') ? 'm' : 'd']; if (!t) return;
      var body = c.querySelector('.c-body');
      $$('.cline, .c-empty', body).forEach(function (x) { x.remove(); });
      var first = body.firstChild;
      if (!cart.length) {
        var e = document.createElement('div'); e.className = 'c-empty';
        e.style.cssText = 'padding:40px 0;text-align:center;color:#686D75;font-size:14px';
        e.textContent = 'Your bag is empty. Add something you love.';
        body.insertBefore(e, first);
      }
      cart.forEach(function (l, i) {
        var el = t.cloneNode(true);
        el.dataset.i = i;
        var img = el.querySelector('img'); img.src = l.img; img.alt = l.n; img.removeAttribute('loading');
        var up = el.querySelector('.up, .tiny.muted'); if (up) up.textContent = l.b;
        var nm = el.querySelector('.cl-n'); if (nm) nm.textContent = l.n;
        var vs = el.querySelectorAll('.cl-top .tiny.muted'); if (vs.length > 1) vs[vs.length - 1].textContent = l.v;
        var pr = el.querySelector('.cl-p'); if (pr) pr.textContent = money(l.p * l.q);
        var q = el.querySelectorAll('.qty > span'); if (q.length === 3) { q[0].dataset.act = 'dec'; q[1].textContent = l.q; q[2].dataset.act = 'inc'; }
        var rm = el.querySelector('.cl-bot a'); if (rm) rm.dataset.act = 'rm';
        body.insertBefore(el, first);
      });
      var hb = c.querySelector('.c-h b .muted'); if (hb) hb.textContent = '(' + n + ')';
      var sb = c.querySelector('.c-sub b'); if (sb) sb.textContent = money(s);
      var f = c.querySelector('.c-f');
      if (f) {
        $$('.tiny.muted', f).forEach(function (x) { if (/interest-free/.test(x.textContent)) x.textContent = 'Taxes calculated at checkout. Or 4 interest-free payments of ' + money2(s / 4) + ' with Shop Pay.'; });
        var co = f.querySelector('.btn-ink'); if (co) { var svg = co.querySelector('svg'); co.textContent = ''; if (svg) co.appendChild(svg); co.appendChild(document.createTextNode('Checkout · ' + money(s))); }
      }
      var bar = c.querySelector('.cbar');
      if (bar) {
        var tiers = bar.querySelector('.tiers'), msg = bar.querySelector('.small'), pg = bar.querySelector('.prog i');
        if (tiers) {
          var t2 = 185;
          msg.innerHTML = s >= t2 ? "<b>You've unlocked free shipping and a free wipe pack.</b>" : s >= 50 ? "<b>You've unlocked free shipping.</b> Add " + money(t2 - s) + ' more for a free Gold Standard wipe pack.' : 'Add <b>' + money(50 - s) + '</b> more for free U.S. shipping.';
          pg.style.width = Math.min(100, s / t2 * 100) + '%';
        } else {
          var sp = msg.querySelector('span');
          var m = s >= 50 ? '<b>Free U.S. shipping unlocked.</b> Nice.' : "You're <b>" + money(50 - s) + '</b> away from free U.S. shipping.';
          if (sp) sp.innerHTML = m; else msg.innerHTML = m;
          pg.style.width = Math.min(100, s / 50 * 100) + '%';
        }
      }
    });
    // header bag counts
    $$('.bagc b, .bagc i').forEach(function (x) { if (/^\d+$/.test(txt(x))) x.textContent = n; });
    $$('header span, header a').forEach(function (x) {
      if (x.children.length === 0 && /^Bag \(\d+\)$/.test(txt(x))) x.textContent = 'Bag (' + n + ')';
      var b = x.querySelector(':scope > b'); if (b && x.querySelector(':scope > svg[data-i=bag]') && /^\d+$/.test(txt(b))) b.textContent = n;
    });
    save();
  }
  function add(item, quiet) {
    var hit = cart.filter(function (l) { return l.k === item.k && l.v === item.v; })[0];
    if (hit) hit.q += 1; else cart.unshift({ k: item.k, b: item.b, n: item.n, v: item.v, p: +item.p, q: 1, img: abs(item.img) });
    renderCart();
    if (!quiet) open('cart');
  }
  function cardItem(pc, size) {
    var sizes = (pc.dataset.s || '').split('|').filter(Boolean);
    var sz = size || sizes[Math.floor((sizes.length - 1) / 2)] || 'One size';
    var img = pc.querySelector('.pimg img');
    return { k: pc.dataset.k, b: pc.dataset.b, n: pc.dataset.n, p: pc.dataset.p, v: (pc.dataset.c || '') + ' / ' + sz, img: img ? img.currentSrc || img.src : '' };
  }
  function rowItem(row) {
    // upsell / look rows: brand, name, price, image
    var img = row.querySelector('img');
    var name = row.querySelector('.up-n, b.small, .small[style*="font-weight"], .cl-n');
    var brand = row.querySelector('.up, .tiny.muted');
    var price = 0;
    $$('b, .small, div', row).forEach(function (x) { var m = txt(x).match(/^\$(\d+(?:\.\d+)?)$/); if (m && !price) price = +m[1]; });
    var nm = name ? txt(name) : (img ? img.alt : 'Item');
    return { k: 'x-' + nm, b: brand ? txt(brand) : '', n: nm, p: price, v: 'One size', img: img ? img.currentSrc || img.src : '' };
  }
  renderCart();

  /* ---------- sort dropdown ---------- */
  function sortMenu(el) {
    var site = el.closest('.site');
    var ex = site.querySelector('.sortm'); if (ex) { ex.remove(); return; }
    var m = document.createElement('div'); m.className = 'sortm';
    ['Featured', 'Bestselling', 'Newest', 'Price: low to high', 'Price: high to low', 'Top rated'].forEach(function (o, i) {
      var d = document.createElement('div'); d.textContent = o; if (i === 0) d.className = 'on';
      d.onclick = function (e) {
        e.stopPropagation();
        var t = el.childNodes[0]; if (t && t.nodeType === 3) t.textContent = 'Sort: ' + o; else el.firstChild.textContent = 'Sort: ' + o;
        m.remove(); toast('Sorted by ' + o.toLowerCase());
      };
      m.appendChild(d);
    });
    var r = el.getBoundingClientRect(), sr = site.getBoundingClientRect();
    m.style.top = ((r.bottom - sr.top) / zoom + 8) + 'px';
    m.style.left = Math.max(8, (r.right - sr.left) / zoom - 240) + 'px';
    site.appendChild(m);
  }

  /* ---------- size / colour pickers on the product page ---------- */
  function pdpSel(root) {
    var s = root.querySelector('.bb .sz.on, .info .sz.on');
    return s ? txt(s) : '';
  }
  function addPdp(root) {
    var P = S.pdp; if (!P) return;
    var sz = pdpSel(root);
    if (!sz) { toast('Pick a size first'); return; }
    var col = root.querySelector('.bb-l b'); col = col ? txt(col) : P.c;
    add({ k: P.k, b: P.b, n: P.n, p: P.p, v: col + ' / ' + sz, img: P.img }, true);
    var bun = root.querySelector('.bundle .ck.on');
    if (bun && P.gs) add({ k: P.gs.k, b: P.gs.b, n: P.gs.n, p: P.gs.p, v: P.gs.c, img: P.gs.img }, true);
    open('cart');
  }

  /* ---------- clicks ---------- */
  var MENU_ITEMS = { 'Men': 'mega-men', 'Brands A–Z': 'mega-brands' };
  document.addEventListener('click', function (e) {
    var t = e.target, el;
    if (!t.closest) return;
    var inLay = t.closest('.lay');
    if (t.closest('.sortm')) return;
    if (!t.closest('.dd, .sel') || !/Sort/.test(txt(t.closest('.dd, .sel') || t))) $$('.sortm').forEach(function (x) { x.remove(); });

    // close buttons & scrims
    if (t.closest('[data-i=close]') || (t.classList.contains('scrim') && inLay)) { e.preventDefault(); closeAll(); return; }

    // cart line actions
    el = t.closest('[data-act]');
    if (el && el.closest('.cline')) {
      e.preventDefault();
      var i = +el.closest('.cline').dataset.i, a = el.dataset.act;
      if (a === 'inc') cart[i].q++;
      if (a === 'dec') { cart[i].q--; if (cart[i].q < 1) cart.splice(i, 1); }
      if (a === 'rm') cart.splice(i, 1);
      renderCart(); return;
    }
    // upsell add buttons inside the cart
    el = t.closest('.up-add, .cart .btn-out, .cart .ul2 .btn');
    if (el && t.closest('.cart')) { e.preventDefault(); var row = el.closest('.up, .ul2'); if (row) { add(rowItem(row), true); toast('Added to your bag'); } return; }
    if (t.closest('.cart .btn-ink, .xp')) { e.preventDefault(); toast('Checkout opens Shopify checkout on the live store.'); return; }
    if (t.closest('.tog')) { t.closest('.tog').classList.toggle('on'); return; }

    // header
    var hd = t.closest('header, .util');
    if (hd && !inLay) {
      if (t.closest('.logo')) { e.preventDefault(); go(URL_HOME); return; }
      if (t.closest('[data-i=menu]')) { open('menu'); return; }
      if (t.closest('.hsearch, .bigsearch, [data-i=search]')) { var sl = lay('search'); if (sl && sl.classList.contains('open')) closeAll(); else open('search'); return; }
      el = t.closest('a, span');
      if (t.closest('.bagc, [data-i=bag]') || (el && /^Bag( \(\d+\))?$/.test(txt(el)))) { e.preventDefault(); open('cart'); return; }
      if (t.closest('[data-i=user]') || (el && /^Account$/.test(txt(el)))) { toast('Account sign-in opens here on the live store.'); return; }
      if (el && /^(Saved)$/.test(txt(el))) { toast('Your saved items appear here.'); return; }
      if (el && /^Store/.test(txt(el))) { toast('Brooklyn store: 1466 Rockaway Pkwy · (718) 272-0196'); return; }
    }
    if (t.closest('.logo')) { e.preventDefault(); go(URL_HOME); return; }

    // product cards
    var pc = t.closest('.pc');
    if (pc) {
      e.preventDefault();
      el = t.closest('.qs');
      if (el) { if (el.classList.contains('x')) { toast('That size is sold out'); return; } add(cardItem(pc, txt(el))); return; }
      if (t.closest('.wish')) { var w = t.closest('.wish'); w.classList.toggle('on'); w.style.color = w.classList.contains('on') ? '#2A4688' : ''; var sv = w.querySelector('svg'); if (sv) sv.setAttribute('fill', w.classList.contains('on') ? 'currentColor' : 'none'); toast(w.classList.contains('on') ? 'Saved to your list' : 'Removed from saved'); return; }
      if (t.closest('.qplus, .qbtn')) {
        if (cur === D && pc.querySelector('.qa')) { add(cardItem(pc)); return; }
        add(cardItem(pc)); return;
      }
      if (t.closest('.sw')) return;
      go(URL_PDP); return;
    }
    if (t.closest('.sp-p, .mcard[href]') && t.closest('.sp-p')) { e.preventDefault(); go(URL_PDP); return; }

    // product page
    var bb = t.closest('.info, .bb, .sticky-atc');
    if (S.page === 'pdp') {
      el = t.closest('.sz');
      if (el && el.closest('.bb, .info')) {
        if (el.classList.contains('x')) { toast('Sold out in ' + txt(el) + '. We can email you when it is back.'); return; }
        $$('.sz', el.parentNode).forEach(function (x) { x.classList.remove('on'); }); el.classList.add('on');
        var lb = el.closest('.bb-opt'); if (lb) { var b = lb.querySelector('.bb-l b'); if (b) b.textContent = txt(el); }
        $$('.sticky-atc .sel').forEach(function (s) { if (!/^(Size|US|\d|[XSML]{1,3}\b)/.test(txt(s))) return; var svg = s.querySelector('svg'); s.textContent = (S.v === 'v3' ? (cur === D ? 'Size: US ' : 'US ') : 'Size: ') + txt(el); if (svg) s.appendChild(svg); });
        return;
      }
      el = t.closest('.csw');
      if (el) { $$('.csw', el.parentNode).forEach(function (x) { x.classList.remove('on'); }); el.classList.add('on'); return; }
      if (t.closest('.bundle')) { var ck = t.closest('.bundle').querySelector('.ck'); ck.classList.toggle('on'); ck.style.background = ck.classList.contains('on') ? '' : '#fff'; ck.style.color = ck.classList.contains('on') ? '' : 'transparent'; return; }
      if (t.closest('.sticky-atc .sel')) { var bx = $('.bb-opt .szs') || $('.szs'); if (bx) bx.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      el = t.closest('.btn');
      if (el && bb && /Add to bag/i.test(txt(el))) { e.preventDefault(); addPdp(cur); return; }
      if (el && bb && /Buy with|Buy now/i.test(txt(el))) { e.preventDefault(); toast('Express checkout opens Shop Pay on the live store.'); return; }
      if (bb && t.closest('a') && /Size guide|Find my size|More payment/i.test(txt(t.closest('a')))) { e.preventDefault(); toast('Size guide and fit finder open here.'); return; }
    }

    // shop-the-look buttons
    el = t.closest('.btn');
    if (el && /Add all|Add the look/i.test(txt(el))) {
      e.preventDefault();
      var sec = el.closest('section');
      var rows = $$('.mini > a, .lk', sec);
      rows.forEach(function (r) { var it = rowItem(r); it.v = 'M'; add(it, true); });
      open('cart'); return;
    }
    el = t.closest('.mini > a, .lk');
    if (el) { e.preventDefault(); if (t.closest('.add, .ck')) { var it = rowItem(el); it.v = 'M'; add(it); } else go(URL_PDP); return; }

    // filters & sorting
    el = t.closest('.dd, .sel, .ctool span, .mfbar span, .fbtn, .ctool .r > span');
    if (el && !inLay) {
      var label = txt(el);
      if (/^Sort/.test(label)) { if (cur === M && lay('filter')) { open('filter'); return; } sortMenu(el); return; }
      if (el.classList.contains('fbtn') || /filter|^Size|^Brand|^Colou?r|^Price|^Category|^Fit/i.test(label) || el.closest('.mfbar')) {
        var l = lay('filter');
        if (l) { if (l.classList.contains('open')) closeAll(); else open('filter'); return; }
      }
    }
    el = t.closest('.dens span');
    if (el) { $$('span', el.parentNode).forEach(function (x) { x.classList.remove('on'); }); el.classList.add('on'); var g = el.closest('.site').querySelector('.hgrid'); if (g) g.style.gridTemplateColumns = 'repeat(' + txt(el) + ',1fr)'; return; }
    if (inLay && (inLay.dataset.k === 'filter')) {
      el = t.closest('.btn');
      if (el) {
        e.preventDefault();
        if (/Clear/i.test(txt(el))) { $$('.on', inLay).forEach(function (x) { if (!x.closest('.fd-g:first-child')) x.classList.remove('on'); }); toast('Filters cleared'); return; }
        closeAll(); toast('Filters applied'); return;
      }
      if (t.closest('.ul') && /Clear/.test(txt(t.closest('.ul')))) { $$('.on', inLay).forEach(function (x) { x.classList.remove('on'); }); return; }
    }

    // generic toggles (chips, sizes, swatches, checkboxes)
    el = t.closest('.chip');
    if (el && !t.closest('a')) {
      if (t.closest('.sp, .sp-tr')) { go(URL_COLL); return; }
      var grp = el.parentNode;
      if (grp.classList.contains('tabs') || el.closest('.fd-g:first-child, .sh-g:first-child')) { $$('.chip', grp).forEach(function (x) { x.classList.remove('on'); }); el.classList.add('on'); return; }
      el.classList.toggle('on'); return;
    }
    el = t.closest('.sz');
    if (el) { if (!el.classList.contains('x')) el.classList.toggle('on'); return; }
    el = t.closest('.sw');
    if (el && (inLay || t.closest('.side'))) { el.classList.toggle('on'); return; }
    el = t.closest('.ck');
    if (el) { el.classList.toggle('on'); return; }
    el = t.closest('.side label, .fd-g > div, .sh-g label');
    if (el) { var c = el.querySelector('.ck, i'); if (c) { c.classList.toggle('on'); if (c.tagName === 'I') { var on = c.classList.contains('on'); c.style.background = on ? '#17191C' : ''; c.style.borderColor = on ? '#17191C' : ''; } } return; }

    // accordions
    el = t.closest('.acc > div');
    if (el) { var p = el.nextElementSibling; if (p && p.tagName === 'P') { var hidden = p.style.display === 'none'; p.style.display = hidden ? '' : 'none'; } else toast(txt(el) + ': details open here'); return; }
    el = t.closest('.ft-acc > div'); if (el) { toast(txt(el) + ' links open here'); return; }

    // carousels
    el = t.closest('.arrows span, .ar span');
    if (el) {
      var sc = (el.closest('section') || el.closest('.cu') || document).querySelector('.rail, .cu-row, .rvs, .hgrid');
      var dir = el.previousElementSibling ? 1 : -1;
      if (sc) sc.scrollBy({ left: dir * sc.clientWidth * 0.8, behavior: 'smooth' });
      return;
    }

    // newsletter
    el = t.closest('.btn');
    if (el && /Subscribe|Join|Sign up/i.test(txt(el))) {
      e.preventDefault();
      var f = el.parentNode.querySelector('input[type=email]') || (el.closest('.nl, footer') || document).querySelector('input[type=email]');
      if (f && !/.+@.+\..+/.test(f.value)) { toast('Enter your email address'); f.focus(); return; }
      toast("You're in. Check your inbox for 10% off."); if (f) f.value = ''; return;
    }
    if (t.closest('.hot, .dot')) { toast('Tap a product on the right to add it'); return; }

    // every other link: footer links stay put, shop links go to the collection
    el = t.closest('a');
    if (el && el.getAttribute('href') === '#') {
      e.preventDefault();
      if (el.closest('footer')) { toast(txt(el) + ' page opens here'); return; }
      closeAll(); go(URL_COLL); return;
    }
    el = t.closest('footer li');
    if (el) { toast(txt(el) + ' page opens here'); return; }
    el = t.closest('.tl, .cat, .btile, .bt, .tile');
    if (el) { go(URL_COLL); return; }
  }, false);

  /* ---------- desktop mega menus on hover ---------- */
  var hoverT;
  $$('.D header a').forEach(function (a) {
    var k = MENU_ITEMS[txt(a)];
    a.addEventListener('mouseenter', function () {
      clearTimeout(hoverT);
      if (k && lay(k, D)) { hoverT = setTimeout(function () { open(k); }, 120); }
      else if ($$('.lay.open', D).some(function (l) { return /^mega/.test(l.dataset.k); })) closeAll();
    });
    a.addEventListener('mouseleave', function () { clearTimeout(hoverT); });
  });
  $$('.D .lay[data-k^=mega] > .scrim').forEach(function (s) { s.addEventListener('mouseenter', function () { hoverT = setTimeout(closeAll, 150); }); s.addEventListener('mouseleave', function () { clearTimeout(hoverT); }); });

  /* ---------- sticky add to bag ---------- */
  var st = $$('.lay.stick');
  if (st.length) {
    var onScroll = function () {
      var c = cur.querySelector('.bb-cta, .bb .btn-ink, .info .btn-ink');
      var s = cur.querySelector('.lay.stick');
      if (!c || !s) return;
      var r = c.getBoundingClientRect();
      var foot = cur.querySelector('footer'); var fr = foot ? foot.getBoundingClientRect() : { top: 1e9 };
      s.classList.toggle('show', r.bottom < 0 && fr.top > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- mobile gallery counter ---------- */
  $$('.mstack').forEach(function (g) {
    var c = g.parentNode.querySelector('.mcount'); if (!c) return;
    var n = g.children.length;
    g.addEventListener('scroll', function () { c.textContent = (Math.round(g.scrollLeft / g.clientWidth) + 1) + ' / ' + n; }, { passive: true });
    c.textContent = '1 / ' + n;
  });
})();
