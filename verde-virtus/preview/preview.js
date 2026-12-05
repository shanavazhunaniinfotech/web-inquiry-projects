/* Verde Virtus live preview: renders the pages saved in the demo dashboard,
   with a quote list drawer that sends trade inquiries back into the dashboard. */
(function () {
  'use strict';
  var S = VV.load(), esc = VV.esc;
  var QKEY = 'vv-quote-v1';
  var Q = []; try { Q = JSON.parse(localStorage.getItem(QKEY)) || []; } catch (e) {}
  var step = 'list';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var params = new URLSearchParams(location.search);

  function page() {
    var id = params.get('p');
    var p = S.pages.filter(function (x) { return id ? x.id === id : x.front; })[0];
    return p || S.pages[0];
  }
  function render() {
    var p = page();
    document.title = (p.front ? S.settings.title + ' · ' + S.settings.tagline : p.title + ' · ' + S.settings.title);
    $('#page').innerHTML = p.status === 'trash' ? '<section class="vvs-sec vvs-pad-m"><div class="vvs-wrap"><h1 class="vvs-h vvs-h--l">Page not found</h1><a class="vvs-btn vvs-btn--dark" href="./">Back home</a></div></section>' : VV.renderPage(S, p, false);
    $('#tagline').textContent = S.settings.tagline;
    count();
  }
  function saveQ() { localStorage.setItem(QKEY, JSON.stringify(Q)); count(); }
  function count() { var n = Q.reduce(function (s, i) { return s + i.qty; }, 0); $('#q-count').textContent = n; }
  function toast(t) { var el = $('.pv-toast'); if (!el) { el = document.createElement('div'); el.className = 'pv-toast'; document.body.appendChild(el); } el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 2200); }

  function add(pid) {
    var it = Q.filter(function (i) { return i.pid === pid; })[0];
    if (it) it.qty++; else Q.push({ pid: pid, qty: 1 });
    saveQ(); var b = $('#open-quote'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }
  function upsells() {
    var inList = Q.map(function (i) { return i.pid; });
    var ids = [];
    Q.forEach(function (i) { var p = VV.product(S, i.pid); if (p && p.upsells) ids = ids.concat(p.upsells); });
    var pool = S.products.filter(function (p) { return p.status === 'publish' && inList.indexOf(p.id) < 0; });
    var picked = pool.filter(function (p) { return ids.indexOf(p.id) > -1; });
    var cats = Q.map(function (i) { var p = VV.product(S, i.pid); return p && p.cat; });
    pool.filter(function (p) { return p.type === 'simple' && cats.indexOf(p.cat) < 0 && picked.indexOf(p) < 0; }).sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); }).forEach(function (p) { if (picked.length < 2) picked.push(p); });
    var ext = pool.filter(function (p) { return p.type === 'external' && picked.indexOf(p) < 0; });
    if (ext.length) picked.push(ext[Q.length % ext.length]);
    return picked.slice(0, 3);
  }
  function open(s) { step = s || (Q.length ? 'list' : 'form'); drawer(); $('#drawer').classList.add('open'); $('#overlay').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function close() { $('#drawer').classList.remove('open'); $('#overlay').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  function drawer() {
    var d = $('#drawer'), n = Q.reduce(function (s, i) { return s + i.qty; }, 0);
    var head = '<div class="dr-head"><div><h3>' + (step === 'thanks' ? 'Request sent' : step === 'form' ? 'Request trade pricing' : 'Your quote list') + '</h3><small>' + (step === 'list' ? n + ' item' + (n === 1 ? '' : 's') + ' · prices sent within 1 working day' : step === 'form' ? 'Tell us about your business' : '') + '</small></div><button class="dr-close" data-close aria-label="Close">×</button></div>';
    var body = '', foot = '';
    if (step === 'list') {
      body = '<div class="dr-steps"><span class="on"></span><span></span><span></span></div>' + (Q.length ? Q.map(function (i) {
        var p = VV.product(S, i.pid); if (!p) return '';
        return '<div class="dr-item"><img src="' + esc(p.img) + '" alt=""><div><h4>' + esc(p.name) + '</h4><p>MOQ ' + esc(p.moq || '—') + ' · ' + esc(p.packs || '') + '</p><div class="dr-qty"><button data-dec="' + p.id + '" aria-label="Less">−</button><span>' + i.qty + '</span><button data-inc="' + p.id + '" aria-label="More">+</button></div></div><button class="dr-rm" data-rm="' + p.id + '">Remove</button></div>';
      }).join('') : '<div class="dr-empty"><b>Your quote list is empty</b>Add products you’re interested in, or send us a general request.</div>');
      var ups = upsells();
      if (ups.length) body += '<div class="dr-up"><h5>' + (Q.length ? 'Often ordered together' : 'Popular with cafés') + '</h5><div class="dr-up-row">' + ups.map(function (p) {
        var ext = p.type === 'external';
        return '<div class="dr-up-card' + (ext ? ' is-ext' : '') + '"><img src="' + esc(p.img) + '" alt=""><b>' + esc(p.name) + '</b>' + (ext ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">View at partner ↗</a>' : '<button data-add="' + p.id + '">+ Add to list</button>') + '</div>';
      }).join('') + '</div></div>';
      foot = '<div class="dr-foot"><p class="dr-note"><span>🌿</span><span>No payment now. We reply with trade prices, delivery times and samples.</span></p><button class="dr-cta" data-next>' + (Q.length ? 'Continue to request' : 'Send a general request') + '</button></div>';
    } else if (step === 'form') {
      body = '<div class="dr-steps"><span class="on"></span><span class="on"></span><span></span></div>' + (Q.length ? '<button class="dr-back" data-back>← Back to quote list</button><div class="dr-summary"><b>' + Q.length + ' product' + (Q.length > 1 ? 's' : '') + ' in your request</b>' + Q.map(function (i) { var p = VV.product(S, i.pid); return p ? esc(p.name) + ' × ' + i.qty : ''; }).filter(Boolean).join('<br>') + '</div>' : '') +
        '<form class="dr-form" id="q-form"><label class="full">Business name<input name="business" required placeholder="e.g. Kavana Stradun"></label><label>Business type<select name="type"><option>Café</option><option>Restaurant</option><option>Hotel</option><option>Bar</option><option>Shop / Brand</option><option>Office</option><option>Other</option></select></label><label>City<input name="city" required placeholder="Dubrovnik"></label><label>Your name<input name="name" required></label><label>Phone<input name="phone" type="tel" placeholder="+385"></label><label class="full">Email<input name="email" type="email" required></label><label class="full">Expected volume<input name="volume" placeholder="e.g. 4 kg matcha a month"></label><label class="full">Message<textarea name="message" placeholder="Anything we should know?"></textarea></label></form>';
      foot = '<div class="dr-foot"><button class="dr-cta" data-submit>Send request</button></div>';
    } else {
      body = '<div class="dr-steps"><span class="on"></span><span class="on"></span><span class="on"></span></div><div class="dr-thanks"><div class="tick">✓</div><h3>Thank you!</h3><p>' + esc((S.forms && S.forms.confirm) || 'Our team will send you trade pricing within one working day.') + '</p><p style="font-size:13px">Demo: this request is now waiting in <a href="../dashboard/#/inquiries" target="_blank">Trade Inquiries</a> in the dashboard.</p></div>';
      foot = '<div class="dr-foot"><button class="dr-cta" data-close>Back to products</button></div>';
    }
    d.innerHTML = head + '<div class="dr-body">' + body + '</div>' + foot;
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var q = t.closest('[data-quote]'); if (q) { add(+q.getAttribute('data-quote')); open('list'); return; }
    var a = t.closest('a[href="#quote"]'); if (a) { e.preventDefault(); open(Q.length ? 'list' : 'form'); return; }
    if (t.closest('#open-quote')) { open(); return; }
    if (t.closest('[data-close]') || t.id === 'overlay') { close(); if (step === 'thanks') step = 'list'; return; }
    if (t.closest('#burger')) { $('#nav').classList.toggle('open'); return; }
    if (t.closest('#nav a')) $('#nav').classList.remove('open');
    var inc = t.closest('[data-inc]'), dec = t.closest('[data-dec]'), rm = t.closest('[data-rm]'), ad = t.closest('[data-add]');
    if (inc || dec || rm || ad) {
      var id = +(inc || dec || rm || ad).getAttribute(inc ? 'data-inc' : dec ? 'data-dec' : rm ? 'data-rm' : 'data-add');
      if (ad) add(id);
      Q.forEach(function (i) { if (i.pid === id) { if (inc) i.qty++; if (dec) i.qty--; } });
      Q = Q.filter(function (i) { return !(rm && i.pid === id) && i.qty > 0; });
      saveQ(); drawer(); if (ad) toast('Added to your quote list'); return;
    }
    if (t.closest('[data-next]')) { step = 'form'; drawer(); return; }
    if (t.closest('[data-back]')) { step = 'list'; drawer(); return; }
    if (t.closest('[data-submit]')) {
      var f = $('#q-form'); if (!f.reportValidity()) return;
      var fd = new FormData(f), o = {}; fd.forEach(function (v, k) { o[k] = String(v).trim(); });
      S = VV.load();
      var d = new Date(), iso = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      var inq = { id: S.nextId.inquiry++, date: iso, status: 'new', name: o.name, business: o.business, type: o.type, email: o.email, phone: o.phone || '—', city: o.city, items: Q.slice(), volume: o.volume, message: o.message || '(no message)', notes: [], source: Q.length ? 'Website · Quote list' : 'Website · Request trade pricing' };
      S.inquiries.push(inq);
      S.activity.unshift({ t: 'Inquiry received from <b>' + esc(inq.business) + '</b>', date: iso });
      VV.save(S);
      Q = []; saveQ(); step = 'thanks'; drawer();
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('storage', function (e) { if (e.key === VV.KEY) { S = VV.load(); render(); } });
  if (location.hash === '#quote') setTimeout(function () { open(Q.length ? 'list' : 'form'); }, 300);
  render();
  if (location.hash && location.hash !== '#quote') { var tg = document.querySelector(location.hash); if (tg) setTimeout(function () { tg.scrollIntoView(); }, 50); }
})();
