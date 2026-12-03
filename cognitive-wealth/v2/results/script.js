/* Free results — Design V2 (uses the shared ../../engine.js) */
(() => {
  'use strict';
  const E = window.CWEngine;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = E.fmt;
  const money = n => '$' + n.toFixed(2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COL = { W01: '#244E76', W02: '#2C6A73', W03: '#39785D', W04: '#121416' };
  const DCOL = { N: 'var(--blue)', O: 'var(--amber)', G: 'var(--green)', D: 'var(--ink)' };
  const KEY = { N: 'n', O: 'o', G: 'g', D: 'd' };
  const SYM = { N: '½', O: '×', G: '△', D: '$' };
  const BD = { strength: 'bd--ok', practice: 'bd--pr', priority: 'bd--hi' };

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 3200); };
  document.addEventListener('click', e => { const t = e.target.closest('[data-toast]'); if (t) { e.preventDefault(); toast(t.dataset.toast); } });

  /* ---------- the attempt (URL → session → handbook sample) ---------- */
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

  $$('[data-name]').forEach(el => { el.textContent = name; });
  $('#kidAv').textContent = name[0].toUpperCase();
  $('#kidName').textContent = `${name} · Grade 4`;
  $('#crName').textContent = name;
  $('#hName').textContent = `${pos} results`;
  const dateTxt = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  $('#scDate').textContent = `Grade 4 · ${dateTxt}`;
  $('#ver').textContent = `key ${R.versions.key} · rules ${R.versions.rules}`;

  /* ---------- hero ---------- */
  const strengths = R.domains.filter(d => d.band === 'strength').sort((x, y) => y.pct - x.pct);
  const first = R.workbooks[0];
  $('#lead').innerHTML = R.overall.correct === R.overall.total
    ? `<strong>${esc(name)} answered all 40 questions correctly.</strong> There are no gaps to fix. The workbooks below are optional enrichment to keep these skills sharp.`
    : `<strong>${esc(name)} answered ${R.overall.correct} of 40 questions correctly.</strong> ${strengths.length ? `${esc(strengths[0].long)} is a real strength. ` : ''}The best place to start practicing is <strong>${esc(first.name)}</strong>, and the plan below shows why.`;
  $('#cnt').textContent = `${R.overall.correct} of ${R.overall.total} correct`;
  $('#startName').textContent = first.routed ? first.name : 'Enrichment — all areas';
  const wh = $('#wheel');
  R.domains.forEach(d => wh.style.setProperty('--' + KEY[d.id], (d.correct / d.total * 100).toFixed(1)));
  $('#legend').innerHTML = R.domains.map(d => `<li><i class="k k--${KEY[d.id]}"></i>${esc(d.name)}<b>${fmt(d.pct)}%</b></li>`).join('');

  /* ---------- skill areas ---------- */
  const TXT = {
    strength: n => `A relative strength. ${n} handled most of these questions well.`,
    practice: () => 'Practice suggested. A few skills here need firming up.',
    priority: () => 'Priority review. This is the most helpful place to practice.'
  };
  $('#acards').innerHTML = R.domains.map(d => `<article class="rsa" style="--c:${DCOL[d.id]}">
      <span class="rsa__sh" aria-hidden="true"></span><span class="rsa__sym" aria-hidden="true">${SYM[d.id]}</span>
      <h3>${esc(d.long)}</h3>
      <div class="rsa__p">${fmt(d.pct)}<small>%</small></div>
      <p class="rsa__f">${d.correct} of ${d.total} correct</p>
      <div class="rsa__bar" aria-hidden="true"><i style="--w:${d.correct / d.total * 100}%"></i><u></u><u></u></div>
      <span class="bd ${BD[d.band]}">${d.bandLabel}</span>
      <p>${TXT[d.band](esc(name))}</p></article>`).join('');

  $('#good').innerHTML = strengths.length ? strengths.map(d => `<li><b>${esc(d.long)}</b><span>${d.correct} of ${d.total} correct (${fmt(d.pct)}%)</span></li>`).join('')
    : `<li><b>Finishing all 40 questions</b><span>That takes focus. Every answer helps show where to begin.</span></li>`;
  const nx = R.workbooks.filter(w => w.routed).slice(0, 3).map(w => `<li><b>${esc(w.name)}</b><span>${w.missedCount} question${w.missedCount > 1 ? 's' : ''} to revisit${w.override !== 'none' ? ' · includes a key Data &amp; Money skill' : ''}</span></li>`);
  $('#next').innerHTML = nx.length ? nx.join('') : `<li><b>Nothing to fix</b><span>Try the next grade's assessment, or use the workbooks for enrichment.</span></li>`;

  /* ---------- ranked plan ---------- */
  const tagFor = (w, i) => {
    if (!w.routed) return '<span class="tg tg--opt">Optional enrichment</span>';
    let t = i === 0 ? (w.override === 'high' ? '<span class="tg tg--hi">Start here · high priority</span>' : '<span class="tg tg--start">Start here</span>') : `<span class="tg tg--next">${['', 'Next', 'Then', 'After that'][i] || 'Then'}</span>`;
    if (w.override === 'recommended') t += '<span class="tg tg--w04">Key Data &amp; Money skill</span>';
    if (w.override === 'high' && i !== 0) t += '<span class="tg tg--hi">High priority</span>';
    return t;
  };
  $('#rk').innerHTML = R.workbooks.map((w, i) => {
    const nL = w.lessons.length;
    const right = !w.routed
      ? `<div class="rs-opt">No missed questions map here. Included in the package for extra practice.</div>`
      : `<div class="rs-lock free-only"><div class="rs-lock__ln"><i></i><i></i><i></i><i></i></div><div class="rs-lock__o"><b>🔒 ${nL} lesson${nL > 1 ? 's' : ''} matched to ${esc(pos)} answers</b><span>See exactly which lessons in the learning package</span><button type="button" data-open-cart>Unlock lessons</button></div></div>
         <ul class="rs-les pro-only">${w.lessons.map(l => `<li><b>Lesson ${+l.id.slice(1)} · ${esc(l.title)}</b><span>${l.evidence.map(e => `${e.id} (${e.status}) · TEKS ${e.teks}`).join(' · ')}</span></li>`).join('')}</ul>`;
    return `<li class="rsp${i === 0 && w.routed ? ' rsp--first' : ''}${w.routed ? '' : ' rsp--off'}">
      <span class="rsp__n">${w.rank}</span>
      <div class="rsp__c">
        <span class="rsp__cv" style="background:${COL[w.id]}" aria-hidden="true"><small>${w.id} · G4</small>${esc(W[w.id].name)}<i>${W[w.id].sym}</i></span>
        <div><div class="rsp__tg">${tagFor(w, i)}</div><h3>${esc(w.name)}</h3><p class="rsp__why">${esc(w.reason)}</p></div>
        <div class="rsp__lk">${right}</div>
      </div></li>`;
  }).join('');

  /* ---------- premium: missed table ---------- */
  const missed = R.responses.filter(r => r.status !== 'correct').map(r => ({ it: E.ITEMS.find(x => x.id === r.id), st: r.status }));
  $('#missLead').textContent = missed.length ? `${R.counts.wrong} answered incorrectly and ${R.counts.blank} left blank. Blanks often mean "not sure yet", which is useful to know.` : 'No missed questions on this attempt.';
  $('#mrows').innerHTML = missed.map(({ it, st }) => `<div class="rs-mt__r" role="row"><code role="cell">${it.id}</code><span role="cell">${esc(it.skill)}</span><span role="cell">TEKS ${it.teks}</span><span role="cell" class="rs-st rs-st--${st}">${st === 'wrong' ? 'Wrong' : 'Blank'}</span><span role="cell">${it.workbook} · Lesson ${+it.lesson.slice(1)} ${esc(W[it.workbook].lessons[it.lesson])}</span></div>`).join('');

  /* ---------- roadmap ---------- */
  const routed = R.workbooks.filter(w => w.routed);
  const lessonsOf = w => (w ? w.lessons.map(l => `${esc(W[w.id].name)}: ${esc(l.title)}`) : []);
  const hard = routed.flatMap(w => w.lessons.filter(l => l.evidence.length > 1).map(l => esc(l.title)));
  const weeks = routed.length ? [
    { t: 'Highest-priority lessons', items: lessonsOf(routed[0]) },
    { t: 'Next ranked lessons', items: routed.slice(1).flatMap(lessonsOf).slice(0, 4) },
    { t: 'Revisit tricky skills', items: (hard.length ? hard : ['Redo the questions that felt hardest']).slice(0, 3).concat(['Practice with a new example']) },
    { t: 'Review & optional retake', items: ['Quick review of all four weeks', 'Parent check on each skill', 'Retake when ready (saved as a new attempt)'] }
  ] : [
    { t: 'Enrichment: Number', items: ['Challenge problems from Number Confidence'] }, { t: 'Enrichment: Operations', items: ['Multi-step challenges'] },
    { t: 'Enrichment: Geometry', items: ['Measurement projects'] }, { t: 'Try the next grade', items: ['Take the Grade 5 assessment when ready'] }
  ];
  const renderRoad = premium => {
    $('#road').innerHTML = weeks.map((w, i) => `<article class="wk${!premium && i > 0 ? ' wk--lk' : ''}">
      <p class="wk__n">Week ${i + 1}</p>
      <div class="wk__b"><h3>${w.t}</h3><ul>${(w.items.length ? w.items : ['Practice and review']).slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul></div></article>`).join('');
  };

  /* ---------- free / premium ---------- */
  const setView = v => {
    document.body.classList.toggle('premium', v === 'premium');
    $$('.rs-view button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
    renderRoad(v === 'premium');
    $('#kick').textContent = `${v === 'premium' ? 'Learning package' : 'Free results'} · Grade 4 · ${dateTxt}`;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  $$('.rs-view button').forEach(b => b.addEventListener('click', () => { setView(b.dataset.view); toast(b.dataset.view === 'premium' ? 'Preview: what parents see after buying the package' : 'Preview: free results'); }));
  setView(qs.get('view') === 'premium' ? 'premium' : 'free');

  /* ---------- checkout drawer with upsells ---------- */
  const cv = (wid, g, pkg) => pkg ? `<span class="cov cov--pkg">G${g}<br>SET</span>` : `<span class="cov" style="background:${COL[wid]}">${W[wid].sym}</span>`;
  const PKG = { id: 'pkg', t: `Learning package · ${name}`, sub: 'Grade 4 · this attempt · one-time', p: 49.99, g: 4, pkg: true };
  const UPS = [
    { id: 'pkg5', t: 'Grade 5 package', sub: 'For a sibling or next year · starts with a free assessment', p: 49.99, why: 'Another child?', g: 5, pkg: true },
    { id: 'g5w1', t: 'Grade 5 · Number Confidence', sub: 'Get a head start on next year', p: 14.99, why: 'Preview next year', g: 5, wid: 'W01' }
  ];
  let cart = [], promo = 0, lastFocus;
  const cartEl = $('#cart'), scrim = $('#scrim');
  const openCart = () => {
    if (!cart.find(c => c.id === 'pkg')) cart.unshift(PKG);
    renderCart(); lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('on'));
    cartEl.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    setTimeout(() => $('#cartClose').focus(), 80);
  };
  const closeCart = () => {
    if (!cartEl.classList.contains('on')) return;
    scrim.classList.remove('on'); cartEl.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock');
    setTimeout(() => { scrim.hidden = true; }, 450); if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  function renderCart() {
    const n = cart.length;
    $('#cartSub').textContent = `${n} item${n === 1 ? '' : 's'} · instant access`;
    $('#cartCount').textContent = n; $('#cartCount').classList.toggle('on', n > 0);
    $('#items').innerHTML = cart.map(c => `<li class="ci">${cv(c.wid, c.g, c.pkg)}<div><h4>${esc(c.t)}</h4><p>${esc(c.sub)}</p>${c.id !== 'pkg' ? `<button class="rm" data-rm="${c.id}" type="button">Remove</button>` : ''}</div><span class="ci__pr">${money(c.p)}</span>
      ${c.id === 'pkg' ? `<ul class="ci__inc"><li>Detailed report</li><li>Ranked lessons + reasons</li><li>All 4 workbooks (PDF)</li><li>4-week roadmap</li></ul>` : ''}</li>`).join('');
    const left = UPS.filter(u => !cart.find(c => c.id === u.id));
    $('#upsList').innerHTML = left.map(u => `<div class="upr">${cv(u.wid, u.g, u.pkg)}<div><b>${esc(u.t)}</b><span>${esc(u.why)} · ${money(u.p)}</span></div><button type="button" data-addup="${u.id}">+ Add</button></div>`).join('') || '<p class="promo__m">You have everything for now.</p>';
    const sub = cart.reduce((s, c) => s + c.p, 0), disc = Math.round(sub * promo * 100) / 100;
    $('#subtotal').textContent = money(sub - disc);
    $('#discRow').hidden = !disc; $('#disc').textContent = '−' + money(disc);
  }
  cartEl.addEventListener('click', e => {
    const r = e.target.closest('[data-rm]'); if (r) { cart = cart.filter(c => c.id !== r.dataset.rm); renderCart(); }
    const u = e.target.closest('[data-addup]'); if (u) { cart.push(UPS.find(x => x.id === u.dataset.addup)); renderCart(); toast('Added to your order'); }
  });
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
    promo = ok ? .1 : 0; $('#promoMsg').textContent = ok ? '✓ WELCOME10 applied: 10% off' : 'That code isn’t valid. Try WELCOME10 (demo).';
    $('#promoMsg').style.color = ok ? 'var(--green)' : 'var(--red)'; renderCart();
  });
  $('#checkout').addEventListener('click', () => {
    closeCart(); setView('premium');
    setTimeout(() => { toast('Demo: payment verified → package unlocked'); const y = $('#plan').getBoundingClientRect().top + scrollY - 90; scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }, 350);
  });
  $('#pdfBtn').addEventListener('click', () => toast('Downloads the free results as an accessible PDF.'));
  $$('a[href="#plan"]').forEach(l => l.addEventListener('click', e => { e.preventDefault(); const y = $('#plan').getBoundingClientRect().top + scrollY - 90; scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }));

  /* mobile bar */
  const mbar = $('#mbar'), vis = {};
  const io = new IntersectionObserver(es => { es.forEach(e => { vis[e.target.dataset.k] = e.isIntersecting; }); mbar.classList.toggle('on', !vis.hero && !vis.unlock); }, { threshold: .05 });
  $('.rs-hero').dataset.k = 'hero'; $('#unlock').dataset.k = 'unlock';
  io.observe($('.rs-hero')); io.observe($('#unlock'));

  /* nav hide on scroll */
  const nav = $('#nav'); let lastY = 0;
  addEventListener('scroll', () => { const y = scrollY; if (y > lastY + 4 && y > 500) nav.classList.add('hide'); else if (y < lastY - 4) nav.classList.remove('hide'); lastY = y; }, { passive: true });

  /* ---------- CRO notes ---------- */
  const NOTES = {
    hero: ['Results hero: celebrate first', 'The page opens with the child’s name and an encouraging, specific sentence before any numbers (“encouragement, never shame”). A bento summary shows the overall %, all four areas on one skill wheel, and a lime “Start here” tile that jumps to the plan, the next step, not a sales pitch.'],
    areas: ['Four skill areas', 'Each area has its own colour, score, a bar with the 60% and 80% marks, a band label and one plain sentence. The key explains the bands are descriptive, not official levels, as the handbook requires. Strengths come first so families feel good before reading “practice next”.'],
    miss: ['Premium only: missed-skill breakdown', 'After purchase, parents see every missed question with its skill, TEKS, wrong vs. blank and the exact lesson. This is the detail the free view deliberately leaves out.'],
    plan: ['The plan as a path', 'Workbooks are shown as numbered stops on a path, so the order is obvious. Free users already get the order and the reason for each, so the free results are genuinely useful. The exact lessons are blurred with an honest count (“3 lessons matched to Maya’s answers”), the most natural reason to upgrade, with no fake urgency.'],
    unlock: ['Upgrade section', 'One offer, one price, one-time, with exactly what is included. Week 1 of the roadmap is visible; weeks 2–4 are blurred. “Your free results stay either way” removes the fear of losing anything. The side drawer confirms the full set is included and suggests the most relevant add-ons (a second child’s package, next year’s first workbook).'],
    know: ['Good to know', 'Sets honest expectations (a snapshot, not a diagnosis), invites a retake (repeat use) and offers another child or grade (more free sign-ups, more packages).']
  };
  $$('[data-note]').forEach(sec => { const n = NOTES[sec.dataset.note]; if (!n) return; const d = document.createElement('div'); d.className = 'cro'; d.innerHTML = `<div class="cro__in"><b>Why this section · ${n[0]}</b>${n[1]}</div>`; sec.prepend(d); });
  const tg = $('#notesTg');
  const setNotes = on => { document.body.classList.toggle('notes', on); tg.setAttribute('aria-pressed', on); window.ScrollTrigger && ScrollTrigger.refresh(); };
  tg.addEventListener('click', () => setNotes(!document.body.classList.contains('notes')));
  if (qs.get('notes') === '1') setNotes(true);

  /* ---------- motion ---------- */
  const pctEl = $('#pct');
  if (!window.gsap || reduce) { pctEl.textContent = fmt(R.overall.pct); return; }
  gsap.registerPlugin(ScrollTrigger);
  const o = { v: 0 };
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.nav__bar', { y: -30, opacity: 0, duration: .9 }, 0)
    .from('.rs-h .ln>span', { yPercent: 110, duration: 1.1, stagger: .1 }, .05)
    .from('.rs-crumbs, .rs-hero .eb, .rs-lead, .rs-cta, .rs-ticks', { y: 20, opacity: 0, duration: .8, stagger: .07 }, .2)
    .from('.rs-b', { y: 50, opacity: 0, scale: .96, duration: 1.1, stagger: .08 }, .2)
    .from('.rs .wq', { scale: 0, duration: 1, stagger: .1, ease: 'back.out(1.4)' }, .7)
    .to(o, { v: R.overall.pct, duration: 1.8, ease: 'power3.out', onUpdate: () => { pctEl.textContent = R.overall.pct % 1 ? o.v.toFixed(1) : Math.round(o.v); }, onComplete: () => { pctEl.textContent = fmt(R.overall.pct); } }, .5);
  const rv = (sel, trig, x = {}) => gsap.from(sel, { y: 40, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', ...x, scrollTrigger: { trigger: trig, start: 'top 84%' } });
  rv('.rsa', '.rs-ac'); rv('.rs-gn__c', '.rs-gn'); rv('.rsp', '.rs-path', { stagger: .12 }); rv('.rs-kn article', '.rs-kn'); rv('.wk', '.rs-road', { stagger: .08 });
  gsap.from('.rsa__bar i', { scaleX: 0, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.rs-ac', start: 'top 84%' } });
})();
