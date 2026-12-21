/* =========================================================
   EMMÉ — homepage concept v3 · "Lit from within"
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const m0 = n => '$' + (Math.round(n * 100) % 100 ? n.toFixed(2) : n.toFixed(0));
  const FREE_SHIP = 79, FREE_GIFT = 120;
  const fine = matchMedia('(pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = () => innerWidth > 1020;
  let lenis = null;

  /* ---------------- packaging renderer (SVG) ---------------- */
  let bid = 0;
  function bottle(kind, o = {}) {
    const k = 'b' + (++bid);
    const glass = o.glass, liquid = o.liquid || glass, cap = o.cap, label = o.label || '#F4EEE6', ink = o.ink || '#2A1A14';
    const name = (o.name || '').toUpperCase(), sub = (o.sub || '').toUpperCase(), ml = o.ml || '30 ML', no = o.no || '01';
    const defs = `<defs><linearGradient id="${k}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".1" stop-color="#fff" stop-opacity=".28"/><stop offset=".26" stop-color="#fff" stop-opacity=".06"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient><linearGradient id="${k}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient><radialGradient id="${k}sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>`;
    const shadow = `<ellipse cx="100" cy="392" rx="${kind === 'jar' ? 92 : 72}" ry="9" fill="url(#${k}sh)"/>`;
    const shade = d => `<path d="${d}" fill="url(#${k}s)"/><path d="${d}" fill="url(#${k}v)"/>`;
    const sR = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${k}s)"/>`;
    const t = (y, s, str, ex = '') => `<text x="100" y="${y}" text-anchor="middle" fill="${ink}" font-size="${s}" ${ex}>${str}</text>`;
    const brand = (y, s = 18) => t(y, s, 'EMMÉ', `font-family="Bodoni Moda, Didot, serif" letter-spacing="${s * .18}"`);
    const sm = (y, str, s = 6.4, ls = 1.6) => t(y, s, str, `font-family="Manrope, Inter, sans-serif" font-weight="600" letter-spacing="${ls}"`);
    let b = '';
    if (kind === 'dropper') {
      const D = 'M66 166h68c14 0 24 10 24 24v176c0 13-11 24-24 24H66c-13 0-24-11-24-24V190c0-14 10-24 24-24z';
      const B = 'M84 108V62c0-13 7-23 16-23s16 10 16 23v46z';
      b = `<path d="${B}" fill="${o.bulb || cap}"/><path d="${B}" fill="url(#${k}s)"/>
        <rect x="80" y="148" width="40" height="22" fill="${glass}"/>${sR(80, 148, 40, 22, 0)}
        <rect x="70" y="104" width="60" height="50" rx="7" fill="${cap}"/>${sR(70, 104, 60, 50, 7)}<rect x="70" y="146" width="60" height="3" fill="#000" opacity=".15"/>
        <clipPath id="${k}c"><path d="${D}"/></clipPath><path d="${D}" fill="${glass}"/>
        <g clip-path="url(#${k}c)"><rect x="40" y="214" width="120" height="200" fill="${liquid}" opacity=".55"/><rect x="40" y="214" width="120" height="2" fill="#fff" opacity=".35"/></g>${shade(D)}
        <rect x="56" y="244" width="88" height="112" rx="3" fill="${label}"/><rect x="56" y="244" width="88" height="112" rx="3" fill="url(#${k}s)" opacity=".55"/>
        ${sm(258, 'NO. ' + no, 5.6, 2)}${brand(284)}<line x1="80" x2="120" y1="293" y2="293" stroke="${ink}" stroke-width=".6" opacity=".6"/>${sm(309, name)}${sm(319, sub)}${sm(346, ml, 5.4, 1.4)}
        <rect x="49" y="180" width="7" height="190" rx="3.5" fill="#fff" opacity=".42"/><rect x="61" y="180" width="2.5" height="190" rx="1.2" fill="#fff" opacity=".25"/>`;
    } else if (kind === 'jar') {
      const D = 'M38 268h124c12 0 20 8 20 20v82c0 12-8 20-20 20H38c-12 0-20-8-20-20v-82c0-12 8-20 20-20z';
      b = `<path d="${D}" fill="${glass}"/>${shade(D)}
        <rect x="22" y="212" width="156" height="64" rx="13" fill="${cap}"/>${sR(22, 212, 156, 64, 13)}<rect x="22" y="212" width="156" height="11" rx="6" fill="#fff" opacity=".18"/>
        <rect x="18" y="300" width="164" height="62" fill="${label}"/><rect x="18" y="300" width="164" height="62" fill="url(#${k}s)" opacity=".5"/>
        ${brand(330, 19)}${sm(345, name + ' ' + sub, 5.6, 1.3)}${sm(355, ml, 5, 1.2)}<rect x="27" y="280" width="6" height="100" rx="3" fill="#fff" opacity=".4"/>`;
    } else if (kind === 'tube') {
      const D = 'M50 86h100l-11 244H61z';
      b = `<rect x="46" y="70" width="108" height="20" rx="3" fill="${glass}"/>${sR(46, 70, 108, 20, 3)}
        ${Array.from({ length: 12 }, (_, i) => `<rect x="${52 + i * 8.4}" y="72" width="1.4" height="16" fill="#000" opacity=".12"/>`).join('')}
        <path d="${D}" fill="${glass}"/>${shade(D)}<rect x="62" y="326" width="76" height="64" rx="8" fill="${cap}"/>${sR(62, 326, 76, 64, 8)}
        ${sm(124, 'NO. ' + no, 5.6, 2)}${brand(158, 24)}<line x1="78" x2="122" y1="170" y2="170" stroke="${ink}" stroke-width=".6" opacity=".6"/>${sm(190, name, 7, 1.8)}${sm(201, sub, 7, 1.8)}
        ${o.big ? t(250, 26, o.big, 'font-family="Bodoni Moda, Didot, serif" font-style="italic"') : ''}${sm(300, ml, 5.6, 1.4)}
        <path d="M60 92h7l-9 232h-5z" fill="#fff" opacity=".35"/>`;
    } else if (kind === 'pump') {
      const D = 'M66 172h68c14 0 22 9 22 22v174c0 12-10 22-22 22H66c-12 0-22-10-22-22V194c0-13 8-22 22-22z';
      const H = 'M64 86h62c6 0 9 3 9 6h34c3 0 5 2 5 5s-2 5-5 5h-34v6c0 4-3 6-7 6H64c-4 0-6-3-6-6V92c0-3 2-6 6-6z';
      b = `<rect x="93" y="104" width="14" height="44" fill="${cap}"/><path d="${H}" fill="${cap}"/><path d="${H}" fill="url(#${k}v)"/>
        <rect x="74" y="140" width="52" height="38" rx="6" fill="${cap}"/>${sR(74, 140, 52, 38, 6)}
        <clipPath id="${k}c"><path d="${D}"/></clipPath><path d="${D}" fill="${glass}"/><g clip-path="url(#${k}c)"><rect x="40" y="200" width="120" height="220" fill="${liquid}" opacity=".5"/></g>${shade(D)}
        <rect x="56" y="236" width="88" height="118" rx="3" fill="${label}"/><rect x="56" y="236" width="88" height="118" rx="3" fill="url(#${k}s)" opacity=".55"/>
        ${sm(250, 'NO. ' + no, 5.6, 2)}${brand(276)}<line x1="80" x2="120" y1="285" y2="285" stroke="${ink}" stroke-width=".6" opacity=".6"/>${sm(301, name)}${sm(311, sub)}${sm(342, ml, 5.4, 1.4)}
        <rect x="51" y="186" width="7" height="186" rx="3.5" fill="#fff" opacity=".4"/>`;
    }
    return `<svg class="btl" viewBox="0 0 200 400" role="img" aria-label="EMMÉ ${o.name || ''} ${o.sub || ''}">${defs}${shadow}${b}</svg>`;
  }

  /* ---------------- product data (placeholders) ---------------- */
  const P = {
    serum:    { name: 'Kakadu C Glow Serum', size: '30 ml', price: 64, cat: 'serum', g: '#E8893A', rate: 4.9, revs: 1204, badge: ['Bestseller', 'g'], ben: 'Fades dark spots and dullness, with no sting.', concerns: ['dull', 'age'], tags: 'vitamin c kakadu brightening glow pigmentation serum', look: ['dropper', { glass: '#B8662A', liquid: '#6E2A0B', cap: '#C9A15E', bulb: '#2A1A14', name: 'Kakadu C', sub: 'Glow Serum', no: '01' }] },
    cream:    { name: 'Barrier Cloud Cream', size: '50 ml', price: 58, cat: 'moist', g: '#C9A48A', rate: 4.8, revs: 812, badge: ['Cult favourite', ''], ben: '72-hour hydration that calms redness.', concerns: ['dry', 'sens', 'age'], tags: 'moisturiser cream ceramides sensitive dry', look: ['jar', { glass: '#F3ECE3', cap: '#D2692F', label: '#2B1020', ink: '#F4EEE6', name: 'Barrier', sub: 'Cloud Cream', ml: '50 ML', no: '02' }] },
    cleanser: { name: 'Gentle Gel Cleanser', size: '150 ml', price: 36, cat: 'cleanse', g: '#6E9C84', rate: 4.8, revs: 640, ben: 'Clean skin that never feels tight.', concerns: ['breakout', 'sens', 'dry'], tags: 'cleanser face wash sensitive gentle gel', look: ['tube', { glass: '#EEF3EE', cap: '#2E4A3E', name: 'Gentle Gel', sub: 'Cleanser', ml: '150 ML', no: '03' }] },
    spf:      { name: 'Daily Shield SPF 50+', size: '75 ml', price: 42, cat: 'spf', g: '#E3B649', rate: 4.8, revs: 955, badge: ['Aussie summer', 'o'], ben: 'Invisible. No white cast, no pilling.', concerns: ['dull', 'age', 'sens', 'breakout'], tags: 'spf sunscreen sun protection uv 50', look: ['tube', { glass: '#F7E7B2', cap: '#D2692F', name: 'Daily Shield', sub: 'Sunscreen', ml: '75 ML', no: '04', big: 'SPF 50+' }] },
    clarify:  { name: 'Clear Skin Niacinamide', size: '30 ml', price: 52, cat: 'serum', g: '#6F95C4', rate: 4.7, revs: 522, ben: 'Smaller-looking pores, fewer breakouts.', concerns: ['breakout', 'dull'], tags: 'niacinamide pores acne breakouts oily serum', look: ['dropper', { glass: '#C5D6E8', liquid: '#7FA6CF', cap: '#F4F6F8', bulb: '#F4F6F8', name: 'Clear Skin', sub: 'Niacinamide', no: '05' }] },
    toner:    { name: 'Dew Drop Toner', size: '120 ml', price: 38, cat: 'cleanse', g: '#B57AA6', rate: 4.7, revs: 410, ben: 'Plumps with 3 types of hyaluronic acid.', concerns: ['dry', 'dull', 'sens'], tags: 'toner essence hyaluronic hydration', look: ['pump', { glass: '#EBCFE0', liquid: '#C98FB5', cap: '#3A1426', name: 'Dew Drop', sub: 'Toner', ml: '120 ML', no: '06' }] },
    oil:      { name: 'Bakuchiol Night Oil', size: '30 ml', price: 72, cat: 'serum', g: '#9A3E6A', rate: 4.7, revs: 388, badge: ['New', 'g'], ben: 'The gentle retinol alternative for fine lines.', concerns: ['age', 'dry'], tags: 'bakuchiol retinol alternative anti ageing night oil', look: ['dropper', { glass: '#4A1C33', liquid: '#14050B', cap: '#C9A15E', bulb: '#14050B', label: '#E9C9A8', name: 'Bakuchiol', sub: 'Night Oil', no: '07' }] },
    mask:     { name: 'Overnight Recovery Mask', size: '75 ml', price: 54, was: 62, cat: 'moist', g: '#D98C76', rate: 4.8, revs: 296, badge: ['Save $8', ''], ben: 'Wake up to calm, bouncy skin.', concerns: ['dry', 'sens', 'dull'], tags: 'mask overnight sleeping recovery sensitive', look: ['jar', { glass: '#F2C6B8', cap: '#3A1426', name: 'Overnight', sub: 'Recovery Mask', ml: '75 ML', no: '08' }] },
    lip:      { name: 'Kakadu Lip Treatment', size: '15 ml', price: 19, cat: 'tool', g: '#D9786A', rate: 4.8, revs: 340, ben: 'Overnight lip repair.', concerns: [], tags: 'lip balm treatment', look: ['tube', { glass: '#E99A86', cap: '#C9A15E', name: 'Kakadu', sub: 'Lip Treatment', ml: '15 ML', no: '09' }] },
    guasha:   { name: 'Rose Quartz Gua Sha', size: 'Tool', price: 34, cat: 'tool', g: '#D7A9A0', rate: 4.9, revs: 210, ben: 'Depuffs and boosts glow.', concerns: [], tags: 'gua sha tool facial massage', img: '../img/guasha.jpg' },
    mini:     { name: 'Travel Discovery Kit', size: '4 minis', price: 29, cat: 'tool', g: '#C9A15E', rate: 4.9, revs: 618, ben: 'Try 4 bestsellers.', concerns: [], tags: 'mini travel kit trial discovery gift', img: '../img/ritual.jpg' }
  };
  P.serum60 = { ...P.serum, size: '60 ml · Best value', price: 98, hidden: true };
  const GRID = ['serum', 'cream', 'cleanser', 'spf', 'clarify', 'toner', 'oil', 'mask'];
  const SKIN = id => P[id] && P[id].cat !== 'tool';
  const PAIRS = { serum: ['spf', 'cream', 'lip'], serum60: ['spf', 'cream', 'lip'], cream: ['serum', 'cleanser', 'mask'], cleanser: ['toner', 'serum', 'cream'], spf: ['serum', 'lip', 'cream'], clarify: ['cleanser', 'spf', 'toner'], toner: ['serum', 'cream'], oil: ['guasha', 'cream', 'mask'], mask: ['lip', 'oil'] };
  const art = id => P[id].look ? bottle(P[id].look[0], P[id].look[1]) : `<img src="${P[id].img}" alt="" loading="lazy">`;
  const th = (id, cls = 'th') => `<div class="${cls}" style="--g:${P[id].g}">${art(id)}</div>`;

  $$('[data-bottle]').forEach(el => { el.innerHTML = art(el.dataset.bottle); });
  $$('[data-bottle-row]').forEach(el => { el.innerHTML = el.dataset.bottleRow.split(',').map(art).join(''); });

  /* ---------------- preloader ---------------- */
  const pre = $('.pre');
  let introDelay = 0;
  if (pre && !document.documentElement.classList.contains('seen') && !reduce) {
    introDelay = 1.5;
    setTimeout(() => { pre.classList.add('is-done'); setTimeout(() => pre.remove(), 1200); }, 1450);
    try { sessionStorage.setItem('emme3-seen', '1'); } catch (e) {}
  } else if (pre) pre.remove();

  /* ---------------- collection ---------------- */
  const track = $('#track');
  const card = id => {
    const p = P[id];
    return `<article class="pc" data-id="${id}" data-cat="${p.cat}">
      <div class="pc__stage" style="--g:${p.g}" data-cursor="Add +">
        <span class="pc__no mono">Nº${p.look[1].no}</span>
        ${p.badge ? `<span class="pc__badge ${p.badge[1]}">${p.badge[0]}</span>` : ''}
        <div class="pc__btl">${art(id)}</div>
        <button class="pc__quick" data-add="${id}"><span>Quick add · ${m0(p.price)}</span><i><svg><use href="#i-plus"/></svg></i></button>
      </div>
      <div class="pc__body">
        <div class="pc__rate"><span class="stars">★★★★★</span> ${p.rate} · ${p.revs.toLocaleString()} reviews</div>
        <h3 class="pc__name">${p.name}</h3>
        <p class="pc__ben">${p.ben}</p>
        <div class="pc__foot"><span class="pc__price">${m0(p.price)}${p.was ? `<s>${m0(p.was)}</s>` : ''}</span><span class="pc__ap">or 4 × ${money(p.price / 4)} <i class="ap">afterpay</i></span></div>
        <button class="pc__add-m" data-add="${id}"><svg><use href="#i-plus"/></svg>Add to bag</button>
      </div>
    </article>`;
  };
  track.innerHTML = GRID.map(card).join('') + `<article class="pc pc--quiz"><div><p class="mono" style="color:var(--gold)">Can't decide?</p><h3>Let your skin<br><em>choose.</em></h3><p>3 questions, 60 seconds. A routine made for you, with 15% off.</p></div><a href="#quiz" class="btn btn--gold"><span>Take the skin quiz</span><svg><use href="#i-arrow"/></svg></a></article>`;
  $$('.chip[data-f]').forEach(c => c.addEventListener('click', () => {
    const f = c.dataset.f;
    $$('.chip[data-f]').forEach(x => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-selected', x === c); });
    $$('.pc[data-id]', track).forEach(el => el.classList.toggle('is-hidden', f !== 'all' && el.dataset.cat !== f));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    if (!desk()) track.scrollTo({ left: 0, behavior: 'smooth' });
  }));

  /* ---------------- concerns ---------------- */
  const CZ = {
    dull: { img: '../img/glow-face.jpg', cap: 'For dullness & dark spots', lead: 'Vitamin C to fade spots by day, SPF so they don\'t come back.', ids: ['serum', 'spf'] },
    dry: { img: '../img/c-dry.jpg', cap: 'For dryness & tightness', lead: 'Layer water, then lock it in. Soft, bouncy skin by tomorrow.', ids: ['toner', 'cream'] },
    age: { img: '../img/c-age.jpg', cap: 'For fine lines', lead: 'A gentle retinol alternative at night, rich repair on top.', ids: ['oil', 'cream'] },
    breakout: { img: '../img/c-sens.jpg', cap: 'For breakouts & pores', lead: 'Clear pores without stripping or over-drying.', ids: ['cleanser', 'clarify'] },
    sens: { img: '../img/a6.jpg', cap: 'For redness & sensitivity', lead: 'Calm, fragrance-free care that never stings.', ids: ['cleanser', 'mask'] }
  };
  let czIds = [];
  function setCz(k) {
    const c = CZ[k]; czIds = c.ids;
    $$('[data-cz]').forEach(b => { const on = b.dataset.cz === k; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
    const img = $('[data-cz-img]'); img.classList.add('swap');
    setTimeout(() => { img.src = c.img; img.onload = () => img.classList.remove('swap'); setTimeout(() => img.classList.remove('swap'), 400); }, 250);
    $('[data-cz-cap]').textContent = c.cap;
    $('[data-cz-lead]').textContent = c.lead;
    $('[data-cz-items]').innerHTML = c.ids.map((id, i) => `<li>${th(id)}<div><small class="mono" style="font-size:9.5px">Step ${i + 1}</small><b>${P[id].name}</b><small>${P[id].ben}</small></div><em>${m0(P[id].price)}</em></li>`).join('');
    const was = c.ids.reduce((s, id) => s + P[id].price, 0);
    $('[data-cz-was]').textContent = m0(was); $('[data-cz-now]').textContent = money(was * .9);
  }
  $$('[data-cz]').forEach(b => { b.addEventListener('click', () => setCz(b.dataset.cz)); if (fine) b.addEventListener('mouseenter', () => setCz(b.dataset.cz)); });
  setCz('dull');
  $('[data-cz-add]').addEventListener('click', () => addMany(czIds));

  /* ---------------- ritual builder ---------------- */
  const RIT = {
    am: [['Cleanse', 'Start fresh', ['cleanser', 'toner']], ['Treat', 'Target your concern', ['serum', 'clarify']], ['Protect', 'Lock it in', ['spf', 'cream']]],
    pm: [['Cleanse', 'Wash the day away', ['cleanser', 'toner']], ['Treat', 'Repair overnight', ['oil', 'clarify']], ['Nourish', 'Wake up glowing', ['cream', 'mask']]]
  };
  let ritTime = 'am', ritSel = {};
  const ritEl = $('.rit');
  function renderRit() {
    const steps = RIT[ritTime];
    steps.forEach((s, i) => { if (!s[2].includes(ritSel[i])) ritSel[i] = s[2][0]; });
    $('#ritSteps').innerHTML = steps.map((s, i) => `<div class="rstep"><div class="rstep__h"><span class="mono">0${i + 1}</span><h3>${s[0]}</h3><small>${s[1]}</small></div><div class="ropts" role="radiogroup" aria-label="${s[0]}">${s[2].map(id => `<button class="ropt${ritSel[i] === id ? ' is-on' : ''}" role="radio" aria-checked="${ritSel[i] === id}" data-rs="${i}" data-rid="${id}">${th(id)}<div><b>${P[id].name}</b><span><em>${m0(P[id].price)}</em> · ${P[id].size}</span></div></button>`).join('')}</div></div>`).join('');
    const ids = Object.values(ritSel);
    $('#ritBtls').innerHTML = ids.map(id => `<div>${art(id)}</div>`).join('');
    const was = ids.reduce((s, id) => s + P[id].price, 0);
    $('[data-rit-was]').textContent = m0(was); $('[data-rit-now]').textContent = money(was * .85);
    $('[data-rit-save]').textContent = `You save ${money(was * .15)} + free express shipping`;
  }
  $('#ritSteps').addEventListener('click', e => { const b = e.target.closest('[data-rs]'); if (!b) return; ritSel[b.dataset.rs] = b.dataset.rid; renderRit(); });
  $$('[data-time]').forEach(b => b.addEventListener('click', () => {
    ritTime = b.dataset.time; ritSel = {};
    $$('[data-time]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    $('.seg').classList.toggle('pm', ritTime === 'pm'); ritEl.classList.toggle('is-pm', ritTime === 'pm');
    renderRit();
  }));
  renderRit();
  $('[data-rit-add]').addEventListener('click', () => addMany(Object.values(ritSel)));

  /* ---------------- before / after ---------------- */
  const ba = $('#ba'), bar = $('[data-ba]');
  bar.addEventListener('input', () => ba.style.setProperty('--p', bar.value + '%'));

  /* ---------------- spotlight sizes ---------------- */
  let spot = 'serum';
  $$('.sizes button').forEach(b => b.addEventListener('click', () => {
    $$('.sizes button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    spot = b.dataset.size; const pr = P[spot].price;
    $('[data-spot-p]').textContent = '$' + pr; $('[data-spot-ap]').textContent = money(pr / 4);
  }));
  $('[data-spot-add]').addEventListener('click', () => addToCart(spot));

  /* ---------------- cart ---------------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('emme-cart3') || '[]').filter(l => P[l.id]); } catch (e) {}
  const save = () => { try { localStorage.setItem('emme-cart3', JSON.stringify(cart)); } catch (e) {} };
  const cartEl = $('#cart');
  function totals() {
    const sub = cart.reduce((s, l) => s + P[l.id].price * l.qty, 0);
    const skin = cart.filter(l => SKIN(l.id)); const n = skin.length;
    const rate = n >= 3 ? .15 : n >= 2 ? .10 : 0;
    const disc = skin.reduce((s, l) => s + P[l.id].price * l.qty, 0) * rate;
    return { sub, disc, rate, n, total: sub - disc };
  }
  function addToCart(id, opts = {}) {
    const l = cart.find(x => x.id === id);
    if (l) l.qty++; else cart.push({ id, qty: 1 });
    save(); render();
    if (opts.silent) return;
    const b = $('.bagbtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    $$(`[data-add="${id}"]`).forEach(x => {
      if (x.closest('.cart') || x.dataset.busy) return;
      x.dataset.busy = 1; const h = x.innerHTML; x.classList.add('added');
      x.innerHTML = x.matches('.pc__quick') ? '<span>Added to bag</span><i><svg><use href="#i-check"/></svg></i>' : '<svg><use href="#i-check"/></svg><span>Added</span>';
      setTimeout(() => { x.classList.remove('added'); x.innerHTML = h; delete x.dataset.busy; }, 1500);
    });
    if (!opts.stay) openCart();
  }
  function addMany(ids) { ids.forEach(id => { if (!cart.find(l => l.id === id)) addToCart(id, { silent: true }); }); render(); openCart(); }
  function render() {
    const t = totals(); const count = cart.reduce((s, l) => s + l.qty, 0);
    $$('[data-count]').forEach(e => { e.textContent = count; e.classList.toggle('has', count > 0); });
    $('[data-count-text]').textContent = count;
    $('[data-empty]').hidden = !!cart.length;
    $('[data-foot]').hidden = !cart.length;
    $('[data-giftw]').hidden = !cart.length;
    if (!cart.length) $('[data-gift-note]').hidden = true;
    const gift = t.total >= FREE_GIFT ? `<li class="ci ci--gift">${th('toner', 'ci__st')}<div><p class="ci__name">Dew Drop Toner mini</p><p class="ci__meta">30 ml · your free gift over $120</p></div><div class="ci__r"><span class="ci__p">Free</span></div></li>` : '';
    $('[data-items]').innerHTML = cart.map(l => {
      const p = P[l.id], line = p.price * l.qty, off = SKIN(l.id) && t.rate ? line * (1 - t.rate) : null;
      return `<li class="ci" data-line="${l.id}">${th(l.id, 'ci__st')}<div><p class="ci__name">${p.name}</p><p class="ci__meta">${p.size}</p>${off ? `<p class="ci__save">✦ ${t.rate * 100}% ritual saving applied</p>` : ''}
        <div class="qty"><button aria-label="Decrease quantity" data-q="-1"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button aria-label="Increase quantity" data-q="1"><svg><use href="#i-plus"/></svg></button></div></div>
        <div class="ci__r"><span class="ci__p">${off ? money(off) + `<s>${money(line)}</s>` : money(line)}</span><button class="ci__rm" data-rm>Remove</button></div></li>`;
    }).join('') + gift;
    const nd = $('[data-nudge]');
    nd.hidden = !cart.length;
    nd.innerHTML = t.n <= 1 ? `<svg><use href="#i-spark"/></svg><span>Add <b>${t.n === 0 ? '2 skincare products' : '1 more product'}</b> to save 10% on your ritual</span>` : t.n === 2 ? '<svg><use href="#i-spark"/></svg><span>10% saving applied. Add <b>1 more</b> to save 15%</span>' : '<svg><use href="#i-check"/></svg><span>Full ritual unlocked: <b>15% off</b> all your skincare</span>';
    $('[data-ship-fill]').style.width = Math.min(t.total / FREE_GIFT * 100, 100) + '%';
    $$('.ship__node').forEach(n => n.classList.toggle('is-on', t.total >= +n.dataset.node));
    $('[data-ship-msg]').innerHTML = !cart.length ? `Free express shipping over <b>$${FREE_SHIP}</b> · free mini over <b>$${FREE_GIFT}</b>` : t.total < FREE_SHIP ? `You're <b>${money(FREE_SHIP - t.total)}</b> away from free express shipping` : t.total < FREE_GIFT ? `Free shipping unlocked ✓ Spend <b>${money(FREE_GIFT - t.total)}</b> more for a free mini` : '<b>Free shipping + free mini unlocked ✦</b>';
    $('[data-disc]').textContent = t.disc ? '-' + money(t.disc) : '$0.00';
    $('[data-disc]').parentElement.hidden = !t.disc;
    $('[data-shipping]').textContent = t.total >= FREE_SHIP ? 'Free express' : 'Calculated at checkout';
    $('[data-subtotal]').textContent = money(t.total); $('[data-subtotal2]').textContent = money(t.total);
    const have = new Set(cart.map(l => l.id)); if (have.has('serum60')) have.add('serum');
    let ups = []; cart.forEach(l => (PAIRS[l.id] || []).forEach(i => ups.push(i)));
    ups = [...new Set(ups.concat(['serum', 'spf', 'lip', 'guasha', 'mini', 'cream']))].filter(i => !have.has(i)).slice(0, 6);
    $('[data-ups-wrap]').hidden = !cart.length || !ups.length;
    $('[data-ups]').innerHTML = ups.map(id => {
      const tag = SKIN(id) && t.n < 3 ? (t.n <= 1 ? 'Unlocks 10%' : 'Unlocks 15%') : (id === 'lip' ? 'Under $20' : id === 'mini' ? 'Travel size' : '');
      return `<div class="up">${th(id, 'up__st').replace('>', `>${tag ? `<span class="up__tag">${tag}</span>` : ''}`)}<b>${P[id].name}</b><div class="up__f"><span>${m0(P[id].price)}</span><button data-add="${id}" aria-label="Add ${P[id].name}">+ Add</button></div></div>`;
    }).join('');
  }
  cartEl.addEventListener('click', e => {
    const li = e.target.closest('[data-line]'), q = e.target.closest('[data-q]');
    if (li && q) { const l = cart.find(x => x.id === li.dataset.line); l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); save(); render(); }
    if (li && e.target.closest('[data-rm]')) { cart = cart.filter(x => x.id !== li.dataset.line); save(); render(); }
  });
  $('[data-ups-prev]').addEventListener('click', () => $('[data-ups]').scrollBy({ left: -170 }));
  $('[data-ups-next]').addEventListener('click', () => $('[data-ups]').scrollBy({ left: 170 }));
  $('[data-gift]').addEventListener('change', e => { $('[data-gift-note]').hidden = !e.target.checked; });
  $('[data-checkout]').addEventListener('click', () => toast('Design concept: this button goes to Shopify checkout'));
  $$('.exp__b').forEach(b => b.addEventListener('click', () => toast('Design concept: express checkout on the live store')));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault();
    const inCart = !!b.closest('.cart');
    addToCart(b.dataset.add, { stay: inCart });
    if (inCart) toast(`${P[b.dataset.add].name} added ✓`);
  });

  /* ---------------- overlays ---------------- */
  let lastFocus = null;
  function openCart() { closeAll(true); lastFocus = document.activeElement; document.body.classList.add('cart-open', 'lock'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('.cart__head .ibtn').focus({ preventScroll: true }), 80); }
  function openPanel(n) {
    if (n === 'cart') return openCart();
    closeAll(true); lastFocus = document.activeElement;
    document.body.classList.add(n + '-open', 'lock'); $('#' + n).setAttribute('aria-hidden', 'false'); lenis && lenis.stop();
    if (n === 'search') setTimeout(() => $('[data-search]').focus(), 350);
  }
  function closeAll(keep) {
    const was = /(cart|menu|search)-open/.test(document.body.className);
    document.body.classList.remove('cart-open', 'menu-open', 'search-open', 'lock');
    ['cart', 'menu', 'search'].forEach(n => $('#' + n).setAttribute('aria-hidden', 'true'));
    closePop(); lenis && lenis.start();
    if (was && !keep && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', () => openPanel(b.dataset.open)));
  document.addEventListener('click', e => { const c = e.target.closest('[data-close]'); if (!c) return; const a = c.closest('a[href^="#"]') || (c.matches('a[href^="#"]') && c); closeAll(!!a); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* ---------------- search ---------------- */
  const sIn = $('[data-search]'), sRes = $('[data-search-res]');
  function doSearch(q) {
    q = q.trim().toLowerCase(); if (!q) { sRes.innerHTML = ''; return; }
    const hits = Object.keys(P).filter(id => !P[id].hidden && (P[id].name + ' ' + P[id].tags + ' ' + P[id].ben).toLowerCase().includes(q));
    sRes.innerHTML = hits.length ? hits.map(id => `<div class="up">${th(id, 'up__st')}<b>${P[id].name}</b><div class="up__f"><span>${m0(P[id].price)}</span><button data-add="${id}">+ Add</button></div></div>`).join('') : `<p class="search__none">No results for "${q.replace(/</g, '&lt;')}". Try <b>vitamin c</b>, or take the skin quiz.</p>`;
  }
  sIn.addEventListener('input', () => doSearch(sIn.value));
  $$('[data-term]').forEach(b => b.addEventListener('click', () => { sIn.value = b.dataset.term; doSearch(b.dataset.term); }));

  /* ---------------- quiz ---------------- */
  const qc = $('#qcard'), ans = {}, steps = $$('.qstep', qc), back = $('[data-q-back]'); let cur = 1, qList = [];
  const go = n => { cur = n; steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n)); $('.qbar i').style.width = Math.min(n, 3) / 3 * 100 + '%'; $('[data-q-step]').textContent = '0' + Math.min(n, 3); back.hidden = n === 1 || n === 4; };
  steps.forEach(s => $$('.qopts button', s).forEach(b => b.addEventListener('click', () => {
    $$('.qopts button', s).forEach(x => x.classList.toggle('is-on', x === b)); ans[s.dataset.step] = b.dataset.val;
    setTimeout(() => +s.dataset.step < 3 ? go(+s.dataset.step + 1) : showResult(), 300);
  })));
  back.addEventListener('click', () => go(cur - 1));
  function showResult() {
    const type = ans[1], goal = ans[2], n = +ans[3];
    const treat = { glow: 'serum', hydrate: 'toner', age: 'oil', clear: 'clarify' }[goal];
    qList = n === 2 ? ['cleanser', treat] : n === 3 ? ['cleanser', treat, type === 'oily' ? 'spf' : 'cream'] : ['cleanser', treat, 'cream', 'spf'];
    qList = [...new Set(qList)];
    const nm = { glow: 'Glow', hydrate: 'Plump', age: 'Renew', clear: 'Clarify' }, ty = { dry: 'dry', oily: 'oily', combo: 'combination', sens: 'sensitive' };
    $('[data-q-title]').innerHTML = `Your <i>${nm[goal]}</i> ritual for ${ty[type]} skin`;
    const when = { cleanser: 'AM + PM', toner: 'AM + PM', serum: 'Morning', clarify: 'AM + PM', oil: 'Night', cream: 'AM + PM', spf: 'Every morning' };
    $('[data-q-shelf]').innerHTML = qList.map(id => `<div>${art(id)}</div>`).join('');
    $('[data-q-list]').innerHTML = qList.map(id => `<li><div><em>${P[id].name}</em><span>${when[id]} · ${P[id].ben}</span></div><b>${m0(P[id].price)}</b></li>`).join('');
    const was = qList.reduce((s, id) => s + P[id].price, 0), rate = qList.length >= 3 ? .15 : .10;
    $('[data-q-was]').textContent = m0(was); $('[data-q-now]').textContent = money(was * (1 - rate));
    $('[data-q-add]').textContent = `Add my ritual · save ${rate * 100}%`;
    go(4);
  }
  $('[data-q-add]').addEventListener('click', () => addMany(qList));
  $('[data-q-restart]').addEventListener('click', () => { $$('.qopts button', qc).forEach(b => b.classList.remove('is-on')); go(1); });

  /* ---------------- reviews ---------------- */
  const R = [
    { n: 'Amara O.', l: 'Perth, WA', a: '../img/a4.jpg', s: 'Sensitive skin', t: 'No sting. Not even once.', b: 'Vitamin C always burned my skin. This one doesn\'t, and my dark marks are actually fading.', p: 'serum' },
    { n: 'Sophie M.', l: 'Bondi, NSW', a: '../img/a1.jpg', s: 'Dry skin', t: 'My skin finally doesn\'t feel tight', b: 'Two weeks with the Barrier Cloud and my makeup sits properly again. The texture is gorgeous.', p: 'cream' },
    { n: 'Jacqui L.', l: 'Noosa, QLD', a: '../img/a3.jpg', s: 'Mature skin', t: 'People keep asking what I\'m doing', b: 'At 52 I didn\'t expect much. The night oil has softened my lines and I glow again.', p: 'oil' },
    { n: 'Priya K.', l: 'Melbourne, VIC', a: '../img/a2.jpg', s: 'Oily skin', t: 'Pores look half the size', b: 'Niacinamide plus the gel cleanser is my combo now. Fewer breakouts and no shine by 2pm.', p: 'clarify' },
    { n: 'Hannah R.', l: 'Adelaide, SA', a: '../img/a5.jpg', s: 'Oily skin', t: 'Best SPF I\'ve ever used', b: 'No white cast, no pilling under makeup, no stinging eyes at the beach. Third tube already.', p: 'spf' },
    { n: 'Mia T.', l: 'Hobart, TAS', a: '../img/a6.jpg', s: 'Sensitive skin', t: 'Calmed my redness in a week', b: 'I have rosacea and the cleanser is so gentle. The quiz nailed my routine first go.', p: 'cleanser' },
    { n: 'Lauren P.', l: 'Canberra, ACT', a: '../img/a3.jpg', s: 'Dry skin', t: 'Worth every cent', b: 'Built a 3-step ritual and the 15% off made it easy to try everything. Not going back.', p: 'mask' },
    { n: 'Grace W.', l: 'Darwin, NT', a: '../img/a1.jpg', s: 'Mature skin', t: 'Glowing at 47', b: 'The serum and SPF together have evened out years of sun damage. My skin looks lit from within.', p: 'serum' },
    { n: 'Chloe B.', l: 'Brisbane, QLD', a: '../img/a2.jpg', s: 'Dry skin', t: 'Dewy, never greasy', b: 'The toner is so light, my skin looks dewy not oily. Love that it\'s made here in Australia.', p: 'toner' }
  ];
  $('#revs').innerHTML = R.map(r => `<article class="rc rv" data-skin="${r.s}"><div class="rc__top"><span class="stars">★★★★★</span><span class="rc__v"><svg><use href="#i-check"/></svg>Verified buyer</span></div><h3>“${r.t}”</h3><p>${r.b}</p>
    <div class="rc__who"><img src="${r.a}" alt="" loading="lazy"><div><b>${r.n}</b><span>${r.l} · ${r.s}</span></div></div>
    <div class="rc__prod">${th(r.p)}<span>${P[r.p].name}</span><button data-add="${r.p}">Add · ${m0(P[r.p].price)}</button></div></article>`).join('');
  $$('[data-rf]').forEach(c => c.addEventListener('click', () => {
    $$('[data-rf]').forEach(x => x.classList.toggle('is-on', x === c));
    let shown = 0;
    $$('.rc').forEach(r => { const ok = c.dataset.rf === 'all' ? shown < 6 : r.dataset.skin === c.dataset.rf; r.classList.toggle('is-hidden', !ok); if (ok) { shown++; r.classList.add('in'); } });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));
  $$('.rc').forEach((r, i) => r.classList.toggle('is-hidden', i >= 6));

  /* ---------------- UGC ---------------- */
  const U = [['apply', 'serum', '@sunnysideskin'], ['texture', 'cream', '@mia.glows'], ['spa', 'cleanser', '@byronbaybeauty'], ['a5', 'spf', '@hannah.outdoors'], ['apply-serum', 'clarify', '@priyaskin'], ['ritual', 'oil', '@nightritual'], ['glow-face', 'serum', '@citrus.girl'], ['toner', 'toner', '@dewdropdaily']];
  const ug = U.map(u => `<div class="ug"><img src="../img/${u[0]}.jpg" alt="" loading="lazy"><span class="ug__u">${u[2]}</span><div class="ug__s"><span>${P[u[1]].name}</span><button data-add="${u[1]}">+ ${m0(P[u[1]].price)}</button></div></div>`).join('');
  $('#ugc').innerHTML = ug + ug;

  /* ---------------- signup + popup ---------------- */
  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); $$('input,button', f).forEach(x => x.hidden = true); $('.signup__ok', f).hidden = false; try { sessionStorage.setItem('emme3-pop', '1'); } catch (er) {} }));
  const pop = $('#pop'); let popShown = false;
  try { popShown = !!sessionStorage.getItem('emme3-pop'); } catch (e) {}
  function openPop() {
    if (popShown || document.body.classList.contains('lock') || document.body.classList.contains('cro-on')) return;
    popShown = true; try { sessionStorage.setItem('emme3-pop', '1'); } catch (e) {}
    pop.classList.add('is-open'); pop.setAttribute('aria-hidden', 'false');
  }
  function closePop() { pop.classList.remove('is-open'); pop.setAttribute('aria-hidden', 'true'); }
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  setTimeout(openPop, 45000);
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8 && desk() && performance.now() > 15000) openPop(); });

  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }

  /* ---------------- announcement + cutoff ---------------- */
  (() => { const ps = $$('.ann__t p'); let i = 0; setInterval(() => { const a = ps[i]; a.classList.remove('is-on'); a.classList.add('is-out'); setTimeout(() => a.classList.remove('is-out'), 800); i = (i + 1) % ps.length; ps[i].classList.add('is-on'); }, 4200); })();
  const cut = $('[data-cutoff]');
  const tickCut = () => { const n = new Date(), c = new Date(n); c.setHours(14, 0, 0, 0); let d = c - n; if (d <= 0) { cut.parentElement.innerHTML = '<svg><use href="#i-truck"/></svg>Order now, ships <b>tomorrow morning</b>'; return; } const h = Math.floor(d / 36e5), m = Math.floor(d % 36e5 / 6e4); cut.textContent = `${h}h ${m}m`; };
  tickCut(); const cutI = setInterval(() => { if (!document.contains(cut)) return clearInterval(cutI); tickCut(); }, 30000);

  /* ---------------- CRO notes ---------------- */
  $$('[data-cro]').forEach((s, i) => { const n = document.createElement('div'); n.className = 'cro-note'; n.innerHTML = `<div><b><svg><use href="#i-bulb"/></svg>${String(i + 1).padStart(2, '0')} · Why this section is here</b>${s.dataset.cro}</div>`; s.prepend(n); });
  const ct = $('#croToggle');
  ct.addEventListener('click', () => { const on = document.body.classList.toggle('cro-on'); ct.setAttribute('aria-pressed', on); $('span', ct).textContent = on ? 'Hide CRO notes' : 'Why this layout?'; if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 100); });

  /* ---------------- header + mobile bar ---------------- */
  const hdr = $('#hdr'), mbar = $('#mbar'), hero = $('.hero'), fin = $('.fin'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-scrolled', y > 30);
    if (y > 700 && y > lastY + 2 && !document.body.classList.contains('lock')) hdr.classList.add('is-hidden');
    if (y < lastY - 2 || y < 700) hdr.classList.remove('is-hidden');
    lastY = y;
    mbar.classList.toggle('is-on', hero.getBoundingClientRect().bottom < 0 && fin.getBoundingClientRect().top > innerHeight * .6);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------- reveals + counters ---------------- */
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const to = +el.dataset.countTo, from = +(el.dataset.from || 0), t0 = performance.now(), dur = reduce ? 1 : 1800;
    const f = t => { const k = Math.min((t - t0) / dur, 1), v = from + (to - from) * (1 - Math.pow(1 - k, 4)); el.textContent = to >= 10000 ? Math.round(v).toLocaleString('en-AU') : String(Math.round(v)); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.dataset.countTo && !e.target.closest('.kk__over')) countUp(e.target);
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('.rv, [data-count-to], .bars').forEach(el => io.observe(el));

  /* ---------------- cursor + magnetic ---------------- */
  if (fine && !reduce) {
    document.documentElement.classList.add('has-cursor');
    const cur = $('.cursor'), dot = $('span', cur), lab = $('b', cur);
    let x = innerWidth / 2, y = innerHeight / 2, lx = x, ly = y;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
    (function loop() { lx += (x - lx) * .2; ly += (y - ly) * .2; dot.style.left = x + 'px'; dot.style.top = y + 'px'; lab.style.left = lx + 'px'; lab.style.top = ly + 'px'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      const l = e.target.closest('[data-cursor]'), h = e.target.closest('a,button,input,label,summary');
      cur.classList.toggle('is-label', !!l && !h); if (l) lab.textContent = l.dataset.cursor;
      cur.classList.toggle('is-hover', !!h);
    });
    document.addEventListener('click', e => { const s = e.target.closest('.pc__stage'); if (s && !e.target.closest('button')) addToCart(s.closest('.pc').dataset.id); });
  }

  /* ---------------- hero dust (canvas) ---------------- */
  const cv = $('#dust');
  if (cv && !reduce) {
    const cx = cv.getContext('2d'); let W, H, ps = [], on = true;
    const size = () => { const r = Math.min(devicePixelRatio, 2); W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0); };
    size(); addEventListener('resize', size);
    const N = innerWidth < 640 ? 34 : 70;
    for (let i = 0; i < N; i++) ps.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .3, v: Math.random() * .35 + .08, d: Math.random() * Math.PI * 2, a: Math.random() * .6 + .2 });
    new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(hero);
    (function loop(t) {
      if (on) {
        cx.clearRect(0, 0, W, H);
        ps.forEach(p => {
          p.y -= p.v; p.x += Math.sin(t / 2000 + p.d) * .25; if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
          const a = p.a * (.55 + .45 * Math.sin(t / 700 + p.d));
          cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fillStyle = `rgba(242,200,133,${a})`; cx.shadowBlur = 8; cx.shadowColor = 'rgba(232,137,58,.8)'; cx.fill();
        });
      }
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------------- smooth scroll + GSAP ---------------- */
  addEventListener('load', () => {
    const G = window.gsap, ST = window.ScrollTrigger;
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ lerp: .1, smoothWheel: true });
      if (G && ST) { lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
      else (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const id = a.getAttribute('href'); if (id.length < 2 && id !== '#') return;
      const el = id === '#' || id === '#top' ? document.body : $(id); if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el === document.body ? 0 : el, { offset: -10, duration: 1.4 }); else el.scrollIntoView({ behavior: 'smooth' });
    });
    if (!G || !ST || reduce) { $$('.kk__media').forEach(m => m.style.clipPath = 'none'); countUp($('.kk__big [data-count-to]')); return; }
    G.registerPlugin(ST);

    /* hero intro */
    const d = introDelay;
    G.from('.hero__h .ln>span', { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: .12, delay: d });
    G.from('.hero .eyebrow, .hero__p, .hero__cta, .hero__proof', { opacity: 0, y: 24, duration: 1.1, ease: 'expo.out', stagger: .08, delay: d + .35 });
    G.from('.hero__btl', { opacity: 0, yPercent: 18, scale: .86, duration: 1.8, ease: 'expo.out', delay: d + .1 });
    G.from('.hero__ring', { opacity: 0, scale: .7, duration: 2, ease: 'expo.out', delay: d + .2 });
    G.from('.hero__spec', { opacity: 0, scale: .6, duration: 1, ease: 'back.out(1.6)', stagger: .12, delay: d + .8 });
    G.from('.hero__buy', { opacity: 0, x: 40, duration: 1.3, ease: 'expo.out', delay: d + .6 });
    G.from('.hero__foot', { opacity: 0, duration: 1, delay: d + 1 });

    /* hero scroll parallax */
    G.to('.hero__word', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.hero__stage', { y: 120, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.hero__copy', { y: -60, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '20% top', end: 'bottom top', scrub: true } });

    /* hero mouse */
    if (fine) {
      const bx = G.quickTo('.hero__btl', 'x', { duration: 1.2, ease: 'power3' }), br = G.quickTo('.hero__btl', 'rotation', { duration: 1.2, ease: 'power3' });
      const sp = $$('.hero__spec').map((el, i) => [G.quickTo(el, 'x', { duration: 1.4, ease: 'power3' }), G.quickTo(el, 'y', { duration: 1.4, ease: 'power3' }), (i + 1) * 10]);
      hero.addEventListener('mousemove', e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; bx(nx * 30); br(nx * 5); sp.forEach(s => { s[0](nx * -s[2]); s[1](ny * -s[2]); }); });
      $$('.mag').forEach(b => { const mx = G.quickTo(b, 'x', { duration: .6, ease: 'power3' }), my = G.quickTo(b, 'y', { duration: .6, ease: 'power3' }); b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .25); my((e.clientY - r.top - r.height / 2) * .35); }); b.addEventListener('mouseleave', () => { mx(0); my(0); }); });
    }

    const mm = G.matchMedia();
    mm.add('(min-width:1021px)', () => {
      /* horizontal collection */
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.col', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: s => { $('[data-col-prog]').style.transform = `scaleX(${s.progress})`; } } });
      /* kakadu reveal */
      const tl = G.timeline({ scrollTrigger: { trigger: '.kk__pin', start: 'top top', end: '+=140%', pin: true, scrub: 1 } });
      tl.to('.kk__media', { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 })
        .to('.kk__media img', { scale: 1, ease: 'none', duration: 1 }, 0)
        .from('.kk__over > *', { opacity: 0, y: 60, stagger: .12, duration: .5 }, .45)
        .call(() => countUp($('.kk__big [data-count-to]')), null, .6)
        .to({}, { duration: .4 });
    });
    mm.add('(max-width:1020px)', () => {
      G.set('.kk__media', { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
      G.fromTo('.kk__media img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.kk__pin', start: 'top bottom', end: 'bottom top', scrub: true } });
      ST.create({ trigger: '.kk__over', start: 'top 70%', once: true, onEnter: () => countUp($('.kk__big [data-count-to]')) });
    });
    /* founder parallax */
    G.fromTo('.fd__img img', { yPercent: -8 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.fd__img', start: 'top bottom', end: 'bottom top', scrub: true } });
    G.from('.fin__h', { yPercent: 30, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.fin', start: 'top 70%' } });
    setTimeout(() => ST.refresh(), 400);
  });
})();
