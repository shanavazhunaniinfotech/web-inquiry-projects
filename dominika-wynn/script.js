/* Grillz Factory — custom grillz homepage concept
   - Parametric SVG grillz renderer (teeth, style, metal, colour, add-ons)
   - Live builder with pricing, pay-in-4, ETA
   - Best sellers, styles, reviews, UGC
   - Premium side cart with free-shipping bar + smart upsells
   - "Why this layout?" CRO notes for client walkthrough
*/
(function () {
  'use strict';

  /* =========================================================
     DATA
     ========================================================= */
  const STYLES = {
    solid:   { name: 'Solid Polished', short: 'Solid', per: 30, desc: 'Mirror-polished, clean and timeless' },
    diamond: { name: 'Diamond Cut',    short: 'Diamond Cut', per: 38, desc: 'Laser-cut facets that catch every light' },
    open:    { name: 'Open Face',      short: 'Open Face', per: 42, desc: 'Gold frame, your natural tooth shows' },
    fangs:   { name: 'Fangs',          short: 'Fangs', per: 36, desc: 'Pointed caps for a bold, sharp look' },
    iced:    { name: 'Iced Out',       short: 'Iced Out', per: 72, desc: 'Fully stone-set, full flood of shine' }
  };
  const STYLE_ORDER = ['solid', 'diamond', 'open', 'fangs', 'iced'];
  const METALS = {
    silver: { name: '.925 Sterling Silver', short: '.925 Silver', mult: 1 },
    silvermoi: { name: '.925 Silver with Moissanite', short: 'Silver + Moissanite', mult: 1.5 },
    '10k':  { name: '10k Solid Gold', short: '10k', mult: 2.6 },
    '14k':  { name: '14k Solid Gold', short: '14k', mult: 3.3 },
    '18k':  { name: '18k Solid Gold', short: '18k', mult: 4.2 }
  };
  const TONES = { yellow: 'Yellow', white: 'White', rose: 'Rose' };
  const ADDONS = { dust: 40, rush: 75 };
  const isSilver = (m) => m === 'silver' || m === 'silvermoi';
  const metalLabel = (c) => isSilver(c.metal) ? METALS[c.metal].short : `${c.metal} ${TONES[c.tone] || 'Yellow'} Gold`;
  const ROW_BASE = 40;
  const FREE_SHIP = 400;

  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const r5 = (n) => Math.round(n / 10) * 10; // clean prices: rounded to the nearest $10 (adjustable setting)

  function price(cfg) {
    const st = STYLES[cfg.style], m = METALS[cfg.metal];
    const row = ROW_BASE + cfg.count * st.per * m.mult;
    const rows = cfg.arch === 'both' ? 2 : 1;
    let base = row * rows;
    let was = 0;
    if (rows === 2) { was = base; base = base * 0.9; }
    let add = 0;
    if (cfg.dust && cfg.style !== 'iced' && cfg.metal !== 'silvermoi') add += ADDONS.dust * rows;
    if (cfg.rush) add += ADDONS.rush;
    return { total: r5(base + add), was: was ? r5(was + add) : 0 };
  }

  function describe(cfg) {
    const arch = cfg.arch === 'both' ? 'Top + Bottom' : cfg.arch === 'top' ? 'Top' : 'Bottom';
    const metal = metalLabel(cfg);
    const extras = [];
    if (cfg.dust && cfg.style !== 'iced' && cfg.metal !== 'silvermoi') extras.push('Diamond dust');
    if (cfg.rush) extras.push('Rush');
    return `${arch} · ${cfg.count} ${cfg.count === 1 ? 'tooth' : 'teeth'} · ${metal}${extras.length ? ' · ' + extras.join(', ') : ''}`;
  }

  /* =========================================================
     SVG GRILLZ RENDERER
     ========================================================= */
  const SLOTS_TOP = [
    { w: 46, h: 64, t: 'c' }, { w: 37, h: 56, t: 'l' }, { w: 36, h: 62, t: 'k' },
    { w: 30, h: 52, t: 'p' }, { w: 26, h: 46, t: 'p' }
  ];
  const SLOTS_BOT = [
    { w: 30, h: 46, t: 'c' }, { w: 31, h: 48, t: 'l' }, { w: 33, h: 54, t: 'k' },
    { w: 31, h: 46, t: 'p' }, { w: 28, h: 42, t: 'p' }
  ];
  const GAP = 2.5, CX = 210;

  const PALETTES = {
    yellow: ['#fff6d2', '#f6cf6a', '#c8902a', '#6e4710', '#e9b949'],
    yellow10: ['#fbf3d4', '#e6cb7e', '#b6914a', '#634b1d', '#d9bd6c'],
    yellow18: ['#fff0b0', '#f7c043', '#c9860f', '#5e3906', '#eeb233'],
    white: ['#ffffff', '#e6e9ee', '#a7aeb8', '#4f555e', '#d6dae0'],
    rose: ['#ffe8dc', '#f1ae90', '#c6705a', '#6e3324', '#e7a189'],
    silver: ['#fbfcfd', '#d5d9de', '#949aa3', '#454a51', '#c5cad0']
  };
  function palette(cfg) {
    if (isSilver(cfg.metal)) return PALETTES.silver;
    if (cfg.tone === 'white') return PALETTES.white;
    if (cfg.tone === 'rose') return PALETTES.rose;
    if (cfg.metal === '10k') return PALETTES.yellow10;
    if (cfg.metal === '18k') return PALETTES.yellow18;
    return PALETTES.yellow;
  }

  function toothPath(w, h, type, fang) {
    const a = w / 2;
    let tip = type === 'k' ? h * 0.1 : h * 0.03;
    if (fang && type === 'k') {
      const H = h * 1.12, T = h * 0.3;
      return `M${-a},2 C${-a},${H * 0.5} ${-a * 0.9},${H * 0.78} ${-a * 0.45},${H * 0.92} L0,${H + T} L${a * 0.45},${H * 0.92} C${a * 0.9},${H * 0.78} ${a},${H * 0.5} ${a},2 Q0,-3 ${-a},2Z`;
    }
    return `M${-a},2 C${-a},${h * 0.55} ${-a * 0.92},${h * 0.86} ${-a * 0.55},${h * 0.97} Q0,${h + tip * 2} ${a * 0.55},${h * 0.97} C${a * 0.92},${h * 0.86} ${a},${h * 0.55} ${a},2 Q0,-3 ${-a},2Z`;
  }

  let uid = 0;
  function renderGrill(cfg, opts) {
    opts = opts || {};
    const ghosts = opts.ghosts !== false;
    const p = 'g' + (++uid);
    const pal = palette(cfg);
    const count = +cfg.count;
    const rowsSel = { top: cfg.arch === 'top' || cfg.arch === 'both', bottom: cfg.arch === 'bottom' || cfg.arch === 'both' };
    const isSel = (side, d) => {
      if (count === 1) return side === -1 && d === 1;
      return d <= count / 2;
    };

    const defs = `
      <defs>
        <linearGradient id="${p}m" x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stop-color="${pal[1]}"/><stop offset=".16" stop-color="${pal[0]}"/>
          <stop offset=".44" stop-color="${pal[2]}"/><stop offset=".64" stop-color="${pal[3]}"/>
          <stop offset=".86" stop-color="${pal[4]}"/><stop offset="1" stop-color="${pal[2]}"/>
        </linearGradient>
        <linearGradient id="${p}m2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${pal[0]}"/><stop offset=".5" stop-color="${pal[1]}"/><stop offset="1" stop-color="${pal[2]}"/>
        </linearGradient>
        <linearGradient id="${p}h" x1="0" y1="0" x2="120" y2="40" gradientUnits="userSpaceOnUse" gradientTransform="translate(-260 0)">
          <stop offset="0" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".44" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".5" stop-color="#fff" stop-opacity=".75"/>
          <stop offset=".56" stop-color="#fff" stop-opacity="0"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
          ${opts.sheen ? `<animateTransform attributeName="gradientTransform" type="translate" values="-260 0;440 0;440 0" keyTimes="0;.55;1" dur="4.2s" repeatCount="indefinite"/>` : ''}
        </linearGradient>
        <radialGradient id="${p}s" cx=".5" cy=".35" r=".75">
          <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/>
        </radialGradient>
        <linearGradient id="${p}gl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".55"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="${p}iv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f3ecdc"/><stop offset=".7" stop-color="#e4d8bf"/><stop offset="1" stop-color="#c9b994"/>
        </linearGradient>
        <radialGradient id="${p}st" cx=".38" cy=".35" r=".7">
          <stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#eef6ff"/><stop offset=".7" stop-color="#b6cce6"/><stop offset="1" stop-color="#6d88aa"/>
        </radialGradient>
        <pattern id="${p}dc" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V6M0 0H6" stroke="#fff" stroke-opacity=".6" stroke-width=".7"/>
          <path d="M1 0V6M0 1H6" stroke="#000" stroke-opacity=".28" stroke-width=".7"/>
        </pattern>
        <pattern id="${p}du" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".45" fill="#fff"/><circle cx="3.6" cy="3.2" r=".35" fill="#fff" opacity=".8"/><circle cx="2.4" cy="4.4" r=".25" fill="#fff" opacity=".6"/>
        </pattern>
        <pattern id="${p}ic" width="8" height="7" patternUnits="userSpaceOnUse">
          <rect width="8" height="7" fill="${pal[3]}"/>
          <g fill="url(#${p}st)" stroke="${pal[1]}" stroke-width=".45">
            <circle cx="2" cy="1.75" r="1.85"/><circle cx="6" cy="1.75" r="1.85"/>
            <circle cx="0" cy="5.25" r="1.85"/><circle cx="4" cy="5.25" r="1.85"/><circle cx="8" cy="5.25" r="1.85"/>
          </g>
          <g fill="#fff"><circle cx="1.4" cy="1.2" r=".45"/><circle cx="5.4" cy="1.2" r=".45"/><circle cx="3.4" cy="4.7" r=".45"/></g>
        </pattern>
      </defs>`;

    let back = '', front = '', maskP = '';
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const grow = (x1, x2, y1, y2) => { minX = Math.min(minX, x1); maxX = Math.max(maxX, x2); minY = Math.min(minY, y1); maxY = Math.max(maxY, y2); };

    ['top', 'bottom'].forEach((row) => {
      const slots = row === 'top' ? SLOTS_TOP : SLOTS_BOT;
      const active = rowsSel[row];
      const barPts = [];
      [-1, 1].forEach((s) => {
        let off = GAP / 2;
        slots.forEach((sl, i) => {
          const d = i + 1;
          const cx = CX + s * (off + sl.w / 2);
          off += sl.w + GAP;
          const gum = row === 'top' ? 52 - 1.5 * (d - 1) * (d - 1) : 182 - 1.4 * (d - 1) * (d - 1);
          const rot = s * (d - 1) * 1.8 * (row === 'top' ? 1 : -1);
          const sel = active && isSel(s, d);
          const fang = sel && cfg.style === 'fangs' && (count >= 6 ? sl.t === 'k' : d === Math.max(1, count / 2));
          const hh = fang ? sl.h * 1.42 : sl.h * 1.1;
          if (!sel && !ghosts) return;
          if (row === 'top') grow(cx - sl.w / 2, cx + sl.w / 2, gum - 4, gum + hh);
          else grow(cx - sl.w / 2, cx + sl.w / 2, gum - hh, gum + 4);

          const path = toothPath(sl.w, sl.h, sl.t, fang);
          const flip = row === 'bottom' ? ' scale(1,-1)' : '';
          const tf = `translate(${cx.toFixed(1)} ${gum.toFixed(1)}) rotate(${rot.toFixed(2)})${flip}`;

          if (!sel) {
            front += `<g transform="${tf}"><path d="${path}" fill="rgba(255,255,255,.035)" stroke="rgba(244,226,180,.26)" stroke-width="1" stroke-dasharray="3 3"/></g>`;
            return;
          }
          let g = '';
          const st = cfg.style;
          if (st === 'bar') {
            g += `<path d="${path}" fill="url(#${p}iv)" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>`;
            g += `<clipPath id="${p}c${row}${s}${d}"><path d="${path}"/></clipPath>`;
            g += `<g clip-path="url(#${p}c${row}${s}${d})"><rect x="${-sl.w}" y="${sl.h * 0.12}" width="${sl.w * 2}" height="${sl.h * 0.34}" fill="url(#${p}m)"/>`;
            g += `<rect x="${-sl.w}" y="${sl.h * 0.12}" width="${sl.w * 2}" height="${sl.h * 0.34}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width=".8"/></g>`;
            barPts.push({ x: cx, y: row === 'top' ? gum + sl.h * 0.29 : gum - sl.h * 0.29, h: sl.h * 0.3 });
          } else {
            g += `<path d="${path}" fill="url(#${p}m)" stroke="${pal[3]}" stroke-width=".9"/>`;
            if (st === 'diamond') g += `<path d="${path}" fill="url(#${p}dc)" opacity=".9"/>`;
            if (st === 'deep') {
              g += `<path d="${path}" transform="translate(0 ${sl.h * 0.07}) scale(.78 .84)" fill="url(#${p}m2)" stroke="rgba(0,0,0,.55)" stroke-width="1.6"/>`;
              g += `<path d="${path}" transform="translate(0 ${sl.h * 0.07}) scale(.78 .84)" fill="none" stroke="rgba(255,255,255,.45)" stroke-width=".6" stroke-dasharray="40 200"/>`;
            }
            if (st === 'open') {
              g += `<path d="${path}" transform="translate(0 ${sl.h * 0.14}) scale(.6 .66)" fill="url(#${p}iv)" stroke="rgba(0,0,0,.5)" stroke-width="1.6"/>`;
            }
            if (st === 'iced') {
              g += `<path d="${path}" transform="translate(0 ${sl.h * 0.05}) scale(.84 .88)" fill="url(#${p}ic)" stroke="${pal[3]}" stroke-width=".8"/>`;
            }
            if (cfg.metal === 'silvermoi' && st !== 'iced') g += `<circle cx="0" cy="${(sl.h * 0.42).toFixed(1)}" r="${(sl.w * 0.17).toFixed(1)}" fill="url(#${p}st)" stroke="${pal[2]}" stroke-width=".8"/><circle cx="${(-sl.w * 0.05).toFixed(1)}" cy="${(sl.h * 0.38).toFixed(1)}" r="${(sl.w * 0.05).toFixed(1)}" fill="#fff"/>`;
            if (cfg.dust && st !== 'iced' && cfg.metal !== 'silvermoi') g += `<path d="${path}" fill="url(#${p}du)" opacity=".85"/>`;
          }
          g += `<path d="${path}" fill="url(#${p}s)"/>`;
          g += `<path d="${path}" transform="translate(${-sl.w * 0.12} ${sl.h * 0.06}) scale(.5 .72)" fill="url(#${p}gl)" opacity=".7"/>`;
          front += `<g transform="${tf}">${g}</g>`;
          maskP += `<path d="${path}" transform="${tf}" fill="#fff"/>`;
        });
      });
      if (barPts.length > 1) {
        barPts.sort((a, b) => a.x - b.x);
        const d = barPts.map((pt, i) => (i ? 'L' : 'M') + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1)).join(' ');
        const hgt = Math.min(...barPts.map((b) => b.h));
        back += `<path d="${d}" fill="none" stroke="${pal[2]}" stroke-width="${hgt.toFixed(1)}" stroke-linejoin="round"/>`;
        back += `<path d="${d}" fill="none" stroke="${pal[1]}" stroke-width="${(hgt * 0.35).toFixed(1)}" stroke-linejoin="round" opacity=".7" transform="translate(0 -2)"/>`;
      }
    });

    if (minX > maxX) { minX = 0; maxX = 420; minY = 0; maxY = 220; }
    const pad = opts.pad != null ? opts.pad : 10;
    let vx = minX - pad, vy = minY - pad, vw = maxX - minX + pad * 2, vh = maxY - minY + pad * 2;
    if (opts.aspect) { // keep a fixed aspect by expanding
      const want = opts.aspect;
      if (vw / vh < want) { const nw = vh * want; vx -= (nw - vw) / 2; vw = nw; }
      else { const nh = vw / want; vy -= (nh - vh) / 2; vh = nh; }
    }
    const sheen = opts.sheen && maskP ? `<mask id="${p}mk" maskUnits="userSpaceOnUse" x="-20" y="-20" width="460" height="280">${maskP}</mask><rect x="-20" y="-20" width="460" height="280" fill="url(#${p}h)" mask="url(#${p}mk)" opacity=".9"/>` : '';
    return `<svg class="grill" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${back}${front}${sheen}</svg>`;
  }

  // Fill every [data-render] placeholder
  function hydrateRenders(root) {
    (root || document).querySelectorAll('[data-render]').forEach((el) => {
      try {
        const cfg = Object.assign({ tone: 'yellow' }, JSON.parse(el.getAttribute('data-render')));
        el.innerHTML = renderGrill(cfg, { ghosts: false, sheen: el.hasAttribute('data-sheen') });
      } catch (e) { /* ignore */ }
    });
  }

  /* =========================================================
     ANNOUNCEMENT BAR
     ========================================================= */
  (function () {
    const ps = document.querySelectorAll('.announce__track p');
    let i = 0;
    if (ps.length < 2) return;
    setInterval(() => {
      const cur = ps[i];
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      setTimeout(() => cur.classList.remove('is-out'), 650);
      i = (i + 1) % ps.length;
      ps[i].classList.add('is-on');
    }, 4200);
  })();

  /* =========================================================
     HEADER + MOBILE MENU
     ========================================================= */
  const hdr = document.querySelector('.hdr');
  const onScrollHdr = () => hdr.classList.toggle('is-solid', window.scrollY > 30);
  window.addEventListener('scroll', onScrollHdr, { passive: true });
  onScrollHdr();

  const burger = document.querySelector('[data-open-menu]');
  const mnav = document.querySelector('.mnav');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open);
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  mnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  const ddBtn = document.querySelector('.nav__ddbtn');
  ddBtn.addEventListener('click', () => {
    const dd = ddBtn.parentElement;
    const open = !dd.classList.contains('is-open');
    dd.classList.toggle('is-open', open);
    ddBtn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav__dd')) { ddBtn.parentElement.classList.remove('is-open'); ddBtn.setAttribute('aria-expanded', 'false'); }
  });

  /* =========================================================
     HERO CYCLE
     ========================================================= */
  const HERO_SET = [
    { arch: 'top', count: 8, style: 'iced', metal: '14k', tone: 'yellow' },
    { arch: 'both', count: 6, style: 'diamond', metal: '14k', tone: 'yellow' },
    { arch: 'top', count: 6, style: 'fangs', metal: '18k', tone: 'yellow' },
    { arch: 'top', count: 8, style: 'open', metal: '14k', tone: 'rose' },
    { arch: 'top', count: 6, style: 'solid', metal: '14k', tone: 'white' },
    { arch: 'top', count: 6, style: 'solid', metal: 'silvermoi', tone: 'white' }
  ];
  const heroR = document.getElementById('heroRender');
  const heroName = document.getElementById('heroStyleName');
  const heroPrice = document.getElementById('heroStylePrice');
  const heroDots = document.querySelector('.hero__dots');
  let heroI = 0, heroTimer;
  function heroLabel(cfg) {
    const metal = metalLabel(cfg);
    const arch = cfg.arch === 'both' ? 'top + bottom' : cfg.arch;
    return { name: `${STYLES[cfg.style].name} · ${metal}`, sub: `${cfg.count} ${arch} teeth · ${money(price(cfg).total)}` };
  }
  function showHero(i, instant) {
    heroI = i;
    const cfg = HERO_SET[i];
    const put = () => {
      heroR.innerHTML = renderGrill(cfg, { ghosts: false, sheen: true, aspect: 1.9, pad: 14 });
      const l = heroLabel(cfg);
      heroName.textContent = l.name; heroPrice.textContent = l.sub;
      heroR.classList.remove('is-swap');
    };
    if (instant) put(); else { heroR.classList.add('is-swap'); setTimeout(put, 380); }
    heroDots.querySelectorAll('button').forEach((b, j) => {
      b.classList.toggle('is-on', j === i);
      b.setAttribute('aria-selected', j === i);
      // restart CSS fill animation
      if (j === i) { b.classList.remove('is-on'); void b.offsetWidth; b.classList.add('is-on'); }
    });
  }
  HERO_SET.forEach((c, i) => {
    const b = document.createElement('button');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', STYLES[c.style].name);
    b.addEventListener('click', () => { showHero(i); restartHero(); });
    heroDots.appendChild(b);
  });
  function restartHero() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => showHero((heroI + 1) % HERO_SET.length), 4000);
  }
  showHero(0, true);
  restartHero();

  /* =========================================================
     BUILDER
     ========================================================= */
  const form = document.getElementById('bldForm');
  const styleOpts = document.getElementById('styleOpts');
  const bldRender = document.getElementById('bldRender');
  const state = { arch: 'top', count: 6, style: 'diamond', metal: '14k', tone: 'yellow', dust: false, rush: false };

  function buildStyleOptions() {
    styleOpts.innerHTML = STYLE_ORDER.map((k) => {
      const st = STYLES[k];
      const perTooth = st.per * METALS[state.metal].mult;
      return `<label class="opt"><input type="radio" name="style" value="${k}" ${k === state.style ? 'checked' : ''}>
        <span class="opt__box"><span class="opt__thumb">${renderGrill({ arch: 'top', count: 4, style: k, metal: state.metal, tone: state.tone }, { ghosts: false, pad: 4 })}</span>
        <b>${st.name}</b><span class="opt__price">${money(perTooth)}/tooth</span>${k === 'diamond' ? '<small>Most popular</small>' : ''}</span></label>`;
    }).join('');
  }

  function readForm() {
    const fd = new FormData(form);
    state.arch = fd.get('arch');
    state.count = +fd.get('count');
    state.style = fd.get('style') || state.style;
    state.metal = fd.get('metal');
    state.tone = fd.get('tone') || 'yellow';
    state.dust = !!fd.get('dust');
    state.rush = !!fd.get('rush');
  }

  function etaDate(rush) {
    const d = new Date();
    d.setDate(d.getDate() + 6 + (rush ? 7 : 14));
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function syncDisabled() {
    // tone disabled for silver
    form.querySelectorAll('input[name=tone]').forEach((t) => { t.disabled = isSilver(state.metal); });
    document.getElementById('toneNote').textContent = isSilver(state.metal) ? '.925 silver comes in bright white' : '';
    // dust not for iced or moissanite (already sparkles)
    const du = form.querySelector('input[name=dust]');
    du.disabled = state.style === 'iced' || state.metal === 'silvermoi';
    du.closest('.add').style.opacity = du.disabled ? .4 : 1;
    du.closest('.add').querySelector('small').textContent = state.style === 'iced' ? 'Already fully iced' : state.metal === 'silvermoi' ? 'Already set with moissanite' : 'Sparkle finish';
    const rows = state.arch === 'both' ? 2 : 1;
    form.querySelector('[data-add-price=dust]').textContent = '+' + money(ADDONS.dust * rows);
  }

  let lastMetal = null, lastTone = null;
  function updateBuilder(animate) {
    readForm();
    syncDisabled();
    if (lastMetal !== state.metal || lastTone !== state.tone) { buildStyleOptions(); lastMetal = state.metal; lastTone = state.tone; }
    const cfg = Object.assign({}, state, { tone: isSilver(state.metal) ? 'white' : state.tone });
    bldRender.innerHTML = renderGrill(cfg, { ghosts: true, sheen: true, aspect: 1.9, pad: 12 });
    if (animate) { bldRender.classList.remove('pulse'); void bldRender.offsetWidth; bldRender.classList.add('pulse'); }
    const pr = price(state);
    document.getElementById('bldPrice').textContent = money(pr.total);
    document.getElementById('bldWas').textContent = pr.was ? money(pr.was) : '';
    document.getElementById('bldInstall').textContent = `or 4 × ${money(pr.total / 4)} interest-free`;
    document.getElementById('bldEta').textContent = `Est. in your hands by ${etaDate(state.rush)}`;
    document.getElementById('bldShip').textContent = pr.total >= FREE_SHIP ? '✦ This design ships free & fully insured' : `Add ${money(FREE_SHIP - pr.total)} more for free insured shipping`;
    document.getElementById('bldTag').textContent = state.style === 'diamond' && state.metal === '14k' ? 'Most popular combo' : STYLES[state.style].desc;
    const metal = metalLabel(state);
    const extras = [state.dust && state.style !== 'iced' && state.metal !== 'silvermoi' && 'Dust', state.rush && 'Rush'].filter(Boolean);
    document.getElementById('bldSummary').innerHTML = `
      <li><span>Row</span>${state.arch === 'both' ? 'Top + Bottom' : state.arch === 'top' ? 'Top' : 'Bottom'}</li>
      <li><span>Teeth</span>${state.count} ${state.arch === 'both' ? 'per row' : ''}</li>
      <li><span>Style</span>${STYLES[state.style].short}</li>
      <li><span>Metal</span>${metal}</li>
      <li><span>Extras</span>${extras.length ? extras.join(', ') : 'None'}</li>
      <li><span>Mold kit</span><b style="color:var(--ok)">Free</b></li>`;
    const sp = document.getElementById('stickyPrice');
    if (sp) sp.textContent = `Your design: ${money(pr.total)} · or 4 × ${money(pr.total / 4)}`;
  }

  function setBuilder(partial, scroll) {
    Object.keys(partial).forEach((k) => {
      const v = partial[k];
      if (typeof v === 'boolean') { const el = form.querySelector(`input[name=${k}]`); if (el) el.checked = v; return; }
      if (k === 'style') { state.style = v; }
      const el = form.querySelector(`input[name=${k}][value="${v}"]`);
      if (el) el.checked = true;
    });
    if (partial.style) { buildStyleOptions(); }
    updateBuilder(true);
    if (scroll) scrollToEl('#builder');
  }

  form.addEventListener('change', () => updateBuilder(true));
  buildStyleOptions();
  lastMetal = state.metal; lastTone = state.tone;
  updateBuilder(false);

  document.getElementById('bldAdd').addEventListener('click', () => {
    readForm();
    const cfg = Object.assign({}, state, { tone: isSilver(state.metal) ? 'white' : state.tone });
    addToCart({ type: 'grill', cfg, title: `Custom ${STYLES[cfg.style].name} Grillz`, spec: describe(cfg), price: price(cfg).total });
  });

  /* =========================================================
     STYLES GRID
     ========================================================= */
  const STYLE_TILES = {
    solid: { arch: 'top', count: 6, metal: '14k', tone: 'yellow' },
    diamond: { arch: 'top', count: 8, metal: '14k', tone: 'yellow', tag: 'Most popular' },
    open: { arch: 'top', count: 6, metal: '14k', tone: 'rose' },
    fangs: { arch: 'top', count: 6, metal: '18k', tone: 'yellow', tag: 'Bold' },
    iced: { arch: 'top', count: 6, metal: '14k', tone: 'white', tag: 'Statement' }
  };
  document.getElementById('styleGrid').innerHTML = STYLE_ORDER.map((k) => {
    const t = STYLE_TILES[k];
    const from = price({ arch: 'top', count: 6, style: k, metal: 'silver' }).total;
    return `<button class="scard" data-pick-style="${k}" aria-label="Design ${STYLES[k].name} grillz">
      ${t.tag ? `<span class="scard__tag">${t.tag}</span>` : ''}
      <span class="scard__r">${renderGrill(Object.assign({ style: k }, t), { ghosts: false, sheen: true, aspect: 1.7 })}</span>
      <span class="scard__b"><span><h3>${STYLES[k].name}</h3><p>${STYLES[k].desc} · from ${money(from)}</p></span><span class="scard__go">→</span></span>
    </button>`;
  }).join('');
  document.querySelectorAll('[data-pick-style]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.pickStyle, t = STYLE_TILES[k];
    setBuilder({ style: k, arch: t.arch, count: t.count, metal: t.metal, tone: t.tone }, true);
  }));
  document.querySelectorAll('[data-style-link]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    setBuilder({ style: a.dataset.styleLink }, true);
    ddBtn.parentElement.classList.remove('is-open');
  }));

  /* =========================================================
     BEST SELLERS
     ========================================================= */
  const PRODUCTS = [
    { id: 'p1', name: 'The Classic Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 612, badge: 'Best seller' },
    { id: 'p2', name: 'Diamond Cut Eight', cfg: { arch: 'top', count: 8, style: 'diamond', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 408, badge: 'Trending' },
    { id: 'p3', name: 'Iced Out Six', cfg: { arch: 'top', count: 6, style: 'iced', metal: '14k', tone: 'white' }, rate: 4.9, n: 287, badge: 'Iced' },
    { id: 'p4', name: 'Gold Fang Six', cfg: { arch: 'top', count: 6, style: 'fangs', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 231, badge: 'New' },
    { id: 'p4b', name: 'Open Face Four', cfg: { arch: 'top', count: 4, style: 'open', metal: '10k', tone: 'yellow' }, rate: 4.8, n: 199 },
    { id: 'p5', name: 'Diamond Cut Full Set', cfg: { arch: 'both', count: 8, style: 'diamond', metal: '10k', tone: 'yellow' }, rate: 4.9, n: 154, badge: 'Save 10%' },
    { id: 'p6', name: 'Rose Diamond Dust Six', cfg: { arch: 'top', count: 6, style: 'diamond', metal: '14k', tone: 'rose', dust: true }, rate: 4.8, n: 121 },
    { id: 'p7', name: 'Silver Starter Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: 'silver', tone: 'white' }, rate: 4.8, n: 344, badge: 'Under $300' },
    { id: 'p8', name: 'Moissanite Silver Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: 'silvermoi', tone: 'white' }, rate: 4.9, n: 231 }
  ];
  const swatch = { yellow: 'linear-gradient(135deg,#fff0bd,#e2a93c)', white: 'linear-gradient(135deg,#fff,#a9afb8)', rose: 'linear-gradient(135deg,#ffe0d2,#c8735a)' };
  document.getElementById('bestRow').innerHTML = PRODUCTS.map((p) => {
    const pr = price(p.cfg);
    return `<article class="pcard">
      <div class="pcard__img">${p.badge ? `<span class="pcard__badge">${p.badge}</span>` : ''}
        ${renderGrill(p.cfg, { ghosts: false, aspect: 1.3 })}
        <div class="pcard__qa"><button class="btn btn--gold" data-quick="${p.id}">Quick Add</button><button class="btn btn--ghost" data-custom="${p.id}">Customize</button></div>
      </div>
      <div class="pcard__b">
        <div class="pcard__rate"><span class="stars">★★★★★</span>${p.rate} (${p.n})</div>
        <h3>${p.name}</h3>
        <span class="pcard__spec">${describe(p.cfg)}</span>
        <div class="pcard__price">${money(pr.total)} <small>or 4 × ${money(pr.total / 4)}</small></div>
        <div class="pcard__sw">${['yellow', 'white', 'rose'].map((t) => `<i style="background:${swatch[t]}" title="${TONES[t]}"></i>`).join('')}</div>
      </div>
    </article>`;
  }).join('');
  document.getElementById('bestRow').addEventListener('click', (e) => {
    const q = e.target.closest('[data-quick]'), c = e.target.closest('[data-custom]');
    if (q) {
      const p = PRODUCTS.find((x) => x.id === q.dataset.quick);
      addToCart({ type: 'grill', cfg: p.cfg, title: p.name, spec: describe(p.cfg), price: price(p.cfg).total });
    }
    if (c) {
      const p = PRODUCTS.find((x) => x.id === c.dataset.custom);
      setBuilder(Object.assign({ dust: false, rush: false }, p.cfg), true);
    }
  });
  document.querySelectorAll('[data-scroll-best]').forEach((b) => b.addEventListener('click', () => {
    const row = document.getElementById('bestRow');
    row.scrollBy({ left: row.clientWidth * 0.75 * +b.dataset.scrollBest, behavior: 'smooth' });
  }));

  /* karat cards */
  document.querySelectorAll('[data-from]').forEach((b) => {
    b.textContent = money(price({ arch: 'top', count: 6, style: 'solid', metal: b.dataset.from }).total);
  });
  document.querySelectorAll('.kcard').forEach((k) => k.addEventListener('click', () => setBuilder({ metal: k.dataset.metal }, true)));

  /* =========================================================
     REVIEWS + UGC
     ========================================================= */
  const IMG = (id, w, h) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
  const REVIEWS = [
    { n: 'Marcus T.', av: 'photo-1506794778202-cad84cf45f1d', tags: ['fit'], t: 'Fit like they grew there', b: 'Was nervous about doing the mold myself but the video made it easy. Snapped in perfect first try. Zero gaps.', cfg: PRODUCTS[1].cfg, pname: 'Diamond Cut Eight', img: 'photo-1519085360753-af0119f7cbe7' },
    { n: 'Jaz R.', av: 'photo-1517841905240-472988babdf9', tags: ['iced', 'gold'], t: 'The shine is unreal', b: 'Got the iced six in white gold. Every light in the club hits it. People stop me on the street weekly.', cfg: PRODUCTS[2].cfg, pname: 'Iced Six — VVS Flood' },
    { n: 'Dre M.', av: 'photo-1522529599102-193c0d76b5b6', tags: ['ship', 'fit'], t: 'Faster than they promised', b: 'Kit came in 2 days, grillz came 11 days after I sent the mold. Tracking the whole way.', cfg: PRODUCTS[0].cfg, pname: 'The Classic Six' },
    { n: 'Kiana W.', av: 'photo-1573496359142-b8d87734a5a2', tags: ['gold'], t: 'Real gold, you can tell', b: 'Had a cheap pair before that turned green. These are stamped 14k with a certificate. Night and day.', cfg: PRODUCTS[5].cfg, pname: 'Rose Diamond Dust Six', img: 'photo-1574015974293-817f0ebebb74' },
    { n: 'Luis P.', av: 'photo-1562004760-aceed7bb0fe3', tags: ['fit'], t: 'They remade it, no questions', b: 'Messed up my first mold. They sent a new kit free and the second pair is perfect. That service is why I came back for a bottom.', cfg: PRODUCTS[4].cfg, pname: 'Deep Cut Full Set' },
    { n: 'Tay B.', av: 'photo-1507679799987-c73779587ccf', tags: ['ship', 'gold'], t: 'Builder made it so easy', b: 'Loved seeing the price change live. Split it in 4 payments and it still felt like a luxury purchase.', cfg: PRODUCTS[7].cfg, pname: 'Fang Six — Deep Cut' },
    { n: 'Nia C.', av: 'photo-1544022613-e87ca75a784a', tags: ['iced'], t: 'Better than the jeweler downtown', b: 'Half the price of my local spot and honestly better stones. VVS for real.', cfg: PRODUCTS[2].cfg, pname: 'Iced Six — VVS Flood', img: 'photo-1529139574466-a303027c1d8b' },
    { n: 'Chris O.', av: 'photo-1560250097-0b93528c311a', tags: ['gold', 'fit'], t: 'Started with silver, upgraded to 14k', b: 'The silver starter got me hooked. Just ordered the 14k diamond cut. Same perfect fit from my saved mold.', cfg: PRODUCTS[6].cfg, pname: 'Silver Starter Six' }
  ];
  const revGrid = document.getElementById('revGrid');
  revGrid.innerHTML = REVIEWS.map((r, i) => `
    <article class="rcard${i > 3 ? ' is-extra' : ''}" data-tags="${r.tags.join(' ')}">
      <div class="rcard__top"><img class="rcard__av" src="${IMG(r.av, 96, 96)}" alt="" loading="lazy" width="44" height="44">
        <span class="rcard__who">${r.n}<small>✓ Verified buyer</small></span><span class="stars">★★★★★</span></div>
      <h4>${r.t}</h4><p>${r.b}</p>
      <div class="rcard__prod"><span class="r">${renderGrill(r.cfg, { ghosts: false, pad: 3 })}</span>Purchased: ${r.pname}</div>
    </article>`).join('');
  const more = document.createElement('div');
  more.className = 'rev__more';
  more.innerHTML = '<button class="btn btn--ghost" type="button">Read all 2,481 reviews</button>';
  revGrid.after(more);
  more.querySelector('button').addEventListener('click', () => {
    const extra = revGrid.querySelectorAll('.is-extra');
    if (extra.length) { extra.forEach((r) => r.classList.remove('is-extra')); more.querySelector('button').textContent = 'See the full review page'; }
    else toast('Demo: links to the full reviews page (Judge.me / Okendo)');
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  document.querySelectorAll('.fchip').forEach((c) => c.addEventListener('click', () => {
    document.querySelectorAll('.fchip').forEach((x) => x.classList.toggle('is-on', x === c));
    const f = c.dataset.filter;
    if (f !== 'all') revGrid.querySelectorAll('.is-extra').forEach((r) => r.classList.remove('is-extra'));
    revGrid.querySelectorAll('.rcard').forEach((r) => r.classList.toggle('is-hide', f !== 'all' && !r.dataset.tags.includes(f)));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  const UGC = [
    ['photo-1519085360753-af0119f7cbe7', '@marcus.t', 'Diamond Cut Eight'],
    ['photo-1574015974293-817f0ebebb74', '@kiana.w', 'Rose Dust Six'],
    ['photo-1529139574466-a303027c1d8b', '@nia.c', 'Iced Six'],
    ['photo-1506794778202-cad84cf45f1d', '@dre.m', 'Classic Six'],
    ['photo-1517841905240-472988babdf9', '@jaz.r', 'Iced Six'],
    ['photo-1522529599102-193c0d76b5b6', '@luis.p', 'Deep Cut Set'],
    ['photo-1544022613-e87ca75a784a', '@tay.b', 'Fang Six'],
    ['photo-1562004760-aceed7bb0fe3', '@chris.o', 'Silver Starter']
  ];
  const ugcHtml = UGC.map(([id, h, p]) => `<a class="ugc__i" href="#bestsellers"><img src="${IMG(id, 500, 625)}" alt="Customer photo placeholder" loading="lazy"><span class="ugc__cap"><span><b>${h}</b><span>${p}</span></span><span class="ugc__shop">Shop look</span></span></a>`).join('');
  document.getElementById('ugcTrack').innerHTML = ugcHtml + ugcHtml.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');

  /* =========================================================
     CART
     ========================================================= */
  const cartEl = document.getElementById('cart');
  const scrim = document.querySelector('.scrim');
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('grillzfactory_cart') || '[]'); } catch (e) { cart = []; }

  const ICONS = {
    care: '<svg viewBox="0 0 48 48"><rect x="17" y="14" width="14" height="26" rx="4" fill="url(#ug)"/><rect x="20" y="8" width="8" height="7" rx="2" fill="#c8902a"/><path d="M21 24h6M21 29h6" stroke="#5a3a08" stroke-width="1.5"/><defs><linearGradient id="ug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c1"/><stop offset="1" stop-color="#c8902a"/></linearGradient></defs></svg>',
    case: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="29" rx="15" ry="9" fill="#2a2215" stroke="#e3b04b" stroke-width="1.5"/><path d="M9 27c0-6 7-11 15-11s15 5 15 11" fill="#1d170e" stroke="#e3b04b" stroke-width="1.5"/><circle cx="24" cy="24" r="2" fill="#e3b04b"/></svg>',
    mold: '<svg viewBox="0 0 48 48"><path d="M10 30c0-9 6-15 14-15s14 6 14 15v3H10z" fill="#d9d2c4"/><path d="M15 30c0-6 4-10 9-10s9 4 9 10" fill="none" stroke="#9a8f7a" stroke-width="1.5" stroke-dasharray="2.5 2"/><rect x="21" y="33" width="6" height="8" rx="2" fill="#bfb6a4"/></svg>',
    plan: '<svg viewBox="0 0 48 48"><path d="M24 8l13 5v10c0 9-6 15-13 17-7-2-13-8-13-17V13z" fill="none" stroke="#e3b04b" stroke-width="2"/><path d="M18 24l4 4 8-9" fill="none" stroke="#e3b04b" stroke-width="2.2" stroke-linecap="round"/></svg>'
  };
  const ACC = {
    care: { id: 'care', title: 'Grillz Care Kit', sub: 'Polish cloth, cleaner & brush', price: 24, was: 32 },
    case: { id: 'case', title: 'Hard-Shell Travel Case', sub: 'Gold-lined, pocket size', price: 35 },
    mold: { id: 'mold', title: 'Spare Mold Kit', sub: 'Retake insurance', price: 15 },
    plan: { id: 'plan', title: 'Lifetime Polish Plan', sub: 'Free re-polish, forever', price: 29, was: 49 }
  };

  function save() { try { localStorage.setItem('grillzfactory_cart', JSON.stringify(cart)); } catch (e) { } }
  function keyOf(item) { return item.type === 'grill' ? 'g:' + JSON.stringify(item.cfg) : 'a:' + item.id; }

  function addToCart(item, silent) {
    const k = keyOf(item);
    const ex = cart.find((c) => c.key === k);
    if (ex) ex.qty += 1; else cart.push(Object.assign({ key: k, qty: 1 }, item));
    save(); renderCart();
    document.querySelectorAll('.hdr__count').forEach((c) => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
    if (!silent) openCart();
  }

  function upsellsFor() {
    const list = [];
    const grill = cart.find((c) => c.type === 'grill' && c.cfg.arch === 'top');
    const hasBottom = cart.some((c) => c.type === 'grill' && c.cfg.arch !== 'top');
    if (grill && !hasBottom) {
      const bc = Object.assign({}, grill.cfg, { arch: 'bottom', count: Math.min(6, grill.cfg.count), rush: false });
      const full = price(bc).total;
      list.push({ kind: 'bottom', cfg: bc, title: 'Matching Bottom Grill', sub: `${bc.count} teeth · same style & metal`, price: r5(full * 0.85), was: full });
    }
    ['care', 'case', 'plan', 'mold'].forEach((k) => { if (!cart.some((c) => c.id === k)) list.push(Object.assign({ kind: 'acc' }, ACC[k])); });
    return list.slice(0, 3);
  }

  function renderCart() {
    const items = document.getElementById('cartItems');
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const sub = cart.reduce((s, c) => s + c.qty * c.price, 0);
    document.querySelectorAll('[data-cart-count]').forEach((c) => (c.textContent = count));
    document.getElementById('cartEmpty').classList.toggle('is-on', !cart.length);
    items.innerHTML = cart.map((c, i) => `
      <li class="citem">
        <div class="citem__img">${c.type === 'grill' ? renderGrill(c.cfg, { ghosts: false, pad: 4 }) : ICONS[c.id]}</div>
        <div>
          <h4>${c.title}</h4>
          <p class="citem__spec">${c.spec || c.sub || ''}</p>
          ${c.type === 'grill' ? '<span class="citem__kit">✓ FREE MOLD KIT INCLUDED</span><br>' : ''}
          <div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease quantity">−</button><span>${c.qty}</span><button data-q="1" data-i="${i}" aria-label="Increase quantity">+</button></div>
        </div>
        <div class="citem__r"><b>${money(c.price * c.qty)}</b><button class="citem__rm" data-rm="${i}">Remove</button></div>
      </li>`).join('');
    // shipping bar
    const left = Math.max(0, FREE_SHIP - sub);
    document.getElementById('shipFill').style.width = Math.min(100, (sub / FREE_SHIP) * 100) + '%';
    document.getElementById('shipMsg').innerHTML = left > 0 ? `You're <b>${money(left)}</b> away from <b>free insured shipping</b>` : `✦ You've unlocked <b>free insured shipping</b>`;
    document.getElementById('cartSub').textContent = money(sub);
    document.getElementById('cartShip').textContent = sub >= FREE_SHIP ? 'FREE' : sub ? 'Calculated at checkout' : '—';
    document.getElementById('cartShip').className = sub >= FREE_SHIP ? 'free' : '';
    document.getElementById('cartInst').textContent = sub ? `Or 4 interest-free payments of ${money(sub / 4)} with Klarna or Afterpay` : '';
    document.getElementById('checkoutBtn').disabled = !cart.length;
    document.getElementById('checkoutBtn').style.opacity = cart.length ? 1 : .5;
    // upsells
    const ups = upsellsFor();
    document.getElementById('upsells').style.display = ups.length ? '' : 'none';
    document.getElementById('upsRow').innerHTML = ups.map((u, i) => `
      <div class="up">
        <div class="up__img">${u.kind === 'bottom' ? renderGrill(u.cfg, { ghosts: false, pad: 3 }) : ICONS[u.id]}</div>
        <div class="up__t"><b>${u.title}</b><small>${u.sub}</small><span>${money(u.price)}${u.was ? `<s>${money(u.was)}</s>` : ''}</span></div>
        <button class="up__add" data-up="${i}" aria-label="Add ${u.title}">+</button>
      </div>`).join('');
    document.getElementById('upsRow').onclick = (e) => {
      const b = e.target.closest('[data-up]'); if (!b) return;
      const u = ups[+b.dataset.up];
      if (u.kind === 'bottom') addToCart({ type: 'grill', cfg: u.cfg, title: 'Matching Bottom Grill', spec: describe(u.cfg) + ' · 15% off', price: u.price }, true);
      else addToCart({ type: 'acc', id: u.id, title: u.title, sub: u.sub, price: u.price }, true);
      toast(`${u.title} added ✦`);
    };
  }

  document.getElementById('cartItems').addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const c = cart[+q.dataset.i]; c.qty += +q.dataset.q; if (c.qty < 1) cart.splice(+q.dataset.i, 1); }
    if (rm) cart.splice(+rm.dataset.rm, 1);
    if (q || rm) { save(); renderCart(); }
  });

  function openCart() {
    cartEl.classList.add('is-on'); scrim.classList.add('is-on');
    cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
    setTimeout(() => cartEl.querySelector('.cart__x').focus(), 300);
    updateSticky();
  }
  function closeCart() {
    cartEl.classList.remove('is-on'); scrim.classList.remove('is-on');
    cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
    updateSticky();
  }
  document.querySelectorAll('[data-open-cart]').forEach((b) => b.addEventListener('click', openCart));
  document.querySelectorAll('[data-close-cart]').forEach((b) => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCart(); setMenu(false); } });

  const giftT = document.getElementById('giftToggle'), giftN = document.getElementById('giftNote');
  giftT.addEventListener('change', () => { giftN.hidden = !giftT.checked; if (giftT.checked) giftN.focus(); });
  document.getElementById('checkoutBtn').addEventListener('click', () => toast('Demo only — this goes to Shopify checkout on the live store'));

  let toastT;
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
  }

  renderCart();

  /* =========================================================
     STICKY MOBILE CTA
     ========================================================= */
  const sticky = document.getElementById('sticky');
  let pastHero = false, buyVisible = false, footVisible = false;
  function updateSticky() {
    const on = pastHero && !buyVisible && !footVisible && !cartEl.classList.contains('is-on');
    sticky.classList.toggle('is-on', on);
    sticky.setAttribute('aria-hidden', !on);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; updateSticky(); }).observe(document.querySelector('.hero'));
    new IntersectionObserver(([e]) => { buyVisible = e.isIntersecting; updateSticky(); }, { threshold: 0.1 }).observe(document.getElementById('builder'));
    new IntersectionObserver(([e]) => { footVisible = e.isIntersecting; updateSticky(); }).observe(document.querySelector('.ftr'));
  }

  /* =========================================================
     CRO NOTES ("Why this layout?")
     ========================================================= */
  const croBtn = document.getElementById('croBtn');
  const croTitles = {
    announce: 'Announcement bar', hero: 'Hero', marquee: 'Trust ticker', builder: 'Grillz builder', styles: 'Shop by style',
    best: 'Best sellers', how: 'How it works', karat: 'Gold guide', compare: 'Comparison', reviews: 'Reviews', ugc: 'Worn by', guar: 'Guarantees', faq: 'FAQ', final: 'Final CTA'
  };
  document.querySelectorAll('[data-cro]').forEach((el, i) => {
    const note = document.createElement('div');
    note.className = 'cro-note';
    note.setAttribute('data-n', i + 1);
    const key = Object.keys(croTitles).find((k) => el.classList.contains(k)) || '';
    note.innerHTML = `<b>Why this section · ${croTitles[key] || 'Section'}</b>${el.getAttribute('data-cro')}`;
    if (el.tagName === 'SECTION') el.insertBefore(note, el.firstChild); else el.after(note);
  });
  croBtn.addEventListener('click', () => {
    const on = !document.body.classList.contains('cro-on');
    document.body.classList.toggle('cro-on', on);
    croBtn.setAttribute('aria-pressed', on);
    croBtn.lastChild.textContent = on ? ' Hide notes' : ' Why this layout?';
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 50);
  });

  /* =========================================================
     SMOOTH SCROLL + ANIMATION (GSAP / Lenis, progressive)
     ========================================================= */
  function scrollToEl(sel) {
    const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
    if (!el) return;
    const off = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr-h')) || 72) + 1;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: off, duration: 1.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + off, behavior: 'smooth' });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#' ) { e.preventDefault(); return; }
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    if (a.hasAttribute('data-close-cart')) closeCart();
    scrollToEl(id === '#top' ? document.body : t);
  });

  window.addEventListener('load', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.Lenis && !reduce) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis;
      document.documentElement.classList.add('lenis');
      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }
    if (!window.gsap || !window.ScrollTrigger || reduce) { document.documentElement.classList.add('no-gsap'); return; }
    gsap.registerPlugin(ScrollTrigger);

    // hero intro
    gsap.from('.hero__h .line>span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.09 });
    gsap.from('.hero__sub, .hero__ctas, .hero__proof', { y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: 0.1, delay: .35 });
    gsap.from('.hero__stage', { scale: .9, opacity: 0, duration: 1.4, ease: 'power3.out', delay: .1 });
    gsap.to('.hero__stage', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // section reveals
    const targets = '.sec__head, .bld__preview, .step, .buy, .scard, .pcard, .steps__i, .kcard, .compare__copy, .ctable, .rev__score, .rcard, .guar__i, .faq__side, .acc details, .final__in>*';
    const els = [...document.querySelectorAll(targets)];
    const vh = window.innerHeight;
    // only hide things that are below the fold right now, so nothing visible ever flashes away
    const hidden = els.filter((el) => el.getBoundingClientRect().top > vh * 0.92);
    hidden.forEach((el) => el.classList.add('rv'));
    const io = new IntersectionObserver((entries) => {
      const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!batch.length) return;
      batch.forEach((el) => io.unobserve(el));
      gsap.to(batch, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: 0.07, overwrite: true });
    }, { rootMargin: '0px 0px -6% 0px' });
    hidden.forEach((el) => io.observe(el));

    // how-it-works progress bar
    gsap.fromTo('.how__fill', { scaleX: .08 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 45%', scrub: true } });

    // rating bars
    gsap.from('.rev__bars i', { scaleX: 0, transformOrigin: 'left', duration: 1.2, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: '.rev__bars', start: 'top 85%' } });

    // footer word
    gsap.from('.ftr__word', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.ftr__word', start: 'top 95%' } });
  });

  hydrateRenders();
})();
