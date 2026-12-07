/* Good Boy Hunter Co. homepage demo */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const U = (id, q = 'w=400&h=320') => /^(blob:|data:|https?:)/.test(id) ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&${q}&q=75&crop=faces`;

  /* ---------------- hat catalogue ---------------- */
  const CAMO = {
    marsh: ['#7A6A48', '#4A3F2A', '#A08C62', '#2E2B1F'],
    timber: ['#5E5A44', '#3A3829', '#857C5B', '#22231A']
  };
  const STYLES = {
    retriever: { name: 'The Retriever Trucker', short: 'Trucker', price: 42, kind: 'trucker', cat: 'trucker', badge: 'Best seller', rating: 4.9, reviews: 812, life: '1530281700549-e82e7bf110d6', dog: '1518717758536-85ae29035b6d', bird: 'Mallard',
      colors: [{ n: 'Olive / Tan', front: '#4B5136', mesh: '#CDB892', bill: '#4B5136' }, { n: 'Blaze / Black', front: '#E2621B', mesh: '#24251F', bill: '#24251F' }, { n: 'Navy / Bone', front: '#1F2B44', mesh: '#EDE6D6', bill: '#1F2B44' }] },
    marsh: { name: 'The Marsh Rope Hat', short: 'Rope hat', price: 44, kind: 'rope', cat: 'rope', badge: 'New', rating: 4.9, reviews: 344, life: '1473448912268-2022ce9509d8', dog: '1592754862816-1a21a4ea2281', bird: 'Wood Duck',
      colors: [{ n: 'Khaki / Brown rope', front: '#CDB892', bill: '#CDB892', rope: '#5A3B22' }, { n: 'Loden / Blaze rope', front: '#3F4A36', bill: '#3F4A36', rope: '#E2621B' }, { n: 'Black / Gold rope', front: '#22231F', bill: '#22231F', rope: '#D4A84A' }] },
    upland: { name: 'The Upland Dad Cap', short: 'Dad cap', price: 38, kind: 'dad', cat: 'classic', rating: 4.8, reviews: 291, life: '1587300003388-59208cc962cb', dog: '1559190394-df5a28aab5c5', bird: 'Ruffed Grouse',
      colors: [{ n: 'Washed Charcoal', front: '#5E5C55', bill: '#5E5C55' }, { n: 'Field Tan', front: '#B89B6E', bill: '#B89B6E' }, { n: 'Moss', front: '#5D6B4A', bill: '#5D6B4A' }] },
    blind: { name: 'The Blind Camo Trucker', short: 'Camo', price: 46, kind: 'trucker', cat: 'trucker', badge: 'Limited run', rating: 4.9, reviews: 207, life: '1418065460487-3e41a6c84dc5', dog: '1544568100-847a948585b9', bird: 'Green-winged Teal',
      colors: [{ n: 'Marsh Camo / Brown', front: 'camo:marsh', mesh: '#4A3B2A', bill: 'camo:marsh' }, { n: 'Timber Camo / Olive', front: 'camo:timber', mesh: '#4B5136', bill: 'camo:timber' }] },
    blaze: { name: 'The Blaze Safety Cap', short: 'Blaze', price: 42, kind: 'trucker', cat: 'trucker', rating: 4.8, reviews: 176, life: '1500382017468-9049fed747ef', dog: '1612774412771-005ed8e861d2', bird: 'Pheasant',
      colors: [{ n: 'All Blaze', front: '#F06A1C', mesh: '#F06A1C', bill: '#F06A1C' }, { n: 'Blaze / Timber Camo', front: '#F06A1C', mesh: '#2B2B22', bill: 'camo:timber' }] },
    duckcamp: { name: 'The Duck Camp Corduroy', short: 'Corduroy', price: 48, kind: 'cord', cat: 'classic', badge: 'Gift pick', rating: 5.0, reviews: 158, life: '1478131143081-80f7f84ca84d', dog: '1612774412771-005ed8e861d2', bird: 'Pheasant',
      colors: [{ n: 'Rust', front: '#9A5A2E', bill: '#9A5A2E' }, { n: 'Loden', front: '#4B5136', bill: '#4B5136' }, { n: 'Bone', front: '#E3D8C2', bill: '#E3D8C2' }] },
    flyway: { name: 'The Flyway Mesh Trucker', short: 'Flyway', price: 42, kind: 'trucker', cat: 'trucker', rating: 4.9, reviews: 233, life: '1476231682828-37e571bc172f', dog: '1503256207526-0d5d80fa2f47', bird: 'Pintail',
      colors: [{ n: 'Teal / Bone', front: '#2F5D5A', mesh: '#EDE6D6', bill: '#2F5D5A' }, { n: 'Brown / Khaki', front: '#5A3B22', mesh: '#CDB892', bill: '#5A3B22' }] },
    timberline: { name: 'The Timberline Rope Hat', short: 'Timberline', price: 44, kind: 'rope', cat: 'rope', rating: 4.8, reviews: 119, life: '1441974231531-c6227db76b6e', dog: '1543466835-00a7907e9de1', bird: 'Bobwhite Quail',
      colors: [{ n: 'Bone / Navy rope', front: '#EDE6D6', bill: '#1F2B44', rope: '#EDE6D6' }, { n: 'Rust / Bone rope', front: '#9A5A2E', bill: '#9A5A2E', rope: '#EDE6D6' }] }
  };
  const BUILDER_STYLES = ['retriever', 'marsh', 'upland', 'blind', 'blaze', 'duckcamp'];

  let uid = 0;
  const shade = (hex, amt) => {
    if (!hex.startsWith('#')) return hex;
    const n = parseInt(hex.slice(1), 16);
    const f = c => Math.max(0, Math.min(255, Math.round(c + amt * 255)));
    return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  };

  function hatSVG(key, ci = 0, dog, bird = '', opts = {}) {
    const s = STYLES[key] || STYLES.retriever;
    const c = s.colors[ci] || s.colors[0];
    const id = 'h' + (++uid);
    const isDad = s.kind === 'dad' || s.kind === 'cord';
    const T = isDad ? 70 : 44;
    const defs = [];
    const paint = val => {
      if (val && val.startsWith('camo:')) {
        const p = CAMO[val.slice(5)];
        const pid = id + 'cm' + defs.length;
        defs.push(`<pattern id="${pid}" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="${p[0]}"/><path d="M5 12c12-8 26-2 30 8s-6 18-18 16S-4 22 5 12z" fill="${p[1]}"/><path d="M50 4c14-2 30 6 28 18s-18 10-26 4-14-20-2-22z" fill="${p[2]}"/><path d="M38 48c10-6 24 0 26 10s-10 22-22 18-16-22-4-28z" fill="${p[3]}"/><path d="M70 60c8-4 18 2 18 10s-10 12-16 8-8-14-2-18z" fill="${p[1]}"/><path d="M2 60c8-2 16 6 14 14s-14 10-18 2 0-14 4-16z" fill="${p[2]}"/></pattern>`);
        return `url(#${pid})`;
      }
      return val;
    };
    const front = paint(c.front);
    const bill = paint(c.bill || c.front);
    let sides = front;
    if (c.mesh) {
      defs.push(`<pattern id="${id}m" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${c.mesh}"/><circle cx="3" cy="3" r="1.55" fill="rgba(0,0,0,.32)"/></pattern>`);
      sides = `url(#${id}m)`;
    }
    let frontFill = front;
    if (s.kind === 'cord') {
      defs.push(`<pattern id="${id}cd" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="${c.front}"/><rect width="2.2" height="10" fill="rgba(0,0,0,.14)"/></pattern>`);
      frontFill = sides = `url(#${id}cd)`;
    }
    const full = `M58,206 C56,${T + 66} 120,${T + 2} 200,${T} C280,${T + 2} 344,${T + 66} 342,206 Z`;
    const fp = `M104,204 C102,${T + 74} 146,${T + 14} 200,${T + 12} C254,${T + 14} 298,${T + 74} 296,204 Z`;
    const ph = isDad ? 80 : 92, pw = isDad ? 104 : 118;
    const px = 200 - pw / 2, py = isDad ? 112 : 88;
    const darkHex = (c.bill || c.front).startsWith('#') ? shade(c.bill || c.front, -0.12) : '#3a3326';
    const btn = c.front.startsWith('#') ? shade(c.front, -0.08) : '#4A3F2A';
    const b = (bird || '').toUpperCase().slice(0, 20);
    const fs = b.length <= 9 ? 10 : Math.max(6.6, 10 - (b.length - 9) * 0.32);
    const img = dog ? `<image href="${U(dog)}" x="${px}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}p)" style="filter:saturate(.92) contrast(1.06)"/>` : `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#E9DFCC"/><text x="200" y="${py + ph / 2}" text-anchor="middle" font-size="11" font-weight="700" fill="#8A826E" font-family="Archivo">YOUR DOG HERE</text>`;
    const rope = c.rope ? `<path d="M76,213 C150,197 250,197 324,213" stroke="${c.rope}" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M76,213 C150,197 250,197 324,213" stroke="rgba(0,0,0,.28)" stroke-width="7.5" fill="none" stroke-dasharray="2.5 4.5"/>` : '';
    return `<svg class="hat-svg" viewBox="0 0 400 290" role="img" aria-label="${s.name}${bird ? ' with dog holding a ' + bird : ''}">
<defs>${defs.join('')}
<radialGradient id="${id}g" cx=".42" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".05"/><stop offset=".55" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
<clipPath id="${id}p"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="10"/></clipPath>
</defs>
<ellipse cx="200" cy="268" rx="150" ry="13" fill="rgba(27,35,29,.16)"/>
<path d="${full}" fill="${sides}"/>
${c.mesh ? `<path d="${fp}" fill="${frontFill}"/>` : `<path d="M200,${T} L200,204" stroke="rgba(0,0,0,.14)" stroke-width="1.5"/><path d="M200,${T} C160,${T + 20} 132,${T + 70} 128,204 M200,${T} C240,${T + 20} 268,${T + 70} 272,204" stroke="rgba(0,0,0,.12)" stroke-width="1.5" fill="none"/>`}
<path d="${full}" fill="url(#${id}g)"/>
${c.mesh ? `<path d="${fp}" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.2" stroke-dasharray="3 3" transform="translate(0 2) scale(1)"/>` : ''}
<circle cx="200" cy="${T + 2}" r="7.5" fill="${btn}"/><circle cx="200" cy="${T + 2}" r="7.5" fill="url(#${id}g)"/>
<g class="patch">
<rect x="${px - 6}" y="${py - 6}" width="${pw + 12}" height="${ph + 12}" rx="15" fill="#F3ECDD"/>
<rect x="${px - 2.5}" y="${py - 2.5}" width="${pw + 5}" height="${ph + 5}" rx="12" fill="none" stroke="${darkHex}" stroke-width="1.2" stroke-dasharray="3 2.2"/>
${img}
${b ? `<rect x="${200 - 52}" y="${py + ph - 16}" width="104" height="20" rx="4" fill="#1B231D"/><text x="200" y="${py + ph - 2.2}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="${fs}" letter-spacing="1.1" fill="#F4EEE2"${b.length > 13 ? ' textLength="94" lengthAdjust="spacingAndGlyphs"' : ''}>${b.replace(/[<>&"]/g, '')}</text>` : ''}
</g>
<path d="M34,212 C120,184 280,184 366,212 C380,238 344,264 200,268 C56,264 20,238 34,212 Z" fill="${bill}"/>
<path d="M34,212 C120,184 280,184 366,212 C380,238 344,264 200,268 C56,264 20,238 34,212 Z" fill="url(#${id}b)"/>
<path d="M52,222 C140,200 260,200 348,222" stroke="rgba(0,0,0,.2)" stroke-width="1.1" fill="none" stroke-dasharray="3 3"/>
<path d="M58,234 C140,214 260,214 342,234" stroke="rgba(0,0,0,.16)" stroke-width="1.1" fill="none" stroke-dasharray="3 3"/>
${rope}
</svg>`;
  }

  function renderStaticHats(root = document) {
    $$('[data-hat]', root).forEach(el => {
      el.innerHTML = hatSVG(el.dataset.hat, +el.dataset.color || 0, el.dataset.dog, el.dataset.bird);
    });
  }

  /* ---------------- announcement rotator ---------------- */
  const msgs = $$('.announce__msgs span');
  let mi = 0;
  const showMsg = d => {
    const cur = msgs[mi];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 500);
    mi = (mi + d + msgs.length) % msgs.length;
    msgs[mi].classList.add('is-on');
  };
  $$('.announce__arrow').forEach(b => b.addEventListener('click', () => showMsg(+b.dataset.dir)));
  setInterval(() => showMsg(1), 4500);

  /* ---------------- header ---------------- */
  const header = $('#header');
  const sticky = $('#stickyCta');
  addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', scrollY > 10);
    const b = $('#build').getBoundingClientRect();
    sticky.classList.toggle('is-on', scrollY > 700 && !(b.top < innerHeight && b.bottom > 0));
  }, { passive: true });
  const mnav = $('#mnav');
  const toggleNav = open => { mnav.classList.toggle('is-open', open); mnav.setAttribute('aria-hidden', !open); };
  $('#burger').addEventListener('click', () => toggleNav(true));
  $('#mnavClose').addEventListener('click', () => toggleNav(false));
  mnav.addEventListener('click', e => { if (e.target === mnav || e.target.tagName === 'A') toggleNav(false); });
  addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { const s = $('.search input'); if (s && s.offsetParent) { e.preventDefault(); s.focus(); } }
    if (e.key === 'Escape') { closeCart(); toggleNav(false); }
  });

  /* ---------------- hero ---------------- */
  const hero = $('#hero');
  const slides = $$('.slide', hero);
  const dots = $$('.hdot', hero);
  const FEATURE = [
    { style: 'retriever', color: 0, dog: '1544568100-847a948585b9', bird: 'Mallard' },
    { style: 'marsh', color: 1, dog: '1530281700549-e82e7bf110d6', bird: 'Teal' },
    { style: 'duckcamp', color: 0, dog: '1558929996-da64ba858215', bird: 'Pheasant' }
  ];
  let hi = 0, htimer;
  const DUR = 6500;
  hero.style.setProperty('--dur', DUR + 'ms');
  function setFeature(i) {
    const f = FEATURE[i], card = $('#featureCard');
    card.classList.add('is-swap');
    setTimeout(() => {
      $('#featureHat').innerHTML = hatSVG(f.style, f.color, f.dog, f.bird);
      $('#featureName').textContent = STYLES[f.style].name;
      $('#featurePrice').textContent = money(STYLES[f.style].price);
      card.classList.remove('is-swap');
    }, 250);
  }
  function goSlide(i) {
    slides[hi].classList.remove('is-active'); dots[hi].classList.remove('is-active');
    hi = (i + slides.length) % slides.length;
    slides[hi].classList.add('is-active');
    void dots[hi].offsetWidth;
    dots[hi].classList.add('is-active');
    setFeature(hi);
    clearTimeout(htimer); htimer = setTimeout(() => goSlide(hi + 1), DUR);
  }
  dots.forEach((d, i) => d.addEventListener('click', () => goSlide(i)));
  $('#featurePlus').addEventListener('click', e => {
    e.preventDefault();
    const f = FEATURE[hi];
    setBuilder({ style: f.style, color: f.color, dog: f.dog, bird: f.bird });
    $('#build').scrollIntoView({ behavior: 'smooth' });
  });
  let tx = null;
  hero.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) goSlide(hi + (dx < 0 ? 1 : -1)); tx = null; });
  $('#featureHat').innerHTML = hatSVG('retriever', 0, FEATURE[0].dog, 'Mallard');
  htimer = setTimeout(() => goSlide(1), DUR);

  /* ---------------- builder ---------------- */
  const B = { style: 'retriever', color: 0, dog: '1518717758536-85ae29035b6d', bird: 'Mallard', name: '', uploaded: false };
  const birdIn = $('#birdIn'), nameIn = $('#nameIn');
  const styleOpts = $('#styleOpts');
  styleOpts.innerHTML = BUILDER_STYLES.map(k => `<button type="button" class="style-opt" data-s="${k}"><div class="style-opt__hat">${hatSVG(k, 0)}</div><b>${STYLES[k].short}</b><span>${money(STYLES[k].price)}</span></button>`).join('');
  function renderColors() {
    const s = STYLES[B.style];
    $('#colorOpts').innerHTML = s.colors.map((c, i) => swatch(c, i, i === B.color)).join('');
    $('#colorName').textContent = s.colors[B.color].n;
  }
  function swatch(c, i, on) {
    const col = v => v && v.startsWith('camo:') ? CAMO[v.slice(5)][0] : v;
    const a = col(c.front), bb = col(c.rope || c.mesh || c.bill || c.front);
    return `<button type="button" class="sw${on ? ' is-on' : ''}" data-i="${i}" style="--a:${a};--b:${bb}" aria-label="${c.n}" title="${c.n}"></button>`;
  }
  function renderPreview(pop) {
    const ph = $('#previewHat');
    ph.innerHTML = hatSVG(B.style, B.color, B.dog, B.bird || 'Your bird');
    if (pop) { ph.classList.remove('is-pop'); void ph.offsetWidth; ph.classList.add('is-pop'); }
    $('#tagBirdTxt').textContent = B.bird || '...';
    $('#buildPrice').textContent = money(STYLES[B.style].price);
    $$('.style-opt').forEach(b => b.classList.toggle('is-on', b.dataset.s === B.style));
    const steps = $$('.step');
    steps[0].classList.toggle('is-done', !!B.dog);
    steps[1].classList.toggle('is-done', !!B.bird.trim());
    steps[2].classList.add('is-done');
    steps[3].classList.toggle('is-done', !!B.name);
  }
  function counter(inp, out, max) { out.textContent = `${inp.value.length}/${max}`; out.classList.toggle('is-max', inp.value.length >= max); }
  function setBuilder(o) {
    if (o.style && STYLES[o.style]) {
      if (!BUILDER_STYLES.includes(o.style)) { BUILDER_STYLES.push(o.style); styleOpts.insertAdjacentHTML('beforeend', `<button type="button" class="style-opt" data-s="${o.style}"><div class="style-opt__hat">${hatSVG(o.style, 0)}</div><b>${STYLES[o.style].short}</b><span>${money(STYLES[o.style].price)}</span></button>`); }
      B.style = o.style; B.color = o.color || 0;
    }
    if (o.dog && !B.uploaded) { B.dog = o.dog; $$('.sample').forEach(s => s.classList.toggle('is-on', s.dataset.dog === o.dog)); }
    if (o.bird) { B.bird = o.bird; birdIn.value = o.bird; counter(birdIn, $('#birdCount'), 20); }
    renderColors(); renderPreview(true);
  }
  styleOpts.addEventListener('click', e => { const b = e.target.closest('.style-opt'); if (!b) return; B.style = b.dataset.s; B.color = 0; renderColors(); renderPreview(true); });
  $('#colorOpts').addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; B.color = +b.dataset.i; renderColors(); renderPreview(true); });
  birdIn.addEventListener('input', () => { B.bird = birdIn.value; counter(birdIn, $('#birdCount'), 20); $$('#birdChips button').forEach(c => c.classList.toggle('is-on', c.textContent === birdIn.value)); renderPreview(); });
  nameIn.addEventListener('input', () => { B.name = nameIn.value.trim(); counter(nameIn, $('#nameCount'), 12); renderPreview(); });
  $('#birdChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; birdIn.value = b.textContent; birdIn.dispatchEvent(new Event('input')); renderPreview(true); });
  $$('.sample').forEach(s => s.addEventListener('click', () => {
    B.dog = s.dataset.dog; B.uploaded = false;
    $$('.sample').forEach(x => x.classList.toggle('is-on', x === s));
    $('#drop').classList.remove('has-file');
    renderPreview(true);
  }));
  const drop = $('#drop'), fileIn = $('#fileIn');
  function takeFile(f) {
    if (!f || !f.type.startsWith('image/')) { toast('Please choose an image file'); return; }
    const url = URL.createObjectURL(f);
    B.dog = url; B.uploaded = true;
    $('#dropThumb').src = url; drop.classList.add('has-file');
    $('.drop__txt strong').textContent = 'Looking good! ' + (f.name.length > 22 ? f.name.slice(0, 20) + '…' : f.name);
    $$('.sample').forEach(x => x.classList.remove('is-on'));
    renderPreview(true);
    toast('Photo added. That\'s a good boy 🐾');
  }
  fileIn.addEventListener('change', () => takeFile(fileIn.files[0]));
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', e => takeFile(e.dataTransfer.files[0]));
  $('#builderForm').addEventListener('submit', e => {
    e.preventDefault();
    const err = $('#formErr');
    if (!B.bird.trim()) { err.textContent = 'Tell us which bird your dog is holding.'; birdIn.focus(); birdIn.closest('.step').classList.add('shake'); setTimeout(() => birdIn.closest('.step').classList.remove('shake'), 500); return; }
    err.textContent = '';
    addHat({ style: B.style, color: B.color, dog: B.dog, bird: B.bird.trim(), name: B.name, uploaded: B.uploaded });
  });
  renderColors(); renderPreview();

  /* ---------------- products ---------------- */
  const PRODUCT_ORDER = ['retriever', 'marsh', 'blind', 'duckcamp', 'flyway', 'upland', 'blaze', 'timberline'];
  const prodWrap = $('#products');
  prodWrap.innerHTML = PRODUCT_ORDER.map(k => {
    const s = STYLES[k];
    return `<article class="pcard rv" data-cat="${s.cat}" data-k="${k}" data-c="0">
      <div class="pcard__media">
        ${s.badge ? `<span class="pcard__badge${s.badge === 'Best seller' ? ' pcard__badge--blaze' : ''}">${s.badge}</span>` : ''}
        <div class="pcard__hat">${hatSVG(k, 0, s.dog, s.bird)}</div>
        <div class="pcard__life"><img src="https://images.unsplash.com/photo-${s.life}?auto=format&fit=crop&w=700&h=740&q=75" alt="" loading="lazy"></div>
        <button class="pcard__quick" type="button">Personalize<span class="hide-xs"> with my dog</span> →</button>
      </div>
      <div class="pcard__body">
        <p class="pcard__rating"><span class="stars">★★★★★</span> ${s.rating.toFixed(1)} (${s.reviews})</p>
        <h3 class="pcard__name">${s.name}</h3>
        <div class="pcard__row"><span class="pcard__price">${money(s.price)}</span><div class="pcard__sws">${s.colors.map((c, i) => swatch(c, i, i === 0)).join('')}</div></div>
      </div>
    </article>`;
  }).join('');
  prodWrap.addEventListener('click', e => {
    const card = e.target.closest('.pcard'); if (!card) return;
    const k = card.dataset.k, s = STYLES[k];
    const sw = e.target.closest('.sw');
    if (sw) {
      card.dataset.c = sw.dataset.i;
      $$('.sw', card).forEach(x => x.classList.toggle('is-on', x === sw));
      $('.pcard__hat', card).innerHTML = hatSVG(k, +sw.dataset.i, s.dog, s.bird);
      return;
    }
    if (e.target.closest('.pcard__quick')) {
      setBuilder({ style: k, color: +card.dataset.c });
      $('#build').scrollIntoView({ behavior: 'smooth' });
      toast(`${s.name} selected. Now add your dog.`);
    }
  });
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.pcard').forEach(c => c.classList.toggle('is-hidden', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
  });

  /* ---------------- birds ---------------- */
  const BIRDS = {
    water: [['Mallard', 'Most popular'], ['Wood Duck', 'Colorful drake'], ['Green-winged Teal', 'Early season'], ['Northern Pintail', 'Sprig'], ['Canada Goose', 'Honker'], ['Canvasback', 'The king'], ['Snow Goose', 'Spring flocks'], ['Gadwall', 'Gray duck']],
    upland: [['Ring-necked Pheasant', 'Rooster'], ['Bobwhite Quail', 'Southern classic'], ['Ruffed Grouse', 'Woods king'], ['Chukar', 'Hillside'], ['Sharp-tailed Grouse', 'Prairie'], ['Woodcock', 'Timberdoodle'], ['Hungarian Partridge', 'Huns'], ['Prairie Chicken', 'Grassland']],
    other: [['Wild Turkey', 'Spring gobbler'], ['Mourning Dove', 'Opening day'], ['Training Bumper', 'For pups in training'], ['Tennis Ball', 'Off-duty hero'], ['Shed Antler', 'Shed-hunting dogs'], ['Rubber Chicken', 'For the goofballs']]
  };
  const birdList = $('#birdList');
  const renderBirds = t => birdList.innerHTML = BIRDS[t].map(([n, d], i) => `<li style="animation-delay:${i * 40}ms"><div><span>${n}</span><br><small>${d}</small></div><button type="button" data-b="${n}">Use this →</button></li>`).join('');
  renderBirds('water');
  $$('.bird-tabs button').forEach(b => b.addEventListener('click', () => { $$('.bird-tabs button').forEach(x => x.classList.toggle('is-on', x === b)); renderBirds(b.dataset.t); }));
  birdList.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; setBuilder({ bird: b.dataset.b.slice(0, 20) }); $('#build').scrollIntoView({ behavior: 'smooth' }); toast(`${b.dataset.b} it is. Now add your dog.`); });

  /* ---------------- reviews ---------------- */
  const REVIEWS = [
    ['1518717758536-85ae29035b6d', 'Moose · Chocolate Lab', 'Guys at camp lost it', 'Uploaded a blurry photo from the blind and the artwork still nailed his gray muzzle. Every guy at duck camp ordered one.', 'Travis R.', 'Stuttgart, AR'],
    ['1544568100-847a948585b9', 'Penny · Toller', 'Perfect gift for my husband', 'The proof came back in a day and they even fixed her white blaze when I asked. He hasn\'t taken it off since Christmas.', 'Kelsey M.', 'Bismarck, ND'],
    ['1559190394-df5a28aab5c5', 'Duke · English Setter', 'Better than I imagined', 'Asked for a ruffed grouse and they drew the fan tail perfectly. Quality hat too, a proper structured trucker.', 'Ben H.', 'Grand Rapids, MN'],
    ['1592754862816-1a21a4ea2281', 'Sadie · Yellow Lab', 'Honoring our old girl', 'We lost Sadie last fall. Seeing her with a mallard on my hat every morning means more than I can put in a review.', 'Chris D.', 'Easton, MD'],
    ['1587300003388-59208cc962cb', 'Ranger · Aussie', 'Pheasant opener ready', 'Ordered the blaze cap for opener. Visible, comfortable, and everyone asks about the dog on it.', 'Matt K.', 'Mitchell, SD'],
    ['1612774412771-005ed8e861d2', 'Goldie · Golden', 'Ordered three more', 'One for me, my dad and my brother, all with Goldie holding a different bird. The 15% pack deal made it easy.', 'Josh P.', 'Bozeman, MT'],
    ['1503256207526-0d5d80fa2f47', 'Jet · Border Collie mix', 'Tennis ball version', 'Not a bird dog but she retrieves everything. Typed "Tennis Ball" and it\'s now my favorite hat.', 'Amanda L.', 'Boise, ID'],
    ['1543466835-00a7907e9de1', 'Copper · Beagle', 'Fast and friendly', 'Proof was quick, the shipping was quick, and customer service answered on a Sunday. Highly recommend.', 'Wade S.', 'Athens, GA']
  ];
  $('#revTrack').innerHTML = REVIEWS.map(r => `<article class="rev rv"><div class="rev__img"><img src="https://images.unsplash.com/photo-${r[0]}?auto=format&fit=crop&w=640&h=520&q=75" alt="${r[1]}" loading="lazy"><span class="rev__dog">🐾 ${r[1]}</span></div><div class="rev__body"><span class="stars">★★★★★</span><h4>${r[2]}</h4><p>${r[3]}</p><div class="rev__who">${r[4]} · ${r[5]}<span>✓ Verified</span></div></div></article>`).join('');
  const rt = $('#revTrack');
  const step = () => rt.querySelector('.rev').offsetWidth + 22;
  $('#revNext').addEventListener('click', () => rt.scrollBy({ left: step(), behavior: 'smooth' }));
  $('#revPrev').addEventListener('click', () => rt.scrollBy({ left: -step(), behavior: 'smooth' }));

  /* ---------------- ugc ---------------- */
  const UGC = [['1530281700549-e82e7bf110d6', '@marsh.mutt'], ['1558929996-da64ba858215', '@springer.sisters'], ['1518717758536-85ae29035b6d', '@moose.the.lab'], ['1544568100-847a948585b9', '@penny.retrieves'], ['1612774412771-005ed8e861d2', '@goldie.outdoors'], ['1587300003388-59208cc962cb', '@ranger.ranch'], ['1592754862816-1a21a4ea2281', '@sadie.forever'], ['1559190394-df5a28aab5c5', '@duke.setter']];
  const ugcHtml = UGC.map(u => `<div class="ugc__item"><img src="https://images.unsplash.com/photo-${u[0]}?auto=format&fit=crop&w=500&h=620&q=70" alt="" loading="lazy"><span>${u[1]}</span></div>`).join('');
  $('#ugcTrack').innerHTML = ugcHtml + ugcHtml;

  /* ---------------- countdown ---------------- */
  const cutoff = new Date(2026, 11, 12, 23, 59, 59);
  function tick() {
    let d = Math.max(0, cutoff - new Date());
    const days = Math.floor(d / 864e5); d -= days * 864e5;
    const h = Math.floor(d / 36e5); d -= h * 36e5;
    const m = Math.floor(d / 6e4); const s = Math.floor((d - m * 6e4) / 1000);
    const set = (u, v) => $(`[data-u="${u}"]`).textContent = String(v).padStart(2, '0');
    set('d', days); set('h', h); set('m', m); set('s', s);
    $('#cutoff').textContent = days > 0 ? `${days} day${days > 1 ? 's' : ''}` : `${h} hrs`;
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- cart ---------------- */
  const cart = $('#cart'), overlay = $('#cartOverlay');
  let lines = [{ key: 'seed', type: 'hat', style: 'retriever', color: 0, dog: '1518717758536-85ae29035b6d', bird: 'Mallard', name: 'Moose', qty: 1 }];
  let giftWrap = false;
  const UPSELLS = [
    { id: 'second', title: 'Same dog, second hat', sub: 'The Upland Dad Cap · pack deal', price: 38, was: null, hat: 'upland' },
    { id: 'bandana', title: 'Matching dog bandana', sub: 'Same artwork, for the good boy', price: 18, was: 24, img: '1544568100-847a948585b9' },
    { id: 'print', title: 'Digital art file', sub: 'Hi-res, ready to frame', price: 15, was: 25, img: '1592754862816-1a21a4ea2281', sketch: true },
    { id: 'leather', title: 'Leather patch upgrade', sub: 'Laser-engraved, stitched on', price: 10, was: null, emoji: '🟫' },
    { id: 'gift50', title: '$50 gift card', sub: 'Let them pick the dog', price: 50, was: null, emoji: '🎁' }
  ];
  const lastHat = () => [...lines].reverse().find(l => l.type === 'hat');
  function renderUpsells() {
    const lh = lastHat();
    $('#upsellTrack').innerHTML = UPSELLS.map(u => {
      const added = lines.some(l => l.up === u.id);
      let media;
      if (u.hat) media = hatSVG(u.hat, 0, lh ? lh.dog : STYLES.upland.dog, lh ? lh.bird : 'Grouse');
      else if (u.img) media = `<img src="${U(u.img, 'w=140&h=140')}" alt="" style="${u.sketch ? 'filter:grayscale(1) contrast(1.8) sepia(.35)' : ''}">`;
      else media = u.emoji;
      return `<div class="up"><div class="up__img">${media}</div><div class="up__txt"><b>${u.title}</b><small>${u.sub}</small><span>${money(u.price)}${u.was ? `<s>${money(u.was)}</s>` : ''}</span></div><button class="up__add${added && u.id !== 'second' ? ' is-added' : ''}" data-up="${u.id}" type="button">${added && u.id !== 'second' ? 'Added ✓' : '+ Add'}</button></div>`;
    }).join('');
  }
  function totals() {
    let sub = 0, hats = 0, hatSum = 0;
    lines.forEach(l => {
      const p = l.type === 'hat' ? STYLES[l.style].price : l.price;
      sub += p * l.qty;
      if (l.type === 'hat') { hats += l.qty; hatSum += p * l.qty; }
    });
    if (giftWrap) sub += 8;
    const save = hats >= 2 ? hatSum * 0.15 : 0;
    return { sub, save, total: sub - save, count: lines.reduce((a, l) => a + l.qty, 0) };
  }
  function renderCart() {
    const body = $('#cartBody');
    if (!lines.length) {
      body.innerHTML = `<div class="empty"><div class="empty__hat">${hatSVG('retriever', 0)}</div><h3>Your bag is empty</h3><p>Every great hat starts with a good boy.</p><a href="#build" class="btn btn--dark" id="emptyCta">Put my dog on a hat</a></div>`;
      $('#emptyCta').addEventListener('click', closeCart);
    } else {
      body.innerHTML = lines.map((l, i) => {
        if (l.type === 'hat') {
          const s = STYLES[l.style];
          return `<div class="line"><div class="line__img">${hatSVG(l.style, l.color, l.dog, l.bird)}</div><div><div class="line__top"><p class="line__name">${s.name}</p><span class="line__price">${money(s.price * l.qty)}</span></div><p class="line__meta">${s.colors[l.color].n}<br>Dog photo: <b>${l.uploaded ? 'Your upload ✓' : 'Added ✓'}</b> · Bird: <b>${esc(l.bird)}</b>${l.name ? `<br>Back: <b>${esc(l.name)}</b>` : ''}</p><div class="line__bot"><div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" data-i="${i}" aria-label="Increase">+</button></div><button class="line__rm" data-rm="${i}">Remove</button></div></div></div>`;
        }
        return `<div class="line"><div class="line__img" style="display:grid;place-items:center;font-size:34px">${l.img ? `<img src="${U(l.img, 'w=160&h=160')}" alt="" style="${l.sketch ? 'filter:grayscale(1) contrast(1.8) sepia(.35)' : ''}">` : l.emoji}</div><div><div class="line__top"><p class="line__name">${l.title}</p><span class="line__price">${money(l.price * l.qty)}</span></div><p class="line__meta">${l.sub}</p><div class="line__bot"><div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" data-i="${i}" aria-label="Increase">+</button></div><button class="line__rm" data-rm="${i}">Remove</button></div></div></div>`;
      }).join('');
    }
    const t = totals();
    $('#cartQty').textContent = `(${t.count})`;
    $('#bagCount').textContent = t.count;
    $('#cartSub').textContent = money(t.sub);
    $('#saveRow').hidden = !t.save;
    $('#cartSave').textContent = '−' + money(t.save);
    $('#cartTotal').textContent = money(t.total);
    const pct = Math.min(1, t.total / 75);
    $('#shipFill').style.width = pct * 100 + '%';
    $('.ship-bar__dog').style.left = `calc(${pct * 100}% )`;
    const hats = lines.filter(l => l.type === 'hat').reduce((a, l) => a + l.qty, 0);
    $('#shipMsg').innerHTML = t.total >= 75 ? '🎉 You\'ve unlocked <strong>free shipping</strong>' : `You're <strong>${money(75 - t.total)}</strong> away from free shipping${hats === 1 ? ' · add a 2nd hat for 15% off' : ''}`;
    renderUpsells();
  }
  const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  function openCart() { cart.classList.add('is-open'); overlay.classList.add('is-open'); cart.setAttribute('aria-hidden', 'false'); }
  function closeCart() { cart.classList.remove('is-open'); overlay.classList.remove('is-open'); cart.setAttribute('aria-hidden', 'true'); }
  function bump() { const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  function addHat(h) {
    const same = lines.find(l => l.type === 'hat' && l.style === h.style && l.color === h.color && l.dog === h.dog && l.bird === h.bird && (l.name || '') === (h.name || ''));
    if (same) same.qty++; else lines.push({ key: Date.now(), type: 'hat', qty: 1, ...h });
    renderCart(); bump(); openCart();
  }
  $('#bagBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $('#cartBody').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const l = lines[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) lines.splice(+q.dataset.i, 1); renderCart(); }
    if (rm) { lines.splice(+rm.dataset.rm, 1); renderCart(); }
  });
  $('#upsellTrack').addEventListener('click', e => {
    const b = e.target.closest('[data-up]'); if (!b) return;
    const u = UPSELLS.find(x => x.id === b.dataset.up);
    if (u.hat) { const lh = lastHat(); addHat({ style: u.hat, color: 0, dog: lh ? lh.dog : STYLES.upland.dog, bird: lh ? lh.bird : 'Ruffed Grouse', name: lh ? lh.name : '', uploaded: lh ? lh.uploaded : false, up: u.id }); toast('Second hat added. Pack deal applied: 15% off'); return; }
    if (lines.some(l => l.up === u.id)) return;
    lines.push({ key: Date.now(), type: 'addon', up: u.id, title: u.title, sub: u.sub, price: u.price, img: u.img, sketch: u.sketch, emoji: u.emoji, qty: 1 });
    renderCart(); bump();
  });
  $('#upNext').addEventListener('click', () => $('#upsellTrack').scrollBy({ left: 260, behavior: 'smooth' }));
  $('#upPrev').addEventListener('click', () => $('#upsellTrack').scrollBy({ left: -260, behavior: 'smooth' }));
  $('#giftWrap').addEventListener('change', e => { giftWrap = e.target.checked; renderCart(); });
  $('#checkoutBtn').addEventListener('click', () => toast('Demo only: this goes to Shopify checkout on the live store'));
  $('#giftCardBtn').addEventListener('click', () => {
    if (!lines.some(l => l.up === 'gift50')) lines.push({ key: Date.now(), type: 'addon', up: 'gift50', title: '$50 gift card', sub: 'Delivered by email', price: 50, emoji: '🎁', qty: 1 });
    renderCart(); bump(); openCart();
  });
  renderCart();

  /* ---------------- misc ---------------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('You\'re in. Check your inbox for 10% off 🐾'); });

  renderStaticHats();

  // reveal on scroll
  $$('.sec-head, .how__card, .step, .bundle, .birds__media, .story__imgs, .story__txt, .gift__card, .acc details, .news__card').forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach(el => io.observe(el));

  // counters
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    const run = now => { const p = Math.min(1, (now - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString() + (el.dataset.suffix || ''); if (p < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run); cio.unobserve(el);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => cio.observe(el));
})();
