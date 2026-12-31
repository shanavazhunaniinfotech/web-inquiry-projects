/* Version 2: gift bundles, sliding tabs, room points, gift finder and the scrolling artisan journey */
(function () {
  var M = MARA.map, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var G = window.gsap, still = MARA.reduce || !G;

  /* Gift bundles: contents, separate value and bundle price are read from the catalogue */
  $('#bun').innerHTML = MARA.list.filter(function (p) { return p.items; }).map(function (p) {
    return '<article class="bun"><button class="bun-i" data-qv="' + p.id + '" aria-label="View ' + p.name + '"><span class="duo">' + p.items.map(function (i) { return '<span><img src="' + M[i].img + '" alt="' + M[i].name + '" loading="lazy"></span>'; }).join('') + '<em aria-hidden="true">+</em></span></button><div class="bun-t">' + MARA.stars(p) + '<h3><button data-qv="' + p.id + '">' + p.name + '</button></h3><ul>' +
      p.items.map(function (i) { return '<li><span>' + M[i].name + '</span><span>' + MARA.money(M[i].price) + '</span></li>'; }).join('') + '<li class="tot"><span>You save</span><span>' + MARA.money(p.value - p.price) + '</span></li></ul><p class="pc-price">' + MARA.price(p) + '</p><button class="btn atc" data-add="' + p.id + '" aria-label="Add ' + p.name + ' to cart"><span>Add to Cart</span></button></div></article>';
  }).join('');

  /* Tabs */
  var tabs = $$('.tabs [role=tab]'), ind = $('.ind'), panel = $('#grid'), title = $('#shop-title'), base = title.textContent;
  function pos() { var a = $('.tabs [aria-selected=true]'); ind.style.opacity = a ? 1 : 0; if (a) { ind.style.width = a.offsetWidth + 'px'; ind.style.transform = 'translateX(' + a.offsetLeft + 'px)'; } }
  function select(b) { tabs.forEach(function (t, i) { t.setAttribute('aria-selected', t === b); t.tabIndex = t === b || (!b && !i) ? 0 : -1; }); pos(); if (b) b.parentNode.scrollTo({ left: b.offsetLeft - 40, behavior: 'smooth' }); }
  function pick(b) {
    select(b); MARA.fill(panel, b.dataset.tab.split(',')); title.textContent = base; $('#shop-all').hidden = true; $$('[data-cat].sel').forEach(function (x) { x.classList.remove('sel'); });
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  }
  document.addEventListener('mara:cat', function (e) { select(e.detail ? null : tabs[0]); });
  tabs.forEach(function (b, i) { b.tabIndex = i ? -1 : 0; b.addEventListener('click', function () { pick(b); }); b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); pick(n); } }); });
  pos(); addEventListener('resize', pos); if (document.fonts) document.fonts.ready.then(pos);

  /* Shop the room */
  var pop = $('.pop-c'), box = $('.room-i');
  function mark(id) { $$('[data-pt]').forEach(function (p) { p.classList.toggle('on', p.dataset.pt === id); }); $$('[data-li]').forEach(function (l) { l.classList.toggle('on', l.dataset.li === id); }); }
  function shut() { pop.hidden = true; mark(''); }
  $$('[data-pt]').forEach(function (p) {
    p.addEventListener('click', function () {
      if (!pop.hidden && pop.dataset.id === p.dataset.pt) return shut();
      var d = M[p.dataset.pt], x = p.offsetLeft + 26, y = p.offsetTop + 26; pop.dataset.id = d.id; mark(d.id);
      pop.innerHTML = '<b>' + d.name + '</b><span>' + MARA.money(d.price) + ' AUD</span><button data-add="' + d.id + '">Add to Cart</button>'; pop.hidden = false;
      pop.style.left = Math.max(12, Math.min(box.clientWidth - 248, x - 118)) + 'px'; pop.style.top = (y + 170 > box.clientHeight ? y - 36 - pop.offsetHeight : y + 34) + 'px';
      p.after(pop);
    });
    p.addEventListener('mouseenter', function () { if (pop.hidden) mark(p.dataset.pt); }); p.addEventListener('mouseleave', function () { if (pop.hidden) mark(''); });
  });
  $$('[data-li]').forEach(function (l) { l.addEventListener('mouseenter', function () { pop.hidden = true; mark(l.dataset.li); }); l.addEventListener('mouseleave', function () { mark(''); }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.pt,.pop-c') || e.target.closest('.pop-c button')) shut(); });

  /* Gift finder */
  var form = $('.f-l'), names = { house: 'a housewarming', wedding: 'a wedding', birthday: 'a birthday', thanks: 'a thank you', because: 'no reason at all' };
  function find() {
    var o = form.occ.value, b = form.bud.value.split('-').map(Number);
    var r = MARA.list.filter(function (p) { return p.occ.indexOf(o) > -1 && p.price >= b[0] && p.price < b[1]; }).sort(function (x, y) { return !!y.cut - !!x.cut; });
    var n = r.length; r = r.slice(0, 3);
    $('.f-s').textContent = (n === 1 ? 'One good idea' : Math.min(n, 3) + ' good ideas') + ' for ' + names[o];
    MARA.fill($('#found'), r.map(function (p) { return p.id; })); $('#found').scrollLeft = 0;
  }
  form.addEventListener('change', find); form.addEventListener('submit', function (e) { e.preventDefault(); }); find();

  /* Artisan journey: pinned sideways scroll on desktop, natural swipe on touch and small screens */
  if (still || !window.ScrollTrigger) return;
  G.registerPlugin(ScrollTrigger);
  G.matchMedia().add('(min-width:900px)', function () {
    var pin = $('.j-pin'), dist = function () { return Math.max(0, pin.scrollWidth - innerWidth); };
    var tl = G.timeline({ scrollTrigger: { trigger: '.journey', start: function () { return 'top ' + $('.hd').offsetHeight; }, end: function () { return '+=' + dist(); }, pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 } });
    tl.to(pin, { x: function () { return -dist(); }, ease: 'none' }, 0).to('.j-b', { strokeDashoffset: 0, ease: 'none' }, 0);
  });
  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
