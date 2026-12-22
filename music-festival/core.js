/* Loud Hours: shared logic for the three homepage concepts.
   Everything in DATA would come from WordPress (artists, stages, days, set times, tickets). */
(() => {
const ROOT = document.currentScript.src.replace(/core\.js.*$/, '');
const DATA = {
  open: '2027-06-18T14:00:00-07:00',
  dayStart: { fri: '2027-06-18', sat: '2027-06-19', sun: '2027-06-20' },
  days: [['fri', 'Fri', 'Friday', 'June 18'], ['sat', 'Sat', 'Saturday', 'June 19'], ['sun', 'Sun', 'Sunday', 'June 20']],
  stages: { stack: 'The Stack', ware: 'Warehouse', shore: 'Shoreline', shed: 'The Shed' },
  release: { sold: 3400, total: 5000, next: 229 },
  // id, name, genre, day, stage, start, end, headliner, photo
  artists: [
    ['velvet', 'Velvet Static', 'Alt rock', 'fri', 'stack', '21:45', '23:15', 1, 1],
    ['paperlung', 'Paper Lungs', 'Indie', 'fri', 'stack', '18:30', '19:30', 0, 7],
    ['mothdrive', 'Moth Drive', 'Shoegaze', 'fri', 'stack', '16:00', '16:50', 0, 8],
    ['kilo', 'Kilo Sunday', 'House', 'fri', 'ware', '22:30', '24:00', 1, 5],
    ['softmachinery', 'Soft Machinery', 'Techno', 'fri', 'ware', '20:00', '21:15', 0, 4],
    ['dialtone', 'Dial Tone Disco', 'Disco', 'fri', 'ware', '17:15', '18:15', 0, 14],
    ['marrow', 'Marrow & Pine', 'Folk', 'fri', 'shore', '19:15', '20:15', 0, 11],
    ['saltline', 'Saltline', 'Dream pop', 'fri', 'shore', '20:45', '21:45', 0, 12],
    ['lowcanary', 'Low Canary', 'Soul', 'fri', 'shore', '15:15', '16:05', 0, 13],
    ['brassriot', 'Brass Riot Club', 'Funk', 'fri', 'shed', '19:45', '20:45', 0, 10],
    ['tenfold', 'Tenfold Strings', 'Neo-classical', 'fri', 'shed', '17:00', '17:45', 0, 9],
    ['gutterhymn', 'Gutter Hymnal', 'Punk', 'fri', 'shed', '21:15', '22:00', 0, 6],
    ['nightferry', 'Night Ferry', 'Indie rock', 'sat', 'stack', '21:30', '23:00', 1, 2],
    ['glasscoast', 'Glass Coast', 'Synth pop', 'sat', 'stack', '19:30', '20:45', 0, 8],
    ['bigsummer', 'Big Slow Summer', 'Surf rock', 'sat', 'stack', '16:30', '17:30', 0, 1],
    ['hexhouse', 'Hexhouse', 'Electronic', 'sat', 'ware', '22:15', '24:00', 1, 4],
    ['oblique', 'Oblique Party', 'Garage', 'sat', 'ware', '20:15', '21:30', 0, 5],
    ['tapeghost', 'Tape Ghost', 'Lo-fi', 'sat', 'ware', '17:45', '18:45', 0, 14],
    ['wrenhollow', 'Wren Hollow', 'Folk', 'sat', 'shore', '18:15', '19:15', 0, 11],
    ['peachfuzz', 'Peach Fuzz Radio', 'Pop', 'sat', 'shore', '20:00', '21:00', 0, 13],
    ['mildweather', 'Mild Weather', 'R&B', 'sat', 'shore', '15:30', '16:20', 0, 12],
    ['redkettle', 'Red Kettle Six', 'Jazz', 'sat', 'shed', '20:15', '21:15', 0, 10],
    ['longbow', 'Longbow Quartet', 'Neo-classical', 'sat', 'shed', '17:00', '17:50', 0, 9],
    ['basementsun', 'Basement Sun', 'Post-punk', 'sat', 'shed', '21:45', '22:45', 0, 7],
    ['juniper', 'Juniper Vandal', 'Art pop', 'sun', 'stack', '20:45', '22:30', 1, 3],
    ['copperkids', 'Copper Kids', 'Alt rock', 'sun', 'stack', '18:30', '19:45', 0, 2],
    ['slowparade', 'Slow Parade', 'Indie', 'sun', 'stack', '15:45', '16:45', 0, 7],
    ['afterimage', 'Afterimage', 'Post-rock', 'sun', 'ware', '21:15', '23:00', 1, 6],
    ['doublecherry', 'Double Cherry', 'House', 'sun', 'ware', '19:00', '20:15', 0, 5],
    ['modemlove', 'Modem Love', 'Synthwave', 'sun', 'ware', '16:30', '17:30', 0, 14],
    ['harborlights', 'Harbor & Lights', 'Country soul', 'sun', 'shore', '18:15', '19:15', 0, 11],
    ['violetnoise', 'Violet Noise', 'Dream pop', 'sun', 'shore', '19:45', '20:45', 0, 12],
    ['easytiger', 'Easy, Tiger', 'Pop', 'sun', 'shore', '15:00', '15:50', 0, 13],
    ['tinbishop', 'Tin Bishop', 'Blues', 'sun', 'shed', '19:15', '20:15', 0, 1],
    ['sundaybrass', 'Sunday Best Brass', 'Funk', 'sun', 'shed', '17:15', '18:00', 0, 10],
    ['quietriver', 'Quiet River', 'Neo-classical', 'sun', 'shed', '21:00', '21:45', 0, 9]
  ],
  tickets: [
    { id: 'day', name: 'Day Ticket', price: 89, line: 'One day, all four stages', perks: ['Entry from 2 PM to midnight', 'All four stages', 'Set times saved in My Night'] },
    { id: 'pass', name: '3-Day Pass', price: 199, was: 267, tag: 'Best value', line: 'Friday, Saturday and Sunday', perks: ['Every act on every stage', 'Come and go as you like', '$68 less than three Day Tickets'] },
    { id: 'vip', name: 'VIP Pass', price: 349, line: 'Three days with extra comfort', perks: ['Everything in the 3-Day Pass', 'Front viewing area at The Stack', 'Fast entry, private bar and restrooms'] }
  ],
  extras: [
    { id: 'locker', name: 'Phone-charging locker', price: 15, line: 'Keep your battery alive all weekend' },
    { id: 'parking', name: 'Weekend parking', price: 25, line: 'Five minutes from the main gate' },
    { id: 'tee', name: 'Festival T-shirt', price: 35, line: 'Skip the merch line, collect at the gate' },
    { id: 'camp', name: 'Camping spot', price: 60, line: 'Three nights, up to two people' }
  ],
  faq: [
    ['When do I get my ticket?', 'Right after you pay. It arrives by email as a QR code, and you can save it to your phone wallet.'],
    ['Will I pay extra fees at checkout?', 'No. The price you see on this page is the price you pay.'],
    ['What if I can’t come anymore?', 'You can change the name on your ticket for free until June 1. If the festival is canceled, you get a full refund.'],
    ['Do I need an account to use My Night?', 'No. Your picks are saved on your own phone. Open this site again in the same browser and they are still there.'],
    ['Can I leave and come back in?', 'Yes. Your wristband lets you in and out all day until 9 PM.'],
    ['Is there an age limit?', 'Ages 16 and up. Anyone under 18 needs to come with an adult.']
  ]
};
const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const A = DATA.artists.map(([id, name, genre, day, stage, s, e, head, ph]) => ({ id, name, genre, day, stage, s: mins(s), e: mins(e), head: !!head, img: `${ROOT}img/ph${ph}.webp`, wide: `${ROOT}img/hw${ph}.webp`, stageName: DATA.stages[stage] }));
const byId = Object.fromEntries(A.map(a => [a.id, a]));
const dayOf = id => DATA.days.find(d => d[0] === id);
const clock = m => { const h = Math.floor(m / 60) % 24; return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon = {
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12.5 5.5 5.5L20 6.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>'
};
let night = load('lh-night', []).filter(id => byId[id]);
let cart = load('lh-cart', {});
let day = 'fri', stage = 'all';
let T;

/* ---------- small pieces ---------- */
const addBtn = (a, words) => `<button type="button" class="add${words ? ' add-w' : ''}" data-add="${a.id}" data-name="${a.name}"><i>${icon.plus}${icon.check}</i>${words ? '<span></span>' : ''}</button>`;
const when = a => `${dayOf(a.day)[1]} ${clock(a.s)}`;
const base = {
  head: a => `<article class="hl s-${a.stage}"><img src="${a.img}" alt="" width="640" height="800" loading="lazy" draggable="false"><div class="hl-b"><h3>${a.name}</h3><p class="hl-m"><span class="tag">${a.stageName}</span><span>${a.genre}</span></p><p class="hl-t">${when(a)}</p>${addBtn(a, 1)}</div></article>`,
  line: a => `<article class="ar s-${a.stage}"><img src="${a.img}" alt="" width="640" height="800" loading="lazy"><div><h3>${a.name}</h3><p>${a.genre}</p><p class="ar-t"><span class="tag">${a.stageName}</span> ${clock(a.s)}</p></div>${addBtn(a)}</article>`,
  slot: a => `<div class="slot s-${a.stage}"><time>${clock(a.s)}</time><div><b>${a.name}</b><small><span class="st">${a.stageName}</span><span class="sp"> · </span>${a.genre} · until ${clock(a.e)}</small></div>${addBtn(a)}</div>`
};
const toastEl = document.createElement('div');
toastEl.className = 'toast'; toastEl.setAttribute('role', 'status');
let tt;
const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 2600); };
const clashes = list => { const out = []; list.forEach((a, i) => list.slice(i + 1).forEach(b => { if (a.day === b.day && a.s < b.e && b.s < a.e) out.push([a, b]); })); return out; };

/* ---------- line-up and timetable ---------- */
const shown = () => A.filter(a => a.day === day && (stage === 'all' || a.stage === stage));
function drawFilters() {
  $$('[data-days]').forEach(el => el.innerHTML = DATA.days.map(d => `<button type="button" data-day="${d[0]}" aria-pressed="${d[0] === day}"><b>${d[1]}</b><small>${d[3]}</small></button>`).join(''));
  $$('[data-stages]').forEach(el => el.innerHTML = [['all', 'All stages'], ...Object.entries(DATA.stages)].map(([k, n]) => `<button type="button" class="s-${k}" data-stage="${k}" aria-pressed="${k === stage}">${n}</button>`).join(''));
}
const tables = {
  // stage lanes on a time axis
  grid(list) {
    const from = 15 * 60, to = 24 * 60, pct = m => (m - from) / (to - from) * 100;
    const hours = []; for (let h = 15; h < 24; h++) hours.push(`<span style="left:${pct(h * 60)}%">${clock(h * 60).replace(':00', '')}</span>`);
    const lanes = Object.entries(DATA.stages).filter(([k]) => stage === 'all' || stage === k).map(([k, n]) =>
      `<div class="lane s-${k}"><h3>${n}</h3><div class="lane-t">${list.filter(a => a.stage === k).sort((a, b) => a.s - b.s).map(a => `<button type="button" class="bar" data-add="${a.id}" data-name="${a.name}" style="left:${pct(a.s)}%;width:${pct(a.e) - pct(a.s)}%"><b>${a.name}</b><small>${clock(a.s)}</small><i>${icon.plus}${icon.check}</i></button>`).join('')}</div></div>`).join('');
    return `<div class="tg-s" tabindex="0" role="region" aria-label="Timetable, scroll sideways for later sets"><div class="tg"><div class="hours">${hours.join('')}</div>${lanes}</div></div>`;
  },
  // stages side by side, time runs down
  columns(list) {
    const ks = Object.keys(DATA.stages).filter(k => stage === 'all' || stage === k), from = 15 * 60, H = [];
    for (let h = 15; h <= 24; h++) H.push(`<span style="--y:${h * 60 - from}">${clock(h * 60).replace(':00', '')}</span>`);
    return `<div class="tc" style="--n:${ks.length}"><div class="tc-h">${ks.map(k => `<h3 class="s-${k}">${DATA.stages[k]}</h3>`).join('')}</div><div class="tc-b"><div class="tc-t" aria-hidden="true">${H.join('')}</div>${ks.map(k => `<div class="tc-c s-${k}">${list.filter(a => a.stage === k).sort((a, b) => a.s - b.s).map(a => `<button type="button" class="blk" data-add="${a.id}" data-name="${a.name}" style="--y:${a.s - from};--d:${a.e - a.s}"><b>${a.name}</b><small>${clock(a.s)}</small><i>${icon.plus}${icon.check}</i></button>`).join('')}</div>`).join('')}</div></div>`;
  },
  // one list in time order, grouped by hour
  agenda(list) {
    const g = {}; [...list].sort((a, b) => a.s - b.s).forEach(a => (g[Math.floor(a.s / 60)] ||= []).push(a));
    return Object.entries(g).map(([h, l]) => `<div class="hour"><h3>${clock(h * 60).replace(':00', '')}</h3><div>${l.map(T.slot).join('')}</div></div>`).join('');
  },
  // one board per stage
  boards(list) {
    return Object.entries(DATA.stages).filter(([k]) => stage === 'all' || stage === k).map(([k, n]) => `<div class="board s-${k}"><h3>${n}</h3>${list.filter(a => a.stage === k).sort((a, b) => a.s - b.s).map(T.slot).join('')}</div>`).join('');
  }
};
let cfg;
function drawPlan() {
  drawFilters();
  const list = shown();
  $$('[data-lineup]').forEach(el => el.innerHTML = [...list].sort((a, b) => b.head - a.head || b.s - a.s).map(T.line).join(''));
  $$('[data-table]').forEach(el => el.innerHTML = tables[cfg.table](list));
  $$('[data-dayname]').forEach(el => el.textContent = dayOf(day)[2]);
  sync();
}

/* ---------- on now ---------- */
function festivalNow() {
  for (const [d, iso] of Object.entries(DATA.dayStart)) {
    const m = Math.floor((Date.now() - new Date(iso + 'T00:00:00-07:00')) / 6e4);
    if (m >= 14 * 60 && m < 24 * 60) return { day: d, m };
  }
}
let sim = { day: 'sat', m: 20 * 60 + 30 };
function drawNow() {
  const el = $('[data-now]'); if (!el) return;
  const live = festivalNow(), n = live || sim;
  $('[data-now-clock]').textContent = `${dayOf(n.day)[1]} ${clock(n.m)}`;
  el.innerHTML = Object.entries(DATA.stages).map(([k, name]) => {
    const l = A.filter(a => a.day === n.day && a.stage === k).sort((a, b) => a.s - b.s);
    const cur = l.find(a => a.s <= n.m && n.m < a.e), nx = l.find(a => a.s > n.m);
    const main = cur || nx;
    const wait = nx && nx.s - n.m, w = wait >= 60 ? `${Math.floor(wait / 60)} hr${wait % 60 ? ` ${wait % 60} min` : ''}` : `${wait} min`;
    return `<article class="nw s-${k}${cur ? ' on' : ''}" style="--p:${cur ? (n.m - cur.s) / (cur.e - cur.s) * 100 : 0}%"><p class="nw-s"><span class="tag">${name}</span><em>${cur ? 'On now' : nx ? `In ${w}` : 'Closed'}</em></p>
      <div class="nw-m"><div><h3>${main ? main.name : 'That’s all for tonight'}</h3><p>${cur ? `${cur.genre} · ${cur.e - n.m} min left` : nx ? `${nx.genre} · ${clock(nx.s)}` : 'See you tomorrow'}</p></div>${main ? addBtn(main) : ''}</div>
      <div class="nw-p"><i style="width:${cur ? (n.m - cur.s) / (cur.e - cur.s) * 100 : 0}%"></i></div>
      <p class="nw-n">${cur && nx ? `Next: <b>${nx.name}</b>, ${clock(nx.s)}` : cur ? 'Last act of the night here' : '&nbsp;'}</p></article>`;
  }).join('');
  dispatchEvent(new CustomEvent('lh:now', { detail: n.m }));
  sync();
}
function initNow() {
  const box = $('[data-now-ctrl]'); if (!box) return;
  // on festival days this section moves to the top of the page
  if (festivalNow()) { if ($('main > section') !== $('#now')) $('main > section').after($('#now')); box.hidden = true; setInterval(drawNow, 3e4); return drawNow(); }
  box.innerHTML = `<label for="now-r">Slide to preview any time on Saturday</label><input id="now-r" type="range" min="900" max="1435" step="5" value="${sim.m}"><p>During the festival this follows the real time by itself.</p>`;
  $('#now-r').addEventListener('input', e => { sim.m = +e.target.value; e.target.setAttribute('aria-valuetext', clock(sim.m)); drawNow(); });
  drawNow();
}

/* ---------- my night ---------- */
function drawNight() {
  const list = night.map(id => byId[id]).sort((a, b) => 'frisatsun'.indexOf(a.day) - 'frisatsun'.indexOf(b.day) || a.s - b.s);
  $$('[data-night-n]').forEach(el => { el.textContent = list.length; el.hidden = !list.length; });
  const el = $('[data-night]'); if (!el) return;
  if (!list.length) {
    const picks = ['nightferry', 'hexhouse', 'juniper'].map(i => byId[i]);
    el.innerHTML = `<div class="nt-e"><h3>Nothing saved yet</h3><p>Tap the plus next to any act. Or start with one of these:</p><div class="nt-q">${picks.map(a => `<button type="button" data-add="${a.id}" data-name="${a.name}" class="quick s-${a.stage}">${icon.plus}<span>${a.name}</span></button>`).join('')}</div></div>`;
    return sync();
  }
  const cl = clashes(list), bad = new Set(cl.flat().map(a => a.id));
  const days = [...new Set(list.map(a => a.day))];
  const rec = days.length > 1
    ? { id: 'pass', t: '3-Day Pass', p: 199, w: days.length === 3 ? 'Your picks play on all three days. The pass costs $68 less than three Day Tickets.' : `Your picks play on two days. For $21 more than two Day Tickets, you get all three.` }
    : { id: 'day-' + days[0], t: `${dayOf(days[0])[2]} Ticket`, p: 89, w: `All your picks play on ${dayOf(days[0])[2]}, so one Day Ticket covers them.` };
  el.innerHTML = `<div class="nt-l">${days.map(d => `<div class="nt-d"><h3>${dayOf(d)[2]}</h3>${list.filter(a => a.day === d).map(a => `<div class="nt s-${a.stage}${bad.has(a.id) ? ' bad' : ''}"><time>${clock(a.s)}</time><div><b>${a.name}</b><small>${a.stageName} · until ${clock(a.e)}</small></div><button type="button" class="rm" data-add="${a.id}" data-keep aria-label="Remove ${a.name}">${icon.x}</button></div>`).join('')}</div>`).join('')}
    ${cl.map(([a, b]) => `<p class="clash"><b>These two overlap.</b> ${b.name} starts ${a.e - b.s > 0 && b.s >= a.s ? `${a.e - b.s} min before ${a.name} ends` : `while ${a.name} is on`}.</p>`).join('')}
    <div class="nt-a"><button type="button" data-share>Share my night</button><button type="button" data-ics>Add to calendar</button><button type="button" data-clear>Clear</button></div></div>
    <aside class="nt-r"><p class="nt-k">The ticket you need</p><h3>${rec.t}</h3><p>${rec.w}</p><button type="button" class="btn" data-buy="${rec.id}">Add for ${money(rec.p)}</button></aside>`;
  sync();
}
function toggle(id) {
  const a = byId[id], had = night.includes(id);
  night = had ? night.filter(x => x !== id) : [...night, id];
  save('lh-night', night); drawNight();
  if (had) return toast(`${a.name} removed from My Night`);
  const c = clashes(night.map(i => byId[i])).find(p => p.includes(a));
  toast(c ? `Saved, but it overlaps with ${c.find(x => x !== a).name}` : `${a.name} saved to My Night`);
}
function sync() {
  $$('[data-add]:not([data-keep]):not(.quick)').forEach(b => {
    const on = night.includes(b.dataset.add);
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', on ? `Remove ${b.dataset.name} from My Night` : `Add ${b.dataset.name} to My Night`);
    const s = b.classList.contains('add-w') && $('span', b); if (s) s.textContent = on ? 'In My Night' : 'Add to My Night';
  });
}
function share() {
  const text = 'My Loud Hours plan:\n' + night.map(i => byId[i]).map(a => `${when(a)} ${a.name} (${a.stageName})`).join('\n');
  if (navigator.share) navigator.share({ text }).catch(() => {});
  else (navigator.clipboard?.writeText(text) ?? Promise.reject()).then(() => toast('Copied. Paste it to your friends'), () => toast('Your browser blocked copying'));
}
function ics() {
  const f = (a, m) => new Date(new Date(DATA.dayStart[a.day] + 'T00:00:00-07:00').getTime() + m * 6e4).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Loud Hours//EN', ...night.map(i => byId[i]).flatMap(a => ['BEGIN:VEVENT', `UID:${a.id}@loudhours`, `DTSTAMP:${f(a, a.s)}`, `DTSTART:${f(a, a.s)}`, `DTEND:${f(a, a.e)}`, `SUMMARY:${a.name.replace(/,/g, '\\,')}`, `LOCATION:${a.stageName}`, 'END:VEVENT']), 'END:VCALENDAR'].join('\r\n');
  const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); l.download = 'my-night.ics'; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 1000);
  toast('Calendar file downloaded');
}

/* ---------- tickets and cart ---------- */
const item = key => {
  const [id, d] = key.split('-');
  const t = DATA.tickets.find(x => x.id === id);
  if (t) return { ...t, key, ticket: true, name: d ? `${dayOf(d)[2]} Ticket` : t.name, line: d ? `${dayOf(d)[3]}, all four stages` : t.line };
  const x = DATA.extras.find(e => e.id === id); return x && { ...x, key };
};
function drawTickets() {
  const el = $('[data-tickets]');
  if (el) el.innerHTML = DATA.tickets.map(t => `<article class="tk tk-${t.id}">${t.tag ? `<p class="tk-tag">${t.tag}</p>` : ''}<h3>${t.name}</h3><p class="tk-l">${t.line}</p><p class="tk-p"><b>${money(t.price)}</b>${t.was ? `<s>${money(t.was)}</s>` : ''}</p>
    ${t.id === 'day' ? `<fieldset class="tk-d"><legend>Which day?</legend>${DATA.days.map((d, i) => `<label><input type="radio" name="tkday" value="${d[0]}"${i === 1 ? ' checked' : ''}><span>${d[1]}</span></label>`).join('')}</fieldset>` : ''}
    <ul>${t.perks.map(p => `<li>${icon.check}${p}</li>`).join('')}</ul><button type="button" class="btn" data-buy="${t.id}">Add ${t.name}</button></article>`).join('');
  const r = DATA.release, p = Math.round(r.sold / r.total * 100);
  $$('[data-release]').forEach(e => e.innerHTML = `<div class="rl-h"><b>${p}% of the first release is sold</b><span>${(r.total - r.sold).toLocaleString('en-US')} left at this price</span></div><div class="rl-b" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="First release sold"><i style="width:${p}%"></i></div><p>The 3-Day Pass goes from ${money(199)} to ${money(r.next)} in the second release.</p>`);
}
const cartDlg = document.createElement('dialog');
cartDlg.className = 'cart'; const cartIn = document.createElement('div'); cartIn.className = 'ct-in'; cartDlg.append(cartIn); cartDlg.setAttribute('aria-label', 'Your tickets');
function buy(key) {
  if (key === 'day') key = 'day-' + $('input[name=tkday]:checked').value;
  cart[key] = (cart[key] || 0) + 1; save('lh-cart', cart); drawCart();
  if (!cartDlg.open) openCart(); else toast(`${item(key).name} added`);
}
const openCart = () => { drawCart(); cartDlg.showModal(); cartDlg.append(toastEl); document.documentElement.classList.add('lock'); };
function drawCart() {
  const L = Object.entries(cart).map(([k, q]) => ({ ...item(k), q })).filter(x => x.key);
  const n = L.reduce((s, x) => s + x.q, 0), tq = L.filter(x => x.ticket).reduce((s, x) => s + x.q, 0);
  const sub = L.reduce((s, x) => s + x.q * x.price, 0), off = tq >= 4 ? Math.round(L.filter(x => x.ticket).reduce((s, x) => s + x.q * x.price, 0) * 10) / 100 : 0;
  $$('[data-cart-n]').forEach(e => { e.textContent = n; e.hidden = !n; });
  const ups = DATA.extras.filter(e => !cart[e.id]);
  const up = L.some(x => x.id === 'day') && !cart.pass && !cart.vip;
  const top = $('.ct-b', cartDlg)?.scrollTop || 0, foc = document.activeElement?.dataset?.f;
  cartIn.innerHTML = `<header><h2>Your tickets</h2><button type="button" class="ct-x" data-close aria-label="Close cart">${icon.x}</button></header>
  <div class="ct-b">${!L.length ? `<div class="ct-e"><h3>Your cart is empty</h3><p>The 3-Day Pass covers every act on every stage.</p><button type="button" class="btn" data-buy="pass">Add 3-Day Pass, $199</button></div>` : `
    <div class="ct-g"><p>${tq >= 4 ? '<b>Group saving on.</b> 10% off your tickets.' : `Add <b>${4 - tq} more ticket${4 - tq > 1 ? 's' : ''}</b> and save 10% as a group`}</p><div class="ct-s">${[0, 1, 2, 3].map(i => `<i class="${i < tq ? 'f' : ''}"></i>`).join('')}</div></div>
    <ul class="ct-l">${L.map(x => `<li class="${x.ticket ? 'stub' : ''}"><div><b>${x.name}</b><small>${x.line}</small></div><div class="qty"><button type="button" data-q="${x.key}" data-d="-1" data-f="${x.key}-" aria-label="One less ${x.name}">−</button><span>${x.q}</span><button type="button" data-q="${x.key}" data-d="1" data-f="${x.key}+" aria-label="One more ${x.name}">+</button></div><b class="ct-p">${money(x.q * x.price)}</b></li>`).join('')}</ul>
    ${up ? `<div class="ct-u"><div><b>See all three days</b><small>Swap one Day Ticket for the 3-Day Pass, $110 more</small></div><button type="button" data-swap>Swap</button></div>` : ''}
    ${ups.length ? `<h3 class="ct-h">Make the weekend easier</h3><div class="ct-r">${ups.map(e => `<div class="ex ex-${e.id}"><svg viewBox="0 0 48 48" aria-hidden="true">${art[e.id]}</svg><b>${e.name}</b><small>${e.line}</small><button type="button" data-buy="${e.id}" aria-label="Add ${e.name} for ${money(e.price)}">Add ${money(e.price)}</button></div>`).join('')}</div>` : ''}`}</div>
  ${L.length ? `<footer>${off ? `<p class="ct-o"><span>Group saving</span><span>−${money(off)}</span></p>` : ''}<p class="ct-t"><span>Total, fees included</span><b>${money(sub - off)}</b></p><button type="button" class="btn" data-checkout>Checkout</button><p class="ct-n">Tickets arrive by email right after you pay. Free name change until June 1.</p></footer>` : ''}`;
  const b = $('.ct-b', cartDlg); if (b) b.scrollTop = top;
  if (foc && cartDlg.open) ($(`[data-f="${foc}"]`, cartDlg) || $('.ct-x', cartDlg)).focus();
}
const art = {
  locker: '<rect x="12" y="6" width="24" height="36" rx="3"/><path d="M25 14l-6 10h9l-5 10"/>',
  parking: '<rect x="8" y="8" width="32" height="32" rx="4"/><path d="M19 34V15h7a6 6 0 0 1 0 12h-7"/>',
  tee: '<path d="M17 8 6 15l4 8 5-2v20h18V21l5 2 4-8L31 8c-2 5-12 5-14 0z"/>',
  camp: '<path d="M24 8 5 40h38zM24 22l-9 18M24 22l9 18"/>'
};

/* ---------- carousel: swipe on touch, drag with a mouse ---------- */
function carousel(box) {
  const tr = $('[data-track]', box);
  tr.innerHTML = A.filter(a => a.head).map(T.head).join('');
  const cards = [...tr.children];
  let down = null, moved = false;
  const at = () => { const c = tr.scrollLeft + tr.clientWidth / 2; return cards.reduce((b, k, i) => Math.abs(k.offsetLeft + k.offsetWidth / 2 - c) < Math.abs(cards[b].offsetLeft + cards[b].offsetWidth / 2 - c) ? i : b, 0); };
  const go = i => { const k = cards[Math.max(0, Math.min(cards.length - 1, i))]; tr.scrollTo({ left: k.offsetLeft + k.offsetWidth / 2 - tr.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' }); };
  tr.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; down = { x: e.clientX, l: tr.scrollLeft, i: at() }; moved = false; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 5) { moved = true; tr.classList.add('drag'); } if (moved) tr.scrollLeft = down.l - dx; });
  addEventListener('pointerup', e => { if (!down) return; const dx = e.clientX - down.x; if (moved) { let i = at(); if (i === down.i && Math.abs(dx) > 60) i += dx < 0 ? 1 : -1; tr.classList.remove('drag'); go(i); } down = null; });
  tr.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  const step = d => { const max = tr.scrollWidth - tr.clientWidth, w = cards[1].offsetLeft - cards[0].offsetLeft; tr.scrollTo({ left: Math.max(0, Math.min(max, tr.scrollLeft + d * w)), behavior: calm ? 'auto' : 'smooth' }); };
  $('[data-prev]', box)?.addEventListener('click', () => step(-1));
  $('[data-next]', box)?.addEventListener('click', () => step(1));
  const paint = () => { const m = at(); cards.forEach((c, i) => c.classList.toggle('mid', i === m)); const p = $('[data-prog]', box); if (p) p.style.transform = `translateX(${tr.scrollLeft / Math.max(1, tr.scrollWidth - tr.clientWidth) * 300}%)`; idx.forEach((b, i) => b.setAttribute('aria-pressed', i === m)); };
  // optional list of names that jumps to a card
  const ix = $('[data-index]', box); if (ix) ix.innerHTML = A.filter(a => a.head).map(a => `<button type="button" class="s-${a.stage}"><b>${a.name}</b><small>${when(a)}</small></button>`).join('');
  const idx = ix ? [...ix.children] : []; idx.forEach((b, i) => b.addEventListener('click', () => go(i)));
  tr.addEventListener('scroll', () => requestAnimationFrame(paint), { passive: true });
  if (cfg.centre) tr.scrollLeft = cards[2].offsetLeft + cards[2].offsetWidth / 2 - tr.clientWidth / 2;
  paint();
}

/* ---------- countdown ---------- */
function count() {
  const s = Math.max(0, Math.floor((new Date(DATA.open) - Date.now()) / 1000));
  const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  $$('[data-c]').forEach(e => { const x = String(v[e.dataset.c]).padStart(2, '0'); if (e.textContent !== x) e.textContent = x; });
}

/* ---------- preview bar and design notes ---------- */
function preview() {
  const bar = $('.pv');
  const v = cfg.v || 1, to = (u, n) => `${ROOT}${u}/${n === 2 ? 'v2/' : ''}`;
  bar.innerHTML = `<nav aria-label="Design options"><a href="${ROOT}">All</a>${[['night-poster', 'A'], ['sunset-heat', 'B'], ['bold-print', 'C']].map(([u, n]) => `<a href="${to(u, v)}"${cfg.id === u ? ' aria-current="page"' : ''} aria-label="Design ${n}">${n}</a>`).join('')}<i></i>${[1, 2].map(n => `<a href="${to(cfg.id, n)}"${v === n ? ' aria-current="page"' : ''} aria-label="Version ${n}">V${n}</a>`).join('')}</nav><span>Homepage concept, sample content</span><button type="button" data-notes aria-pressed="false">Why this layout?</button>`;
  $$('[data-why]').forEach(s => { const [t, ...p] = s.dataset.why.split('|'); const n = document.createElement('aside'); n.className = 'why'; n.innerHTML = `<b>${t}</b><p>${p.join('|')}</p>`; s.append(n); });
  const set = on => { document.body.classList.toggle('notes', on); $('[data-notes]').setAttribute('aria-pressed', on); $('[data-notes]').textContent = on ? 'Hide notes' : 'Why this layout?'; dispatchEvent(new Event('lh:layout')); };
  $('[data-notes]').onclick = () => { const on = !document.body.classList.contains('notes'); set(on); if (on) toast('Notes are on. Scroll to read why each section is there'); };
  if (new URLSearchParams(location.search).has('notes')) set(true);
}

/* ---------- start ---------- */
function init(c) {
  cfg = c; T = { ...base, ...c.t };
  document.body.append(toastEl, cartDlg);
  preview(); drawPlan(); initNow(); drawNight(); drawTickets(); drawCart(); count(); setInterval(count, 1000);
  $$('[data-carousel]').forEach(carousel); sync();
  $$('[data-faq]').forEach(e => e.innerHTML = DATA.faq.map(([q, a]) => `<details><summary>${q}<i>${icon.plus}</i></summary><p>${a}</p></details>`).join(''));
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
    if (d.add) toggle(d.add);
    else if (d.day) { day = d.day; drawPlan(); $(`${b.closest('[data-days]') ? '[data-days] ' : ''}[data-day=${day}]`)?.focus({ preventScroll: true }); if (d.go) $('#lineup').scrollIntoView(); }
    else if (d.stage) { stage = d.stage; drawPlan(); $(`[data-stage=${stage}]`).focus({ preventScroll: true }); }
    else if (d.view) { $$('[data-view]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== d.view); }
    else if (d.buy) buy(d.buy);
    else if (d.q) { cart[d.q] += +d.d; if (cart[d.q] < 1) delete cart[d.q]; save('lh-cart', cart); drawCart(); }
    else if ('swap' in d) { const k = Object.keys(cart).find(x => x.startsWith('day-')); if (--cart[k] < 1) delete cart[k]; cart.pass = 1; save('lh-cart', cart); drawCart(); toast('Swapped for the 3-Day Pass'); }
    else if ('cart' in d) openCart();
    else if ('close' in d) cartDlg.close();
    else if ('checkout' in d) toast('Design preview. WooCommerce checkout opens here');
    else if ('share' in d) share();
    else if ('ics' in d) ics();
    else if ('clear' in d) { night = []; save('lh-night', night); drawNight(); toast('My Night is empty again'); }
  });
  cartDlg.addEventListener('click', e => { if (e.target === cartDlg) cartDlg.close(); });
  cartDlg.addEventListener('close', () => { document.documentElement.classList.remove('lock'); document.body.append(toastEl); });
  const f = $('[data-notify]');
  f?.addEventListener('submit', e => {
    e.preventDefault(); const i = $('input', f), m = $('.msg', f);
    if (!/^\S+@\S+\.\S+$/.test(i.value.trim())) { m.textContent = 'Please check your email address, for example name@email.com'; i.setAttribute('aria-invalid', 'true'); return i.focus(); }
    i.removeAttribute('aria-invalid'); f.classList.add('ok'); m.textContent = 'You’re on the list. We’ll email you the moment the second release opens.'; i.value = '';
  });
  // highlight the current section in the phone bar
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) $$('.dock a').forEach(l => l.toggleAttribute('data-on', l.hash === '#' + x.target.id)); }), { rootMargin: '-45% 0px -50%' });
  $$('main section[id]').forEach(s => io.observe(s));
}
window.LH = { init, DATA, A, clock, when, addBtn, icon, calm, $, $$ };
})();
