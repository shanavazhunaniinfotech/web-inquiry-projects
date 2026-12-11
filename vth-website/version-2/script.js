/* VTH · Version 2 · shared script (home + sector page) */
(function () {
  var S = window.VTH_SECTORS || [];
  var CUR = window.VTH_CUR || null;            // sector object on the sector page
  var BASE = window.VTH_BASE || 'sector/';     // link prefix to the sector page
  var IMG = window.VTH_IMG || '../img/';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var hub = function (s) { return BASE + '?s=' + s.slug; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav ---------- */
  var nav = $('#nav'), tog = $('.nav__toggle');
  if (tog) tog.addEventListener('click', function () {
    var o = nav.classList.toggle('is-open');
    tog.setAttribute('aria-expanded', o);
    tog.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
  });
  $$('.nav__links a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('is-open'); if (tog) tog.setAttribute('aria-expanded', 'false'); }); });

  var ddm = $('#ddMenu'), dd = $('#dd');
  if (ddm) {
    ddm.innerHTML = S.map(function (s) {
      return '<a href="' + hub(s) + '" style="--c:' + s.c1 + '"' + (CUR && CUR.slug === s.slug ? ' aria-current="page"' : '') + '><img src="' + IMG + 'logos/' + s.slug + '.svg" alt="" width="34" height="34">' + esc(s.name) + '<small>' + esc(s.courses) + ' courses</small></a>';
    }).join('');
    var btn = $('.dd__btn', dd);
    btn.addEventListener('click', function (e) { e.stopPropagation(); var o = dd.classList.toggle('is-open'); btn.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) { dd.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dd.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); } });
  }

  var onNav = function () { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onNav, { passive: true }); onNav();

  /* ---------- Hero word flip ---------- */
  var flip = $('#flip');
  if (flip && !reduce) {
    var w = $$('span', flip), i = 0;
    setInterval(function () {
      var a = w[i]; i = (i + 1) % w.length; var b = w[i];
      a.classList.remove('on'); a.classList.add('out');
      b.classList.remove('out'); b.classList.add('on');
      setTimeout(function () { a.classList.remove('out'); }, 650);
    }, 2400);
  }

  /* ---------- Polaroid fan ---------- */
  var fan = $('#fan');
  if (fan) {
    var pick = ['adult-care', 'early-years', 'foster-care', 'education', 'leaving-care'];
    fan.innerHTML = pick.map(function (sl) {
      var s = S.filter(function (x) { return x.slug === sl; })[0]; if (!s) return '';
      return '<figure><img src="' + IMG + 'sectors/' + s.slug + '.jpg" alt="" width="500" height="600"><figcaption><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</figcaption></figure>';
    }).join('');
  }

  /* ---------- Finder ---------- */
  var fS = $('#fSector'), finder = $('#finder');
  if (fS && finder) {
    fS.innerHTML = S.map(function (s) { return '<option value="' + s.slug + '">' + esc(s.name.toLowerCase()) + '</option>'; }).join('');
    if (CUR) fS.value = CUR.slug;
    finder.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = S.filter(function (x) { return x.slug === fS.value; })[0];
      var me = $('#fWho').value === 'me';
      var t = s.topics;
      var link = CUR && CUR.slug === s.slug ? '#topics' : hub(s);
      $('#fRes').innerHTML =
        '<h3><img src="' + IMG + 'logos/' + s.slug + '.svg" alt="">Your ' + esc(s.name) + ' starter plan</h3>' +
        '<ul class="reslist">' +
        '<li>' + esc(t[0]) + '<small>Free · mandatory · certificate</small></li>' +
        '<li>' + esc(t[1]) + '<small>' + (me ? 'Online, at your own pace' : 'Online or live virtual') + '</small></li>' +
        '<li>' + esc(t[2]) + '<small>' + (me ? 'CPD accredited' : 'Assign to your whole team') + '</small></li>' +
        '</ul><div class="finder__row"><p>' + esc(s.courses) + ' courses in ' + esc(s.hub) + '. ' + (me ? 'Start today, free.' : 'Track everyone in one dashboard.') + '</p>' +
        '<a class="btn btn--y btn--sm" href="' + link + '">See the full plan</a></div>';
      finder.classList.add('has-res');
      confetti();
    });
  }
  $$('[data-find]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!finder) return; e.preventDefault();
      finder.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      setTimeout(function () { fS && fS.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- Sector rows ---------- */
  var rows = $('#rows');
  if (rows) {
    var list = CUR ? S.filter(function (s) { return s.slug !== CUR.slug; }) : S;
    rows.innerHTML = list.map(function (s, n) {
      var id = 'sr-' + s.slug;
      return '<div class="srow" style="--c1:' + s.c1 + '">' +
        '<button class="srow__btn" type="button" aria-expanded="false" aria-controls="' + id + '">' +
        '<span class="srow__n">' + String(n + 1).padStart(2, '0') + '</span>' +
        '<span class="srow__name">' + esc(s.name) + '</span>' +
        '<span class="srow__meta">' + esc(s.courses) + ' courses</span>' +
        '<span class="srow__plus" aria-hidden="true"><svg><use href="#i-plus"/></svg></span></button>' +
        '<div class="srow__panel" id="' + id + '"><div class="srow__in"><div class="srow__body">' +
        '<div class="srow__ph"><img src="' + IMG + 'sectors/' + s.slug + '.jpg" alt="" loading="lazy" width="800" height="500"><img class="srow__logo" src="' + IMG + 'logos/' + s.slug + '.svg" alt=""></div>' +
        '<div><p class="srow__who">' + esc(s.who) + '</p><p class="srow__lead">' + esc(s.topicsLead) + '</p>' +
        '<ul class="chips">' + s.topics.slice(0, 6).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<ul class="srow__stats">' + s.st.map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>' +
        '<a class="btn btn--ink" href="' + hub(s) + '">Explore ' + esc(s.name) + ' <svg aria-hidden="true"><use href="#i-arrow"/></svg></a></div>' +
        '</div></div></div></div>';
    }).join('');
    var setRow = function (r, o) { r.classList.toggle('is-open', o); $('.srow__btn', r).setAttribute('aria-expanded', o); $('.srow__in', r).inert = !o; };
    $$('.srow', rows).forEach(function (r, n) {
      setRow(r, n === 0);
      $('.srow__btn', r).addEventListener('click', function () {
        var o = !r.classList.contains('is-open');
        $$('.srow', rows).forEach(function (x) { setRow(x, false); });
        setRow(r, o);
      });
    });
  }

  /* ---------- Promise tabs ---------- */
  var tabs = $$('.ptab');
  if (tabs.length) {
    var show = function (t, focus) {
      tabs.forEach(function (x) {
        var on = x === t, p = document.getElementById(x.getAttribute('aria-controls'));
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        p.hidden = !on; p.classList.toggle('is-in', on);
      });
      if (focus) t.focus();
    };
    tabs.forEach(function (t, n) {
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); show(tabs[(n + d + tabs.length) % tabs.length], true); }
      });
    });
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

  /* ---------- Certificate check ---------- */
  var vf = $('#verForm');
  if (vf) {
    var cert = $('#cert'), code = $('#verCode');
    var run = function () {
      var c = code.value.trim().toUpperCase();
      if (!c) { code.focus(); return; }
      cert.classList.remove('is-ok');
      $('#certState').textContent = 'Checking…';
      setTimeout(function () {
        var course = CUR ? CUR.topics[0] : 'Safeguarding Adults';
        $('#certCourse').textContent = course + ' · Level 2';
        $('#certName').textContent = 'Sam Taylor';
        $('#certDate').textContent = '04 Nov 2026';
        $('#certCode').textContent = c;
        $('#certState').textContent = 'Verified';
        cert.classList.add('is-ok');
      }, 700);
    };
    vf.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    $('#verDemo').addEventListener('click', function () { code.value = 'VTH-2048-SA'; run(); });
  }

  /* ---------- Pricing toggle ---------- */
  var tb = $$('.toggle button');
  tb.forEach(function (b) {
    b.addEventListener('click', function () {
      var plan = b.dataset.plan;
      tb.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $$('.tiers [data-for]').forEach(function (el) { el.hidden = el.dataset.for !== plan; });
    });
  });

  /* ---------- Quotes ---------- */
  var qsI = $('#qsItems');
  if (qsI) {
    var seen = {}, qs = [];
    var src = CUR ? [CUR].concat(S) : S;
    src.forEach(function (s) { if (!seen[s.quote]) { seen[s.quote] = 1; qs.push(s); } });
    qs = qs.slice(0, 3);
    qsI.innerHTML = qs.map(function (s, n) {
      return '<div class="qs__item' + (n ? '' : ' is-in') + '"' + (n ? ' hidden' : '') + '><blockquote>' + esc(s.quote) + '</blockquote>' +
        '<div class="qs__by"><img src="' + IMG + 'logos/' + s.slug + '.svg" alt=""><div><b>' + esc(s.qby) + '</b><small>' + esc(s.qrole) + ' · ' + esc(s.hub) + '</small></div></div></div>';
    }).join('');
    var items = $$('.qs__item', qsI), qi = 0, cnt = $('#qCount');
    var go = function (d) {
      items[qi].hidden = true; items[qi].classList.remove('is-in');
      qi = (qi + d + items.length) % items.length;
      items[qi].hidden = false; items[qi].classList.add('is-in');
      cnt.textContent = (qi + 1) + ' / ' + items.length;
    };
    cnt.textContent = '1 / ' + items.length;
    if (items.length < 2) $('.qs__nav').style.display = 'none';
    $('#qPrev').addEventListener('click', function () { go(-1); });
    $('#qNext').addEventListener('click', function () { go(1); });
  }

  /* ---------- Footer sector dots ---------- */
  var fd = $('#footDots');
  if (fd) fd.innerHTML = S.map(function (s) { return '<a href="' + hub(s) + '"><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</a>'; }).join('');

  /* ---------- Reveals ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* ---------- Mobile sticky CTA ---------- */
  var mc = $('#mcta'), fin = $('#final');
  if (mc) {
    var onS = function () {
      var past = window.scrollY > 700;
      var near = fin && fin.getBoundingClientRect().top < window.innerHeight;
      mc.classList.toggle('is-on', past && !near);
    };
    window.addEventListener('scroll', onS, { passive: true }); onS();
  }

  /* ---------- Confetti ---------- */
  function confetti() {
    var cv = $('#confetti'); if (!cv || reduce) return;
    var ctx = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight;
    var cols = ['#FFB900', '#192AC1', '#EB3939', '#3DDC97', '#FF9EC4'];
    var P = []; for (var k = 0; k < 120; k++) P.push({ x: W / 2 + (Math.random() - .5) * 200, y: H * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cols[k % 5], a: Math.random() * 6 });
    var t = 0;
    (function fr() {
      ctx.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.vy += .4; p.x += p.vx; p.y += p.vy; p.a += .2; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); ctx.restore(); });
      if (++t < 110) requestAnimationFrame(fr); else ctx.clearRect(0, 0, W, H);
    })();
  }
})();
