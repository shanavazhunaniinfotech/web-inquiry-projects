/* ===== AYS Forever — product detail page ===== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const { P, byId, U, money, addToCart, openCart, toast } = window.AYS;

  const BASE = 49.95, WAS = 79.95, BACK = 7.95, GEM = 9.95, LED = 9.95;

  /* ================= gallery ================= */
  const thumbs = $$('.gt'), views = $$('.gv');
  const order = thumbs.map(t => t.dataset.v);
  let gi = 0;
  function show(v) {
    gi = Math.max(0, order.indexOf(v));
    thumbs.forEach(t => t.classList.toggle('is-on', t.dataset.v === v));
    views.forEach(x => x.classList.toggle('is-on', x.dataset.v === v));
    $('#galCount').textContent = `${gi + 1} / ${order.length}`;
    const t = thumbs[gi]; t.parentElement.scrollTo({ top: t.offsetTop - 40, left: t.offsetLeft - 40, behavior: 'smooth' });
  }
  thumbs.forEach(t => t.addEventListener('click', () => show(t.dataset.v)));
  $$('.gal__arrow').forEach(b => b.addEventListener('click', () => show(order[(gi + +b.dataset.step + order.length) % order.length])));
  // hover zoom on photos
  $$('.gv--img').forEach(v => {
    const img = $('img', v);
    v.addEventListener('mousemove', e => { const r = v.getBoundingClientRect(); img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; v.classList.add('zoom'); });
    v.addEventListener('mouseleave', () => v.classList.remove('zoom'));
  });
  // swipe
  let sx = null; const gm = $('.gal__main');
  gm.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  gm.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) show(order[(gi + (dx < 0 ? 1 : -1) + order.length) % order.length]); sx = null; });
  show('img0');
  // jump the gallery to the matching preview while personalizing
  const preview = v => { if (order[gi] !== v) show(v); };

  $('#wishBtn').addEventListener('click', e => { const b = e.currentTarget; b.classList.toggle('on'); toast(b.classList.contains('on') ? '♡ Saved to your wishlist' : 'Removed from wishlist'); });
  $('#shareBtn').addEventListener('click', async () => {
    try { if (navigator.share) await navigator.share({ title: document.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); toast('Link copied ✓'); } } catch { toast('Link copied ✓'); }
  });

  /* ================= state ================= */
  const S = { shape: 'bar', finish: 'gold', finishName: '18k Yellow Gold Finish', font: 'f-script', eng: 'Amelia', back: false, backTxt: '', gemOn: false, gem: 0, rec: 'wife', msg: 0, custom: '', to: 'To my Wife,', from: 'Love always, James', photo: null, photoName: '', box: 'std', gift: false, qty: 1 };
  const shapeName = { bar: 'Bar', heart: 'Heart', circle: 'Circle' };
  const fontName = { 'f-script': 'Script', 'f-serif': 'Classic', 'f-caps': 'Caps' };
  const unit = () => BASE + (S.back && S.backTxt.trim() ? BACK : 0) + (S.gemOn ? GEM : 0) + (S.box === 'led' ? LED : 0);

  const GEMS = [['Jan', 'Garnet', '#8E1B2C'], ['Feb', 'Amethyst', '#8A5BC2'], ['Mar', 'Aquamarine', '#7FD3E3'], ['Apr', 'Crystal', '#E9EEF3'], ['May', 'Emerald', '#1F9D6B'], ['Jun', 'Alexandrite', '#B58BC9'], ['Jul', 'Ruby', '#C8203F'], ['Aug', 'Peridot', '#9BC53D'], ['Sep', 'Sapphire', '#2546A8'], ['Oct', 'Rose', '#F2A0B6'], ['Nov', 'Topaz', '#F0A92E'], ['Dec', 'Zircon', '#3BA7D9']];
  $('#optGem').innerHTML = GEMS.map(([m, n, c], i) => `<button type="button" class="gem${i === 0 ? ' is-on' : ''}" data-i="${i}" title="${n}"><i style="background:${c}"></i>${m}</button>`).join('');

  const MSGS = {
    wife: { to: 'To my Wife,', list: ['Every love story is beautiful, but ours is my favorite. You are my today and all of my tomorrows.', 'I wish I could turn back the clock. I’d find you sooner and love you longer.'] },
    girlfriend: { to: 'To my Girlfriend,', list: ['You are my sun, my moon and all of my stars. I love you more than words can say.', 'Since the day I met you, every day has been better. This is just the beginning.'] },
    mom: { to: 'To my Mom,', list: ['Thank you for every sacrifice, every hug and every “I believe in you.” I love you forever.', 'Mom, you are the heart of our family and the best friend I could ask for.'] },
    daughter: { to: 'To my Daughter,', list: ['Never forget that I love you. Life is filled with hard times and good times, learn from everything.', 'You will always be my little girl. Be brave, be kind, and know you are loved.'] },
    friend: { to: 'To my Best Friend,', list: ['Friends like you are the family we choose. Thank you for every laugh and every late-night talk.', 'Side by side or miles apart, we will always be connected by heart.'] },
  };

  /* ================= live design ================= */
  const dz = $('#dz'), dzText = $('#dzText'), dzBack = $('#dzBackText'), dzGem = $('#dzGem');
  const FIT = { bar: { w: 196, y: 164, gy: 116, k: 1 }, heart: { w: 128, y: 206, gy: 148, k: .82 }, circle: { w: 104, y: 180, gy: 122, k: .74 } };
  function fit(el, txt, base, perChar, w) {
    const len = Math.max(txt.length, 1);
    el.style.fontSize = Math.max(12, Math.min(base, w / (len * perChar))) + 'px';
  }
  function drawDesign() {
    const f = FIT[S.shape];
    $$('.dzs').forEach(g => g.style.display = g.dataset.shape === S.shape ? '' : 'none');
    dz.classList.remove('rose', 'silver'); if (S.finish !== 'gold') dz.classList.add(S.finish);
    dzText.textContent = S.eng || 'Your name';
    dzText.setAttribute('class', 'dz__txt ' + S.font);
    const base = (S.font === 'f-script' ? 46 : S.font === 'f-serif' ? 38 : 30) * f.k;
    fit(dzText, dzText.textContent, base, S.font === 'f-caps' ? .82 : S.font === 'f-serif' ? .5 : .45, f.w);
    dzText.setAttribute('y', f.y + (S.gemOn && S.shape !== 'heart' ? 8 : 0));
    dzBack.textContent = S.back && S.backTxt ? S.backTxt : (S.back ? 'Type your back engraving' : 'Add back engraving');
    fit(dzBack, dzBack.textContent, 20 * f.k, .62, f.w);
    dzBack.setAttribute('y', f.y - 4);
    dzGem.style.display = S.gemOn ? '' : 'none';
    dzGem.setAttribute('cy', f.gy);
    dz.style.setProperty('--gem', GEMS[S.gem][2]);
    $('#dzSummary').textContent = `${shapeName[S.shape]} · ${S.finishName}${S.gemOn ? ' · ' + GEMS[S.gem][1] : ''}`;
  }
  $('#dzSide').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#dzSide button').forEach(x => x.classList.toggle('is-on', x === b));
    const back = b.dataset.side === 'back';
    $('#dzFront').style.display = back ? 'none' : ''; $('#dzBack').style.display = back ? '' : 'none';
  });
  const side = s => $(`#dzSide [data-side="${s}"]`).click();

  /* ================= message card ================= */
  function renderMsgs() {
    const none = S.rec === 'none';
    $('#cardPanel').style.display = none ? 'none' : '';
    $('#mcard').classList.toggle('none', none);
    if (none) return;
    const m = MSGS[S.rec];
    $('#msgList').innerHTML = m.list.map((t, i) => `<button type="button" class="msg${S.msg === i ? ' is-on' : ''}" data-m="${i}"><i></i><em>${t}</em></button>`).join('') + `<button type="button" class="msg${S.msg === 'custom' ? ' is-on' : ''}" data-m="custom"><i></i><span><b>Write my own message</b></span></button>`;
    $('#customWrap').style.display = S.msg === 'custom' ? '' : 'none';
  }
  function drawCard() {
    const txt = S.msg === 'custom' ? (S.custom || 'Your message will appear here…') : MSGS[S.rec === 'none' ? 'wife' : S.rec].list[S.msg];
    $('#mcTo').textContent = S.to; $('#mcMsg').textContent = txt; $('#mcFrom').textContent = S.from;
    const ph = $('#mcPhoto');
    ph.classList.toggle('has', !!S.photo);
    ph.innerHTML = S.photo ? `<img src="${S.photo}" alt="Your photo">` : '<span>+ Add a photo</span>';
  }
  $('#rTabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#rTabs button').forEach(x => x.classList.toggle('is-on', x === b));
    S.rec = b.dataset.r;
    if (S.rec !== 'none') { S.to = MSGS[S.rec].to; $('#toTxt').value = S.to; if (S.msg !== 'custom') S.msg = 0; }
    renderMsgs(); drawCard(); update(); preview('card');
  });
  $('#msgList').addEventListener('click', e => {
    const b = e.target.closest('.msg'); if (!b) return;
    S.msg = b.dataset.m === 'custom' ? 'custom' : +b.dataset.m;
    renderMsgs(); drawCard(); preview('card');
    if (S.msg === 'custom') $('#customMsg').focus();
  });
  $('#customMsg').addEventListener('input', e => { S.custom = e.target.value; $('#msgCount').textContent = `${S.custom.length}/220`; drawCard(); preview('card'); });
  $('#toTxt').addEventListener('input', e => { S.to = e.target.value; drawCard(); preview('card'); });
  $('#fromTxt').addEventListener('input', e => { S.from = e.target.value; drawCard(); preview('card'); });
  $('#photo').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 15e6) { toast('Please choose an image under 15MB'); return; }
    const r = new FileReader();
    r.onload = () => {
      S.photo = r.result; S.photoName = f.name;
      $('#upName').textContent = f.name.length > 28 ? f.name.slice(0, 25) + '…' : f.name;
      $('.upload__ic').innerHTML = `<img src="${S.photo}" alt="">`;
      $('#upBtn').textContent = 'Change'; $('#upload').classList.add('has');
      drawCard(); preview('card'); update();
    };
    r.readAsDataURL(f);
  });

  /* ================= option handlers ================= */
  const pick = (wrap, attr, cb) => $(wrap).addEventListener('click', e => {
    const b = e.target.closest(`[data-${attr}]`); if (!b) return;
    $$(`${wrap} [data-${attr}]`).forEach(x => x.classList.toggle('is-on', x === b));
    cb(b);
  });
  pick('#optShape', 'shape', b => { S.shape = b.dataset.shape; $('#lblShape').textContent = shapeName[S.shape]; side('front'); preview('design'); update(); });
  pick('#optFinish', 'finish', b => { S.finish = b.dataset.finish; S.finishName = b.dataset.name; $('#lblFinish').textContent = S.finishName; preview('design'); update(); });
  pick('#optFont', 'font', b => { S.font = b.dataset.font; side('front'); preview('design'); update(); });
  pick('#optGem', 'i', b => { S.gem = +b.dataset.i; preview('design'); update(); });

  const eng = $('#eng');
  eng.addEventListener('input', () => {
    S.eng = eng.value; $('#engCount').textContent = `${S.eng.length}/12`;
    $$('#optFont .font span').forEach((s, i) => { const v = S.eng || 'Amelia'; s.textContent = i === 2 ? v.toUpperCase() : v; });
    if (S.eng.trim()) { eng.parentElement.classList.remove('err'); $('#engErr').classList.remove('on'); }
    side('front'); preview('design'); update();
  });
  $('#backOn').addEventListener('change', e => { S.back = e.target.checked; $('#backPanel').classList.toggle('on', S.back); preview('design'); side(S.back ? 'back' : 'front'); if (S.back) $('#backTxt').focus(); update(); });
  $('#backTxt').addEventListener('input', e => { S.backTxt = e.target.value; $('#backCount').textContent = `${S.backTxt.length}/20`; preview('design'); side('back'); update(); });
  $('#backIdeas').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('#backTxt').value = b.textContent; $('#backTxt').dispatchEvent(new Event('input')); });
  $('#gemOn').addEventListener('change', e => { S.gemOn = e.target.checked; $('#gemPanel').classList.toggle('on', S.gemOn); side('front'); preview('design'); update(); });
  $$('#optBox input').forEach(r => r.addEventListener('change', () => {
    S.box = r.value;
    $$('.boxopt').forEach(l => l.classList.toggle('is-on', $('input', l).checked));
    $('.gv--box').classList.toggle('led', S.box === 'led');
    $('#boxLbl').innerHTML = S.box === 'led' ? '✨ LED luxury box &middot; +$9.95' : 'Two-tone gift box &middot; included';
    preview('box'); update();
  }));
  $('#giftOn').addEventListener('change', e => { S.gift = e.target.checked; });
  $('#proofOn').addEventListener('change', e => { if (e.target.checked) { $('#proof').classList.remove('err'); $('#proofErr').classList.remove('on'); } });
  $$('[data-qty]').forEach(b => b.addEventListener('click', () => { S.qty = Math.max(1, Math.min(10, S.qty + +b.dataset.qty)); $('#qty').textContent = S.qty; update(); }));

  /* ================= price + summaries ================= */
  function update() {
    const u = unit(), t = u * S.qty;
    $('#price').textContent = money(u);
    $('#inst').textContent = money(u / 4);
    $('#atcPrice').textContent = money(t);
    $('#satcPrice').textContent = money(t);
    $('#satcSum').textContent = `${shapeName[S.shape]} · ${S.finishName.replace(' Finish', '')} · “${S.eng || '…'}”${S.box === 'led' ? ' · LED box' : ''}`;
    drawDesign(); renderBundle();
  }

  /* ================= validate + add ================= */
  function valid() {
    let ok = true, first = null;
    if (!S.eng.trim()) { ok = false; eng.parentElement.classList.add('err'); $('#engErr').classList.add('on'); first = first || eng; }
    if (!$('#proofOn').checked) { ok = false; $('#proof').classList.add('err'); $('#proofErr').classList.add('on'); first = first || $('#proof'); }
    if (!ok) { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Just a couple of details to finish ♡'); }
    return ok;
  }
  function lines() {
    const L = [['Style', shapeName[S.shape]], ['Finish', S.finishName], ['Engraving', `${S.eng} (${fontName[S.font]})`]];
    if (S.back && S.backTxt.trim()) L.push(['Back', S.backTxt]);
    if (S.gemOn) L.push(['Birthstone', `${GEMS[S.gem][1]} (${GEMS[S.gem][0]})`]);
    if (S.rec !== 'none') {
      const m = S.msg === 'custom' ? S.custom : MSGS[S.rec].list[S.msg];
      L.push(['Card', `${S.to} “${(m || '').slice(0, 38)}${(m || '').length > 38 ? '…' : ''}”`]);
      if (S.photo) L.push(['Card photo', 'Uploaded ✓']);
    }
    L.push(['Box', S.box === 'led' ? 'LED luxury box' : 'Two-tone gift box']);
    if (S.gift) L.push(['Gift', 'Ship to recipient, no prices']);
    return L;
  }
  function addMain(price, silent) {
    for (let i = 0; i < S.qty; i++) addToCart('knot', lines(), price ?? unit(), true);
    if (S.box === 'led') { const a = $('#ledBox'); if (a) { a.checked = false; a.closest('.addon').style.display = 'none'; } }
    if (!silent) openCart();
  }
  $('#pf').addEventListener('submit', e => { e.preventDefault(); if (valid()) addMain(); });
  $('#satcBtn').addEventListener('click', () => { if (valid()) addMain(); });
  $('#buyNow').addEventListener('click', () => { if (valid()) { addMain(null, true); toast('Demo: this would open Shop Pay express checkout'); } });

  /* ================= delivery estimate ================= */
  const addBiz = (d, n) => { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); if (x.getDay() % 6) n--; } return x; };
  const fmt = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const fmtL = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  function eta() {
    const now = new Date(), cut = new Date(now); cut.setHours(14, 0, 0, 0);
    let start = now; if (now > cut) { cut.setDate(cut.getDate() + 1); start = cut; }
    const ms = cut - now, h = Math.floor(ms / 36e5), m = Math.floor(ms / 6e4) % 60;
    $('#cutoff').textContent = `${h}h ${String(m).padStart(2, '0')}m`;
    const s1 = addBiz(start, 2), s2 = addBiz(start, 4), d1 = addBiz(s1, 3), d2 = addBiz(s2, 3);
    $('#arrive').textContent = fmtL(d2);
    $('#etaOrder').textContent = now > new Date(now).setHours(14) ? 'Tomorrow' : 'Today';
    $('#etaShip').textContent = `${fmt(s1)} – ${fmt(s2)}`;
    $('#etaDeliver').textContent = `${fmt(d1)} – ${fmt(d2)}`;
  }
  eta(); setInterval(eta, 30000);

  // gently changing "people viewing" number
  setInterval(() => { const v = $('#viewers'); v.textContent = Math.max(14, Math.min(39, +v.textContent + Math.round(Math.random() * 4 - 2))); }, 6000);

  /* ================= chain guide ================= */
  const guide = $('#guide');
  const closeGuide = () => { guide.classList.remove('is-on'); guide.setAttribute('aria-hidden', 'true'); };
  $$('[data-open-guide]').forEach(b => b.addEventListener('click', () => { guide.classList.add('is-on'); guide.setAttribute('aria-hidden', 'false'); }));
  $$('[data-close-guide]').forEach(b => b.addEventListener('click', closeGuide));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeGuide(); });

  /* ================= bundle ================= */
  const B = [{ id: 'knot', on: true, lock: true }, { id: 'hoops', on: true }, { id: 'birth', on: true }];
  function renderBundle() {
    const items = B.map(b => ({ ...b, p: byId(b.id), price: b.id === 'knot' ? unit() : byId(b.id).price }));
    $('#bundleItems').innerHTML = items.map(b => `<div class="bi${b.on ? ' on' : ''}" data-b="${b.id}" role="checkbox" aria-checked="${b.on}" tabindex="0">
      <span class="bi__chk">${b.on ? '✓' : ''}</span>${b.lock ? '<span class="bi__this">This item</span>' : ''}
      <img src="${U(b.p.img, 500, 500)}" alt="">
      <div class="bi__b"><b>${b.p.name}</b><span>${money(b.price * .85)}<s>${money(b.price)}</s></span></div></div>`).join('');
    const sel = items.filter(b => b.on), full = sel.reduce((a, b) => a + b.price, 0);
    $('#bTotal').textContent = money(full * .85); $('#bWas').textContent = money(full);
    $('#bSave').textContent = `You save ${money(full * .15)} (15%)`;
    $('#bAdd').textContent = sel.length > 1 ? `Add ${sel.length} items to bag` : 'Add to bag';
  }
  $('#bundleItems').addEventListener('click', e => {
    const el = e.target.closest('.bi'); if (!el) return;
    const b = B.find(x => x.id === el.dataset.b); if (b.lock) { toast('The necklace is the heart of the set ♡'); return; }
    b.on = !b.on; renderBundle();
  });
  $('#bAdd').addEventListener('click', () => {
    if (!valid()) return;
    addMain(+(unit() * .85).toFixed(2), true);
    B.filter(b => b.on && !b.lock).forEach(b => addToCart(b.id, [['Set price', '15% off'], ['Personalize', 'after checkout']], +(byId(b.id).price * .85).toFixed(2), true));
    openCart();
  });

  /* ================= reviews ================= */
  const R = [
    { n: 'Marcus T.', t: '"She cried when she read the card."', b: 'Ordered the heart in 18k gold for our 10th anniversary. The engraving is crisp, the LED box made her gasp, and it arrived three days early.', s: 5, img: '1601821765780-754fa98637c1', gift: 1, o: ['Heart', '18k Gold', 'LED box'], d: 'Nov 28, 2026' },
    { n: 'Jessica R.', t: '"Better than jewelry I’ve paid 3x for."', b: 'The finish is gorgeous and hasn’t tarnished at all after two months of daily wear. Already ordered two more for my sisters.', s: 5, img: '1611652022419-a9419f74343d', o: ['Bar', 'Rose Gold'], d: 'Nov 21, 2026' },
    { n: 'Daniel K.', t: '"The preview was exactly what arrived."', b: 'I was nervous about the script font but what I saw on the page is exactly what was engraved. Back engraving with our date was a nice touch.', s: 5, gift: 1, o: ['Bar', 'Back engraving'], d: 'Nov 19, 2026' },
    { n: 'Aisha M.', t: '"My mom wears it every single day."', b: 'Got the circle with all four grandkids’ initials. The message card with a family photo was the part that got her.', s: 5, img: '1610694955371-d4a3e0ce4b52', gift: 1, o: ['Circle', 'Photo card'], d: 'Nov 12, 2026' },
    { n: 'Chris P.', t: '"Great quality, chain a touch short."', b: 'Beautiful pendant and box. The chain sits a little high on my wife, but the extender solved it. Would buy again.', s: 4, gift: 1, o: ['Bar', '14k White Gold'], d: 'Nov 8, 2026' },
    { n: 'Lauren B.', t: '"Ordered for myself, no regrets."', b: 'My late dad’s name in his handwriting style font. It means the world to me. Customer service helped me fix a typo within an hour.', s: 5, img: '1599459183200-59c7687a0275', o: ['Heart', 'Birthstone'], d: 'Nov 2, 2026' },
    { n: 'Sam W.', t: '"Easy last-minute gift."', b: 'Took two minutes to personalize. Shipped it straight to my girlfriend with no prices inside. She loved it.', s: 5, gift: 1, o: ['Bar', '18k Gold'], d: 'Oct 27, 2026' },
    { n: 'Nina G.', t: '"Packaging is stunning."', b: 'The box feels genuinely premium. The card printing is sharp and the paper is thick. Lovely all round.', s: 5, img: '1584302179602-e4c3d3fd629d', o: ['Circle', 'Rose Gold'], d: 'Oct 20, 2026' },
  ];
  const photos = R.filter(r => r.img);
  $('#rvPhotos').innerHTML = photos.map(r => `<button aria-label="Review photo"><img src="${U(r.img, 240, 240)}" alt="" loading="lazy"></button>`).join('')
    + `<button aria-label="More photos"><img src="${U('1515562141207-7a88fb7ce338', 240, 240)}" alt="" loading="lazy"><span class="more">+214</span></button>`
    ;
  let rf = 'all', shown = 4;
  function renderRv() {
    const list = R.filter(r => rf === 'all' || (rf === 'photo' && r.img) || (rf === '5' && r.s === 5) || (rf === 'gift' && r.gift));
    $('#rvList').innerHTML = list.slice(0, shown).map((r, i) => `<article class="rc" style="animation-delay:${i * 60}ms"><div>
      <div class="rc__head"><span class="rc__av">${r.n[0]}</span><div><b>${r.n}</b><small>✓ Verified buyer${r.gift ? ' · Bought as a gift' : ''}</small></div></div>
      <span class="stars">${'★'.repeat(r.s)}${'☆'.repeat(5 - r.s)}</span> <span class="rc__date">${r.d}</span>
      <h4>${r.t}</h4><p>${r.b}</p>
      <div class="rc__opts">${r.o.map(o => `<span>${o}</span>`).join('')}</div>
      <div class="rc__foot"><span>Was this helpful?</span><button data-help>Yes (${(i * 7 + 12)})</button></div>
    </div>${r.img ? `<img class="rc__img" src="${U(r.img, 300, 300)}" alt="Customer photo" loading="lazy">` : ''}</article>`).join('');
    $('#rvMore').style.display = list.length > shown ? '' : 'none';
  }
  $('#rvFilters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#rvFilters button').forEach(x => x.classList.toggle('is-on', x === b)); rf = b.dataset.f; shown = 4; renderRv(); });
  $('#rvMore').addEventListener('click', () => { shown += 4; renderRv(); });
  $('#rvList').addEventListener('click', e => { const b = e.target.closest('[data-help]'); if (!b || b.classList.contains('done')) return; b.classList.add('done'); b.textContent = '✓ Thanks!'; });
  $('#writeRv').addEventListener('click', () => toast('Demo: opens the review form (e.g. Judge.me)'));
  renderRv();

  /* ================= related ================= */
  const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/></svg>';
  $('#relGrid').innerHTML = ['heart', 'name', 'daughter', 'birth'].map(byId).map((p, i) => {
    const off = Math.round((1 - p.price / p.was) * 100);
    return `<article class="pc" style="animation-delay:${i * 60}ms"><div class="pc__media">${p.badge ? `<span class="pc__badge">${p.badge}</span>` : ''}<button class="pc__wish" aria-label="Save to wishlist">${heart}</button><img src="${U(p.img)}" alt="${p.name}" loading="lazy">${p.alt ? `<img class="alt" src="${U(p.alt)}" alt="" loading="lazy">` : ''}</div>
      <div class="pc__body"><span class="pc__rate"><span class="stars">★★★★★</span>${p.rate} (${p.rev.toLocaleString()})</span><h3 class="pc__title"><a href="product.html">${p.name}</a></h3><span class="pc__opts">${p.opts}</span><div class="pc__price">${money(p.price)} <s>${money(p.was)}</s><span class="save">Save ${off}%</span></div><span class="pc__more">Personalize <span>&rarr;</span></span></div></article>`;
  }).join('');
  $('#relGrid').addEventListener('click', e => { const w = e.target.closest('.pc__wish'); if (w) { w.classList.toggle('on'); toast(w.classList.contains('on') ? '♡ Saved to your wishlist' : 'Removed from wishlist'); } });

  /* ================= sticky add to bag ================= */
  const satc = $('#satc'), buy = $('#buy'), ftr = $('.ftr');
  let buyGone = false, ftrIn = false;
  const syncSatc = () => satc.classList.toggle('is-on', buyGone && !ftrIn);
  new IntersectionObserver(([e]) => { buyGone = !e.isIntersecting && e.boundingClientRect.top < 0; syncSatc(); }).observe(buy);
  new IntersectionObserver(([e]) => { ftrIn = e.isIntersecting; syncSatc(); }).observe(ftr);

  renderMsgs(); drawCard(); update();
})();
