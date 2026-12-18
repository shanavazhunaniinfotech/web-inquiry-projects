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
  /* Header dropdowns: only one open at a time. Desktop: hover or click opens, leaving / outside click / Esc closes.
     Keyboard focus opens the menu it is in. Phone menu (<=1280px): tap to open, one section at a time. */
  if (!window.__vthDD) {
    window.__vthDD = true;
    var dds = Array.prototype.slice.call(document.querySelectorAll('.nav__dd'));
    var desk = window.matchMedia('(min-width:1281px)');
    var hideT = null;
    var setDD = function (dd, open) {
      dd.classList.toggle('is-open', open);
      var b = dd.querySelector('.nav__ddbtn'); if (b) b.setAttribute('aria-expanded', String(open));
    };
    var only = function (dd) { dds.forEach(function (x) { setDD(x, x === dd); }); };
    var closeAll = function () { only(null); };
    dds.forEach(function (dd) {
      var btn = dd.querySelector('.nav__ddbtn');
      btn.addEventListener('click', function (e) { e.stopPropagation(); clearTimeout(hideT); if (dd.classList.contains('is-open') && dd.dataset.via === 'click') { setDD(dd, false); return; } only(dd); dd.dataset.via = 'click'; });
      dd.addEventListener('mouseenter', function () { if (!desk.matches) return; clearTimeout(hideT); if (!dd.classList.contains('is-open')) { only(dd); dd.dataset.via = 'hover'; } });
      dd.addEventListener('mouseleave', function () { if (!desk.matches) return; clearTimeout(hideT); hideT = setTimeout(function () { setDD(dd, false); }, 160); });
      dd.addEventListener('focusin', function () { if (desk.matches) only(dd); });
      dd.addEventListener('focusout', function (e) { if (desk.matches && !dd.contains(e.relatedTarget)) setDD(dd, false); });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.nav__dd')) closeAll(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var open = dds.filter(function (x) { return x.classList.contains('is-open'); })[0];
      if (!open) return;
      closeAll();
      if (open.contains(document.activeElement)) open.querySelector('.nav__ddbtn').focus();
    });
    desk.addEventListener && desk.addEventListener('change', closeAll);
  }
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
    var SAMPLE = { c: '00lH8qySX3', v: ['Safeguarding Adults · Level 2', '04 Nov 2026', 'Active', 'Adult Care', 'Online course', 'Vocational Training Hub', '92% (pass mark 80%)', '120', 'Sample Care Ltd'] };
    var run = function () {
      var c = code.value.replace(/\s+/g, '');
      if (!c) { code.focus(); return; }
      cert.classList.remove('is-ok', 'is-bad');
      $('#certState').textContent = 'Checking our records…';
      setTimeout(function () {
        if (!/^[A-Za-z0-9]{10}$/.test(c)) {
          cert.classList.add('is-bad'); $('#certState').textContent = 'Not found';
          $('#certMsg').textContent = 'A code is exactly ten letters and numbers, like 00lH8qySX3. Remove any spaces or extra characters that came with a copy-paste, then try again.';
          return;
        }
        if (c !== SAMPLE.c) {
          cert.classList.add('is-bad'); $('#certState').textContent = 'Not found';
          $('#certMsg').textContent = 'Check for a missing or swapped character before treating the certificate as false. A single typo produces this result. Codes are case-sensitive.';
          return;
        }
        $('#certMsg').textContent = '';
        $('#certCourse').textContent = SAMPLE.v[0];
        for (var i = 1; i <= 8; i++) $('#cv' + i).textContent = SAMPLE.v[i];
        $('#certState').textContent = 'Verified'; cert.classList.add('is-ok'); burstAt(cert);
      }, 700);
    };
    vf.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    $('#verDemo').addEventListener('click', function () { code.value = SAMPLE.c; run(); });
  }

  /* ---------- Tabs ---------- */
  $$('[data-tabs]').forEach(function (g) {
    var btns = $$('[data-tab]', g);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) {
          var on = x === b;
          x.setAttribute('aria-selected', String(on));
          var p = document.getElementById(x.getAttribute('data-tab'));
          if (p) p.hidden = !on;
          if (p && on) $$('[data-pages]', p).forEach(function (l) { if (l._pgReset) l._pgReset(); });
        });
      });
    });
  });

  /* ---------- Pagination (Neil, 15 Dec: every list gets page numbers, prev/next and "Showing X–Y of Z").
     Same .apg pager and .ameta line as Access Training. Mark a list with data-pages="<per page>". ---------- */
  $$('[data-pages]').forEach(function (box) {
    var per = +box.getAttribute('data-pages') || 8, noun = box.getAttribute('data-noun') || 'item', page = 1;
    var items = [].slice.call(box.children);
    var meta = document.createElement('p'); meta.className = 'ameta'; meta.setAttribute('aria-live', 'polite');
    var nav = document.createElement('nav'); nav.className = 'apg'; nav.setAttribute('aria-label', (box.getAttribute('data-label') || 'List') + ' pages');
    box.parentNode.insertBefore(meta, box); box.parentNode.insertBefore(nav, box.nextSibling);
    var btn = function (to, lab, aria, dis, on) { return '<button type="button" class="apg__b' + (on ? ' is-on' : '') + '" data-page="' + to + '" aria-label="' + aria + '"' + (on ? ' aria-current="page"' : '') + (dis ? ' disabled' : '') + '>' + lab + '</button>'; };
    var draw = function () {
      var total = items.length, pages = Math.max(1, Math.ceil(total / per)); if (page > pages) page = pages;
      var from = (page - 1) * per, to = Math.min(from + per, total);
      items.forEach(function (el, i) { var show = i >= from && i < to; el.hidden = !show; if (show) el.classList.add('in'); });
      meta.textContent = 'Showing ' + ((total ? from + 1 : 0) === to ? to : (from + 1) + '–' + to) + ' of ' + total + ' ' + (total === 1 ? noun : noun.replace(/y$/, 'ie') + 's');
      if (pages <= 1) { nav.innerHTML = ''; nav.hidden = true; return; }
      var nums = [];
      for (var i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
      nav.hidden = false;
      nav.innerHTML = btn(page - 1, '‹', 'Previous page', page === 1) +
        nums.map(function (n) { return n === '…' ? '<span class="apg__gap">…</span>' : btn(n, n, 'Page ' + n, false, n === page); }).join('') +
        btn(page + 1, '›', 'Next page', page === pages);
    };
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('[data-page]'); if (!b || b.disabled) return;
      page = +b.getAttribute('data-page'); draw();
      window.scrollTo({ top: meta.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
    });
    box._pgReset = function () { page = 1; draw(); };
    draw();
  });

  /* ---------- Case study dialog ---------- */
  var cdEl = $('#caseData'), dlg = $('#caseDlg');
  if (cdEl && dlg) {
    var CD = JSON.parse(cdEl.textContent);
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-case]');
      if (b) {
        var c = CD[+b.getAttribute('data-case')];
        $('#caseT').textContent = c.t; $('#caseB').innerHTML = c.b; $('#caseI').src = IMG + c.img;
        dlg.showModal(); document.documentElement.classList.add('is-dlg');
        var body = $('.dlg__b', dlg); if (body) body.scrollTop = 0; dlg.scrollTop = 0;
        dlg.classList.remove('is-in'); void dlg.offsetWidth; dlg.classList.add('is-in'); return;
      }
      if (e.target.closest('[data-close]') || e.target === dlg) dlg.close();
    });
    /* Neil 18 Dec: page behind stays still (locked + dimmed); only the words scroll */
    dlg.addEventListener('close', function () { document.documentElement.classList.remove('is-dlg'); dlg.classList.remove('is-in'); });
  }

  /* ---------- Pricing by sector ---------- */
  var pd = $('#priceData');
  if (pd) {
    var PD = JSON.parse(pd.textContent), pfor = 'COMPANY';
    var qs = new URLSearchParams(location.search).get('s');
    var cur = (SECT.some(function (s) { return s.slug === qs; }) ? qs : ($('#psectSel') ? '' : 'adult-care'));
    var chips = $('#pSect');
    chips.innerHTML = SECT.map(function (s) { return '<button type="button" class="fchip" aria-pressed="' + (s.slug === cur) + '" data-s="' + s.slug + '"><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</button>'; }).join('');
    var render = function () {
      var name = (SECT.filter(function (s) { return s.slug === cur; })[0] || {}).name || '';
      var list = (PD[cur] || {})[pfor] || [];
      var out = $('#pPlans');
      if (!cur) { out.className = 'plans plans--1'; out.innerHTML = '<article class="plan"><p class="plan__name">Choose your sector</p><p class="plan__desc">Pick your sector above to see its prices.</p><a class="btn btn--primary btn--block" href="#psect">Choose your sector</a></article>'; return; }
      out.className = 'plans plans--' + (list.length || 1);
      if (!list.length) {
        out.innerHTML = '<article class="plan plan--pop"><p class="plan__name">' + esc(name) + '</p><p class="plan__price">Price on request</p><p class="plan__desc">Tell us what your team needs and we’ll send you a quote. We promise to beat any like-for-like price by 5%.</p><ul class="ticks"><li><svg><use href="#i-check"/></svg>CPD accredited</li><li><svg><use href="#i-check"/></svg>Covering all standards &amp; regulations</li><li><svg><use href="#i-check"/></svg>Access all areas &amp; live chat support</li></ul><a class="btn btn--primary btn--block" href="../contact/">Get a quote</a></article>';
        return;
      }
      out.innerHTML = list.map(function (p, i) {
        var pop = list.length > 1 && i === (list.length === 3 ? 1 : 0);
        return '<article class="plan' + (pop ? ' plan--pop' : '') + '">' + (p.t === 'Premium Value Bundle' ? '<span class="plan__flag">Best value</span>' : '') +
          '<p class="plan__name">' + esc(p.t) + '</p><p class="plan__from">From</p><p class="plan__price"><sup>£</sup>' + esc(p.p) + '<small>plus VAT</small></p><p class="plan__desc">' + esc(p.d) + '</p>' +
          '<ul class="ticks">' + p.b.map(function (x) { return '<li><svg><use href="#i-check"/></svg>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn ' + (pop ? 'btn--primary' : 'btn--dark') + ' btn--block" href="../signup/">Get started</a></article>';
      }).join('');
    };
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]'); if (!b) return;
      cur = b.getAttribute('data-s');
      $$('[data-s]', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render();
    });
    $$('#pFor [data-for]').forEach(function (b) {
      b.addEventListener('click', function () {
        pfor = b.getAttribute('data-for');
        $$('#pFor [data-for]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        render();
      });
    });
    render();

    /* 16 Dec (Neil): "Which sector are you in?" at the top. Picking one shows that sector's example prices and course
       counts on the same 4 plans; the choice is remembered (localStorage vthPriceSector) and kept in step with the sector prices below. */
    var psel = $('#psectSel');
    if (psel) {
      var KEY = 'vthPriceSector';
      /* sample per-sector figures: venue session price and course count (credit and subscription prices come from the sector price data) */
      var EX = { 'adult-care': 200, 'childminders': 180, 'children-services': 250, 'childrens-home': 250, 'early-years': 180,
        'education': 250, 'foster-care': 220, 'leaving-care': 220 };   /* sample venue session prices */
      var countOf = function (slug) {
        var hit = null; ((PD[slug] || {}).COMPANY || []).some(function (p) { return p.b.some(function (x) { var m = /^([\d,]+\+) vocational/.exec(x); if (m) hit = m[1]; return !!m; }); });
        return hit;
      };
      var DEF = { credit: 'From £2', sub: 'From £39', venue: 'From £200', free: 'Access 3000+ courses', ccredit: 'Use credits on 3000+ courses', csub: 'Unlimited access to 3000+ courses for 12 months', cvenue: '3000+ trainers to choose from' };
      psel.innerHTML += SECT.map(function (s) { return '<option value="' + s.slug + '">' + esc(s.name) + '</option>'; }).join('');
      var priceOf = function (slug, t) { var l = ((PD[slug] || {}).COMPANY || []).filter(function (x) { return x.t === t; })[0]; return l ? 'From £' + l.p : 'Price on request'; };
      var setT = function (sel, v) { var n = $(sel); if (!n) return; n.textContent = v; if (/^\[data-pp/.test(sel) && n.nextElementSibling) n.nextElementSibling.hidden = (v === 'Price on request'); };
      var apply = function (slug, fromUser) {
        var sec = SECT.filter(function (s) { return s.slug === slug; })[0];
        var note = $('#psectNote'), hint = $('#psectHint');
        $$('.plans--4 .plan').forEach(function (p) { p.classList.remove('is-swap'); void p.offsetWidth; if (sec) p.classList.add('is-swap'); });
        $$('[data-psect]').forEach(function (t) { t.hidden = !sec; if (sec) t.innerHTML = '<i aria-hidden="true"></i>' + esc(sec.name) + ' prices'; });
        if (!sec) {
          psel.value = '';
          setT('[data-pp="credit"]', DEF.credit); setT('[data-pp="sub"]', DEF.sub); setT('[data-pp="venue"]', DEF.venue);
          setT('[data-pc="free"]', DEF.free); setT('[data-pc="credit"]', DEF.ccredit); setT('[data-pc="sub"]', DEF.csub); setT('[data-pc="venue"]', DEF.cvenue);
          note.hidden = true; hint.textContent = 'Pick your sector to see your prices and how many courses you get.';
          return;
        }
        var n = countOf(slug), nm = sec.name, has = !!(PD[slug] && PD[slug].COMPANY && PD[slug].COMPANY.length);
        psel.value = slug;
        setT('[data-pp="credit"]', priceOf(slug, 'Credits'));
        setT('[data-pp="sub"]', priceOf(slug, 'Subscriptions'));
        setT('[data-pp="venue"]', has && EX[slug] ? 'From £' + EX[slug] : 'Price on request');
        var cn = (n ? n + ' ' : '') + nm + ' courses';
        setT('[data-pc="free"]', 'Access ' + cn);
        setT('[data-pc="credit"]', 'Use credits on ' + cn);
        setT('[data-pc="sub"]', 'Unlimited access to ' + cn + ' for 12 months');
        setT('[data-pc="venue"]', 'Specialist ' + nm + ' trainers to choose from');
        setT('#psectName', nm); note.hidden = !has;
        hint.textContent = has ? 'Showing ' + nm + ' prices.' : nm + ' prices are on request. Tell us what your team needs and we’ll send a quote.';
        try { localStorage.setItem(KEY, slug); } catch (e) {}
        /* keep the sector prices section below in step */
        if (fromUser !== 'below') { var chip = $('#pSect [data-s="' + slug + '"]'); if (chip && chip.getAttribute('aria-pressed') !== 'true') chip.click(); }
      };
      psel.addEventListener('change', function () {
        if (!psel.value) { try { localStorage.removeItem(KEY); } catch (e) {} cur = ''; $$('[data-s]', chips).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); render(); }
        apply(psel.value, true);
      });
      chips.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b && b.getAttribute('data-s') !== psel.value) apply(b.getAttribute('data-s'), 'below'); });
      var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
      var start = SECT.some(function (s) { return s.slug === qs; }) ? qs : saved;
      apply(start, false);
    }
  }

  /* ---------- Manage data (demo steps) ---------- */
  var md = $('#mdCard');
  if (md) {
    var steps = $$('.mdsteps li');
    var go = function (n) {
      if (n === 2) {
        var em = $('#mde'), ok = /.+@.+\..+/.test(em.value);
        em.closest('.fld').classList.toggle('is-err', !ok);
        if (!ok) { em.focus(); return; }
        $$('[data-mdmail]').forEach(function (x) { x.textContent = em.value.trim(); });
      }
      [1, 2, 3, 4].forEach(function (i) { $('#md' + i).hidden = i !== n; });
      var at = Math.min(n, 3) - 1;
      steps.forEach(function (li, i) { li.classList.toggle('is-on', i === at && n !== 4); li.classList.toggle('is-done', i < at || n === 4); });
      if (n === 2) { var f = $('.otp .inp'); if (f) f.focus(); }
      if (n === 4) burstAt(md);
    };
    md.addEventListener('click', function (e) { var b = e.target.closest('[data-md]'); if (b) go(+b.getAttribute('data-md')); });
    $$('.otp .inp').forEach(function (inp, i, all) {
      inp.addEventListener('input', function () { inp.value = inp.value.replace(/\D/g, '').slice(0, 1); if (inp.value && all[i + 1]) all[i + 1].focus(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !inp.value && all[i - 1]) all[i - 1].focus(); });
    });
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
