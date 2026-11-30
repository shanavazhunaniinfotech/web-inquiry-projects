(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var inr = function (n) { return '₹' + n.toLocaleString('en-IN'); };

  /* ---------- Products ---------- */
  var P = {
    lueur:   { name: 'Lueur',  sub: 'Eau de Parfum · 100 ml', price: 3450, img: 'images/lueur-main.jpg' },
    ombre:   { name: 'Ombre',  sub: 'Eau de Parfum · 100 ml', price: 3650, img: 'images/ombre-main.jpg' },
    duo:     { name: 'The Paré Duo', sub: 'Lueur + Ombre · 2 × 100 ml', price: 6290, img: 'images/hero-duo.jpg' },
    tlueur:  { name: 'Lueur Travel', sub: 'Travel spray · 10 ml', price: 690, img: 'images/lueur-closeup.jpg' },
    tombre:  { name: 'Ombre Travel', sub: 'Travel spray · 10 ml', price: 690, img: 'images/ombre-lifestyle.jpg' },
    disc:    { name: 'Discovery Set', sub: 'Lueur & Ombre · 2 × 10 ml', price: 1190, img: 'images/lueur-notes.jpg' }
  };
  var UPSELLS = [
    { id: 'disc', tag: 'Try both', note: 'Both scents, 10 ml each', was: 1380 },
    { id: 'tlueur', tag: 'Pocket size', note: 'Lueur on the go' },
    { id: 'tombre', tag: 'Pocket size', note: 'Ombre for the night' },
    { id: 'duo', tag: 'Save ₹810', note: 'Both full bottles', was: 7100 },
    { id: 'lueur', tag: 'Bestseller', note: 'The glow · 100 ml' },
    { id: 'ombre', tag: 'New', note: 'The shadow · 100 ml' }
  ];
  var GOAL = 4000, WRAP = 149;

  /* ---------- Marquees: fill + duplicate for a seamless loop ---------- */
  $$('.marquee').forEach(function (m) {
    var track = $('.marquee__track', m);
    var items = Array.prototype.slice.call(track.children);
    var guard = 0;
    while (track.scrollWidth < window.innerWidth * 1.2 && guard++ < 8) {
      items.forEach(function (it) { track.appendChild(it.cloneNode(true)); });
    }
    Array.prototype.slice.call(track.children).forEach(function (it) {
      var c = it.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c);
    });
    track.style.setProperty('--dur', (track.scrollWidth / 2 / (+m.dataset.speed || 40)) + 's');
  });

  /* ---------- Reviews ---------- */
  var REVIEWS = [
    ['Ananya S.', 'Mumbai', 'lueur', 'It smells like fresh laundry and roses in the sun. I get compliments every single time I wear it to work.'],
    ['Rohan M.', 'Bengaluru', 'ombre', 'Warm, smoky-sweet and so classy. Lasted through a whole wedding night — easily 10 hours.'],
    ['Ishita K.', 'Delhi', 'lueur', 'Finally a perfume that feels expensive without being loud. The bottle looks stunning on my dresser.'],
    ['Karan P.', 'Pune', 'ombre', 'The tonka and sandalwood dry-down is addictive. My partner keeps stealing it.'],
    ['Meera J.', 'Ahmedabad', 'lueur', 'Light, elegant and lasts longer than my international perfumes. The packaging felt like a gift.'],
    ['Aditya R.', 'Hyderabad', 'ombre', 'Bought the duo. Lueur for office, Ombre for evenings — perfect combination.']
  ];
  var rTrack = $('.reviews__track');
  var star5 = new Array(6).join('<svg><use href="#i-star"/></svg>');
  var rHTML = REVIEWS.map(function (r) {
    return '<article class="rcard"><div class="rcard__top"><div class="stars sm">' + star5 + '</div>' +
      '<span class="rcard__prod' + (r[2] === 'ombre' ? ' rcard__prod--o' : '') + '">' + P[r[2]].name + '</span></div>' +
      '<q>' + r[3] + '</q>' +
      '<div class="rcard__who"><span class="rcard__av">' + r[0][0] + '</span><div><b>' + r[0] + ' <svg><use href="#i-verified"/></svg></b><small>Verified buyer · ' + r[1] + '</small></div></div></article>';
  }).join('');
  rTrack.innerHTML = rHTML + rHTML.replace(/<article class="rcard"/g, '<article class="rcard" aria-hidden="true"');

  /* ---------- Header state + parallax ---------- */
  var header = $('#header');
  var para = $$('[data-parallax]');
  var ticking = false;
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
    para.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      el.style.translate = '0 ' + ((r.top + r.height / 2 - window.innerHeight / 2) * -0.08) + 'px';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- Reveal + counters ---------- */
  function countUp(el) {
    var end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        $$('[data-count]', e.target).forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Rotating word ---------- */
  var words = $$('.rotator__word'), wi = 0;
  setInterval(function () {
    var cur = words[wi]; wi = (wi + 1) % words.length; var nxt = words[wi];
    cur.classList.remove('is-in'); cur.classList.add('is-out');
    nxt.classList.remove('is-out'); nxt.classList.add('is-in');
    setTimeout(function () { cur.classList.remove('is-out'); }, 800);
  }, 2400);

  /* ---------- Tabs ---------- */
  var pill = $('.tabs__pill');
  function setTab(id) {
    $$('.tab').forEach(function (t) {
      var on = t.dataset.tab === id;
      t.classList.toggle('is-active', on);
      if (on) { pill.style.width = t.offsetWidth + 'px'; pill.style.transform = 'translateX(' + (t.offsetLeft - 6) + 'px)'; }
    });
    $$('.notes__panel').forEach(function (p) { p.classList.toggle('is-active', p.dataset.panel === id); });
  }
  $$('.tab').forEach(function (t) { t.addEventListener('click', function () { setTab(t.dataset.tab); }); });
  $$('[data-tab-link]').forEach(function (a) { a.addEventListener('click', function () { setTab(a.dataset.tabLink); }); });
  window.addEventListener('load', function () { setTab($('.tab.is-active').dataset.tab); });
  window.addEventListener('resize', function () { setTab($('.tab.is-active').dataset.tab); });
  setTab('lueur');

  /* ---------- Quiz ---------- */
  var qs = $$('.quiz__q'), score = 0, qi = 0;
  var bar = $('[data-quiz-bar]'), stepEl = $('[data-quiz-step]'), res = $('[data-quiz-result]');
  var RES = {
    lueur: 'Bright, airy and effortlessly elegant — your scent is the morning glow. Fresh grapefruit, soft rose and clean musk.',
    ombre: 'Warm, magnetic and unforgettable — your scent is the evening shadow. Tonka, amber and creamy sandalwood.'
  };
  function showQ(i) {
    qs.forEach(function (q, k) { q.classList.toggle('is-active', k === i); });
    bar.style.width = ((i + 1) / 3 * 100) + '%'; stepEl.textContent = i + 1;
  }
  $$('.quiz__opts button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.v === 'l') score++;
      qi++;
      if (qi < qs.length) { showQ(qi); return; }
      var id = score >= 2 ? 'lueur' : 'ombre';
      qs.forEach(function (q) { q.classList.remove('is-active'); });
      $('[data-r-img]').src = P[id].img;
      $('[data-r-name]').textContent = P[id].name;
      $('[data-r-copy]').textContent = RES[id];
      $('[data-r-btn]').textContent = 'Add ' + P[id].name + ' · ' + inr(P[id].price);
      $('[data-r-add]').dataset.add = id;
      res.classList.add('is-active');
      bar.style.width = '100%'; stepEl.textContent = 3;
    });
  });
  $('[data-quiz-restart]').addEventListener('click', function () {
    score = 0; qi = 0; res.classList.remove('is-active'); showQ(0);
  });

  /* ---------- Newsletter ---------- */
  $('[data-news]').addEventListener('submit', function (e) {
    e.preventDefault(); this.style.display = 'none'; $('[data-news-ok]').classList.add('show');
  });

  /* ---------- Mobile menu ---------- */
  var mnav = $('#mnav');
  $$('[data-open-menu]').forEach(function (b) { b.addEventListener('click', function () { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); }); });
  $$('[data-close-menu]').forEach(function (b) { b.addEventListener('click', function () { mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); }); });

  /* ---------- Cart ---------- */
  var cart = [], wrap = false;
  try { var saved = JSON.parse(localStorage.getItem('pare-cart') || 'null'); if (saved) { cart = saved.items || []; wrap = !!saved.wrap; } } catch (e) {}
  function save() { try { localStorage.setItem('pare-cart', JSON.stringify({ items: cart, wrap: wrap })); } catch (e) {} }

  var cartEl = $('#cart'), overlay = $('[data-overlay]');
  function openCart() { cartEl.classList.add('is-open'); overlay.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeCart() { cartEl.classList.remove('is-open'); overlay.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-close-cart]').forEach(function (b) {
    b.addEventListener('click', function () {
      closeCart();
      if (b.dataset.goto) { var t = $(b.dataset.goto); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeCart(); mnav.classList.remove('is-open'); } });

  function add(id) {
    var it = cart.filter(function (c) { return c.id === id; })[0];
    if (it) it.q++; else cart.push({ id: id, q: 1 });
    save(); render(true);
  }
  function setQ(id, d) {
    cart = cart.map(function (c) { if (c.id === id) c.q += d; return c; }).filter(function (c) { return c.q > 0; });
    save(); render();
  }

  var toastT;
  function toast(msg) {
    var t = $('[data-toast]'); $('[data-toast-text]').textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]');
    if (!b) return;
    var id = b.dataset.add; if (!P[id]) return;
    add(id);
    if (b.classList.contains('ucard__add')) { toast(P[id].name + ' added'); }
    else { openCart(); }
  });

  function render(bump) {
    var list = $('[data-cart-list]');
    var count = 0, sub = 0;
    list.innerHTML = cart.map(function (c) {
      var p = P[c.id]; count += c.q; sub += p.price * c.q;
      return '<li class="citem"><img src="' + p.img + '" alt="">' +
        '<div><h4>' + p.name + '</h4><small>' + p.sub + '</small>' +
        '<div class="qty"><button aria-label="Decrease" data-q="' + c.id + '" data-d="-1"><svg><use href="#i-minus"/></svg></button><span>' + c.q + '</span>' +
        '<button aria-label="Increase" data-q="' + c.id + '" data-d="1"><svg><use href="#i-plus"/></svg></button></div></div>' +
        '<div class="citem__r"><span class="citem__price">' + inr(p.price * c.q) + '</span><button class="citem__rm" data-q="' + c.id + '" data-d="-999">Remove</button></div></li>';
    }).join('');
    if (wrap && cart.length) sub += WRAP;

    $('[data-cart-empty]').classList.toggle('show', !cart.length);
    $('[data-cart-items]').textContent = count + (count === 1 ? ' item' : ' items');
    $('[data-subtotal]').textContent = inr(sub);
    var cc = $('[data-cart-count]'); cc.textContent = count; cc.classList.toggle('has', count > 0);
    if (bump) { cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump'); }

    var left = GOAL - sub, pct = Math.min(sub / GOAL * 100, 100);
    $('[data-goal-bar]').style.width = pct + '%';
    $('[data-goal-gift]').classList.toggle('done', left <= 0);
    $('[data-goal-text]').innerHTML = left > 0
      ? 'Add <b>' + inr(left) + '</b> more to unlock a free 10 ml travel spray'
      : '<b>You\'ve unlocked</b> a complimentary 10 ml travel spray ✦';

    // upsells: hide what's already in the bag
    var inBag = cart.map(function (c) { return c.id; });
    $('[data-upsell]').innerHTML = UPSELLS.filter(function (u) { return inBag.indexOf(u.id) < 0; }).slice(0, 4).map(function (u) {
      var p = P[u.id];
      return '<div class="ucard"><div class="ucard__img"><img src="' + p.img + '" alt="" loading="lazy"><span class="ucard__tag">' + u.tag + '</span></div>' +
        '<h5>' + p.name + '</h5><p>' + u.note + '</p>' +
        '<div class="ucard__row"><span><b>' + inr(p.price) + '</b>' + (u.was ? '<s>' + inr(u.was) + '</s>' : '') + '</span>' +
        '<button class="ucard__add" data-add="' + u.id + '" aria-label="Add ' + p.name + '"><svg><use href="#i-plus"/></svg></button></div></div>';
    }).join('');
  }
  $('[data-cart-list]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'); if (b) setQ(b.dataset.q, +b.dataset.d);
  });
  var gw = $('[data-giftwrap]'); gw.checked = wrap;
  gw.addEventListener('change', function () { wrap = gw.checked; save(); render(); });
  var rail = $('[data-upsell]');
  $('[data-up-next]').addEventListener('click', function () { rail.scrollBy({ left: 180, behavior: 'smooth' }); });
  $('[data-up-prev]').addEventListener('click', function () { rail.scrollBy({ left: -180, behavior: 'smooth' }); });
  render();
})();
