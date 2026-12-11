/* VTH · Version 4 (shared by home and sector pages) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SECT = window.VTH_SECTORS || [];
  var BASE = window.VTH_BASE || 'sector/', IMG = window.VTH_IMG || '../img/', CUR = window.VTH_CUR || null;
  var bySlug = function (s) { return SECT.filter(function (x) { return x.slug === s; })[0]; };

  /* ---------- Nav ---------- */
  var nav = $('#nav'), toggle = $('.nav__toggle'), dd = $('#sectorsDd');
  function solid() { nav.classList.toggle('is-solid', window.scrollY > 40); }
  solid(); window.addEventListener('scroll', solid, { passive: true });
  function setMenu(open) { nav.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); setDd(false); }); });

  var mega = $('#mega');
  if (mega) mega.innerHTML = SECT.map(function (s) {
    return '<a href="' + BASE + '?s=' + s.slug + '"' + (s.slug === CUR ? ' aria-current="page"' : '') + '><img src="' + IMG + 'logos/' + s.slug + '.svg" alt="" width="36" height="36"><span><b>' + esc(s.name) + '</b><small>' + esc(s.courses) + ' courses</small></span></a>';
  }).join('') + '<p class="mega__foot"><span>Not sure which hub fits?</span><a class="link" href="' + (CUR ? '../' : '') + '#quiz">Take the 3-step quiz →</a></p>';
  function setDd(open) { if (!dd) return; dd.classList.toggle('is-open', open); $('.nav__ddbtn', dd).setAttribute('aria-expanded', String(open)); }
  if (dd) {
    $('.nav__ddbtn', dd).addEventListener('click', function (e) { e.stopPropagation(); setDd(!dd.classList.contains('is-open')); });
    var hoverable = window.matchMedia('(hover: hover) and (min-width: 961px)');
    var t;
    dd.addEventListener('mouseenter', function () { if (hoverable.matches) { clearTimeout(t); setDd(true); } });
    dd.addEventListener('mouseleave', function () { if (hoverable.matches) t = setTimeout(function () { setDd(false); }, 180); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) setDd(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setDd(false); setMenu(false); } });
  }

  /* ---------- Quiz ---------- */
  var quiz = $('#quiz');
  if (quiz) {
    var st = { sector: null, del: null, size: null }, cur = 1;
    var qs = $('#quizSectors');
    qs.innerHTML = SECT.map(function (s) { return '<button type="button" class="chip" data-sector="' + s.slug + '"><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</button>'; }).join('') +
      '<button type="button" class="chip" data-sector="all">Not sure yet</button>';
    var go = $('.quiz__go', quiz);
    function show(n, focus) {
      cur = n;
      $$('.quiz__step', quiz).forEach(function (s) { var on = +s.dataset.step === n; s.hidden = !on; s.classList.toggle('is-in', on); });
      $('#quizN').textContent = n < 4 ? 'Step ' + n + ' of 3' : 'Your plan is ready';
      $('#quizBar').style.width = (n < 4 ? n / 3 * 100 : 100) + '%';
      if (focus) { var q = $('.quiz__step[data-step="' + n + '"] .quiz__q', quiz); q.setAttribute('tabindex', '-1'); q.focus({ preventScroll: true }); }
    }
    function pick(attr, key, next) {
      $$('[' + attr + ']', quiz).forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () {
          $$('[' + attr + ']', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true'); st[key] = b.getAttribute(attr);
          if (next) setTimeout(function () { show(next, true); }, 220); else go.disabled = false;
        });
      });
    }
    pick('data-sector', 'sector', 2); pick('data-del', 'del', 3); pick('data-size', 'size', null);
    $$('.quiz__back', quiz).forEach(function (b) { b.addEventListener('click', function () { show(Math.max(CUR ? 2 : 1, cur - 1), true); }); });
    $('.quiz__restart', quiz).addEventListener('click', function () {
      st = { sector: CUR, del: null, size: null }; go.disabled = true;
      $$('.chip', quiz).forEach(function (x) { x.setAttribute('aria-pressed', String(!!CUR && x.dataset.sector === CUR)); });
      show(CUR ? 2 : 1, true);
    });
    var DEL = { Online: 'Online', Virtual: 'Live virtual', Venue: 'At your venue', Mix: 'Online + live' };
    var SIZE = { '1': 'Free to start', '2-10': 'Assign to your team', '11-50': 'Track every learner', '50+': 'Ask about Unlimited' };
    var ICO = ['i-shield', 'i-heart', 'i-cert'];
    go.addEventListener('click', function () {
      var s = bySlug(st.sector), d = DEL[st.del] || 'Online';
      var topics = s ? s.topics : ['Safeguarding', 'First Aid', 'Health & Safety'];
      $('#quizResT').textContent = s ? 'Your ' + s.name + ' starter plan' : 'Your starter plan';
      $('#matches').innerHTML = topics.slice(0, 3).map(function (t, i) {
        return '<li class="match"><span class="match__ico"><svg aria-hidden="true"><use href="#' + ICO[i] + '"/></svg></span><div><b>' + esc(t) + '</b><small>' + d + ' · ' + (i === 0 ? 'Free · Certificate included' : (i === 1 ? 'CPD accredited' : SIZE[st.size] || 'CPD')) + '</small></div>' + (i === 0 ? '<span class="match__tag">Start here</span>' : '') + '</li>';
      }).join('');
      var hub = $('#quizHub');
      if (s && s.slug === CUR) { hub.href = '#topics'; hub.firstChild.nodeValue = 'See all ' + s.name + ' courses '; }
      else if (s) { hub.href = BASE + '?s=' + s.slug; hub.firstChild.nodeValue = 'Visit the ' + s.name + ' hub '; }
      else { hub.href = '#sectors'; hub.firstChild.nodeValue = 'Explore all 9 hubs '; }
      show(4, true);
    });
    if (CUR) { var cc = $('[data-sector="' + CUR + '"]', quiz); if (cc) { cc.setAttribute('aria-pressed', 'true'); st.sector = CUR; show(2, false); } }
    $$('[data-quiz]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); setMenu(false);
        quiz.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
        setTimeout(function () { var f = $('.quiz__step:not([hidden]) .chip', quiz); if (f) f.focus({ preventScroll: true }); }, reduce ? 0 : 600);
      });
    });
  }

  /* ---------- Sector explorer (click only, nothing auto-scrolls) ---------- */
  var tabs = $('#xtabs'), panel = $('#xpanel');
  if (tabs && panel) {
    var list = SECT.filter(function (s) { return s.slug !== CUR; });
    tabs.innerHTML = list.map(function (s, i) {
      return '<button type="button" role="tab" class="xtab" id="xt-' + s.slug + '" aria-controls="xpanel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-s="' + s.slug + '" style="--c1:' + s.c1 + '"><img src="' + IMG + 'logos/' + s.slug + '.svg" alt="" width="40" height="40"><span><b>' + esc(s.name) + '</b><small>' + esc(s.who) + '</small></span><svg aria-hidden="true"><use href="#i-arrow"/></svg></button>';
    }).join('');
    var setX = function (slug, anim) {
      var s = bySlug(slug); if (!s) return;
      panel.style.setProperty('--c1', s.c1);
      $$('.xtab', tabs).forEach(function (b) { var on = b.dataset.s === slug; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      panel.setAttribute('aria-labelledby', 'xt-' + slug);
      $('#xImg').src = IMG + 'hub/' + s.slug + '/slide1.jpg'; $('#xImg').alt = s.name + ' training';
      $('#xLogo').src = IMG + 'logos/' + s.slug + '.svg';
      $('#xHub').textContent = s.hub; $('#xHead').textContent = s.head; $('#xLead').textContent = s.topicsLead;
      $('#xTopics').innerHTML = s.topics.slice(0, 8).map(function (t) { return '<li><svg aria-hidden="true"><use href="#i-check"/></svg>' + esc(t) + '</li>'; }).join('');
      $('#xStats').innerHTML = s.st.map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('');
      $('#xN').textContent = s.courses; $('#xGo').href = BASE + '?s=' + s.slug; $('#xGo').firstChild.nodeValue = 'Visit the ' + s.name + ' hub ';
      if (anim && !reduce) { panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap'); }
    };
    tabs.addEventListener('click', function (e) { var b = e.target.closest('.xtab'); if (b) setX(b.dataset.s, true); });
    tabs.addEventListener('keydown', function (e) {
      var all = $$('.xtab', tabs), i = all.indexOf(document.activeElement); if (i < 0) return;
      var n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!n) return;
      e.preventDefault(); var nb = all[(i + n + all.length) % all.length]; nb.focus(); setX(nb.dataset.s, true);
    });
    setX(list[0].slug, false);
  }

  /* ---------- Quotes from the live hubs ---------- */
  var qg = $('#quotes');
  if (qg) {
    var seen = {}, picks = [];
    [CUR || 'adult-care', 'foster-care', 'adult-care'].forEach(function (k) { var s = bySlug(k); if (s && !seen[s.quote]) { seen[s.quote] = 1; picks.push(k); } });
    qg.innerHTML = picks.map(function (k, i) {
      var s = bySlug(k);
      return '<figure class="qc rv' + (i === 0 ? ' qc--big' : '') + '" style="--c1:' + s.c1 + '"><svg class="q" aria-hidden="true"><use href="#i-quote"/></svg><blockquote>"' + esc(s.quote) + '"</blockquote><figcaption><img src="' + IMG + 'logos/' + s.slug + '.svg" alt="" width="40" height="40"><span><b>' + esc(s.qby) + '</b><small>' + esc(s.hub) + '</small></span></figcaption></figure>';
    }).concat(['<div class="qc qc--trust rv"><p class="qc__k">Trusted by</p><ul><li><b>260+</b><span>Local Authorities</span></li><li><b>2,000+</b><span>Private sector clients</span></li></ul><p class="qc__f"><span class="forbes">Forbes</span> As featured in Forbes</p></div>']).join('');
  }

  /* ---------- Dashboard approve ---------- */
  var ap = $('#approve');
  if (ap) ap.addEventListener('click', function () { ap.classList.add('is-done'); $('span', ap).textContent = '9 courses assigned'; });

  /* ---------- Mobile sticky CTA ---------- */
  var mcta = $('#mcta'), hero = $('.hero'), fin = $('#final');
  if (mcta && 'IntersectionObserver' in window) {
    var hIn = true, fIn = false, upd = function () { mcta.classList.toggle('is-on', !hIn && !fIn); };
    new IntersectionObserver(function (e) { hIn = e[0].isIntersecting; upd(); }).observe(hero);
    if (fin) new IntersectionObserver(function (e) { fIn = e[0].isIntersecting; upd(); }).observe(fin);
  }

  /* ---------- Reveals ---------- */
  var rvs = $$('.rv').concat($$('.steps'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, sib = el.parentElement ? $$(':scope > .rv', el.parentElement) : [];
        el.style.transitionDelay = Math.max(0, sib.indexOf(el)) * 70 + 'ms';
        el.classList.add('in'); io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rvs.forEach(function (el) { io.observe(el); });
  } else rvs.forEach(function (el) { el.classList.add('in'); });
})();
