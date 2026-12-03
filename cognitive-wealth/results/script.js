(() => {
  'use strict';
  const E = window.CWEngine;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = E.fmt;
  const money = n => '$' + n.toFixed(2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 3200); };
  $$('[data-toast]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); toast(el.dataset.toast); }));

  /* ---------- get the attempt (URL → session → handbook sample) ---------- */
  const qs = new URLSearchParams(location.search);
  const M = { c: 'correct', w: 'wrong', b: 'blank' };
  const dec = s => { const o = {}; E.ITEMS.forEach((it, i) => { o[it.id] = M[s[i]] || 'correct'; }); return o; };
  let a = qs.get('a'), name = qs.get('n');
  if (!a) { try { const s = JSON.parse(sessionStorage.getItem('cw_demo') || 'null'); if (s) { a = s.a; name = name || s.n; } } catch (e) {} }
  const statuses = a && a.length === E.ITEMS.length ? dec(a) : E.SAMPLE;
  name = (name || 'Maya').replace(/[^\p{L}\p{M}' -]/gu, '').trim().slice(0, 20) || 'Your child';
  const R = E.score(E.fromStatuses(statuses), { name, date: new Date().toISOString().slice(0, 10) });
  const W = E.WORKBOOKS;
  const pos = name + (/s$/i.test(name) ? "'" : "'s");
  if (a) $('#toDemo').href = `../demo/index.html?a=${a}&n=${encodeURIComponent(name)}`;

  /* ---------- names, header ---------- */
  $$('[data-name]').forEach(el => { el.textContent = name; });
  $('#kidAv').textContent = name[0].toUpperCase();
  $('#kidName').textContent = `${name} · Grade 4`;
  $('#crName').textContent = name;
  $('#hName').textContent = `${pos} results`;
  const dateTxt = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  $('#kick').textContent = `Free results · Grade 4 · ${dateTxt}`;
  $('#scDate').textContent = `Grade 4 · ${dateTxt}`;
  $('#ver').textContent = `key ${R.versions.key} · rules ${R.versions.rules}`;

  /* ---------- hero summary (deterministic, encouraging) ---------- */
  const strengths = R.domains.filter(d => d.band === 'strength');
  const first = R.workbooks[0];
  let lead;
  if (R.overall.correct === R.overall.total) lead = `<strong>${esc(name)} answered all 40 questions correctly.</strong> There are no gaps to fix. The workbooks below are optional enrichment to keep these skills sharp.`;
  else lead = `<strong>${esc(name)} answered ${R.overall.correct} of 40 questions correctly.</strong> ${strengths.length ? `${esc(strengths.sort((x, y) => y.pct - x.pct)[0].long)} is a real strength. ` : ''}The best place to start practicing is <strong>${esc(first.name)}</strong>, and the plan below shows why.`;
  $('#lead').innerHTML = lead;

  /* ---------- score card ---------- */
  $('#cnt').textContent = `${R.overall.correct} of ${R.overall.total} correct`;
  $('#sbars').innerHTML = R.domains.map(d => `<li class="b-${d.band}"><span>${esc(d.long)}</span><em><i style="--w:${d.correct / d.total * 100}%"></i></em><b>${fmt(d.pct)}%</b></li>`).join('');

  /* ---------- skill-area cards ---------- */
  const SYM = { N: '½', O: '×', G: '△', D: '$' };
  const TXT = {
    strength: n => `A relative strength. ${n} handled most of these questions well.`,
    practice: () => 'Practice suggested. A few skills here need firming up.',
    priority: () => 'Priority review. This is the most helpful place to practice.'
  };
  $('#acards').innerHTML = R.domains.map(d => `<article class="ac b-${d.band}">
      <span class="ac__sym" aria-hidden="true">${SYM[d.id]}</span>
      <h3>${esc(d.long)}</h3>
      <div class="ac__p"><span class="cu" data-to="${d.pct}">${fmt(d.pct)}</span><small>%</small></div>
      <p class="ac__f">${d.correct} of ${d.total} correct</p>
      <div class="ac__bar" aria-hidden="true"><i style="--w:${d.correct / d.total * 100}%"></i><u></u><u></u></div>
      <span class="chipb b-${d.band}">${d.bandLabel}</span>
      <p>${TXT[d.band](esc(name))}</p></article>`).join('');

  /* strengths / next */
  const good = R.domains.filter(d => d.band === 'strength').sort((x, y) => y.pct - x.pct);
  const next = R.domains.filter(d => d.band !== 'strength').sort((x, y) => x.pct - y.pct);
  $('#good').innerHTML = good.length ? good.map(d => `<li><b>${esc(d.long)}</b><span>${d.correct} of ${d.total} correct (${fmt(d.pct)}%)</span></li>`).join('')
    : `<li><b>Finishing all 40 questions</b><span>That takes focus. Every answer helps show where to begin.</span></li>`;
  const nx = R.workbooks.filter(w => w.routed).slice(0, 3).map(w => `<li><b>${esc(w.name)}</b><span>${w.missedCount} question${w.missedCount > 1 ? 's' : ''} to revisit${w.override !== 'none' ? ' · includes a key Data &amp; Money skill' : ''}</span></li>`);
  $('#next').innerHTML = nx.length ? nx.join('') : `<li><b>Nothing to fix</b><span>Try the next grade's assessment, or use the workbooks for enrichment.</span></li>`;
  if (!next.length && nx.length) { /* all strengths but some misses: fine, list stays */ }

  /* ---------- ranked plan ---------- */
  const tagFor = (w, i) => {
    if (!w.routed) return '<span class="tg tg--opt">Optional enrichment</span>';
    let t = i === 0 ? (w.override === 'high' ? '<span class="tg tg--hi">Start here · high priority</span>' : '<span class="tg tg--start">Start here</span>') : `<span class="tg tg--next">${['', 'Next', 'Then', 'After that'][i] || 'Then'}</span>`;
    if (w.override === 'recommended') t += '<span class="tg tg--w04">Key Data &amp; Money skill</span>';
    if (w.override === 'high' && i !== 0) t += '<span class="tg tg--hi">High priority</span>';
    return t;
  };
  const cov = (w, sm, g) => { const b = W[w.id]; return sm ? `<span class="cov cov--sm" style="--c1:${b.c1};--c2:${b.c2}" aria-hidden="true"><small>G${g || 4}</small><i>${b.sym}</i></span>` : `<span class="cov" style="--c1:${b.c1};--c2:${b.c2}" aria-hidden="true"><small>${w.id} · G${g || 4}</small><b>${esc(b.name)}</b><i>${b.sym}</i></span>`; };
  $('#rk').innerHTML = R.workbooks.map((w, i) => {
    const nL = w.lessons.length;
    const right = !w.routed
      ? `<div class="opt">No missed questions map here. Included in the package for extra practice.</div>`
      : `<div class="lock free-only"><div class="lock__lines"><i></i><i></i><i></i><i></i></div><div class="lock__ov"><span class="lock__ic">🔒</span><b>${nL} lesson${nL > 1 ? 's' : ''} matched to ${esc(pos)} answers</b><span>See exactly which lessons, in the learning package</span><button type="button" data-open-cart>Unlock lessons</button></div></div>
         <ul class="les pro-only">${w.lessons.map(l => `<li><b>Lesson ${+l.id.slice(1)} · ${esc(l.title)}</b><span>${l.evidence.map(e => `${e.id} (${e.status}) · TEKS ${e.teks}`).join(' · ')}</span></li>`).join('')}</ul>`;
    return `<li class="rki${i === 0 && w.routed ? ' rki--first' : ''}${w.routed ? '' : ' rki--off'}">
      <div class="rki__hd"><span class="rki__n">${w.rank}</span>${cov(w)}</div>
      <div><div class="rki__top">${tagFor(w, i)}</div><h3>${esc(w.name)}</h3><p class="rki__why">${esc(w.reason)}</p></div>
      <div class="rki__lk">${right}</div></li>`;
  }).join('');

  /* ---------- premium: missed skills table ---------- */
  const missed = R.responses.filter(r => r.status !== 'correct').map(r => E.ITEMS.find(it => it.id === r.id)).map(it => ({ it, st: R.responses.find(r => r.id === it.id).status }));
  $('#missLead').textContent = missed.length ? `${R.counts.wrong} answered incorrectly and ${R.counts.blank} left blank. Blanks often mean "not sure yet", which is useful to know.` : 'No missed questions on this attempt.';
  $('#mrows').innerHTML = missed.map(({ it, st }) => `<div class="mt__r" role="row"><code role="cell">${it.id}</code><span role="cell">${esc(it.skill)}</span><span role="cell">${it.teks}</span><span role="cell" class="st st--${st}">${st === 'wrong' ? 'Wrong' : 'Blank'}</span><span role="cell">${it.workbook} · Lesson ${+it.lesson.slice(1)} ${esc(W[it.workbook].lessons[it.lesson])}</span></div>`).join('');

  /* ---------- 4-week roadmap ---------- */
  const routed = R.workbooks.filter(w => w.routed);
  const lessonsOf = w => (w ? w.lessons.map(l => `${esc(W[w.id].name)}: ${esc(l.title)}`) : []);
  const hard = routed.flatMap(w => w.lessons.filter(l => l.evidence.length > 1).map(l => esc(l.title)));
  const weeks = routed.length ? [
    { t: 'Highest-priority lessons', c: W[routed[0].id].c1, items: lessonsOf(routed[0]) },
    { t: 'Next ranked lessons', c: routed[1] ? W[routed[1].id].c1 : '', items: routed.slice(1).flatMap(lessonsOf).slice(0, 4) },
    { t: 'Revisit tricky skills', c: '', items: (hard.length ? hard : ['Redo the questions that felt hardest']).slice(0, 3).concat(['Practice with a new example']) },
    { t: 'Review & optional retake', c: '', items: ['Quick review of all four weeks', 'Parent check on each skill', 'Retake when ready (saved as a new attempt)'] }
  ] : [
    { t: 'Enrichment: Number', items: ['Challenge problems from Number Confidence'] }, { t: 'Enrichment: Operations', items: ['Multi-step challenges'] },
    { t: 'Enrichment: Geometry', items: ['Measurement projects'] }, { t: 'Try the next grade', items: ['Take the Grade 5 assessment when ready'] }
  ];
  const renderRoad = premium => {
    $('#road').innerHTML = weeks.map((w, i) => `<article class="wk${!premium && i > 0 ? ' wk--lk' : ''}" style="${w.c ? `--c:${w.c}` : ''}">
      <p class="wk__n">Week ${i + 1}</p>
      <div class="wk__body"><h3>${w.t}</h3><ul>${(w.items.length ? w.items : ['Practice and review']).slice(0, 4).map(x => `<li>${x}</li>`).join('')}</ul></div></article>`).join('');
  };

  /* ---------- free / premium preview ---------- */
  const setView = v => {
    document.body.classList.toggle('premium', v === 'premium');
    $$('.cbar__sw button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
    renderRoad(v === 'premium');
    $('#kick').textContent = `${v === 'premium' ? 'Learning package' : 'Free results'} · Grade 4 · ${dateTxt}`;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  $$('.cbar__sw button').forEach(b => b.addEventListener('click', () => { setView(b.dataset.view); toast(b.dataset.view === 'premium' ? 'Preview: what parents see after buying the package' : 'Preview: free results'); }));
  setView(qs.get('view') === 'premium' ? 'premium' : 'free');

  /* ---------- checkout drawer (premium side cart with upsells) ---------- */
  const PKG = { id: 'pkg', t: `Learning package · ${name}`, sub: 'Grade 4 · this attempt', p: 49.99, g: 4, wb: { id: 'W02' } };
  const UPS = [
    { id: 'pkg5', t: 'Grade 5 package', sub: 'For a sibling or next year · new free assessment first', p: 49.99, why: 'Another child?', g: 5, wb: { id: 'W03' } },
    { id: 'g5w1', t: 'Grade 5 · Number Confidence', sub: 'Preview the next grade', p: 14.99, why: 'Price TBC', g: 5, wb: { id: 'W01' } }
  ];
  let cart = [], promo = 0;
  const cartEl = $('#cart'), scrim = $('#scrim');
  let lastFocus;
  const openCart = () => {
    if (!cart.find(c => c.id === 'pkg')) cart.unshift(PKG);
    renderCart(); lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('on'));
    cartEl.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    setTimeout(() => $('#cartClose').focus(), 60);
  };
  const closeCart = () => {
    scrim.classList.remove('on'); cartEl.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock');
    setTimeout(() => { scrim.hidden = true; }, 450); if (lastFocus) lastFocus.focus();
  };
  function renderCart() {
    const n = cart.length;
    $('#cartSub').textContent = `${n} item${n === 1 ? '' : 's'}`;
    $('#cartCount').textContent = n; $('#cartCount').classList.toggle('on', n > 0);
    $('#items').innerHTML = cart.map(c => `<li class="ci">${cov({ id: c.wb.id }, true, c.g)}<div><h4>${esc(c.t)}</h4><p>${esc(c.sub)}</p>${c.id !== 'pkg' ? `<button class="ci__rm" data-rm="${c.id}" type="button">Remove</button>` : ''}</div><span class="ci__pr">${money(c.p)}</span>
      ${c.id === 'pkg' ? `<ul class="ci__inc"><li>Detailed report for ${esc(name)}'s attempt</li><li>Ranked lessons with reasons</li><li>All four Grade 4 workbooks (PDF)</li><li>4-week roadmap + parent checklist</li></ul>` : ''}</li>`).join('');
    $('#upsList').innerHTML = UPS.filter(u => !cart.find(c => c.id === u.id)).map(u => `<div class="up">${cov({ id: u.wb.id }, true, u.g)}<div><b>${esc(u.t)}</b><span>${esc(u.why)} · ${money(u.p)}</span></div><button type="button" data-add="${u.id}">+ Add</button></div>`).join('') || '<p class="tax">You have everything for now.</p>';
    const sub = cart.reduce((s, c) => s + c.p, 0), disc = Math.round(sub * promo * 100) / 100;
    $('#subtotal').textContent = money(sub - disc);
    $('#discRow').hidden = !disc; $('#disc').textContent = '−' + money(disc);
    $$('[data-rm]', cartEl).forEach(b => b.addEventListener('click', () => { cart = cart.filter(c => c.id !== b.dataset.rm); renderCart(); }));
    $$('[data-add]', cartEl).forEach(b => b.addEventListener('click', () => { cart.push(UPS.find(u => u.id === b.dataset.add)); renderCart(); toast('Added to your order'); }));
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-open-cart]')) openCart(); });
  $('#unlockBtn').addEventListener('click', openCart);
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => {
    if (!cartEl.classList.contains('on')) return;
    if (e.key === 'Escape') closeCart();
    if (e.key === 'Tab') {
      const f = $$('button,input,summary,a[href]', cartEl).filter(x => x.offsetParent);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $('#promoBtn').addEventListener('click', () => {
    const ok = $('#promo').value.trim().toUpperCase() === 'WELCOME10';
    promo = ok ? .1 : 0; $('#promoMsg').textContent = ok ? '✓ WELCOME10 applied: 10% off' : 'That code isn\'t valid. Try WELCOME10 (demo).';
    $('#promoMsg').style.color = ok ? 'var(--green)' : 'var(--amber)'; renderCart();
  });
  $('#checkout').addEventListener('click', () => {
    closeCart(); setView('premium');
    setTimeout(() => { toast('Demo: payment verified → package unlocked'); $('#plan').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 350);
  });
  $('#pdfBtn').addEventListener('click', () => toast('Downloads the free results as an accessible PDF.'));

  /* mobile sticky bar: show after hero, hide in unlock section */
  const mbar = $('#mbar');
  const vis = {};
  const io = new IntersectionObserver(es => { es.forEach(e => { vis[e.target.dataset.k] = e.isIntersecting; }); mbar.classList.toggle('on', !vis.hero && !vis.unlock); }, { threshold: .05 });
  $('.rhero').dataset.k = 'hero'; $('#unlock').dataset.k = 'unlock';
  io.observe($('.rhero')); io.observe($('#unlock'));

  /* ---------- CRO notes ---------- */
  const NOTES = {
    hero: ['Results hero: celebrate first', 'The page opens with the child’s name and an encouraging, specific sentence before any numbers, following the “encouragement, never shame” principle. The score card shows the overall % and all four areas at a glance. The main button scrolls to the plan (the next step), not to a sales pitch.'],
    areas: ['Four skill areas', 'Each area has its own score, a bar with the 60% and 80% marks, a band label and one plain sentence. The legend explains the bands are descriptive, not official levels, as the handbook requires. Strengths are listed first so parents and children feel good before reading the “practice next” list.'],
    miss: ['Premium only: missed-skill breakdown', 'After purchase, parents see every missed question with its skill, TEKS, wrong vs. blank and the exact lesson. This is the detail the free view deliberately leaves out.'],
    plan: ['The ranked plan: the free value AND the upgrade hook', 'Free users already get the workbook order and the reason for each, so the free results are genuinely useful. The exact lessons are blurred with an honest count (“3 lessons matched to Maya’s answers”). That curiosity is the most natural reason to upgrade, with no fake urgency.'],
    unlock: ['Upgrade section', 'One clear offer, one price, one-time, with exactly what is included. A preview of the 4-week roadmap shows week 1 and blurs the rest. The reassurance line (“your free results stay in your dashboard either way”) removes the fear of losing anything. The checkout drawer suggests a second-child package, the most relevant add-on.'],
    know: ['Good to know', 'Sets honest expectations (a snapshot, not a diagnosis), invites a retake (repeat use) and offers another child or grade (more free sign-ups, more packages).']
  };
  $$('[data-note]').forEach(sec => { const n = NOTES[sec.dataset.note]; if (!n) return; const d = document.createElement('div'); d.className = 'cro'; d.innerHTML = `<b>Why this section · ${n[0]}</b>${n[1]}`; sec.prepend(d); });
  const tg = $('#notesTg');
  const setNotes = on => { document.body.classList.toggle('notes', on); tg.setAttribute('aria-pressed', on); };
  tg.addEventListener('click', () => setNotes(!document.body.classList.contains('notes')));
  if (qs.get('notes') === '1') setNotes(true);

  /* ---------- motion ---------- */
  const ring = $('#ring'), C = 540.4, target = C * (1 - R.overall.correct / R.overall.total);
  const pctEl = $('#pct');
  if (!window.gsap || reduce) { ring.style.strokeDashoffset = target; pctEl.textContent = fmt(R.overall.pct); return; }
  gsap.registerPlugin(ScrollTrigger);
  const o = { v: 0 };
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.rhero__h .ln>span', { yPercent: 110, duration: 1.1, stagger: .1 })
    .from('.crumbs, .rhero .kicker, .rhero__lead, .rhero__cta, .rhero .ticks', { y: 20, opacity: 0, duration: .8, stagger: .07 }, .2)
    .from('.scard', { y: 60, opacity: 0, rotate: 2, duration: 1.1 }, .15)
    .fromTo(ring, { strokeDashoffset: C }, { strokeDashoffset: target, duration: 1.8 }, .5)
    .to(o, { v: R.overall.pct, duration: 1.8, onUpdate: () => { pctEl.textContent = R.overall.pct % 1 ? o.v.toFixed(1) : Math.round(o.v); }, onComplete: () => { pctEl.textContent = fmt(R.overall.pct); } }, .5)
    .from('.sbars i', { scaleX: 0, duration: 1.1, stagger: .1 }, .8);
  gsap.from('.ac', { y: 40, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.acards', start: 'top 82%' } });
  gsap.from('.ac__bar i', { scaleX: 0, transformOrigin: 'left', duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.acards', start: 'top 82%' } });
  gsap.from('.rki', { y: 40, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.rk', start: 'top 82%' } });
  gsap.from('.sw__c', { y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.sw', start: 'top 88%' } });
  gsap.from('.kn__c', { y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.kn', start: 'top 88%' } });
})();
