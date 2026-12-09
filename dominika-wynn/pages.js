/* Grillz Factory — inner pages (builder, shop, product, try-on, info pages)
   Shares the data, pricing, SVG renderer and cart with the homepage (script.js). */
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
    enamel: ['#fffdf7', '#f1e9d6', '#d6c9ac', '#8c7d62', '#e7ddc6'],
    silver: ['#fbfcfd', '#d5d9de', '#949aa3', '#454a51', '#c5cad0']
  };
  function palette(cfg) {
    if (cfg.metal === 'enamel') return PALETTES.enamel;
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
     SHARED HELPERS (inner pages)
     ========================================================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const PAGE = document.body.dataset.page || '';
  const ROOT = '../';
  const IMG = (id, w, h) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
  const DESIGN_KEY = 'grillzfactory_design';
  const DEFAULT_CFG = { arch: 'top', count: 6, style: 'diamond', metal: '14k', tone: 'yellow', dust: false, rush: false };
  const loadDesign = () => { try { return JSON.parse(localStorage.getItem(DESIGN_KEY) || 'null'); } catch (e) { return null; } };
  const saveDesign = (cfg) => { try { localStorage.setItem(DESIGN_KEY, JSON.stringify(cfg)); } catch (e) { } };
  const goBuilder = (cfg) => { saveDesign(Object.assign({}, DEFAULT_CFG, cfg)); location.href = ROOT + 'builder/index.html'; };
  const fixTone = (cfg) => Object.assign({}, cfg, { tone: isSilver(cfg.metal) ? 'white' : (cfg.tone || 'yellow') });
  let updateSticky = () => {};

  /* ---------- mouth renderer: your grillz shown in a smile ---------- */
  const SKINS = [
    { skin: ['#f3cfae', '#e0ad85', '#c58b63'], lip: ['#d98c80', '#b5655b'] },
    { skin: ['#cf9668', '#b07548', '#8a5432'], lip: ['#ad6250', '#874332'] },
    { skin: ['#8f5d3f', '#6f432a', '#4d2c1a'], lip: ['#71402f', '#52281b'] }
  ];
  const innerSvg = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  function renderMouth(cfg, sk, opts) {
    opts = opts || {};
    const id = 'mo' + (++uid);
    const S = SKINS[sk == null ? 1 : sk];
    const open = 'M18,112 C70,26 350,26 402,112 C350,214 70,214 18,112 Z';
    const nat = innerSvg(renderGrill({ arch: 'both', count: 10, style: 'solid', metal: 'enamel', tone: 'white' }, { ghosts: false }));
    const grill = cfg ? innerSvg(renderGrill(fixTone(cfg), { ghosts: false, sheen: opts.sheen })) : '';
    const size = opts.size ? `width="${opts.size[0]}" height="${opts.size[1]}" ` : '';
    return `<svg class="mouth" ${size}viewBox="-20 -10 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grillz shown in a smile">
      <defs>
        <radialGradient id="${id}s" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="${S.skin[0]}"/><stop offset=".6" stop-color="${S.skin[1]}"/><stop offset="1" stop-color="${S.skin[2]}"/></radialGradient>
        <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S.lip[0]}"/><stop offset="1" stop-color="${S.lip[1]}"/></linearGradient>
        <radialGradient id="${id}i" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#4a1418"/><stop offset="1" stop-color="#12030a"/></radialGradient>
        <clipPath id="${id}c"><path d="${open}"/></clipPath>
      </defs>
      <rect x="-20" y="-10" width="460" height="250" fill="url(#${id}s)"/>
      <g clip-path="url(#${id}c)">
        <rect x="-20" y="-10" width="460" height="250" fill="url(#${id}i)"/>
        <ellipse cx="210" cy="150" rx="130" ry="34" fill="#8a3038" opacity=".55"/>
        <path d="M-20,-10 H440 V28 Q210,78 -20,28 Z" fill="#c25a63"/>
        <path d="M-20,250 H440 V160 Q210,206 -20,160 Z" fill="#b8525b"/>
        ${nat}${grill}
        <path d="${open}" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="22"/>
      </g>
      <path d="M8,112 C60,4 170,-4 210,18 C250,-4 360,4 412,112 L402,112 C350,26 70,26 18,112 Z" fill="url(#${id}l)"/>
      <path d="M8,112 L18,112 C70,214 350,214 402,112 L412,112 C372,252 48,252 8,112 Z" fill="url(#${id}l)"/>
      <ellipse cx="210" cy="224" rx="70" ry="6" fill="#fff" opacity=".18"/>
      <path d="M120,24 C160,14 190,20 210,30" stroke="#fff" stroke-opacity=".15" stroke-width="3" fill="none"/>
    </svg>`;
  }

  /* ---------- catalog ---------- */
  const CATALOG = [
    { id: 'classic-six', name: 'The Classic Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 612, badge: 'Best seller' },
    { id: 'diamond-cut-eight', name: 'Diamond Cut Eight', cfg: { arch: 'top', count: 8, style: 'diamond', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 408, badge: 'Trending' },
    { id: 'iced-out-six', name: 'Iced Out Six', cfg: { arch: 'top', count: 6, style: 'iced', metal: '14k', tone: 'white' }, rate: 4.9, n: 287, badge: 'Iced' },
    { id: 'gold-fang-six', name: 'Gold Fang Six', cfg: { arch: 'top', count: 6, style: 'fangs', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 231, badge: 'New' },
    { id: 'moissanite-six', name: 'Moissanite Silver Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: 'silvermoi', tone: 'white' }, rate: 4.8, n: 176, badge: 'Affordable ice' },
    { id: 'diamond-cut-set', name: 'Diamond Cut Full Set', cfg: { arch: 'both', count: 8, style: 'diamond', metal: '10k', tone: 'yellow' }, rate: 4.9, n: 154, badge: 'Save 10%' },
    { id: 'open-face-four', name: 'Open Face Four', cfg: { arch: 'top', count: 4, style: 'open', metal: '10k', tone: 'yellow' }, rate: 4.8, n: 199 },
    { id: 'rose-dust-six', name: 'Rose Diamond Dust Six', cfg: { arch: 'top', count: 6, style: 'diamond', metal: '14k', tone: 'rose', dust: true }, rate: 4.8, n: 121 },
    { id: 'silver-starter-six', name: 'Silver Starter Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: 'silver', tone: 'white' }, rate: 4.8, n: 344, badge: 'Under $300' },
    { id: 'white-gold-fangs', name: 'White Gold Fang Six', cfg: { arch: 'top', count: 6, style: 'fangs', metal: '14k', tone: 'white' }, rate: 4.9, n: 98 },
    { id: 'iced-full-set', name: 'Iced Out Full Set', cfg: { arch: 'both', count: 8, style: 'iced', metal: '18k', tone: 'yellow' }, rate: 5.0, n: 64, badge: 'Statement' },
    { id: 'bottom-solid-six', name: 'Bottom Solid Six', cfg: { arch: 'bottom', count: 6, style: 'solid', metal: '14k', tone: 'yellow' }, rate: 4.8, n: 142 },
    { id: 'rose-open-six', name: 'Rose Open Face Six', cfg: { arch: 'top', count: 6, style: 'open', metal: '14k', tone: 'rose' }, rate: 4.8, n: 87 },
    { id: 'silver-iced-eight', name: 'Moissanite Iced Eight', cfg: { arch: 'top', count: 8, style: 'iced', metal: 'silvermoi', tone: 'white' }, rate: 4.7, n: 133 }
  ];
  const byId = (id) => CATALOG.find((p) => p.id === id);
  const swatch = { yellow: 'linear-gradient(135deg,#fff0bd,#e2a93c)', white: 'linear-gradient(135deg,#fff,#a9afb8)', rose: 'linear-gradient(135deg,#ffe0d2,#c8735a)' };
  function pcard(p) {
    const pr = price(p.cfg);
    return `<article class="pcard" data-id="${p.id}">
      <div class="pcard__img">${p.badge ? `<span class="pcard__badge">${p.badge}</span>` : ''}
        <a class="pcard__lnk" href="${ROOT}product/index.html#${p.id}" aria-label="View ${p.name}"></a>
        ${renderGrill(p.cfg, { ghosts: false, aspect: 1.3 })}
        <div class="pcard__qa"><button class="btn btn--gold" data-quick="${p.id}">Quick Add</button><button class="btn btn--ghost" data-custom="${p.id}">Customize</button></div>
      </div>
      <div class="pcard__b">
        <div class="pcard__rate"><span class="stars">★★★★★</span>${p.rate} (${p.n})</div>
        <h3><a href="${ROOT}product/index.html#${p.id}">${p.name}</a></h3>
        <span class="pcard__spec">${describe(p.cfg)}</span>
        <div class="pcard__price">${money(pr.total)} <small>or 4 × ${money(pr.total / 4)}</small></div>
        <div class="pcard__sw">${isSilver(p.cfg.metal) ? `<i style="background:${swatch.white}" title="Silver"></i>` : ['yellow', 'white', 'rose'].map((t) => `<i style="background:${swatch[t]}" title="${TONES[t]}"></i>`).join('')}</div>
      </div>
    </article>`;
  }
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-quick]'), c = e.target.closest('[data-custom]');
    const btn = q || c; if (!btn) return;
    const p = byId(btn.dataset.quick || btn.dataset.custom); if (!p) return;
    if (q) addToCart({ type: 'grill', cfg: fixTone(p.cfg), title: p.name, spec: describe(p.cfg), price: price(p.cfg).total });
    else goBuilder(p.cfg);
  });

  const REVIEWS = [
    { n: 'Marcus T.', av: 'photo-1506794778202-cad84cf45f1d', t: 'Fit like they grew there', b: 'Was nervous about doing the mold myself but the video made it easy. Snapped in perfect first try. Zero gaps.', p: 'diamond-cut-eight' },
    { n: 'Jaz R.', av: 'photo-1517841905240-472988babdf9', t: 'The shine is unreal', b: 'Got the iced six in white gold. Every light in the club hits it. People stop me on the street weekly.', p: 'iced-out-six' },
    { n: 'Dre M.', av: 'photo-1522529599102-193c0d76b5b6', t: 'Faster than they promised', b: 'Kit came in 2 days, grillz came 11 days after I sent the mold. Tracking the whole way.', p: 'classic-six' },
    { n: 'Kiana W.', av: 'photo-1573496359142-b8d87734a5a2', t: 'Real gold, you can tell', b: 'Had a cheap pair before that turned green. These are stamped 14k with a certificate. Night and day.', p: 'rose-dust-six' },
    { n: 'Luis P.', av: 'photo-1562004760-aceed7bb0fe3', t: 'They remade it, no questions', b: 'Messed up my first mold. They sent a new kit free and the second pair is perfect.', p: 'diamond-cut-set' },
    { n: 'Tay B.', av: 'photo-1507679799987-c73779587ccf', t: 'Builder made it so easy', b: 'Loved seeing the price change live. Split it in 4 payments and it still felt like a luxury purchase.', p: 'gold-fang-six' }
  ];
  function reviewCards(list) {
    return list.map((r) => {
      const p = byId(r.p);
      return `<article class="rcard">
        <div class="rcard__top"><img class="rcard__av" src="${IMG(r.av, 96, 96)}" alt="" loading="lazy" width="44" height="44">
          <span class="rcard__who">${r.n}<small>✓ Verified buyer</small></span><span class="stars">★★★★★</span></div>
        <h4>${r.t}</h4><p>${r.b}</p>
        <div class="rcard__prod"><span class="r">${renderGrill(p.cfg, { ghosts: false, pad: 3 })}</span>Purchased: ${p.name}</div>
      </article>`;
    }).join('');
  }
  $$('[data-reviews]').forEach((el) => { const n = +el.dataset.reviews || 3; el.innerHTML = reviewCards(REVIEWS.slice(0, n)); });
  $$('[data-related]').forEach((el) => {
    const skip = el.dataset.related;
    el.innerHTML = CATALOG.filter((p) => p.id !== skip).slice(0, 4).map(pcard).join('');
  });

  /* =========================================================
     HEADER + MOBILE MENU + ANNOUNCEMENT
     ========================================================= */
  (function () {
    const ps = $$('.announce__track p'); let i = 0;
    if (ps.length < 2) return;
    setInterval(() => {
      const cur = ps[i]; cur.classList.remove('is-on'); cur.classList.add('is-out');
      setTimeout(() => cur.classList.remove('is-out'), 650);
      i = (i + 1) % ps.length; ps[i].classList.add('is-on');
    }, 4200);
  })();
  const hdr = $('.hdr');
  const onScrollHdr = () => hdr && hdr.classList.toggle('is-solid', window.scrollY > 30);
  window.addEventListener('scroll', onScrollHdr, { passive: true }); onScrollHdr();
  const burger = $('[data-open-menu]'), mnav = $('.mnav');
  function setMenu(open) {
    if (!burger) return;
    burger.setAttribute('aria-expanded', open); mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', !open); document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('.mnav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  const ddBtn = $('.nav__ddbtn');
  if (ddBtn) {
    ddBtn.addEventListener('click', () => { const dd = ddBtn.parentElement; const o = !dd.classList.contains('is-open'); dd.classList.toggle('is-open', o); ddBtn.setAttribute('aria-expanded', o); });
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav__dd')) { ddBtn.parentElement.classList.remove('is-open'); ddBtn.setAttribute('aria-expanded', 'false'); } });
  }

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
     PAGE: BUILDER (custom grillz product page)
     ========================================================= */
  function initBuilder() {
    const form = $('#bldForm'); if (!form) return;
    const styleOpts = $('#styleOpts'), stage = $('#bldRender');
    const state = Object.assign({}, DEFAULT_CFG, loadDesign() || {});
    let view = 'grill', skin = 1;

    function applyState() {
      ['arch', 'count', 'metal', 'tone'].forEach((k) => { const el = form.querySelector(`input[name=${k}][value="${state[k]}"]`); if (el) el.checked = true; });
      ['dust', 'rush'].forEach((k) => { const el = form.querySelector(`input[name=${k}]`); if (el) el.checked = !!state[k]; });
    }
    function buildStyleOptions() {
      styleOpts.innerHTML = STYLE_ORDER.map((k) => {
        const st = STYLES[k];
        return `<label class="opt"><input type="radio" name="style" value="${k}" ${k === state.style ? 'checked' : ''}>
          <span class="opt__box"><span class="opt__thumb">${renderGrill(fixTone({ arch: 'top', count: 4, style: k, metal: state.metal, tone: state.tone }), { ghosts: false, pad: 4 })}</span>
          <b>${st.name}</b><span class="opt__price">${money(st.per * METALS[state.metal].mult)}/tooth</span>${k === 'diamond' ? '<small>Most popular</small>' : ''}</span></label>`;
      }).join('');
    }
    function readForm() {
      const fd = new FormData(form);
      state.arch = fd.get('arch'); state.count = +fd.get('count'); state.style = fd.get('style') || state.style;
      state.metal = fd.get('metal'); state.tone = fd.get('tone') || state.tone || 'yellow';
      state.dust = !!fd.get('dust'); state.rush = !!fd.get('rush');
    }
    function etaDate(rush) { const d = new Date(); d.setDate(d.getDate() + 6 + (rush ? 7 : 14)); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
    function syncDisabled() {
      $$('input[name=tone]', form).forEach((t) => { t.disabled = isSilver(state.metal); });
      $('#toneNote').textContent = isSilver(state.metal) ? '.925 silver comes in bright white' : '';
      const du = form.querySelector('input[name=dust]');
      du.disabled = state.style === 'iced' || state.metal === 'silvermoi';
      du.closest('.add').style.opacity = du.disabled ? .4 : 1;
      du.closest('.add').querySelector('small').textContent = state.style === 'iced' ? 'Already fully iced' : state.metal === 'silvermoi' ? 'Already set with moissanite' : 'Sparkle finish';
      form.querySelector('[data-add-price=dust]').textContent = '+' + money(ADDONS.dust * (state.arch === 'both' ? 2 : 1));
    }
    let lastKey = '';
    function update(animate) {
      readForm(); syncDisabled();
      const k = state.metal + state.tone;
      if (k !== lastKey) { buildStyleOptions(); lastKey = k; }
      const cfg = fixTone(state);
      stage.innerHTML = view === 'mouth' ? renderMouth(cfg, skin, { sheen: true }) : renderGrill(cfg, { ghosts: true, sheen: true, aspect: 1.6, pad: 12 });
      stage.classList.toggle('is-mouth', view === 'mouth');
      if (animate) { stage.classList.remove('pulse'); void stage.offsetWidth; stage.classList.add('pulse'); }
      const pr = price(state);
      $('#bldPrice').textContent = money(pr.total);
      $('#bldWas').textContent = pr.was ? money(pr.was) : '';
      $('#bldInstall').textContent = `or 4 × ${money(pr.total / 4)} interest-free`;
      $('#bldEta').textContent = `Est. in your hands by ${etaDate(state.rush)}`;
      $('#bldShip').textContent = pr.total >= FREE_SHIP ? '✦ This design ships free & fully insured' : `Add ${money(FREE_SHIP - pr.total)} more for free insured shipping`;
      $('#bldTag').textContent = view === 'mouth' ? 'Preview · final image uses CAD renders' : STYLES[state.style].desc;
      const extras = [state.dust && state.style !== 'iced' && state.metal !== 'silvermoi' && 'Dust', state.rush && 'Rush'].filter(Boolean);
      $('#bldSummary').innerHTML = `
        <li><span>Row</span>${state.arch === 'both' ? 'Top + Bottom' : state.arch === 'top' ? 'Top' : 'Bottom'}</li>
        <li><span>Teeth</span>${state.count}${state.arch === 'both' ? ' per row' : ''}</li>
        <li><span>Style</span>${STYLES[state.style].short}</li>
        <li><span>Metal</span>${metalLabel(state)}</li>
        <li><span>Extras</span>${extras.length ? extras.join(', ') : 'None'}</li>
        <li><span>Mold kit</span><b style="color:var(--ok)">Free</b></li>`;
      $$('[data-live-price]').forEach((el) => (el.textContent = money(pr.total)));
      saveDesign(cfg);
    }
    $$('[data-view]').forEach((b) => b.addEventListener('click', () => {
      view = b.dataset.view;
      $$('[data-view]').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
      $('#skinRow').hidden = view !== 'mouth';
      update(true);
    }));
    $$('[data-skin]').forEach((b) => b.addEventListener('click', () => {
      skin = +b.dataset.skin;
      $$('[data-skin]').forEach((x) => x.classList.toggle('is-on', x === b));
      update(false);
    }));
    form.addEventListener('change', () => update(true));
    const add = () => { readForm(); const cfg = fixTone(state); addToCart({ type: 'grill', cfg, title: `Custom ${STYLES[cfg.style].name} Grillz`, spec: describe(cfg), price: price(cfg).total }); };
    $('#bldAdd').addEventListener('click', add);
    const barAdd = $('#barAdd'); if (barAdd) barAdd.addEventListener('click', add);
    applyState(); buildStyleOptions(); lastKey = state.metal + state.tone; update(false);

    // mobile add-to-cart bar
    const bar = $('#pdpBar');
    if (bar && 'IntersectionObserver' in window) {
      let buyVis = true, footVis = false;
      updateSticky = () => { const on = !buyVis && !footVis && !$('#cart').classList.contains('is-on'); bar.classList.toggle('is-on', on); };
      new IntersectionObserver(([e]) => { buyVis = e.isIntersecting; updateSticky(); }, { threshold: 0 }).observe($('#buyBox'));
      new IntersectionObserver(([e]) => { footVis = e.isIntersecting; updateSticky(); }).observe($('.ftr'));
    }
  }

  /* =========================================================
     PAGE: SHOP (collection)
     ========================================================= */
  function initShop() {
    const grid = $('#shopGrid'); if (!grid) return;
    let fStyle = 'all', fMetal = 'all', sort = 'featured';
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('style=')) fStyle = h.slice(6);
    if (h.startsWith('metal=')) fMetal = h.slice(6);
    const metalOk = (p) => fMetal === 'all' || (fMetal === 'gold' ? !isSilver(p.cfg.metal) : p.cfg.metal === fMetal);
    function render() {
      $$('[data-fstyle]').forEach((c) => c.classList.toggle('is-on', c.dataset.fstyle === fStyle));
      $('#fMetal').value = fMetal; $('#fSort').value = sort;
      let list = CATALOG.filter((p) => (fStyle === 'all' || p.cfg.style === fStyle) && metalOk(p));
      if (sort === 'low') list = list.slice().sort((a, b) => price(a.cfg).total - price(b.cfg).total);
      if (sort === 'high') list = list.slice().sort((a, b) => price(b.cfg).total - price(a.cfg).total);
      if (sort === 'rated') list = list.slice().sort((a, b) => b.rate - a.rate || b.n - a.n);
      const cards = list.map(pcard);
      const promo = `<a class="promo" href="${ROOT}builder/index.html">
        <span class="promo__r">${renderGrill({ arch: 'top', count: 6, style: fStyle !== 'all' ? fStyle : 'diamond', metal: '14k', tone: 'yellow' }, { ghosts: false, sheen: true })}</span>
        <span class="eyebrow"><span class="dot"></span> Can't find it?</span>
        <strong>Build your own in 2 minutes</strong><span class="promo__go">Open the builder →</span></a>`;
      cards.splice(Math.min(2, cards.length), 0, promo);
      grid.innerHTML = list.length ? cards.join('') : `<div class="shop__empty"><p>No grillz match those filters yet.</p><button class="btn btn--ghost" data-reset>Clear filters</button></div>`;
      $('#shopCount').textContent = `${list.length} ${list.length === 1 ? 'design' : 'designs'}`;
    }
    $$('[data-fstyle]').forEach((c) => c.addEventListener('click', () => { fStyle = c.dataset.fstyle; render(); }));
    $('#fMetal').addEventListener('change', (e) => { fMetal = e.target.value; render(); });
    $('#fSort').addEventListener('change', (e) => { sort = e.target.value; render(); });
    grid.addEventListener('click', (e) => { if (e.target.closest('[data-reset]')) { fStyle = 'all'; fMetal = 'all'; render(); } });
    window.addEventListener('hashchange', () => location.reload());
    render();
  }

  /* =========================================================
     PAGE: PRODUCT (ready-made design)
     ========================================================= */
  function initProduct() {
    const root = $('#pdp'); if (!root) return;
    const p = byId(location.hash.slice(1)) || byId('diamond-cut-eight');
    const cfg = Object.assign({ dust: false, rush: false }, fixTone(p.cfg));
    let view = 'grill', skin = 1;
    document.title = `${p.name} — Grillz Factory`;
    $$('[data-pname]').forEach((el) => (el.textContent = p.name));
    $('#pRate').innerHTML = `<span class="stars">★★★★★</span> <b>${p.rate}</b> · ${p.n} reviews`;
    if (p.badge) { $('#pBadge').textContent = p.badge; $('#pBadge').hidden = false; }
    const views = {
      grill: () => renderGrill(cfg, { ghosts: false, sheen: true, aspect: 1.35, pad: 16 }),
      mouth: () => renderMouth(cfg, skin, { sheen: true }),
      close: () => renderGrill(Object.assign({}, cfg, { arch: cfg.arch === 'bottom' ? 'bottom' : 'top', count: 2 }), { ghosts: false, sheen: true, aspect: 1.35, pad: 4 }),
      box: () => `<div class="case"><div class="case__lid"></div><div class="case__in">${renderGrill(cfg, { ghosts: false, pad: 6 })}</div><span class="case__logo">GRILLZ FACTORY</span></div>`
    };
    function paint() {
      $('#pStage').innerHTML = views[view]();
      $('#pStage').className = 'gal__stage is-' + view;
      $$('.gal__th').forEach((t) => {
        t.classList.toggle('is-on', t.dataset.pv === view);
        const v = t.dataset.pv;
        t.querySelector('span').innerHTML = v === 'box' ? '<svg viewBox="0 0 40 30"><rect x="4" y="8" width="32" height="18" rx="5" fill="#1d170e" stroke="#e3b04b"/><path d="M4 14h32" stroke="#e3b04b"/></svg>' : views[v]();
      });
      $('#skinRow').hidden = view !== 'mouth';
    }
    function priceUp() {
      const pr = price(cfg);
      $('#pPrice').textContent = money(pr.total);
      $('#pWas').textContent = pr.was ? money(pr.was) : '';
      $('#pInst').textContent = `or 4 interest-free payments of ${money(pr.total / 4)}`;
      $('#pSpec').textContent = describe(cfg);
      $('#pShip').textContent = pr.total >= FREE_SHIP ? '✦ Ships free & fully insured' : `Add ${money(FREE_SHIP - pr.total)} more for free insured shipping`;
      $('#pTone').hidden = isSilver(cfg.metal);
      $$('[data-live-price]').forEach((el) => (el.textContent = money(pr.total)));
    }
    // options
    $('#pMetal').innerHTML = Object.keys(METALS).map((m) => `<label class="opt"><input type="radio" name="pmetal" value="${m}" ${m === cfg.metal ? 'checked' : ''}><span class="opt__box"><b>${METALS[m].short}</b><small>${money(price(Object.assign({}, cfg, { metal: m })).total)}</small></span></label>`).join('');
    $('#pTone').innerHTML = Object.keys(TONES).map((t) => `<label class="tone"><input type="radio" name="ptone" value="${t}" ${t === cfg.tone ? 'checked' : ''}><span class="tone__sw tone__sw--${t}"></span><span>${TONES[t]}</span></label>`).join('');
    $('#pArch').innerHTML = [['top', 'Top'], ['bottom', 'Bottom'], ['both', 'Top + Bottom']].map(([v, l]) => `<label class="opt"><input type="radio" name="parch" value="${v}" ${v === cfg.arch ? 'checked' : ''}><span class="opt__box"><b>${l}</b>${v === 'both' ? '<small class="save">Save 10%</small>' : ''}</span></label>`).join('');
    root.addEventListener('change', (e) => {
      const t = e.target;
      if (t.name === 'pmetal') { cfg.metal = t.value; if (isSilver(cfg.metal)) cfg.tone = 'white'; else if (!cfg.tone) cfg.tone = 'yellow'; }
      if (t.name === 'ptone') cfg.tone = t.value;
      if (t.name === 'parch') cfg.arch = t.value;
      if (/^p(metal|tone|arch)$/.test(t.name)) { paint(); priceUp(); }
    });
    $$('.gal__th').forEach((t) => t.addEventListener('click', () => { view = t.dataset.pv; paint(); }));
    $$('[data-skin]').forEach((b) => b.addEventListener('click', () => { skin = +b.dataset.skin; $$('[data-skin]').forEach((x) => x.classList.toggle('is-on', x === b)); paint(); }));
    const add = () => addToCart({ type: 'grill', cfg: Object.assign({}, cfg), title: p.name, spec: describe(cfg), price: price(cfg).total });
    $('#pAdd').addEventListener('click', add);
    const barAdd = $('#barAdd'); if (barAdd) barAdd.addEventListener('click', add);
    $('#pCustom').addEventListener('click', () => goBuilder(cfg));
    $('#pTry').addEventListener('click', (e) => { saveDesign(cfg); });
    // complete the look
    function look() {
      const list = [];
      if (cfg.arch === 'top') { const bc = Object.assign({}, cfg, { arch: 'bottom' }); const full = price(bc).total; list.push({ kind: 'grill', cfg: bc, title: 'Matching Bottom', sub: 'Same style & metal · 15% off', price: r5(full * 0.85), was: full }); }
      ['care', 'case'].forEach((k) => list.push(Object.assign({ kind: 'acc' }, ACC[k])));
      $('#pLook').innerHTML = list.map((u, i) => `<div class="up"><div class="up__img">${u.kind === 'grill' ? renderGrill(u.cfg, { ghosts: false, pad: 3 }) : ICONS[u.id]}</div>
        <div class="up__t"><b>${u.title}</b><small>${u.sub}</small><span>${money(u.price)}${u.was ? `<s>${money(u.was)}</s>` : ''}</span></div>
        <button class="up__add" data-look="${i}" aria-label="Add ${u.title}">+</button></div>`).join('');
      $('#pLook').onclick = (e) => {
        const b = e.target.closest('[data-look]'); if (!b) return; const u = list[+b.dataset.look];
        if (u.kind === 'grill') addToCart({ type: 'grill', cfg: u.cfg, title: 'Matching Bottom Grill', spec: describe(u.cfg) + ' · 15% off', price: u.price }, true);
        else addToCart({ type: 'acc', id: u.id, title: u.title, sub: u.sub, price: u.price }, true);
        toast(`${u.title} added ✦`);
      };
    }
    root.addEventListener('change', look);
    window.addEventListener('hashchange', () => location.reload());
    paint(); priceUp(); look();
    const bar = $('#pdpBar');
    if (bar && 'IntersectionObserver' in window) {
      let buyVis = true, footVis = false;
      updateSticky = () => { const on = !buyVis && !footVis && !$('#cart').classList.contains('is-on'); bar.classList.toggle('is-on', on); };
      new IntersectionObserver(([e]) => { buyVis = e.isIntersecting; updateSticky(); }).observe($('#pAdd'));
      new IntersectionObserver(([e]) => { footVis = e.isIntersecting; updateSticky(); }).observe($('.ftr'));
    }
  }

  /* =========================================================
     PAGE: TRY-ON (selfie + watermark)
     ========================================================= */
  function initTry() {
    const stage = $('#tStage'); if (!stage) return;
    const photo = $('#tPhoto'), ov = $('#tGrill'), file = $('#tFile');
    let cfg = Object.assign({}, DEFAULT_CFG, loadDesign() || {});
    let pos = { x: .5, y: .5, s: .45, r: 0 };
    let hasPhoto = false;

    function chips() {
      $('#tStyles').innerHTML = STYLE_ORDER.map((k) => `<button class="tchip${k === cfg.style ? ' is-on' : ''}" data-tstyle="${k}">${STYLES[k].short}</button>`).join('');
      $('#tMetals').innerHTML = Object.keys(METALS).map((m) => `<button class="tchip${m === cfg.metal ? ' is-on' : ''}" data-tmetal="${m}">${METALS[m].short}</button>`).join('');
      $('#tTones').innerHTML = isSilver(cfg.metal) ? '' : Object.keys(TONES).map((t) => `<button class="tchip tchip--sw${t === cfg.tone ? ' is-on' : ''}" data-ttone="${t}"><i style="background:${swatch[t]}"></i>${TONES[t]}</button>`).join('');
      $('#tArch').innerHTML = [['top', 'Top'], ['bottom', 'Bottom'], ['both', 'Top + Bottom']].map(([v, l]) => `<button class="tchip${v === cfg.arch ? ' is-on' : ''}" data-tarch="${v}">${l}</button>`).join('');
    }
    function paint() {
      const c = fixTone(cfg);
      ov.innerHTML = renderGrill(c, { ghosts: false, pad: 2 });
      ov.style.left = pos.x * 100 + '%'; ov.style.top = pos.y * 100 + '%'; ov.style.width = pos.s * 100 + '%';
      ov.style.transform = `translate(-50%,-50%) rotate(${pos.r}deg)`;
      $('#tName').textContent = `${STYLES[c.style].name} · ${describe(c)}`;
      $('#tPrice').textContent = money(price(c).total);
      saveDesign(c);
      if (!hasPhoto) $('#tEmptyR').innerHTML = renderMouth(c, 1);
    }
    $('.try__panel').addEventListener('click', (e) => {
      const b = e.target.closest('.tchip'); if (!b) return;
      if (b.dataset.tstyle) cfg.style = b.dataset.tstyle;
      if (b.dataset.tmetal) cfg.metal = b.dataset.tmetal;
      if (b.dataset.ttone) cfg.tone = b.dataset.ttone;
      if (b.dataset.tarch) cfg.arch = b.dataset.tarch;
      chips(); paint();
    });
    function usePhoto(src, demo) {
      photo.onload = () => {
        hasPhoto = true; stage.classList.add('has-photo');
        pos = demo ? { x: .5, y: cfg.arch === 'bottom' ? .7 : cfg.arch === 'both' ? .54 : .38, s: .5, r: 0 } : { x: .5, y: .62, s: .34, r: 0 };
        $('#tSize').value = Math.round(pos.s * 100); $('#tRot').value = 0;
        paint();
      };
      photo.src = src;
    }
    file.addEventListener('change', () => {
      const f = file.files && file.files[0]; if (!f) return;
      const rd = new FileReader(); rd.onload = () => usePhoto(rd.result, false); rd.readAsDataURL(f);
    });
    $$('[data-upload]').forEach((b) => b.addEventListener('click', () => file.click()));
    $('#tDemo').addEventListener('click', () => usePhoto('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(renderMouth(null, 1, { size: [920, 500] })), true));
    $('#tSize').addEventListener('input', (e) => { pos.s = e.target.value / 100; paint(); });
    $('#tRot').addEventListener('input', (e) => { pos.r = +e.target.value; paint(); });
    // drag to place
    let drag = null;
    ov.addEventListener('pointerdown', (e) => { if (!hasPhoto) return; drag = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }; ov.setPointerCapture(e.pointerId); ov.classList.add('is-drag'); });
    ov.addEventListener('pointermove', (e) => {
      if (!drag) return; const r = stage.getBoundingClientRect();
      pos.x = Math.min(1, Math.max(0, drag.px + (e.clientX - drag.x) / r.width));
      pos.y = Math.min(1, Math.max(0, drag.py + (e.clientY - drag.y) / r.height));
      paint();
    });
    const end = () => { drag = null; ov.classList.remove('is-drag'); };
    ov.addEventListener('pointerup', end); ov.addEventListener('pointercancel', end);

    const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
    async function makeImage() {
      const nw = photo.naturalWidth, nh = photo.naturalHeight;
      const k = Math.min(1, 1600 / Math.max(nw, nh));
      const W = Math.round(nw * k), H = Math.round(nh * k);
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const ctx = cv.getContext('2d');
      ctx.drawImage(photo, 0, 0, W, H);
      const svg = renderGrill(fixTone(cfg), { ghosts: false, pad: 2 });
      const vb = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
      const gw = pos.s * W, gh = gw * vb[3] / vb[2];
      const gimg = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${Math.round(gw * 2)}" height="${Math.round(gh * 2)}" `)));
      ctx.save(); ctx.translate(pos.x * W, pos.y * H); ctx.rotate(pos.r * Math.PI / 180); ctx.drawImage(gimg, -gw / 2, -gh / 2, gw, gh); ctx.restore();
      // watermark strip
      const sh = Math.max(56, Math.round(W * 0.085));
      const g = ctx.createLinearGradient(0, H - sh * 1.6, 0, H); g.addColorStop(0, 'rgba(11,10,8,0)'); g.addColorStop(1, 'rgba(11,10,8,.88)');
      ctx.fillStyle = g; ctx.fillRect(0, H - sh * 1.6, W, sh * 1.6);
      const pad = sh * .45, mk = sh * .62, my = H - pad - mk;
      const gg = ctx.createLinearGradient(0, my, 0, my + mk); gg.addColorStop(0, '#fff1c1'); gg.addColorStop(.45, '#e9b949'); gg.addColorStop(1, '#a8741c');
      ctx.fillStyle = gg;
      [[0, 'G'], [1, 'F']].forEach(([i]) => {
        const x = pad + i * mk * .56, w = mk * .5;
        ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x + w, my); ctx.lineTo(x + w, my + mk * .6);
        ctx.quadraticCurveTo(x + w, my + mk, x + w / 2, my + mk); ctx.quadraticCurveTo(x, my + mk, x, my + mk * .6); ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = '#0b0a08'; ctx.font = `900 ${Math.round(mk * .42)}px Archivo, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('G', pad + mk * .25, my + mk * .5); ctx.fillText('F', pad + mk * .81, my + mk * .5);
      ctx.textAlign = 'left'; ctx.fillStyle = '#f4efe6'; ctx.font = `800 ${Math.round(sh * .36)}px Archivo, sans-serif`;
      ctx.fillText('GRILLZ FACTORY', pad + mk * 1.25, my + mk * .34);
      ctx.fillStyle = '#e3b04b'; ctx.font = `600 ${Math.round(sh * .22)}px Archivo, sans-serif`;
      ctx.fillText('grillzfactory.com  ·  Design yours', pad + mk * 1.25, my + mk * .82);
      return cv;
    }
    $('#tSave').addEventListener('click', async () => {
      if (!hasPhoto) { toast('Upload a smiling photo first'); return; }
      const cv = await makeImage();
      const a = document.createElement('a'); a.download = 'grillz-factory-try-on.jpg'; a.href = cv.toDataURL('image/jpeg', 0.92); a.click();
      toast('Saved ✦ Post it and tag #GRILLZFACTORY');
    });
    $('#tShare').addEventListener('click', async () => {
      if (!hasPhoto) { toast('Upload a smiling photo first'); return; }
      const cv = await makeImage();
      cv.toBlob(async (b) => {
        const f = new File([b], 'grillz-factory.jpg', { type: 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], text: 'My new grillz from @grillzfactory ✦ grillzfactory.com' }); } catch (e) { } }
        else toast('Sharing works on phones · use Save on desktop');
      }, 'image/jpeg', 0.92);
    });
    $('#tAdd').addEventListener('click', () => { const c = fixTone(cfg); addToCart({ type: 'grill', cfg: c, title: `Custom ${STYLES[c.style].name} Grillz`, spec: describe(c), price: price(c).total }); });
    chips(); paint();
  }

  /* =========================================================
     PAGE: FAQ (tabs + search)
     ========================================================= */
  function initFaq() {
    const box = $('#faqList'); if (!box) return;
    let cat = 'all';
    const items = $$('details', box);
    function filter() {
      const q = ($('#faqSearch').value || '').trim().toLowerCase();
      let shown = 0;
      items.forEach((d) => {
        const ok = (cat === 'all' || d.dataset.cat === cat) && (!q || d.textContent.toLowerCase().includes(q));
        d.hidden = !ok; if (ok) shown++;
      });
      $$('.faqp__grp', box).forEach((g) => { g.hidden = !$$('details', g).some((d) => !d.hidden); });
      $('#faqNone').hidden = shown > 0;
    }
    $$('[data-fcat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.fcat; $$('[data-fcat]').forEach((x) => x.classList.toggle('is-on', x === b)); filter(); }));
    $('#faqSearch').addEventListener('input', filter);
  }

  /* =========================================================
     FORMS (contact, wholesale, newsletter) — demo only
     ========================================================= */
  $$('form[data-demo]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    f.classList.add('is-done');
    toast(f.dataset.demo || 'Thanks! We will reply within one business day.');
  }));

  /* =========================================================
     CRO NOTES ("Why this layout?")
     ========================================================= */
  const croBtn = $('#croBtn');
  $$('[data-cro]').forEach((el, i) => {
    const note = document.createElement('div');
    note.className = 'cro-note'; note.setAttribute('data-n', i + 1);
    note.innerHTML = `<b>Why this section · ${el.dataset.croT || 'Section'}</b>${el.getAttribute('data-cro')}`;
    if (el.tagName === 'SECTION') el.insertBefore(note, el.firstChild); else el.after(note);
  });
  if (croBtn) croBtn.addEventListener('click', () => {
    const on = !document.body.classList.contains('cro-on');
    document.body.classList.toggle('cro-on', on); croBtn.setAttribute('aria-pressed', on);
    croBtn.lastChild.textContent = on ? ' Hide notes' : ' Why this layout?';
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 50);
  });

  /* =========================================================
     SMOOTH SCROLL + REVEALS
     ========================================================= */
  function scrollToEl(el) {
    const off = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr-h')) || 72) - 10;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: off, duration: 1.1 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + off, behavior: 'smooth' });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#') { e.preventDefault(); return; }
    const t = document.querySelector(id); if (!t) return;
    e.preventDefault(); scrollToEl(t);
  });

  initBuilder(); initShop(); initProduct(); initTry(); initFaq();
  hydrateRenders();

  window.addEventListener('load', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.Lenis && !reduce) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis; document.documentElement.classList.add('lenis');
      if (window.gsap && window.ScrollTrigger) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
      else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    }
    if (!window.gsap || reduce) { document.documentElement.classList.add('no-gsap'); return; }
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    gsap.from('.phero__in > *', { y: 26, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08 });
    const els = $$('.sec__head, .pcard, .promo, .rcard, .acc details, .card-up, .hstep, .val, .kcard, .guar__i');
    const vh = window.innerHeight;
    const hidden = els.filter((el) => el.getBoundingClientRect().top > vh * 0.92);
    hidden.forEach((el) => el.classList.add('rv'));
    const io = new IntersectionObserver((entries) => {
      const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!batch.length) return;
      batch.forEach((el) => io.unobserve(el));
      gsap.to(batch, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: 0.07, overwrite: true });
    }, { rootMargin: '0px 0px -6% 0px' });
    hidden.forEach((el) => io.observe(el));
  });
})();
