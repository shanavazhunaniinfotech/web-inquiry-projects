/* Shared cart for both designs. Each page styles the drawer itself.
   Shopify: replace store() with /cart/add.js + /cart.js and keep the same markup. */
(function () {
  var I = (document.currentScript.dataset.img || 'img/');
  var P = {
    desk:   { n: 'Meridian', t: 'Executive desk, smoked walnut', p: 4200, i: 's_desk', up: ['mat', 'lamp', 'exe'] },
    exe:    { n: 'Regent', t: 'Executive chair, channelled leather', p: 1490, i: 's_exe', up: ['mat', 'desk', 'lamp'] },
    conf:   { n: 'Assembly', t: 'Conference table, seats ten', p: 5850, i: 's_conf', up: ['meet', 'cred', 'exe'] },
    cred:   { n: 'Ledger', t: 'Tambour credenza', p: 2350, i: 's_cred', up: ['lamp', 'desk', 'ped'] },
    recep:  { n: 'Foyer', t: 'Reeded reception desk', p: 6400, i: 's_recep', up: ['lounge', 'lamp', 'sofa'] },
    lounge: { n: 'Cove', t: 'Swivel lounge chair', p: 1280, i: 's_lounge', up: ['lamp', 'sofa', 'meet'] },
    task:   { n: 'Arc', t: 'Task chair', p: 690, i: 's_task', up: ['ped', 'lamp', 'lift'] },
    meet:   { n: 'Poise', t: 'Meeting chair', p: 420, i: 's_meet', up: ['conf', 'cred', 'lamp'] },
    sofa:   { n: 'Harbour', t: 'Three-seat sofa', p: 3100, i: 's_sofa', up: ['lounge', 'lamp', 'cred'] },
    ped:    { n: 'Stow', t: 'Mobile drawer pedestal', p: 340, i: 's_ped', up: ['lamp', 'mat', 'task'] },
    lamp:   { n: 'Vesper', t: 'Desk lamp', p: 290, i: 's_lamp', up: ['mat', 'ped', 'task'] },
    mat:    { n: 'Folio', t: 'Leather desk mat', p: 160, i: 's_mat', up: ['lamp', 'ped', 'exe'] },
    lift:   { n: 'Lift', t: 'Sit-stand desk, 1600 mm', p: 1150, i: 'c_lift', up: ['task', 'ped', 'lamp'] },
    bench:  { n: 'Bench', t: 'Four-person workstation', p: 3600, i: 'c_bench', up: ['task', 'ped', 'booth'] },
    seat:   { n: 'Bench seat', t: 'Workstation place, per person', p: 900, i: 'c_bench', up: ['task', 'ped', 'booth'] },
    booth:  { n: 'Hush', t: 'Acoustic phone booth', p: 5400, i: 'c_booth', up: ['lounge', 'shelf', 'lamp'] },
    shelf:  { n: 'Grid', t: 'Open shelving, five tiers', p: 880, i: 'c_shelf', up: ['ped', 'lamp', 'lounge'] },
    round:  { n: 'Huddle', t: 'Meeting table, seats six', p: 1950, i: 'c_conf', up: ['meet', 'shelf', 'booth'] }
  };
  var cfg = { key: 'hm-cart', free: 5000, title: 'Your bag', upTitle: 'Completes the room', imgs: {}, install: 180 };
  var lines = [], install = false, drawer, last;
  var $ = function (n) { return '$' + n.toLocaleString('en-US'); };
  var src = function (f) { return I + f + '.webp'; };
  var img = function (id, v) { return v || cfg.imgs[id] || P[id].i; };
  function save() { try { localStorage.setItem(cfg.key, JSON.stringify({ l: lines, s: install })); } catch (e) {} }
  function load() { try { var d = JSON.parse(localStorage.getItem(cfg.key)); if (d) { lines = d.l.filter(function (l) { return P[l.id]; }); install = d.s; } } catch (e) {} }
  function add(id, q, v, vn) {
    var f = lines.find(function (l) { return l.id === id && (l.v || '') === (v || ''); });
    if (f) f.q += q || 1; else lines.unshift({ id: id, q: q || 1, v: v || '', vn: vn || '' });
  }
  function totals() { var c = 0, s = 0; lines.forEach(function (l) { c += l.q; s += l.q * P[l.id].p; }); return { c: c, s: s }; }
  function draw() {
    var t = totals(), left = Math.max(0, cfg.free - t.s), have = {}, ups = [];
    lines.forEach(function (l) { have[l.id] = 1; });
    lines.concat(lines.length ? [] : [{ id: 'desk' }]).forEach(function (l) { P[l.id].up.forEach(function (u) { if (!have[u] && ups.indexOf(u) < 0) ups.push(u); }); });
    drawer.querySelector('.ct-list').innerHTML = lines.length ? lines.map(function (l, i) {
      var p = P[l.id];
      return '<li class="ct-line"><img src="' + src(img(l.id, l.v)) + '" alt="" width="96" height="112"><div><h3>' + p.n + '</h3><p>' + p.t + (l.vn ? ' · ' + l.vn : '') + '</p>' +
        '<div class="ct-qty"><button data-q="-1" data-i="' + i + '" aria-label="One fewer ' + p.n + '">−</button><span aria-live="polite">' + l.q + '</span><button data-q="1" data-i="' + i + '" aria-label="One more ' + p.n + '">+</button></div></div>' +
        '<div class="ct-end"><strong>' + $(p.p * l.q) + '</strong><button class="ct-rm" data-rm="' + i + '" aria-label="Remove ' + p.n + '">Remove</button></div></li>';
    }).join('') : '<li class="ct-empty"><p>Nothing in here yet.</p><p>Start with one good piece and build the room around it.</p></li>';
    drawer.querySelector('.ct-ups').innerHTML = ups.slice(0, 3).map(function (u) {
      var p = P[u];
      return '<li><img src="' + src(img(u)) + '" alt="" width="120" height="130"><div><h4>' + p.n + '</h4><p>' + p.t + '</p><span>' + $(p.p) + '</span></div><button data-up="' + u + '" aria-label="Add ' + p.n + ', ' + $(p.p) + '">Add</button></li>';
    }).join('');
    drawer.querySelector('.ct-msg').innerHTML = !t.c ? 'Orders over ' + $(cfg.free) + ' are delivered and installed free' : left ? '<b>' + $(left) + '</b> more for free delivery and installation' : 'Delivery and installation are <b>free</b> on this order';
    drawer.querySelector('.ct-bar i').style.transform = 'scaleX(' + Math.min(1, t.s / cfg.free) + ')';
    var free = t.s >= cfg.free, fee = install && !free ? cfg.install : 0;
    var ins = drawer.querySelector('.ct-ins'); ins.hidden = !t.c || free; ins.querySelector('input').checked = install;
    drawer.querySelector('.ct-tot').textContent = $(t.s + fee);
    drawer.querySelector('.ct-go').disabled = !t.c;
    drawer.querySelector('.ct-c').textContent = t.c;
    document.querySelectorAll('[data-count]').forEach(function (e) { e.textContent = t.c; e.classList.toggle('on', t.c > 0); });
    save();
  }
  function open() { last = document.activeElement; drawer.inert = false; document.documentElement.classList.add('cart-open'); setTimeout(function () { drawer.querySelector('.ct-x').focus({ preventScroll: true }); }, 60); }
  function close() { if (drawer.inert) return; drawer.inert = true; document.documentElement.classList.remove('cart-open'); if (last) last.focus({ preventScroll: true }); }
  function toast(m) { var t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 3200); }
  function init(o) {
    Object.assign(cfg, o || {}); load();
    var s = document.createElement('div'); s.className = 'ct-scrim'; s.addEventListener('click', close);
    drawer = document.createElement('aside'); drawer.className = 'ct'; drawer.inert = true; drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true'); drawer.setAttribute('aria-label', cfg.title);
    drawer.innerHTML = '<header><h2>' + cfg.title + ' <sup class="ct-c">0</sup></h2><button class="ct-x" aria-label="Close">Close</button></header><div class="ct-ship"><p class="ct-msg"></p><div class="ct-bar"><i></i></div></div>' +
      '<div class="ct-scroll"><ul class="ct-list"></ul><section class="ct-more"><h3>' + cfg.upTitle + '</h3><ul class="ct-ups"></ul></section></div>' +
      '<footer><label class="ct-ins"><input type="checkbox"><span>Add white-glove installation</span><b>$' + cfg.install + '</b></label><div class="ct-sum"><span>Total</span><strong class="ct-tot"></strong></div><button class="ct-go">Checkout</button><button class="ct-quote">Request a quote instead</button></footer>';
    document.body.append(s, drawer);
    drawer.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('ct-x')) return close();
      if (b.dataset.q) { var l = lines[b.dataset.i], sel = '[data-q="' + b.dataset.q + '"][data-i="' + b.dataset.i + '"]'; l.q += +b.dataset.q; if (l.q < 1) lines.splice(b.dataset.i, 1); draw(); (drawer.querySelector(sel) || drawer.querySelector('.ct-x')).focus(); return; }
      if (b.dataset.rm) { lines.splice(b.dataset.rm, 1); draw(); drawer.querySelector('.ct-x').focus(); return; }
      if (b.dataset.up) { add(b.dataset.up, 1); draw(); drawer.querySelector('.ct-scroll').scrollTo({ top: 0, behavior: 'smooth' }); drawer.querySelector('.ct-x').focus(); return; }
      if (b.classList.contains('ct-go')) return toast('Checkout connects once this is a live Shopify store');
      if (b.classList.contains('ct-quote')) { close(); var q = document.querySelector('#business'); if (q) q.scrollIntoView({ behavior: 'smooth' }); }
    });
    drawer.querySelector('.ct-ins input').addEventListener('change', function (e) { install = e.target.checked; draw(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && !drawer.inert) { var f = [].filter.call(drawer.querySelectorAll('button:not(:disabled),input'), function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add],[data-set],[data-cart]'); if (!b) return; e.preventDefault();
      if (b.dataset.add) add(b.dataset.add, 1, b.dataset.v, b.dataset.vn);
      if (b.dataset.set) b.dataset.set.split(',').reverse().forEach(function (x) { x = x.split(':'); add(x[0], +x[1] || 1); });
      draw();
      if (b.dataset.cart === undefined) { b.classList.add('added'); setTimeout(function () { b.classList.remove('added'); }, 1500); }
      setTimeout(open, b.dataset.cart === undefined ? 380 : 0);
    });
    draw();
  }
  window.HM = { init: init, P: P, money: $, toast: toast, sum: function (s) { return s.split(',').reduce(function (a, x) { x = x.split(':'); return a + P[x[0]].p * (+x[1] || 1); }, 0); } };
})();
