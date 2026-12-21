/* =========================================================
   EMMÉ — CRO homepage concept v2
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const m0 = n => '$' + (Math.round(n * 100) % 100 ? n.toFixed(2) : n.toFixed(0));
  const FREE_SHIP = 79, FREE_GIFT = 120;
  const fine = matchMedia('(pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    const brand = (y, s = 18) => t(y, s, 'EMMÉ', `font-family="Instrument Serif, Georgia, serif" letter-spacing="${s * .18}"`);
    const sm = (y, str, s = 6.4, ls = 1.6) => t(y, s, str, `font-family="Geist, Inter, sans-serif" font-weight="600" letter-spacing="${ls}"`);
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
        ${o.big ? t(250, 26, o.big, 'font-family="Instrument Serif, Georgia, serif" font-style="italic"') : ''}${sm(300, ml, 5.6, 1.4)}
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
    serum:    { name: 'Kakadu C Glow Serum', size: '30 ml', price: 64, cat: 'serum', bg: '#F6C99A', rate: 4.9, revs: 1204, badge: ['No.1 Bestseller', 'ink'], ben: 'Fades dark spots & dullness, no sting', concerns: ['dull', 'age'], tags: 'vitamin c kakadu brightening glow pigmentation serum', look: ['dropper', { glass: '#B8662A', liquid: '#6E2A0B', cap: '#C9A15E', bulb: '#2A1A14', name: 'Kakadu C', sub: 'Glow Serum', no: '01' }] },
    cream:    { name: 'Barrier Cloud Cream', size: '50 ml', price: 58, cat: 'moist', bg: '#EAD9C7', rate: 4.8, revs: 812, badge: ['Cult favourite', 'white'], ben: '72-hour hydration, calms redness', concerns: ['dry', 'sens', 'age'], tags: 'moisturiser cream ceramides sensitive dry', look: ['jar', { glass: '#F3ECE3', cap: '#D2692F', label: '#2B1020', ink: '#F4EEE6', name: 'Barrier', sub: 'Cloud Cream', ml: '50 ML', no: '02' }] },
    cleanser: { name: 'Gentle Gel Cleanser', size: '150 ml', price: 36, cat: 'cleanse', bg: '#CFE0D6', rate: 4.8, revs: 640, ben: 'Clean skin, never tight', concerns: ['breakout', 'sens', 'dry'], tags: 'cleanser face wash sensitive gentle gel', look: ['tube', { glass: '#EEF3EE', cap: '#2E4A3E', name: 'Gentle Gel', sub: 'Cleanser', ml: '150 ML', no: '03' }] },
    spf:      { name: 'Daily Shield SPF 50+', size: '75 ml', price: 42, cat: 'spf', bg: '#F3D58A', rate: 4.8, revs: 955, badge: ['Aussie summer', 'white'], ben: 'Invisible. No white cast, no pilling', concerns: ['dull', 'age', 'sens', 'breakout'], tags: 'spf sunscreen sun protection uv 50', look: ['tube', { glass: '#F7E7B2', cap: '#D2692F', name: 'Daily Shield', sub: 'Sunscreen', ml: '75 ML', no: '04', big: 'SPF 50+' }] },
    clarify:  { name: 'Clear Skin Niacinamide', size: '30 ml', price: 52, cat: 'serum', bg: '#D9E4F2', rate: 4.7, revs: 522, ben: 'Smaller-looking pores, fewer breakouts', concerns: ['breakout', 'dull'], tags: 'niacinamide pores acne breakouts oily serum', look: ['dropper', { glass: '#C5D6E8', liquid: '#7FA6CF', cap: '#F4F6F8', bulb: '#F4F6F8', name: 'Clear Skin', sub: 'Niacinamide', no: '05' }] },
    toner:    { name: 'Dew Drop Toner', size: '120 ml', price: 38, cat: 'cleanse', bg: '#E7D3E6', rate: 4.7, revs: 410, ben: 'Plumps with 3 types of hyaluronic acid', concerns: ['dry', 'dull', 'sens'], tags: 'toner essence hyaluronic hydration', look: ['pump', { glass: '#EBCFE0', liquid: '#C98FB5', cap: '#3A1426', name: 'Dew Drop', sub: 'Toner', ml: '120 ML', no: '06' }] },
    oil:      { name: 'Bakuchiol Night Oil', size: '30 ml', price: 72, cat: 'serum', bg: '#3A1426', dark: true, rate: 4.7, revs: 388, badge: ['New', 'ochre'], ben: 'Gentle retinol alternative for fine lines', concerns: ['age', 'dry'], tags: 'bakuchiol retinol alternative anti ageing night oil', look: ['dropper', { glass: '#4A1C33', liquid: '#14050B', cap: '#C9A15E', bulb: '#14050B', label: '#E9C9A8', name: 'Bakuchiol', sub: 'Night Oil', no: '07' }] },
    mask:     { name: 'Overnight Recovery Mask', size: '75 ml', price: 54, was: 62, cat: 'moist', bg: '#F3D0C4', rate: 4.8, revs: 296, badge: ['Save $8', 'ochre'], ben: 'Wake up to calm, bouncy skin', concerns: ['dry', 'sens', 'dull'], tags: 'mask overnight sleeping recovery sensitive', look: ['jar', { glass: '#F2C6B8', cap: '#3A1426', name: 'Overnight', sub: 'Recovery Mask', ml: '75 ML', no: '08' }] },
    lip:      { name: 'Kakadu Lip Treatment', size: '15 ml', price: 19, cat: 'tool', bg: '#F6D5CC', rate: 4.8, revs: 340, ben: 'Overnight lip repair', concerns: [], tags: 'lip balm treatment', look: ['tube', { glass: '#E99A86', cap: '#C9A15E', name: 'Kakadu', sub: 'Lip Treatment', ml: '15 ML', no: '09' }] },
    guasha:   { name: 'Rose Quartz Gua Sha', size: 'Tool', price: 34, cat: 'tool', bg: '#EEDFD8', rate: 4.9, revs: 210, ben: 'Depuffs, boosts glow', concerns: [], tags: 'gua sha tool facial massage', img: '../img/guasha.jpg' },
    mini:     { name: 'Travel Discovery Kit', size: '4 minis', price: 29, cat: 'tool', bg: '#EEDFD8', rate: 4.9, revs: 618, ben: 'Try 4 bestsellers', concerns: [], tags: 'mini travel kit trial discovery gift', img: '../img/ritual.jpg' }
  };
  P.serum60 = { ...P.serum, size: '60 ml', price: 98, hidden: true };
  const GRID = ['serum', 'cream', 'cleanser', 'spf', 'clarify', 'toner', 'oil', 'mask'];
  const SKIN = id => P[id] && P[id].cat !== 'tool';
  const PAIRS = { serum: ['spf', 'cream', 'lip'], serum60: ['spf', 'cream', 'lip'], cream: ['serum', 'cleanser', 'mask'], cleanser: ['toner', 'cream', 'serum'], spf: ['serum', 'lip', 'cream'], clarify: ['cleanser', 'spf', 'toner'], toner: ['serum', 'cream'], oil: ['guasha', 'cream', 'mask'], mask: ['lip', 'oil'] };
  const art = id => P[id].look ? bottle(P[id].look[0], P[id].look[1]) : `<img src="${P[id].img}" alt="" loading="lazy">`;

  $$('[data-bottle]').forEach(el => { el.innerHTML = art(el.dataset.bottle); });
  $$('[data-bottle-row]').forEach(el => { el.innerHTML = el.dataset.bottleRow.split(',').map(art).join(''); });

  /* ---------------- preloader ---------------- */
  const pre = $('.preload');
  let introDelay = 0;
  if (pre && !document.documentElement.classList.contains('seen')) {
    introDelay = reduce ? 0 : 1.05;
    const n = $('[data-pl]'), t0 = performance.now(), dur = reduce ? 10 : 950;
    const tick = t => { const k = Math.min((t - t0) / dur, 1); n.textContent = Math.round(100 * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); else { pre.classList.add('is-done'); setTimeout(() => pre.remove(), 1000); } };
    requestAnimationFrame(tick);
    try { sessionStorage.setItem('emme-seen', '1'); } catch (e) {}
  } else if (pre) pre.remove();

  /* ---------------- bento grid ---------------- */
  const bento = $('#bento');
  const card = (id, i) => {
    const p = P[id];
    return `<article class="pc rv${i === 0 ? ' pc--feat' : ''}" data-id="${id}" data-cat="${p.cat}">
      <div class="pc__stage" style="--bg:${p.bg}" data-cursor="Add">
        <div class="pc__badges">${p.badge ? `<span class="badge badge--${p.badge[1]}">${p.badge[0]}</span>` : ''}</div>
        <span class="pc__num" style="${p.dark ? 'color:#F4EEE6' : ''}">Nº${p.look[1].no}</span>
        <div class="pc__btl">${art(id)}</div>
        <button class="pc__quick" data-add="${id}"><span>Quick add · ${m0(p.price)}</span><i><svg><use href="#i-plus"/></svg></i></button>
      </div>
      <div class="pc__body">
        <div class="pc__rate"><span class="stars">★★★★★</span> ${p.rate} (${p.revs.toLocaleString()})</div>
        <h3 class="pc__name">${p.name}</h3>
        <p class="pc__ben">${p.ben}</p>
        <div class="pc__foot"><span class="pc__price">${m0(p.price)}${p.was ? `<s>${m0(p.was)}</s>` : ''}</span><span class="pc__ap">or 4 × ${money(p.price / 4)} <span class="ap">afterpay</span></span></div>
        <button class="pc__add-m" data-add="${id}"><svg><use href="#i-plus"/></svg>Add to bag</button>
      </div>
    </article>`;
  };
  const quizTile = `<article class="pc pc--quiz rv" data-quiz-tile><div><p>Not sure which one is right for you?<small>3 questions. A routine made for your skin, with 15% off.</small></p></div><a href="#quiz" class="btn btn--paper">Take the skin quiz <svg><use href="#i-arrow"/></svg></a></article>`;
  bento.innerHTML = GRID.slice(0, 6).map(card).join('') + quizTile + GRID.slice(6).map((id, i) => card(id, i + 6)).join('');

  const tabs = $$('.tab');
  const feat = $('.pc--feat', bento);
  function filterGrid(fn, isAll) {
    $$('.pc[data-id]', bento).forEach(c => c.classList.toggle('is-hidden', !fn(c.dataset.id)));
    feat.classList.toggle('pc--feat', !!isAll);
  }
  function setTab(f) {
    tabs.forEach(x => { const on = x.dataset.filter === f; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
    clearConcern(false);
    filterGrid(id => f === 'all' || P[id].cat === f, f === 'all');
  }
  tabs.forEach(t => t.addEventListener('click', () => setTab(t.dataset.filter)));
  $$('[data-tabjump]').forEach(a => a.addEventListener('click', () => setTab(a.dataset.tabjump)));

  /* ---------------- concerns ---------------- */
  const CT = { dry: ['For dryness', 'Rich hydration and barrier repair, never greasy.'], dull: ['For dullness', 'Vitamin C plus daily SPF to fade spots and bring back glow.'], age: ['For fine lines', 'Gentle renewal that is safe for sensitive skin.'], breakout: ['For breakouts', 'Clear pores without stripping or over-drying.'], sens: ['For sensitivity', 'Calming, fragrance-free and dermatologist tested.'] };
  $$('[data-ccount]').forEach(e => { e.textContent = GRID.filter(id => P[id].concerns.includes(e.dataset.ccount)).length + ' products'; });
  const cbar = $('#cbar'), crows = $$('.crow');
  function clearConcern(reset = true) {
    crows.forEach(c => c.classList.remove('is-on')); cbar.hidden = true;
    if (reset) setTab('all');
  }
  crows.forEach(c => c.addEventListener('click', () => {
    const k = c.dataset.concern;
    crows.forEach(x => x.classList.toggle('is-on', x === c));
    tabs.forEach(x => { x.classList.remove('is-on'); x.setAttribute('aria-selected', false); });
    filterGrid(id => P[id].concerns.includes(k), false);
    $('[data-cb-t]').textContent = CT[k][0]; $('[data-cb-d]').textContent = CT[k][1];
    cbar.hidden = false; scrollTo($('#shop'));
  }));
  $('[data-cb-x]').addEventListener('click', () => clearConcern(true));
  // floating image on hover (desktop)
  const cf = $('.cfloat'), cfi = $('img', cf);
  if (fine) {
    let fx = 0, fy = 0, tx = 0, ty = 0, raf;
    const loop = () => { fx += (tx - fx) * .14; fy += (ty - fy) * .14; cf.style.translate = `${fx - 130}px ${fy - 165}px`; raf = requestAnimationFrame(loop); };
    $('.clist').addEventListener('mouseenter', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); cf.classList.add('is-on'); });
    $('.clist').addEventListener('mouseleave', () => { cf.classList.remove('is-on'); setTimeout(() => cancelAnimationFrame(raf), 500); });
    $('.clist').addEventListener('mousemove', e => { tx = e.clientX + 120; ty = e.clientY; });
    crows.forEach(c => c.addEventListener('mouseenter', () => { cfi.src = c.dataset.img; }));
  }

  /* ---------------- cart ---------------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('emme-cart2') || '[]').filter(l => P[l.id]); } catch (e) {}
  const save = () => { try { localStorage.setItem('emme-cart2', JSON.stringify(cart)); } catch (e) {} };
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
    const b = $('.cart-btn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    $$(`.pc__quick[data-add="${id}"], .pc__add-m[data-add="${id}"]`).forEach(x => {
      const h = x.innerHTML; x.classList.add('added'); x.innerHTML = x.matches('.pc__quick') ? '<span>Added to bag</span><i><svg><use href="#i-check"/></svg></i>' : '<svg><use href="#i-check"/></svg>Added';
      setTimeout(() => { x.classList.remove('added'); x.innerHTML = h; }, 1500);
    });
    if (!opts.stay) openCart();
  }
  const thumb = id => `<div class="ci__st" style="--bg:${P[id].bg}">${art(id)}</div>`;
  function render() {
    const t = totals(); const count = cart.reduce((s, l) => s + l.qty, 0);
    $$('[data-count]').forEach(e => { e.textContent = count; e.classList.toggle('has', count > 0); });
    $('[data-count-text]').textContent = count;
    cartEl.classList.toggle('is-empty', !cart.length);
    $('[data-empty]').hidden = !!cart.length;
    const gift = t.total >= FREE_GIFT ? `<li class="ci ci--gift">${thumb('toner')}<div class="ci__info"><p class="ci__name">Dew Drop mini</p><p class="ci__meta">30 ml · unlocked over $120</p></div><div class="ci__r"><span class="ci__p">$0</span></div></li>` : '';
    $('[data-items]').innerHTML = cart.map(l => {
      const p = P[l.id], line = p.price * l.qty, off = SKIN(l.id) && t.rate ? line * (1 - t.rate) : null;
      return `<li class="ci" data-line="${l.id}">${thumb(l.id)}<div class="ci__info"><p class="ci__name">${p.name}</p><p class="ci__meta">${p.size}</p>${off ? `<p class="ci__save">${t.rate * 100}% routine saving applied</p>` : ''}
        <div class="qty"><button aria-label="Decrease quantity" data-q="-1"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button aria-label="Increase quantity" data-q="1"><svg><use href="#i-plus"/></svg></button></div></div>
        <div class="ci__r"><span class="ci__p">${off ? money(off) + `<s>${money(line)}</s>` : money(line)}</span><button class="ci__rm" data-rm>Remove</button></div></li>`;
    }).join('') + gift;
    const nd = $('[data-nudge]');
    nd.hidden = !cart.length;
    nd.innerHTML = t.n === 0 ? '<svg><use href="#i-spark"/></svg><span>Add any 2 skincare products to save <b>10%</b></span>' : t.n === 1 ? '<svg><use href="#i-spark"/></svg><span>Add <b>1 more product</b> to save 10% on your routine</span>' : t.n === 2 ? '<svg><use href="#i-spark"/></svg><span>10% saving applied. Add <b>1 more</b> to save 15%</span>' : '<svg><use href="#i-check"/></svg><span>Full routine unlocked: <b>15% off</b> all your skincare</span>';
    $('[data-ship-fill]').style.width = Math.min(t.total / FREE_GIFT * 100, 100) + '%';
    $$('.ship__node').forEach(n => n.classList.toggle('is-on', t.total >= +n.dataset.node));
    $('[data-ship-msg]').innerHTML = t.total < FREE_SHIP ? `You're <b>${money(FREE_SHIP - t.total)}</b> away from free express shipping` : t.total < FREE_GIFT ? `Free shipping unlocked ✓ Spend <b>${money(FREE_GIFT - t.total)}</b> more for a free mini` : '<b>Free shipping + free mini unlocked</b> ✺';
    $('[data-disc-row]').hidden = !t.disc; $('[data-disc]').textContent = '-' + money(t.disc);
    $('[data-shipping]').textContent = t.total >= FREE_SHIP ? 'Free express' : 'Calculated at checkout';
    $('[data-subtotal]').textContent = money(t.total); $('[data-subtotal2]').textContent = money(t.total);
    // upsells
    const have = new Set(cart.map(l => l.id)); if (have.has('serum60')) have.add('serum');
    let ups = []; cart.forEach(l => (PAIRS[l.id] || []).forEach(i => ups.push(i)));
    ups = [...new Set(ups.concat(['serum', 'spf', 'lip', 'guasha', 'mini', 'cream']))].filter(i => !have.has(i)).slice(0, 6);
    $('[data-ups-wrap]').hidden = !cart.length || !ups.length;
    $('[data-ups]').innerHTML = ups.map(id => {
      const tag = SKIN(id) && t.n < 3 ? (t.n <= 1 ? 'Unlocks 10%' : 'Unlocks 15%') : (id === 'lip' ? 'Under $20' : '');
      return `<div class="up"><div class="up__st" style="--bg:${P[id].bg}">${tag ? `<span class="up__tag">${tag}</span>` : ''}${art(id)}</div><b>${P[id].name}</b><div class="up__f"><span>${m0(P[id].price)}</span><button data-add="${id}" aria-label="Add ${P[id].name}">+ Add</button></div></div>`;
    }).join('');
  }
  cartEl.addEventListener('click', e => {
    const li = e.target.closest('[data-line]'), q = e.target.closest('[data-q]');
    if (li && q) { const l = cart.find(x => x.id === li.dataset.line); l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); save(); render(); }
    if (li && e.target.closest('[data-rm]')) { cart = cart.filter(x => x.id !== li.dataset.line); save(); render(); }
  });
  $('[data-ups-prev]').addEventListener('click', () => $('[data-ups]').scrollBy({ left: -200 }));
  $('[data-ups-next]').addEventListener('click', () => $('[data-ups]').scrollBy({ left: 200 }));
  $('[data-gift]').addEventListener('change', e => { $('[data-gift-note]').hidden = !e.target.checked; });
  $('[data-checkout]').addEventListener('click', () => toast('Concept only: this goes to Shopify checkout'));
  $$('.exp').forEach(b => b.addEventListener('click', () => toast('Concept only: express checkout on the live store')));

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    if (b.tagName === 'A') e.preventDefault();
    const inCart = !!b.closest('.cart');
    if (b.closest('.search')) closeAll(true);
    addToCart(b.dataset.add, { stay: inCart });
    if (inCart) toast(`${P[b.dataset.add].name} added ✓`);
  });

  /* ---------------- overlays ---------------- */
  let lastFocus = null;
  function openCart() { closeAll(true); lastFocus = document.activeElement; document.body.classList.add('cart-open', 'lock'); cartEl.setAttribute('aria-hidden', 'false'); setTimeout(() => $('.cart__head .icon-btn').focus({ preventScroll: true }), 60); }
  function openPanel(n) {
    if (n === 'cart') return openCart();
    closeAll(true); lastFocus = document.activeElement;
    document.body.classList.add(n + '-open', 'lock'); $('#' + n).setAttribute('aria-hidden', 'false');
    if (n === 'search') setTimeout(() => $('[data-search]').focus(), 350);
  }
  function closeAll(keep) {
    const was = /(cart|menu|search)-open/.test(document.body.className);
    document.body.classList.remove('cart-open', 'menu-open', 'search-open', 'lock');
    ['cart', 'menu', 'search'].forEach(n => $('#' + n).setAttribute('aria-hidden', 'true'));
    closePop();
    if (was && !keep && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', () => openPanel(b.dataset.open)));
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* ---------------- search ---------------- */
  const sIn = $('[data-search]'), sRes = $('[data-search-res]');
  function doSearch(q) {
    q = q.trim().toLowerCase(); if (!q) { sRes.innerHTML = ''; return; }
    const hits = Object.keys(P).filter(id => !P[id].hidden && (P[id].name + ' ' + P[id].tags + ' ' + P[id].ben).toLowerCase().includes(q));
    sRes.innerHTML = hits.length ? hits.map(id => `<div class="up"><div class="up__st" style="--bg:${P[id].bg}">${art(id)}</div><b>${P[id].name}</b><div class="up__f"><span>${m0(P[id].price)}</span><button data-add="${id}">+ Add</button></div></div>`).join('') : `<p class="search__none">No results for "${q.replace(/</g, '&lt;')}". Try <b>vitamin c</b> or take the skin quiz.</p>`;
  }
  sIn.addEventListener('input', () => doSearch(sIn.value));
  $$('[data-term]').forEach(b => b.addEventListener('click', () => { sIn.value = b.dataset.term; doSearch(b.dataset.term); }));

  /* ---------------- quiz ---------------- */
  const qc = $('#qcard'), ans = {}, steps = $$('.qstep', qc), back = $('[data-q-back]'); let cur = 1, qList = [];
  const go = n => { cur = n; steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n)); $('.qbar i').style.width = Math.min(n, 3) / 3 * 100 + '%'; $('[data-q-step]').textContent = '0' + Math.min(n, 3); back.hidden = n === 1 || n === 4; };
  steps.forEach(s => $$('.qopts button', s).forEach(b => b.addEventListener('click', () => {
    $$('.qopts button', s).forEach(x => x.classList.toggle('is-on', x === b)); ans[s.dataset.step] = b.dataset.val;
    setTimeout(() => +s.dataset.step < 3 ? go(+s.dataset.step + 1) : showResult(), 280);
  })));
  back.addEventListener('click', () => go(cur - 1));
  function showResult() {
    const type = ans[1], goal = ans[2], n = +ans[3];
    const treat = { glow: 'serum', hydrate: 'toner', age: 'oil', clear: 'clarify' }[goal];
    qList = n === 2 ? ['cleanser', treat] : n === 3 ? ['cleanser', treat, type === 'oily' ? 'spf' : 'cream'] : ['cleanser', treat, 'cream', 'spf'];
    qList = [...new Set(qList)];
    const nm = { glow: 'Glow', hydrate: 'Plump', age: 'Renew', clear: 'Clarify' }, ty = { dry: 'dry', oily: 'oily', combo: 'combination', sens: 'sensitive' };
    $('[data-q-title]').innerHTML = `Your <i>${nm[goal]}</i> routine for ${ty[type]} skin`;
    const when = { cleanser: 'AM + PM', toner: 'AM + PM', serum: 'AM', clarify: 'AM + PM', oil: 'PM', cream: 'AM + PM', spf: 'Every morning' };
    $('[data-q-shelf]').innerHTML = qList.map(id => `<div>${art(id)}</div>`).join('');
    $('[data-q-list]').innerHTML = qList.map(id => `<li><div><em>${P[id].name}</em><span>${when[id]} · ${P[id].ben}</span></div><b>${m0(P[id].price)}</b></li>`).join('');
    const was = qList.reduce((s, id) => s + P[id].price, 0), rate = qList.length >= 3 ? .15 : .10;
    $('[data-q-was]').textContent = m0(was); $('[data-q-now]').textContent = money(was * (1 - rate));
    $('[data-q-add]').textContent = `Add my routine · save ${rate * 100}%`;
    go(4);
  }
  $('[data-q-add]').addEventListener('click', () => { qList.forEach(id => { if (!cart.find(l => l.id === id)) addToCart(id, { silent: true }); }); render(); openCart(); });
  $('[data-q-restart]').addEventListener('click', () => { $$('.qopts button', qc).forEach(b => b.classList.remove('is-on')); go(1); });

  /* ---------------- spotlight ---------------- */
  let spot = 'serum';
  $$('.sizes button').forEach(b => b.addEventListener('click', () => {
    $$('.sizes button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    spot = b.dataset.size; const pr = P[spot].price;
    $('[data-spot-p]').textContent = '$' + pr; $('[data-spot-ap]').textContent = money(pr / 4);
  }));
  $('[data-spot-add]').addEventListener('click', () => addToCart(spot));

  /* ---------------- shelf builder ---------------- */
  const picks = $('#picks'), slots = $('#slots'), chosen = [];
  picks.innerHTML = GRID.map(id => `<button class="pick" data-pick="${id}" aria-pressed="false"><div class="pick__st" style="--bg:${P[id].bg}">${art(id)}</div><b>${P[id].name}</b><span>${m0(P[id].price)}</span></button>`).join('');
  function renderShelf() {
    const n = chosen.length, was = chosen.reduce((s, id) => s + P[id].price, 0), rate = n >= 3 ? .15 : n === 2 ? .10 : 0;
    const total = Math.max(4, n);
    slots.style.gridTemplateColumns = `repeat(${total},1fr)`;
    slots.innerHTML = Array.from({ length: total }, (_, i) => chosen[i] ? `<div class="slot"><div>${art(chosen[i])}</div><button aria-label="Remove" data-unpick="${chosen[i]}">×</button></div>` : '<div class="slot slot--empty"></div>').join('');
    $('[data-meter]').style.width = Math.min(n / 3, 1) * 100 + '%';
    $('[data-s-was]').textContent = rate ? m0(was) : '';
    $('[data-s-now]').textContent = money(was * (1 - rate));
    $('[data-s-msg]').textContent = n === 0 ? 'Pick 2 products to unlock 10% off' : n === 1 ? 'Add 1 more to unlock 10% off' : n === 2 ? '10% off unlocked · add 1 more for 15% + free shipping' : `15% off + free shipping unlocked · you save ${money(was * .15)}`;
    $('[data-s-add]').disabled = n < 2;
    $$('.pick').forEach(p => { const on = chosen.includes(p.dataset.pick); p.classList.toggle('is-on', on); p.setAttribute('aria-pressed', on); });
  }
  picks.addEventListener('click', e => { const p = e.target.closest('[data-pick]'); if (!p) return; const id = p.dataset.pick, i = chosen.indexOf(id); i > -1 ? chosen.splice(i, 1) : chosen.push(id); renderShelf(); });
  slots.addEventListener('click', e => { const u = e.target.closest('[data-unpick]'); if (!u) return; chosen.splice(chosen.indexOf(u.dataset.unpick), 1); renderShelf(); });
  $('[data-s-add]').addEventListener('click', () => { chosen.forEach(id => { if (!cart.find(l => l.id === id)) addToCart(id, { silent: true }); }); render(); openCart(); });
  renderShelf();

  /* ---------------- reviews wall ---------------- */
  const R = [
    { n: 'Sophie M.', l: 'Bondi, NSW', a: '../img/a1.jpg', s: 'Dry skin', t: "My skin finally doesn't feel tight", b: 'Two weeks with the Barrier Cloud and my makeup sits properly again. The texture is gorgeous.', p: 'cream' },
    { n: 'Priya K.', l: 'Melbourne, VIC', a: '../img/a2.jpg', s: 'Oily skin', t: 'Pores look half the size', b: 'Niacinamide plus the gel cleanser is my combo now. Fewer breakouts and no shine by 2pm.', p: 'clarify' },
    { n: 'Jacqui L.', l: 'Noosa, QLD', a: '../img/a3.jpg', s: 'Mature skin', t: "People keep asking what I'm doing", b: "At 52 I didn't expect much. The night oil has softened my lines and I glow again.", p: 'oil' },
    { n: 'Amara O.', l: 'Perth, WA', a: '../img/a4.jpg', s: 'Sensitive skin', t: 'No sting. Not even once.', b: 'Vitamin C always burned my skin. This one doesn\'t, and my dark marks are fading.', p: 'serum' },
    { n: 'Hannah R.', l: 'Adelaide, SA', a: '../img/a5.jpg', s: 'Combination', t: "Best SPF I've ever used", b: 'No white cast, no pilling under makeup, no stinging eyes at the beach. Third tube already.', p: 'spf' },
    { n: 'Mia T.', l: 'Hobart, TAS', a: '../img/a6.jpg', s: 'Sensitive skin', t: 'Calmed my redness in a week', b: 'I have rosacea and the cleanser and cream are so gentle. The quiz nailed my routine.', p: 'cleanser' },
    { n: 'Chloe B.', l: 'Brisbane, QLD', a: '../img/a2.jpg', s: 'Oily skin', t: 'Glow without the grease', b: "The toner is so light, my skin looks dewy not oily. Love that it's Aussie made.", p: 'toner' },
    { n: 'Lauren P.', l: 'Canberra, ACT', a: '../img/a3.jpg', s: 'Dry skin', t: 'Worth every cent', b: "Built a 3-product shelf, the 15% off made it easy to try everything. Not going back.", p: 'mask' }
  ];
  const rc = r => `<article class="rc"><div class="rc__top"><span class="stars">★★★★★</span><span class="rc__v"><svg><use href="#i-check"/></svg>Verified buyer</span></div><h3>${r.t}</h3><p>${r.b}</p>
    <div class="rc__who"><img src="${r.a}" alt="" loading="lazy"><div><b>${r.n}</b><span>${r.l} · ${r.s}</span></div></div>
    <div class="rc__prod"><div class="mini" style="--bg:${P[r.p].bg}">${art(r.p)}</div><span>${P[r.p].name}</span><button data-add="${r.p}">Add · ${m0(P[r.p].price)}</button></div></article>`;
  $$('.rwall__row').forEach((row, i) => { const set = R.slice(i * 4, i * 4 + 4).map(rc).join(''); row.innerHTML = set + set + set; });

  /* ---------------- signup + popup ---------------- */
  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); $$('input,button', f).forEach(x => x.hidden = true); $('.signup__ok', f).hidden = false; try { sessionStorage.setItem('emme-pop', '1'); } catch (er) {} }));
  const pop = $('#pop'); let popShown = false;
  try { popShown = !!sessionStorage.getItem('emme-pop'); } catch (e) {}
  function openPop() {
    if (popShown || document.body.classList.contains('lock') || document.body.classList.contains('cro-on')) return;
    popShown = true; try { sessionStorage.setItem('emme-pop', '1'); } catch (e) {}
    pop.classList.add('is-open'); pop.setAttribute('aria-hidden', 'false');
  }
  function closePop() { pop.classList.remove('is-open'); pop.setAttribute('aria-hidden', 'true'); }
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  setTimeout(openPop, 45000);
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8 && innerWidth > 1020 && performance.now() > 15000) openPop(); });

  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }

  /* ---------------- rotators ---------------- */
  const rotate = (els, ms, fit) => { let i = 0; const size = () => { if (fit) fit.style.width = els[i].offsetWidth + 'px'; }; size(); addEventListener('resize', size); setInterval(() => { const a = els[i]; a.classList.remove('is-on'); a.classList.add('is-out'); setTimeout(() => a.classList.remove('is-out'), 800); i = (i + 1) % els.length; els[i].classList.add('is-on'); size(); }, ms); };
  rotate($$('.announce__track p'), 4200);
  if (!reduce) { const rw = $('.rot'); document.fonts.ready.then(() => { rw.style.width = $('.rot__w.is-on').offsetWidth + 'px'; }); setTimeout(() => rotate($$('.rot__w'), 2400, rw), introDelay * 1000 + 1200); }

  /* ---------------- CRO notes ---------------- */
  $$('[data-cro]').forEach((s, i) => { const n = document.createElement('div'); n.className = 'cro-note'; n.innerHTML = `<b><svg><use href="#i-bulb"/></svg>${String(i + 1).padStart(2, '0')} · Why this is here</b>${s.dataset.cro}`; s.prepend(n); });
  const ct = $('#croToggle');
  ct.addEventListener('click', () => { const on = document.body.classList.toggle('cro-on'); ct.setAttribute('aria-pressed', on); $('span', ct).textContent = on ? 'Hide CRO notes' : 'Why this layout?'; if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 100); });

  /* ---------------- header + mobile bar ---------------- */
  const hdr = $('#hdr'), mbar = $('#mbar'), hero = $('.hero'), fin = $('.final'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-scrolled', y > 10);
    hdr.classList.toggle('is-hidden', y > 600 && y > lastY + 2 && !document.body.classList.contains('lock'));
    if (y < lastY - 2) hdr.classList.remove('is-hidden');
    lastY = y;
    mbar.classList.toggle('is-on', hero.getBoundingClientRect().bottom < 0 && fin.getBoundingClientRect().top > innerHeight);
    words();
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- manifesto word reveal ---------------- */
  const mani = $('[data-words]');
  (function split(el) {
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); } }); n.replaceWith(f); }
      else if (n.nodeType === 1 && n.tagName === 'I') split(n);
    });
  })(mani);
  const wEls = $$('.w, .pic', mani);
  function words() {
    if (reduce) return;
    const r = mani.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(Math.max((vh * .85 - r.top) / (r.height + vh * .35), 0), 1);
    const n = Math.round(p * wEls.length);
    wEls.forEach((w, i) => w.classList.toggle('on', i < n));
  }
  if (reduce) wEls.forEach(w => w.classList.add('on'));

  /* ---------------- inside the drop ---------------- */
  const dsteps = $$('.dstep'), big = $('[data-drop-big]'), dots = $$('.drop__dots li');
  const dio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const i = dsteps.indexOf(e.target);
    dsteps.forEach((d, j) => d.classList.toggle('is-on', j === i)); dots.forEach((d, j) => d.classList.toggle('is-on', j === i));
    big.style.opacity = 0; setTimeout(() => { big.innerHTML = e.target.dataset.big; big.style.opacity = 1; }, 200);
  }), { rootMargin: '-45% 0px -45% 0px' });
  dsteps.forEach(d => dio.observe(d));

  /* ---------------- reveals, counters, rings ---------------- */
  $$('.head, .crow, .tline, .buybox, .quiz__intro, .qcard, .shelf__stage, .pick, .rev__head, .founder__copy, .guar, .faq__l details, .final__in, .stats, .dstep h3').forEach(el => el.classList.add('rv'));
  $$('.results__img, .founder__img').forEach(el => el.classList.add('rv-img'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const el = e.target;
    const sib = [...el.parentElement.children].filter(c => c.classList.contains('rv'));
    el.style.transitionDelay = Math.min(Math.max(sib.indexOf(el), 0), 7) * 70 + 'ms';
    el.classList.add('in'); io.unobserve(el);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv, .rv-img').forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.countTo, t0 = performance.now();
    const st = t => { const k = Math.min((t - t0) / 1800, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString(); if (k < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st);
  }), { threshold: .6 });
  $$('[data-count-to]').forEach(el => cio.observe(el));
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .5 });
  $$('.ring').forEach(r => rio.observe(r));

  /* ---------------- hero parallax tilt ---------------- */
  const stage = $('.hero__stage');
  if (fine && !reduce) {
    let mx = 0, my = 0, cx = 0, cy = 0;
    const layers = $$('[data-depth]', stage), hb = $('.hero__bottle');
    stage.addEventListener('mousemove', e => { const r = stage.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
    stage.addEventListener('mouseleave', () => { mx = 0; my = 0; });
    (function loop() {
      cx += (mx - cx) * .07; cy += (my - cy) * .07;
      layers.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate(${cx * d * 26}px, ${cy * d * 22}px)`; });
      hb.style.transform = `translate(${cx * 26}px, ${cy * 22}px) rotate(${cx * 7}deg)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- custom cursor ---------------- */
  if (fine && !reduce) {
    const cu = $('.cursor'), lab = $('.cursor__label'); let x = -100, y = -100, ax = -100, ay = -100;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; cu.classList.add('is-on'); });
    document.addEventListener('mouseleave', () => cu.classList.remove('is-on'));
    (function loop() { ax += (x - ax) * .2; ay += (y - ay) * .2; cu.style.transform = `translate(${ax}px, ${ay}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      const t = e.target.closest('[data-cursor]');
      if (t && !e.target.closest('button:not([data-cursor]), a:not([data-cursor])')) { lab.textContent = t.dataset.cursor; cu.classList.add('is-big'); }
      else cu.classList.remove('is-big');
    });
    // clicking a product stage adds it
    bento.addEventListener('click', e => { const st = e.target.closest('.pc__stage'); if (st && !e.target.closest('button')) addToCart(st.closest('.pc').dataset.id); });
  }

  /* ---------------- smooth scroll + GSAP ---------------- */
  let lenis = null;
  function scrollTo(el) { if (lenis) lenis.scrollTo(el, { offset: -80 }); else el.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute('data-add')) return;
    const id = a.getAttribute('href'); const t = id === '#top' ? document.body : $(id); if (!t) return;
    e.preventDefault(); if (a.closest('.menu, .cart')) closeAll(true);
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : t, { offset: -80 }); else t.scrollIntoView({ behavior: 'smooth' });
  });

  render(); onScroll();

  addEventListener('load', () => {
    if (!reduce && window.Lenis) {
      lenis = new Lenis({ lerp: .1, smoothWheel: true });
      document.documentElement.classList.add('lenis');
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
      const sync = () => (document.body.classList.contains('lock') || pop.classList.contains('is-open')) ? lenis.stop() : lenis.start();
      const mo = new MutationObserver(sync); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); mo.observe(pop, { attributes: true, attributeFilter: ['class'] });
    }
    if (reduce || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);
    const d = introDelay;
    gsap.from('.hero__h .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: d });
    gsap.from('.proof, .hero__p, .hero__ctas, .hero__ticks', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: d + .3 });
    gsap.from('.hero__stage', { clipPath: 'inset(10% 6% 10% 6% round 36px)', duration: 1.6, ease: 'expo.out', delay: d });
    gsap.from('.hero__bottle', { yPercent: 25, opacity: 0, rotate: -8, duration: 1.6, ease: 'expo.out', delay: d + .2 });
    gsap.from('.float-chip, .buycard, .seal--hero', { scale: .7, opacity: 0, duration: 1, ease: 'back.out(1.6)', stagger: .1, delay: d + .6 });
    gsap.from('.hero__ghost', { xPercent: -20, opacity: 0, duration: 1.6, ease: 'expo.out', delay: d + .2 });
    gsap.to('.hero__ghost', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.results__img img', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.results', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.founder__img img', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.founder', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.ftr__word', { yPercent: 40, opacity: 0, ease: 'expo.out', duration: 1.4, scrollTrigger: { trigger: '.ftr', start: 'top 80%' } });
    gsap.to('.drop__bottle', { rotate: 6, yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.drop', start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
    });
  });
})();
