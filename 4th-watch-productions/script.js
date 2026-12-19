(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lenis = null;
  function playV(v) { if (!v) return; if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* =========================================================
     DATA
     ========================================================= */
  var SVC = {
    'Commercial': { img: 'media/w-golden.jpg', weeks: [3, 6] },
    'Music video': { img: 'media/w-signal.jpg', weeks: [2, 4] },
    'Brand film': { img: 'media/w-atelier.jpg', weeks: [3, 5] },
    'Documentary': { img: 'media/w-wild.jpg', weeks: [6, 12] },
    'Live & events': { img: 'media/w-tour.jpg', weeks: [1, 3] },
    'Post-production': { img: 'media/p-post.jpg', weeks: [1, 2] }
  };
  var UPS = {
    'Social cut-downs': { img: 'media/w-signal.jpg', note: '5 vertical edits' },
    'Drone / aerial unit': { img: 'media/w-wild.jpg', note: 'Aerial unit' },
    'Behind-the-scenes photos': { img: 'media/p-shoot.jpg', note: '30+ stills' },
    'Original score & sound design': { img: 'media/p-sound.jpg', note: 'Custom music' },
    '48-hour rush edit': { img: 'media/p-post.jpg', note: 'First cut in 48h' }
  };
  var QUOTES = [
    { who: 'Dana R. · Head of Marketing, Arcadia Motors', line: '"They took a one-line brief and came back with a film our whole company was proud of. The launch spot paid for itself in the first week."', v: 'media/w-golden.mp4', p: 'media/w-golden.jpg' },
    { who: 'Marcus L. · Brand Director, Sable & Stone', line: '"Calm on set, fast in the edit and honest about the budget. The first video team we hired that we didn\'t have to manage."', v: 'media/w-atelier.mp4', p: 'media/w-atelier.jpg' },
    { who: 'Nova Ray · Recording Artist, Halcyon Records', line: '"The video made people take the song seriously. We got playlisted the week it dropped, and the label signed us for two more."', v: 'media/w-signal.mp4', p: 'media/w-signal.jpg' },
    { who: 'Priya S. · Producer, Fieldhouse', line: '"Wildwood was supposed to be one film. Because of how it looked and felt, it became a series. That says everything."', v: 'media/w-wild.mp4', p: 'media/w-wild.jpg' }
  ];

  /* =========================================================
     PROJECT STATE (side drawer = premium "cart" with upsells)
     ========================================================= */
  var state = { svc: [], ups: [] };
  try { var saved = JSON.parse(localStorage.getItem('4w-project') || 'null'); if (saved && saved.svc) state = saved; } catch (e) {}
  function save() { try { localStorage.setItem('4w-project', JSON.stringify(state)); } catch (e) {} }
  function has(l, v) { return state[l].indexOf(v) > -1; }
  function toggle(l, v, force) {
    var i = state[l].indexOf(v), on = typeof force === 'boolean' ? force : i < 0;
    if (on && i < 0) state[l].push(v);
    if (!on && i > -1) state[l].splice(i, 1);
    save(); render(); return on;
  }
  var drawer = $('#drawer'), scrim = $('.scrim'), lastFocus = null, autoOpened = false;
  try { autoOpened = sessionStorage.getItem('4w-auto') === '1'; } catch (e) {}

  function typical(list) {
    var lo = 0, hi = 0;
    list.forEach(function (s) { if (SVC[s]) { lo = Math.max(lo, SVC[s].weeks[0]); hi = Math.max(hi, SVC[s].weeks[1]); } });
    if (list.length > 1) hi += 1;
    return lo ? lo + '–' + hi + ' weeks' : '';
  }
  function itemEl(name, img, sub, list) {
    var li = document.createElement('li');
    li.className = 'item' + (list === 'ups' ? ' item--up' : '');
    li.innerHTML = '<img alt="" width="76" height="50"><div><b></b><span></span></div><button type="button">×</button>';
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
    $$('.sv').forEach(function (row) {
      var on = has('svc', row.dataset.svc), b = $('.sv__add', row);
      b.setAttribute('aria-pressed', on);
      $('span', b).textContent = on ? 'Added' : 'Add';
      b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + row.dataset.svc + (on ? ' from' : ' to') + ' your project');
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
  $$('.sv__add').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var on = toggle('svc', b.closest('.sv').dataset.svc);
      // First add opens the drawer so visitors see the recommended add-ons (upsell moment)
      if (on && !autoOpened) { autoOpened = true; try { sessionStorage.setItem('4w-auto', '1'); } catch (er) {} setTimeout(openDrawer, 300); }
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
    $('.js-step-n').textContent = pad(n);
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
  $$('.js-reel').forEach(function (b) { b.addEventListener('click', function () { openLB('media/reel.mp4', 'media/reel.jpg', '4th Watch Productions', 'Showreel 2026', 'Commercials · music videos · brand films · documentary'); }); });
  $$('.frm[data-id]').forEach(function (f) {
    $('.frm__hit', f).addEventListener('click', function () {
      var v = $('video', f);
      openLB(v.dataset.src, v.poster, $('.frm__meta span:nth-child(2)', f).textContent, $('.frm__t', f).textContent, $('.frm__r', f).innerHTML, f.dataset.type);
    });
  });

  /* =========================================================
     LAZY VIDEOS: play only when on screen
     ========================================================= */
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) playV(e.target); else if (e.target.getAttribute('src')) e.target.pause(); });
    }, { rootMargin: '150px' });
    $$('.js-lazy').forEach(function (v) { vio.observe(v); });
    var hv = $('.hero__video');
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) playV(hv); else hv.pause(); }); }).observe($('.hero'));
  } else { $$('.js-lazy').forEach(playV); }

  /* =========================================================
     SERVICES: active row swaps the full-bleed background video
     ========================================================= */
  var svA = $$('.svc__v'), svCur = 0, svRows = $$('.sv'), svActive = null;
  function setSvc(row) {
    if (row === svActive) return; svActive = row;
    svRows.forEach(function (r) { r.classList.toggle('is-on', r === row); });
    var next = svA[1 - svCur], cur = svA[svCur];
    next.poster = row.dataset.p; next.src = row.dataset.v; playV(next);
    next.classList.add('is-on'); cur.classList.remove('is-on');
    setTimeout(function () { cur.pause(); }, 900);
    svCur = 1 - svCur;
  }
  svRows.forEach(function (r) {
    r.addEventListener('mouseenter', function () { if (canHover) setSvc(r); });
    r.addEventListener('focusin', function () { setSvc(r); });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { if (!svActive) setSvc(svRows[0]); else playV(svA[svCur]); } else svA.forEach(function (v) { v.pause(); }); });
    }, { threshold: .15 }).observe($('.svc'));
    if (!canHover) {
      var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setSvc(e.target); }); }, { rootMargin: '-45% 0px -45% 0px' });
      svRows.forEach(function (r) { rio.observe(r); });
    }
  }

  /* =========================================================
     PROCESS DIAL: ticks + active watch
     ========================================================= */
  var ticks = $('.dial__ticks');
  for (var i = 0; i < 60; i++) {
    var a = i * 6 * Math.PI / 180, r1 = i % 15 === 0 ? 122 : 130, r2 = 136;
    var ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    ln.setAttribute('x1', 150 + r1 * Math.sin(a)); ln.setAttribute('y1', 150 - r1 * Math.cos(a));
    ln.setAttribute('x2', 150 + r2 * Math.sin(a)); ln.setAttribute('y2', 150 - r2 * Math.cos(a));
    ticks.appendChild(ln);
  }
  var wts = $$('.wt'), dialTime = $('.js-dial-time'), dialName = $('.js-dial-name');
  function setWatch(w) {
    wts.forEach(function (x) { x.classList.toggle('is-on', x === w); });
    dialTime.textContent = w.dataset.time; dialName.textContent = w.dataset.name;
  }
  if ('IntersectionObserver' in window) {
    var wio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setWatch(e.target); }); }, { rootMargin: '-48% 0px -48% 0px' });
    wts.forEach(function (w) { wio.observe(w); });
  }
  setWatch(wts[0]);

  /* =========================================================
     TESTIMONIALS AS FILM SUBTITLES
     ========================================================= */
  var subV = $('.js-sub-v'), subWho = $('.js-sub-who'), subLine = $('.js-sub-line'), subTc = $('.js-sub-tc'), dots = $('.js-sub-dots');
  var qi = 0, qTimer = null, qVisible = false;
  QUOTES.forEach(function (q, k) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show testimonial ' + (k + 1));
    b.addEventListener('click', function () { showQuote(k); }); dots.appendChild(b);
  });
  function showQuote(k) {
    qi = (k + QUOTES.length) % QUOTES.length; var q = QUOTES[qi];
    subV.classList.add('is-fade'); subLine.classList.remove('is-in');
    setTimeout(function () {
      subV.poster = q.p; subV.src = q.v; if (qVisible) playV(subV);
      subV.classList.remove('is-fade');
      subWho.textContent = q.who;
      subLine.innerHTML = q.line.split(' ').map(function (w, j) { return '<span class="sw" style="transition-delay:' + (j * 28) + 'ms">' + esc(w) + '</span>'; }).join(' ');
      subTc.textContent = 'TC 0' + (qi + 1) + ':00:' + pad(10 + qi * 7) + ':' + pad(4 + qi * 5);
      requestAnimationFrame(function () { requestAnimationFrame(function () { subLine.classList.add('is-in'); }); });
    }, 350);
    $$('button', dots).forEach(function (d, j) { d.classList.remove('is-on'); if (j === qi) { void d.offsetWidth; d.classList.add('is-on'); } });
    clearTimeout(qTimer); if (qVisible && !reduce) qTimer = setTimeout(function () { showQuote(qi + 1); }, 7000);
  }
  $('.js-sub-prev').addEventListener('click', function () { showQuote(qi - 1); });
  $('.js-sub-next').addEventListener('click', function () { showQuote(qi + 1); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        qVisible = e.isIntersecting;
        if (qVisible) { playV(subV); clearTimeout(qTimer); if (!reduce) qTimer = setTimeout(function () { showQuote(qi + 1); }, 7000); }
        else { subV.pause(); clearTimeout(qTimer); }
      });
    }, { threshold: .35 }).observe($('.screen'));
  }
  showQuote(0);

  /* =========================================================
     WORD SPLIT (manifesto + story)
     ========================================================= */
  function splitWords(el) {
    var out = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); out.push(s);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains('pill')) walk(n);
        else if (n.nodeType === 1) { n.classList.add('w'); out.push(n); }
      });
    })(el);
    return out;
  }
  var splits = $$('.js-split').map(function (el) { return { el: el, words: splitWords(el) }; });

  /* =========================================================
     HERO WORD: fit "4TH WATCH" to the screen
     ========================================================= */
  var word = $('.js-word');
  function fitWord() {
    var w = window.innerWidth, h = window.innerHeight, stack = w < 760 || h > w * 1.15;
    word.classList.toggle('is-stack', stack);
    word.style.fontSize = '100px';
    var ww = word.scrollWidth || 1, wh = word.offsetHeight || 1;
    var target = (stack ? .9 : .92) * w;
    var fs = 100 * target / ww;
    var maxH = stack ? h * .44 : h * .42;
    if (wh * fs / 100 > maxH) fs = 100 * maxH / wh;
    word.style.fontSize = fs + 'px';
  }
  var fw = $('.foot__word');
  function fitFoot() { fw.style.fontSize = '100px'; fw.style.display = 'inline-block'; var w = fw.getBoundingClientRect().width || 1; fw.style.display = '';  var cw = fw.parentNode.clientWidth - 2 * parseFloat(getComputedStyle(fw.parentNode).paddingLeft); fw.style.fontSize = Math.min(360, 100 * cw / w) + 'px'; }
  fitFoot(); window.addEventListener('resize', fitFoot);
  fitWord();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitWord(); fitFoot(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  window.addEventListener('resize', fitWord);

  /* =========================================================
     NAV, MENU, ANCHORS, KEYBOARD
     ========================================================= */
  var nav = $('#nav'), mbar = $('.mbar'), lastY = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset, heroEnd = $('.manifesto').offsetTop - 200;
    nav.classList.toggle('is-solid', y > 60);
    if (y > heroEnd && y > lastY + 4 && !document.body.classList.contains('is-locked')) nav.classList.add('is-hidden');
    if (y < lastY - 4 || y < heroEnd) nav.classList.remove('is-hidden');
    var c = $('#contact').getBoundingClientRect();
    var mOn = y > window.innerHeight * .9 && c.top > window.innerHeight * .5;
    mbar.classList.toggle('is-on', mOn); document.body.classList.toggle('mbar-on', mOn);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if ('IntersectionObserver' in window) {
    var links = $$('.nav__links a');
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['work', 'services', 'process', 'voices', 'faq'].forEach(function (id) { nio.observe(document.getElementById(id)); });
  }
  var burger = $('.nav__burger'), menu = $('#menu');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open; lock(open);
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { burger.setAttribute('aria-expanded', 'false'); menu.hidden = true; lock(false); }); });
  function goTo(hash) {
    var el = $(hash); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: hash === '#top' ? 0 : hash === '#brief' ? -96 : -40, duration: 1.6 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  $$('a[href^="#"]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h.length < 2 || a.classList.contains('js-send-brief') || a.classList.contains('js-lb-cta')) return;
    a.addEventListener('click', function (e) { if (!$(h)) return; e.preventDefault(); goTo(h); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLB(); closeDrawer(); if (!menu.hidden) burger.click(); }
    if (e.key === 'Tab') {
      var box = !lb.hidden ? lb : drawer.classList.contains('is-on') ? drawer : null; if (!box) return;
      var f = $$('a[href], button:not([disabled]), input, select, textarea, video[controls]', box).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === box)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* =========================================================
     CURSOR
     ========================================================= */
  var cur = $('.cursor'), curT = $('.cursor__t');
  if (canHover && !reduce) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('.frm__hit, .screen, input, textarea, select');
      if (t && t.matches('.frm__hit')) { cur.classList.add('is-big'); curT.textContent = 'Play'; }
      else if (t && t.matches('.screen')) { cur.classList.add('is-big'); curT.textContent = 'Watch'; }
      else cur.classList.remove('is-big');
      cur.classList.toggle('is-hide', !!(t && t.matches('input, textarea, select')));
    });
    cur.style.left = '0'; cur.style.top = '0';
    $('.screen').addEventListener('click', function (e) { if (!e.target.closest('button')) openLB(QUOTES[qi].v, QUOTES[qi].p, 'Client story', QUOTES[qi].who.split(' · ')[0], QUOTES[qi].line); });
  }

  /* =========================================================
     LOCAL TIME + COUNTERS
     ========================================================= */
  var lt = $('.js-local');
  function clock() { var d = new Date(); lt.textContent = 'Local time ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  clock(); setInterval(clock, 30000);
  function countUp(el) {
    var to = +el.dataset.to, t0 = null;
    if (reduce) { el.textContent = to; return; }
    (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); })(performance.now());
  }
  if ('IntersectionObserver' in window) {
    var kio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); kio.unobserve(e.target); } }); }, { threshold: .6 });
    $$('.js-up').forEach(function (el) { kio.observe(el); });
  } else $$('.js-up').forEach(function (el) { el.textContent = el.dataset.to; });

  render();

  /* =========================================================
     LOADER (film leader 3-2-1) → MOTION
     ========================================================= */
  var leader = $('.leader'), leadN = $('.leader__n'), sweep = $('.leader__sweep');
  var seen = false; try { seen = sessionStorage.getItem('4w-seen') === '1'; } catch (e) {}
  var started = false;
  function startSite() {
    if (started) return; started = true;
    leader.classList.add('is-out'); document.body.classList.remove('is-loading');
    try { sessionStorage.setItem('4w-seen', '1'); } catch (e) {}
    setTimeout(function () { leader.hidden = true; }, 1200);
    initMotion();
  }
  if (reduce) { leader.hidden = true; }
  else {
    document.body.classList.add('is-loading');
    var count = seen ? 1 : 3, total = count * 520, t0 = performance.now();
    (function tick(t) {
      var el = t - t0, n = Math.max(1, count - Math.floor(el / 520));
      leadN.textContent = n;
      sweep.style.setProperty('--a', ((el % 520) / 520 * 360) + 'deg');
      if (el < total) requestAnimationFrame(tick); else startSite();
    })(t0);
    setTimeout(startSite, 4000); // never block the page
  }

  /* =========================================================
     GSAP + LENIS
     ========================================================= */
  var motionDone = false;
  function initMotion() {
    if (motionDone) return; motionDone = true;
    if (reduce || !window.gsap || !window.ScrollTrigger) {
      $$('.w').forEach(function (w) { w.style.opacity = 1; }); wts.forEach(function (w) { w.style.opacity = 1; });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    /* Hero intro */
    gsap.from('.hero__word span', { yPercent: 105, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: .05, delay: .1 });
    gsap.from('.hero__eyebrow, .hero__h1, .hero__act, .nav', { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, delay: .5 });

    /* Hero: zoom through the "T" into the film */
    var mask = $('.hero__mask'), tSpan = $$('.hero__word span')[1];
    function origin() {
      var r = tSpan.getBoundingClientRect(), m = mask.getBoundingClientRect();
      return (r.left + r.width * .5 - m.left) + 'px ' + (r.top + r.height * .62 - m.top) + 'px';
    }
    function zoom() { var r = tSpan.getBoundingClientRect(); return Math.max(window.innerWidth, window.innerHeight) * 2.4 / Math.max(8, r.width * .26); }
    var htl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=140%', pin: true, scrub: 1, invalidateOnRefresh: true } });
    htl.to('.hero__ui', { opacity: 0, y: -40, ease: 'power2.in', duration: .22 }, 0)
       .fromTo(mask, { scale: 1, transformOrigin: origin }, { scale: zoom, transformOrigin: origin, ease: 'power3.in', duration: .7 }, .05)
       .to(mask, { opacity: 0, duration: .12, ease: 'none' }, .63)
       .fromTo('.hero__video', { scale: 1.15 }, { scale: 1, ease: 'none', duration: .75 }, 0)
       .to('.hero__after', { opacity: 1, duration: .15 }, .72)
       .from('.hero__after-t', { y: 60, duration: .2, ease: 'power2.out' }, .72)
       .to({}, { duration: .1 });

    /* Night → dawn: the page warms up and the HUD clock runs 03:00 → 06:00 */
    var stops = [[0, [4, 5, 9]], [.6, [5, 6, 11]], [.8, [12, 10, 16]], [.92, [30, 17, 14]], [1, [40, 21, 14]]];
    var clockEl = $('.js-clock'), arc = $('.js-arc');
    function mix(p) {
      for (var k = 1; k < stops.length; k++) if (p <= stops[k][0]) {
        var a = stops[k - 1], b = stops[k], t = (p - a[0]) / (b[0] - a[0]);
        return 'rgb(' + a[1].map(function (v, j) { return Math.round(v + (b[1][j] - v) * t); }).join(',') + ')';
      }
      return 'rgb(40,21,14)';
    }
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) {
      var p = s.progress; doc.style.setProperty('--bg', mix(p));
      var mins = Math.round(p * 180), hh = 3 + Math.floor(mins / 60);
      clockEl.textContent = pad(hh) + ':' + pad(mins % 60);
      arc.style.strokeDashoffset = 57 - 57 * p;
    } });
    /* Work: horizontal film strip (desktop) */
    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
      var track = $('.strip__track'), frames = $$('.frm[data-n]'), nEl = $('.js-strip-n'), bar = $('.js-strip-bar');
      function dist() { return Math.max(0, track.scrollWidth - window.innerWidth); }
      gsap.to(track, { x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: '.work', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: function (s) {
            bar.style.transform = 'scaleX(' + s.progress + ')';
            var mid = window.innerWidth / 2, best = frames[0], bd = 1e9;
            frames.forEach(function (f) { var r = f.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = f; } });
            nEl.textContent = best.dataset.n;
          } } });
      frames.forEach(function (f) {
        gsap.fromTo($('video', f), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.work', start: 'top top', end: function () { return '+=' + dist(); }, scrub: true } });
      });
    });

    var sceneEl = $('.js-scene');
    $$('[data-scene]').forEach(function (s) {
      ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: function (st) { if (st.isActive) sceneEl.textContent = s.dataset.scene; } });
    });

    /* Word-by-word reveals (created after the pins so positions include pin spacing) */
    splits.forEach(function (sp) {
      var n = sp.words.length;
      ScrollTrigger.create({ trigger: sp.el, start: 'top 82%', end: 'bottom 50%', scrub: true, onUpdate: function (s) {
        var lit = Math.round(s.progress * n);
        for (var k = 0; k < n; k++) sp.words[k].style.opacity = k < lit ? 1 : '';
      } });
    });

    /* Dial hand + progress */
    gsap.to('.js-hand', { rotation: 360, svgOrigin: '150 150', ease: 'none', scrollTrigger: { trigger: '.watches', start: 'top 60%', end: 'bottom 60%', scrub: .6 } });
    gsap.to('.js-dial-p', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.watches', start: 'top 60%', end: 'bottom 60%', scrub: .6 } });

    /* Parallax + sun rises */
    gsap.fromTo('.story__bg video', { scale: 1.25, yPercent: -6 }, { scale: 1, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.contact__sun', { yPercent: 30, scale: .8 }, { yPercent: -12, scale: 1, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    gsap.fromTo('.foot__sun', { yPercent: 40 }, { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    /* Reveals */
    $$('.kicker, .h-xl, .svc__lead, .nums .num, .sv, .wt, .story__q, .voices__head .rating, .screen, .laurels li, .prom li, .faq__list details, .contact__t, .contact__lead, .contact__direct li, .brief, .foot__top').forEach(function (el) {
      if (!el.closest('.hero') && !el.closest('.strip')) el.classList.add('rv');
    });
    var rvIO = new IntersectionObserver(function (ents) {
      var els = ents.filter(function (e) { return e.isIntersecting || e.boundingClientRect.bottom < 0; }).map(function (e) { rvIO.unobserve(e.target); return e.target; });
      if (els.length) gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .07, overwrite: true });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el) { rvIO.observe(el); });
    gsap.from('.strip__intro, .frm', { opacity: 0, y: 60, duration: 1.2, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.work', start: 'top 70%' } });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    setTimeout(function () { ScrollTrigger.refresh(); }, 600);
  }
})();
