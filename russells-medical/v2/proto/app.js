/* Russell's Medical — clickable concepts, Version 2 shell (demo data only) */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const gbp = n => '£' + Number(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const gbp0 = n => '£' + Math.round(n).toLocaleString('en-GB');
const today = () => new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

const IC = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 11h6M9 15h4"/>',
  pill: '<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-35 12 12)"/><path d="M9.5 8.5l5 7"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.2 2.5 3.6 5.2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  heart: '<path d="M12 20s-7-4.5-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
  scale: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 9a5 5 0 0 1 8 0M12 9.5l1.5-2"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/>',
  book: '<path d="M4 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-6M20 4v15h-6"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
  cart: '<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  refund: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 8v8M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.6 2.5 1.6c0 2.4-5 1.4-5 3.8 0 1 1 1.6 2.5 1.6s2.5-.5 2.5-1.5"/>',
  tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"/>',
  sign: '<path d="M3 17c3-3 5-9 7-9s-1 9 1 9 3-4 5-4 1 4 3 4h2M3 21h18"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k] || IC.list}</svg>`;

/* ---------- components ---------- */
const badge = (t, tone = '') => `<span class="bd ${tone ? 'bd--' + tone : ''}">${t}</span>`;
const dot = c => `<span class="dot dot--${c}"></span>`;
const tl3 = c => `<span class="tl3 ${c}" title="${c}"><i></i><i></i><i></i></span>`;
const btn = (label, act, cls = '', extra = '') => `<button class="b ${cls}" ${act ? `data-act="${act}"` : ''} ${extra}>${label}</button>`;
const stat = (l, v, sub = '', tone = '') => `<div class="stat"><small>${l}</small><b>${v}</b>${sub ? `<span class="${tone}">${sub}</span>` : ''}</div>`;
const card = (title, body, o = {}) => `<section class="card ${o.cls || ''}">${title ? `<div class="card__h"><div><h3>${title}</h3>${o.sub ? `<p>${o.sub}</p>` : ''}</div>${o.actions ? `<div class="flex">${o.actions}</div>` : ''}</div>` : ''}<div class="card__b ${o.flush ? 'card__b--0' : ''}">${body}</div></section>`;
function table(heads, rows, o = {}) {
  return `<div class="tw"><table><thead><tr>${heads.map(h => { const r = h.startsWith('>'); return `<th class="${r ? 'r' : ''}">${r ? h.slice(1) : h}</th>`; }).join('')}</tr></thead><tbody>${
    rows.length ? rows.map((r, i) => `<tr ${o.row ? o.row(i) : ''}>${r.map((c, j) => `<td class="${heads[j] && heads[j].startsWith('>') ? 'r' : ''}">${c}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${heads.length}" class="empty">${o.empty || 'Nothing here yet'}</td></tr>`
  }</tbody></table></div>`;
}
const kv = pairs => `<dl class="kv">${pairs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const al = (tone, html) => `<div class="al al--${tone}"><span>${html}</span></div>`;
const tabs = (items, cur, act) => `<div class="tabs">${items.map(([k, t]) => `<button class="${k === cur ? 'is-on' : ''}" data-act="${act}" data-v="${k}">${t}</button>`).join('')}</div>`;
const seg = (items, cur, act) => `<div class="seg">${items.map(([k, t]) => `<button class="${k === cur ? 'is-on' : ''}" data-act="${act}" data-v="${k}">${t}</button>`).join('')}</div>`;
const sw = (on, act, v = '') => `<label class="sw"><input type="checkbox" ${on ? 'checked' : ''} data-chg="${act}" data-v="${v}"><i></i></label>`;
const prog = (pct, color) => `<div class="prog"><i style="width:${Math.max(0, Math.min(100, pct))}%;${color ? 'background:' + color : ''}"></i></div>`;
const hbar = (label, pct, val, color) => `<div class="hbar"><span>${label}</span><div class="hbar__t"><i style="width:${pct}%;${color ? 'background:' + color : ''}"></i></div><span class="r strong num">${val}</span></div>`;
const tln = steps => `<ol class="tln">${steps.map((s, i) => `<li class="${s.state || ''}"><span class="tdot">${s.state === 'done' ? '✓' : i + 1}</span><div><b>${s.t}</b>${s.d ? `<small>${s.d}</small>` : ''}</div>${s.time ? `<time>${s.time}</time>` : ''}</li>`).join('')}</ol>`;

function line(series, labels, o = {}) {
  const W = 600, H = o.h || 220, pl = 40, pr = 14, pt = 14, pb = 26;
  const all = series.flatMap(s => s.points);
  let mn = o.min != null ? o.min : Math.floor(Math.min(...all) - (o.pad ?? 1)), mx = o.max != null ? o.max : Math.ceil(Math.max(...all) + (o.pad ?? 1));
  if (mx === mn) mx = mn + 1;
  const n = labels.length, X = i => pl + (n === 1 ? 0 : i * (W - pl - pr) / (n - 1)), Y = v => pt + (mx - v) / (mx - mn) * (H - pt - pb);
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = mn + (mx - mn) * k / 4, y = Y(v); g += `<line x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="#EEF1F0"/><text x="${pl - 6}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#667873">${o.fmt ? o.fmt(v) : Math.round(v)}</text>`; }
  const step = Math.ceil(n / 8);
  const lb = labels.map((l, i) => (i % step === 0 || i === n - 1) ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#667873">${l}</text>` : '').join('');
  const paths = series.map((s, si) => {
    const d = s.points.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
    const area = si === 0 && o.area !== false ? `<path d="${d}L${X(s.points.length - 1)},${H - pb}L${X(0)},${H - pb}Z" fill="${s.color}" opacity=".08"/>` : '';
    const dots = s.points.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="${i === s.points.length - 1 ? 4.5 : 2.8}" fill="${i === s.points.length - 1 ? s.color : '#fff'}" stroke="${s.color}" stroke-width="2"><title>${labels[i]}: ${v}${o.unit || ''}</title></circle>`).join('');
    return area + `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" ${s.dash ? 'stroke-dasharray="5 5"' : ''}/>` + dots;
  }).join('');
  const thr = (o.lines || []).map(t => `<line x1="${pl}" x2="${W - pr}" y1="${Y(t.v)}" y2="${Y(t.v)}" stroke="${t.color}" stroke-dasharray="4 4"/><text x="${W - pr}" y="${Y(t.v) - 5}" text-anchor="end" font-size="10.5" fill="${t.color}">${t.t}</text>`).join('');
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || 'Chart'}">${g}${thr}${paths}${lb}</svg></div>`;
}
function bars(data, o = {}) {
  const max = o.max || Math.max(...data.map(d => d.segs.reduce((a, s) => a + s.v, 0))) * 1.08;
  return `<div class="bars" style="height:${o.h || 190}px">${data.map(d => { const tot = d.segs.reduce((a, s) => a + s.v, 0); return `<div class="bars__c" title="${d.label}: ${o.fmt ? o.fmt(tot) : tot}"><div class="bars__s" style="height:${tot / max * 100}%">${d.segs.map(s => `<i style="height:${s.v / tot * 100}%;background:${s.c}"></i>`).join('')}</div><small>${d.label}</small></div>`; }).join('')}</div>`;
}
const legend = items => `<div class="legend">${items.map(([t, c]) => `<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;

/* ---------- toast + modal ---------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2800); }
function modal(title, body, foot = '', wide = false) {
  const m = $('#modal');
  m.innerHTML = `<div class="modal__box ${wide ? 'modal__box--wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal__h"><h3>${title}</h3><button class="x" data-act="modal-close" aria-label="Close">✕</button></div><div class="modal__b">${body}</div>${foot !== null ? `<div class="modal__f">${foot || btn('Close', 'modal-close')}</div>` : ''}</div>`;
  m.hidden = false; setTimeout(() => { const f = m.querySelector('.modal__b input, .modal__b select, .x'); f && f.focus(); }, 30);
}
function closeModal() { $('#modal').hidden = true; }
const videoModal = (who, you = 'Patient') => modal('Video consultation', `<p class="muted small" style="margin-bottom:12px">White-labelled Wisebee room under the Russell's Medical brand, opened from the record. Notes are saved back automatically.</p><div class="video"><div>${who}<span>Clinician</span></div><div>${you}<span>${you === 'Patient' ? 'Patient' : 'You'}</span></div></div><div class="f mt"><label>Consultation notes</label><textarea rows="3" placeholder="Notes are saved to the patient record…"></textarea></div>`, btn('Save notes & end call', 'video-end', 'b--p'));

/* ---------- boot ---------- */
const ROLES = [['patient', 'Patient'], ['pharmacy', 'Pharmacy'], ['clinician', 'Clinician'], ['admin', 'Admin']];
let CFG, cur;
function boot(cfg) {
  CFG = cfg;
  let guide = true; try { guide = localStorage.getItem('rm-guide') !== 'off'; } catch (e) {}
  document.body.classList.toggle('no-guide', !guide);
  const flat = cfg.nav.flatMap(g => g.items);
  const roleMeta = { patient: ['Patient', 'Account'], pharmacy: ['Pharmacy', 'Dashboard'], clinician: ['Clinician', 'Portal'], admin: ['Admin', 'Reports'] };
  $('#app').innerHTML = `
  <div class="shell">
    <aside class="side" id="side">
      <div class="side__brand"><span class="logo">R</span><div><b>Russell's Medical</b><small>${cfg.portal}</small></div><button class="side__x" data-act="menu" aria-label="Close menu">✕</button></div>
      <p class="side__lbl">Viewing as</p>
      <nav class="roles" aria-label="Switch concept">${ROLES.map(([k, t]) => `<a href="../${k}/" class="${k === cfg.role ? 'is-on' : ''}" ${k === cfg.role ? 'aria-current="page"' : ''}><b>${t}</b><small>${roleMeta[k][1]}</small></a>`).join('')}</nav>
      <nav class="nav" aria-label="${cfg.portal}">${cfg.nav.map(g => `<p class="nav__g">${g.g}</p>${g.items.map(it => `<button class="nav__i" data-nav="${it.id}">${icon(it.ic)}<span>${it.t}</span>${it.cnt ? `<span class="cnt ${it.cntW ? 'cnt--w' : ''}" data-cnt="${it.id}">${typeof it.cnt === 'function' ? it.cnt() : it.cnt}</span>` : ''}</button>`).join('')}`).join('')}</nav>
      <div class="side__user"><span class="av av--dk">${cfg.user.i}</span><div><b>${cfg.user.n}</b><small>${cfg.user.r}</small></div></div>
      <p class="side__foot">${icon('shield')}<span>Role-based access · every action is logged</span></p>
    </aside>
    <div class="main">
      <header class="hdr">
        <button class="hdr__burger" data-act="menu" aria-label="Open menu">${icon('menu')}</button>
        <p class="crumb" id="crumb"></p>
        <div class="hdr__r">
          <label class="search">${icon('search')}<input placeholder="${cfg.search || 'Search…'}" aria-label="Search" data-act-enter="search"></label>
          <button class="gtog" data-act="guide-toggle" id="guideBtn">${guide ? 'Hide' : 'Show'} guides</button>
          ${cfg.headerExtra || ''}
          <button class="icon-b" data-act="notifs" aria-label="Notifications">${icon('bell')}<i>${cfg.notifs || 3}</i></button>
          <span class="av av--hdr">${cfg.user.i}</span>
        </div>
      </header>
      <main class="content" id="view" tabindex="-1"></main>
      <p class="demo">Clickable concept · demo data · Russell's Medical</p>
    </div>
  </div>
  <div class="scrim" id="sideScrim" hidden data-act="menu"></div>
  <div class="modal" id="modal" hidden></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  addEventListener('hashchange', () => go(location.hash.slice(2), true));
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-nav]');
    if (n) { e.preventDefault(); location.hash = '/' + n.dataset.nav; $('#side').classList.remove('is-open'); $('#sideScrim').hidden = true; return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    const act = a.dataset.act;
    if (act === 'modal-close') return closeModal();
    if (act === 'menu') { const o = $('#side').classList.toggle('is-open'); $('#sideScrim').hidden = !o; return; }
    if (act === 'guide-toggle') { const off = !document.body.classList.contains('no-guide'); document.body.classList.toggle('no-guide', off); $('#guideBtn').textContent = (off ? 'Show' : 'Hide') + ' guides'; try { localStorage.setItem('rm-guide', off ? 'off' : 'on'); } catch (er) {} return; }
    if (act === 'notifs') return modal('Notifications', `<ul class="lst">${(cfg.notifList || []).map(x => `<li><span>${x[0]}</span><span class="muted small">${x[1]}</span></li>`).join('')}</ul>`);
    if (act === 'video-end') { closeModal(); return toast('Consultation notes saved to the record'); }
    if (act === 'toast') return toast(a.dataset.v);
    if (act === 'go') { location.hash = '/' + a.dataset.v; return; }
    const fn = cfg.actions[act]; if (fn) { e.preventDefault(); fn(a, e); }
  });
  document.addEventListener('change', e => { const t = e.target.closest('[data-chg]'); if (t && cfg.actions[t.dataset.chg]) cfg.actions[t.dataset.chg](t, e); });
  document.addEventListener('input', e => { const t = e.target.closest('[data-inp]'); if (t && cfg.actions[t.dataset.inp]) cfg.actions[t.dataset.inp](t, e); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); $('#side').classList.remove('is-open'); $('#sideScrim').hidden = true; cfg.onEsc && cfg.onEsc(); }
    if (e.key === 'Enter' && e.target.matches('[data-act-enter]')) { const fn = cfg.actions[e.target.dataset.actEnter]; if (fn) fn(e.target, e); else toast(`Searching for "${e.target.value}" (demo)`); }
  });
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  const start = location.hash.slice(2);
  go(flat.some(i => i.id === start) ? start : flat[0].id, false);
}
function go(id, scroll) {
  const flat = CFG.nav.flatMap(g => g.items);
  const it = flat.find(i => i.id === id) || flat[0];
  cur = it.id;
  $$('.nav__i').forEach(b => b.classList.toggle('is-on', b.dataset.nav === cur));
  const grp = CFG.nav.find(g => g.items.includes(it));
  $('#crumb').innerHTML = `${CFG.portal} <span>/</span> ${grp.g} <span>/</span> <b>${it.t}</b>`;
  document.title = `${it.t} · ${CFG.portal} · Russell's Medical`;
  render();
  if (scroll) { scrollTo(0, 0); $('#view').focus({ preventScroll: true }); }
}
function render() {
  const g = CFG.guides[cur];
  const it = CFG.nav.flatMap(x => x.items).find(i => i.id === cur);
  const guide = `<section class="band"><div class="band__t"><p class="band__k">${CFG.portal}</p><h1>${it.t}</h1></div>${g ? `<div class="guide"><p><b>How to use this screen:</b> ${g[0]}</p>${g[1] && g[1].length ? `<div class="guide__req">${g[1].map(r => `<span>${r}</span>`).join('')}</div>` : ''}</div>` : ''}</section>`;
  const y = scrollY;
  $('#view').innerHTML = guide + CFG.views[cur]();
  scrollTo(0, y);
  $$('[data-cnt]').forEach(el => { const it = CFG.nav.flatMap(g => g.items).find(i => i.id === el.dataset.cnt); if (it && typeof it.cnt === 'function') { const v = it.cnt(); el.textContent = v; el.hidden = !v; } });
  CFG.after && CFG.after[cur] && CFG.after[cur]();
}

window.RM = { $, $$, esc, gbp, gbp0, today, now, icon, badge, dot, tl3, btn, stat, card, table, kv, al, tabs, seg, sw, prog, hbar, tln, line, bars, legend, toast, modal, closeModal, videoModal, boot, render, go, get cur() { return cur; } };
})();
