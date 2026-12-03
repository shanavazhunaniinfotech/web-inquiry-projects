(() => {
  'use strict';
  const E = window.CWEngine;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = E.fmt;

  const toastEl = $('#toast'); let tT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 3000); };

  /* ---------- state: status per item ---------- */
  const ORDER = ['correct', 'wrong', 'blank'];
  let st = {};
  const setFrom = statuses => { st = {}; E.ITEMS.forEach(it => { st[it.id] = statuses === null ? 'blank' : (statuses[it.id] || 'correct'); }); };

  // restore from URL (?a=cccw...) or session, else handbook sample
  const enc = () => E.ITEMS.map(it => st[it.id][0]).join('');
  const dec = s => { const m = { c: 'correct', w: 'wrong', b: 'blank' }; const o = {}; E.ITEMS.forEach((it, i) => { o[it.id] = m[s[i]] || 'correct'; }); return o; };
  const qs = new URLSearchParams(location.search);
  let saved = null; try { saved = JSON.parse(sessionStorage.getItem('cw_demo') || 'null'); } catch (e) {}
  if (qs.get('a') && qs.get('a').length === E.ITEMS.length) setFrom(dec(qs.get('a')));
  else if (saved && saved.a && saved.a.length === E.ITEMS.length) { setFrom(dec(saved.a)); if (saved.n) $('#name').value = saved.n; markPreset(null); }
  else setFrom(E.SAMPLE);
  if (qs.get('n')) $('#name').value = qs.get('n').slice(0, 20);

  /* ---------- build grid ---------- */
  const grid = $('#grid');
  Object.values(E.DOMAINS).forEach(d => {
    const items = E.ITEMS.filter(it => it.domain === d.id);
    const g = document.createElement('div'); g.className = 'gdom';
    g.innerHTML = `<div class="gdom__hd">${esc(d.long)} <span id="gc-${d.id}"></span></div><div class="gdom__q" role="group" aria-label="${esc(d.long)} questions"></div>`;
    const wrap = $('.gdom__q', g);
    items.forEach(it => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'qb'; b.dataset.id = it.id;
      if (it.designated) b.classList.add('des');
      if (E.WORKBOOKS[it.workbook].home !== it.domain) b.classList.add('cross');
      b.innerHTML = `${it.id}<small></small>`;
      b.addEventListener('click', () => {
        st[it.id] = ORDER[(ORDER.indexOf(st[it.id]) + 1) % 3];
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
        markPreset(null); render(); inspect(it.id);
      });
      b.addEventListener('mouseenter', () => inspect(it.id));
      b.addEventListener('focus', () => inspect(it.id));
      wrap.appendChild(b);
    });
    grid.appendChild(g);
  });

  function inspect(id) {
    const it = E.ITEMS.find(x => x.id === id), wb = E.WORKBOOKS[it.workbook];
    const cross = wb.home !== it.domain;
    $('#insp').innerHTML = `<b>${it.id}</b> · ${esc(it.skill)} · TEKS ${it.teks} · ${esc(E.DOMAINS[it.domain].long)} score<br>
      If missed → <strong>${wb.id} ${esc(wb.name)}</strong>, ${it.lesson} “${esc(wb.lessons[it.lesson])}”
      ${cross ? '<span class="tag tag--x">cross-domain route</span>' : ''}${it.designated ? '<span class="tag tag--x">★ key Data &amp; Money item</span>' : ''}
      <br><span class="insp__hint">Now: ${st[id]} · click to change</span>`;
  }

  /* ---------- presets ---------- */
  function markPreset(p) { $$('.presets button').forEach(b => b.classList.toggle('on', b.dataset.preset === p)); }
  const PRE = {
    sample: () => E.SAMPLE, perfect: () => ({}), one: () => ({ D05: 'wrong' }), two: () => ({ D01: 'wrong', D02: 'wrong' }),
    cross: () => ({ O12: 'wrong', O07: 'wrong', N09: 'blank' }), blank: () => null,
    random: () => { const o = {}; E.ITEMS.forEach(it => { const r = Math.random(); o[it.id] = r < .72 ? 'correct' : r < .93 ? 'wrong' : 'blank'; }); return o; }
  };
  $$('.presets button').forEach(b => b.addEventListener('click', () => {
    setFrom(PRE[b.dataset.preset]()); markPreset(b.dataset.preset); render();
    $$('.qb').forEach((q, i) => { q.classList.remove('pop'); setTimeout(() => { void q.offsetWidth; q.classList.add('pop'); }, i * 8); });
  }));
  $('#name').addEventListener('input', render);

  /* ---------- render outputs ---------- */
  const UG = { 0: 'High priority', 1: 'Start here', 2: 'Practice', 3: 'Tune-up', 9: 'Optional' };
  function render() {
    const name = ($('#name').value || '').trim().replace(/[^\p{L}\p{M}' -]/gu, '') || 'Your child';
    const r = E.score(E.fromStatuses(st), { name });

    // grid buttons
    $$('.qb').forEach(b => {
      const s = st[b.dataset.id];
      b.classList.remove('s-correct', 's-wrong', 's-blank'); b.classList.add('s-' + s);
      $('small', b).textContent = s === 'correct' ? '✓' : s === 'wrong' ? '✗' : '–';
      b.setAttribute('aria-label', `${b.dataset.id}: ${s}. Click to change.`);
    });
    r.domains.forEach(d => { $('#gc-' + d.id).textContent = `${d.correct}/${d.total}`; });
    $('#tally').textContent = `${r.counts.correct} correct · ${r.counts.wrong} wrong · ${r.counts.blank} blank`;

    // overall
    $('#ovPct').textContent = fmt(r.overall.pct);
    $('#ovCnt').textContent = `${r.overall.correct} / ${r.overall.total} correct`;
    $('#ovRing').style.strokeDashoffset = 326.7 * (1 - r.overall.correct / r.overall.total);
    $('#ovLine').textContent = r.summary.line;

    // domains
    $('#doms').innerHTML = r.domains.map(d => `<li class="dm b-${d.band}">
      <div class="dm__n">${esc(d.long)}<small>${d.correct} / ${d.total} correct</small></div>
      <div class="dm__bar" aria-hidden="true"><i style="--w:${d.correct / d.total * 100}%"></i><u></u><u></u></div>
      <div class="dm__r"><b>${fmt(d.pct)}%</b><span class="band b-${d.band}">${d.bandLabel}</span></div></li>`).join('');

    // W04
    const w = r.w04, box = $('#w04');
    box.className = 'lp w04 lvl-' + w.level;
    $('#w04Lvl').textContent = w.level === 'none' ? 'Not triggered' : w.level === 'high' ? 'High priority' : 'Recommended';
    $('#w04Txt').innerHTML = w.level === 'none'
      ? 'No key Data &amp; Money item was missed, so there is no override. The Data &amp; Money workbook still appears if any of its questions were missed.'
      : `Key item${w.designatedMisses.length > 1 ? 's' : ''} missed: <b>${w.designatedMisses.join(', ')}</b>. ${w.level === 'high' ? '2 or more misses → W04 moves to the top of the list.' : '1 miss → W04 is recommended.'} The Data &amp; Money score is not changed (${fmt(r.domains.find(d => d.id === 'D').pct)}%).`;

    // workbooks
    $('#wbs').innerHTML = r.workbooks.map(b => {
      const W = E.WORKBOOKS[b.id];
      const lessons = b.lessons.map(l => `<li><span>${l.id} · ${esc(l.title)}</span>${l.evidence.map(e => `<em class="ev ${e.status}${E.WORKBOOKS[b.id].home !== e.domain ? ' x' : ''}" title="${esc(e.skill)} · TEKS ${e.teks}">${e.id} ${e.status === 'blank' ? 'blank' : '✗'} · ${e.teks}</em>`).join('')}</li>`).join('');
      return `<li class="wb${b.routed ? '' : ' off'}">
        <span class="wb__rk">${b.rank}</span>
        <span class="wb__cov" style="--c1:${W.c1};--c2:${W.c2}" aria-hidden="true">${b.id}<b>${W.sym}</b></span>
        <div>
          <div class="wb__top"><h3>${b.id} · ${esc(b.name)}</h3><span class="ug ug-${b.urgency}">${UG[b.urgency]}</span>${b.override !== 'none' ? `<span class="ug ug-0">W04 ${b.override}</span>` : ''}</div>
          <p class="wb__why">${esc(b.reason)}</p>
          ${b.routed ? `<p class="wb__meta">${b.lessons.length} lesson${b.lessons.length > 1 ? 's' : ''} · ${b.wrong} wrong · ${b.blank} blank</p><ul class="ls">${lessons}</ul>` : ''}
        </div></li>`;
    }).join('');

    // record (trim responses for readability)
    const rec = Object.assign({}, r, { responses: r.responses.map(x => `${x.id}:${x.choice || '-'}:${x.status[0]}`).join(' ') });
    $('#json').textContent = JSON.stringify(rec, null, 2);

    // persist + links
    const a = enc();
    try { sessionStorage.setItem('cw_demo', JSON.stringify({ a, n: name })); } catch (e) {}
    const href = `../results/index.html?a=${a}&n=${encodeURIComponent(name)}`;
    $('#toResults').href = href; $('#toResults2').href = href;
  }

  /* ---------- tests ---------- */
  function runTests(flash) {
    const res = E.runTests();
    const pass = res.filter(t => t.pass).length;
    $('#passN').textContent = `${pass}/${res.length}`;
    const load = { sample: 'sample', perfect: 'perfect', one: 'one', oneblank: null, two: 'two', blank: 'blank', cross: null };
    $('#tgrid').innerHTML = res.map(t => `<article class="tc${flash ? ' flash' : ''}">
      <div class="tc__hd"><h3>${esc(t.name)}</h3><span class="tc__st${t.pass ? '' : ' fail'}">${t.pass ? 'PASS' : 'FAIL'}</span></div>
      <ul>${t.checks.map(c => `<li class="${c[1] ? '' : 'x'}">${esc(c[0])}</li>`).join('')}</ul>
      ${t.id in load ? `<button type="button" data-load="${t.id}">Load this case ↑</button>` : ''}</article>`).join('');
    $$('[data-load]').forEach(b => b.addEventListener('click', () => {
      const f = E.FIXTURES.find(x => x.id === b.dataset.load);
      setFrom(f.statuses); markPreset(load[f.id]); render();
      $('.lp--in').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast(`Loaded: ${f.name}`);
    }));
    return pass === res.length;
  }
  $('#rerun').addEventListener('click', () => { const ok = runTests(true); toast(ok ? 'All tests passed ✓' : 'Some tests failed'); });

  /* ---------- notes ---------- */
  const NOTES = {
    intro: ['Why build a working demo?', 'It proves the hardest part of the project, the scoring and recommendation logic, is understood and buildable before any money is spent. Everything here follows the handbook rules; only the questions are synthetic.'],
    answers: ['Answers', 'Each square is one of the 40 Grade 4 questions, grouped by reporting domain (10 / 14 / 11 / 5, as in the handbook). ★ marks key (designated) Data &amp; Money items. ↗ marks a cross-domain question: O12 counts toward the Operations score but routes to the Geometry &amp; Measurement workbook, like Q12 in the handbook.'],
    scores: ['Scores &amp; bands', 'Bands are decided with exact fractions, so 4/5 is exactly 80% (a strength) with no rounding errors. Percentages are only rounded for display.'],
    w04: ['The W04 rule', 'Any missed key Data &amp; Money item triggers W04 without changing the score: 1 miss = recommended, 2 or more = high priority (ranked first). These thresholds are marked “pending approval” in the handbook, so they are easy to change.'],
    routes: ['Ranking', 'Each missed question routes to its own workbook and lesson. Lessons are de-duplicated but all evidence is kept. Workbooks rank by urgency (high W04, then &lt;60%, 60–&lt;80%, ≥80%), then by number of misses, then by ID. All four books always appear; unmapped ones are offered as optional enrichment.'],
    tests: ['Automated tests', 'The same fixtures from the handbook run on every change. On the real site they run against the approved answer key before anything goes live.']
  };
  $$('[data-note]').forEach(sec => { const n = NOTES[sec.dataset.note]; if (!n) return; const d = document.createElement('div'); d.className = 'cro'; d.innerHTML = `<b>Note · ${n[0]}</b>${n[1]}`; (sec.querySelector('.wrap') || sec).prepend(d); });
  const tg = $('#notesTg');
  const setNotes = on => { document.body.classList.toggle('notes', on); tg.setAttribute('aria-pressed', on); };
  tg.addEventListener('click', () => setNotes(!document.body.classList.contains('notes')));
  if (qs.get('notes') === '1') setNotes(true);

  render();
  runTests(false);
})();
