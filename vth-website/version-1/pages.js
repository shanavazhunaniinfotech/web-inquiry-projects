/* VTH · inner pages script (no GSAP needed) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SECT = window.VTH_SECTORS || [];
  var IMG = '../../img/', HUB = '../sector/';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Nav ---------- */
  var nav = $('.nav'), toggle = $('.nav__toggle'), menu = $('#menu');
  function setMenu(open) {
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  if (nav) {
    var onNav = function () { nav.classList.toggle('is-condensed', window.scrollY > 40); };
    window.addEventListener('scroll', onNav, { passive: true }); onNav();
  }
  $$('.nav__dd').forEach(function (dd) {
    var btn = $('.nav__ddbtn', dd);
    function set(open) { dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!dd.classList.contains('is-open')); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  });
  var ns = $('#navSectors');
  if (ns) ns.innerHTML = SECT.map(function (s) { return '<a href="' + HUB + '?s=' + s.slug + '"><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</a>'; }).join('') +
    '<a href="../sectors/"><i style="background:#fff"></i>All 9 hubs</a>';

  /* ---------- Confetti ---------- */
  var canvas = $('.confetti'), ctx = canvas && canvas.getContext('2d'), parts = [], raf = null;
  var COLORS = ['#192AC1', '#EB3939', '#FFB900', '#3DDC97', '#FF9EC4', '#070E4F'];
  function burst(x, y) {
    if (reduce || !ctx) return;
    var d = window.devicePixelRatio || 1; canvas.width = innerWidth * d; canvas.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    for (var i = 0; i < 130; i++) {
      var a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.1, s = 7 + Math.random() * 10;
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, w: 6 + Math.random() * 7, h: 8 + Math.random() * 10, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: COLORS[i % 6], life: 0 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) { return p.life < 150; });
    parts.forEach(function (p) {
      p.life++; p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, 1 - p.life / 150); ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    raf = parts.length ? requestAnimationFrame(tick) : (ctx.clearRect(0, 0, innerWidth, innerHeight), null);
  }
  function burstAt(el) { var r = el.getBoundingClientRect(); burst(r.left + r.width / 2, Math.max(60, r.top + 40)); }

  /* ---------- Sector hub grid ---------- */
  var hg = $('#hubGrid');
  if (hg) hg.innerHTML = SECT.map(function (s) {
    return '<li class="hub rv" style="--c1:' + s.c1 + ';--c2:' + s.c2 + '"><a href="' + HUB + '?s=' + s.slug + '">' +
      '<figure class="hub__ph"><img src="' + IMG + 'sectors/' + s.slug + '.jpg" alt="" width="720" height="480" loading="lazy"></figure>' +
      '<div class="hub__txt"><span class="hub__logo"><img src="' + IMG + 'logos/' + s.slug + '.svg" alt="" width="40" height="40" loading="lazy"></span><small>The</small><b>' + esc(s.name) + '</b><small>Training Hub</small></div>' +
      '<p class="hub__who">' + esc(s.who) + '</p>' +
      '<p class="hub__row"><span class="hub__n">' + esc(s.courses) + ' courses</span><span class="hub__go">Visit hub<svg aria-hidden="true"><use href="#i-arrow"/></svg></span></p></a></li>';
  }).join('');

  /* ---------- Course finder ---------- */
  var cl = $('#clist');
  if (cl) {
    var ALL = [];
    SECT.forEach(function (s) {
      s.topics.forEach(function (t, i) { ALL.push({ t: t, s: s, free: i < 2 }); });
    });
    var fq = $('#fq'), ff = $('#fformat'), cur = 'all';
    var chips = $('#fchips');
    chips.innerHTML = '<button type="button" class="fchip" aria-pressed="true" data-s="all">All sectors</button>' +
      SECT.map(function (s) { return '<button type="button" class="fchip" aria-pressed="false" data-s="' + s.slug + '"><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</button>'; }).join('');
    var FMT = ['Online', 'Live virtual', 'At your venue'];
    var render = function () {
      var q = fq.value.trim().toLowerCase(), f = ff.value;
      var list = ALL.filter(function (c, i) {
        c.fmt = FMT[i % 3];
        return (cur === 'all' || c.s.slug === cur) && (!q || c.t.toLowerCase().indexOf(q) > -1 || c.s.name.toLowerCase().indexOf(q) > -1) && (f === 'all' || c.fmt === f);
      });
      cl.innerHTML = list.length ? list.map(function (c) {
        return '<li class="citem"><img src="' + IMG + 'logos/' + c.s.slug + '.svg" alt=""><div><b>' + esc(c.t) + '</b><small>' + esc(c.s.name) + ' · ' + c.fmt + ' · CPD</small>' + (c.free ? '<span class="free">Free</span>' : '') + '</div></li>';
      }).join('') : '<li class="empty">No courses match that yet. We can build it for you, free, within 14 days. <a href="../contact/" style="color:var(--violet);text-decoration:underline">Ask us</a></li>';
      $('#fcount').textContent = list.length + ' sample course' + (list.length === 1 ? '' : 's') + ' shown';
    };
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.fchip'); if (!b) return;
      $$('.fchip', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      cur = b.dataset.s; render();
    });
    fq.addEventListener('input', render); ff.addEventListener('change', render);
    var pre = new URLSearchParams(location.search).get('s');
    if (pre) { var pb = $('[data-s="' + pre + '"]', chips); if (pb) pb.click(); }
    render();
  }

  /* ---------- Offset calculator ---------- */
  var sp = $('#spend');
  if (sp) {
    var gbp = function (v) { return '£' + Number(v).toLocaleString('en-GB'); };
    var upd = function () {
      var v = +sp.value;
      sp.style.setProperty('--p', ((v - sp.min) / (sp.max - sp.min) * 100) + '%');
      $('#spendOut').textContent = gbp(v); $('#cSpend').textContent = gbp(v); $('#cBack').textContent = gbp(v);
    };
    sp.addEventListener('input', upd); upd();
  }

  /* ---------- FAQ page: categories + search ---------- */
  var fcats = $('#fcats');
  if (fcats) {
    var groups = $$('.fgroup'), fs = $('#faqSearch'), catNow = 'all';
    var apply = function () {
      var q = fs ? fs.value.trim().toLowerCase() : '';
      var any = false;
      groups.forEach(function (g) {
        var inCat = catNow === 'all' || g.id === catNow, shown = 0;
        $$('details', g).forEach(function (d) {
          var hit = !q || d.textContent.toLowerCase().indexOf(q) > -1;
          d.hidden = !hit; if (hit) shown++;
          if (q && hit) d.open = true;
        });
        g.hidden = !inCat || shown === 0; if (!g.hidden) any = true;
      });
      $('#faqNone').hidden = any;
    };
    fcats.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', fcats).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      catNow = b.dataset.cat; apply();
    });
    if (fs) fs.addEventListener('input', apply);
  }

  /* ---------- Forms (demo) ---------- */
  $$('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = false;
      $$('[required]', f).forEach(function (i) {
        var ok = i.type === 'checkbox' ? i.checked : (i.value.trim() !== '' && (i.type !== 'email' || /.+@.+\..+/.test(i.value)));
        var w = i.closest('.fld'); if (w) w.classList.toggle('is-err', !ok);
        if (!ok && !bad) { bad = true; i.focus(); }
      });
      if (bad) return;
      var card = f.closest('[data-card]') || f;
      card.classList.add('is-sent');
      var nm = $('[name=name]', f), out = $('[data-name]', card);
      if (nm && out) out.textContent = nm.value.trim().split(' ')[0];
      var ok = $('.formok', card); if (ok) { ok.setAttribute('tabindex', '-1'); ok.focus(); }
      burstAt(card);
    });
  });
  $$('[data-pick]').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.fchip'); if (!b) return;
      var multi = g.hasAttribute('data-multi');
      if (!multi) $$('.fchip', g).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', String(multi ? b.getAttribute('aria-pressed') !== 'true' : true));
    });
  });
  var sp2 = $('#sectorPick');
  if (sp2) sp2.innerHTML = SECT.map(function (s) { return '<button type="button" class="fchip" aria-pressed="false"><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</button>'; }).join('');
  $$('select[data-sectors]').forEach(function (sel) {
    sel.insertAdjacentHTML('beforeend', SECT.map(function (s) { return '<option>' + esc(s.name) + '</option>'; }).join('') + '<option>Other / not sure</option>');
  });

  /* ---------- Certificate checker ---------- */
  var vf = $('#verForm');
  if (vf) {
    var cert = $('#cert'), code = $('#verCode');
    var run = function () {
      var c = code.value.trim().toUpperCase();
      if (!c) { code.focus(); return; }
      cert.classList.remove('is-ok', 'is-bad');
      $('#certState').textContent = 'Checking…';
      setTimeout(function () {
        if (!/^VTH-\d{4}-[A-Z]{2,3}$/.test(c)) {
          cert.classList.add('is-bad');
          $('#certState').textContent = 'Not found';
          $('#certMsg').textContent = "We couldn't find that code. Check it matches the certificate exactly, e.g. VTH-2048-SA.";
          return;
        }
        $('#certMsg').textContent = '';
        $('#certCourse').textContent = 'Safeguarding Adults · Level 2';
        $('#certName').textContent = 'Sam Taylor'; $('#certDate').textContent = '04 Nov 2026'; $('#certCode').textContent = c;
        $('#certState').textContent = 'Verified'; cert.classList.add('is-ok'); burstAt(cert);
      }, 700);
    };
    vf.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    $('#verDemo').addEventListener('click', function () { code.value = 'VTH-2048-SA'; run(); });
  }

  /* ---------- Reveals ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });
})();
