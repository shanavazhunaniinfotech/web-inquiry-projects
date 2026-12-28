/* Book A Trainer dashboards: the shared parts every page is built from.
   Pages are functions that return HTML. Buttons take a function; after it runs the page redraws and the place, focus and scroll are kept.
   Demo data lives in A.db (data.js) and is kept for this browser tab only. */
(() => {
'use strict';
const A = window.A = { pages: {}, vs: {}, role: '', path: '' };
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = A.esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
A.$ = $; A.$$ = $$;
A.img = n => String(n).startsWith('data:') ? n : '../../img/' + n + '.jpg';

/* ---------- icons ---------- */
const P = {
  ppl: '<circle cx="12" cy="8.500" r="2.800"/><path d="M6.800 19.500v-1.500a5.200 5.200 0 0 1 10.400 0v1.500"/><circle cx="5" cy="10" r="2"/><circle cx="19" cy="10" r="2"/><path d="M1.500 18a3.800 3.800 0 0 1 3.800-3.800M22.500 18a3.800 3.800 0 0 0-3.800-3.800"/>', vir: '<rect x="2.500" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4M8.500 17v-1a3.500 3.500 0 0 1 7 0v1"/><circle cx="12" cy="9.300" r="2"/>', venue: '<path d="M12 17.500s5.500-5 5.500-9.300a5.500 5.500 0 0 0-11 0c0 4.300 5.500 9.300 5.500 9.300z"/><circle cx="12" cy="8.200" r="2"/><path d="M7 16.300c-2.400.5-4 1.300-4 2.300 0 1.600 4 2.900 9 2.900s9-1.300 9-2.900c0-1-1.600-1.800-4-2.300"/>', laptop: '<rect x="4" y="4.500" width="16" height="11.500" rx="1.500"/><path d="M1.500 19.500h21M10.300 7.800v4.900l4.200-2.450z"/>',
  upl: '<path d="M12 15V4M8 8l4-4 4 4M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>', box: '<path d="M4 4h16v5H4zM5.500 9v11h13V9M10 13h4"/>', undo: '<path d="M4 9h10a6 6 0 0 1 0 12H8M8 5 4 9l4 4"/>', open: '<path d="M3 9l9-6 9 6v11H3zM3 9l9 6 9-6"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>', medal: '<circle cx="12" cy="15" r="6"/><path d="M8.500 10 5 3h5l2 4 2-4h5l-3.500 7"/>',
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.500 12h.010M12 12h.010M15.500 12h.010"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', team: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500a6.500 6.500 0 0 1 3.500 5.500"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', lib: '<path d="M4 6a1 1 0 0 1 1-1h5l2 2.500h7a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>', chart: '<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>', scale: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  cert: '<circle cx="12" cy="9" r="5"/><path d="m9 13.500-1.500 7L12 18l4.500 2.500-1.500-7"/>', coin: '<circle cx="12" cy="12" r="9"/><path d="M14.500 9a3 3 0 1 0 0 6"/>', plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>', flag: '<path d="M5 21V4h13l-3 4.500L18 13H5"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', bell: '<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7zM10 20.500a2.500 2.500 0 0 0 4 0"/>', down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 6 6 6-6 6"/>', left: '<path d="m15 6-6 6 6 6"/>', up: '<path d="m6 15 6-6 6 6"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>', minus: '<path d="M5 12h14"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>', screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>', star: '<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1.050 5.900L12 16.900l-5.250 2.800L7.800 13.800 3.500 9.700l5.900-.8z"/>', doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  dl: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', share: '<circle cx="6" cy="12" r="2.500"/><circle cx="17" cy="6" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="m8.200 10.800 6.600-3.600M8.200 13.200l6.600 3.600"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', bin: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>', ai: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"/>',
  gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S10 3 7.500 3.500 7 7 12 7zM12 7s2-4 4.500-3.500S17 7 12 7z"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>', swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', warn: '<path d="M12 4 2.500 20h19zM12 10v4M12 17h.010"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.010"/>', play: '<path d="M8 5v14l11-7z"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>', phone: '<path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>', tag: '<path d="M4 4h8l8 8-8 8-8-8z"/><path d="M8 8h.010"/>', send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>', pound: '<path d="M17 20H7c2-2 2.500-4 2-8-.5-5 2-8 5.500-8 1.500 0 2.500.5 3 1M6 12.500h8"/>', shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="m8.500 12 2.500 2.500 4.500-5"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.010M4.500 12h.010M4.500 18h.010"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>'
};
const ic = A.ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.info}</svg>`;

/* ---------- dates and money ---------- */
const T0 = new Date(); T0.setHours(12, 0, 0, 0);
const iso = A.iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
A.day = n => { const d = new Date(T0); d.setDate(d.getDate() + n); return iso(d); };
A.today = iso(T0);
const dt = A.dt = s => new Date(s + 'T12:00:00');
A.d = (s, o) => s ? dt(s).toLocaleDateString('en-GB', o || { day: 'numeric', month: 'short', year: 'numeric' }) : 'Date to be agreed';
A.ds = s => A.d(s, { day: 'numeric', month: 'short' });
A.dl = s => A.d(s, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
A.stamp = () => 'Today, ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
A.gbp = n => { const v = Math.round(Number(n) * 100) / 100; return (v < 0 ? '-£' : '£') + Math.abs(v).toLocaleString('en-GB', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
A.cr = n => `${n} credit${n === 1 ? '' : 's'}`;
A.pl = (n, w, ws) => `${n} ${n === 1 ? w : ws || w + 's'}`;
A.ini = n => { const q = /(\w)\w* (\d+)$/.exec(n); if (q) return q[1].toUpperCase() + q[2]; const w = String(n).split(' '); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };

/* ---------- surfaces: the page (p), the frame (s), pop-ups (m), the assistant (c) ---------- */
const reg = { p: {}, s: {}, m: {}, c: {} }; let surf = 'p', num = 0;
const fn = A.fn = f => { const id = surf + (++num); reg[surf][id] = f; return id; };
const within = A.within = (s, f) => { const o = surf; surf = s; reg[s] = {}; try { return f(); } finally { surf = o; } };
const cur = A.cur = () => surf === 'm' ? A.ms() : surf === 'c' ? A.cs : surf === 's' ? A.ss : A.st;
A.ss = {}; A.cs = {}; A.st = {};
const stack = []; A.ms = () => stack.length ? stack[stack.length - 1].s : A.st;

/* ---------- small parts ---------- */
A.act = f => typeof f === 'string' ? `data-h="${esc(f)}"` : `data-a="${fn(f)}"`;
A.btn = (l, f, c = '', at = '') => typeof f === 'string' ? `<a class="b-btn sm ${c}" href="${esc(f)}" ${at}>${l}</a>` : `<button type="button" class="b-btn sm ${c}" data-a="${fn(f)}" ${at}>${l}</button>`;
A.lnk = (l, f, c = '') => typeof f === 'string' ? `<a class="lnk ${c}" href="${esc(f)}">${l}</a>` : `<button type="button" class="lnk ${c}" data-a="${fn(f)}">${l}</button>`;
A.ibtn = (i, l, f, c = '') => `<button type="button" class="a-ib ${c}" data-a="${fn(f)}" aria-label="${esc(l)}" title="${esc(l)}">${ic(i)}</button>`;
A.row = (...x) => `<div class="b-row a-row">${x.filter(Boolean).join('')}</div>`;
const TONE = { Live: 'g', Upcoming: 'g', Active: 'g', Accepted: 'g', Connected: 'g', Ready: 'g', Published: 'g', Approved: 'g', Verified: 'g', Attended: 'g', 'Up to date': 'g', Current: 'g', Paid: 'g', Applied: 'g', Completed: 'k', Resolved: 'k', 'Paid out': 'k', Delivered: 'k', Issued: 'k', Settled: 'k', Cancelled: 'o', Declined: 'o', Archived: 'o', Hidden: 'o', Draft: 'o', Disconnected: 'o', Private: 'o', 'Not active': 'o', 'On request': 'o', Suspended: 'o', Expired: 'b', Missing: 'b', Overdue: 'b', Banned: 'b', 'Register needed': 'b', 'Documents needed': 'b', 'Response waiting': 'b', 'Did not attend': 'b', 'Needs a trainer': 'b', Escalated: 'b', 'No-show': 'b' };
A.badge = (t, tone) => `<span class="a-bd ${tone || TONE[t] || 'c'}">${esc(t)}</span>`;
A.av = (n, c = '') => `<span class="a-av ${c}" aria-hidden="true">${esc(A.ini(n))}</span>`;
A.face = (p, c = '') => p.img ? `<img class="a-av ${c}" src="${A.img(p.img)}" alt="" width="48" height="48" loading="lazy">` : A.av(p.n, c);
A.card = (h, body, right = '', c = '') => `<section class="card a-c ${c}">${h ? `<div class="a-ch"><h2 class="h3">${h}</h2>${right ? `<div class="a-chr">${right}</div>` : ''}</div>` : ''}${body}</section>`;
A.note = (t, i = 'info', c = '') => `<div class="nx-i a-n ${c}">${ic(i)}<div>${t}</div></div>`;
A.empty = (t, sub = '', b = '') => `<div class="a-em"><b>${t}</b>${sub ? `<p>${sub}</p>` : ''}${b}</div>`;
A.dl2 = rows => `<dl class="a-dl">${rows.filter(Boolean).map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
A.head = (t, sub = '', right = '', back) => `${back ? `<a class="a-back" href="${esc(back[1])}">${ic('left')}${back[0]}</a>` : ''}<div class="a-h"><div><h1 tabindex="-1">${t}</h1>${sub ? `<p class="a-sub">${sub}</p>` : ''}</div>${right ? `<div class="a-hr">${right}</div>` : ''}</div>`;
A.tabs = (key, opts, c = '') => { const s = cur(), v = s[key] || opts[0][0]; return `<div class="a-tabs ${c}" role="group">${opts.map(o => `<button type="button" class="${o[0] === v ? 'on' : ''}" aria-pressed="${o[0] === v}" data-a="${fn(() => { s[key] = o[0]; })}">${o[1] || o[0]}${o[2] != null ? `<em>${o[2]}</em>` : ''}</button>`).join('')}</div>`; };
A.navtabs = (opts, on) => `<nav class="a-tabs" aria-label="Section">${opts.map(o => `<a href="${o[1]}" class="${o[1] === on ? 'on' : ''}" ${o[1] === on ? 'aria-current="page"' : ''}>${o[0]}${o[2] != null ? `<em>${o[2]}</em>` : ''}</a>`).join('')}</nav>`;
A.tile = (v, l, h, f, i) => `<${h ? 'a href="' + h + '"' : 'div'} class="stat a-t">${i ? `<i>${ic(i)}</i>` : ''}<b>${v}</b><span>${l}</span>${f ? A.badge(f, 'b') : ''}${h ? `<em>View ${ic('right')}</em>` : ''}</${h ? 'a' : 'div'}>`;
A.bar = (n, max) => `<span class="a-bar"><i style="width:${Math.min(100, max ? n / max * 100 : 0)}%"></i></span>`;

/* ---------- form fields: each one is tied to a key in the page's (or pop-up's) own state ---------- */
const F = A.F = {};
const errOf = (s, k) => s._e && s._e[k] ? `<span class="a-er" role="alert">${esc(s._e[k])}</span>` : '';
const inv = (s, k) => s._e && s._e[k] ? 'aria-invalid="true"' : '';
const lab = (l, o) => l ? `<span>${l}${o.opt ? ' <small>(optional)</small>' : ''}</span>` : '';
F.t = (l, k, o = {}) => { const s = cur(), v = s[k] == null ? (o.v != null ? (s[k] = o.v) : '') : s[k];
  const at = `data-b="${k}" ${o.live ? 'data-live' : ''} ${o.dis ? 'disabled' : ''} ${inv(s, k)} placeholder="${esc(o.ph || '')}" ${o.max ? `maxlength="${o.max}"` : ''} ${l ? '' : `aria-label="${esc(o.al || o.ph || k)}"`}`;
  return `<label class="a-f ${o.c || ''}">${lab(l, o)}${o.area ? `<textarea rows="${o.area}" ${at}>${esc(v)}</textarea>` : `<input type="${o.type || 'text'}" value="${esc(v)}" ${o.min != null ? `min="${o.min}"` : ''} ${o.type === 'password' ? 'autocomplete="off"' : ''} ${at}>`}${o.max && o.area ? `<small>${String(v).length} of ${o.max} characters</small>` : ''}${o.hint ? `<small>${o.hint}</small>` : ''}${errOf(s, k)}</label>`; };
F.s = (l, k, opts, o = {}) => { const s = cur(); if (s[k] == null && o.v != null) s[k] = o.v; const v = s[k] == null ? '' : String(s[k]);
  const op = x => { const [a, b] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(a)}" ${String(a) === v ? 'selected' : ''}>${esc(b)}</option>`; };
  return `<label class="a-f ${o.c || ''}">${lab(l, o)}<select data-b="${k}" ${o.on ? `data-on="${fn(o.on)}"` : ''} ${o.dis ? 'disabled' : ''} ${inv(s, k)} ${l ? '' : `aria-label="${esc(o.al || o.ph || k)}"`}>${o.ph != null ? `<option value="">${esc(o.ph)}</option>` : ''}${opts.map(x => x && x.g ? `<optgroup label="${esc(x.g)}">${x.o.map(op).join('')}</optgroup>` : op(x)).join('')}</select>${o.hint ? `<small>${o.hint}</small>` : ''}${errOf(s, k)}</label>`; };
F.c = (l, k, o = {}) => { const s = cur(); if (s[k] == null && o.v) s[k] = true; return `<label class="a-ck"><input type="checkbox" data-b="${k}" ${s[k] ? 'checked' : ''} ${o.dis ? 'disabled' : ''} ${o.on ? `data-on="${fn(o.on)}"` : ''}><span>${l}${o.hint ? `<small>${o.hint}</small>` : ''}${errOf(s, k)}</span></label>`; };
F.sw = (l, on, f, hint) => `<div class="a-sw"><span><b>${l}</b>${hint ? `<small>${hint}</small>` : ''}</span><button type="button" role="switch" aria-checked="${!!on}" aria-label="${esc(String(l).replace(/<[^>]*>/g, '').trim())}" data-a="${fn(f)}"><i></i></button></div>`;
const DOCS = '.pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png';
const fileBad = (f, acc) => acc.split(',').some(a => /\/\*$/.test(a) ? f.type.startsWith(a.slice(0, -1)) : f.name.toLowerCase().endsWith(a)) ? (acc === DOCS && f.size > 25 * 1048576 ? 'That file is over 25 MB. Please choose a smaller one.' : '') : acc === DOCS ? 'That file type isn’t allowed. Use a PDF, Word, PowerPoint, JPG or PNG file.' : 'That file type isn’t allowed here.';
F.file = (l, k, o = {}) => { const s = cur(), v = s[k]; return `<label class="a-up ${v ? 'on' : ''}"><input type="file" class="vh" data-b="${k}" data-file accept="${o.accept || DOCS}" ${o.on ? `data-on="${fn(o.on)}"` : ''}>${ic(v ? 'check' : 'doc')}<span>${v ? esc(v) + '<small>Click to replace</small>' : l + (o.hint ? `<small>${o.hint}</small>` : '')}${errOf(s, k)}</span></label>`; };
F.seg = (k, opts, l, o = {}) => { const s = cur(); if (s[k] == null && o.v != null) s[k] = o.v; return `<div class="a-f">${l ? `<span>${l}</span>` : ''}<div class="a-tabs in" role="group" aria-label="${esc(l || k)}">${opts.map(x => { const [a, b] = Array.isArray(x) ? x : [x, x]; return `<button type="button" class="${s[k] === a ? 'on' : ''}" aria-pressed="${s[k] === a}" data-a="${fn(() => { s[k] = a; o.on && o.on(a); })}">${b}</button>`; }).join('')}</div>${o.hint ? `<small>${o.hint}</small>` : ''}${errOf(s, k)}</div>`; };
F.cards = (k, opts, o = {}) => { const s = cur(); return `<div class="a-f">${o.l ? `<span>${o.l}</span>` : ''}<div class="a-oc ${o.c || ''}" role="group">${opts.map(x => `<button type="button" class="${s[k] === x[0] ? 'on' : ''}" aria-pressed="${s[k] === x[0]}" data-a="${fn(() => { s[k] = x[0]; if (s._e) delete s._e[k]; o.on && o.on(x[0]); })}">${x[3] ? ic(x[3]) : ''}<b>${x[1]}</b>${x[2] ? `<span>${x[2]}</span>` : ''}</button>`).join('')}</div>${errOf(s, k)}</div>`; };
F.chips = (k, opts, l) => { const s = cur(); s[k] = s[k] || []; return `<div class="a-f">${l ? `<span>${l}</span>` : ''}<div class="a-chs" role="group">${opts.map(x => { const [a, b] = Array.isArray(x) ? x : [x, x], on = s[k].includes(a); return `<button type="button" class="${on ? 'on' : ''}" aria-pressed="${on}" data-a="${fn(() => { s[k] = on ? s[k].filter(y => y !== a) : [...s[k], a]; if (s._e) delete s._e[k]; })}">${on ? ic('check') : ''}${esc(b)}</button>`; }).join('')}</div>${errOf(s, k)}</div>`; };
/* searchable tick list with select all: people {id,n,s(ub),off(reason)} */
F.pick = (k, people, o = {}) => { const s = cur(); s[k] = s[k] || []; const q = (s[k + '_q'] || '').toLowerCase(), g = s[k + '_g'] || '';
  const all = people.filter(p => (!q || (p.n + ' ' + (p.s || '')).toLowerCase().includes(q)) && (!g || (p.g || []).includes(g))), can = all.filter(p => !p.off), on = can.length && can.every(p => s[k].includes(p.id));
  return `<div class="a-pk"><div class="a-pk-h">${F.t('', k + '_q', { ph: o.ph || 'Search by name', live: 1 })}${o.groups ? F.s('', k + '_g', o.groups, { ph: o.gph || 'Everyone', al: 'Filter' }) : ''}</div><div class="a-pk-a"><label class="a-ck"><input type="checkbox" data-a="${fn(() => { s[k] = on ? s[k].filter(i => !can.some(p => p.id === i)) : [...new Set([...s[k], ...can.map(p => p.id)])]; })}" ${on ? 'checked' : ''} ${can.length ? '' : 'disabled'}><span>Select all${g || q ? ' shown' : ''}</span></label><small>${s[k].length} selected</small>${s[k].length ? A.lnk('Clear', () => { s[k] = []; }) : ''}</div><div class="a-pk-l" data-keep="${k}">${all.map(p => `<label class="a-ck ${p.off ? 'off' : ''}"><input type="checkbox" ${p.off ? 'disabled' : `data-a="${fn(() => { s[k] = s[k].includes(p.id) ? s[k].filter(i => i !== p.id) : [...s[k], p.id]; })}"`} ${s[k].includes(p.id) ? 'checked' : ''}><span>${esc(p.n)}<small>${esc(p.off || p.s || '')}</small></span></label>`).join('') || `<p class="a-mu">${o.empty || 'No one matches.'}</p>`}</div>${o.sel ? `<div class="a-pk-s"><b>Selected (${s[k].length})</b>${s[k].length ? `<div class="a-on" data-keep="${k}_sel">${s[k].map(i => people.find(p => p.id === i)).filter(Boolean).map(p => `<button type="button" aria-label="Remove ${esc(p.n)}" data-a="${fn(() => { s[k] = s[k].filter(i => i !== p.id); })}"><span>${esc(p.n)}${p.s ? `<small>${esc(p.s)}</small>` : ''}</span>${ic('x')}</button>`).join('')}</div>` : `<p class="a-mu">No ${o.sel} added yet. Tick people above.</p>`}</div>` : ''}${errOf(s, k)}</div>`; };
A.need = (s, rules) => { s._e = {}; rules.forEach(([k, bad, msg]) => { if (bad && !s._e[k]) s._e[k] = msg; }); const ok = !Object.keys(s._e).length; if (!ok) setTimeout(() => { const e = $('.a-er', $('#layer .b-ov:last-child') || $('#main')); e && e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 30); return ok; };
A.mailok = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());

/* ---------- lists: search, filters, sort, tick boxes, page numbers ---------- */
const FWD = [['7', 'Next 7 days'], ['30', 'Next 30 days'], ['90', 'Next 90 days'], ['on', 'On a specific date…'], ['cu', 'Custom range…'], ['past', 'Past sessions']];
const BACK = [['-7', 'Last 7 days'], ['-30', 'Last 30 days'], ['-91', 'Last 3 months'], ['-183', 'Last 6 months'], ['-365', 'Last 12 months'], ['', 'All time'], ['cu', 'Custom dates…']];
A.inPeriod = (v, d, from, to) => { if (!v) return true; if (!d) return false; if (v === 'on') return !from || d === from; if (v === 'cu') return (!from || d >= from) && (!to || d <= to); if (v === 'past') return d < A.today; const n = +v; return n > 0 ? d >= A.today && d <= A.day(n) : d <= A.today && d >= A.day(n); };
A.period = (k, back) => { const s = cur(), v = s[k] || ''; return F.s('', k, back ? BACK : FWD, back ? { al: 'Period' } : { ph: 'Any date', al: 'Date' }) + (v === 'on' ? F.t('', k + '_a', { type: 'date', al: 'Date' }) : v === 'cu' ? F.t('', k + '_a', { type: 'date', al: 'From' }) + F.t('', k + '_b', { type: 'date', al: 'To' }) : ''); };
A.periodName = v => (BACK.find(x => x[0] === (v || '')) || [, 'Custom dates'])[1].replace('…', '');
A.list = o => {
  const s = cur(), K = x => o.k + '_' + x, per = o.per || 10; let rows = o.rows;
  const q = (s[K('q')] || '').trim().toLowerCase(); if (q && o.find) rows = rows.filter(r => o.find(r).toLowerCase().includes(q));
  const on = [], fl = (o.filters || []).filter(Boolean);
  fl.forEach(f => { const v = s[K(f.k)], name = x => { const p = (f.o || []).find(y => (Array.isArray(y) ? y[0] : y) === x); return Array.isArray(p) ? p[1] : p || x; };
    if (f.t === 'date') { if (v) { rows = rows.filter(r => A.inPeriod(v, f.get ? f.get(r) : r.d, s[K(f.k) + '_a'], s[K(f.k) + '_b'])); on.push([(f.back ? BACK : FWD).find(x => x[0] === v)[1].replace('…', ''), () => { s[K(f.k)] = ''; }]); } return; }
    if (f.t === 'multi') { if (v && v.length) { rows = rows.filter(r => v.some(x => f.f ? f.f(r, x) : r[f.k] === x)); v.forEach(x => on.push([name(x), () => { s[K(f.k)] = v.filter(y => y !== x); }])); } return; }
    if (f.t === 'tick') { if (v) { on.push([f.l, () => { s[K(f.k)] = false; }]); } rows = rows.filter(r => f.f(r, !!v)); return; }
    if (v) { rows = rows.filter(r => f.f ? f.f(r, v) : r[f.k] === v); on.push([name(v), () => { s[K(f.k)] = ''; }]); } });
  if (o.sorts) { const so = o.sorts.find(x => x[0] === s[K('s')]) || o.sorts[0]; rows = [...rows].sort(so[1]); }
  const total = rows.length, pages = Math.max(1, Math.ceil(total / per)), p = s[K('p')] = Math.min(Math.max(1, s[K('p')] || 1), pages), shown = rows.slice((p - 1) * per, p * per);
  o.out && o.out(rows);
  const top = f => () => { f(); s[K('p')] = 1; }, open = s[K('open')] == null ? !!o.fopen && innerWidth > 760 : s[K('open')];
  const ctl = f => f.t === 'date' ? `<div class="a-fg"><span>${f.l || 'Date'}</span><div class="a-fd">${A.period(K(f.k), f.back)}</div></div>` : f.t === 'multi' ? `<div class="a-fg"><span>${f.l}</span><details class="a-ms" data-ms="${K(f.k)}" ${s['ms_' + K(f.k)] ? 'open' : ''}><summary>${(s[K(f.k)] || []).length ? (s[K(f.k)] || []).length + ' chosen' : 'Any'}</summary><div>${f.o.length > 14 ? `<input type="search" class="a-msq" data-b="${K(f.k)}_mq" data-live value="${esc(s[K(f.k) + '_mq'] || '')}" placeholder="Search ${esc(f.l.toLowerCase())}" aria-label="Search ${esc(f.l.toLowerCase())}" autocomplete="off">` : ''}<div data-keep="ms_${K(f.k)}">${f.o.filter(x => !s[K(f.k) + '_mq'] || String(Array.isArray(x) ? x[1] : x).toLowerCase().includes(s[K(f.k) + '_mq'].trim().toLowerCase())).map(x => { const [a, b] = Array.isArray(x) ? x : [x, x], v = s[K(f.k)] || [], c = v.includes(a); return `<label class="a-ck"><input type="checkbox" ${c ? 'checked' : ''} data-a="${fn(top(() => { s[K(f.k)] = c ? v.filter(y => y !== a) : [...v, a]; }))}"><span>${esc(b)}</span></label>`; }).join('')}</div></div></details></div>` : f.t === 'tick' ? `<div class="a-fg tk">${F.c(f.l, K(f.k), { hint: f.hint })}</div>` : `<div class="a-fg"><span>${f.l}</span>${F.s('', K(f.k), f.o, { ph: f.any || 'Any', al: f.l })}</div>`;
  const tools = o.find || fl.length || o.sorts || o.right ? `<div class="a-lb">${o.find ? `<label class="a-sr">${ic('search')}<input type="search" data-b="${K('q')}" data-live data-pg="${K('p')}" value="${esc(s[K('q')] || '')}" placeholder="${esc(o.ph || 'Search')}" aria-label="${esc(o.ph || 'Search')}"></label>` : ''}${fl.length ? `<button type="button" class="a-fb ${open ? 'on' : ''}" aria-expanded="${!!open}" data-a="${fn(() => { s[K('open')] = !open; })}">${ic('filter')}Filters${on.length ? `<em>${on.length}</em>` : ''}</button>` : ''}${o.sorts ? `<label class="a-so"><span>Sort</span><select data-b="${K('s')}" aria-label="Sort by">${o.sorts.map(x => `<option ${x[0] === (s[K('s')] || o.sorts[0][0]) ? 'selected' : ''}>${x[0]}</option>`).join('')}</select></label>` : ''}${o.right || ''}</div>${open && fl.length ? `<div class="a-fp ${o.fc || ''}">${fl.map(ctl).join('')}</div>` : ''}${on.length ? `<div class="a-on">${on.map(x => `<button type="button" data-a="${fn(top(x[1]))}" aria-label="Remove filter ${esc(x[0])}">${esc(x[0])}${ic('x')}</button>`).join('')}${A.lnk('Clear all', () => { fl.forEach(f => { s[K(f.k)] = f.t === 'multi' ? [] : ''; }); s[K('q')] = ''; s[K('p')] = 1; })}</div>` : ''}` : '';
  let body, sel = s[K('sel')] = (s[K('sel')] || []).filter(i => o.rows.some(r => r.id === i));
  const tick = r => o.sel ? `<label class="a-tk"><input type="checkbox" ${sel.includes(r.id) ? 'checked' : ''} aria-label="Select ${esc(o.nm ? o.nm(r) : r.n || r.title || (r.l && r.sub ? A.nm(r.l) + ', ' + r.sub : 'this row'))}" data-a="${fn(() => { s[K('sel')] = sel.includes(r.id) ? sel.filter(i => i !== r.id) : [...sel, r.id]; })}"></label>` : '';
  const allOn = shown.length && shown.every(r => sel.includes(r.id));
  const allBox = o.sel && total ? `<label class="a-ck a-all"><input type="checkbox" ${allOn ? 'checked' : ''} data-a="${fn(() => { s[K('sel')] = allOn ? sel.filter(i => !shown.some(r => r.id === i)) : [...new Set([...sel, ...shown.map(r => r.id)])]; })}"><span>Select all on this page</span></label>` : '';
  if (!total) body = q || on.length ? A.empty(o.none || 'Nothing matches', 'Try a different word, or clear the filters.', A.btn('Clear search and filters', () => { fl.forEach(f => { s[K(f.k)] = f.t === 'multi' ? [] : ''; }); s[K('q')] = ''; }, 'wh')) : A.empty(o.empty || 'Nothing here yet', o.emptySub || '', o.emptyBtn || '');
  else if (o.cols) body = `<div class="a-tw ${o.tc || ''}"><table class="a-tb"><thead><tr>${o.sel ? '<th><span class="vh">Select</span></th>' : ''}${o.cols.map(c => `<th class="${c[2] || ''}">${c[0] || '<span class="vh">Actions</span>'}</th>`).join('')}</tr></thead><tbody>${shown.map(r => { const h = o.open && o.open(r); return `<tr class="${h ? 'go' : ''} ${sel.includes(r.id) ? 'sel' : ''}" ${h ? (typeof h === 'string' ? `data-h="${h}"` : `data-a="${fn(h)}"`) : ''}>${o.sel ? `<td class="a-tkc">${tick(r)}</td>` : ''}${o.cols.map(c => `<td class="${c[2] || ''}" ${c[0] ? `data-l="${esc(c[0])}"` : ''}>${c[1](r)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`;
  else body = `<div class="${o.c || 'a-ls'}">${shown.map(r => o.sel ? `<div class="a-tkw">${tick(r)}${o.card(r)}</div>` : o.card(r)).join('')}</div>`;
  const nums = []; for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - p) < 2) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
  const pg = total ? `<div class="b-pg a-pg"><p>Showing ${(p - 1) * per + 1}–${Math.min(total, p * per)} of ${total}</p>${pages > 1 ? `<nav aria-label="Pages"><button type="button" ${p === 1 ? 'disabled' : ''} data-a="${fn(() => { s[K('p')] = p - 1; })}">Prev</button>${nums.map(n => n === '…' ? '<span>…</span>' : `<button type="button" class="n ${n === p ? 'on' : ''}" ${n === p ? 'aria-current="page"' : ''} aria-label="Page ${n}" data-a="${fn(() => { s[K('p')] = n; })}">${n}</button>`).join('')}<button type="button" ${p === pages ? 'disabled' : ''} data-a="${fn(() => { s[K('p')] = p + 1; })}">Next</button></nav>` : ''}</div>` : '';
  const bulk = o.sel && sel.length ? `<div class="a-bk" role="region" aria-label="Actions for selected"><b>${sel.length} selected</b>${o.sel.map(b => `<button type="button" class="b-btn sm ${b[2] || ''}" data-a="${fn(() => { b[1](o.rows.filter(r => sel.includes(r.id)), () => { s[K('sel')] = []; }); })}">${b[0]}</button>`).join('')}${A.lnk('Clear', () => { s[K('sel')] = []; })}</div>` : '';
  return `<div class="a-list">${tools}${allBox}${body}${pg}${bulk}</div>`;
};

/* ---------- calendar ---------- */
A.cal = (k, items, legend, extra = '') => {
  const s = cur(), off = s[k] || 0, b = new Date(T0.getFullYear(), T0.getMonth() + off, 1, 12), y = b.getFullYear(), m = b.getMonth(), lead = (b.getDay() + 6) % 7, len = new Date(y, m + 1, 0).getDate(), cells = [], key = n => `${y}-${String(m + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
  for (let i = 0; i < lead; i++) cells.push('<div class="cal-c x"></div>');
  for (let n = 1; n <= len; n++) { const d = key(n), e = items.filter(x => x.d === d), sh = s[k + 'd'] === d; cells.push(`<div class="cal-c ${d === A.today ? 'today' : ''} ${e.length ? 'has' : ''}"><b>${n}</b>${e.slice(0, sh ? 99 : 2).map(x => `<a class="k${x.k || 0}" ${typeof x.h === 'string' ? `href="${x.h}"` : `href="#" data-a="${fn(x.h)}"`} title="${esc(x.t)}">${esc(x.t)}</a>`).join('')}${e.length > 2 && !sh ? `<button type="button" class="lnk" data-a="${fn(() => { s[k + 'd'] = d; })}">+${e.length - 2} more</button>` : ''}</div>`); }
  const mon = items.filter(x => x.d.slice(0, 7) === key(1).slice(0, 7)).sort((a, c) => a.d < c.d ? -1 : 1);
  return `<div class="a-cal"><div class="cal-h"><button type="button" aria-label="Previous month" data-a="${fn(() => { s[k] = off - 1; })}">${ic('left')}</button><h3 aria-live="polite">${b.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3><button type="button" aria-label="Next month" data-a="${fn(() => { s[k] = off + 1; })}">${ic('right')}</button></div><div class="cal-w">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<span>${d}</span>`).join('')}</div><div class="cal-d">${cells.join('')}</div><ul class="a-cl">${mon.map(x => `<li><a class="k${x.k || 0}" ${typeof x.h === 'string' ? `href="${x.h}"` : `href="#" data-a="${fn(x.h)}"`}><b>${A.ds(x.d)}</b>${esc(x.t)}</a></li>`).join('') || '<li class="a-mu">Nothing this month.</li>'}</ul><div class="a-lg">${legend.map((l, i) => `<span><i class="k${i}"></i>${l}</span>`).join('')}</div>${extra}</div>`;
};

/* ---------- charts: always with words and numbers beside them ---------- */
const CC = A.CC = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'];
A.donut = (seg, mid, sub, pick, on) => { const tot = seg.reduce((n, x) => n + x[1], 0) || 1; let a = 0; const R = 70, C = 2 * Math.PI * R;
  return `<div class="a-do"><div class="a-dw"><svg viewBox="0 0 180 180" role="img" aria-label="${esc(seg.map(x => x[0] + ' ' + x[1]).join(', '))}">${seg.map((x, i) => { const l = x[1] / tot * C, r = x[1] ? `<circle class="${CC[i]}" cx="90" cy="90" r="${R}" fill="none" stroke-width="${on === x[0] ? 32 : 26}" stroke-dasharray="${Math.max(0, l - 3)} ${C - Math.max(0, l - 3)}" stroke-dashoffset="${-a}" transform="rotate(-90 90 90)" ${pick ? `data-a="${fn(() => pick(x[0]))}" style="cursor:pointer"` : ''}><title>${esc(x[0])}: ${x[1]}</title></circle>` : ''; a += l; return r; }).join('')}</svg><div><b>${mid}</b><small>${sub}</small></div></div><ul>${seg.map((x, i) => `<li>${pick ? `<button type="button" class="${on === x[0] ? 'on' : ''}" aria-pressed="${on === x[0]}" data-a="${fn(() => pick(x[0]))}">` : '<span>'}<i class="${CC[i]}"></i>${x[0]}<b>${x[1]}</b>${pick ? '</button>' : '</span>'}</li>`).join('')}</ul></div>`; };
A.stack = (keys, rows, pick, on, ok = 1) => `<div class="a-sk"><div class="a-lg">${keys.map((k, i) => `<span><i class="${CC[i]}"></i>${k}</span>`).join('')}</div>${rows.map(r => { const t = r[1].reduce((n, x) => n + x, 0) || 1; return `<button type="button" class="${on === r[0] ? 'on' : ''}" aria-pressed="${on === r[0]}" data-a="${fn(() => pick(r[0]))}"><span>${esc(r[0])}</span><span class="a-skb">${r[1].map((v, i) => v ? `<i class="${CC[i]}" style="flex:${v}" title="${esc(keys[i])}: ${v}"></i>` : '').join('')}</span><b>${Math.round(r[1].slice(0, ok).reduce((n, x) => n + x, 0) / t * 100)}%</b></button>`; }).join('')}</div>`;

/* ---------- pop-ups ---------- */
A.open = d => { d.s = d.s || {}; d.back = document.activeElement; stack.push(d); if (!busy) { drawLayer(true); } else later = true; };
A.close = () => { const d = stack.pop(); if (d && d.onClose) d.onClose(); setTimeout(() => { if (!stack.length && d && d.back && document.contains(d.back)) try { d.back.focus({ preventScroll: true }); } catch (e) { } }, 0); };
A.closeAll = () => { stack.length = 0; };
A.swap = d => { stack.pop(); A.open(d); };
A.isOpen = () => stack.length > 0;
A.confirm = (t, text, label, f, o = {}) => A.open({ t, b: s => `<p>${text}</p>${o.reason ? F.t(o.reason, 'why', { area: 3, opt: !o.must, ph: o.ph }) : ''}`, f: s => A.btn(o.keep || 'Cancel', A.close, 'wh') + A.btn(label, () => { if (o.must && !A.need(s, [['why', !(s.why || '').trim(), 'Add a reason first.']])) return; A.close(); f(s.why || ''); }, o.danger ? 'dk2' : '') });
A.ok = (t, text, btns) => ({ t: '', nohead: 1, b: () => `<div class="b-ok">${ic('check')}<h4 id="mt">${t}</h4><p>${text}</p></div>`, f: () => btns ? btns() : A.btn('Done', A.close) });
A.done = (t, text, btns) => A.swap(A.ok(t, text, btns));
let tt; A.toast = t => { const x = $('.b-toast'); x.textContent = t; x.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => x.classList.remove('on'), 4200); };
A.busyThen = (s, k, ms, f) => { s[k] = true; setTimeout(() => { s[k] = false; f && f(); A.draw(); }, ms); };
A.csvR = (label, name, cols, rows) => { A.csv(name, cols, rows); const d = A.db.dls = A.db.dls || {}, n = new Date(); (d[A.rk()] = d[A.rk()] || []).unshift({ id: A.id('dn'), label, name, cols, rows, at: `${A.d(A.today)}, ${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}` }); };
A.recentD = () => { const r = (A.db.dls || {})[A.rk()] || []; return A.card('Recent downloads', `<p class="a-mu">Every report you download is kept here so you can grab it again.</p>` + (r.length ? A.list({ k: 'rdl', rows: r, per: 5, card: x => `<div class="a-li">${ic('doc')}<span><b>${esc(x.label)} · ${A.pl(x.rows.length, 'row')}</b><small>Downloaded ${x.at}</small></span>${A.badge('Ready', 'g')}${A.btn('Download again', () => A.csv(x.name, x.cols, x.rows), 'wh')}</div>` }) : '<p>No downloads yet. Reports you download will appear here.</p>')); };
A.csv = (name, cols, rows) => { const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"', a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + [cols, ...rows].map(r => r.map(q).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); A.toast(name + ' downloaded'); };
A.file = (name, text, type = 'text/plain') => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); A.toast(name + ' downloaded (demo)'); };
A.copy = (t, msg) => { try { navigator.clipboard.writeText(t).catch(() => { }); } catch (e) { } A.toast(msg || 'Link copied'); };

/* ---------- routes and drawing ---------- */
A.page = (roles, slug, title, f, o = {}) => [].concat(roles).forEach(r => { A.pages[r + '/' + slug] = { title, f, ...o }; });
A.to = (slug = 'dashboard', role) => `#/${role || A.rk()}/${slug}`;
/* A trainer's team member runs the trainer pages themselves (A.role is 'trainer' and A.mem is true), so the two accounts always match. A.rk() is the account whose own data is used. */
A.mem = false; /* a real, working link to a page of this app */
A.url = p => location.href.split(/[?#]/)[0] + '#/' + p;
A.rk = () => A.mem ? 'member' : A.role;
A.go = h => { A.closeAll(); if (location.hash === h) A.draw(); else location.hash = h; };
/* Example data lives in this browser. Tabs share it, so a message sent as one role in one tab shows in the tab open as another. */
const line = window.BroadcastChannel ? new BroadcastChannel('bat_app') : null, tabId = Math.random().toString(36).slice(2); let last = null, held = null, ask = false, quiet = false;
const store = j => { last = j; try { sessionStorage.setItem(A.KEY, j); } catch (e) { } };
A.save = () => { const j = JSON.stringify(A.db); if (last === null) { let had; try { had = sessionStorage.getItem(A.KEY); } catch (e) { } store(j); if (!had && line) { ask = true; line.postMessage({ hi: tabId }); setTimeout(() => { ask = false; }, 1200); } return; }
  if (j !== last) { store(j); if (!quiet) { held = null; if (line && !ask) line.postMessage({ j }); } } if (held && !stack.length) { const h = held; held = null; setTimeout(() => take(h), 0); } };
const take = j => { let d; try { d = JSON.parse(j); } catch (e) { return; } if (d.v !== A.KEY || d.day !== A.today || j === last) return; if (stack.length) { held = j; return; } store(j); A.db = d; quiet = true; try { A.draw(); } finally { quiet = false; } };
if (line) line.onmessage = e => { const m = e.data || {}; if (m.hi) { if (last && !ask) line.postMessage({ to: m.hi, j: last }); } else if (m.to) { if (m.to === tabId && ask) { ask = false; take(m.j); } } else if (m.j) take(m.j); };
let busy = false, later = false;
const mark = r => { const e = document.activeElement; if (!e || !r.contains(e)) return null; const c = e.dataset; let sel = null; try { sel = e.selectionStart; } catch (x) { } if (c.b) return { q: `[data-b="${CSS.escape(c.b)}"]`, sel }; const all = $$('button,a[href],input,select,textarea,summary', r); return { i: all.indexOf(e), txt: e.textContent, al: e.getAttribute('aria-label'), n: all.length }; };
const back = (r, m) => { if (!m) return; let e; if (m.q) e = $(m.q, r); else { const all = $$('button,a[href],input,select,textarea,summary', r); e = all[m.i]; if (!e || (e.textContent !== m.txt && !(m.al && e.getAttribute('aria-label') === m.al))) e = all.find(x => m.txt && x.textContent === m.txt) || (m.al && all.find(x => x.getAttribute('aria-label') === m.al)) || (all.length !== m.n && $('.a-mf .b-btn:last-child', r)) || e; } if (e) { e.focus({ preventScroll: true }); if (m.sel != null) try { e.setSelectionRange(m.sel, m.sel); } catch (x) { } } };
const fill = (el, html) => { if (el._h === html) return; const m = mark(el), sc = $$('[data-keep]', el).map(x => [x.dataset.keep, x.scrollTop]); el.innerHTML = html; el._h = html; sc.forEach(([k, t]) => { const x = $(`[data-keep="${CSS.escape(k)}"]`, el); if (x) x.scrollTop = t; }); back(el, m); $$('[data-end]', el).forEach(x => { x.scrollTop = 1e6; }); };
A.fill = fill;
function drawLayer(fresh) {
  const L = $('#layer'); document.documentElement.classList.toggle('b-lock', stack.length > 0);
  if (!stack.length) { const m = A._ret; A._ret = null; if (L.innerHTML && m) { L.innerHTML = ''; back($(m.r), m.m); } L.innerHTML = ''; L._h = ''; reg.m = {}; return; }
  const d = stack[stack.length - 1], sc = $('.b-modal', L), top = sc && !fresh ? sc.scrollTop : 0;
  const h = within('m', () => { const t = typeof d.t === 'function' ? d.t(d.s) : d.t, f = d.f ? d.f(d.s) : ''; const b = d.b(d.s); return `<div class="b-ov"><div class="b-modal a-m ${d.w || ''}" role="dialog" aria-modal="true" aria-labelledby="mt">${d.nohead ? '' : `<div class="b-mh"><h3 id="mt">${t}</h3><button type="button" class="b-x" data-x aria-label="Close">${ic('x')}</button></div>`}<div class="b-mb a-mb">${b}</div>${f ? `<div class="a-mf">${f}</div>` : ''}</div></div>`; });
  if (fresh) L._h = ''; fill(L, h); const box = $('.b-modal', L); box.scrollTop = top;
  if (fresh) { const e = $('.a-mb input:not([type=checkbox]):not([type=file]),.a-mb textarea,.a-mb select', box) || $('.a-mf .b-btn:last-child', box) || $('.b-x', box); if (e && matchMedia('(min-width:800px)').matches) e.focus({ preventScroll: true }); else { box.tabIndex = -1; box.focus({ preventScroll: true }); } }
  if (d.after) d.after(box, d.s);
}
A.draw = () => {
  const pg = A.now; if (!pg) return; let h;
  A.st = A.vs[A.path] = A.vs[A.path] || {};
  A.scope(); A.syncDb(); h = within('p', () => pg.f(...A.args));
  A.shell(pg); const M = $('#main'); fill(M, h); if (pg.after) pg.after(M);
  drawLayer(false); A.chat && A.chat(); A.save();
};
A.route = () => {
  let p = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('?')[0].split('/').filter(Boolean); if (!p.length) p = ['welcome'];
  if (p.length === 1 && A.ROLES[p[0]]) { location.replace('#/' + p[0] + '/dashboard'); return; }
  let key = p.slice(0, 2).join('/'), args = p.slice(2), pg = A.pages[key] || (p[0] === 'member' ? A.pages['trainer/' + p[1]] : undefined);
  A.mem = false; if (!pg && A.pages['auth/' + p[0]]) { key = 'auth/' + p[0]; args = p.slice(1); pg = A.pages[key]; A.role = ''; } else { A.mem = p[0] === 'member'; A.role = A.mem ? 'trainer' : A.ROLES[p[0]] ? p[0] : ''; }
  A.closeAll(); A._ret = null; A.ss.menu = false; A.ss.acct = false; A.ss.bell = false; A.ss.find = false; const same = A.path === p.join('/');
  A.path = p.join('/'); A.slug = p[1] || ''; A.args = args; A.now = pg || A.pages['auth/not-found']; A.draw();
  const t = typeof A.now.title === 'function' ? A.now.title(...args) : A.now.title; document.title = t + ' | Book A Trainer';
  if (!same) { window.scrollTo(0, 0); const f = $('#main h1'); if (f && A._ran) f.focus({ preventScroll: true }); } A._ran = true;
};
const run = (id, el, ev) => { const f = (reg[id[0]] || {})[id]; if (!f) return; busy = true; later = false; const n = stack.length, d0 = stack[n - 1], from = !n && el && ['#main', '#top', '#side'].find(q => $(q) && $(q).contains(el)), m0 = from && mark($(from)); let r; try { r = f(el, ev); } finally { busy = false; } if (r === false) return; const d1 = stack[stack.length - 1]; if (!n && stack.length && m0) A._ret = { r: from, m: m0 }; if (d1 !== d0) { A.draw(); drawLayer(true); } else A.draw(); };
A.run = run;
document.addEventListener('click', e => {
  const sk = e.target.closest('[data-skip]'); if (sk) { e.preventDefault(); const m = $('#main'); m.tabIndex = -1; m.focus(); return; }
  if (e.target.classList.contains('b-ov')) return;
  if (e.target.closest('[data-x]')) { A.close(); A.draw(); drawLayer(true); return; }
  const a = e.target.closest('[data-a]'), h = e.target.closest('[data-h]'), inner = e.target.closest('a[href],button,input,select,textarea,label,summary');
  if (a && (!inner || inner === a || inner.contains(a) || a.contains(inner) && (inner.tagName === 'LABEL' ? false : inner === a))) { if (a.tagName === 'A') e.preventDefault(); if (a.tagName === 'INPUT') { run(a.dataset.a, a, e); return; } if (inner && inner !== a && a.contains(inner)) return; run(a.dataset.a, a, e); return; }
  if (h && !inner) location.hash = h.dataset.h;
});
document.addEventListener('mousedown', e => { if (e.target.classList && e.target.classList.contains('b-ov') && stack.length) { A.close(); A.draw(); drawLayer(true); } });
const st = el => el.closest('#layer') ? A.ms() : el.closest('#chat') ? A.cs : el.closest('#main') ? A.st : A.ss;
let deb; document.addEventListener('input', e => { const el = e.target, k = el.dataset && el.dataset.b; if (!k || el.type === 'checkbox' || el.type === 'file' || el.tagName === 'SELECT') return; const s = st(el); s[k] = el.type === 'number' ? (el.value === '' ? '' : +el.value) : el.value; if (el.dataset.on && !/^(date|time|number|range)$/.test(el.type)) { const o = el.dataset.on, h = (reg[o[0]] || {})[o]; if (h) h(el, e); } if (s._e) { delete s._e[k]; const er = el.parentNode.querySelector('.a-er'); if (er) { er.remove(); el.removeAttribute('aria-invalid'); } } if (el.dataset.pg) s[el.dataset.pg] = 1; if ('live' in el.dataset) { clearTimeout(deb); deb = setTimeout(A.draw, 160); } else if (el.maxLength > 0 && el.tagName === 'TEXTAREA') { const c = el.parentNode.querySelector('small'); if (c) c.textContent = `${el.value.length} of ${el.maxLength} characters`; } });
document.addEventListener('change', e => { const el = e.target, k = el.dataset && el.dataset.b; if (!k) return; const s = st(el); if (el.type === 'checkbox') s[k] = el.checked; else if (el.type === 'file') { if (!el.files[0]) return; const bad = fileBad(el.files[0], el.accept || DOCS); if (bad) { el.value = ''; A.toast(bad); return; } s[k] = el.files[0].name; el._f = el.files[0]; } else if (el.tagName === 'SELECT' || el.type === 'date' || el.type === 'time' || el.type === 'number') s[k] = el.type === 'number' && el.value !== '' ? +el.value : el.value; else return; if (s._e) delete s._e[k]; const pk = k.replace(/_[^_]+$/, '_p'); if (pk !== k && s[pk]) s[pk] = 1; if (el.dataset.on) run(el.dataset.on, el, e); else A.draw(); });
document.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.ms; if (k) st(e.target)['ms_' + k] = e.target.open; if (k && e.target.open && e.target.classList.contains('a-ms')) $$('details.a-ms[open]').forEach(x => { if (x !== e.target) x.open = false; }); }, true);
/* one filter list open at a time: a click anywhere else closes it */
document.addEventListener('click', e => { if (e.target.isConnected) $$('details.a-ms[open]').forEach(x => { if (!x.contains(e.target)) x.open = false; }); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (stack.length) { A.close(); A.draw(); drawLayer(true); } else if (A.esc1) A.esc1(); }
  if (e.key === 'Enter' && !e.shiftKey && e.target.dataset && e.target.dataset.enter) { e.preventDefault(); const b = $(`[data-eb="${e.target.dataset.enter}"]`); b && b.click(); }
  if (e.key === 'Tab' && stack.length) { const f = $$('button,a[href],input,select,textarea,summary', $('#layer')).filter(x => !x.disabled && x.getClientRects().length); if (!f.length) return; if (e.shiftKey && (document.activeElement === f[0] || !$('#layer').contains(document.activeElement) || document.activeElement.classList.contains('b-modal'))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (document.activeElement === f[f.length - 1] || !$('#layer').contains(document.activeElement))) { e.preventDefault(); f[0].focus(); } }
});
A.composer = (k, ph, send, label = 'Send') => { const s = cur(), id = 'e_' + k; return `<div class="a-cp"><textarea rows="2" data-b="${k}" data-enter="${id}" placeholder="${esc(ph)}" aria-label="${esc(ph)}">${esc(s[k] || '')}</textarea><button type="button" class="b-btn sm" data-eb="${id}" data-a="${fn(() => { const v = (s[k] || '').trim(); if (!v) { A.toast('Write something first.'); return; } s[k] = ''; send(v); })}">${label}</button></div><small class="a-mu">Enter to send · Shift + Enter for a new line</small>`; };
A.start = () => { try { history.scrollRestoration = 'manual'; } catch (e) { } A.load(); window.addEventListener('hashchange', A.route); A.route(); };
})();
/* Recording clock: updates in place, no redraw */
setInterval(() => { const el = document.querySelector('[data-tick]'); if (!el) return; const s = Math.min(90, Math.floor((Date.now() - el.dataset.tick) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 500);
