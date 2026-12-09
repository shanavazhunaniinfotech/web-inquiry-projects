/* Thank You Spin · Staff portal prototype (shared by V1 and V2) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const gbp = n => '£' + Math.round(n).toLocaleString('en-GB');
  const TODAY = new Date();
  const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
  const fmtD = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const fmtL = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* ---------- shared data (placeholder) ---------- */
  const PRIZES = [
    { n: '£10 Learning Credit', ic: 'coins', cat: 'Credit', v: 10, rec: 14, stock: '', given: 21 },
    { n: 'Free 1:1 Coaching', ic: 'chats-circle', cat: 'Coaching', v: 60, rec: 6, stock: '', given: 7 },
    { n: '5% Off Next Course', ic: 'percent', cat: 'Credit', v: 15, rec: 16, stock: '', given: 19 },
    { n: 'Priority Booking', ic: 'lightning', cat: 'Perk', v: 5, rec: 12, stock: '', given: 14 },
    { n: '£25 Learning Credit', ic: 'wallet', cat: 'Credit', v: 25, rec: 7, stock: '', given: 9 },
    { n: 'Free Course Upgrade', ic: 'arrow-circle-up', cat: 'Coaching', v: 40, rec: 6, stock: '', given: 6 },
    { n: 'Face-to-Face Session', ic: 'users-three', cat: 'Coaching', v: 80, rec: 3, stock: 8, given: 3 },
    { n: 'Bonus Credits', ic: 'sparkle', cat: 'Credit', v: 15, rec: 12, stock: '', given: 12 },
    { n: 'Webinar VIP Pass', ic: 'ticket', cat: 'Perk', v: 20, rec: 10, stock: '', given: 8 },
    { n: 'Framed Certificate', ic: 'certificate', cat: 'Perk', v: 12, rec: 9, stock: '', given: 6 },
    { n: '£50 Learning Credit', ic: 'currency-gbp', cat: 'Credit', v: 50, rec: 2, stock: 5, given: 2 },
    { n: 'Extra Course Seat', ic: 'user-plus', cat: 'Coaching', v: 45, rec: 3, stock: '', given: 2 }
  ];
  const PCOL = ['#192ac1', '#eb3939', '#ffb900', '#3346e6', '#0d8c89', '#ff7a45', '#7a3cf0', '#11a36a', '#f2a900', '#070e4f', '#e0457b', '#00a3d9'];
  const STAFF = [
    { n: 'Hannah Price', i: 'HP', c: '#192ac1' }, { n: 'Tom Reid', i: 'TR', c: '#eb3939' },
    { n: 'Aisha Khan', i: 'AK', c: '#0d8c89' }, { n: 'Daniel Shaw', i: 'DS', c: '#d18f00' }
  ];
  const CLIENTS = [
    ['Sarah Mitchell', 'Sunrise Care Group'], ['James Okoro', 'Brightpath Fostering'], ['Priya Nair', 'Little Acorns Nursery'],
    ['Mark Ellison', 'Oakview Children’s Home'], ['Grace Bennett', 'Harbour Lights Care'], ['Leon Clarke', 'Northgate Academy'],
    ['Fatima Ali', 'Kind Hands Homecare'], ['Ryan Dobbs', 'Meadow Lane Nursery'], ['Chloe Turner', 'Hillcrest Fostering'],
    ['Owen Price', 'Riverside Care Home'], ['Nadia Hussein', 'Bright Futures Childminding'], ['Ben Walsh', 'Westfield Social Care'],
    ['Ella Morgan', 'Seaview Supported Living'], ['Kwame Mensah', 'Pathways Leaving Care'], ['Lucy Hart', 'Willow Tree Care'],
    ['Adam Fry', 'St Anne’s Primary'], ['Zara Patel', 'Cornerstone Foster Care'], ['Tom Hughes', 'Greenacres Care'],
    ['Holly Reed', 'Tiny Steps Nursery'], ['Sam Whitfield', 'Beacon Children’s Services'], ['Maya Brooks', 'Elmwood Care Home'],
    ['Jack Doyle', 'Hope Street Fostering'], ['Isla Grant', 'Rainbow Days Nursery'], ['Theo Lane', 'Castle View Academy']
  ];
  const AVC = ['#192ac1', '#eb3939', '#0d8c89', '#d18f00', '#7a3cf0', '#11a36a', '#3346e6', '#e0457b'];
  const initials = n => n.split(' ').map(w => w[0]).join('').slice(0, 2);
  const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const mkCode = r => 'VTH-' + [0, 0, 0].map(() => Array.from({ length: 4 }, () => CH[Math.floor(r() * CH.length)]).join('')).join('-');

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tt;
  const toast = (msg, ic = 'check-circle') => {
    if (!toastEl) return;
    toastEl.innerHTML = `<i class="ph-fill ph-${ic}"></i><span>${msg}</span>`;
    toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2800);
  };

  /* ---------- shell ---------- */
  $$('[data-soon]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast(`${a.dataset.soon} is part of the next design batch`, 'info'); }));
  $$('[data-bot]').forEach(b => b.addEventListener('click', () => {
    $$('.bot-warn').forEach(n => n.classList.add('done'));
    $$('[data-attn="bot"]').forEach(n => n.classList.add('done'));
    toast('Bot protection is now on. Fake spins will be blocked.', 'shield-check');
  }));
  const burger = $('#burger'), shell = document.body;
  if (burger) burger.addEventListener('click', () => { const o = shell.classList.toggle('nav-open'); burger.setAttribute('aria-expanded', o); });
  $$('[data-close-nav]').forEach(n => n.addEventListener('click', () => { shell.classList.remove('nav-open'); burger && burger.setAttribute('aria-expanded', 'false'); }));
  const more = $('#moreBtn'), moreMenu = $('#moreMenu');
  if (more && moreMenu) {
    more.addEventListener('click', e => { e.stopPropagation(); const o = moreMenu.hidden; moreMenu.hidden = !o; more.setAttribute('aria-expanded', o); });
    document.addEventListener('click', e => { if (!e.target.closest('#moreMenu')) { moreMenu.hidden = true; more.setAttribute('aria-expanded', 'false'); } });
  }
  const gs = $('#gSearch');
  const base = document.body.dataset.base || './';
  if (gs) gs.addEventListener('keydown', e => { if (e.key === 'Enter' && gs.value.trim()) location.href = `${base}codes/?q=${encodeURIComponent(gs.value.trim())}`; });
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && gs) { e.preventDefault(); gs.focus(); }
    if (!typing && e.key.toLowerCase() === 'n' && !e.metaKey && !e.ctrlKey && !document.body.classList.contains('pg-new')) location.href = `${base}new/`;
  });
  $$('[data-today]').forEach(n => (n.textContent = fmtL(TODAY)));
  const hr = TODAY.getHours();
  $$('[data-greet]').forEach(n => (n.textContent = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening'));

  const countUp = (el, to, fmt = v => Math.round(v).toLocaleString('en-GB')) => {
    if (reduced) { el.textContent = fmt(to); return; }
    const from = 0, t0 = performance.now(), dur = 900;
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  /* =========================================================
     DASHBOARD
     ========================================================= */
  if ($('#chart')) {
    const mkSeries = (n, seed, lo, hi) => { const r = rng(seed); return Array.from({ length: n }, (_, i) => Math.round(lo + (hi - lo) * (0.45 + 0.55 * r()) * (0.75 + 0.25 * Math.sin(i / 2.2)))); };
    const R = {
      7: { lab: 'last 7 days', sent: 41, spun: 35, rate: 85, value: 612, d: [9, 6, 4, 11], iss: mkSeries(7, 3, 3, 9), unit: 'day' },
      30: { lab: 'last 30 days', sent: 148, spun: 121, rate: 82, value: 2140, d: [12, 9, 3, 14], iss: mkSeries(30, 7, 2, 9), unit: 'day' },
      90: { lab: 'last 90 days', sent: 402, spun: 318, rate: 79, value: 5630, d: [18, 15, -2, 21], iss: mkSeries(13, 11, 22, 40), unit: 'week' }
    };
    Object.values(R).forEach((o, k) => { const r = rng(40 + k); o.red = o.iss.map(v => Math.max(0, Math.round(v * (0.62 + 0.3 * r())))); });
    const KS = [['sent', v => Math.round(v)], ['spun', v => Math.round(v)], ['rate', v => Math.round(v) + '%'], ['value', v => gbp(v)]];

    const spark = (svg, arr) => {
      const w = 120, h = 36, mx = Math.max(...arr), mn = Math.min(...arr);
      const pts = arr.map((v, i) => [i / (arr.length - 1) * w, h - 4 - (v - mn) / (mx - mn || 1) * (h - 8)]);
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      svg.innerHTML = `<path class="sp-a" d="${d} L${w} ${h} L0 ${h} Z"/><path class="sp-l" d="${d}"/><circle class="sp-d" cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="3"/>`;
    };

    const chart = (o) => {
      const svg = $('#chartSvg'), W = 640, H = 230, n = o.iss.length, mx = Math.max(...o.iss) * 1.15;
      const bw = W / n * 0.52, gap = W / n;
      const y = v => H - v / mx * H;
      let bars = o.iss.map((v, i) => `<rect class="bar" style="--i:${i}" x="${(i * gap + (gap - bw) / 2).toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(H - y(v)).toFixed(1)}" rx="${Math.min(6, bw / 2).toFixed(1)}"><title>${v} issued</title></rect>`).join('');
      const pts = o.red.map((v, i) => [(i * gap + gap / 2), y(v)]);
      const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      const grid = [0.25, 0.5, 0.75].map(f => `<line class="gl" x1="0" x2="${W}" y1="${H * f}" y2="${H * f}"/>`).join('');
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = `<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ga1"/><stop offset="1" class="ga2"/></linearGradient></defs>${grid}${bars}<path class="area" d="${line} L${pts.at(-1)[0]} ${H} L${pts[0][0]} ${H} Z"/><path class="line" d="${line}"/>${pts.map((p, i) => i === pts.length - 1 ? `<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="5"/>` : '').join('')}`;
      const labs = $('#chartX'), every = n > 14 ? 5 : n > 8 ? 2 : 1;
      labs.innerHTML = o.iss.map((_, i) => {
        const d = addDays(TODAY, -(n - 1 - i) * (o.unit === 'week' ? 7 : 1));
        return `<span>${i % every === 0 || i === n - 1 ? fmtD(d) : ''}</span>`;
      }).join('');
      const ti = o.iss.reduce((a, b) => a + b, 0), tr = o.red.reduce((a, b) => a + b, 0);
      $('#cIss').textContent = ti; $('#cRed').textContent = tr; $('#cPct').textContent = Math.round(tr / ti * 100) + '%';
    };

    const funnel = o => {
      const st = [['Sent', o.sent], ['Opened', Math.round(o.sent * 0.89)], ['Spun', o.spun], ['Accepted', Math.round(o.spun * 0.9)]];
      $('#funnel').innerHTML = st.map(([l, v], i) => `<li style="--w:${(v / o.sent * 100).toFixed(1)}%;--i:${i}"><span class="fu-l">${l}</span><span class="fu-bar"><i></i></span><b>${v}</b><em>${i ? Math.round(v / st[i - 1][1] * 100) + '%' : '100%'}</em></li>`).join('');
    };

    const team = o => {
      const sh = [0.34, 0.27, 0.22, 0.17], cv = [88, 84, 79, 73];
      $('#team').innerHTML = STAFF.map((s, i) => { const c = Math.round(o.sent * sh[i]); return `<li><span class="av" style="--c:${s.c}">${s.i}</span><span class="tm-n"><b>${s.n}</b><small>${c} codes sent</small></span><span class="tm-bar"><i style="--w:${cv[i]}%"></i></span><b class="tm-p">${cv[i]}%</b></li>`; }).join('');
    };

    const apply = k => {
      const o = R[k];
      $$('#range button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r == k));
      KS.forEach(([key, f], i) => {
        const card = $(`.kpi[data-k="${key}"]`); if (!card) return;
        countUp($('.kpi-v', card), o[key], f);
        const d = $('.dlt', card); d.textContent = (o.d[i] > 0 ? '+' : '') + o.d[i] + (key === 'rate' ? ' pts' : '%'); d.className = 'dlt ' + (o.d[i] >= 0 ? 'up' : 'down');
        $('.kpi-f', card).textContent = 'vs previous ' + o.lab.replace('last ', '');
        const arr = key === 'sent' ? o.iss : key === 'spun' ? o.red : key === 'rate' ? o.red.map((v, j) => v / (o.iss[j] || 1)) : o.red.map(v => v * 17);
        spark($('.spark', card), arr);
      });
      $$('[data-rlab]').forEach(n => (n.textContent = o.lab));
      chart(o); funnel(o); team(o);
    };
    $$('#range button').forEach(b => b.addEventListener('click', () => apply(b.dataset.r)));
    apply(30);

    // donut of prizes given
    const top = PRIZES.map((p, i) => ({ ...p, i })).sort((a, b) => b.given - a.given);
    const tot = top.reduce((a, p) => a + p.given, 0);
    const donut = $('#donut'); let acc = 0; const C = 2 * Math.PI * 52;
    donut.innerHTML = `<circle class="dn-bg" cx="70" cy="70" r="52"/>` + top.map(p => {
      const len = p.given / tot * C, s = `<circle class="dn-s" cx="70" cy="70" r="52" stroke="${PCOL[p.i]}" stroke-dasharray="${Math.max(0, len - 2)} ${C}" stroke-dashoffset="${-acc}"><title>${esc(p.n)}: ${p.given}</title></circle>`;
      acc += len; return s;
    }).join('');
    $('#dnTot').textContent = tot;
    $('#prizeList').innerHTML = top.slice(0, 5).map(p => `<li><i style="--c:${PCOL[p.i]}"></i><span>${esc(p.n)}</span><b>${p.given}</b></li>`).join('');

    // attention actions
    $$('[data-remind]').forEach(b => b.addEventListener('click', () => { b.closest('li').classList.add('done'); toast('6 friendly reminders sent', 'paper-plane-tilt'); }));

    // live feed
    const feed = $('#feed');
    const EV = [
      (c, p) => [`<b>${c[0]}</b> won <b>${p.n}</b>`, 'confetti', 'win'],
      (c, p) => [`<b>${c[0]}</b> accepted <b>${p.n}</b>`, 'check-circle', 'ok'],
      (c) => [`<b>${STAFF[Math.floor(Math.random() * 4)].n}</b> sent a code to <b>${c[0]}</b>`, 'paper-plane-tilt', 'sent'],
      (c) => [`<b>${c[0]}</b> opened their thank-you email`, 'envelope-open', 'open'],
      (c, p) => [`<b>${c[0]}</b> used their second spin and swapped to <b>${p.n}</b>`, 'arrows-clockwise', 'win']
    ];
    let fk = 0;
    const evAt = (k, ago) => {
      const r = rng(100 + k), c = CLIENTS[Math.floor(r() * CLIENTS.length)], p = PRIZES[Math.floor(r() * PRIZES.length)];
      const [t, ic, cls] = EV[k % EV.length](c, p);
      return `<li class="fd-${cls}"><span class="fd-ic"><i class="ph-fill ph-${ic}"></i></span><p>${t}<small>${c[1]}</small></p><time>${ago}</time></li>`;
    };
    feed.innerHTML = ['2 min ago', '9 min ago', '24 min ago', '1 hr ago', '2 hrs ago'].map(a => evAt(fk++, a)).join('');
    if (!reduced) setInterval(() => {
      const ages = $$('time', feed); ages.forEach(t => { if (t.textContent === 'Just now') t.textContent = '1 min ago'; });
      feed.insertAdjacentHTML('afterbegin', evAt(fk++, 'Just now'));
      const li = feed.firstElementChild; li.classList.add('new');
      while (feed.children.length > 6) feed.lastElementChild.remove();
    }, 6500);
  }

  /* =========================================================
     CODES & HISTORY
     ========================================================= */
  if ($('#rows')) {
    const r = rng(9);
    const STAT = ['used', 'awaiting', 'ready', 'used', 'expiring', 'awaiting', 'used', 'ready', 'used', 'cancelled', 'used', 'expiring', 'used', 'expired', 'ready', 'used', 'used', 'expiring', 'used', 'ready', 'expired', 'used', 'cancelled', 'used'];
    const REASONS = ['Course completed', 'Contract renewal', 'Referral', 'Great feedback', 'Thank-you call'];
    const CODES = CLIENTS.map((c, i) => {
      const st = STAT[i], created = addDays(TODAY, -Math.floor(i * 1.6 + r() * 2)), spins = (i % 3 === 1 || st === 'awaiting') ? 2 : 1;
      const exp = st === 'expiring' ? addDays(TODAY, 1 + (i % 3)) : st === 'expired' ? addDays(TODAY, -2 - (i % 4)) : addDays(created, 30);
      const p = PRIZES[Math.floor(r() * PRIZES.length)];
      return {
        id: i, name: c[0], org: c[1], email: c[0].toLowerCase().replace(/[^a-z ]/g, '').replace(' ', '.') + '@' + c[1].toLowerCase().replace(/[^a-z]/g, '').slice(0, 14) + '.co.uk',
        code: mkCode(r), spins, used: st === 'used' ? spins - (i % 2) : st === 'awaiting' ? 1 : 0,
        st, prize: (st === 'used' || st === 'awaiting') ? p : null, staff: STAFF[i % 4], created, exp, reason: REASONS[i % 5]
      };
    });
    const SL = { ready: ['Not spun yet', 'circle-dashed'], awaiting: ['Stuck after spin 1', 'warning-circle'], used: ['Prize accepted', 'check-circle'], expiring: ['Expires soon', 'hourglass-medium'], expired: ['Expired', 'clock-counter-clockwise'], cancelled: ['Cancelled', 'prohibit'], restored: ['Session restored', 'arrow-counter-clockwise'] };
    const params = new URLSearchParams(location.search);
    let f = params.get('f') || 'all', q = params.get('q') || '', page = 0;
    const PER = 10, sel = new Set();
    const qIn = $('#cSearch'); qIn.value = q;
    const fRew = $('#fReward'), fStaff = $('#fStaff');
    fRew.innerHTML = '<option value="">All rewards</option>' + PRIZES.map((p, i) => `<option value="${i}">${esc(p.n)}</option>`).join('');
    fStaff.innerHTML = '<option value="">All staff</option>' + STAFF.map((s, i) => `<option value="${i}">${esc(s.n)}</option>`).join('');

    const match = c => (f === 'all' || c.st === f || (f === 'ready' && c.st === 'restored')) &&
      (!q || [c.name, c.org, c.code, c.email, c.prize ? c.prize.n : ''].join(' ').toLowerCase().includes(q.toLowerCase())) &&
      (!fRew.value || (c.prize && PRIZES.indexOf(c.prize) == fRew.value)) && (!fStaff.value || STAFF.indexOf(c.staff) == fStaff.value);

    const counts = () => {
      $$('#stTabs button').forEach(b => {
        const k = b.dataset.f, n = k === 'all' ? CODES.length : CODES.filter(c => c.st === k || (k === 'ready' && c.st === 'restored')).length;
        $('.n', b).textContent = n; b.setAttribute('aria-selected', k === f);
      });
      const stuck = CODES.filter(c => c.st === 'awaiting').length;
      const al = $('#stuckAlert'); if (al) { al.hidden = !stuck; $('#stuckN').textContent = stuck === 1 ? '1 client is' : `${stuck} clients are`; }
      $$('[data-stuck-count]').forEach(n => { n.textContent = stuck; n.hidden = !stuck; });
    };

    const dots = c => Array.from({ length: c.spins }, (_, i) => `<i class="${i < c.used ? 'on' : ''}"></i>`).join('');
    const expTxt = c => {
      const d = Math.round((c.exp - TODAY) / 864e5);
      return c.st === 'used' || c.st === 'cancelled' ? '<span class="mut">–</span>' : d < 0 ? `<span class="mut">${fmtD(c.exp)}</span>` : d <= 3 ? `<span class="soon">in ${d || 1} day${d > 1 ? 's' : ''}</span>` : fmtD(c.exp);
    };
    const render = () => {
      const list = CODES.filter(match), pages = Math.max(1, Math.ceil(list.length / PER));
      page = Math.min(page, pages - 1);
      const slice = list.slice(page * PER, page * PER + PER);
      $('#rows').innerHTML = slice.map(c => `<tr data-id="${c.id}" class="st-${c.st}${sel.has(c.id) ? ' is-sel' : ''}" tabindex="0">
        <td class="td-ck"><label class="ck"><input type="checkbox" data-ck="${c.id}" ${sel.has(c.id) ? 'checked' : ''} aria-label="Select ${esc(c.name)}" /><span></span></label></td>
        <td class="td-who"><span class="av" style="--c:${AVC[c.id % AVC.length]}">${initials(c.name)}</span><span><b>${esc(c.name)}</b><small>${esc(c.org)}</small></span></td>
        <td class="td-code"><code>${c.code}</code><button class="cp" type="button" data-copy="${c.code}" aria-label="Copy code"><i class="ph-bold ph-copy"></i></button></td>
        <td class="td-sp"><span class="dots" title="${c.used} of ${c.spins} spins used">${dots(c)}</span></td>
        <td class="td-st"><span class="badge b-${c.st}"><i class="ph-fill ph-${SL[c.st][1]}"></i>${SL[c.st][0]}</span></td>
        <td class="td-pz">${c.prize ? `<span class="pz"><i class="ph-fill ph-${c.prize.ic}"></i>${esc(c.prize.n)}</span>` : '<span class="mut">–</span>'}</td>
        <td class="td-by"><span class="av av-s" style="--c:${c.staff.c}" title="${esc(c.staff.n)}">${c.staff.i}</span></td>
        <td class="td-dt">${fmtD(c.created)}</td>
        <td class="td-ex">${expTxt(c)}</td>
        <td class="td-go"><i class="ph-bold ph-caret-right"></i></td>
      </tr>`).join('') || `<tr class="empty"><td colspan="10"><i class="ph-bold ph-magnifying-glass"></i><b>No codes match</b><span>Try a different search or filter.</span></td></tr>`;
      $('#showing').textContent = list.length ? `Showing ${page * PER + 1}–${page * PER + slice.length} of ${list.length}` : 'No results';
      $('#pager').innerHTML = `<button type="button" data-pg="${page - 1}" ${page ? '' : 'disabled'} aria-label="Previous page"><i class="ph-bold ph-caret-left"></i></button>` +
        Array.from({ length: pages }, (_, i) => `<button type="button" data-pg="${i}" ${i === page ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('') +
        `<button type="button" data-pg="${page + 1}" ${page < pages - 1 ? '' : 'disabled'} aria-label="Next page"><i class="ph-bold ph-caret-right"></i></button>`;
      $('#ckAll').checked = slice.length && slice.every(c => sel.has(c.id));
      counts(); bulk();
    };
    const bulk = () => { const b = $('#bulk'); b.hidden = !sel.size; $('#bulkN').textContent = sel.size; };

    $('#stTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; f = b.dataset.f; page = 0; render(); });
    qIn.addEventListener('input', () => { q = qIn.value; page = 0; render(); });
    [fRew, fStaff].forEach(s => s.addEventListener('change', () => { page = 0; render(); }));
    $('#pager').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.disabled) { page = +b.dataset.pg; render(); } });
    $$('[data-filter]').forEach(b => b.addEventListener('click', () => { f = b.dataset.filter; page = 0; render(); $('#stTabs').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); }));
    $('#ckAll').addEventListener('change', e => { CODES.filter(match).slice(page * PER, page * PER + PER).forEach(c => e.target.checked ? sel.add(c.id) : sel.delete(c.id)); render(); });
    $('#rows').addEventListener('click', e => {
      const cp = e.target.closest('[data-copy]');
      if (cp) { e.stopPropagation(); navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy).catch(() => {}); toast(`${cp.dataset.copy} copied`, 'copy'); return; }
      const ck = e.target.closest('[data-ck]');
      if (ck) { e.stopPropagation(); ck.checked ? sel.add(+ck.dataset.ck) : sel.delete(+ck.dataset.ck); ck.closest('tr').classList.toggle('is-sel', ck.checked); $('#ckAll').checked = false; bulk(); return; }
      if (e.target.closest('.ck')) return;
      const tr = e.target.closest('tr[data-id]'); if (tr) open(+tr.dataset.id);
    });
    $('#rows').addEventListener('keydown', e => { if (e.key === 'Enter') { const tr = e.target.closest('tr[data-id]'); if (tr) open(+tr.dataset.id); } });
    $('#bulkX').addEventListener('click', () => { sel.clear(); render(); });
    $$('[data-bulk]').forEach(b => b.addEventListener('click', () => {
      const n = sel.size, a = b.dataset.bulk;
      if (a === 'cancel') sel.forEach(id => { const c = CODES[id]; if (c.st !== 'used') c.st = 'cancelled'; });
      if (a === 'extend') sel.forEach(id => { const c = CODES[id]; c.exp = addDays(c.exp < TODAY ? TODAY : c.exp, 7); if (c.st === 'expiring' || c.st === 'expired') c.st = 'ready'; });
      toast(a === 'remind' ? `Reminder sent to ${n} client${n > 1 ? 's' : ''}` : a === 'extend' ? `${n} code${n > 1 ? 's' : ''} extended by 7 days` : `${n} code${n > 1 ? 's' : ''} cancelled`, a === 'remind' ? 'paper-plane-tilt' : a === 'extend' ? 'calendar-plus' : 'prohibit');
      sel.clear(); render();
    }));
    $('#exportBtn').addEventListener('click', () => toast(`${CODES.filter(match).length} codes exported to CSV`, 'download-simple'));

    // drawer
    const dr = $('#drawer'), drBody = $('#drBody');
    const close = () => { dr.classList.remove('open'); setTimeout(() => (dr.hidden = true), 300); document.body.classList.remove('no-scroll'); };
    const tl = c => {
      const s = [['Code created', 'plus-circle', c.created, `by ${c.staff.n}`], ['Email sent', 'paper-plane-tilt', c.created, c.email]];
      if (c.st !== 'cancelled' && c.st !== 'expired') s.push(['Email opened', 'envelope-open', addDays(c.created, 1), 'On mobile']);
      if (c.used >= 1) s.push([`Spin 1 · won ${c.prize ? c.prize.n : ''}`, 'confetti', addDays(c.created, 1), '']);
      if (c.st === 'awaiting') s.push(['Page closed before accepting', 'warning-circle', addDays(c.created, 1), 'Came back later and saw “code already used”', 'warn']);
      if (c.st === 'restored') s.push(['Session restored by staff', 'arrow-counter-clockwise', TODAY, 'New link emailed to the client', 'ok']);
      if (c.st === 'used') s.push(['Prize accepted', 'check-circle', addDays(c.created, 1), c.spins === 2 ? 'Used both spins' : '', 'ok']);
      if (c.st === 'cancelled') s.push(['Code cancelled', 'prohibit', addDays(c.created, 2), `by ${c.staff.n}`]);
      if (c.st === 'expired') s.push(['Code expired', 'clock-counter-clockwise', c.exp, 'Never spun']);
      return s.map(([t, ic, d, sub, cls]) => `<li class="${cls || ''}"><span class="tl-ic"><i class="ph-fill ph-${ic}"></i></span><p><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</p><time>${fmtD(d)}</time></li>`).join('');
    };
    const open = id => {
      const c = CODES[id];
      drBody.innerHTML = `
        <div class="dr-who"><span class="av av-l" style="--c:${AVC[c.id % AVC.length]}">${initials(c.name)}</span><div><h2>${esc(c.name)}</h2><p>${esc(c.org)}</p><a href="mailto:${c.email}">${c.email}</a></div></div>
        <span class="badge b-${c.st}"><i class="ph-fill ph-${SL[c.st][1]}"></i>${SL[c.st][0]}</span>
        ${c.st === 'awaiting' ? `<div class="fix"><span class="fix-ic"><i class="ph-fill ph-lifebuoy"></i></span><div><b>${esc(c.name.split(' ')[0])} can’t accept their prize</b><p>They closed the page after spin 1. Restore their session and we’ll email a fresh link, with their prize and second spin still there.</p><button class="btn btn-pri btn-sm" type="button" id="restoreBtn"><i class="ph-bold ph-arrow-counter-clockwise"></i>Restore session</button></div></div>` : ''}
        <div class="dr-code"><small>Spin code</small><code>${c.code}</code><button class="btn btn-line btn-sm" type="button" data-copy-d="${c.code}"><i class="ph-bold ph-copy"></i>Copy</button></div>
        <dl class="dr-dl">
          <div><dt>Spins</dt><dd><span class="dots">${dots(c)}</span>${c.used} of ${c.spins} used</dd></div>
          <div><dt>Prize</dt><dd>${c.prize ? `<span class="pz"><i class="ph-fill ph-${c.prize.ic}"></i>${esc(c.prize.n)}</span>` : 'Not won yet'}</dd></div>
          <div><dt>Reason</dt><dd>${c.reason}</dd></div>
          <div><dt>Sent by</dt><dd><span class="av av-s" style="--c:${c.staff.c}">${c.staff.i}</span>${c.staff.n}</dd></div>
          <div><dt>Created</dt><dd>${fmtD(c.created)}</dd></div>
          <div><dt>Expires</dt><dd>${expTxt(c)}</dd></div>
        </dl>
        <h3 class="dr-k">Timeline</h3>
        <ol class="tl">${tl(c)}</ol>
        <div class="dr-acts">
          <button class="btn btn-line btn-sm" type="button" data-dact="resend"><i class="ph-bold ph-paper-plane-tilt"></i>Resend email</button>
          <button class="btn btn-line btn-sm" type="button" data-dact="extend"><i class="ph-bold ph-calendar-plus"></i>Extend 7 days</button>
          <button class="btn btn-ghost-r btn-sm" type="button" data-dact="cancel" ${c.st === 'used' || c.st === 'cancelled' ? 'disabled' : ''}><i class="ph-bold ph-prohibit"></i>Cancel code</button>
        </div>`;
      const rb = $('#restoreBtn', drBody);
      if (rb) rb.addEventListener('click', () => { rb.classList.add('busy'); rb.innerHTML = '<i class="ph-bold ph-circle-notch"></i>Restoring…'; setTimeout(() => { c.st = 'restored'; render(); open(id); toast(`${c.name.split(' ')[0]}’s session restored and a new link sent`, 'arrow-counter-clockwise'); }, 900); });
      $('[data-copy-d]', drBody).addEventListener('click', () => toast(`${c.code} copied`, 'copy'));
      $$('[data-dact]', drBody).forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.dact;
        if (a === 'extend') { c.exp = addDays(c.exp < TODAY ? TODAY : c.exp, 7); if (c.st === 'expiring' || c.st === 'expired') c.st = 'ready'; }
        if (a === 'cancel') c.st = 'cancelled';
        render(); open(id);
        toast(a === 'resend' ? `Email resent to ${c.name}` : a === 'extend' ? 'Expiry extended by 7 days' : 'Code cancelled', a === 'resend' ? 'paper-plane-tilt' : a === 'extend' ? 'calendar-plus' : 'prohibit');
      }));
      if (dr.hidden) { dr.hidden = false; requestAnimationFrame(() => dr.classList.add('open')); document.body.classList.add('no-scroll'); }
      $('#drClose').focus({ preventScroll: true });
    };
    $$('[data-close-dr]').forEach(b => b.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !dr.hidden) close(); });
    render();
    const pre = CODES.find(c => c.st === 'awaiting');
    if (params.get('open') === 'stuck' && pre) open(pre.id);
  }

  /* =========================================================
     GENERATE A CODE
     ========================================================= */
  const gen = $('#genForm');
  if (gen) {
    const r = rng(Date.now() % 100000);
    let code = mkCode(r);
    const v = n => gen.elements[n];
    const set = (sel, t) => $$(sel).forEach(n => (n.textContent = t));
    const upd = () => {
      const name = (v('name').value.trim() || 'Sarah').split(' ')[0];
      const spins = +gen.querySelector('[name="spins"]:checked').value;
      const days = +gen.querySelector('[name="exp"]:checked').value;
      const note = v('note').value.trim();
      const reason = gen.querySelector('[name="reason"]:checked').value;
      set('[data-pv="name"]', name);
      set('[data-pv="spins"]', spins === 2 ? '2 spins' : 'a spin');
      set('[data-pv="exp"]', fmtL(addDays(TODAY, days)));
      set('[data-pv="code"]', code);
      set('[data-pv="subject"]', `${name}, a little thank you from VTH`);
      set('[data-pv="reason"]', { 'Course completed': 'for completing your course with us', 'Contract renewal': 'for renewing with us', 'Referral': 'for recommending us', 'Great feedback': 'for your lovely feedback', 'Just because': 'for being a brilliant client' }[reason]);
      const pn = $('#pvNote'); pn.textContent = note || 'It’s been a pleasure working with your team this year.'; pn.classList.toggle('ph-note', !note);
      $('#noteN').textContent = `${v('note').value.length}/240`;
      $('#pvTwo').hidden = spins !== 2;
      const rec = $('#recur').checked; $('#recurOpts').hidden = !rec;
      const del = gen.querySelector('[name="del"]:checked').value;
      $('#genSum').innerHTML = `${spins === 2 ? '2 spins' : '1 spin'} · expires ${fmtD(addDays(TODAY, days))}${rec ? ` · repeats ${v('freq').value.toLowerCase()}` : ''}`;
      $('#genGo span').textContent = del === 'email' ? 'Send thank-you' : 'Create code';
      const ok = v('name').value.trim() && /^\S+@\S+\.\S+$/.test(v('email').value.trim());
      $('#genGo').classList.toggle('ready', !!ok);
    };
    gen.addEventListener('input', upd); gen.addEventListener('change', upd);
    $('#regen').addEventListener('click', () => { code = mkCode(r); upd(); const c = $('.mail-code'); c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip'); });
    $$('[data-client]').forEach(b => b.addEventListener('click', () => {
      const [n, o] = b.dataset.client.split('|');
      v('name').value = n; v('org').value = o; v('email').value = n.toLowerCase().replace(' ', '.') + '@' + o.toLowerCase().replace(/[^a-z]/g, '').slice(0, 14) + '.co.uk';
      upd(); v('note').focus();
    }));
    $$('#devSeg button').forEach(b => b.addEventListener('click', () => { $$('#devSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#mail').classList.toggle('m-mobile', b.dataset.dev === 'mobile'); }));
    gen.addEventListener('submit', e => {
      e.preventDefault();
      let bad = null;
      ['name', 'email'].forEach(n => { const el = v(n), ok = n === 'email' ? /^\S+@\S+\.\S+$/.test(el.value.trim()) : el.value.trim(); el.closest('.fld').classList.toggle('err', !ok); if (!ok && !bad) bad = el; });
      if (bad) { bad.focus(); toast('Add a name and a valid email first', 'warning-circle'); return; }
      const go = $('#genGo'); go.classList.add('busy'); $('span', go).textContent = 'Sending…';
      setTimeout(() => {
        go.classList.remove('busy'); upd();
        const m = $('#doneModal'); $('#dmName').textContent = v('name').value.trim().split(' ')[0]; $('#dmCode').textContent = code;
        $('#dmHow').textContent = gen.querySelector('[name="del"]:checked').value === 'email' ? `We’ve emailed ${v('email').value.trim()}. You’ll see it in Codes & history.` : 'Copy the code below and share it however you like.';
        m.hidden = false; document.body.classList.add('no-scroll'); $('#dmCopy').focus();
      }, 1000);
    });
    $('#dmCopy').addEventListener('click', () => toast(`${code} copied`, 'copy'));
    $('#dmAgain').addEventListener('click', () => { $('#doneModal').hidden = true; document.body.classList.remove('no-scroll'); gen.reset(); code = mkCode(r); $$('.fld.err').forEach(f => f.classList.remove('err')); upd(); v('name').focus(); });
    $$('[data-close-dm]').forEach(b => b.addEventListener('click', () => { $('#doneModal').hidden = true; document.body.classList.remove('no-scroll'); }));
    upd();
  }

  /* =========================================================
     REWARDS & ODDS
     ========================================================= */
  const rwRows = $('#rwRows');
  if (rwRows) {
    const S = PRIZES.map(p => ({ ...p, ch: p.rec, on: true }));
    let saved = JSON.stringify(S.map(p => [p.ch, p.on, p.stock]));
    const budgetIn = $('#budget');
    rwRows.innerHTML = S.map((p, i) => `<div class="rw-row" data-i="${i}" style="--c:${PCOL[i]}">
      <span class="rw-ic"><i class="ph-fill ph-${p.ic}"></i></span>
      <span class="rw-n"><b>${esc(p.n)}</b><small>${p.cat} · worth about ${gbp(p.v)}</small></span>
      <label class="rw-sl"><span class="sr">Chance for ${esc(p.n)}</span><input type="range" min="0" max="30" step="0.5" value="${p.ch}" data-sl="${i}" /></label>
      <label class="rw-pc"><span class="sr">Percent</span><input type="number" min="0" max="100" step="0.5" value="${p.ch}" data-pc="${i}" inputmode="decimal" /><i>%</i></label>
      <span class="rw-odds" data-odds="${i}"></span>
      <label class="rw-st"><span class="sr">Monthly limit for ${esc(p.n)}</span><input type="number" min="0" placeholder="No limit" value="${p.stock}" data-st="${i}" /></label>
      <span class="rw-gv"><b>${p.given}</b><small>${p.stock ? `of ${p.stock}` : 'given'}</small></span>
      <label class="sw" title="Show on the wheel"><input type="checkbox" checked data-on="${i}" /><span></span><span class="sr">Show ${esc(p.n)} on the wheel</span></label>
    </div>`).join('');

    const wheel = () => {
      const svg = $('#oddsWheel'), tot = S.reduce((a, p) => a + (p.on ? p.ch : 0), 0) || 1;
      let a0 = -90; const R = 120, cx = 130, cy = 130;
      const pt = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
      svg.innerHTML = S.map((p, i) => {
        if (!p.on || !p.ch) return '';
        const sw = p.ch / tot * 360, a1 = a0 + sw, [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), large = sw > 180 ? 1 : 0;
        const mid = a0 + sw / 2, [tx, ty] = pt(mid, R * 0.72);
        const path = sw >= 359.9 ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${PCOL[i]}"/>` : `<path d="M${cx} ${cy} L${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z" fill="${PCOL[i]}" data-w="${i}"><title>${esc(p.n)} · ${(p.ch / tot * 100).toFixed(1)}%</title></path>`;
        a0 = a1;
        return path + (sw > 14 ? `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" class="wt">${Math.round(p.ch / tot * 100)}%</text>` : '');
      }).join('') + `<circle cx="${cx}" cy="${cy}" r="${R}" class="w-ring"/><circle cx="${cx}" cy="${cy}" r="30" class="w-hub"/>`;
    };

    const sum = () => {
      const tot = S.reduce((a, p) => a + (p.on ? p.ch : 0), 0);
      const t = $('#totChance'); t.textContent = (Math.round(tot * 10) / 10) + '%';
      const off = Math.abs(tot - 100) > 0.05;
      t.closest('.tile').classList.toggle('bad', off);
      $('#balance').hidden = !off;
      $('#totHint').textContent = off ? (tot > 100 ? `${(tot - 100).toFixed(1)}% too much` : `${(100 - tot).toFixed(1)}% left to share`) : 'Perfectly balanced';
      const norm = tot || 1;
      const avg = S.reduce((a, p) => a + (p.on ? p.ch / norm * p.v : 0), 0);
      countUpLite($('#avgVal'), avg, v => '£' + v.toFixed(2));
      countUpLite($('#cost100'), avg * 100, v => gbp(v));
      const used = 1284, bud = +budgetIn.value || 0;
      $('#budFill').style.width = Math.min(100, used / (bud || 1) * 100) + '%';
      $('#budTxt').textContent = `${gbp(used)} of ${gbp(bud)} used`;
      $('#budTile').classList.toggle('bad', used > bud);
      S.forEach((p, i) => {
        const o = $(`[data-odds="${i}"]`), share = p.on ? p.ch / norm : 0;
        o.textContent = !p.on ? 'Off' : share ? `1 in ${Math.max(1, Math.round(1 / share))}` : 'Never';
        $(`.rw-row[data-i="${i}"]`).classList.toggle('off', !p.on);
        $(`[data-sl="${i}"]`).style.setProperty('--p', (p.ch / 30 * 100) + '%');
      });
      const big = S[10], bs = big.on ? big.ch / norm : 0;
      $('#bigNote').innerHTML = bs ? `A <b>£50 credit</b> now comes up about <b>1 in ${Math.round(1 / bs)}</b> spins${big.stock ? `, and never more than <b>${big.stock}</b> a month` : ''}.` : 'The <b>£50 credit</b> is switched off.';
      wheel();
      const dirty = JSON.stringify(S.map(p => [p.ch, p.on, p.stock])) !== saved;
      $('#saveBar').classList.toggle('show', dirty);
    };
    const lastV = new WeakMap();
    const countUpLite = (el, to, fmt) => { el.textContent = fmt(to); if (lastV.get(el) !== undefined && lastV.get(el) !== to) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } lastV.set(el, to); };

    rwRows.addEventListener('input', e => {
      const t = e.target, i = +(t.dataset.sl ?? t.dataset.pc ?? t.dataset.st ?? t.dataset.on);
      if (t.dataset.sl != null) { S[i].ch = +t.value; $(`[data-pc="${i}"]`).value = t.value; }
      if (t.dataset.pc != null) { S[i].ch = Math.max(0, Math.min(100, +t.value || 0)); $(`[data-sl="${i}"]`).value = S[i].ch; }
      if (t.dataset.st != null) { S[i].stock = t.value; $(`.rw-row[data-i="${i}"] .rw-gv small`).textContent = t.value ? `of ${t.value}` : 'given'; }
      if (t.dataset.on != null) S[i].on = t.checked;
      $$('#preset button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === 'custom'));
      sum();
    });
    rwRows.addEventListener('change', e => { if (e.target.dataset.on != null) { S[+e.target.dataset.on].on = e.target.checked; sum(); } });
    budgetIn.addEventListener('input', sum);
    const setAll = arr => { S.forEach((p, i) => { p.ch = arr[i]; $(`[data-sl="${i}"]`).value = p.ch; $(`[data-pc="${i}"]`).value = p.ch; }); sum(); };
    $$('#preset button').forEach(b => b.addEventListener('click', () => {
      $$('#preset button').forEach(x => x.setAttribute('aria-pressed', x === b));
      if (b.dataset.p === 'equal') setAll(S.map(p => p.on ? Math.round(100 / S.filter(x => x.on).length * 10) / 10 : 0));
      if (b.dataset.p === 'rec') setAll(PRIZES.map((p, i) => S[i].on ? p.rec : 0));
      if (b.dataset.p !== 'custom') toast(b.dataset.p === 'rec' ? 'Bigger prizes now come up less often' : 'Every prize now has the same chance', 'sliders-horizontal');
    }));
    $('#balance').addEventListener('click', () => {
      const tot = S.reduce((a, p) => a + (p.on ? p.ch : 0), 0) || 1;
      setAll(S.map(p => p.on ? Math.round(p.ch / tot * 1000) / 10 : 0));
      const t2 = S.reduce((a, p) => a + (p.on ? p.ch : 0), 0), fix = Math.round((100 - t2) * 10) / 10;
      if (fix) { const k = S.findIndex(p => p.on); S[k].ch = Math.round((S[k].ch + fix) * 10) / 10; setAll(S.map(p => p.ch)); }
      toast('Chances balanced to 100%', 'scales');
    });
    $('#saveBtn').addEventListener('click', () => { saved = JSON.stringify(S.map(p => [p.ch, p.on, p.stock])); sum(); toast('Rewards saved. The wheel updates for new spins straight away.', 'check-circle'); });
    $('#discardBtn').addEventListener('click', () => { const old = JSON.parse(saved); S.forEach((p, i) => { [p.ch, p.on, p.stock] = old[i]; $(`[data-on="${i}"]`).checked = p.on; $(`[data-st="${i}"]`).value = p.stock; }); setAll(S.map(p => p.ch)); toast('Changes discarded', 'arrow-counter-clockwise'); });
    // start on "Equal", the current live setup, to show the recommendation clearly
    setAll(S.map((p, i) => (i === 0 ? 8.7 : 8.3)));
    saved = JSON.stringify(S.map(p => [p.ch, p.on, p.stock])); sum();
    $$('#preset button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === 'equal'));
  }
})();
