(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var M = '../media/';
  var lenis = null;
  function playV(v) { if (!v) return; if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function stopV(v) { if (v && v.getAttribute('src')) v.pause(); }

  /* =========================================================
     DATA
     ========================================================= */
  var SVC = {
    'Commercial': { img: M + 'w-golden.jpg', weeks: [3, 6] },
    'Music video': { img: M + 'w-signal.jpg', weeks: [2, 4] },
    'Brand film': { img: M + 'w-atelier.jpg', weeks: [3, 5] },
    'Documentary': { img: M + 'w-wild.jpg', weeks: [6, 12] },
    'Live & events': { img: M + 'w-tour.jpg', weeks: [1, 3] },
    'Post-production': { img: M + 'p-post.jpg', weeks: [1, 2] }
  };
  var UPS = {
    'Social cut-downs': { img: M + 'w-signal.jpg', note: '5 vertical edits' },
    'Drone / aerial unit': { img: M + 'w-wild.jpg', note: 'Aerial unit' },
    'Behind-the-scenes photos': { img: M + 'p-shoot.jpg', note: '30+ stills' },
    'Original score & sound design': { img: M + 'p-sound.jpg', note: 'Custom music' },
    '48-hour rush edit': { img: M + 'p-post.jpg', note: 'First cut in 48h' }
  };
  var QUOTES = [
    { n: 'Dana R.', r: 'Head of Marketing, Arcadia Motors', tag: 'Golden Hour · Arcadia Motors', q: 'They took a one-line brief and came back with a film our whole company was proud of. The launch spot paid for itself in the first week.', v: 'w-golden' },
    { n: 'Marcus L.', r: 'Brand Director, Sable & Stone', tag: 'Atelier · Sable & Stone', q: 'Calm on set, fast in the edit and honest about the budget. The first video team we hired that we didn\'t have to manage.', v: 'w-atelier' },
    { n: 'Nova Ray', r: 'Recording Artist, Halcyon Records', tag: 'Blue Signal · Nova Ray', q: 'The video made people take the song seriously. We got playlisted the week it dropped, and the label signed us for two more.', v: 'w-signal' },
    { n: 'Priya S.', r: 'Producer, Fieldhouse', tag: 'Wildwood · Fieldhouse', q: 'Wildwood was supposed to be one film. Because of how it looked and felt, it became a series. That says everything.', v: 'w-wild' }
  ];

  /* =========================================================
     PROJECT STATE (side drawer = premium "cart" with upsells)
     ========================================================= */
  var state = { svc: [], ups: [] };
  try { var saved = JSON.parse(localStorage.getItem('4w2-project') || 'null'); if (saved && saved.svc) state = saved; } catch (e) {}
  function save() { try { localStorage.setItem('4w2-project', JSON.stringify(state)); } catch (e) {} }
  function has(l, v) { return state[l].indexOf(v) > -1; }
  function toggle(l, v, force) {
    var i = state[l].indexOf(v), on = typeof force === 'boolean' ? force : i < 0;
    if (on && i < 0) state[l].push(v);
    if (!on && i > -1) state[l].splice(i, 1);
    save(); render(); return on;
  }
  var drawer = $('#drawer'), scrim = $('.scrim'), lastFocus = null, autoOpened = false;
  try { autoOpened = sessionStorage.getItem('4w2-auto') === '1'; } catch (e) {}

  function typical(list) {
    var lo = 0, hi = 0;
    list.forEach(function (s) { if (SVC[s]) { lo = Math.max(lo, SVC[s].weeks[0]); hi = Math.max(hi, SVC[s].weeks[1]); } });
    if (list.length > 1) hi += 1;
    return lo ? lo + '–' + hi + ' weeks' : '';
  }
  function itemEl(name, img, sub, list) {
    var li = document.createElement('li');
    li.className = 'item' + (list === 'ups' ? ' item--up' : '');
    li.innerHTML = '<img alt="" width="64" height="48"><div><b></b><span></span></div><button type="button">×</button>';
    $('img', li).src = img; $('b', li).textContent = name; $('span', li).textContent = sub;
    var b = $('button', li); b.setAttribute('aria-label', 'Remove ' + name);
    b.addEventListener('click', function () { toggle(list, name, false); $('.drawer__x').focus(); });
    return li;
  }
  function render() {
    var n = state.svc.length + state.ups.length;
    $$('.js-count').forEach(function (el) {
      var prev = el.textContent; el.textContent = n; el.classList.toggle('has', n > 0);
      if (String(n) !== prev && n > 0) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
    });
    $$('.sc').forEach(function (p) {
      var on = has('svc', p.dataset.svc), b = $('.sc__add', p);
      b.setAttribute('aria-pressed', on);
      $('span', b).textContent = on ? 'Added to project' : 'Add to project';
      b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + p.dataset.svc + (on ? ' from' : ' to') + ' your project');
    });
    var ul = $('.js-items'); ul.innerHTML = '';
    state.svc.forEach(function (s) { ul.appendChild(itemEl(s, SVC[s] ? SVC[s].img : '', 'Typical ' + typical([s]), 'svc')); });
    state.ups.forEach(function (u) { ul.appendChild(itemEl(u, UPS[u] ? UPS[u].img : '', 'Add-on · ' + (UPS[u] ? UPS[u].note : ''), 'ups')); });
    $('.js-empty').hidden = state.svc.length > 0;
    $$('.up').forEach(function (li) { li.classList.toggle('is-added', has('ups', li.dataset.up)); });
    var pct = !state.svc.length ? 0 : Math.min(100, 50 + (state.svc.length > 1 ? 10 : 0) + state.ups.length * 15);
    $('.js-meter-b').style.width = pct + '%';
    $('.js-meter-p').textContent = pct + '%';
    $('.js-meter-l').textContent = !state.svc.length ? 'Start by adding a service' : !state.ups.length ? 'Nice. Add extras to complete your brief' : pct < 85 ? 'Looking good. One more detail?' : 'Your brief is ready to send';
    $('.js-summary').innerHTML = '<span>Typical timeline</span><b>' + (state.svc.length ? typical(state.svc) : 'Add a service to see it') + '</b>';
  }
  function lock(on) { document.body.classList.toggle('is-locked', on); if (lenis) { if (on) lenis.stop(); else lenis.start(); } }
  function openDrawer() {
    lastFocus = document.activeElement; scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('is-on'); drawer.classList.add('is-on'); });
    drawer.setAttribute('aria-hidden', 'false');
    $$('.js-open-drawer').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    lock(true); setTimeout(function () { drawer.focus(); }, 60);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('is-on')) return;
    scrim.classList.remove('is-on'); drawer.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true');
    $$('.js-open-drawer').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    setTimeout(function () { scrim.hidden = true; }, 450); lock(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('.js-open-drawer').forEach(function (b) { b.addEventListener('click', openDrawer); });
  $$('.js-close-drawer').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  scrim.addEventListener('click', closeDrawer);
  $$('.sc__add').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var on = toggle('svc', b.closest('.sc').dataset.svc);
      // First add opens the drawer so visitors see the recommended add-ons (upsell moment)
      if (on && !autoOpened) { autoOpened = true; try { sessionStorage.setItem('4w2-auto', '1'); } catch (er) {} setTimeout(openDrawer, 350); }
    });
  });
  $$('.js-quick').forEach(function (b) { b.addEventListener('click', function () { toggle('svc', b.dataset.svc, true); }); });
  $$('.up__btn').forEach(function (b) { b.addEventListener('click', function () { toggle('ups', b.closest('.up').dataset.up, true); }); });
  $('.js-send-brief').addEventListener('click', function (e) { e.preventDefault(); closeDrawer(); prefill(state.svc); goTo(innerWidth < 900 ? '#brief' : '#contact'); });

  /* =========================================================
     BRIEF FORM (3 steps, qualifies budget)
     ========================================================= */
  var form = $('#brief'), step = 1;
  function showStep(n) {
    step = n;
    $$('.brief__step', form).forEach(function (f) { f.classList.toggle('is-on', +f.dataset.step === n); });
    $('.js-brief-bar').style.width = (n / 3 * 100) + '%';
    $('.js-step-n').textContent = n;
    $$('.brief__err', form).forEach(function (e) { e.textContent = ''; });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function prefill(list) {
    $$('input[name="type"]', form).forEach(function (c) { c.checked = list.indexOf(c.value) > -1; });
    var ex = $('.js-brief-extras');
    if (state.ups.length) { ex.hidden = false; ex.innerHTML = '<b>Add-ons included:</b> ' + state.ups.map(esc).join(', '); } else ex.hidden = true;
    if ($('.brief__done', form).hidden) showStep(list.length ? 2 : 1);
  }
  function err(n, m) { $('.brief__step[data-step="' + n + '"] .brief__err', form).textContent = m; }
  function valid(n) {
    if (n === 1 && !$$('input[name="type"]:checked', form).length) { err(1, 'Pick at least one so we know what we are making.'); return false; }
    if (n === 2 && !$('input[name="budget"]:checked', form)) { err(2, 'Choose a budget range. "Not sure yet" is fine too.'); return false; }
    if (n === 3) {
      var ok = true;
      ['name', 'email'].forEach(function (k) {
        var inp = form.elements[k], bad = !inp.value.trim() || (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim()));
        inp.closest('.field').classList.toggle('is-bad', bad); if (bad) ok = false;
      });
      if (!ok) { err(3, 'Please add your name and a valid email so we can reply.'); return false; }
    }
    return true;
  }
  $$('.js-next', form).forEach(function (b) { b.addEventListener('click', function () { if (valid(step)) showStep(step + 1); }); });
  $$('.js-back', form).forEach(function (b) { b.addEventListener('click', function () { showStep(step - 1); }); });
  $$('input[name="type"]', form).forEach(function (c) { c.addEventListener('change', function () { toggle('svc', c.value, c.checked); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (!valid(3)) return;
    // Concept: connect to the client's inbox / CRM (Formspree, HubSpot…) when this goes live.
    $$('.brief__step, .brief__top', form).forEach(function (el) { el.style.display = 'none'; });
    var d = $('.brief__done', form); d.hidden = false; d.focus();
    state = { svc: [], ups: [] }; save(); render();
  });

  /* =========================================================
     LIGHTBOX
     ========================================================= */
  var lb = $('.lb'), lbv = $('.lb__v'), lbType = null;
  function openLB(src, poster, k, t, r, type) {
    lastFocus = document.activeElement; lbType = type || null;
    lbv.src = src; lbv.poster = poster || '';
    $('.js-lb-k').textContent = k; $('#lb-t').textContent = t; $('.js-lb-r').innerHTML = r || '';
    lb.hidden = false; requestAnimationFrame(function () { lb.classList.add('is-on'); });
    lock(true); var p = lbv.play(); if (p && p.catch) p.catch(function () {});
    $('.js-lb-x').focus();
  }
  function closeLB() {
    if (lb.hidden) return;
    lb.classList.remove('is-on'); lbv.pause();
    setTimeout(function () { lb.hidden = true; lbv.removeAttribute('src'); lbv.load(); }, 400);
    lock(false); if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('.js-lb-x').addEventListener('click', closeLB);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
  $('.js-lb-cta').addEventListener('click', function (e) {
    e.preventDefault(); closeLB();
    if (lbType) { toggle('svc', lbType, true); prefill(state.svc); }
    goTo(innerWidth < 900 ? '#brief' : '#contact');
  });
  $$('.js-reel').forEach(function (b) { b.addEventListener('click', function () { openLB(M + 'reel.mp4', M + 'reel.jpg', '4th Watch Productions', 'Showreel 2026', 'Commercials · music videos · brand films · documentary'); }); });
  $$('.wk[data-type]:not(.wk--cta)').forEach(function (w) {
    var m = $('.wk__m', w), v = $('video', w);
    m.addEventListener('click', function () { openLB(m.dataset.src, v.poster, $('.wk__i p', w).textContent, $('h3', w).textContent, $('.wk__chip', w).innerHTML, w.dataset.type); });
    if (canHover) {
      w.addEventListener('mouseenter', function () { playV(v); });
      w.addEventListener('mouseleave', function () { stopV(v); });
    }
  });

  /* =========================================================
     LAZY VIDEOS: play only when on screen
     ========================================================= */
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) playV(e.target); else stopV(e.target); });
    }, { rootMargin: '150px' });
    $$('.js-lazy').forEach(function (v) { vio.observe(v); });
    if (!canHover) {
      var wio = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = $('video', e.target); if (e.isIntersecting) playV(v); else stopV(v); }); }, { threshold: .4 });
      $$('.wk__m').forEach(function (m) { wio.observe(m); });
    }
    var rv = $('.reel__v');
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) playV(rv); else rv.pause(); }); }).observe(rv);
  } else { $$('.js-lazy').forEach(playV); }

  /* =========================================================
     HERO: full-video with "now playing" project switcher
     (classic hero kept as backup: add ?hero=classic to the URL)
     ========================================================= */
  var classic = document.documentElement.classList.contains('hero-classic');
  var vh = $('.vh');
  if (classic && vh) { vh.id = ''; var oh = $('.hero'); if (oh) oh.id = 'top'; }
  if (!classic && vh) {
    var vhV = $$('.vh__v'), vhT = $$('.vh__tab'), vhI = 0;
    var vhSet = function (i) {
      if (i === vhI && vhT[i].classList.contains('is-on')) return;
      vhI = i;
      vhV.forEach(function (v, k) { v.classList.toggle('is-on', k === i); if (k === i) { try { v.currentTime = 0; } catch (e) {} playV(v); } });
      setTimeout(function () { vhV.forEach(function (v, k) { if (k !== vhI) stopV(v); }); }, 1300);
      vhT.forEach(function (t, k) {
        t.classList.remove('is-on');
        t.classList.toggle('is-done', k < i);
        t.setAttribute('aria-selected', k === i ? 'true' : 'false');
      });
      void vhT[i].offsetWidth; // restart the progress animation
      vhT[i].classList.add('is-on');
      var nx = vhV[(i + 1) % vhV.length]; if (!nx.getAttribute('src') && nx.dataset.src) { nx.src = nx.dataset.src; nx.preload = 'auto'; }
    };
    vhT.forEach(function (t, k) {
      t.addEventListener('click', function () { vhSet(k); });
      $('.vh__prog i', t).addEventListener('animationend', function () { vhSet((k + 1) % vhT.length); });
    });
    // warm up the second clip once the first is playing
    setTimeout(function () { var v = vhV[1]; if (!v.getAttribute('src')) { v.src = v.dataset.src; v.preload = 'auto'; } }, 2500);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      es.forEach(function (e) { vh.classList.toggle('is-paused', !e.isIntersecting); if (e.isIntersecting) playV(vhV[vhI]); else stopV(vhV[vhI]); });
    }, { threshold: .15 }).observe(vh);
    document.addEventListener('visibilitychange', function () { vh.classList.toggle('is-paused', document.hidden); });
  }

  /* =========================================================
     SERVICES: sticky camera monitor follows the active card
     ========================================================= */
  var scs = $$('.sc'), monV = $$('.mon__v'), monCur = 0, scOn = null, monVisible = false, tcTimer = null, tcF = 0;
  var monT = $('.js-mon-t'), monN = $('.js-mon-n'), monTime = $('.js-mon-time'), monBar = $('.js-mon-bar'), monTc = $('.js-mon-tc');
  function setSc(c) {
    if (c === scOn) return;
    scOn = c;
    var i = scs.indexOf(c);
    scs.forEach(function (x) { x.classList.toggle('is-on', x === c); });
    monT.innerHTML = c.dataset.t;
    monN.textContent = '0' + (i + 1) + ' / 06';
    monTime.textContent = c.dataset.time;
    monBar.style.width = ((i + 1) / scs.length * 100) + '%';
    if (window.gsap && !reduce) gsap.fromTo(monT, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: 'expo.out' });
    var next = monV[1 - monCur], cur = monV[monCur];
    next.poster = c.dataset.p; next.src = c.dataset.v;
    if (monVisible) playV(next);
    next.style.zIndex = 1; cur.style.zIndex = 0;
    if (window.gsap && !reduce) gsap.fromTo(next, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: .9, ease: 'expo.inOut', onComplete: function () { cur.pause(); } });
    else { next.style.clipPath = 'none'; cur.pause(); }
    monCur = 1 - monCur;
  }
  function tc() {
    tcF++;
    var f = tcF % 24, s = Math.floor(tcF / 24) % 60, m = Math.floor(tcF / 1440) % 60;
    monTc.textContent = '01:' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + ':' + (f < 10 ? '0' : '') + f;
  }
  scs.forEach(function (c) {
    if (canHover) c.addEventListener('mouseenter', function () { setSc(c); });
    c.addEventListener('click', function () { setSc(c); });
    c.addEventListener('focusin', function () { setSc(c); });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        monVisible = e.isIntersecting;
        if (monVisible) {
          if (!scOn) setSc(scs[0]); else playV(monV[1 - monCur]);
          clearInterval(tcTimer); tcTimer = setInterval(tc, 1000 / 24);
        } else { monV.forEach(function (v) { v.pause(); }); clearInterval(tcTimer); }
      });
    }, { threshold: .15 }).observe($('.svc__grid'));
    var scIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setSc(e.target); }); }, { rootMargin: '-42% 0px -42% 0px' });
    scs.forEach(function (c) { scIO.observe(c); });
  }

  /* =========================================================
     WORK: filters (GSAP Flip) + editorial span pattern
     ========================================================= */
  var grid = $('.js-grid'), cards = $$('.wk', grid), PAT = [7, 5, 5, 7, 4, 4, 4, 6, 6];
  function layout() {
    var vis = cards.filter(function (c) { return !c.classList.contains('is-out'); }), rem = 12;
    vis.forEach(function (c, i) {
      var w = PAT[i % PAT.length];
      if (w > rem || i === vis.length - 1) w = rem;
      c.style.setProperty('--span', w);
      c.style.setProperty('--mh', c.classList.contains('wk--cta') && w === 12 ? 'clamp(300px, 26vw, 380px)' : w <= 4 ? 'clamp(260px, 28vw, 440px)' : 'clamp(300px, 36vw, 560px)');
      rem -= w; if (rem <= 0) rem = 12;
    });
  }
  layout();
  var flts = $$('.flt'), fpill = $('.filters__pill');
  function movePill(b) {
    fpill.style.width = b.offsetWidth + 'px'; fpill.style.height = b.offsetHeight + 'px';
    fpill.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
  }
  flts.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.classList.contains('is-on')) return;
      flts.forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
      movePill(b);
      var f = b.dataset.f, fs = window.Flip && !reduce ? Flip.getState(cards) : null;
      cards.forEach(function (c) { c.classList.toggle('is-out', !(f === 'all' || c.dataset.type === f || c.dataset.type === 'cta')); });
      layout();
      if (fs) {
        Flip.from(fs, { duration: .8, ease: 'expo.out', absolute: true, nested: true, prune: true,
          onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .6 }); },
          onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: .94, duration: .4 }); },
          onComplete: function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); } });
      } else if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
  window.addEventListener('resize', function () { movePill($('.flt.is-on')); });

  /* =========================================================
     TESTIMONIALS: tabs with progress, auto-advance while visible
     ========================================================= */
  var tabs = $('.js-tst-tabs'), tq = $('.js-tst-q'), tv = $('.js-tst-v'), tIdx = 0, tTimer = null, tVisible = false, T_MS = 7000;
  QUOTES.forEach(function (q, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tt'; b.setAttribute('role', 'tab'); b.innerHTML = '<i></i>';
    b.appendChild(document.createTextNode(q.n));
    b.addEventListener('click', function () { setQuote(i, true); });
    tabs.appendChild(b);
  });
  var tts = $$('.tt', tabs);
  function setQuote(i, user) {
    tIdx = (i + QUOTES.length) % QUOTES.length; var q = QUOTES[tIdx];
    tq.classList.add('is-out');
    setTimeout(function () {
      tq.textContent = q.q; $('.js-tst-n').textContent = q.n; $('.js-tst-r').textContent = q.r;
      $('.js-tst-a').textContent = q.n.charAt(0); $('.js-tst-tag').textContent = q.tag;
      tq.classList.remove('is-out');
    }, user === 'init' ? 0 : 260);
    tv.poster = M + q.v + '.jpg'; tv.src = M + q.v + '.mp4'; if (tVisible) playV(tv);
    tts.forEach(function (t, k) {
      t.classList.toggle('is-on', k === tIdx); t.setAttribute('aria-selected', k === tIdx);
      var bar = $('i', t);
      if (window.gsap) { gsap.killTweensOf(bar); gsap.set(bar, { width: k < tIdx ? '100%' : '0%' }); if (k === tIdx && tVisible && !reduce) gsap.to(bar, { width: '100%', duration: T_MS / 1000, ease: 'none' }); }
      else bar.style.width = k <= tIdx ? '100%' : '0';
    });
    clearTimeout(tTimer);
    if (tVisible && !reduce) tTimer = setTimeout(function () { setQuote(tIdx + 1); }, T_MS);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { tVisible = e.isIntersecting; if (tVisible) setQuote(tIdx, 'init'); else { clearTimeout(tTimer); tv.pause(); } }); }, { threshold: .3 }).observe($('.tst'));
  }

  /* =========================================================
     FAQ: smooth open / close
     ========================================================= */
  $$('.faq__list details').forEach(function (d) {
    var s = $('summary', d), a = $('.faq__a', d);
    s.addEventListener('click', function (e) {
      if (!window.gsap || reduce) return;
      e.preventDefault();
      if (d.open) gsap.to(a, { height: 0, duration: .45, ease: 'power3.inOut', onComplete: function () { d.open = false; a.style.height = ''; if (window.ScrollTrigger) ScrollTrigger.refresh(); } });
      else { d.open = true; gsap.fromTo(a, { height: 0 }, { height: a.scrollHeight, duration: .6, ease: 'expo.out', onComplete: function () { a.style.height = ''; if (window.ScrollTrigger) ScrollTrigger.refresh(); } }); }
    });
  });

  /* =========================================================
     NAV, MENU, SMOOTH SCROLL
     ========================================================= */
  var nav = $('#nav'), mbar = $('.mbar'), lastY = 0;
  function onScroll(y) {
    var down = y > lastY && y > 300;
    nav.classList.toggle('is-hidden', down && $('#menu').hidden);
    if (mbar) mbar.classList.toggle('is-hidden', y < 400);
    document.body.classList.toggle('is-scrolled', y >= 400);
    if (vh && !classic) document.body.classList.toggle('on-vh', y < vh.offsetHeight - 90);
    lastY = y;
  }
  window.addEventListener('scroll', function () { onScroll(window.scrollY); }, { passive: true });
  onScroll(window.scrollY);
  var burger = $('.nav__burger'), menu = $('#menu');
  function setMenu(on) {
    menu.hidden = !on; burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); lock(on);
    if (on && window.gsap && !reduce) gsap.from($$('a, p', menu), { y: 30, opacity: 0, duration: .7, stagger: .05, ease: 'expo.out' });
  }
  burger.addEventListener('click', function () { setMenu(menu.hidden); });
  function goTo(hash) {
    var el = $(hash); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: hash === '#top' ? 0 : hash === '#brief' ? -96 : -20, duration: 1.5 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  $$('a[href^="#"]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h.length < 2 || a.classList.contains('js-send-brief') || a.classList.contains('js-lb-cta')) return;
    a.addEventListener('click', function (e) { if (!$(h)) return; e.preventDefault(); if (!menu.hidden) setMenu(false); goTo(h); });
  });
  var links = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    var lio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('is-on', l.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['work', 'services', 'process', 'voices', 'faq', 'contact'].forEach(function (id) { var s = document.getElementById(id); if (s) lio.observe(s); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLB(); closeDrawer(); if (!menu.hidden) setMenu(false); }
    if (e.key === 'Tab' && drawer.classList.contains('is-on')) {
      var f = $$('button, a[href], input', drawer).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* =========================================================
     CURSOR (desktop): "Play" bubble over media
     ========================================================= */
  var cur = $('.cursor');
  if (canHover && cur) {
    var cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px) scale(' + (cur.classList.contains('is-on') ? 1 : 0) + ')'; requestAnimationFrame(loop); })();
    $$('.wk__m, .reel__media, .tst__media').forEach(function (el) {
      el.addEventListener('mouseenter', function () { $('.cursor__t').textContent = el.classList.contains('reel__media') ? 'Play reel' : el.classList.contains('tst__media') ? 'Watch' : 'Play'; cur.classList.add('is-on'); });
      el.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); });
    });
    $('.reel__media').addEventListener('click', function (e) { if (!e.target.closest('.reel__play')) $('.reel__play').click(); });
    $('.tst__media').addEventListener('click', function () { var q = QUOTES[tIdx]; openLB(M + q.v + '.mp4', M + q.v + '.jpg', q.n + ' · ' + q.r, q.tag.split(' · ')[0], ''); });
  }

  /* =========================================================
     SMALL THINGS: count-ups, local time, word fill split, footer fit
     ========================================================= */
  function countUp(el) {
    var to = +el.dataset.to;
    if (!window.gsap || reduce) { el.textContent = to; return; }
    var o = { v: 0 }; gsap.to(o, { v: to, duration: 2, ease: 'power3.out', onUpdate: function () { el.textContent = Math.round(o.v); } });
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } }); }, { threshold: .6 });
    $$('.js-up').forEach(function (el) { cio.observe(el); });
  }
  function tick() { var d = new Date(); $$('.js-local').forEach(function (el) { el.textContent = (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes(); }); }
  tick(); setInterval(tick, 20000);
  if ('IntersectionObserver' in window) {
    var sxIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); sxIO.unobserve(e.target); } }); }, { threshold: .5 });
    $$('.sx').forEach(function (s) { sxIO.observe(s); });
  }
  var fill = $('.js-fill'), words = [];
  if (fill) {
    var txt = fill.textContent.trim().split(/\s+/);
    fill.textContent = '';
    var EM = ['background', 'noise.', 'one', 'crew,'];
    txt.forEach(function (w, i) { var s = document.createElement('span'); var em = EM.indexOf(w); if (em > -1) EM[em] = null; s.className = 'w' + (em > -1 ? ' w--em' : ''); s.textContent = w; fill.appendChild(s); if (i < txt.length - 1) fill.appendChild(document.createTextNode(' ')); words.push(s); });
  }
  var fw = $('.js-foot-word');
  function fitFoot() {
    fw.style.fontSize = '100px'; fw.style.display = 'inline-block';
    var w = fw.getBoundingClientRect().width - 2 * parseFloat(getComputedStyle(fw).paddingLeft); fw.style.display = '';
    var avail = fw.parentNode.clientWidth - 2 * parseFloat(getComputedStyle(fw).paddingLeft);
    fw.style.fontSize = (96 * avail / w) + 'px';
  }
  fitFoot(); window.addEventListener('resize', fitFoot);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitFoot(); movePill($('.flt.is-on')); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  movePill($('.flt.is-on'));
  render();

  /* =========================================================
     LOADER → MOTION
     ========================================================= */
  var load = $('.load'), started = false, seen = false;
  try { seen = sessionStorage.getItem('4w2-seen') === '1'; sessionStorage.setItem('4w2-seen', '1'); } catch (e) {}
  function start() {
    if (started) return; started = true;
    if (!window.gsap || reduce) { load.style.display = 'none'; words.forEach(function (w) { w.classList.add('is-on'); }); $$('.rv').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
    gsap.to(load, { yPercent: -100, duration: 1.05, ease: 'expo.inOut', onComplete: function () { load.style.display = 'none'; } });
    initMotion();
  }
  (function runLoader() {
    if (!window.gsap || reduce) { if (document.readyState === 'complete') start(); else window.addEventListener('load', start); return; }
    var o = { v: 0 }, n = $('.js-load-n'), b = $('.js-load-b');
    gsap.to(o, { v: 100, duration: seen ? .5 : 1.5, ease: 'power2.inOut', onUpdate: function () { var v = Math.round(o.v); n.textContent = (v < 10 ? '0' : '') + v; b.style.width = v + '%'; }, onComplete: start });
  })();
  setTimeout(start, 4500);

  function initMotion() {
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', function (e) { if (window.ScrollTrigger) ScrollTrigger.update(); onScroll(e.scroll); });
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
    }
    if (!window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger); if (window.Flip) gsap.registerPlugin(Flip);

    if (classic) {
      /* Classic hero intro */
      gsap.from('.hero .ln__i', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .55 });
      gsap.from('.hero__top > *, .hero__lead, .hero__row > *', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .9 });
      gsap.from('.reel', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 1 });

      /* Reel card grows to full-bleed as you scroll */
      var rm = $('.js-reel-media'), hw = $('.hero .wrap');
      var edge = function () { return hw.getBoundingClientRect().left + parseFloat(getComputedStyle(hw).paddingLeft); };
      gsap.fromTo(rm, { '--i': function () { return edge() + 'px'; }, '--rr': '24px' }, { '--i': '0px', '--rr': '0px', ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top 80%', end: 'top 10%', scrub: true, invalidateOnRefresh: true } });
      gsap.fromTo('.reel__v', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'bottom top', scrub: true } });
    } else if (vh) {
      /* Full-video hero intro */
      gsap.from('.vh .ln__i', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .55 });
      gsap.from('.vh__top > *, .vh__side > *, .vh__bar > *', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .9 });
      gsap.from('.vh__media', { scale: 1.18, duration: 2.4, ease: 'expo.out', delay: .2 });

      /* On scroll the full-bleed frame shrinks into a rounded card */
      var vw = $('.vh__in');
      var vEdge = function () { return innerWidth <= 640 ? 10 : vw.getBoundingClientRect().left + parseFloat(getComputedStyle(vw).paddingLeft); };
      gsap.fromTo(vh, { '--fi': '0px', '--fr': '0px' }, { '--fi': function () { return vEdge() + 'px'; }, '--fr': '28px', ease: 'none', scrollTrigger: { trigger: vh, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
      gsap.to(vw, { yPercent: -10, opacity: 0, ease: 'none', scrollTrigger: { trigger: vh, start: 'top top', end: '70% top', scrub: true } });
    }

    /* Studio statement fills word by word */
    if (words.length) {
      ScrollTrigger.create({ trigger: fill, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: function (s) {
        var k = Math.round(s.progress * words.length);
        words.forEach(function (w, i) { w.classList.toggle('is-on', i < k); });
      } });
    }

    /* Studio: floating film tiles drift at different speeds */
    if (innerWidth > 1100) $$('.fl').forEach(function (f) {
      gsap.fromTo(f, { y: 0 }, { y: +f.dataset.speed, ease: 'none', scrollTrigger: { trigger: '.studio', start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* Process: the night sky turns to dawn while the watches slide past */
    var night = $('.js-night'), track = $('.js-track'), tli = $$('.tl__i'), clock = $('.js-clock'), clockN = $('.js-clock-n');
    var dawn = $('.js-dawn'), stars = $('.js-stars'), sun = $('.js-sun'), rail = $('.js-rail'), lastIdx = -1;
    function sky(p) {
      dawn.style.opacity = Math.max(0, Math.min(1, (p - .2) / .8));
      stars.style.opacity = Math.max(0, 1 - p * 1.4);
      sun.style.transform = 'translateY(' + (80 - p * 62) + '%)';
      if (rail) rail.style.width = (p * 100) + '%';
      var idx = Math.min(tli.length - 1, Math.round(p * (tli.length - 1)));
      if (idx !== lastIdx) {
        lastIdx = idx;
        tli.forEach(function (t, k) { t.classList.toggle('is-on', k === idx); });
        clock.textContent = tli[idx].dataset.time; clockN.textContent = tli[idx].dataset.name;
        gsap.fromTo(clock, { yPercent: 30, opacity: .3 }, { yPercent: 0, opacity: 1, duration: .5, ease: 'expo.out' });
      }
    }
    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
        var view = track.parentNode;
        var dist = function () { return Math.max(0, track.scrollWidth - view.clientWidth + parseFloat(getComputedStyle(view).paddingLeft) * 2); };
        gsap.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: night, start: 'top 92px', end: function () { return '+=' + (dist() + innerHeight * .6); }, pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1, onUpdate: function (s) { sky(s.progress); } } });
    });
    mm.add('(max-width: 900px)', function () {
        ScrollTrigger.create({ trigger: night, start: 'top 60%', end: 'bottom 80%', scrub: true, onUpdate: function (s) { sky(s.progress); } });
    });
    sky(0);

    /* Story video parallax */
    gsap.fromTo('.story__v', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.story__panel', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.story__q', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.story__panel', start: 'top 55%' } });

    /* Contact sun rises */
    gsap.fromTo('.contact__sun', { yPercent: 30 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.contact__panel', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    /* Section heads + cards rise in */
    $$('.head, .wk, .tst > *, .laurels li, .prom li, .faq__list details, .foot__top').forEach(function (el) { el.classList.add('rv'); });
    var rvIO = new IntersectionObserver(function (ents) {
      var els = ents.filter(function (e) { return e.isIntersecting || e.boundingClientRect.bottom < 0; }).map(function (e) { rvIO.unobserve(e.target); return e.target; });
      if (els.length) gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .07, overwrite: 'auto', onComplete: function () { els.forEach(function (el) { el.classList.add('is-in'); }); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (el) { rvIO.observe(el); });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    setTimeout(function () { ScrollTrigger.refresh(); }, 700);
  }
})();
