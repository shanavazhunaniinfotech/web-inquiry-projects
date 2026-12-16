/* LOVE SUITE product page concept */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const A = '../assets/';
  const money = (n) => '$' + n.toFixed(2);
  const PRICE = 85, SUITE_SAVE = 17, FREE_SHIP = 150, GIFT = 8;

  const MEAS = { XS: ['22"', '27"', '34 1/2"'], S: ['23"', '28"', '35 1/2"'], M: ['24"', '29"', '36 1/2"'], L: ['25"', '30"', '37 1/2"'], XL: ['26"', '31"', '38 1/2"'], '2XL': ['27 1/2"', '32"', '39 1/2"'] };
  const P = {
    his: {
      label: 'HIS', title: 'His Heavyweight Crewneck', colour: 'Maroon', sizes: ['S', 'M', 'L', 'XL', '2XL'],
      sub: 'Rich Maroon with warm cream lettering. LOVE SUITE on the front, six biblical expressions of love across the sleeve and back.',
      desc: '<p><b>Love beyond words. Love lived with purpose.</b></p><p>True love is demonstrated through commitment, sacrifice, forgiveness, and the decision to remain steadfast through life’s changing seasons.</p><p>The front introduces LOVE SUITE, while the sleeve and back highlight six biblical expressions of love: unwavering, resilient, selfless, forgiving, intimate, and missional love.</p><p>Presented in a rich Maroon colourway with warm cream-inspired lettering.</p>',
      hl: [20, 26.4, 34.2, 41.6, 49],
    },
    hers: {
      label: 'HERS', title: 'Hers Heavyweight Crewneck', colour: 'Dusty Pink', sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
      sub: 'Soft Dusty Pink with deep burgundy lettering. LOVE SUITE on the front, six biblical expressions of love across the sleeve and back.',
      desc: '<p><b>Love beyond words. Love lived with purpose.</b></p><p>Love is expressed in the moments that matter: in the grace we offer, the commitments we keep, and the relationships we continue to nurture.</p><p>A clean LOVE SUITE front design is complemented by distinctive sleeve typography and a statement back arrangement featuring six biblical expressions of love.</p><p>The Dusty Pink colourway is paired with deep burgundy-inspired lettering, creating a thoughtful balance of softness, contrast, and purpose.</p>',
      hl: [16.2, 22.9, 30.3, 37.6, 45],
    },
  };
  const VIEWS = [['front', 'Front'], ['back', 'Back'], ['sleeve', 'Sleeve'], ['photo', 'Worn']];
  const img = (p, v) => v === 'photo' ? A + 'story-couple.jpg' : `${A}${p}-${v}.png`;
  const other = (p) => (p === 'his' ? 'hers' : 'his');

  let cur = 'his', view = 0, size = null;

  /* ---------- Mode ---------- */
  const setMode = (m) => {
    document.body.dataset.mode = m;
    $$('.cbar .mode button').forEach((b) => b.classList.toggle('on', b.dataset.mode === m));
    $('#mBtn').textContent = m === 'live' ? 'Add to bag' : 'Notify me';
    $('#mSub').textContent = m === 'live' ? money(PRICE) : 'Launching Jan 25';
  };
  $$('.cbar .mode button').forEach((b) => b.addEventListener('click', () => { setMode(b.dataset.mode); toast(b.dataset.mode === 'live' ? 'Launch day: buying is switched on' : 'Before launch: notify form shown'); }));
  const cutoff = new Date(2027, 1, 7, 23, 59);
  const tick = () => {
    const ms = cutoff - new Date(); const d = Math.max(0, Math.floor(ms / 864e5)); const h = Math.max(0, Math.floor(ms / 36e5) % 24);
    $('#annCount').textContent = `${d} days ${h} hrs left`;
  };
  tick(); setInterval(tick, 60000);

  /* ---------- Gallery ---------- */
  const stageImg = $('#stageImg');
  const showView = (i) => {
    view = (i + VIEWS.length) % VIEWS.length;
    stageImg.classList.add('out');
    setTimeout(() => {
      stageImg.src = img(cur, VIEWS[view][0]);
      stageImg.classList.toggle('photo', VIEWS[view][0] === 'photo');
      stageImg.alt = `${P[cur].title}, ${VIEWS[view][1]}`;
      stageImg.onload = () => stageImg.classList.remove('out');
    }, 220);
    $('#badge').textContent = VIEWS[view][1];
    $$('#thumbs button').forEach((b, k) => b.classList.toggle('on', k === view));
  };
  const buildThumbs = () => {
    $('#thumbs').innerHTML = VIEWS.map(([v, l], k) => `<button class="${v === 'photo' ? 'photo' : ''} ${k === view ? 'on' : ''}" aria-label="${l}"><img src="${img(cur, v)}" alt=""></button><small>${l}</small>`).join('');
    $$('#thumbs button').forEach((b, k) => b.addEventListener('click', () => showView(k)));
  };
  $$('.stage .arrows button').forEach((b) => b.addEventListener('click', () => showView(view + +b.dataset.dir)));
  let sx = 0;
  $('#stage').addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  $('#stage').addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) showView(view + (dx < 0 ? 1 : -1)); });

  /* ---------- Product switch ---------- */
  const sizeOpts = (p) => P[p].sizes.map((s) => `<option>${s}</option>`).join('');
  const setProduct = (p) => {
    cur = p; const d = P[p];
    $$('#hh button, .swatches .sw').forEach((b) => b.classList.toggle('on', b.dataset.p === p));
    $('#title').textContent = d.title; $('#crumb').textContent = d.label === 'HIS' ? 'His' : 'Hers';
    $('#colourName').textContent = d.colour; $('#sub').textContent = d.sub; $('#desc').innerHTML = d.desc;
    document.title = `LOVE SUITE ${d.title} · Concept · LogosOverKosmos™`;
    if (size && !d.sizes.includes(size)) size = null;
    $('#sizes').innerHTML = d.sizes.map((s) => `<button class="${s === size ? 'on' : ''}">${s}</button>`).join('');
    $$('#sizes button').forEach((b) => b.addEventListener('click', () => setSize(b.textContent)));
    setSize(size);
    $('#szTable').innerHTML = '<tr><th>Size</th><th>Chest</th><th>Length</th><th>Sleeve</th></tr>' + d.sizes.map((s) => `<tr><td>${s}</td><td>${MEAS[s].join('</td><td>')}</td></tr>`).join('');
    const o = other(p);
    $('#suite').dataset.for = p; $('#suiteImg').src = img(o, 'front');
    $('#suiteTitle').textContent = `Add the matching ${P[o].label} in ${P[o].colour}`;
    $('#suiteSize').innerHTML = sizeOpts(o); $('#suiteSize').value = P[o].sizes.includes('M') ? 'M' : P[o].sizes[0];
    $('#mTitle').textContent = `${d.label} · ${d.colour}`;
    buildThumbs(); showView(view); sixRender(sixI, false);
  };
  const setSize = (s) => {
    size = s;
    $$('#sizes button').forEach((b) => b.classList.toggle('on', b.textContent === s));
    $('#sizeName').textContent = s || 'Select';
    $('#fitChest').textContent = s ? MEAS[s][0] : 'from ' + MEAS[P[cur].sizes[0]][0];
  };
  $$('#hh button, .swatches .sw').forEach((b) => b.addEventListener('click', () => setProduct(b.dataset.p)));
  $('#sgTable').innerHTML = '<tr><th>Size</th><th>Chest</th><th>Length</th><th>Sleeve</th></tr>' + Object.keys(MEAS).map((s) => `<tr><td>${s}${s === 'XS' ? ' <small class="muted">HERS</small>' : ''}</td><td>${MEAS[s].join('</td><td>')}</td></tr>`).join('');

  /* ---------- Notify ---------- */
  $('#notifyForm').addEventListener('submit', (e) => { e.preventDefault(); $('#notify').classList.add('sent'); toast('Concept only: no email was sent'); });

  /* ---------- Six expressions ---------- */
  const SIX = [
    { w: 'HESED', m: 'Unwavering love', lang: 'Hebrew', t: 'Steadfast, covenant love that stays faithful, even when it costs something.', ref: 'Lamentations 3:22–23' },
    { w: 'DABAQ', m: 'Resilient love', lang: 'Hebrew', t: 'To cling, to hold fast. Love that holds on through life’s changing seasons.', ref: 'Genesis 2:24' },
    { w: 'AGAPE', m: 'Selfless love', lang: 'Greek', t: 'Love that gives without asking what it gets back.', ref: '1 Corinthians 13:4–7' },
    { w: 'LUO', m: 'Forgiving love', lang: 'Greek', t: 'To loose, to release. Love that lets go of what is owed.', ref: '' },
    { w: 'YADA', m: 'Intimate love', lang: 'Hebrew', t: 'To know deeply. Love that sees the whole person, and stays.', ref: 'Psalm 139:1' },
    { w: 'EUANGELION', m: 'Missional love', lang: 'Greek', t: 'Good news. Love that is carried outward and shared with the world.', ref: 'Mark 1:1' },
  ];
  let sixI = 0, sixT;
  $('#sixList').innerHTML = SIX.map((s, i) => `<button data-i="${i}"><i>0${i + 1}</i><b>${s.w}</b><span>${s.m}</span></button>`).join('');
  const sixRender = (i, anim = true) => {
    sixI = i; const s = SIX[i], onSleeve = i === 5;
    $$('#sixList button').forEach((b, k) => b.classList.toggle('on', k === i));
    const want = img(cur, onSleeve ? 'sleeve' : 'back');
    const im = $('#sixImg');
    if (!im.src.endsWith(want.replace('../', ''))) im.src = want;
    const hl = $('#hl');
    hl.style.opacity = onSleeve ? 0 : 1;
    if (!onSleeve) hl.style.top = (P[cur].hl[i] - 3.5) + '%';
    $('#sixDetail').innerHTML = `<span class="lang">${s.lang} · printed on the ${onSleeve ? 'sleeve' : 'back'}</span><h3>${s.w[0] + s.w.slice(1).toLowerCase()}, ${s.m.toLowerCase()}</h3><p>${s.t}</p>${s.ref ? `<div class="where">See ${s.ref}</div>` : ''}`;
    if (anim) { const bar = $('#sixBar'); bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); }
  };
  const sixAuto = () => { clearInterval(sixT); sixT = setInterval(() => sixRender((sixI + 1) % SIX.length), 6000); };
  $$('#sixList button').forEach((b) => b.addEventListener('click', () => { sixRender(+b.dataset.i); sixAuto(); }));
  sixRender(0); sixAuto();

  /* ---------- Drawers ---------- */
  const scrim = $('#scrim');
  const open = (id) => { $$('.drawer').forEach((d) => d.classList.remove('show')); $('#' + id).classList.add('show'); scrim.classList.add('show'); document.body.style.overflow = 'hidden'; if (id === 'cart') renderCart(); };
  const close = () => { $$('.drawer').forEach((d) => d.classList.remove('show')); scrim.classList.remove('show'); document.body.style.overflow = ''; };
  document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'); if (o) open(o.dataset.open); if (e.target.closest('[data-close]')) close(); });
  scrim.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  /* ---------- Cart ---------- */
  let cart = []; let giftBox = false; let note = '';
  const add = (p, s, q = 1) => {
    const f = cart.find((l) => l.p === p && l.s === s);
    f ? (f.q += q) : cart.push({ p, s, q });
    const btn = $('#cartBtn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    updCount();
  };
  const updCount = () => {
    const n = cart.reduce((a, l) => a + l.q, 0);
    $('#cartCnt').textContent = n; $('#cartCnt').classList.toggle('show', n > 0); $('#cartN').textContent = n;
  };
  const needSize = () => { const s = $('#sizes'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); toast('Choose a size first'); s.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  const addCurrent = () => { if (!size) return needSize(); add(cur, size); open('cart'); };
  $('#addBtn').addEventListener('click', addCurrent);
  $('#addBoth').addEventListener('click', () => { if (!size) return needSize(); add(cur, size); add(other(cur), $('#suiteSize').value); open('cart'); toast('Suite added to your bag'); });
  $('#shopPair').addEventListener('click', () => { setMode('live'); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => $('#suite').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.03)' }, { transform: 'scale(1)' }], { duration: 600 }), 600); });
  $('#mBtn').addEventListener('click', () => { if (document.body.dataset.mode === 'live') addCurrent(); else { $('#notify').scrollIntoView({ behavior: 'smooth', block: 'center' }); } });
  $('#checkout').addEventListener('click', () => toast(cart.length ? 'Concept only: on your store this opens Shopify checkout' : 'Your bag is empty'));

  const totals = () => {
    const sub = cart.reduce((a, l) => a + l.q * PRICE, 0);
    const qty = (p) => cart.filter((l) => l.p === p).reduce((a, l) => a + l.q, 0);
    const pairs = Math.min(qty('his'), qty('hers'));
    const save = pairs * SUITE_SAVE;
    return { sub, pairs, save, total: sub - save + (giftBox && cart.length ? GIFT : 0), his: qty('his'), hers: qty('hers') };
  };
  const renderCart = () => {
    const t = totals(); const body = $('#cartBody');
    if (!cart.length) {
      const live = document.body.dataset.mode === 'live';
      body.innerHTML = `<div class="empty"><b>Your bag is empty</b>${live ? 'Choose a size and add LOVE SUITE to your bag.' : 'LOVE SUITE launches January 25. Switch to "Launch day" at the top to try the bag.'}</div>`;
      $('#subtotal').textContent = money(0); return;
    }
    const left = FREE_SHIP - (t.sub - t.save);
    let h = `<div class="ship">${left > 0 ? `You're <b>${money(left)}</b> away from free shipping <span class="idea">Idea</span>` : '<b>Free shipping unlocked.</b> Nice.'}<div class="bar"><i style="width:${Math.min(100, (t.sub - t.save) / FREE_SHIP * 100)}%"></i></div></div>`;
    h += cart.map((l, i) => `<div class="line-item"><div class="im"><img src="${img(l.p, 'front')}" alt=""></div><div><h4>LOVE SUITE ${P[l.p].title}</h4><div class="v">${P[l.p].colour} / ${l.s}</div><div class="qty"><button data-q="-1" data-i="${i}" aria-label="Less">−</button><span>${l.q}</span><button data-q="1" data-i="${i}" aria-label="More">+</button></div></div><div class="rt"><span>${money(l.q * PRICE)}</span><button class="rm" data-rm="${i}">Remove</button></div></div>`).join('');
    if (t.pairs) h += `<div class="suite-done"><i>&hearts;</i><div><b>Suite complete.</b> HIS and HERS together, saving ${money(t.save)}.</div></div>`;
    const missing = t.his > t.hers ? 'hers' : t.hers > t.his ? 'his' : null;
    if (missing) {
      const d = P[missing];
      h += `<div class="up-title">Complete the suite</div><div class="upsell"><div class="im"><img src="${img(missing, 'front')}" alt=""></div><div><b>${d.label} · ${d.colour}</b><small>${money(PRICE)} · save ${money(SUITE_SAVE)} as a pair</small><br><select id="upSize" aria-label="Size">${sizeOpts(missing)}</select></div><button class="addb" data-up="${missing}">Add</button></div>`;
    }
    h += `<div class="up-title">Make it a gift</div>
      <label class="addon"><input type="checkbox" id="giftBox" ${giftBox ? 'checked' : ''}><span class="ic">🎁</span><div><b>Gift box and handwritten card <span class="idea">Idea</span></b><small>Wrapped and ready for February 14</small></div><em>+${money(GIFT)}</em></label>
      <div class="gift"><label style="font-size:13px;font-weight:600">Gift note (optional)</label><textarea id="note" rows="2" maxlength="160" placeholder="A verse or a few words for them">${note}</textarea></div>
      <div class="vline"><span class="pulse"></span><span>Order by <b>Feb 7</b> for Valentine's delivery</span></div>`;
    body.innerHTML = h;
    $('#subtotal').textContent = money(t.total);
    const up = $('#upSize'); if (up) up.value = P[missing].sizes.includes('M') ? 'M' : P[missing].sizes[0];
  };
  $('#cartBody').addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (q) { const l = cart[+q.dataset.i]; l.q += +q.dataset.q; if (l.q < 1) cart.splice(+q.dataset.i, 1); }
    if (rm) cart.splice(+rm.dataset.rm, 1);
    if (up) { add(up.dataset.up, $('#upSize').value); toast('Suite complete'); }
    if (q || rm || up) { updCount(); renderCart(); }
  });
  $('#cartBody').addEventListener('change', (e) => { if (e.target.id === 'giftBox') { giftBox = e.target.checked; renderCart(); } });
  $('#cartBody').addEventListener('input', (e) => { if (e.target.id === 'note') note = e.target.value; });

  /* ---------- Mobile bar ---------- */
  const mbar = $('#mbar');
  new IntersectionObserver(([e]) => mbar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('.info .sizes'));

  /* Init */
  setProduct('his'); setMode(location.hash === '#launch' ? 'live' : 'soon');
  if (location.hash === '#notes') open('notes');
})();
