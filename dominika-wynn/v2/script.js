/* ORO & ICE — V2 'Light studio' homepage concept. Shares the grillz renderer + pricing with V1. */
(function () {
  'use strict';

  /* =========================================================
     DATA
     ========================================================= */
  const STYLES = {
    solid:   { name: 'Solid Polished', short: 'Solid', per: 30, desc: 'Mirror-polished, clean and timeless' },
    diamond: { name: 'Diamond Cut',    short: 'Diamond Cut', per: 38, desc: 'Laser-cut facets that catch every light' },
    deep:    { name: 'Deep Cut',       short: 'Deep Cut', per: 40, desc: 'Sculpted tooth lines, ultra realistic' },
    open:    { name: 'Open Face',      short: 'Open Face', per: 42, desc: 'Gold frame, your natural tooth shows' },
    iced:    { name: 'Iced Out VVS',   short: 'Iced Out', per: 72, desc: 'Hand-set VVS moissanite, full flood' },
    bar:     { name: 'Bridge Bar',     short: 'Bridge Bar', per: 14, desc: 'One connected bar across your teeth' }
  };
  const STYLE_ORDER = ['solid', 'diamond', 'deep', 'open', 'iced', 'bar'];
  const METALS = {
    silver: { name: '.925 Sterling Silver', short: '.925 Silver', mult: 1 },
    '10k':  { name: '10k Solid Gold', short: '10k', mult: 2.6 },
    '14k':  { name: '14k Solid Gold', short: '14k', mult: 3.3 },
    '18k':  { name: '18k Solid Gold', short: '18k', mult: 4.2 }
  };
  const TONES = { yellow: 'Yellow', white: 'White', rose: 'Rose' };
  const ADDONS = { fangs: 90, dust: 40, rush: 75 };
  const ROW_BASE = 40;
  const FREE_SHIP = 400;

  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const r5 = (n) => Math.round(n / 5) * 5;

  function price(cfg) {
    const st = STYLES[cfg.style], m = METALS[cfg.metal];
    const row = ROW_BASE + cfg.count * st.per * m.mult;
    const rows = cfg.arch === 'both' ? 2 : 1;
    let base = row * rows;
    let was = 0;
    if (rows === 2) { was = base; base = base * 0.9; }
    let add = 0;
    if (cfg.fangs && cfg.count >= 6) add += ADDONS.fangs * rows;
    if (cfg.dust && cfg.style !== 'iced') add += ADDONS.dust * rows;
    if (cfg.rush) add += ADDONS.rush;
    return { total: r5(base + add), was: was ? r5(was + add) : 0 };
  }

  function describe(cfg) {
    const arch = cfg.arch === 'both' ? 'Top + Bottom' : cfg.arch === 'top' ? 'Top' : 'Bottom';
    const metal = cfg.metal === 'silver' ? '.925 Silver' : `${cfg.metal} ${TONES[cfg.tone]} Gold`;
    const extras = [];
    if (cfg.fangs && cfg.count >= 6) extras.push('Fang tips');
    if (cfg.dust && cfg.style !== 'iced') extras.push('Diamond dust');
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
    if (cfg.metal === 'silver') return PALETTES.silver;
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
          const fang = sel && cfg.fangs && count >= 6 && sl.t === 'k';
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
            if (cfg.dust && st !== 'iced') g += `<path d="${path}" fill="url(#${p}du)" opacity=".85"/>`;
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
     V2 UI
     ========================================================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const IMG = (id, w, h) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;

  /* ---------- header ---------- */
  const hdr = $('.hdr');
  const onS = () => hdr.classList.toggle('is-up', window.scrollY > 40);
  window.addEventListener('scroll', onS, { passive: true }); onS();
  const burger = $('[data-open-menu]'), mnav = $('.mnav');
  function setMenu(o) {
    burger.setAttribute('aria-expanded', o); mnav.classList.toggle('is-open', o); mnav.setAttribute('aria-hidden', !o);
    document.body.style.overflow = o ? 'hidden' : '';
    if (window.__lenis) o ? window.__lenis.stop() : window.__lenis.start();
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', mnav).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- hero showcase ---------- */
  const SHOW = {
    solid: { arch: 'top', count: 6, metal: '14k', tone: 'yellow' },
    diamond: { arch: 'both', count: 6, metal: '14k', tone: 'yellow' },
    deep: { arch: 'top', count: 6, metal: '18k', tone: 'yellow', fangs: true },
    open: { arch: 'top', count: 8, metal: '14k', tone: 'rose' },
    iced: { arch: 'top', count: 8, metal: '14k', tone: 'white' },
    bar: { arch: 'top', count: 6, metal: '10k', tone: 'yellow' }
  };
  const showOrder = ['iced', 'diamond', 'solid', 'deep', 'open', 'bar'];
  let showKey = 'iced', showTimer, showUser = false;
  const showTabs = $('#showTabs');
  showTabs.innerHTML = showOrder.map((k) => `<button role="tab" data-k="${k}">${STYLES[k].short}</button>`).join('');
  function setShow(k, instant) {
    showKey = k;
    const cfg = Object.assign({ style: k }, SHOW[k]);
    const r = $('#showRender');
    const put = () => {
      r.innerHTML = renderGrill(cfg, { ghosts: false, sheen: true, aspect: 2.3, pad: 10 });
      r.classList.remove('swap');
      const pr = price(cfg).total;
      $('#showPrice').textContent = money(pr);
      $('#showInst').textContent = `or 4 × ${money(pr / 4)} · 0% interest`;
      $('#showName').textContent = `${STYLES[k].name} — ${describe(cfg)}`;
    };
    if (instant) put(); else { r.classList.add('swap'); setTimeout(put, 300); }
    $$('button', showTabs).forEach((b) => { const on = b.dataset.k === k; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
  }
  showTabs.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    showUser = true; clearInterval(showTimer); setShow(b.dataset.k);
  });
  setShow('iced', true);
  showTimer = setInterval(() => { if (!showUser) setShow(showOrder[(showOrder.indexOf(showKey) + 1) % showOrder.length]); }, 3800);
  $('#showGo').addEventListener('click', () => {
    loadStudio(Object.assign({ style: showKey, fangs: false, dust: false, rush: false }, SHOW[showKey]), true);
  });

  /* ---------- stats count-up ---------- */
  function countUp(el) {
    const to = +el.dataset.count, suf = el.dataset.suffix || '';
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e).toLocaleString('en-US') + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- bento pay-in-4 ---------- */
  (function () {
    const total = price({ arch: 'top', count: 6, style: 'solid', metal: '14k' }).total;
    $('#payTotal').textContent = money(total);
    const labels = ['Today', 'Week 2', 'Week 4', 'Week 6'];
    $('#payRow').innerHTML = labels.map((l) => `<div><b>${money(total / 4)}</b>${l}</div>`).join('');
  })();

  /* =========================================================
     STUDIO (wizard)
     ========================================================= */
  const form = $('#stForm');
  const panes = $$('.pane', form);
  const stepLis = $$('#stepper li');
  let step = 0;
  const st = { arch: 'top', count: 6, style: 'diamond', metal: '14k', tone: 'yellow', fangs: false, dust: false, rush: false };

  function buildStyles() {
    $('#stStyles').innerHTML = STYLE_ORDER.map((k) => `
      <label class="c c--s"><input type="radio" name="style" value="${k}" ${k === st.style ? 'checked' : ''}>
        <span><span class="th">${renderGrill({ arch: 'top', count: 4, style: k, metal: st.metal, tone: st.metal === 'silver' ? 'white' : st.tone }, { ghosts: false, pad: 4 })}</span>
        <b>${STYLES[k].name}</b><em>${money(STYLES[k].per * METALS[st.metal].mult)} / tooth${k === 'diamond' ? ' · Popular' : ''}</em></span></label>`).join('');
  }
  function read() {
    const fd = new FormData(form);
    st.arch = fd.get('arch'); st.count = +fd.get('count'); st.style = fd.get('style') || st.style;
    st.metal = fd.get('metal'); st.tone = fd.get('tone') || 'yellow';
    st.fangs = !!fd.get('fangs'); st.dust = !!fd.get('dust'); st.rush = !!fd.get('rush');
  }
  function goStep(i) {
    step = Math.max(0, Math.min(4, i));
    panes.forEach((p, j) => p.classList.toggle('is-on', j === step));
    stepLis.forEach((li, j) => { li.classList.toggle('is-on', j === step); li.classList.toggle('is-done', j < step); });
    $('#stepFill').style.width = ((step + 1) / 5 * 100) + '%';
    $('#stBack').disabled = step === 0;
    $('#stNext').innerHTML = step === 4 ? 'Add to bag <span class="ar">→</span>' : 'Next step <span class="ar">→</span>';
  }
  let lastMT = '';
  function updateStudio(anim) {
    read();
    $$('input[name=tone]', form).forEach((t) => { t.disabled = st.metal === 'silver'; });
    $('#toneNote').textContent = st.metal === 'silver' ? 'Silver comes in bright white' : '';
    const f = $('input[name=fangs]', form), d = $('input[name=dust]', form);
    f.disabled = st.count < 6; d.disabled = st.style === 'iced';
    $('[data-x-note=fangs]').textContent = f.disabled ? 'Needs 6+ teeth (covers canines)' : 'Pointed canines';
    $('[data-x-note=dust]').textContent = d.disabled ? 'Already fully iced' : 'Sparkle finish';
    const rows = st.arch === 'both' ? 2 : 1;
    $('[data-x-price=fangs]').textContent = '+' + money(ADDONS.fangs * rows);
    $('[data-x-price=dust]').textContent = '+' + money(ADDONS.dust * rows);
    read();
    const mt = st.metal + st.tone;
    if (mt !== lastMT) { buildStyles(); lastMT = mt; }
    const cfg = Object.assign({}, st, { tone: st.metal === 'silver' ? 'white' : st.tone });
    const r = $('#stRender');
    r.innerHTML = renderGrill(cfg, { ghosts: true, sheen: true, aspect: 1.8, pad: 12 });
    if (anim) { r.classList.remove('pop'); void r.offsetWidth; r.classList.add('pop'); }
    const pr = price(st);
    $('#stPrice').textContent = money(pr.total);
    $('#stWas').textContent = pr.was ? money(pr.was) : '';
    $('#stInst').textContent = `or 4 × ${money(pr.total / 4)} interest-free`;
    const eta = new Date(); eta.setDate(eta.getDate() + 6 + (st.rush ? 7 : 14));
    $('#stEta').textContent = 'Arrives by ' + eta.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    $('#stTag').textContent = STYLES[st.style].desc;
    const metalTxt = st.metal === 'silver' ? '.925 Silver' : `${st.metal} ${TONES[st.tone]}`;
    const ex = [st.fangs && st.count >= 6 && 'Fangs', st.dust && st.style !== 'iced' && 'Dust', st.rush && 'Rush'].filter(Boolean);
    $('#stChips').innerHTML = [
      ['Row', st.arch === 'both' ? 'Top + Bottom' : st.arch === 'top' ? 'Top' : 'Bottom'],
      ['Teeth', st.count], ['Style', STYLES[st.style].short], ['Metal', metalTxt], ['Extras', ex.length ? ex.join(', ') : 'None']
    ].map(([k, v]) => `<li>${k}: <b>${v}</b></li>`).join('');
    $('#stShip').textContent = pr.total >= FREE_SHIP ? '✦ Ships free & insured' : `${money(FREE_SHIP - pr.total)} from free shipping`;
    $('#stickyP').textContent = `Your design: ${money(pr.total)} · or 4 × ${money(pr.total / 4)}`;
  }
  form.addEventListener('change', (e) => {
    updateStudio(true);
    const pane = e.target.closest('.pane');
    if (pane && pane.hasAttribute('data-auto') && e.target.type === 'radio') {
      const idx = panes.indexOf(pane);
      clearTimeout(form._t); form._t = setTimeout(() => { if (step === idx) goStep(idx + 1); }, 420);
    }
  });
  $('#stepper').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) goStep(+b.dataset.go); });
  $('#stBack').addEventListener('click', () => goStep(step - 1));
  $('#stNext').addEventListener('click', () => { if (step === 4) addStudio(); else goStep(step + 1); });
  function addStudio() {
    read();
    const cfg = Object.assign({}, st, { tone: st.metal === 'silver' ? 'white' : st.tone });
    addToBag({ type: 'grill', cfg, title: `Custom ${STYLES[cfg.style].name} Grillz`, spec: describe(cfg), price: price(cfg).total });
  }
  $('#stAdd').addEventListener('click', addStudio);
  function loadStudio(p, scroll) {
    Object.keys(p).forEach((k) => {
      const v = p[k];
      if (typeof v === 'boolean') { const el = $(`input[name=${k}]`, form); if (el) el.checked = v; return; }
      if (k === 'style') st.style = v;
      const el = $(`input[name=${k}][value="${v}"]`, form); if (el) el.checked = true;
    });
    buildStyles(); lastMT = '';
    updateStudio(true);
    goStep(p.style ? 4 : 3);
    if (scroll) scrollToEl('#studio');
  }
  buildStyles(); lastMT = st.metal + st.tone;
  updateStudio(false); goStep(0);

  /* =========================================================
     SHOP
     ========================================================= */
  const PRODUCTS = [
    { id: 'p1', name: 'The Classic Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 612, badge: 'Best seller', cat: 'gold' },
    { id: 'p2', name: 'Diamond Cut Eight', cfg: { arch: 'top', count: 8, style: 'diamond', metal: '14k', tone: 'yellow' }, rate: 4.9, n: 408, badge: 'Trending', cat: 'gold' },
    { id: 'p3', name: 'Iced Six VVS', cfg: { arch: 'top', count: 6, style: 'iced', metal: '14k', tone: 'white' }, rate: 4.9, n: 287, badge: 'Iced', cat: 'iced' },
    { id: 'p4', name: 'Open Face Four', cfg: { arch: 'top', count: 4, style: 'open', metal: '10k', tone: 'yellow' }, rate: 4.8, n: 199, cat: 'gold' },
    { id: 'p5', name: 'Deep Cut Full Set', cfg: { arch: 'both', count: 8, style: 'deep', metal: '10k', tone: 'yellow' }, rate: 4.9, n: 154, badge: 'Save 10%', cat: 'set gold' },
    { id: 'p6', name: 'Rose Dust Six', cfg: { arch: 'top', count: 6, style: 'diamond', metal: '14k', tone: 'rose', dust: true }, rate: 4.8, n: 121, cat: 'gold' },
    { id: 'p7', name: 'Silver Starter Six', cfg: { arch: 'top', count: 6, style: 'solid', metal: 'silver', tone: 'white' }, rate: 4.8, n: 344, badge: 'Under $300', cat: 'silver' },
    { id: 'p8', name: 'Iced Full Set', cfg: { arch: 'both', count: 6, style: 'iced', metal: 'silver', tone: 'white' }, rate: 4.9, n: 97, badge: 'Statement', cat: 'iced set silver' }
  ];
  $('#shopGrid').innerHTML = PRODUCTS.map((p) => {
    const pr = price(p.cfg).total;
    return `<article class="card" data-cat="${p.cat}">
      <div class="card__img">${p.badge ? `<span class="card__badge">${p.badge}</span>` : ''}${renderGrill(p.cfg, { ghosts: false, aspect: 1.25 })}</div>
      <div class="card__qa"><button data-quick="${p.id}">Quick add</button><button data-custom="${p.id}">Customize</button></div>
      <div class="card__b">
        <span class="card__rate"><b>★ ${p.rate}</b> · ${p.n} reviews</span>
        <h3>${p.name}</h3>
        <span class="card__spec">${describe(p.cfg)}</span>
        <div class="card__p"><b>${money(pr)}</b><small>or 4 × ${money(pr / 4)}</small></div>
      </div></article>`;
  }).join('');
  $('#shopGrid').addEventListener('click', (e) => {
    const q = e.target.closest('[data-quick]'), c = e.target.closest('[data-custom]');
    const btn = q || c; if (!btn) return;
    const p = PRODUCTS.find((x) => x.id === (btn.dataset.quick || btn.dataset.custom));
    if (q && p) addToBag({ type: 'grill', cfg: p.cfg, title: p.name, spec: describe(p.cfg), price: price(p.cfg).total });
    if (c && p) loadStudio(Object.assign({ fangs: false, dust: false, rush: false }, p.cfg), true);
  });
  $('#shopTabs').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#shopTabs button').forEach((x) => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f;
    $$('#shopGrid .card').forEach((c) => c.classList.toggle('is-hide', f !== 'all' && !c.dataset.cat.split(' ').includes(f)));
  });

  /* =========================================================
     PROCESS timeline
     ========================================================= */
  if ('IntersectionObserver' in window) {
    const tio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-in'); }), { rootMargin: '0px 0px -40% 0px' });
    $$('.tl__i').forEach((li) => tio.observe(li));
  } else $$('.tl__i').forEach((li) => li.classList.add('is-in'));

  /* =========================================================
     METALS
     ========================================================= */
  const MINFO = {
    silver: { name: '.925 Sterling Silver', pure: '92.5% silver', look: 'Bright white', dur: 55, text: 'The perfect first grill. Bright, clean and easy on the wallet, and it still gets compliments.', orb: 'radial-gradient(circle at 32% 28%,#ffffff 0%,#e6e9ee 22%,#a7aeb8 52%,#4f555e 84%,#2b2f35 100%)', k: '925' },
    '10k': { name: '10k Solid Gold', pure: '41.7% gold', look: 'Soft, pale gold', dur: 100, text: 'The toughest gold you can wear. Lighter in colour, built for every day, every night.', orb: 'radial-gradient(circle at 32% 28%,#fbf3d4 0%,#e6cb7e 24%,#b6914a 54%,#634b1d 84%,#3a2a0e 100%)', k: '10K' },
    '14k': { name: '14k Solid Gold', pure: '58.5% gold', look: 'Classic warm gold', dur: 85, text: 'The sweet spot. Rich, warm colour with real strength, and the choice of most of our customers.', orb: 'radial-gradient(circle at 32% 28%,#fff8da 0%,#f2c75c 22%,#c8902a 52%,#6e4710 82%,#3a2606 100%)', k: '14K', pick: true },
    '18k': { name: '18k Solid Gold', pure: '75% gold', look: 'Deep, rich gold', dur: 65, text: 'Maximum glow. The deepest, most saturated gold for a true statement piece.', orb: 'radial-gradient(circle at 32% 28%,#fff0b0 0%,#f7c043 22%,#c9860f 52%,#5e3906 82%,#2e1c03 100%)', k: '18K' }
  };
  let curM = '14k';
  function setMetal(m) {
    curM = m; const i = MINFO[m];
    $$('#mTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === m));
    const orb = $('#orb'); orb.style.background = i.orb; $('#orbK').textContent = i.k;
    orb.classList.add('bump'); setTimeout(() => orb.classList.remove('bump'), 250);
    $('#mName').innerHTML = i.name + (i.pick ? ' <span class="pick">Our pick</span>' : '');
    $('#mText').textContent = i.text; $('#mPure').textContent = i.pure; $('#mLook').textContent = i.look;
    $('#mDur').style.width = i.dur + '%';
    $('#mFrom').textContent = money(price({ arch: 'top', count: 6, style: 'solid', metal: m }).total);
    $('#mUse').innerHTML = `Use ${m === 'silver' ? 'silver' : m} in my design <span class="ar">→</span>`;
  }
  $('#mTabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setMetal(b.dataset.m); });
  $('#mUse').addEventListener('click', () => loadStudio({ metal: curM }, true));
  setMetal('14k');

  /* =========================================================
     REVIEWS
     ========================================================= */
  const REVIEWS = [
    { n: 'Marcus T.', av: 'photo-1506794778202-cad84cf45f1d', q: 'I was nervous about doing the mold myself. The video made it easy and they snapped in perfectly first try. Zero gaps.', p: PRODUCTS[1] },
    { n: 'Kiana W.', av: 'photo-1573496359142-b8d87734a5a2', q: 'Had a cheap pair that turned green. These are stamped 14k with a certificate. Night and day.', p: PRODUCTS[5] },
    { n: 'Luis P.', av: 'photo-1562004760-aceed7bb0fe3', q: 'Messed up my first mold, they sent a new kit free. Second pair is perfect. That service is why I came back.', p: PRODUCTS[4] },
    { n: 'Jaz R.', av: 'photo-1517841905240-472988babdf9', q: 'Every light in the club hits these. People stop me on the street weekly.', p: PRODUCTS[2] },
    { n: 'Dre M.', av: 'photo-1522529599102-193c0d76b5b6', q: 'Kit came in 2 days, grillz 11 days after I sent the mold. Tracked the whole way.', p: PRODUCTS[0] },
    { n: 'Tay B.', av: 'photo-1507679799987-c73779587ccf', q: 'Seeing the price change live made it so easy. Split it in 4 and it still felt like luxury.', p: PRODUCTS[0] },
    { n: 'Nia C.', av: 'photo-1544022613-e87ca75a784a', q: 'Half the price of my local spot and honestly better stones. VVS for real.', p: PRODUCTS[2] },
    { n: 'Chris O.', av: 'photo-1560250097-0b93528c311a', q: 'Started with silver, now ordering 14k. Same perfect fit from my saved mold.', p: PRODUCTS[6] }
  ];
  let spot = 0, spotT;
  function showSpot(i) {
    spot = (i + 3) % 3; const r = REVIEWS[spot];
    $('#spotQ').innerHTML = `<blockquote>“${r.q}”</blockquote><div class="spot__who"><img src="${IMG(r.av, 80, 80)}" alt=""><span><b>${r.n}</b> · Verified buyer · ${r.p.name}</span></div>`;
  }
  $$('[data-spot]').forEach((b) => b.addEventListener('click', () => { clearInterval(spotT); showSpot(spot + +b.dataset.spot); }));
  showSpot(0); spotT = setInterval(() => showSpot(spot + 1), 6500);
  const mini = (r) => `<div class="rmini"><div class="rmini__h"><img src="${IMG(r.av, 68, 68)}" alt="" loading="lazy"><span><b>${r.n}</b><small>✓ Verified</small></span><span class="st">★★★★★</span></div><p>${r.q}</p><div class="rmini__p"><span>${renderGrill(r.p.cfg, { ghosts: false, pad: 3 })}</span>${r.p.name}</div></div>`;
  const a = REVIEWS.slice(0, 4).map(mini).join(''), b2 = REVIEWS.slice(4).map(mini).join('');
  $('#rowA').innerHTML = a + a + a; $('#rowB').innerHTML = b2 + b2 + b2;

  /* UGC mosaic */
  const UGC = [['photo-1519085360753-af0119f7cbe7', '@marcus.t', 'Diamond Cut Eight'], ['photo-1574015974293-817f0ebebb74', '@kiana.w', 'Rose Dust Six'], ['photo-1529139574466-a303027c1d8b', '@nia.c', 'Iced Six'], ['photo-1506794778202-cad84cf45f1d', '@dre.m', 'Classic Six'], ['photo-1517841905240-472988babdf9', '@jaz.r', 'Iced Six']];
  $('#mosaic').innerHTML = UGC.map(([id, h, p], i) => `<a href="#shop"><img src="${IMG(id, i ? 500 : 900, i ? 500 : 900)}" alt="Customer photo placeholder" loading="lazy"><span><b>${h}</b>${p}</span><i>Shop the look</i></a>`).join('');

  /* =========================================================
     BAG (side cart)
     ========================================================= */
  const bag = $('#bag'), scrim = $('.scrim');
  let items = [];
  try { items = JSON.parse(localStorage.getItem('oroice_v2') || '[]'); } catch (e) { items = []; }
  const ICON = {
    care: '<svg viewBox="0 0 48 48"><rect x="17" y="14" width="14" height="26" rx="4" fill="#e3b04b"/><rect x="20" y="8" width="8" height="7" rx="2" fill="#c8902a"/><path d="M21 24h6M21 29h6" stroke="#5a3a08" stroke-width="1.5"/></svg>',
    case: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="29" rx="15" ry="9" fill="#2a2215" stroke="#e3b04b" stroke-width="1.5"/><path d="M9 27c0-6 7-11 15-11s15 5 15 11" fill="#1d170e" stroke="#e3b04b" stroke-width="1.5"/><circle cx="24" cy="24" r="2" fill="#e3b04b"/></svg>',
    plan: '<svg viewBox="0 0 48 48"><path d="M24 8l13 5v10c0 9-6 15-13 17-7-2-13-8-13-17V13z" fill="none" stroke="#e3b04b" stroke-width="2"/><path d="M18 24l4 4 8-9" fill="none" stroke="#e3b04b" stroke-width="2.2" stroke-linecap="round"/></svg>',
    mold: '<svg viewBox="0 0 48 48"><path d="M10 30c0-9 6-15 14-15s14 6 14 15v3H10z" fill="#d9d2c4"/><rect x="21" y="33" width="6" height="8" rx="2" fill="#bfb6a4"/></svg>'
  };
  const ACC = {
    care: { id: 'care', title: 'Grillz Care Kit', sub: 'Cloth, cleaner & brush', price: 24, was: 32 },
    case: { id: 'case', title: 'Hard-Shell Travel Case', sub: 'Gold-lined, pocket size', price: 35 },
    plan: { id: 'plan', title: 'Lifetime Polish Plan', sub: 'Free re-polish forever', price: 29, was: 49 },
    mold: { id: 'mold', title: 'Spare Mold Kit', sub: 'Retake insurance', price: 15 }
  };
  const save = () => { try { localStorage.setItem('oroice_v2', JSON.stringify(items)); } catch (e) { } };
  const keyOf = (it) => it.type === 'grill' ? 'g' + JSON.stringify(it.cfg) : 'a' + it.id;
  function addToBag(it, silent) {
    const k = keyOf(it), ex = items.find((x) => x.key === k);
    if (ex) ex.qty++; else items.push(Object.assign({ key: k, qty: 1 }, it));
    save(); renderBag();
    const hb = $('.hdr__bag'); hb.classList.remove('bump'); void hb.offsetWidth; hb.classList.add('bump');
    if (!silent) openBag();
  }
  function ups() {
    const out = [];
    const top = items.find((c) => c.type === 'grill' && c.cfg.arch === 'top');
    const hasB = items.some((c) => c.type === 'grill' && c.cfg.arch !== 'top');
    if (top && !hasB) {
      const bc = Object.assign({}, top.cfg, { arch: 'bottom', count: Math.min(6, top.cfg.count), fangs: false, rush: false });
      const full = price(bc).total;
      out.push({ kind: 'bottom', cfg: bc, title: 'Matching Bottom Grill', sub: `${bc.count} teeth · same style & metal`, price: r5(full * 0.85), was: full, save: '15% off' });
    }
    ['care', 'case', 'plan', 'mold'].forEach((k) => { if (!items.some((c) => c.id === k)) out.push(Object.assign({ kind: 'acc' }, ACC[k])); });
    return out.slice(0, 3);
  }
  function renderBag() {
    const count = items.reduce((s, c) => s + c.qty, 0), sub = items.reduce((s, c) => s + c.qty * c.price, 0);
    $$('[data-cart-count]').forEach((c) => (c.textContent = count));
    $('#bagEmpty').classList.toggle('is-on', !items.length);
    $('#bagItems').innerHTML = items.map((c, i) => `
      <li class="bitem"><div class="bitem__img">${c.type === 'grill' ? renderGrill(c.cfg, { ghosts: false, pad: 4 }) : ICON[c.id]}</div>
        <div><div class="bitem__top"><h4>${c.title}</h4><b>${money(c.price * c.qty)}</b></div>
          <p class="bitem__spec">${c.spec || c.sub || ''}</p>${c.type === 'grill' ? '<span class="bitem__kit">✓ Free mold kit included</span>' : ''}
          <div class="bitem__ctl"><div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease">−</button><span>${c.qty}</span><button data-q="1" data-i="${i}" aria-label="Increase">+</button></div><button class="bitem__rm" data-rm="${i}">Remove</button></div>
        </div></li>`).join('');
    const left = Math.max(0, FREE_SHIP - sub);
    $('#goalFill').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
    $('#goalMsg').innerHTML = left > 0 ? `Add <b>${money(left)}</b> for <b>free insured shipping</b>` : '✦ <b>Free insured shipping</b> unlocked';
    $('#bagSub').textContent = money(sub);
    $('#bagInst').textContent = sub ? `or 4 interest-free payments of ${money(sub / 4)}` : '';
    $('#bagCheckout').disabled = !items.length; $('#bagCheckout').style.opacity = items.length ? 1 : .45;
    const u = ups();
    $('#bagUps').style.display = u.length ? '' : 'none';
    $('#bagUpsList').innerHTML = u.map((x, i) => `<div class="bup"><div class="bup__img">${x.kind === 'bottom' ? renderGrill(x.cfg, { ghosts: false, pad: 3 }) : ICON[x.id]}</div>
      <div class="bup__t"><b>${x.title}</b><small>${x.sub}</small><span class="bup__p">${money(x.price)}${x.was ? `<s>${money(x.was)}</s>` : ''}${x.save ? `<em>${x.save}</em>` : ''}</span></div>
      <button class="bup__add" data-up="${i}">Add</button></div>`).join('');
    $('#bagUpsList').onclick = (e) => {
      const btn = e.target.closest('[data-up]'); if (!btn) return;
      const x = u[+btn.dataset.up];
      if (x.kind === 'bottom') addToBag({ type: 'grill', cfg: x.cfg, title: 'Matching Bottom Grill', spec: describe(x.cfg) + ' · 15% off', price: x.price }, true);
      else addToBag({ type: 'acc', id: x.id, title: x.title, sub: x.sub, price: x.price }, true);
      toast(`${x.title} added ✦`);
    };
  }
  $('#bagItems').addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const c = items[+q.dataset.i]; c.qty += +q.dataset.q; if (c.qty < 1) items.splice(+q.dataset.i, 1); }
    if (rm) items.splice(+rm.dataset.rm, 1);
    if (q || rm) { save(); renderBag(); }
  });
  function openBag() {
    bag.classList.add('is-on'); scrim.classList.add('is-on'); bag.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; if (window.__lenis) window.__lenis.stop();
    setTimeout(() => $('.bag__x').focus(), 300); updSticky();
  }
  function closeBag() {
    bag.classList.remove('is-on'); scrim.classList.remove('is-on'); bag.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; if (window.__lenis) window.__lenis.start(); updSticky();
  }
  $$('[data-open-cart]').forEach((b) => b.addEventListener('click', openBag));
  $$('[data-close-cart]').forEach((b) => b.addEventListener('click', closeBag));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeBag(); setMenu(false); } });
  $('#bagCheckout').addEventListener('click', () => toast('Demo only — goes to Shopify checkout on the live store'));
  let tT;
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2600); }
  renderBag();

  /* ---------- sticky mobile CTA ---------- */
  const sticky = $('#sticky');
  let past = false, inStudio = false, inFoot = false;
  function updSticky() { const on = past && !inStudio && !inFoot && !bag.classList.contains('is-on'); sticky.classList.toggle('is-on', on); sticky.setAttribute('aria-hidden', !on); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; updSticky(); }).observe($('.hero__ctas'));
    new IntersectionObserver(([e]) => { inStudio = e.isIntersecting; updSticky(); }, { threshold: .15 }).observe($('#studio'));
    new IntersectionObserver(([e]) => { inFoot = e.isIntersecting; updSticky(); }).observe($('.ftr'));
    const cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } }), { threshold: .6 });
    $$('[data-count]').forEach((el) => cio.observe(el));
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }), { threshold: .5 });
    rio.observe($('.ring30'));
  }

  /* ---------- CRO notes ---------- */
  const TITLES = { strip: 'Top strip', hero: 'Hero + live showcase', 'bento-sec': 'Bento: why us', 'studio-sec': 'The Studio', shop: 'Best sellers', process: 'How it works', metals: 'Gold guide', vs: 'The difference', revs: 'Reviews', ugc: 'Worn by', faq: 'Guarantees + FAQ', 'final-sec': 'Final CTA' };
  $$('[data-cro]').forEach((el, i) => {
    const n = document.createElement('div'); n.className = 'cro-note'; n.dataset.n = i + 1;
    const k = Object.keys(TITLES).find((t) => el.classList.contains(t));
    n.innerHTML = `<b>Why this section · ${TITLES[k] || ''}</b>${el.dataset.cro}`;
    if (el.tagName === 'SECTION') el.insertBefore(n, el.firstChild); else el.after(n);
  });
  $('#croBtn').addEventListener('click', () => {
    const on = !document.body.classList.contains('cro-on');
    document.body.classList.toggle('cro-on', on);
    $('#croBtn').setAttribute('aria-pressed', on);
    $('.cro-btn__t').textContent = on ? 'Hide notes' : 'Why this layout?';
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
  });

  /* ---------- scroll + motion ---------- */
  function scrollToEl(sel) {
    const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
    const off = -(window.innerWidth < 900 ? 70 : 84);
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: off, duration: 1.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + off, behavior: 'smooth' });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#') { e.preventDefault(); return; }
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (a.hasAttribute('data-close-cart')) closeBag();
    scrollToEl(id === '#top' ? document.body : t);
  });

  window.addEventListener('load', () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.Lenis && !reduce) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis; document.documentElement.classList.add('lenis');
      if (window.gsap && window.ScrollTrigger) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
      else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    }
    if (!window.gsap || !window.ScrollTrigger || reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero__h .ln>span', { yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: .1 });
    gsap.from('.badge, .hero__sub, .hero__ctas', { y: 20, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, delay: .3 });
    gsap.from('.show', { y: 80, scale: .96, opacity: 0, duration: 1.4, ease: 'power3.out', delay: .25 });
    gsap.to('.show__render', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.show', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('#tlFill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 60%', end: 'bottom 60%', scrub: true } });
    gsap.from('.ftr__word', { yPercent: 50, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.ftr__word', start: 'top 95%' } });
    const targets = '.shead, .bx, .studio, .card, .process__side, .metal, .vs__card, .spot, .mosaic a, .seal, .faq__side, .acc details, .final';
    const vh = innerHeight;
    const hide = $$(targets).filter((el) => el.getBoundingClientRect().top > vh * .92);
    hide.forEach((el) => el.classList.add('rv'));
    const io = new IntersectionObserver((es) => {
      const batch = es.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!batch.length) return;
      batch.forEach((el) => io.unobserve(el));
      gsap.to(batch, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .07, overwrite: true, clearProps: 'transform' });
    }, { rootMargin: '0px 0px -6% 0px' });
    hide.forEach((el) => io.observe(el));
  });

  hydrateRenders();
})();
