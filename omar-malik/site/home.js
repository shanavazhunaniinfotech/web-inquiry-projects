/* Sufra homepage interactions (homepage only) */
(function () {
  var D = window.SUFRA_DATA, IMG = window.SUFRA_IMG, T = function (k) { return window.SufraI18n.t(k); };
  var ic = window.SufraIc;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var byId = function (id) { return D.filter(function (r) { return r.id === id; })[0]; };
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- header goes solid after the hero ---------- */
  var hdr = $('.hdr');
  function onHdr() { if (hdr) hdr.classList.toggle('solid', window.scrollY > window.innerHeight * 0.75); }
  window.addEventListener('scroll', onHdr, { passive: true }); onHdr();

  /* ---------- hero entrance ---------- */
  ['.hx__live', '.hx__t', '.hx__sub', '.ask', '.hx__pop', '.hx__stage'].forEach(function (s, i) {
    var el = $(s); if (!el) return; el.classList.add('rise'); el.style.animationDelay = (0.1 + i * 0.12) + 's';
  });

  /* ---------- live counter ---------- */
  var live = 1284, liveEl = document.getElementById('liveN');
  setInterval(function () { live += Math.random() > 0.55 ? -1 : 1; liveEl.textContent = live.toLocaleString('en'); }, 2200);

  /* ---------- rotating word ---------- */
  var rot = document.getElementById('rot'), wi = 0, rotTimer;
  function words() { return T('h.words').split('|'); }
  function setWord(first) {
    var w = words(); if (first) { rot.innerHTML = '<em>' + w[0] + '</em>'; wi = 0; return; }
    wi = (wi + 1) % w.length;
    var old = rot.querySelector('em'); var nx = document.createElement('em'); nx.className = 'in'; nx.textContent = w[wi]; rot.appendChild(nx);
    requestAnimationFrame(function () { requestAnimationFrame(function () { nx.className = ''; if (old) old.className = 'out'; }); });
    setTimeout(function () { if (old && old.parentNode) old.remove(); }, 1000);
  }
  setWord(true);
  if (!reduce) rotTimer = setInterval(setWord, 2600);

  /* ---------- card deck ---------- */
  var deckIds = ['olivo', 'layali', 'rooftop', 'sakura', 'jardin'], deck = document.getElementById('deck');
  deck.innerHTML = deckIds.map(function (id) {
    var r = byId(id);
    return '<figure class="dc"><img src="' + IMG(r.img, 800) + '" alt="' + r.name + '"><span class="dc__tag">' + r.badge + '</span><span class="dc__r">' + r.rating + '</span><figcaption class="dc__b"><small>' + r.cuisine + ' · ' + r.area + '</small><b>' + r.name + '</b><span>' + r.slots.length + ' tables tonight</span><div class="dc__s">' + r.slots.slice(0, 3).map(function (s) { return '<a href="reserve/?id=' + r.id + '&time=' + s + '">' + s + '</a>'; }).join('') + '</div></figcaption></figure>';
  }).join('');
  var cards = [].slice.call(deck.children), top = 0;
  function layDeck() { cards.forEach(function (c, i) { var p = (i - top + cards.length) % cards.length; c.className = 'dc' + (p < 3 ? ' p' + p : ' gone'); }); }
  layDeck();
  function nextCard() { var cur = cards[top]; cur.className = 'dc gone'; top = (top + 1) % cards.length; setTimeout(layDeck, 60); }
  var deckTimer = !reduce && setInterval(nextCard, 4200);
  deck.addEventListener('click', function (e) { if (e.target.closest('a')) return; nextCard(); clearInterval(deckTimer); deckTimer = setInterval(nextCard, 4200); });

  /* ---------- live booking pings ---------- */
  var people = [['Leila', '1494790108377-be9c29b29330'], ['Marc', '1500648767791-00dcc994a43e'], ['Sara', '1438761681033-6461ffad8d80'], ['Omar', '1507003211169-0a1dd7228f2d']];
  var ping = document.getElementById('ping'), pi = 0;
  function showPing() {
    var p = people[pi % people.length], r = D[(pi * 3) % D.length], g = 2 + (pi % 4);
    ping.classList.add('hide');
    setTimeout(function () {
      ping.innerHTML = '<img src="' + IMG(p[1], 100) + '" alt=""><div><b>' + p[0] + ' booked ' + r.name + '</b><small>' + g + ' guests · ' + r.slots[pi % r.slots.length] + ' · just now</small></div><em>✓</em>';
      ping.classList.remove('hide');
    }, 450);
    pi++;
  }
  showPing(); if (!reduce) setInterval(showPing, 3800);

  /* ---------- glow + deck parallax ---------- */
  var hx = document.getElementById('hx'), glow = document.getElementById('glow');
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    hx.addEventListener('mousemove', function (e) {
      var b = hx.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      glow.style.left = (x * 100) + '%'; glow.style.top = (y * 100) + '%';
      deck.style.transform = 'rotateY(' + ((x - .5) * 8) + 'deg) rotateX(' + ((.5 - y) * 6) + 'deg)';
    });
    var go = $('.ask__go');
    go.addEventListener('mousemove', function (e) { var b = go.getBoundingClientRect(); go.style.setProperty('--mx', (e.clientX - b.left) + 'px'); go.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
  }
  deck.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)';
  deck.style.transformStyle = 'preserve-3d';

  /* ---------- marquee driven by scroll velocity ---------- */
  var mq = document.getElementById('mq');
  mq.innerHTML += mq.innerHTML;
  var mx = 0, vel = 0, lastY = window.scrollY, rtl = function () { return document.documentElement.dir === 'rtl'; };
  function mqLoop() {
    var y = window.scrollY; vel = vel * 0.9 + Math.abs(y - lastY) * 0.06; lastY = y;
    if (!reduce) mx -= 0.6 + Math.min(vel, 8);
    var half = mq.scrollWidth / 2; if (-mx > half) mx += half;
    mq.style.transform = 'translateX(' + (rtl() ? -mx : mx) + 'px)';
    requestAnimationFrame(mqLoop);
  }
  requestAnimationFrame(mqLoop);

  /* ---------- tonight: live clock + draggable track ---------- */
  function clock() { var d = new Date(); document.getElementById('clock').textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  clock(); setInterval(clock, 20000);
  var track = document.getElementById('track');
  var feat = { olivo: 'Terrace', layali: 'Halal', saffron: 'Halal', sakura: 'Fine dining', jardin: 'Fine dining', ember: 'Terrace', harbour: 'Sea view', rooftop: 'Sea view' };
  function renderTrack() {
    track.innerHTML = D.map(function (r, i) {
      var left = 2 + (i * 5) % 7;
      return '<article class="lc" data-f="' + feat[r.id] + '"><div class="lc__img"><img loading="lazy" src="' + IMG(r.img, 700) + '" alt="' + r.name + '"><img loading="lazy" src="' + IMG(r.dish, 700) + '" alt=""></div>' +
        '<div class="lc__top"><span>' + r.badge + '</span><button type="button" class="lc__fav" aria-label="Save">' + ic('heart', 17) + '</button></div>' +
        '<div class="lc__b"><div class="lc__n"><a href="restaurant/?id=' + r.id + '"><b>' + r.name + '</b></a><span>' + r.rating + '</span></div><div class="lc__m">' + r.cuisine + ' · ' + r.area + ' · ' + r.price + '</div>' +
        '<div class="lc__left">' + left + ' ' + T('h.left') + '<i style="--v:' + (100 - left * 10) + '%"></i></div>' +
        '<div class="lc__s">' + r.slots.slice(0, 4).map(function (s) { return '<a href="reserve/?id=' + r.id + '&time=' + s + '">' + s + '</a>'; }).join('') + '</div></div></article>';
    }).join('');
    applyFilter();
  }
  var curF = 'all';
  function applyFilter() { track.querySelectorAll('.lc').forEach(function (c) { c.classList.toggle('hid', curF !== 'all' && c.dataset.f !== curF); }); track.scrollLeft = 0; bar(); }
  document.getElementById('tnf').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; curF = b.dataset.f; this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); applyFilter(); });
  track.addEventListener('click', function (e) { var f = e.target.closest('.lc__fav'); if (f) { f.classList.toggle('on'); window.SufraToast(f.classList.contains('on') ? 'Saved to favourites' : 'Removed from favourites'); } });
  function bar() { var max = track.scrollWidth - track.clientWidth, w = track.clientWidth / track.scrollWidth * 100; var b = document.getElementById('tnBar'); b.style.width = Math.max(w, 8) + '%'; b.style.marginInlineStart = (max > 0 ? Math.abs(track.scrollLeft) / max * (100 - Math.max(w, 8)) : 0) + '%'; }
  track.addEventListener('scroll', bar, { passive: true });
  var step = function () { var c = track.querySelector('.lc:not(.hid)'); return c ? c.offsetWidth + 22 : 300; };
  document.getElementById('tnNext').addEventListener('click', function () { track.scrollBy({ left: (rtl() ? -1 : 1) * step(), behavior: 'smooth' }); });
  document.getElementById('tnPrev').addEventListener('click', function () { track.scrollBy({ left: (rtl() ? 1 : -1) * step(), behavior: 'smooth' }); });
  var dragging = false, sx = 0, sl = 0, moved = 0;
  track.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dragging = true; moved = 0; sx = e.clientX; sl = track.scrollLeft; });
  window.addEventListener('pointermove', function (e) { if (!dragging) return; var dx = e.clientX - sx; moved = Math.abs(dx); if (moved > 5) track.classList.add('drag'); track.scrollLeft = sl - dx; });
  window.addEventListener('pointerup', function () { if (!dragging) return; dragging = false; setTimeout(function () { track.classList.remove('drag'); }, 30); });
  renderTrack();

  /* ---------- occasions ---------- */
  var OCC = [
    { img: '1550966871-3ed3cdb5ed0c', cap: 'Candlelight, two chairs, no rush.', picks: ['jardin', 'sakura', 'rooftop'] },
    { img: '1544148103-0773bf10d330', cap: 'Quiet tables, fast service.', picks: ['harbour', 'ember', 'olivo'] },
    { img: '1528605248644-14dd04022da1', cap: 'Room for everyone, kids welcome.', picks: ['olivo', 'layali', 'saffron'] },
    { img: '1514933651103-005eec06c04b', cap: 'Cake on the table, music in the air.', picks: ['rooftop', 'layali', 'ember'] },
    { img: '1592861956120-e524fc739696', cap: 'Kitchens open till late.', picks: ['saffron', 'rooftop', 'harbour'] }
  ];
  var ocImg = document.getElementById('ocImg'), ocPicks = document.getElementById('ocPicks'), ocProg = document.getElementById('ocProg'), oi = 0, ocTimer, ocAuto = true;
  ocImg.innerHTML = OCC.map(function (o) { return '<img loading="lazy" src="' + IMG(o.img, 1100) + '" alt="">'; }).join('') + '<figcaption id="ocCap"></figcaption>';
  function setOcc(i) {
    oi = i;
    document.querySelectorAll('#ocList button').forEach(function (b, j) { b.classList.toggle('on', j === i); });
    var imgs = ocImg.querySelectorAll('img');
    imgs.forEach(function (im, j) { im.style.zIndex = j === i ? 2 : 1; if (j === i) { im.classList.remove('on'); void im.offsetWidth; im.classList.add('on'); } });
    setTimeout(function () { imgs.forEach(function (im, j) { if (j !== i) im.classList.remove('on'); }); }, 1100);
    document.getElementById('ocCap').textContent = OCC[i].cap;
    ocPicks.innerHTML = OCC[i].picks.map(function (id) { var r = byId(id); return '<a class="pk" href="restaurant/?id=' + id + '"><img src="' + IMG(r.img, 160) + '" alt=""><div><b>' + r.name + '</b><small>★ ' + r.rating + ' · ' + r.slots[0] + '</small></div></a>'; }).join('');
    [].forEach.call(ocPicks.children, function (p, k) { setTimeout(function () { p.classList.add('in'); }, 250 + k * 120); });
    ocProg.classList.remove('run'); void ocProg.offsetWidth; if (ocAuto && !reduce) ocProg.classList.add('run');
  }
  document.getElementById('ocList').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; ocAuto = false; clearInterval(ocTimer); setOcc(+b.dataset.o); });
  setOcc(0);
  if (!reduce) {
    var ocIO = new IntersectionObserver(function (en) {
      en.forEach(function (x) { clearInterval(ocTimer); if (x.isIntersecting && ocAuto) { setOcc(oi); ocTimer = setInterval(function () { setOcc((oi + 1) % OCC.length); }, 5000); } });
    }, { threshold: 0.35 });
    ocIO.observe(document.getElementById('occ'));
  }

  /* ---------- cuisines with cursor preview ---------- */
  var cu = window.SUFRA_CUISINES.slice(0, 6), counts = [124, 86, 71, 58, 63, 92];
  var list = document.getElementById('cuList'), fl = document.getElementById('cuFloat'), flImg = fl.querySelector('img');
  list.innerHTML = cu.map(function (c, i) { return '<a class="cr rv" href="restaurants/?c=' + c.n + '" data-img="' + IMG(c.img, 600) + '"><em>0' + (i + 1) + '</em><b>' + c.n + '</b><span>' + counts[i] + ' restaurants</span><i>' + ic('arrow', 18) + '</i></a>'; }).join('');
  list.style.isolation = 'isolate';
  var fx = 0, fy = 0, tx = 0, ty = 0, flOn = false;
  list.addEventListener('mouseover', function (e) { var a = e.target.closest('.cr'); if (!a) return; flImg.src = a.dataset.img; fl.classList.add('on'); flOn = true; });
  list.addEventListener('mouseleave', function () { fl.classList.remove('on'); flOn = false; });
  window.addEventListener('mousemove', function (e) { tx = e.clientX + 170; ty = e.clientY; });
  (function follow() { fx += (tx - fx) * 0.14; fy += (ty - fy) * 0.14; if (flOn) fl.style.left = fx + 'px', fl.style.top = fy + 'px'; requestAnimationFrame(follow); })();

  /* ---------- how it works: sticky phone follows the steps ---------- */
  var app = document.getElementById('hwApp');
  function langSrc(src) { var i = src.indexOf('#'); return src.slice(0, i) + '&lang=' + (window.SUFRA_LANG || 'en') + src.slice(i); }
  var lazy = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.src = langSrc(x.target.dataset.src); lazy.unobserve(x.target); } }); }, { rootMargin: '500px' });
  document.querySelectorAll('iframe[data-src]').forEach(function (f) { lazy.observe(f); });
  var stepIO = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      document.querySelectorAll('.hw__step').forEach(function (s) { s.classList.toggle('on', s === x.target); });
      try { if (app.contentWindow && app.getAttribute('src')) app.contentWindow.location.hash = x.target.dataset.s; } catch (e) {}
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('.hw__step').forEach(function (s) { stepIO.observe(s); });

  /* app section phones: scale the 390px app into the frame */
  function fitPh() { document.querySelectorAll('.ap__ph').forEach(function (p) { var f = p.querySelector('iframe'); f.style.transform = 'scale(' + ((p.clientWidth - 16) / 390) + ')'; }); }
  fitPh(); window.addEventListener('resize', fitPh);

  /* ---------- counters ---------- */
  var cIO = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return; cIO.unobserve(x.target);
      var el = x.target, to = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', t0 = performance.now(), dur = reduce ? 1 : 1600;
      (function tick(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = (to * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suf; if (p < 1) requestAnimationFrame(tick); })(t0);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(function (el) { cIO.observe(el); });

  /* ---------- reviews ---------- */
  var RV = [['Booked the terrace in 20 seconds. The cake we added was waiting at the table.', 'Leila H.', '1494790108377-be9c29b29330', 'Olivo Trattoria'], ['Finally an app that speaks Arabic properly — even the reminders.', 'Noura S.', '1438761681033-6461ffad8d80', 'Layali Mezze'], ['Changed our time from the WhatsApp message. Zero phone calls.', 'Marc D.', '1500648767791-00dcc994a43e', 'Harbour Brasserie'], ['The live floor plan let me pick the window seat. Small thing, huge difference.', 'Omar K.', '1507003211169-0a1dd7228f2d', 'Sakura Omakase'], ['We book every Friday family dinner here now. Kids menu filter is gold.', 'Ana R.', '1494790108377-be9c29b29330', 'Saffron House']];
  var rv = RV.map(function (r) { return '<figure class="rq"><span class="stars">★★★★★</span><p>“' + r[0] + '”</p><div><img src="' + IMG(r[2], 100) + '" alt=""><span><b>' + r[1] + '</b>' + r[3] + '</span></div></figure>'; }).join('');
  document.getElementById('rvw').innerHTML = rv + rv;

  /* ---------- owners parallax ---------- */
  var owImg = document.getElementById('owImg'), fls = document.querySelectorAll('.fl');
  function par() {
    if (reduce) return;
    var b = owImg.getBoundingClientRect(), p = (b.top + b.height / 2 - innerHeight / 2) / innerHeight;
    if (Math.abs(p) < 1.2) { owImg.style.transform = 'translateY(' + (p * 30) + 'px)'; fls.forEach(function (f, i) { f.style.transform = 'translateY(' + (p * (-60 - i * 40)) + 'px)'; }); }
  }
  window.addEventListener('scroll', par, { passive: true }); par();

  /* ---------- heading word reveal ---------- */
  function splitHeads() {
    document.querySelectorAll('.sec .hh').forEach(function (h) {
      if (h.closest('.hw__steps') && innerWidth < 980) return;
      var txt = h.textContent; h.classList.add('split');
      h.innerHTML = txt.split(' ').map(function (w, i) { return '<span class="w"><span style="transition-delay:' + (i * 70) + 'ms">' + w + '</span></span>'; }).join(' ');
      if (h.dataset.seen) h.classList.add('in');
    });
  }
  var hIO = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); x.target.dataset.seen = 1; } }); }, { threshold: 0.3 });
  document.querySelectorAll('.sec .hh').forEach(function (h) { hIO.observe(h); });

  /* ---------- language changes ---------- */
  document.addEventListener('sufra:lang', function (e) {
    setWord(true); renderTrack(); splitHeads();
    document.querySelectorAll('iframe[src]').forEach(function (f) { try { f.contentWindow.postMessage({ type: 'sufra-lang', lang: e.detail }, '*'); } catch (er) {} });
  });
  window.SufraReveal();
})();
