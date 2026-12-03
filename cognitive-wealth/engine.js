/* Cognitive Wealth — Grade 4 scoring & routing engine (concept demo)
   Implements the developer handbook rules:
   - correct = 1, wrong or blank = 0; overall % = correct / approved item count (40)
   - domain % = correct / domain item count; rules use exact ratios; display 1 decimal, half-up
   - bands: 80–100 relative strength · 60–<80 practice suggested · <60 priority review
   - every wrong/blank item routes by its OWN workbook + lesson mapping (never from domain)
   - group by workbook, de-duplicate lessons, keep all missed-item evidence
   - designated Data & Money misses trigger W04 (>=2 high, 1 recommended); score never changes
   - ranking: high W04 first, then routes from <60, 60–<80, >=80 domains;
     workbook inherits its most urgent missed item; ties: missed count desc, workbook ID asc
   NOTE: item bank below is SYNTHETIC (IDs N01–D05 as in the handbook test fixture).
   In production this logic runs server-side against the frozen, approved answer key. */
(function (root) {
  'use strict';

  const VERSIONS = { key: 'G4-key-synthetic-0.1', map: 'G4-map-synthetic-0.1', rules: 'rules-0.1-pending-approval' };

  const DOMAINS = {
    N: { id: 'N', name: 'Number', long: 'Number & Fractions', count: 10 },
    O: { id: 'O', name: 'Operations', long: 'Operations & Algebra', count: 14 },
    G: { id: 'G', name: 'Geometry', long: 'Geometry & Measurement', count: 11 },
    D: { id: 'D', name: 'Data & Money', long: 'Data & Money', count: 5 }
  };

  const WORKBOOKS = {
    W01: { id: 'W01', home: 'N', name: 'Number Confidence', sym: '½', c1: '#2c5f8f', c2: '#173450', lessons: {
      L01: 'Place value to one million', L02: 'Comparing & rounding numbers', L03: 'Decimals to hundredths',
      L04: 'Equivalent fractions', L05: 'Comparing fractions', L06: 'Fractions on a number line', L07: 'Adding & subtracting fractions' } },
    W02: { id: 'W02', home: 'O', name: 'Operations & Algebra', sym: '×', c1: '#2f6f78', c2: '#173c42', lessons: {
      L01: 'Adding & subtracting whole numbers', L02: 'Multiplying by one-digit numbers', L03: 'Multiplying two-digit numbers',
      L04: 'Dividing with remainders', L05: 'Multi-step word problems', L06: 'Input–output tables', L07: 'Strip diagrams & equations' } },
    W03: { id: 'W03', home: 'G', name: 'Geometry & Measurement', sym: '△', c1: '#4a9474', c2: '#1f4a37', lessons: {
      L01: 'Points, lines & rays', L02: 'Measuring angles', L03: 'Classifying 2-D shapes', L04: 'Lines of symmetry', L05: 'Perimeter',
      L06: 'Area of rectangles', L07: 'Units of measure', L08: 'Converting units', L09: 'Elapsed time', L10: 'Measurement word problems' } },
    W04: { id: 'W04', home: 'D', name: 'Data & Money', sym: '$', c1: '#7a5a2a', c2: '#3d2c13', lessons: {
      L01: 'Frequency tables', L02: 'Dot plots', L03: 'Stem-and-leaf plots', L04: 'Solving problems with data',
      L05: 'Fixed & variable expenses', L06: 'Profit, income & costs', L07: 'Saving, spending & banks' } }
  };

  // [id, domain, TEKS, workbook, lesson, designated, skill]
  const RAW = [
    ['N01', 'N', '4.2B', 'W01', 'L01', 0, 'Read and write place value to 1,000,000'],
    ['N02', 'N', '4.2B', 'W01', 'L01', 0, 'Value of a digit in a large number'],
    ['N03', 'N', '4.2D', 'W01', 'L02', 0, 'Round to the nearest 10, 100 or 1,000'],
    ['N04', 'N', '4.2C', 'W01', 'L02', 0, 'Compare and order whole numbers'],
    ['N05', 'N', '4.2G', 'W01', 'L03', 0, 'Relate decimals to fractions'],
    ['N06', 'N', '4.3C', 'W01', 'L04', 0, 'Find equivalent fractions'],
    ['N07', 'N', '4.3C', 'W01', 'L04', 0, 'Equivalent fractions with models'],
    ['N08', 'N', '4.3D', 'W01', 'L05', 0, 'Compare fractions with different denominators'],
    ['N09', 'N', '4.3G', 'W01', 'L06', 0, 'Place fractions on a number line'],
    ['N10', 'N', '4.3E', 'W01', 'L07', 0, 'Add and subtract fractions with like denominators'],
    ['O01', 'O', '4.4D', 'W02', 'L02', 0, 'Multiply a 4-digit number by a 1-digit number'],
    ['O02', 'O', '4.4D', 'W02', 'L02', 0, 'Multiply using area models'],
    ['O03', 'O', '4.4B', 'W02', 'L02', 0, 'Multiply by 10 and 100'],
    ['O04', 'O', '4.4D', 'W02', 'L02', 0, 'Multiply using partial products'],
    ['O05', 'O', '4.4C', 'W02', 'L03', 0, 'Multiply two 2-digit numbers'],
    ['O06', 'O', '4.4C', 'W02', 'L03', 0, 'Estimate products'],
    ['O07', 'O', '4.4F', 'W02', 'L04', 0, 'Divide with a 1-digit divisor'],
    ['O08', 'O', '4.4E', 'W02', 'L04', 0, 'Interpret remainders'],
    ['O09', 'O', '4.4H', 'W02', 'L05', 0, 'Solve multi-step word problems'],
    ['O10', 'O', '4.4H', 'W02', 'L05', 0, 'Choose the correct operation'],
    ['O11', 'O', '4.5B', 'W02', 'L06', 0, 'Find the rule in an input–output table'],
    ['O12', 'O', '4.8C', 'W03', 'L10', 0, 'Solve problems with measurement conversions'], // cross-domain route (handbook Q12 example)
    ['O13', 'O', '4.5A', 'W02', 'L07', 0, 'Represent problems with strip diagrams'],
    ['O14', 'O', '4.4A', 'W02', 'L01', 0, 'Add and subtract whole numbers'],
    ['G01', 'G', '4.6D', 'W03', 'L03', 0, 'Classify shapes by their angles'],
    ['G02', 'G', '4.6D', 'W03', 'L03', 0, 'Classify shapes by parallel and perpendicular sides'],
    ['G03', 'G', '4.6A', 'W03', 'L01', 0, 'Identify points, lines and rays'],
    ['G04', 'G', '4.7C', 'W03', 'L02', 0, 'Measure angles with a protractor'],
    ['G05', 'G', '4.7E', 'W03', 'L02', 0, 'Find an unknown angle'],
    ['G06', 'G', '4.6B', 'W03', 'L04', 0, 'Identify lines of symmetry'],
    ['G07', 'G', '4.5D', 'W03', 'L05', 0, 'Find perimeter'],
    ['G08', 'G', '4.5D', 'W03', 'L06', 0, 'Find area of rectangles'],
    ['G09', 'G', '4.8A', 'W03', 'L07', 0, 'Choose appropriate units'],
    ['G10', 'G', '4.8B', 'W03', 'L08', 0, 'Convert larger units to smaller units'],
    ['G11', 'G', '4.8C', 'W03', 'L09', 0, 'Solve elapsed time problems'],
    ['D01', 'D', '4.9B', 'W04', 'L04', 1, 'Solve problems using a frequency table'],
    ['D02', 'D', '4.9B', 'W04', 'L04', 1, 'Solve problems using a dot plot'],
    ['D03', 'D', '4.9A', 'W04', 'L01', 0, 'Represent data in a frequency table'],
    ['D04', 'D', '4.10B', 'W04', 'L06', 1, 'Calculate profit'],
    ['D05', 'D', '4.10E', 'W04', 'L07', 1, 'Describe the purpose of banks'] // handbook Q40 example: 4.10E -> W04 lesson 7
  ];
  const ABCD = ['A', 'B', 'C', 'D'];
  const ITEMS = RAW.map((r, i) => ({ id: r[0], order: i + 1, domain: r[1], teks: r[2], workbook: r[3], lesson: r[4], designated: !!r[5], skill: r[6], key: ABCD[(i * 7 + 3) % 4] }));
  const BY_ID = Object.fromEntries(ITEMS.map(it => [it.id, it]));

  const BAND = {
    strength: { id: 'strength', label: 'Relative strength', urgency: 3 },
    practice: { id: 'practice', label: 'Practice suggested', urgency: 2 },
    priority: { id: 'priority', label: 'Priority review', urgency: 1 }
  };
  // exact-ratio comparison (no floating point at the boundary)
  const bandOf = (c, n) => (c * 100 >= 80 * n ? BAND.strength : c * 100 >= 60 * n ? BAND.practice : BAND.priority);
  // display: 1 decimal, half-up, integer arithmetic
  const pct1 = (c, n) => n ? Math.floor((2000 * c + n) / (2 * n)) / 10 : 0;
  const fmt = v => (Number.isInteger(v) ? v.toFixed(0) : v.toFixed(1));

  class ScoringError extends Error {}

  function score(responses, meta) {
    responses = responses || {};
    meta = meta || {};
    for (const id of Object.keys(responses)) {
      if (!BY_ID[id]) throw new ScoringError(`Rejected: unknown item ID "${id}"`);
      const v = responses[id];
      if (v !== null && v !== undefined && v !== '' && !ABCD.includes(v)) throw new ScoringError(`Rejected: invalid choice "${v}" for ${id}`);
    }
    const res = ITEMS.map(it => {
      const v = responses[it.id];
      const status = v === undefined || v === null || v === '' ? 'blank' : v === it.key ? 'correct' : 'wrong';
      return { id: it.id, choice: status === 'blank' ? null : v, status };
    });
    const st = Object.fromEntries(res.map(r => [r.id, r.status]));
    const correct = res.filter(r => r.status === 'correct').length;

    const domains = Object.values(DOMAINS).map(d => {
      const items = ITEMS.filter(it => it.domain === d.id);
      const c = items.filter(it => st[it.id] === 'correct').length;
      const b = bandOf(c, items.length);
      return { id: d.id, name: d.name, long: d.long, correct: c, total: items.length, pct: pct1(c, items.length), band: b.id, bandLabel: b.label, urgency: b.urgency };
    });
    const dById = Object.fromEntries(domains.map(d => [d.id, d]));

    const missed = ITEMS.filter(it => st[it.id] !== 'correct');
    const designatedMisses = missed.filter(it => it.designated && it.domain === 'D');
    const w04 = designatedMisses.length >= 2 ? 'high' : designatedMisses.length === 1 ? 'recommended' : 'none';

    // route every missed item by its own mapping
    const groups = {};
    for (const it of missed) {
      const g = groups[it.workbook] || (groups[it.workbook] = { id: it.workbook, items: [], lessons: {} });
      g.items.push(it);
      const L = g.lessons[it.lesson] || (g.lessons[it.lesson] = { id: it.lesson, title: WORKBOOKS[it.workbook].lessons[it.lesson], evidence: [] });
      L.evidence.push({ id: it.id, status: st[it.id], teks: it.teks, skill: it.skill, domain: it.domain });
    }
    const routed = Object.values(groups).map(g => {
      let urgency = Math.min(...g.items.map(it => dById[it.domain].urgency));
      const isW04 = g.id === 'W04';
      if (isW04 && w04 === 'high') urgency = 0;
      const lessons = Object.values(g.lessons).sort((a, b) => a.id.localeCompare(b.id));
      const crossDomains = [...new Set(g.items.map(it => it.domain))].filter(dm => dm !== WORKBOOKS[g.id].home);
      return {
        id: g.id, name: WORKBOOKS[g.id].name, routed: true, urgency,
        missedCount: g.items.length,
        wrong: g.items.filter(it => st[it.id] === 'wrong').length,
        blank: g.items.filter(it => st[it.id] === 'blank').length,
        lessons, override: isW04 ? w04 : 'none', crossDomains
      };
    });
    routed.sort((a, b) => a.urgency - b.urgency || b.missedCount - a.missedCount || a.id.localeCompare(b.id));
    const enrichment = Object.keys(WORKBOOKS).filter(id => !groups[id]).map(id => ({ id, name: WORKBOOKS[id].name, routed: false, urgency: 9, missedCount: 0, wrong: 0, blank: 0, lessons: [], override: 'none', crossDomains: [] }));
    const workbooks = routed.concat(enrichment).map((w, i) => Object.assign(w, { rank: i + 1, reason: reasonFor(w, dById, w04, designatedMisses.length) }));

    const record = {
      attemptId: 'att_' + hash(JSON.stringify(res.map(r => r.choice))),
      student: meta.name || 'Maya', grade: 4, date: meta.date || new Date().toISOString().slice(0, 10),
      versions: VERSIONS,
      counts: { correct, wrong: res.filter(r => r.status === 'wrong').length, blank: res.filter(r => r.status === 'blank').length, total: ITEMS.length },
      overall: { correct, total: ITEMS.length, pct: pct1(correct, ITEMS.length) },
      domains, w04: { level: w04, designatedMisses: designatedMisses.map(it => it.id) },
      workbooks, responses: res
    };
    record.summary = summarize(record);
    return record;
  }

  function reasonFor(w, dById, w04, nDes) {
    if (!w.routed) return 'No missed questions map to this workbook. Optional enrichment to keep these skills fresh.';
    const q = n => `${n} missed question${n === 1 ? '' : 's'}`;
    const doms = [...new Set(w.lessons.flatMap(l => l.evidence.map(e => e.domain)))].map(id => dById[id]);
    const worst = doms.slice().sort((a, b) => a.urgency - b.urgency)[0];
    let s;
    if (w.id === 'W04' && w04 === 'high') s = `Data & Money check: ${nDes} key Data & Money skills were missed, so this workbook comes first. (The Data & Money score itself stays ${fmt(dById.D.pct)}%.)`;
    else s = `${q(w.missedCount)} map${w.missedCount === 1 ? 's' : ''} here. ` + ({
      priority: `${worst.long} needs priority review (${fmt(worst.pct)}%).`,
      practice: `${worst.long} has room to practice (${fmt(worst.pct)}%).`,
      strength: `${worst.long} is a relative strength (${fmt(worst.pct)}%), so this is a quick tune-up.`
    })[worst.band];
    if (w.id === 'W04' && w04 === 'recommended') s = `${q(w.missedCount)} map${w.missedCount === 1 ? 's' : ''} here. Recommended because a key Data & Money skill was missed, even though the Data & Money score is ${fmt(dById.D.pct)}%.`;
    if (w.crossDomains.length) s += ` Includes ${w.crossDomains.map(d => DOMAINS[d].long).join(' & ')} questions that use these skills.`;
    return s;
  }

  function summarize(r) {
    const s = r.domains.filter(d => d.band === 'strength').sort((a, b) => b.pct - a.pct);
    const p = r.domains.filter(d => d.band !== 'strength').sort((a, b) => a.pct - b.pct);
    const first = r.workbooks[0];
    let line;
    if (r.overall.correct === r.overall.total) line = `${r.student} answered every question correctly. There are no gaps to fix, so the workbooks are optional enrichment.`;
    else if (!s.length) line = `${r.student} has a clear place to start. Begin with ${first.name}: it targets the skills that need the most practice right now.`;
    else line = `${r.student} is strongest in ${s[0].long}. The best place to start practicing is ${first.name}.`;
    return { line, strengths: s.map(d => d.long), practice: p.map(d => d.long), start: first.routed ? first.name : null };
  }

  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }

  /* ---------- helpers to build responses from statuses ---------- */
  const wrongChoice = it => ABCD[(ABCD.indexOf(it.key) + 1) % 4];
  function fromStatuses(map) { // map: id -> 'correct' | 'wrong' | 'blank'  (missing = correct)
    const r = {};
    for (const it of ITEMS) {
      const s = map[it.id] || 'correct';
      if (s === 'correct') r[it.id] = it.key; else if (s === 'wrong') r[it.id] = wrongChoice(it);
    }
    return r;
  }
  const allBlank = () => ({});

  /* ---------- handbook fixtures ---------- */
  const SAMPLE = { N01: 'wrong', N02: 'wrong', O01: 'wrong', O02: 'wrong', O03: 'wrong', O04: 'wrong', G01: 'wrong', G02: 'wrong', D01: 'blank' };
  const FIXTURES = [
    { id: 'sample', name: 'Handbook sample · 31/40', statuses: SAMPLE,
      expect: r => [
        ['Overall 31/40 = 77.5%', r.overall.correct === 31 && r.overall.pct === 77.5],
        ['Number 8/10 = 80%', dm(r, 'N', 8, 80)], ['Operations 10/14 = 71.4%', dm(r, 'O', 10, 71.4)],
        ['Geometry 9/11 = 81.8%', dm(r, 'G', 9, 81.8)], ['Data & Money 4/5 = 80%', dm(r, 'D', 4, 80)],
        ['Only Operations is “practice suggested”', r.domains.filter(d => d.band !== 'strength').map(d => d.id).join() === 'O'],
        ['Ranking W02, W01, W03, W04', order(r) === 'W02,W01,W03,W04'],
        ['W04 recommended despite 80%', r.w04.level === 'recommended' && r.workbooks.find(w => w.id === 'W04').routed],
        ['8 wrong · 1 blank', r.counts.wrong === 8 && r.counts.blank === 1],
        ['Routes N01–02→W01 L01, O01–04→W02 L02, G01–02→W03 L03, D01→W04 L04', lessonIds(r, 'W01') === 'L01' && lessonIds(r, 'W02') === 'L02' && lessonIds(r, 'W03') === 'L03' && lessonIds(r, 'W04') === 'L04']
      ] },
    { id: 'perfect', name: 'Perfect · 40/40', statuses: {},
      expect: r => [['100%', r.overall.pct === 100], ['No missed-item routes', r.workbooks.every(w => !w.routed)], ['No automatic W04', r.w04.level === 'none'], ['All four books offered as enrichment', r.workbooks.length === 4]] },
    { id: 'one', name: 'One key D&M miss · 39/40', statuses: { D05: 'wrong' },
      expect: r => [['97.5%', r.overall.pct === 97.5], ['Data & Money 4/5 = 80%', dm(r, 'D', 4, 80)], ['W04 recommended', r.w04.level === 'recommended']] },
    { id: 'oneblank', name: 'Same miss left blank', statuses: { D05: 'blank' },
      expect: r => [['Same outcome: W04 recommended', r.w04.level === 'recommended' && r.overall.pct === 97.5], ['Blank flag retained', r.responses.find(x => x.id === 'D05').status === 'blank']] },
    { id: 'two', name: 'Two key D&M misses · 38/40', statuses: { D01: 'wrong', D02: 'wrong' },
      expect: r => [['95%', r.overall.pct === 95], ['Data & Money 3/5 = 60%', dm(r, 'D', 3, 60)], ['W04 high priority (ranked first)', r.w04.level === 'high' && r.workbooks[0].id === 'W04'],
        ['Duplicate lesson L04 appears once, both evidence kept', lessonIds(r, 'W04') === 'L04' && r.workbooks.find(w => w.id === 'W04').lessons[0].evidence.length === 2]] },
    { id: 'blank', name: 'All blank · 0/40', statuses: null,
      expect: r => [['0%', r.overall.pct === 0], ['All four books mapped', r.workbooks.every(w => w.routed)], ['W04 high', r.w04.level === 'high' && r.workbooks[0].id === 'W04']] },
    { id: 'cross', name: 'Cross-domain route', statuses: { O12: 'wrong' },
      expect: r => [['Operations question O12 routes to W03 L10 (not W02)', lessonIds(r, 'W03') === 'L10' && !r.workbooks.find(w => w.id === 'W02').routed]] },
    { id: 'invalid', name: 'Invalid input is rejected', statuses: 'invalid',
      expect: () => [] }
  ];
  function dm(r, id, c, p) { const d = r.domains.find(x => x.id === id); return d.correct === c && d.pct === p; }
  function order(r) { return r.workbooks.filter(w => w.routed).map(w => w.id).join(); }
  function lessonIds(r, wb) { return r.workbooks.find(w => w.id === wb).lessons.map(l => l.id).join(); }
  function responsesFor(f) { return f.statuses === null ? allBlank() : fromStatuses(f.statuses); }

  function runTests() {
    return FIXTURES.map(f => {
      if (f.statuses === 'invalid') {
        const checks = [];
        try { score({ X99: 'A' }); checks.push(['Unknown item ID rejected', false]); } catch (e) { checks.push(['Unknown item ID rejected', e instanceof ScoringError]); }
        try { score({ N01: 'E' }); checks.push(['Invalid choice rejected', false]); } catch (e) { checks.push(['Invalid choice rejected', e instanceof ScoringError]); }
        const a = score(fromStatuses(SAMPLE)), b = score(fromStatuses(SAMPLE));
        checks.push(['Repeat submit returns the same result', a.attemptId === b.attemptId && JSON.stringify(a.workbooks) === JSON.stringify(b.workbooks)]);
        checks.push(['Band boundary: exactly 80% is a strength', bandOf(4, 5).id === 'strength' && bandOf(8, 10).id === 'strength']);
        checks.push(['Band boundary: 79.9% is practice, 60% is practice, 59.9% is priority', bandOf(799, 1000).id === 'practice' && bandOf(3, 5).id === 'practice' && bandOf(599, 1000).id === 'priority']);
        return { id: f.id, name: 'Validation & boundaries', checks, pass: checks.every(c => c[1]) };
      }
      const r = score(responsesFor(f));
      const checks = f.expect(r);
      return { id: f.id, name: f.name, checks, pass: checks.every(c => c[1]) };
    });
  }

  root.CWEngine = { VERSIONS, DOMAINS, WORKBOOKS, ITEMS, BAND, score, fromStatuses, responsesFor, FIXTURES, SAMPLE, runTests, fmt, ScoringError };
})(window);
