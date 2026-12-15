/* Cognitive Wealth — admin dashboard preview (front-end concept, sample data).
   In production every action here is enforced server-side (roles, versions, audit). */
(function () {
  'use strict';
  const E = window.CWEngine;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));
  const DOM = E.DOMAINS, WB = E.WORKBOOKS;
  const COL = { W01: '#244E76', W02: '#2C6A73', W03: '#39785D', W04: '#7A5A2A' };
  const DCOL = { N: '#244E76', O: '#2C6A73', D: '#7A5A2A', G: '#39785D' };
  const ROLES = {
    ops: { name: 'Operations manager', note: 'Runs the platform day to day: content, catalog, orders and publishing, within the limits the founder sets.' },
    founder: { name: 'Founder', note: 'Sees revenue and alerts, approves limits. Banking, payment keys and permanent deletion are owner-only.' },
    editor: { name: 'Academic editor', note: 'Drafts questions, keys and routes. Can’t approve or publish their own work.' },
    reviewer: { name: 'Academic reviewer', note: 'Checks drafts and approves them. Can’t edit content directly.' }
  };
  const can = {
    edit: r => r !== 'reviewer',
    approve: r => r !== 'editor',
    publish: r => r === 'ops' || r === 'founder'
  };
  const KEY = 'cw_admin_v1';
  const now = () => { const d = new Date(); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };

  /* ---------- seed data ---------- */
  function seed() {
    const items = E.ITEMS.map(it => ({ id: it.id, order: it.order, domain: it.domain, teks: it.teks, workbook: it.workbook, lesson: it.lesson, designated: it.designated, skill: it.skill, key: it.key }));
    // current internal key (handbook slide 8): Q2 = D, Q40 = D; older spec: Q2 = C, Q40 = A
    items[1].key = 'D'; items[39].key = 'D';
    return {
      role: 'ops',
      cfg: { strength: 80, practice: 60, high: 2 },
      pub: { cfg: { strength: 80, practice: 60, high: 2 }, items: clone(items), ver: 1.0 },
      items,
      conflicts: {
        N02: { q: 2, older: 'C', current: 'D', pick: null },
        D05: { q: 40, older: 'A', current: 'D', pick: null }
      },
      grades: [
        { g: 4, subject: 'Math', status: 'published', qs: 40, keys: true, map: true, books: 4, signoff: true },
        { g: 5, subject: 'Math', status: 'draft', qs: 0, keys: false, map: false, books: 0, signoff: false },
        { g: 6, subject: 'Math', status: 'draft', qs: 0, keys: false, map: false, books: 0, signoff: false }
      ],
      changes: [],
      versions: [{ id: 'G4 · v1.0', date: 'Dec 1', note: 'Launch key and rules (sample data)', attempts: 128 }],
      orders: [
        { id: '#1042', who: 'J. Rivera', what: 'Grade 4 learning package', amt: 49.99, st: 'delivered' },
        { id: '#1041', who: 'A. Patel', what: 'Grade 5 · Number Confidence', amt: 14.99, st: 'failed' },
        { id: '#1040', who: 'M. Chen', what: 'Grade 4 learning package', amt: 49.99, st: 'refund' },
        { id: '#1039', who: 'D. Okafor', what: 'Grade 6 learning package', amt: 49.99, st: 'delivered' },
        { id: '#1038', who: 'L. Garcia', what: 'Grade 4 learning package', amt: 49.99, st: 'delivered' }
      ],
      audit: [
        { t: 'Dec 1, 9:02 AM', who: 'Founder', act: 'Published G4 · v1.0', d: 'Launch key and rules', why: 'Go-live' },
        { t: 'Dec 1, 8:40 AM', who: 'Academic reviewer', act: 'Approved 40 Grade 4 questions', d: 'draft → approved', why: 'Academic sign-off' }
      ],
      tour: {},
      tourHidden: false
    };
  }
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { S = seed(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };
  const log = (act, d, why) => { S.audit.unshift({ t: now(), who: ROLES[S.role].name, act, d: d || '', why: why || '' }); };
  const tick = k => { if (!S.tour[k]) { S.tour[k] = 1; renderTour(); } };

  /* ---------- scoring with editable rules ---------- */
  function scoreS(items, cfg, statuses) {
    const st = id => statuses[id] || 'correct';
    const band = (c, n) => c * 100 >= cfg.strength * n ? 'strength' : c * 100 >= cfg.practice * n ? 'practice' : 'priority';
    const urg = { strength: 3, practice: 2, priority: 1 };
    const domains = Object.values(DOM).map(d => {
      const its = items.filter(i => i.domain === d.id);
      const c = its.filter(i => st(i.id) === 'correct').length;
      const n = its.length || 1;
      return { id: d.id, name: d.long, c, n: its.length, pct: Math.floor((2000 * c + n) / (2 * n)) / 10, band: band(c, n) };
    });
    const dBy = Object.fromEntries(domains.map(d => [d.id, d]));
    const missed = items.filter(i => st(i.id) !== 'correct');
    const des = missed.filter(i => i.designated && i.domain === 'D').length;
    const w04 = des >= cfg.high ? 'high' : des >= 1 ? 'recommended' : 'none';
    const g = {};
    missed.forEach(i => { (g[i.workbook] = g[i.workbook] || []).push(i); });
    const ranked = Object.keys(g).map(id => {
      let u = Math.min(...g[id].map(i => urg[dBy[i.domain].band]));
      if (id === 'W04' && w04 === 'high') u = 0;
      const lessons = [...new Set(g[id].map(i => i.lesson))].sort();
      return { id, u, n: g[id].length, lessons };
    }).sort((a, b) => a.u - b.u || b.n - a.n || a.id.localeCompare(b.id));
    const correct = items.filter(i => st(i.id) === 'correct').length;
    return { domains, ranked, w04, des, correct, total: items.length };
  }
  const PREVIEW = {
    maya: { name: 'Maya · 31/40', s: E.SAMPLE },
    leo: { name: 'Leo · 31/40', s: { N01: 'wrong', N02: 'wrong', N03: 'wrong', O05: 'wrong', O07: 'blank', O09: 'wrong', G04: 'wrong', G05: 'wrong', G08: 'wrong' } },
    ava: { name: 'Ava · 38/40', s: { D01: 'wrong', D02: 'wrong' } }
  };
  let who = 'maya';
  const bandLabel = { strength: 'Relative strength', practice: 'Practice suggested', priority: 'Priority review' };
  const bandChip = { strength: 'chip--ok', practice: 'chip--rev', priority: 'chip--err' };

  /* ---------- views ---------- */
  const TITLES = { overview: 'Overview', grades: 'Grades', questions: 'Question bank', rules: 'Scoring rules', recs: 'Recommendations', reviews: 'Reviews & publishing', orders: 'Orders & delivery', audit: 'Audit log' };
  let view = 'overview';
  const main = $('#main');

  const openChanges = () => S.changes.filter(c => c.status === 'review' || c.status === 'approved');
  const conflictsOpen = () => Object.values(S.conflicts).filter(c => !c.pick).length;

  function V_overview() {
    const r = S.role;
    const failed = S.orders.filter(o => o.st === 'failed').length;
    const refunds = S.orders.filter(o => o.st === 'refund').length;
    const reviews = openChanges().length;
    const conf = conflictsOpen();
    const kpis = r === 'founder' ? [
      ['Net sales · this week', '$1,184', '+18% vs last week', 'var(--mint)'],
      ['Assessments completed', '212', '+31 this week', 'var(--sky)'],
      ['Paid conversion', '11.3%', '+1.2 pts', 'var(--lime)'],
      ['Refunds', '$49.99', '1 pending', '#F7DCD5', 1]
    ] : [
      ['Open tasks', String(failed + refunds + reviews + conf), 'needs action today', 'var(--lime)'],
      ['Content reviews', String(reviews), reviews ? 'waiting for a reviewer' : 'all clear', 'var(--sky)'],
      ['Failed deliveries', String(failed), failed ? 'retry from Orders' : 'all delivered', '#F7DCD5', failed],
      ['Live version', 'v' + S.pub.ver.toFixed(1), 'Grade 4 key & rules', 'var(--mint)']
    ];
    const q = [];
    if (conf) q.push(['!', 'Answer-key conflict on Q2 and Q40', 'Older spec and current key disagree. Pick one before launch.', 'reviews', 'Resolve', '#F7DCD5']);
    if (reviews) q.push([reviews, `${reviews} change${reviews > 1 ? 's' : ''} waiting for review`, 'Approve, reject or publish as a new version.', 'reviews', 'Review', '#FCEBC7']);
    if (failed) q.push(['↻', 'Order #1041: PDF delivery failed', 'The download link expired before the parent opened it.', 'orders', 'Retry', 'var(--sky)']);
    if (refunds) q.push(['$', 'Refund request on #1040', 'Within your approved limit ($49.99).', 'orders', 'Open', 'var(--sand)']);
    S.grades.filter(g => g.status === 'draft').forEach(g => q.push(['G' + g.g, `Grade ${g.g} isn’t live yet`, `${g.qs}/40 questions · ${g.books}/4 workbooks. It stays hidden from parents until complete.`, 'grades', 'Open', 'var(--mint)']));
    return `
      <p class="lead">${r === 'founder' ? 'Your weekly numbers and anything that needs your sign-off.' : 'Everything that needs attention today, in one list. No code, no developer needed.'}</p>
      <div class="grid g4">${kpis.map(k => `<div class="card kpi" style="--c:${k[3]}"><small>${k[0]}</small><b>${k[1]}</b><span class="${k[4] ? 'dn' : ''}">${k[2]}</span></div>`).join('')}</div>
      <div class="grid g-73" style="margin-top:18px">
        <div class="card"><div class="card__h"><h2>Action queue</h2><span class="chip chip--ink">${q.length}</span></div>
          ${q.length ? `<ul class="queue">${q.map(x => `<li><span class="qi" style="background:${x[5]}">${x[0]}</span><span class="qt"><b>${x[1]}</b><small>${x[2]}</small></span><button class="btn btn--line btn--sm" data-go="${x[3]}">${x[4]}</button></li>`).join('')}</ul>` : '<div class="empty"><b>All clear</b>Nothing needs you right now.</div>'}
        </div>
        <div class="card"><div class="card__h"><h2>Live versions</h2><p>Past results always stay tied to the version they were scored with.</p></div>
          ${S.versions.map(v => `<div class="ver"><span class="chip chip--pub"><i class="dot"></i>${v.date}</span><span class="mono">${v.id}</span><small>${v.attempts} results</small></div>`).join('')}
          <div class="note"><b>Weekly founder email</b> goes out every Monday: sales, refunds, completions, conversion, top products and any system errors. No child details.</div>
        </div>
      </div>`;
  }

  function V_grades() {
    const ed = can.edit(S.role);
    const cols = ['var(--lime)', 'var(--sky)', 'var(--mint)', 'var(--sand)', '#F7DCD5'];
    return `
      <p class="lead">Each grade has its own questions, answer keys and four workbooks. A grade only goes live once every box is ticked and a reviewer has signed it off.</p>
      <div class="grid g3">
        ${S.grades.map((g, i) => {
          const done = g.qs >= 40 && g.keys && g.map && g.books >= 4;
          return `<div class="card gcard" style="--c:${cols[i % cols.length]}"><span class="sh"></span>
            <div class="gcard__n"><small>${esc(g.subject)}</small>Grade ${g.g}</div>
            <span><span class="chip ${g.status === 'published' ? 'chip--pub' : g.status === 'review' ? 'chip--rev' : 'chip--draft'}"><i class="dot"></i>${g.status === 'published' ? 'Live' : g.status === 'review' ? 'In review' : 'Draft · hidden from parents'}</span></span>
            <ul class="ck">
              <li class="${g.qs >= 40 ? 'y' : ''}">${g.qs}/40 questions</li>
              <li class="${g.keys ? 'y' : ''}">Answer keys &amp; rationales</li>
              <li class="${g.map ? 'y' : ''}">TEKS, domain &amp; lesson routes</li>
              <li class="${g.books >= 4 ? 'y' : ''}">${g.books}/4 workbook PDFs</li>
              <li class="${g.signoff ? 'y' : ''}">Academic sign-off</li>
            </ul>
            <div class="gcard__f">${g.status === 'published' ? '<button class="btn btn--line btn--sm" data-go="questions">View questions</button>' :
              g.status === 'review' ? '<button class="btn btn--line btn--sm" data-go="reviews">See review</button>' : `
              ${g.qs < 40 ? `<button class="btn btn--line btn--sm" data-act="import" data-g="${g.g}" ${ed ? '' : 'disabled'}>Import questions (CSV)</button>` : ''}
              ${g.books < 4 ? `<button class="btn btn--line btn--sm" data-act="books" data-g="${g.g}" ${ed ? '' : 'disabled'}>Upload 4 PDFs</button>` : ''}
              <button class="btn btn--ink btn--sm" data-act="sendgrade" data-g="${g.g}" ${done && ed ? '' : 'disabled'} title="${done ? '' : 'Complete the checklist first'}">Send for review</button>`}
            </div></div>`;
        }).join('')}
        <button class="card gcard gnew" data-act="addgrade" ${ed ? '' : 'disabled'}><b>+</b><span><strong>Add a grade</strong><br><small>Copies Grade 4’s structure. No code.</small></span></button>
      </div>`;
  }

  let qFilter = 'all', qSearch = '';
  function V_questions() {
    const pubBy = Object.fromEntries(S.pub.items.map(i => [i.id, i]));
    const rows = S.items.filter(i => (qFilter === 'all' || i.domain === qFilter) && (!qSearch || (i.id + ' ' + i.skill + ' ' + i.teks).toLowerCase().includes(qSearch.toLowerCase())));
    return `
      <p class="lead">All 40 Grade 4 questions. Click any row to change its answer, standard, domain or the workbook lesson it sends parents to.</p>
      <div class="card">
        <div class="card__h">
          <div class="filters">${[['all', 'All 40'], ...Object.values(DOM).map(d => [d.id, `${d.name} · ${S.items.filter(i => i.domain === d.id).length}`])].map(f => `<button data-qf="${f[0]}" class="${qFilter === f[0] ? 'on' : ''}">${f[1]}</button>`).join('')}</div>
          <input class="search" id="qs" type="search" placeholder="Search ID, skill or TEKS" value="${esc(qSearch)}" aria-label="Search questions" style="margin-left:auto">
        </div>
        <div class="tbl-wrap"><table>
          <thead><tr><th>Q</th><th>ID</th><th>Skill</th><th>TEKS</th><th>Key</th><th>Sends parents to</th><th>D&amp;M flag</th><th>Status</th></tr></thead>
          <tbody>${rows.map(i => {
            const p = pubBy[i.id]; const changed = JSON.stringify(p) !== JSON.stringify(i);
            const c = S.conflicts[i.id]; const conf = c && !c.pick;
            return `<tr class="click ${changed ? 'chg' : ''} ${conf ? 'conf' : ''}" data-q="${i.id}" tabindex="0">
              <td class="mono">${i.order}</td><td class="mono">${i.id}</td><td>${esc(i.skill)}</td><td class="mono">${esc(i.teks)}</td>
              <td><span class="key">${i.key}</span></td>
              <td><span class="route" style="--c:${COL[i.workbook]}"><i></i>${i.workbook} · ${i.lesson}</span></td>
              <td>${i.designated ? '<span class="flag">● Key skill</span>' : '<span style="color:var(--mute)">–</span>'}</td>
              <td>${conf ? '<span class="chip chip--err">Key conflict</span>' : changed ? '<span class="chip chip--rev">Draft change</span>' : '<span class="chip chip--pub">Live</span>'}</td></tr>`;
          }).join('') || '<tr><td colspan="8" class="empty">No questions match.</td></tr>'}</tbody>
        </table></div>
      </div>`;
  }

  function V_rules() {
    const c = S.cfg, ed = can.edit(S.role);
    return `
      <p class="lead">These are the rules that turn answers into results. Change a number and the preview on the right updates instantly, exactly as a parent would see it.</p>
      <div class="grid g2">
        <div class="card">
          <div class="card__h"><h2>Skill bands</h2><span class="chip chip--blue">Draft · v${(S.pub.ver + .1).toFixed(1)}</span></div>
          <div class="rule"><div class="rule__h"><b>“Relative strength” starts at</b><output id="oS">${c.strength}%</output></div>
            <input type="range" id="rS" min="65" max="95" step="1" value="${c.strength}" ${ed ? '' : 'disabled'} aria-label="Strength threshold"><p>Domains at or above this line are shown as strengths.</p></div>
          <div class="rule"><div class="rule__h"><b>“Practice suggested” starts at</b><output id="oP">${c.practice}%</output></div>
            <input type="range" id="rP" min="40" max="${c.strength - 5}" step="1" value="${c.practice}" ${ed ? '' : 'disabled'} aria-label="Practice threshold"><p>Below this line, a domain becomes a priority review.</p></div>
          <div class="bands" aria-hidden="true"><span class="b1" style="flex-basis:${c.practice}%">Priority review</span><span class="b2" style="flex-basis:${c.strength - c.practice}%">Practice</span><span class="b3" style="flex-basis:${100 - c.strength}%">Strength</span></div>
          <div class="rule" style="margin-top:14px"><div class="rule__h"><b>Data &amp; Money “high priority” after</b><output id="oH">${c.high} key misses</output></div>
            <input type="range" id="rH" min="1" max="4" step="1" value="${c.high}" ${ed ? '' : 'disabled'} aria-label="Data and Money high priority threshold"><p>Missing this many flagged Data &amp; Money skills moves the Data &amp; Money workbook to the top. One miss always recommends it. The score never changes.</p></div>
          ${ed ? `<div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap"><button class="btn btn--ink" data-act="saverules" ${JSON.stringify(c) === JSON.stringify(S.pub.cfg) ? 'disabled' : ''}>Send for review</button><button class="btn btn--line" data-act="resetrules">Back to live rules</button></div>` : '<div class="lock">Reviewers can’t edit rules. Switch to Operations manager or Academic editor to try it.</div>'}
        </div>
        <div class="card" id="prev">${previewHTML()}</div>
      </div>`;
  }
  function previewHTML() {
    const r = scoreS(S.items, S.cfg, PREVIEW[who].s);
    const live = scoreS(S.pub.items, S.pub.cfg, PREVIEW[who].s);
    const diff = r.domains.filter((d, i) => d.band !== live.domains[i].band).length + (r.ranked.map(x => x.id).join() !== live.ranked.map(x => x.id).join() ? 1 : 0);
    return `<div class="card__h"><h2>Live preview</h2><p>What this parent would see with your draft rules.</p></div>
      <div class="prev__who">${Object.entries(PREVIEW).map(([k, v]) => `<button data-who="${k}" class="${k === who ? 'on' : ''}">${v.name}</button>`).join('')}</div>
      <div>${r.domains.map(d => `<div class="drow"><span>${d.name.split(' ')[0]}</span><span class="bar" style="--c:${DCOL[d.id]}"><i style="width:${d.pct}%"></i><s style="left:${S.cfg.practice}%"></s><s style="left:${S.cfg.strength}%"></s></span><b>${E.fmt(d.pct)}%</b><span class="chip ${bandChip[d.band]}">${bandLabel[d.band]}</span></div>`).join('')}</div>
      <h3 style="font-size:15px;margin:18px 0 6px">Workbooks, in the order parents see them</h3>
      <ol class="rank">${r.ranked.map(w => `<li style="--c:${COL[w.id]}"><span><b>${WB[w.id].name}${w.id === 'W04' && r.w04 !== 'none' ? ` <span class="chip ${r.w04 === 'high' ? 'chip--err' : 'chip--rev'}">${r.w04 === 'high' ? 'High priority' : 'Recommended'}</span>` : ''}</b><small>${w.n} missed question${w.n > 1 ? 's' : ''} · lessons ${w.lessons.join(', ')}</small></span></li>`).join('') || '<li style="--c:var(--green)"><span><b>No gaps</b><small>All four books offered as optional enrichment.</small></span></li>'}</ol>
      <div class="cmp">${diff ? `<span class="chip chip--rev">${diff} difference${diff > 1 ? 's' : ''} from the live version</span>` : '<span class="chip chip--pub">Same as the live version</span>'}<span>Scores never change, only the labels and order.</span></div>`;
  }

  function V_recs() {
    return `
      <p class="lead">Every missed question sends parents to one specific lesson. This map shows which questions feed each lesson. Click a question ID to change where it goes.</p>
      <div class="grid g2">${Object.values(WB).map(w => {
        const ls = Object.entries(w.lessons);
        return `<div class="wb" style="--c:${COL[w.id]};--c2:${w.c2}"><div class="wb__h"><span class="wb__sym">${w.sym}</span><b>${w.id} · ${w.name}</b><span>${S.items.filter(i => i.workbook === w.id).length} questions</span></div>
          <ul>${ls.map(([lid, t]) => {
            const qs = S.items.filter(i => i.workbook === w.id && i.lesson === lid);
            return `<li><span class="mono">${lid}</span><span>${t}</span><span class="n">${qs.length ? qs.map(i => `<button data-q="${i.id}" class="${i.domain !== w.home ? 'x' : ''}" title="${i.domain !== w.home ? 'From another domain' : ''}">${i.id}</button>`).join('') : '<em>no questions</em>'}</span></li>`;
          }).join('')}</ul></div>`;
      }).join('')}</div>
      <div class="note" style="margin-top:18px"><b>Yellow IDs</b> come from a different reporting domain (for example O12, an Operations question that practises measurement in W03). Routes are always set per question, never guessed from the domain.</div>`;
  }

  function V_reviews() {
    const r = S.role;
    const pending = S.changes.filter(c => c.status !== 'published' && c.status !== 'rejected');
    const done = S.changes.filter(c => c.status === 'published' || c.status === 'rejected').slice(0, 6);
    const cf = Object.entries(S.conflicts);
    return `
      <div class="grid g-73">
        <div class="card">
          <div class="card__h"><h2>Waiting for review</h2><span class="chip chip--ink">${pending.length}</span><p>Draft → reviewed → approved → published. Nobody can approve their own change.</p></div>
          ${pending.length ? pending.map(c => {
            const own = c.by === r;
            const stp = ['Draft', 'Review', 'Approved', 'Live'];
            const at = c.status === 'review' ? 2 : 3;
            return `<div class="change"><div class="change__b"><b>${esc(c.title)}</b><small>by ${ROLES[c.by].name} · ${c.t}</small>
              <div class="diff">${c.diff.map(d => `<span>${esc(d[0])}</span><del>${esc(d[1])}</del>→<ins>${esc(d[2])}</ins>`).join(' ')}</div>
              <div class="steps">${stp.map((s, i) => `<span class="${i < at ? 'y' : ''}">${s}</span>`).join('')}</div></div>
              <div class="change__a">${c.status === 'review' ? (
                !can.approve(r) ? '<span class="chip">Needs a reviewer</span>' :
                own ? `<span class="chip chip--rev">You made this</span><button class="btn btn--line btn--sm" data-role="reviewer">Switch to reviewer</button>` :
                `<button class="btn btn--line btn--sm" data-act="reject" data-c="${c.id}">Reject</button><button class="btn btn--lime btn--sm" data-act="approve" data-c="${c.id}">Approve</button>`)
              : (can.publish(r) ? `<button class="btn btn--ink btn--sm" data-act="publish" data-c="${c.id}">Publish as v${(S.pub.ver + .1).toFixed(1)}</button>` : `<span class="chip chip--ok">Approved</span><button class="btn btn--line btn--sm" data-role="ops">Switch to ops</button>`)}</div></div>`;
          }).join('') : '<div class="empty"><b>Nothing waiting</b>Edit a question, a rule or a grade and it lands here for review.</div>'}
          ${done.length ? `<h3 style="font-size:14px;margin:18px 0 4px;color:var(--mute)">Recently decided</h3>${done.map(c => `<div class="ver"><span class="chip ${c.status === 'published' ? 'chip--pub' : 'chip--err'}">${c.status === 'published' ? 'Live' : 'Rejected'}</span><span style="flex:1">${esc(c.title)}</span></div>`).join('')}` : ''}
        </div>
        <div class="card">
          <div class="card__h"><h2>Answer-key conflicts</h2><span class="chip ${conflictsOpen() ? 'chip--err' : 'chip--ok'}">${conflictsOpen() ? conflictsOpen() + ' open' : 'Resolved'}</span><p>From the handbook (slide 8): two versions of the Grade 4 key disagree. Pick the right answer for each. The choice goes to a reviewer before it’s used.</p></div>
          ${cf.map(([id, c]) => {
            const it = S.items.find(i => i.id === id);
            return `<div style="padding:12px 0;border-top:1px solid var(--line2)"><b style="font-size:14px">Q${c.q} · ${esc(it.skill)}</b>
              <div class="conf">
                <button class="opt ${c.pick === c.older ? 'on' : ''}" data-act="pick" data-id="${id}" data-v="${c.older}" ${can.edit(r) ? '' : 'disabled'}><small>Older spec</small><span class="key">${c.older}</span><b>Use ${c.older}</b></button>
                <button class="opt ${c.pick === c.current ? 'on' : ''}" data-act="pick" data-id="${id}" data-v="${c.current}" ${can.edit(r) ? '' : 'disabled'}><small>Current internal key</small><span class="key">${c.current}</span><b>Use ${c.current}</b></button>
              </div></div>`;
          }).join('')}
          <button class="btn btn--line" data-act="recon" style="margin-top:12px;width:100%">How I’d reconcile all 40 rows</button>
        </div>
      </div>`;
  }

  function V_orders() {
    const lab = { delivered: ['chip--ok', 'Delivered'], failed: ['chip--err', 'Delivery failed'], refund: ['chip--rev', 'Refund requested'], refunded: ['chip', 'Refunded'] };
    return `
      <p class="lead">Orders, downloads and refunds. Fixing a failed delivery or approving a refund within your limit is one click. Anything bigger goes to the founder.</p>
      <div class="card"><div class="tbl-wrap" style="margin-top:-20px;border-top:0"><table>
        <thead><tr><th>Order</th><th>Parent</th><th>Product</th><th>Total</th><th>Status</th><th></th></tr></thead>
        <tbody>${S.orders.map(o => `<tr><td class="mono">${o.id}</td><td>${o.who}</td><td>${o.what}</td><td>$${o.amt.toFixed(2)}</td><td><span class="chip ${lab[o.st][0]}">${lab[o.st][1]}</span></td>
          <td style="text-align:right">${o.st === 'failed' ? `<button class="btn btn--line btn--sm" data-act="retry" data-o="${o.id}">Retry delivery</button>` : o.st === 'refund' ? (S.role === 'ops' || S.role === 'founder' ? `<button class="btn btn--line btn--sm" data-act="refund" data-o="${o.id}">Approve refund</button>` : '<span class="chip">Ops only</span>') : ''}</td></tr>`).join('')}</tbody>
      </table></div></div>`;
  }

  function V_audit() {
    return `
      <p class="lead">Every sensitive change is recorded: who did it, when, what changed and why. Past results stay frozen to the version they were scored with.</p>
      <div class="card"><div class="tbl-wrap au" style="margin-top:-20px;border-top:0"><table>
        <thead><tr><th>When</th><th>Who</th><th>Action</th><th>Change</th><th>Reason</th></tr></thead>
        <tbody>${S.audit.map(a => `<tr><td>${a.t}</td><td>${esc(a.who)}</td><td>${esc(a.act)}</td><td class="mono">${esc(a.d)}</td><td>${esc(a.why)}</td></tr>`).join('')}</tbody>
      </table></div></div>`;
  }

  const VIEWS = { overview: V_overview, grades: V_grades, questions: V_questions, rules: V_rules, recs: V_recs, reviews: V_reviews, orders: V_orders, audit: V_audit };

  function render(focus) {
    main.innerHTML = VIEWS[view]();
    main.style.animation = 'none'; void main.offsetWidth; main.style.animation = '';
    $('#title').textContent = TITLES[view];
    $('#crumb').textContent = 'Admin · ' + ROLES[S.role].name;
    $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.view === view));
    const n = openChanges().length; const rc = $('#revCount'); rc.textContent = n; rc.dataset.z = n ? '0' : '1';
    $('#role').value = S.role; $('#roleNote').textContent = ROLES[S.role].note;
    if (focus) main.focus({ preventScroll: true });
    bindRules();
  }
  function go(v) { view = v; render(true); window.scrollTo({ top: 0, behavior: 'smooth' }); closeSide(); }

  /* ---------- rules sliders ---------- */
  function bindRules() {
    if (view !== 'rules') return;
    const upd = () => {
      const s = +$('#rS').value, p = Math.min(+$('#rP').value, s - 5), h = +$('#rH').value;
      S.cfg = { strength: s, practice: p, high: h };
      $('#rP').max = s - 5; $('#rP').value = p;
      $('#oS').textContent = s + '%'; $('#oP').textContent = p + '%'; $('#oH').textContent = h + ' key miss' + (h > 1 ? 'es' : '');
      const b = $$('.bands span'); b[0].style.flexBasis = p + '%'; b[1].style.flexBasis = (s - p) + '%'; b[2].style.flexBasis = (100 - s) + '%';
      const before = $$('#prev .drow .chip').map(x => x.textContent);
      $('#prev').innerHTML = previewHTML();
      $$('#prev .drow .chip').forEach((x, i) => { if (x.textContent !== before[i]) x.classList.add('chg-flash'); });
      const sv = $('[data-act="saverules"]'); if (sv) sv.disabled = JSON.stringify(S.cfg) === JSON.stringify(S.pub.cfg);
      if (JSON.stringify(S.cfg) !== JSON.stringify(S.pub.cfg)) tick('rule');
      save();
    };
    ['#rS', '#rP', '#rH'].forEach(id => { const el = $(id); if (el) el.addEventListener('input', upd); });
  }

  /* ---------- changes ---------- */
  let cid = Date.now();
  function addChange(c) {
    c.id = 'c' + (cid++); c.by = S.role; c.t = now(); c.status = 'review';
    S.changes.unshift(c);
    log('Sent for review: ' + c.title, c.diff.map(d => `${d[0]} ${d[1]}→${d[2]}`).join('; '), c.why || '');
    save();
  }
  function publish(c) {
    if (c.kind === 'cfg') S.pub.cfg = clone(c.after);
    if (c.kind === 'item') { const i = S.pub.items.findIndex(x => x.id === c.target); S.pub.items[i] = Object.assign({}, S.pub.items[i], c.after); }
    if (c.kind === 'grade') { S.grades.find(g => g.g === c.target).status = 'published'; S.grades.find(g => g.g === c.target).signoff = true; }
    if (c.kind === 'conflict') { const i = S.pub.items.findIndex(x => x.id === c.target); S.pub.items[i].key = c.after.key; }
    S.pub.ver = Math.round((S.pub.ver + .1) * 10) / 10;
    const id = c.kind === 'grade' ? `G${c.target} · v1.0` : `G4 · v${S.pub.ver.toFixed(1)}`;
    S.versions.unshift({ id, date: now().split(',')[0], note: c.title, attempts: 0 });
    c.status = 'published';
    log('Published ' + id, c.title, 'Approved by reviewer');
    tick('publish');
  }
  function reject(c) {
    if (c.kind === 'cfg') S.cfg = clone(c.before);
    if (c.kind === 'item') { const i = S.items.findIndex(x => x.id === c.target); Object.assign(S.items[i], c.before); }
    if (c.kind === 'grade') S.grades.find(g => g.g === c.target).status = 'draft';
    if (c.kind === 'conflict') { S.conflicts[c.target].pick = null; const i = S.items.findIndex(x => x.id === c.target); S.items[i].key = c.before.key; }
    c.status = 'rejected';
    log('Rejected: ' + c.title, '', 'Sent back to the editor');
  }

  /* ---------- drawer ---------- */
  const dr = $('#drawer'), scrim = $('#scrim');
  let lastFocus = null;
  function openDrawer(title, body, foot) {
    lastFocus = document.activeElement;
    $('#drTitle').textContent = title;
    $('#drB').innerHTML = body;
    const old = $('.drawer__f', dr); if (old) old.remove();
    if (foot) dr.insertAdjacentHTML('beforeend', `<div class="drawer__f">${foot}</div>`);
    scrim.hidden = false; dr.classList.add('open'); dr.setAttribute('aria-hidden', 'false');
    setTimeout(() => { const f = $('input,select,textarea,button:not(.drawer__x)', dr); (f || $('#drX')).focus(); }, 60);
  }
  function closeDrawer() { dr.classList.remove('open'); dr.setAttribute('aria-hidden', 'true'); scrim.hidden = true; if (lastFocus) lastFocus.focus(); }
  $('#drX').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', () => { closeDrawer(); closeSide(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (dr.classList.contains('open')) closeDrawer(); closeSide(); }
    if (e.key === 'Tab' && dr.classList.contains('open')) {
      const f = $$('button,input,select,textarea,a[href]', dr).filter(x => !x.disabled && x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function editQuestion(id) {
    const it = S.items.find(i => i.id === id);
    const ed = can.edit(S.role);
    const conf = S.conflicts[id] && !S.conflicts[id].pick;
    const lessonOpts = wb => Object.entries(WB[wb].lessons).map(([l, t]) => `<option value="${l}" ${l === it.lesson && wb === it.workbook ? 'selected' : ''}>${l} · ${t}</option>`).join('');
    openDrawer(`Question ${it.order} · ${it.id}`, `
      ${ed ? '' : '<div class="lock">Reviewers can read but not edit. Switch role to try editing.</div>'}
      ${conf ? `<div class="lock">This question has two conflicting answer keys. <button class="btn--ghost" data-go="reviews" style="border:0;background:none;padding:0;font:inherit;font-weight:600;text-decoration:underline">Resolve it on Reviews</button></div>` : ''}
      <div class="fld"><span class="lb">Question (sample)</span><div style="background:var(--bg);border-radius:12px;padding:12px;font-size:14px">${esc(it.skill)}.<br><small style="color:var(--mute)">Prompt, choices, images and rationale are edited here too, with a preview of the student screen.</small></div></div>
      <div class="fld"><span class="lb">Correct answer</span><div class="choices" id="fKey">${['A', 'B', 'C', 'D'].map(k => `<button type="button" data-k="${k}" class="${k === it.key ? 'on' : ''}" ${ed ? '' : 'disabled'} aria-pressed="${k === it.key}">${k}</button>`).join('')}</div></div>
      <div class="row2">
        <div class="fld"><label for="fTeks">TEKS standard</label><input id="fTeks" value="${esc(it.teks)}" ${ed ? '' : 'disabled'}></div>
        <div class="fld"><label for="fDom">Reporting domain</label><select id="fDom" ${ed ? '' : 'disabled'}>${Object.values(DOM).map(d => `<option value="${d.id}" ${d.id === it.domain ? 'selected' : ''}>${d.long}</option>`).join('')}</select></div>
      </div>
      <div class="fld"><label for="fWb">If missed, send parents to</label><select id="fWb" ${ed ? '' : 'disabled'}>${Object.values(WB).map(w => `<option value="${w.id}" ${w.id === it.workbook ? 'selected' : ''}>${w.id} · ${w.name}</option>`).join('')}</select>
        <select id="fLs" ${ed ? '' : 'disabled'} aria-label="Lesson">${lessonOpts(it.workbook)}</select><span class="hint">Set per question. The system never guesses a route from the domain.</span></div>
      <label class="tog"><input type="checkbox" id="fDes" ${it.designated ? 'checked' : ''} ${ed ? '' : 'disabled'}> Key Data &amp; Money skill (counts toward the Data &amp; Money check)</label>
      <div class="fld"><label for="fWhy">Reason for change</label><textarea id="fWhy" placeholder="e.g. Academic team corrected the key" ${ed ? '' : 'disabled'}></textarea><span class="err" id="fErr"></span></div>`,
      ed ? `<button class="btn btn--line" data-close>Cancel</button><button class="btn btn--ink" id="fSave">Save as draft</button>` : '');
    let key = it.key;
    $$('#fKey button').forEach(b => b.addEventListener('click', () => { key = b.dataset.k; $$('#fKey button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); }));
    const wbSel = $('#fWb'); if (wbSel) wbSel.addEventListener('change', () => { $('#fLs').innerHTML = Object.entries(WB[wbSel.value].lessons).map(([l, t]) => `<option value="${l}">${l} · ${t}</option>`).join(''); });
    const sv = $('#fSave');
    if (sv) sv.addEventListener('click', () => {
      const after = { key, teks: $('#fTeks').value.trim(), domain: $('#fDom').value, workbook: $('#fWb').value, lesson: $('#fLs').value, designated: $('#fDes').checked };
      if (!/^\d\.\d{1,2}[A-Z]$/.test(after.teks)) { $('#fErr').textContent = 'That doesn’t look like a TEKS code (e.g. 4.8C). Nothing was saved.'; return; }
      if (!WB[after.workbook].lessons[after.lesson]) { $('#fErr').textContent = 'That lesson doesn’t exist in this workbook.'; return; }
      if (after.designated && after.domain !== 'D') { $('#fErr').textContent = 'Only Data & Money questions can carry the Data & Money flag.'; return; }
      const before = {}; const diff = [];
      const lab = { key: 'Key', teks: 'TEKS', domain: 'Domain', workbook: 'Workbook', lesson: 'Lesson', designated: 'D&M flag' };
      Object.keys(after).forEach(k => { if (after[k] !== it[k]) { before[k] = it[k]; diff.push([lab[k], String(it[k]), String(after[k])]); } });
      if (!diff.length) { closeDrawer(); toast('No changes to save'); return; }
      const why = $('#fWhy').value.trim();
      Object.assign(it, after);
      if (S.conflicts[id] && 'key' in before) S.conflicts[id].pick = after.key;
      addChange({ kind: 'item', target: id, title: `Q${it.order} (${id}) edited`, diff, before, after: clone(after), why });
      tick('q');
      closeDrawer(); render(); toast(`Q${it.order} saved as a draft and sent for review`);
    });
  }

  function addGrade() {
    const have = S.grades.map(g => g.g);
    const opts = [3, 7, 8].filter(g => !have.includes(g));
    if (!opts.length) { toast('Grades 3–8 are already set up in this demo'); return; }
    openDrawer('Add a grade', `
      <div class="fld"><label for="gN">Grade</label><select id="gN">${opts.map(g => `<option value="${g}">Grade ${g}</option>`).join('')}</select></div>
      <div class="fld"><label for="gSub">Subject</label><input id="gSub" value="Math"></div>
      <label class="tog"><input type="checkbox" id="gCopy" checked> Copy Grade 4’s structure (4 domains, 4 workbooks, same rules)</label>
      <div class="note">The new grade starts as a <b>draft</b> and stays hidden from parents. It can only go live once its 40 questions, keys, routes and four workbook PDFs are in and a reviewer signs it off.</div>`,
      '<button class="btn btn--line" data-close>Cancel</button><button class="btn btn--ink" id="gSave">Create grade</button>');
    $('#gSave').addEventListener('click', () => {
      const g = +$('#gN').value, sub = $('#gSub').value.trim() || 'Math';
      S.grades.push({ g, subject: sub, status: 'draft', qs: 0, keys: false, map: false, books: 0, signoff: false });
      S.grades.sort((a, b) => a.g - b.g);
      log(`Created Grade ${g}`, `${sub} · draft`, 'New grade');
      tick('grade'); save(); closeDrawer(); render(); toast(`Grade ${g} created as a draft`);
    });
  }

  function recon() {
    openDrawer('Reconciling the Grade 4 key', `
      <p style="margin:0;color:var(--ink2)">The handbook lists two versions of the key: the older spec says <b>Q2 = C, Q40 = A</b>; the current internal key says <b>Q2 = D, Q40 = D</b>, and some tags and routes also differ. Here’s how I’d settle it safely:</p>
      <ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:10px;font-size:14px">
        <li><b>Side-by-side sheet.</b> I export both versions of all 40 rows (key, TEKS, domain, workbook, lesson, flag) and highlight every difference, not just Q2 and Q40.</li>
        <li><b>Your educator decides.</b> For each highlighted row they solve the question and pick the correct answer and route. I don’t guess the maths.</li>
        <li><b>Automatic checks.</b> The import rejects duplicate IDs, missing keys, lessons that don’t exist and domain totals that don’t add up to 10 / 14 / 11 / 5.</li>
        <li><b>Freeze it as v1.0.</b> After sign-off the key is locked. Any later fix becomes v1.1, and results already given keep the version they were scored with.</li>
        <li><b>Re-run the tests.</b> The handbook test cases (31/40, 40/40, 39/40, 38/40, all blank) run against the final key before launch.</li>
      </ol>
      <div class="note"><b>Good sign:</b> the handbook’s routing example for Q40 (TEKS 4.10E → W04 lesson 7, answer D) matches the current internal key. That suggests D is the intended answer for Q40, but it still needs your academic team’s sign-off.</div>`,
      '<button class="btn btn--ink" data-close>Got it</button>');
  }

  /* ---------- events ---------- */
  $('#nav').addEventListener('click', e => { const b = e.target.closest('button[data-view]'); if (b) go(b.dataset.view); });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-go],[data-act],[data-q],[data-qf],[data-who],[data-role],[data-close]');
    if (!t || t.disabled) return;
    if (t.dataset.close !== undefined) { closeDrawer(); return; }
    if (t.dataset.go) { if (dr.classList.contains('open')) closeDrawer(); go(t.dataset.go); return; }
    if (t.dataset.role) { S.role = t.dataset.role; save(); render(); toast('Now viewing as ' + ROLES[S.role].name); return; }
    if (t.dataset.q && !t.dataset.act) { editQuestion(t.dataset.q); return; }
    if (t.dataset.qf) { qFilter = t.dataset.qf; render(); return; }
    if (t.dataset.who) { who = t.dataset.who; $('#prev').innerHTML = previewHTML(); return; }
    const a = t.dataset.act;
    const c = t.dataset.c && S.changes.find(x => x.id === t.dataset.c);
    if (a === 'addgrade') addGrade();
    if (a === 'recon') recon();
    if (a === 'import') { const g = S.grades.find(x => x.g === +t.dataset.g); g.qs = 40; g.keys = true; g.map = true; log(`Imported Grade ${g.g} questions`, '40 rows · 0 errors', 'CSV from academic team'); save(); render(); toast('40 questions imported and checked. No errors found'); }
    if (a === 'books') { const g = S.grades.find(x => x.g === +t.dataset.g); g.books = 4; log(`Uploaded Grade ${g.g} workbooks`, '4 PDFs', 'Approved files'); save(); render(); toast('4 workbook PDFs uploaded'); }
    if (a === 'sendgrade') { const g = S.grades.find(x => x.g === +t.dataset.g); g.status = 'review'; addChange({ kind: 'grade', target: g.g, title: `Launch Grade ${g.g}`, diff: [['Status', 'Draft', 'Live']] }); render(); toast(`Grade ${g.g} sent for review`); }
    if (a === 'saverules') {
      const diff = []; const lab = { strength: 'Strength line', practice: 'Practice line', high: 'D&M high after' };
      Object.keys(S.cfg).forEach(k => { if (S.cfg[k] !== S.pub.cfg[k]) diff.push([lab[k], S.pub.cfg[k] + (k === 'high' ? '' : '%'), S.cfg[k] + (k === 'high' ? '' : '%')]); });
      S.changes.filter(x => x.kind === 'cfg' && x.status === 'review').forEach(x => { x.status = 'rejected'; });
      addChange({ kind: 'cfg', title: 'Scoring rules updated', diff, before: clone(S.pub.cfg), after: clone(S.cfg) });
      render(); toast('Rules sent for review. Parents still see the live rules until it’s published');
    }
    if (a === 'resetrules') { S.cfg = clone(S.pub.cfg); save(); render(); toast('Back to the live rules'); }
    if (a === 'pick') {
      const id = t.dataset.id, v = t.dataset.v, cf = S.conflicts[id], it = S.items.find(i => i.id === id);
      const prev = it.key; cf.pick = v; it.key = v;
      S.changes.filter(x => x.kind === 'conflict' && x.target === id && x.status === 'review').forEach(x => { x.status = 'rejected'; });
      addChange({ kind: 'conflict', target: id, title: `Q${cf.q} answer key settled as ${v}`, diff: [[`Q${cf.q} key`, `${cf.older} / ${cf.current}`, v]], before: { key: prev }, after: { key: v }, why: 'Answer-key reconciliation' });
      tick('conflict'); render(); toast(`Q${cf.q} set to ${v} and sent to a reviewer`);
    }
    if (a === 'approve' && c) { c.status = 'approved'; log('Approved: ' + c.title, '', 'Checked against handbook'); save(); render(); toast('Approved. Ready to publish'); }
    if (a === 'reject' && c) { reject(c); save(); render(); toast('Rejected and rolled back', true); }
    if (a === 'publish' && c) { publish(c); save(); render(); toast('Published. New results use the new version from now on'); }
    if (a === 'retry') { const o = S.orders.find(x => x.id === t.dataset.o); o.st = 'delivered'; log('Retried delivery ' + o.id, 'failed → delivered', 'Parent couldn’t download'); save(); render(); toast('New download link sent to the parent'); }
    if (a === 'refund') { const o = S.orders.find(x => x.id === t.dataset.o); o.st = 'refunded'; log('Refunded ' + o.id, '$' + o.amt.toFixed(2), 'Within approved limit'); save(); render(); toast('Refund approved and logged'); }
  });
  main.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('tr[data-q]')) editQuestion(e.target.dataset.q); });
  main.addEventListener('input', e => { if (e.target.id === 'qs') { qSearch = e.target.value; const pos = e.target.selectionStart; render(); const s = $('#qs'); s.focus(); s.setSelectionRange(pos, pos); } });
  $('#role').addEventListener('change', e => { S.role = e.target.value; save(); render(); toast('Now viewing as ' + ROLES[S.role].name); });
  $('#reset').addEventListener('click', () => { S = seed(); save(); view = 'overview'; render(); renderTour(); toast('Demo reset'); });

  /* tour */
  function renderTour() {
    const tour = $('#tour');
    tour.hidden = !!S.tourHidden;
    let n = 0;
    $$('#tour li').forEach(li => { const d = !!S.tour[li.dataset.t]; li.classList.toggle('done', d); n += d; });
    $('#tourN').textContent = n + ' / 5';
    save();
  }
  $('#tourX').addEventListener('click', () => { S.tourHidden = true; renderTour(); });

  /* mobile side */
  const side = $('#side'), burger = $('#burger');
  function closeSide() { if (!side.classList.contains('open')) return; side.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); if (!dr.classList.contains('open')) scrim.hidden = true; }
  burger.addEventListener('click', () => { side.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); scrim.hidden = false; });

  /* toast */
  let tt;
  function toast(m, bad) { const el = $('#toast'); el.textContent = m; el.classList.toggle('bad', !!bad); el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2800); }

  const hv = (location.hash || '').slice(1);
  if (VIEWS[hv]) view = hv;
  render(); renderTour();
})();
