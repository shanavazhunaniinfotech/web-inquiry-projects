/* Version 2: product hero, sliding tabs, room points, gift finder and the scrolling artisan journey */
(function () {
  var M = MARA.map, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var G = window.gsap, still = MARA.reduce || !G;

  /* Hero: three featured products */
  var F = [
    { id: 'lidded', h: 'Stack them, store in them, show them off', c: '#C4704F' },
    { id: 'zigzag', h: 'The floor basket with a bold streak', c: '#7D9482' },
    { id: 'vases', h: 'Three vases that never need flowers', c: '#D2B47C' }
  ], cur = -1, timer;
  $('.hero-img').innerHTML = F.map(function (f, i) { return '<img src="' + M[f.id].cut + '" alt="' + M[f.id].name + '"' + (i ? ' style="opacity:0"' : '') + '>'; }).join('');
  $('.hero-n').innerHTML = F.map(function (f, i) { return '<button data-h="' + i + '" aria-label="Show ' + M[f.id].name + '"><img src="' + M[f.id].cut + '" alt=""></button>'; }).join('');
  var imgs = $$('.hero-img img');
  function show(i) {
    if (i === cur) return; var f = F[i], p = M[f.id], old = cur; cur = i;
    $('.hero h1').textContent = f.h; $('.hero-p').textContent = p.text; $('#heroAdd span').textContent = 'Add to cart, ' + MARA.money(p.price); $('#heroAdd').dataset.add = f.id;
    var t = $('.hero-tag'); t.dataset.qv = f.id; $('b', t).textContent = p.name; $('span', t).textContent = MARA.money(p.price) + ' AUD, placeholder';
    $('.hero-v').style.setProperty('--hero', f.c); $$('.hero-n button').forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); });
    imgs.forEach(function (im, n) { im.setAttribute('aria-hidden', n !== i); });
    if (still) { imgs.forEach(function (im, n) { im.style.opacity = n === i ? 1 : 0; }); return; }
    G.killTweensOf(imgs);
    imgs.forEach(function (im, n) { if (n !== i && n !== old) G.set(im, { opacity: 0 }); });
    if (old > -1) G.to(imgs[old], { opacity: 0, xPercent: -34, rotation: -7, duration: .6, ease: 'power2.in' });
    G.fromTo(imgs[i], { opacity: 0, xPercent: old < 0 ? 0 : 34, yPercent: old < 0 ? 14 : 0, rotation: old < 0 ? 0 : 7 }, { opacity: 1, xPercent: 0, yPercent: 0, rotation: 0, duration: 1.1, delay: old < 0 ? .15 : .35, ease: 'power3.out' });
    G.fromTo('.hero-w > *', { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .9, stagger: .09, ease: 'power3.out' });
  }
  function auto() { clearInterval(timer); if (!still) timer = setInterval(function () { if (!document.hidden && scrollY < 500 && !$('.cart.on,.menu.on,dialog[open]')) show((cur + 1) % F.length); }, 7000); }
  $('.hero-n').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { show(+b.dataset.h); clearInterval(timer); } });
  $('.hero').addEventListener('pointerenter', function () { clearInterval(timer); }); $('.hero').addEventListener('pointerleave', auto);
  $('.hero').addEventListener('focusin', function () { clearInterval(timer); });
  show(0); auto();

  /* Tabs */
  var tabs = $$('.tabs [role=tab]'), ind = $('.ind'), panel = $('#tabp');
  function pos() { var a = $('.tabs [aria-selected=true]'); ind.style.width = a.offsetWidth + 'px'; ind.style.transform = 'translateX(' + a.offsetLeft + 'px)'; }
  function pick(b) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t === b); t.tabIndex = t === b ? 0 : -1; }); pos();
    var bar = b.parentNode; bar.scrollTo({ left: b.offsetLeft - 40, behavior: 'smooth' });
    MARA.fill(panel, b.dataset.tab.split(',')); panel.scrollLeft = 0;
    if (!still) G.from(panel.children, { opacity: 0, y: 36, duration: .75, stagger: .07, ease: 'power3.out', clearProps: 'all' });
  }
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
      pop.innerHTML = '<b>' + d.name + '</b><span>' + MARA.money(d.price) + ' AUD</span><button data-add="' + d.id + '">Add to cart</button>'; pop.hidden = false;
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
    var tl = G.timeline({ scrollTrigger: { trigger: '.journey', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 } });
    tl.to(pin, { x: function () { return -dist(); }, ease: 'none' }, 0).to('.j-b', { strokeDashoffset: 0, ease: 'none' }, 0);
  });
  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
