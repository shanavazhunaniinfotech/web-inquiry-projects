/* Free Lawyer inner pages: pagination, tabs, accordions, forms. Loads after flipity-fixes.js. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var API = function () { return window.FXApi || {}; };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------- paginated list with category tabs and optional search ----------
     <div data-pg="6" data-tabs="All|A|B" data-label="guides">
       <div class="fx-tabs"></div> (optional, built if data-tabs)
       <div class="pg-list"> .pi[data-c="A"] ... </div>
     </div> */
  function paginate(host) {
    var per = +host.getAttribute('data-pg') || 6;
    var list = $('.pg-list', host); if (!list) return;
    var items = $$('.pi', list);
    var cats = (host.getAttribute('data-tabs') || '').split('|').filter(Boolean);
    var label = host.getAttribute('data-label') || 'items';
    var st = { cat: cats[0] || 'All', page: 1, q: '' };
    var tabs = null;
    if (cats.length) {
      tabs = document.createElement('div'); tabs.className = 'fx-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Filter ' + label);
      host.insertBefore(tabs, $('.tsearch', host) ? $('.tsearch', host).nextSibling : list);
    }
    var pg = document.createElement('div'); pg.className = 'fx-pg';
    pg.innerHTML = '<p class="fx-show" aria-live="polite"></p><nav aria-label="' + esc(label) + ' pages"></nav>';
    list.parentNode.insertBefore(pg, list.nextSibling);
    var empty = document.createElement('p'); empty.className = 'pg-empty'; empty.hidden = true;
    empty.innerHTML = 'Nothing matches that yet. <button type="button" class="linkbtn" data-chatq="">Ask in the live chat</button> and a person can help.';
    list.appendChild(empty);
    var search = $('.tsearch input', host);
    function match(it) {
      var c = it.getAttribute('data-c') || '';
      if (st.cat !== cats[0] && cats.length && c.split(',').indexOf(st.cat) < 0) return false;
      if (st.q && it.textContent.toLowerCase().indexOf(st.q) < 0) return false;
      return true;
    }
    function draw(scroll) {
      var f = items.filter(match), pages = Math.max(1, Math.ceil(f.length / per));
      if (st.page > pages) st.page = pages;
      var a = (st.page - 1) * per, b = Math.min(f.length, a + per);
      items.forEach(function (it) { it.hidden = true; it.classList.remove('open'); var x = $('.a', it); if (x) x.style.maxHeight = 0; });
      f.slice(a, b).forEach(function (it) { it.hidden = false; });
      empty.hidden = f.length > 0;
      if (tabs) tabs.innerHTML = cats.map(function (c) { return '<button type="button" role="tab" aria-selected="' + (c === st.cat) + '" class="' + (c === st.cat ? 'on' : '') + '" data-c="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
      $('.fx-show', pg).textContent = 'Showing ' + (f.length ? a + 1 : 0) + '–' + b + ' of ' + f.length;
      var h = '<button type="button" data-p="' + (st.page - 1) + '"' + (st.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">Prev</button>';
      for (var i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === st.page ? ' class="on" aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button>';
      h += '<button type="button" data-p="' + (st.page + 1) + '"' + (st.page === pages ? ' disabled' : '') + ' aria-label="Next page">Next</button>';
      $('nav', pg).innerHTML = h;
      if (scroll) { var y = host.getBoundingClientRect().top + window.scrollY - 100; if (window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' }); }
    }
    if (tabs) tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) { st.cat = b.dataset.c; st.page = 1; draw(); } });
    pg.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b && !b.disabled) { st.page = +b.dataset.p; draw(true); } });
    if (search) {
      search.addEventListener('input', function () { st.q = search.value.trim().toLowerCase(); st.page = 1; draw(); empty.querySelector('[data-chatq]').setAttribute('data-chatq', search.value.trim()); });
      var f = search.closest('form'); if (f) f.addEventListener('submit', function (e) { e.preventDefault(); });
    }
    var hashCat = (location.hash || '').slice(1);
    cats.forEach(function (c) { if (c.toLowerCase().replace(/[^a-z]+/g, '-') === hashCat) st.cat = c; });
    draw();
  }

  /* ---------- accordion (works inside paginated lists too) ---------- */
  function accordions() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.faq-item > button'); if (!b) return;
      var it = b.parentNode, a = $('.a', it), o = it.classList.toggle('open');
      b.setAttribute('aria-expanded', o ? 'true' : 'false');
      a.style.maxHeight = o ? a.scrollHeight + 'px' : 0;
    });
    $$('.faq-item').forEach(function (it) { var b = $('button', it); b.setAttribute('aria-expanded', 'false'); });
  }

  /* ---------- chat helpers ---------- */
  function wireAsk() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-chatq]'); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var t = b.getAttribute('data-chatq');
      if (document.getElementById('fx-ov') && API().closeModal) API().closeModal(true);
      if (API().openChat) API().openChat(t || undefined);
    }, true);
    document.addEventListener('click', function (e) {
      var c = e.target.closest('.askbox .chips button'); if (!c) return;
      var ta = $('textarea', c.closest('.askbox')); ta.value = c.textContent.trim(); ta.focus();
    });
    $$('form.askform').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var ta = $('textarea', f), v = ta.value.trim(), h = $('.ferr', f);
        if (v.length < 5) { h.textContent = 'Tell us a little about your situation first, or pick an example above.'; h.hidden = false; ta.focus(); return; }
        h.hidden = true; if (API().openChat) API().openChat(v); ta.value = '';
      });
    });
  }

  /* ---------- area templates from the shared list ---------- */
  function areaTemplates() {
    $$('[data-tplcat]').forEach(function (box) {
      var T = API().templates || [], cat = box.getAttribute('data-tplcat');
      var list = T.map(function (t, i) { return [t, i]; }).filter(function (x) { return x[0][2] === cat; });
      box.innerHTML = list.map(function (x) {
        var t = x[0];
        return '<button type="button" class="fx-row-t" data-ti="' + x[1] + '"><span class="fx-ti" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg></span><span class="fx-tt"><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></span><span class="fx-tc">' + esc(t[2]) + '</span><span class="fx-tu">About ' + t[4] + ' min</span><span class="fx-go" aria-hidden="true">View</span></button>';
      }).join('');
      box.classList.add('fx-tlist');
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-ti]'); if (b && API().tplModal) API().tplModal(T[+b.dataset.ti]); });
    });
  }

  /* ---------- guide modals ---------- */
  function guides() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-guide]'); if (!b) return;
      var src = document.getElementById(b.getAttribute('data-guide')); if (!src || !API().modal) return;
      e.preventDefault();
      var title = b.getAttribute('data-title') || 'Guide';
      var box = API().modal(title, '<div class="gbody">' + src.innerHTML + '</div><p class="fx-sm">General information for England and Wales unless stated. Example content for this prototype, not legal advice.</p><div class="fx-row"><button type="button" class="fx-btn" data-g="1">Ask about this in the chat</button></div>');
      box.addEventListener('click', function (ev) { if (ev.target.closest('[data-g]')) { API().closeModal(true); API().openChat('I read the guide "' + title + '" and have a question.'); } });
    });
  }

  /* ---------- forms: business enquiry, sign-in page ---------- */
  function setErr(f, msg, input) {
    var er = $('.ferr', f); er.textContent = msg; er.hidden = !msg;
    $$('[aria-invalid]', f).forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
    if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
  }
  function okBox(f, title, text) {
    f.innerHTML = '<div class="fok" role="status"><b>' + esc(title) + '</b><p>' + esc(text) + '</p><button type="button" class="btn btn-pink" data-chatq="">Open the live chat</button></div>';
  }
  function forms() {
    var biz = $('#bizform');
    if (biz) {
      biz.noValidate = true;
      biz.addEventListener('submit', function (e) {
        e.preventDefault();
        var g = function (n) { return biz.elements[n]; };
        if (g('name').value.trim().replace(/[^A-Za-zÀ-ɏ]/g, '').length < 2) return setErr(biz, 'Please enter your name.', g('name'));
        if (g('org').value.trim().length < 2) return setErr(biz, 'Please enter your organisation’s name.', g('org'));
        if (!EMAIL.test(g('email').value.trim())) return setErr(biz, 'Please enter a valid work email address.', g('email'));
        if (!g('type').value) return setErr(biz, 'Please choose what you are interested in.', g('type'));
        if (!g('consent').checked) return setErr(biz, 'Please tick the box so we can contact you about your enquiry.', g('consent'));
        var first = g('name').value.trim().split(/\s+/)[0];
        okBox(biz, 'Thank you, ' + first + '.', 'Your enquiry has been noted and someone from the team will reply by email within two working days. (Prototype: nothing has been sent or stored.)');
      });
    }
    var au = $('#authpage');
    if (au) {
      var mode = /create|signup|up/.test(location.hash) ? 'up' : 'in';
      var tabs = $$('.atabs button'), nameRow = $('.name-row', au), btn = $('button[type=submit]', au), sw = $('.swtxt');
      function set(m) {
        mode = m;
        tabs.forEach(function (t) { var on = t.dataset.m === m; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); });
        nameRow.hidden = m !== 'up'; $('.forgot', au).hidden = m === 'up';
        btn.textContent = m === 'up' ? 'Create free account' : 'Sign in';
        $('input[name=pw]', au).setAttribute('autocomplete', m === 'up' ? 'new-password' : 'current-password');
        sw.innerHTML = m === 'up' ? 'Already have an account? <button type="button" class="linkbtn" data-m="in">Sign in</button>' : 'New to Free Lawyer? <button type="button" class="linkbtn" data-m="up">Create a free account</button>';
        $('#auth-h').textContent = m === 'up' ? 'Create your free account' : 'Sign in to your cases';
        setErr(au, '');
      }
      document.addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (b) { e.preventDefault(); set(b.dataset.m); } });
      $('.pwrap button', au).addEventListener('click', function () { var i = $('input[name=pw]', au), s = i.type === 'password'; i.type = s ? 'text' : 'password'; this.textContent = s ? 'Hide' : 'Show'; this.setAttribute('aria-pressed', s); });
      $('.forgot', au).addEventListener('click', function () {
        API().modal && API().modal('Reset your password', '<p>In the live service we will email you a secure link to reset your password.</p><p class="fx-sm">Prototype: accounts are not switched on yet, so no email is sent.</p><div class="fx-row"><button type="button" class="fx-btn" data-chatq="">Ask in the live chat</button></div>');
      });
      au.noValidate = true;
      au.addEventListener('submit', function (e) {
        e.preventDefault();
        var g = function (n) { return au.elements[n]; };
        if (mode === 'up' && g('name').value.trim().replace(/[^A-Za-zÀ-ɏ]/g, '').length < 2) return setErr(au, 'Please enter your name.', g('name'));
        if (!EMAIL.test(g('email').value.trim())) return setErr(au, 'Please enter a valid email address.', g('email'));
        if (g('pw').value.length < 8) return setErr(au, 'Your password needs at least 8 characters.', g('pw'));
        setErr(au, '');
        okBox(au, 'This is a design prototype', 'Accounts and case tracking are not switched on yet, so nothing was saved. You can still get help now in the live chat.');
        $('.atabs').hidden = true;
      });
      set(mode);
      window.addEventListener('hashchange', function () { if ($('.atabs') && !$('.atabs').hidden) set(/create/.test(location.hash) ? 'up' : 'in'); });
    }
  }

  /* ---------- reveal ---------- */
  function reveal() {
    var els = $$('.rv'); if (!('IntersectionObserver' in window)) { els.forEach(function (x) { x.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .1 });
    els.forEach(function (x, i) { x.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(x); });
  }


  /* ---------- keep the chat button off text and buttons ---------- */
  function launcherGuard() {
    var l = $('.fx-launch'); if (!l) return;
    var tick = false;
    function hits(r) {
      var pts = [[r.left + 4, r.top + 4], [r.right - 4, r.top + 4], [r.left + 4, r.bottom - 4], [r.right - 4, r.bottom - 4], [(r.left + r.right) / 2, (r.top + r.bottom) / 2]];
      var seen = [];
      l.style.visibility = 'hidden';
      pts.forEach(function (p) { (document.elementsFromPoint(p[0], p[1]) || []).forEach(function (e) { if (seen.indexOf(e) < 0) seen.push(e); }); });
      l.style.visibility = '';
      for (var i = 0; i < seen.length; i++) {
        var e = seen[i];
        if (e === document.body || e === document.documentElement || e.closest('.fx-panel,.fx-launch')) continue;
        if (e.matches('button,a.btn,input,textarea,select,.fx-row-t')) { var b = e.getBoundingClientRect(); if (b.right > r.left - 6 && b.left < r.right + 6) return true; }
        var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n, c = 0;
        while ((n = w.nextNode()) && c++ < 60) {
          if (!n.nodeValue.trim()) continue;
          var rg = document.createRange(); rg.selectNodeContents(n);
          var rs = rg.getClientRects();
          for (var k = 0; k < rs.length; k++) { var q = rs[k]; if (q.right > r.left - 6 && q.left < r.right + 6 && q.bottom > r.top - 6 && q.top < r.bottom + 6) return true; }
        }
      }
      return false;
    }
    function run() {
      tick = false; if (l.classList.contains('hide')) return;
      var r = l.getBoundingClientRect(); if (!r.width) return;
      l.classList.toggle('dim', hits(r));
    }
    ['scroll', 'resize'].forEach(function (ev) { window.addEventListener(ev, function () { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true }); });
    document.addEventListener('click', function () { setTimeout(run, 50); });
    setTimeout(run, 700);
  }

  function init() {
    $$('[data-pg]').forEach(paginate);
    accordions(); wireAsk(); launcherGuard(); areaTemplates(); guides(); forms(); reveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
