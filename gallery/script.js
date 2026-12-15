(function () {
  'use strict';
  // Row layout in sites.json: [name, niche, category, platform, desc, domain, rank, nicheTotal, keywords, hasShot, featuredOrder, features]
  var PER_PAGE = 48;
  var PALETTE = [
    ['#1f3a5f', '#9cc3ff'], ['#3b1f5f', '#d6b8ff'], ['#5f1f3a', '#ffb3cf'], ['#5f3a1f', '#ffd2a1'],
    ['#1f5f4a', '#a9f0d1'], ['#244b1f', '#c9f2a5'], ['#5f5a1f', '#fff0a1'], ['#1f555f', '#a6ecf7'],
    ['#2a2a2e', '#e9e9ef'], ['#6b2414', '#ffc2ad'], ['#14456b', '#bfe0ff'], ['#4a145f', '#f0bfff'],
    ['#0f4f3c', '#b8f5d0'], ['#7a4b00', '#ffe1a8'], ['#3d3d8f', '#cfd0ff'], ['#8f2d56', '#ffd0e2']
  ];

  // Features found on each site by the feature scan (row field 11: "code" or "code:App").
  var FEAT = {
    sub: ['Subscriptions', 'subscription subscriptions subscribe recurring'], rev: ['Product reviews', 'reviews ratings stars'],
    loy: ['Loyalty & rewards', 'loyalty rewards points'], quiz: ['Product quiz', 'quiz product finder'],
    bun: ['Bundles & build-a-box', 'bundle bundles build a box kit'], ups: ['Upsells & cross-sells', 'upsell cross-sell recommendations'],
    wish: ['Wishlist', 'wishlist favorites favourites'], size: ['Size guide', 'size guide size chart fit'],
    bnpl: ['Buy now, pay later', 'buy now pay later bnpl installments afterpay klarna'], book: ['Online booking', 'booking appointment appointments scheduling reservation'],
    chat: ['Live chat', 'live chat chatbot'], mail: ['Email & SMS signup', 'newsletter email sms signup popup'],
    lang: ['Multi-language', 'multi-language translation languages'], cur: ['Multi-currency', 'multi-currency currency international'],
    b2b: ['Wholesale / B2B', 'wholesale b2b trade stockist'], ship: ['Free shipping offer', 'free shipping'],
    gift: ['Gift cards', 'gift card gift cards'], loc: ['Store locator', 'store locator stockists retailers'],
    mem: ['Membership / courses', 'membership members courses community'], don: ['Donations', 'donations donate'],
    evt: ['Events & tickets', 'events tickets'], quote: ['Quote request', 'quote estimate'], vid: ['Video hero', 'video'],
    ar: ['3D / AR viewer', '3d ar augmented reality'], a11y: ['Accessibility widget', 'accessibility'], blog: ['Blog', 'blog articles']
  };
  function feats(r) {
    return (r[11] || []).map(function (f) { var p = f.split(':'); return { c: p[0], app: p.slice(1).join(':') }; })
      .filter(function (f) { return FEAT[f.c]; });
  }
  function hasFeat(r, c) { var l = r[11] || []; for (var i = 0; i < l.length; i++) if (l[i] === c || l[i].indexOf(c + ':') === 0) return true; return false; }
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var fmt = function (n) { return Number(n).toLocaleString(); };

  var D = [];
  var byDomain = {};
  var state = { q: '', niche: '', platform: '', category: '', feature: '', sort: 'rank', page: 1, all: false };
  var hits = [];
  var terms = [];
  var featured = false;
  var searchHost = '';

  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function initial(name) {
    var m = String(name).match(/[A-Za-z0-9]/);
    return m ? m[0].toUpperCase() : '•';
  }
  function hl(t) {
    t = esc(t);
    if (!terms.length) return t;
    var re = new RegExp('(' + terms.map(function (x) { return esc(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
    return t.replace(re, '<mark>$1</mark>');
  }

  function colours(r) { return PALETTE[hash(r[5]) % PALETTE.length]; }
  function tile(r, withOverlay) {
    var c = colours(r);
    return '<div class="shot" style="--c1:' + c[0] + ';--c2:' + c[1] + '">' +
      '<span class="ini" aria-hidden="true">' + esc(initial(r[0])) + '</span>' +
      (r[9] ? '<img src="shots/' + esc(r[5]) + '.webp" alt="" loading="lazy" decoding="async" width="560" height="350">' : '') +
      (withOverlay ? '<div class="ov"><strong>' + esc(r[0]) + '</strong>' +
        '<a class="open" href="https://' + esc(r[5]) + '/" target="_blank" rel="noopener" data-stop="1" aria-label="Open ' + esc(r[0]) + ' in a new tab">↗</a></div>' : '') +
      '</div>';
  }

  function card(r) {
    var c = colours(r);
    return '<article class="card" tabindex="0" data-d="' + esc(r[5]) + '" aria-label="' + esc(r[0]) + '">' +
      tile(r, true) +
      '<div class="meta" style="--c1:' + c[0] + ';--c2:' + c[1] + '">' +
        '<span class="av" aria-hidden="true">' + esc(initial(r[0])) + '</span>' +
        '<div class="who"><p class="name">' + hl(r[0]) + '</p><p class="desc">' + hl(r[4]) + '</p></div>' +
        '<div class="badges"><span class="rk" title="Rank in ' + esc(r[1]) + '">#' + r[6] + ' ' + esc(r[1]) + '</span><span class="plat">' + esc(r[3]) + '</span></div>' +
      '</div></article>';
  }

  function tally(i) {
    var m = {};
    D.forEach(function (r) { m[r[i]] = (m[r[i]] || 0) + 1; });
    return Object.keys(m).map(function (k) { return [k, m[k]]; })
      .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); });
  }
  function fill(sel, list, alpha) {
    var l = alpha ? list.slice().sort(function (a, b) { return a[0].localeCompare(b[0]); }) : list;
    sel.insertAdjacentHTML('beforeend', l.map(function (x) {
      return '<option value="' + esc(x[0]) + '">' + esc(x[0]) + ' (' + x[1] + ')</option>';
    }).join(''));
  }

  // ---------- URL state ----------
  function readURL() {
    var p = new URLSearchParams(location.search);
    state.q = p.get('q') || '';
    state.niche = p.get('niche') || '';
    state.platform = p.get('platform') || '';
    state.category = p.get('category') || '';
    state.feature = p.get('feature') || '';
    state.sort = p.get('sort') || 'rank';
    state.page = Math.max(1, parseInt(p.get('page'), 10) || 1);
    state.all = p.get('all') === '1';
  }
  function writeURL(push) {
    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.niche) p.set('niche', state.niche);
    if (state.platform) p.set('platform', state.platform);
    if (state.category) p.set('category', state.category);
    if (state.feature) p.set('feature', state.feature);
    if (state.sort !== 'rank') p.set('sort', state.sort);
    if (state.all) p.set('all', '1');
    if (state.page > 1) p.set('page', state.page);
    var s = p.toString();
    var url = location.pathname + (s ? '?' + s : '') + location.hash;
    history[push ? 'pushState' : 'replaceState'](null, '', url);
  }
  function syncControls() {
    $('q').value = state.q;
    $('f-niche').value = state.niche;
    $('f-platform').value = state.platform;
    $('f-category').value = state.category;
    $('f-feature').value = state.feature;
    $('sort').value = state.sort;
    ['f-niche', 'f-platform', 'f-category', 'f-feature'].forEach(function (id) { $(id).classList.toggle('set', !!$(id).value); });
  }

  // ---------- filtering ----------
  // A pasted link (https://www.site.com/page) becomes its domain, site.com
  function linkHost(q) {
    if (/\s/.test(q)) return '';
    var m = q.match(/^(?:[a-z]+:\/\/)?(?:www\.)?((?:[a-z0-9-]+\.)+[a-z]{2,})(?::\d+)?(?:[\/?#].*)?$/);
    return m ? m[1] : '';
  }
  function sameSite(d, host) { return d === host || d.slice(-host.length - 1) === '.' + host || host.slice(-d.length - 1) === '.' + d; }

  function compute() {
    var q = state.q.toLowerCase().trim();
    searchHost = '';
    var host = linkHost(q);
    if (host) {
      var found = D.filter(function (r) {
        return (!state.niche || r[1] === state.niche) && (!state.platform || r[3] === state.platform) &&
          (!state.category || r[2] === state.category) && (!state.feature || hasFeat(r, state.feature)) && sameSite(r.d, host);
      });
      if (found.length || /^[a-z]+:\/\//.test(q)) {
        found.sort(function (a, b) { return (a.d === host ? 0 : 1) - (b.d === host ? 0 : 1); });
        terms = [host]; hits = found; featured = false; searchHost = host;
        return;
      }
    }
    terms = q.split(/\s+/).filter(Boolean);
    // A word must start with the search term ("dance" finds Dance, Dancewear, not guidance);
    // the site name and domain also match inside words (graceofdance.com).
    var res = terms.map(function (t) { return new RegExp('(^|[^a-z0-9])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); });
    hits = [];
    // First page with no search or filter: only the hand-picked best designs.
    featured = !terms.length && !state.niche && !state.platform && !state.category && !state.feature && !state.all;
    for (var i = 0; i < D.length; i++) {
      var r = D[i];
      if (featured && !r[10]) continue;
      if (state.niche && r[1] !== state.niche) continue;
      if (state.platform && r[3] !== state.platform) continue;
      if (state.category && r[2] !== state.category) continue;
      if (state.feature && !hasFeat(r, state.feature)) continue;
      if (terms.length) {
        var ok = true;
        for (var t = 0; t < terms.length; t++) if (r.n.indexOf(terms[t]) < 0 && !res[t].test(r.h)) { ok = false; break; }
        if (!ok) continue;
        var nm = r[0].toLowerCase();
        r.s = nm === q ? 0 : nm.indexOf(terms[0]) === 0 ? 1 : (nm.indexOf(terms[0]) >= 0 || r[5].indexOf(terms[0]) === 0) ? 2 : 3;
      } else r.s = 0;
      hits.push(r);
    }
    var byName = function (a, b) { return a[0].localeCompare(b[0], undefined, { sensitivity: 'base' }); };
    hits.sort(function (a, b) {
      if (a.s !== b.s) return a.s - b.s;
      if (state.sort === 'az') return byName(a, b);
      if (state.sort === 'za') return byName(b, a);
      if (featured) return a[10] - b[10];
      return (a[6] - b[6]) || (a[7] < b[7] ? 1 : a[7] > b[7] ? -1 : 0) || byName(a, b);
    });
  }

  function render() {
    compute();
    var pages = Math.max(1, Math.ceil(hits.length / PER_PAGE));
    if (state.page > pages) state.page = pages;
    var start = (state.page - 1) * PER_PAGE;
    $('grid').innerHTML = hits.slice(start, start + PER_PAGE).map(card).join('');
    $('empty').textContent = searchHost ? searchHost + ' isn\u2019t in the gallery yet. You can add it with \u201c+ Add a website\u201d.' : 'No websites match that search. Try fewer words or reset the filters.';
    $('empty').hidden = hits.length > 0;
    var filtered = hits.length < D.length;
    if (featured) {
      $('count').innerHTML = esc(fmt(hits.length)) + ' hand-picked best designs. Search or pick a filter to see all ' +
        esc(fmt(D.length)) + ', or <a href="?all=1" id="see-all">browse every website</a>.';
    } else {
      $('count').textContent = filtered
        ? fmt(hits.length) + (hits.length === 1 ? ' website' : ' websites') + ' found'
        : 'All ' + fmt(D.length) + ' websites, best ranked first in each niche';
    }
    renderPager(pages);
    renderChips();
    var title = state.niche || state.platform || state.category || (state.feature && FEAT[state.feature] ? 'Sites with ' + FEAT[state.feature][0].toLowerCase() : '');
    $('title').textContent = title ? title + ' websites' : featured ? 'Best designs' : 'Website inspiration';
    document.querySelectorAll('#niche-strip button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-n') === state.niche);
    });
  }

  function renderPager(pages) {
    if (pages <= 1) { $('pager').innerHTML = ''; return; }
    var p = state.page, out = [];
    var btn = function (n, label, dis) {
      return '<button type="button" data-p="' + n + '"' + (n === p && !label ? ' class="on" aria-current="page"' : '') + (dis ? ' disabled' : '') + '>' + (label || n) + '</button>';
    };
    out.push(btn(p - 1, '← Prev', p === 1));
    var set = {};
    [1, 2, p - 1, p, p + 1, pages - 1, pages].forEach(function (n) { if (n >= 1 && n <= pages) set[n] = 1; });
    var nums = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
    var last = 0;
    nums.forEach(function (n) { if (n - last > 1) out.push('<span class="gap">…</span>'); out.push(btn(n)); last = n; });
    out.push(btn(p + 1, 'Next →', p === pages));
    $('pager').innerHTML = out.join('');
  }

  function renderChips() {
    var c = [];
    if (state.q) c.push(['q', '“' + state.q + '”']);
    if (state.niche) c.push(['niche', state.niche]);
    if (state.platform) c.push(['platform', state.platform]);
    if (state.category) c.push(['category', state.category]);
    if (state.feature && FEAT[state.feature]) c.push(['feature', FEAT[state.feature][0]]);
    if (state.all && !c.length) c.push(['all', 'All websites']);
    $('chips-row').hidden = !c.length;
    $('chips').innerHTML = c.map(function (x) {
      return '<button type="button" class="chip" data-k="' + x[0] + '">' + esc(x[1]) + ' <span aria-hidden="true">×</span></button>';
    }).join('');
  }

  function update(changes, push) {
    for (var k in changes) state[k] = changes[k];
    if (!('page' in changes)) state.page = 1;
    syncControls();
    writeURL(push);
    render();
  }

  // ---------- detail ----------
  var lastFocus = null;
  function openDetail(domain, push) {
    var r = byDomain[domain];
    if (!r) return;
    lastFocus = document.activeElement;
    $('d-tile').innerHTML = tile(r, false);
    $('d-rank').textContent = '#' + r[6] + ' of ' + r[7] + ' in ' + r[1];
    $('d-name').textContent = r[0];
    $('d-domain').textContent = r[5];
    $('d-desc').textContent = r[4];
    $('d-tags').innerHTML = [['niche', r[1]], ['platform', r[3]], ['category', r[2]]].map(function (t) {
      return '<button type="button" data-k="' + t[0] + '" data-v="' + esc(t[1]) + '">' + esc(t[1]) + '</button>';
    }).join('');
    var fs = feats(r);
    $('d-feats-wrap').hidden = !fs.length;
    $('d-feats').innerHTML = fs.map(function (f) {
      return '<button type="button" data-k="feature" data-v="' + esc(f.c) + '">' + esc(FEAT[f.c][0]) + (f.app ? '<small>' + esc(f.app) + '</small>' : '') + '</button>';
    }).join('');
    $('d-visit').href = 'https://' + r[5] + '/';
    var more = D.filter(function (x) { return x[1] === r[1] && x[5] !== r[5]; })
      .sort(function (a, b) { return a[6] - b[6]; }).slice(0, 6);
    $('d-more-h').textContent = 'More in ' + r[1];
    $('d-more').innerHTML = more.map(card).join('');
    $('detail').hidden = false;
    $('detail').querySelector('.detail-scroll').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    document.title = r[0] + ' · Live Website Gallery';
    if (push) history.pushState(null, '', location.pathname + location.search + '#site=' + encodeURIComponent(r[5]));
    $('d-close').focus();
  }
  function closeDetail(push) {
    if ($('detail').hidden) return;
    $('detail').hidden = true;
    document.body.style.overflow = '';
    document.title = 'Live Website Gallery';
    if (push) history.pushState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function routeHash() {
    var m = location.hash.match(/^#site=(.+)$/);
    if (m) openDetail(decodeURIComponent(m[1]), false); else closeDetail(false);
  }

  // ---------- events ----------
  var timer;
  $('q').addEventListener('input', function () {
    clearTimeout(timer);
    var v = this.value;
    timer = setTimeout(function () { update({ q: v }, false); }, 120);
  });
  $('f-niche').addEventListener('change', function () { update({ niche: this.value }, true); });
  $('f-platform').addEventListener('change', function () { update({ platform: this.value }, true); });
  $('f-category').addEventListener('change', function () { update({ category: this.value }, true); });
  $('f-feature').addEventListener('change', function () { update({ feature: this.value }, true); });
  $('sort').addEventListener('change', function () { update({ sort: this.value }, true); });
  $('reset').addEventListener('click', function () { update({ q: '', niche: '', platform: '', category: '', feature: '', all: false }, true); });
  $('count').addEventListener('click', function (e) {
    if (e.target.id !== 'see-all') return;
    e.preventDefault();
    update({ all: true }, true);
  });
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    var ch = {}; ch[b.getAttribute('data-k')] = ''; update(ch, true);
  });
  $('pager').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-p]'); if (!b || b.disabled) return;
    update({ page: parseInt(b.getAttribute('data-p'), 10) }, true);
    $('bar').scrollIntoView({ behavior: 'smooth' });
  });
  $('niche-strip').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var n = b.getAttribute('data-n');
    update({ niche: state.niche === n ? '' : n }, true);
  });
  document.querySelector('.nav-links').addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    var p = new URLSearchParams(a.getAttribute('href').slice(1));
    update({ q: '', niche: '', category: '', feature: '', all: false, platform: p.get('platform') || '' }, true);
  });
  function cardClick(e) {
    if (e.target.closest('[data-stop]')) return;
    var c = e.target.closest('.card'); if (!c) return;
    openDetail(c.getAttribute('data-d'), true);
  }
  function cardKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var c = e.target.closest('.card'); if (!c || e.target !== c) return;
    e.preventDefault(); openDetail(c.getAttribute('data-d'), true);
  }
  $('grid').addEventListener('click', cardClick);
  $('grid').addEventListener('keydown', cardKey);
  $('d-more').addEventListener('click', cardClick);
  $('d-more').addEventListener('keydown', cardKey);
  $('d-close').addEventListener('click', function () { closeDetail(true); });
  $('d-tags').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var ch = { q: '', niche: '', platform: '', category: '', feature: '' };
    ch[b.getAttribute('data-k')] = b.getAttribute('data-v');
    closeDetail(true);
    update(ch, true);
  });
  $('d-feats').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var ch = { q: '', niche: '', platform: '', category: '', feature: '' };
    ch[b.getAttribute('data-k')] = b.getAttribute('data-v');
    closeDetail(true);
    update(ch, true);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDetail(true); });
  // If a screenshot is missing or broken, fall back to the colour tile with the initial.
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains('shot')) t.remove();
  }, true);
  window.addEventListener('popstate', function () { readURL(); syncControls(); render(); routeHash(); });

  // ---------- add a website ----------
  var API = 'api/submissions/';
  var dlg = $('add-dlg');
  function hostOf(raw) {
    var v = String(raw || '').trim();
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    try { return new URL(v).hostname.toLowerCase().replace(/^www\./, ''); } catch (e) { return ''; }
  }
  function addMsg(text, kind, html) {
    var m = $('add-msg');
    m.className = 'add-msg' + (kind ? ' ' + kind : '');
    if (html) m.innerHTML = text; else m.textContent = text;
  }
  function loadPending() {
    fetch(API, { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var el = $('pend');
        if (!d || !d.count) { el.hidden = true; return; }
        el.textContent = d.count + (d.count === 1 ? ' link' : ' links') + ' waiting for review';
        el.hidden = false;
      })
      .catch(function () {});
  }
  // Who is signed in (not shown on the page); admins can open the review list.
  var me = null;
  fetch('api/me/', { credentials: 'same-origin', cache: 'no-store' })
    .then(function (r) { if (r.status === 401) { location.replace('login/'); return null; } return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d) return;
      me = d;
      if (d.role === 'admin') { $('pend').classList.add('can'); $('pend').title = 'See the links waiting for review'; }
    })
    .catch(function () {});
  var pdlg = $('pend-dlg');
  function when(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  }
  $('pend').addEventListener('click', function (e) {
    e.preventDefault();
    if (!me || me.role !== 'admin') return;
    var list = $('pend-list');
    list.innerHTML = '<li><span>Loading…</span></li>';
    if (pdlg.showModal) pdlg.showModal(); else pdlg.setAttribute('open', '');
    fetch(API, { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var items = (d.items || []).slice().sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); });
        if (!items.length) { list.innerHTML = '<li><span>Nothing waiting right now.</span></li>'; return; }
        list.innerHTML = items.map(function (it) {
          var who = [it.by ? 'by ' + it.by : '', when(it.at)].filter(Boolean).join(' · ');
          return '<li><a href="' + esc(it.url || ('https://' + it.domain)) + '" target="_blank" rel="noopener">' + esc(it.name || it.domain) + '</a><span>' + esc(who) + '</span></li>';
        }).join('');
      })
      .catch(function () { list.innerHTML = '<li><span>Couldn’t load the list. Please try again.</span></li>'; });
  });
  $('pend-close').addEventListener('click', function () { pdlg.close(); });
  pdlg.addEventListener('click', function (e) { if (e.target === pdlg) pdlg.close(); });
  $('add-open').addEventListener('click', function () {
    addMsg('');
    $('add-send').disabled = false;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    $('add-url').focus();
  });
  $('add-close').addEventListener('click', function () { dlg.close(); });
  $('add-msg').addEventListener('click', function (e) {
    if (e.target.tagName !== 'A') return;
    e.preventDefault();
    history.pushState(null, '', e.target.getAttribute('href'));
    dlg.close();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var raw = $('add-url').value, host = hostOf(raw);
    if (!host || host.indexOf('.') < 0) { addMsg('That doesn’t look like a website link. Try something like example.com', 'err'); $('add-url').focus(); return; }
    var have = byDomain[host] || byDomain['www.' + host];
    if (have) {
      addMsg('Already in the gallery: <a href="#site=' + encodeURIComponent(have[5]) + '">' + esc(have[0]) + '</a>', 'ok', true);
      return;
    }
    $('add-send').disabled = true;
    addMsg('Sending…');
    fetch(API, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ url: raw, name: $('add-name').value })
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (x) {
        $('add-send').disabled = false;
        if (!x.ok) { addMsg(x.d.error || 'Something went wrong. Please try again.', 'err'); return; }
        addMsg(x.d.duplicate ? x.d.domain + ' is already waiting for review. Thanks!' : 'Thanks! ' + x.d.domain + ' is in the review list. Paste another link to add more.', 'ok');
        $('add-url').value = '';
        $('add-url').focus();
        loadPending();
      })
      .catch(function () { $('add-send').disabled = false; addMsg('Couldn’t send. Check your connection and try again.', 'err'); });
  });
  dlg.addEventListener('close', function () { if (location.hash.indexOf('#site=') === 0) routeHash(); });
  loadPending();

  // ---------- load ----------
  fetch('sites.json', { credentials: 'same-origin' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      D = data;
      D.forEach(function (r) {
        r.h = (r[0] + ' ' + r[1] + ' ' + r[2] + ' ' + r[3] + ' ' + r[4] + ' ' + r[5] + ' ' + r[8] + ' ' +
          feats(r).map(function (f) { return FEAT[f.c][0] + ' ' + FEAT[f.c][1] + ' ' + f.app; }).join(' ')).toLowerCase();
        r.d = r[5].toLowerCase().replace(/^www\./, '');
        r.n = (r[0] + ' ' + r[5]).toLowerCase();
        byDomain[r[5]] = r;
      });
      var N = tally(1), P = tally(3), C = tally(2);
      $('s-total').textContent = fmt(D.length);
      $('s-niches').textContent = N.length;
      $('s-plats').textContent = P.length;
      $('nav-count').textContent = fmt(D.length) + ' live sites';
      $('foot-count').textContent = fmt(D.length) + ' live websites · ' + N.length + ' niches';
      fill($('f-niche'), N, true);
      fill($('f-platform'), P, false);
      fill($('f-category'), C, false);
      var FC = {};
      D.forEach(function (r) { feats(r).forEach(function (f) { FC[f.c] = (FC[f.c] || 0) + 1; }); });
      $('f-feature').insertAdjacentHTML('beforeend', Object.keys(FEAT).filter(function (c) { return FC[c]; })
        .sort(function (a, b) { return FEAT[a][0].localeCompare(FEAT[b][0]); })
        .map(function (c) { return '<option value="' + c + '">' + esc(FEAT[c][0]) + ' (' + fmt(FC[c]) + ')</option>'; }).join(''));
      if (!Object.keys(FC).length) $('f-feature').hidden = true;
      $('niche-strip').innerHTML = N.slice(0, 16).map(function (x) {
        return '<button type="button" data-n="' + esc(x[0]) + '">' + esc(x[0]) + '<span>' + x[1] + '</span></button>';
      }).join('');
      readURL(); syncControls(); render(); routeHash();
    })
    .catch(function () {
      $('count').textContent = 'The website list could not be loaded. Please reload the page.';
    });
})();
