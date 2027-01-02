/* VTH LMS prototype · one set of sample session requests (J33). The Requested / Draft list, its details pop-up and the edit form all read from here,
   so Edit opens the request that was clicked (VTH-032) and the pop-up shows every live field (VTH-037). All people and places are made up. */
window.F2FREQ = (function () {
  'use strict';
  var CS = [['First Aid at Work', 'First Aid at Work (3 days)'], ['Moving and Handling (practical)', 'Moving and Handling (practical)'], ['Medication Competency', 'Medication Competency'], ['Fire Marshal', 'Fire Marshal'], ['Basic Life Support', 'Basic Life Support']];
  var ST = ['Completed', 'Requested', 'Accepted', 'Declined', 'Change Request', 'In Review'];
  var PL = [['14 Park Row, Leeds LS1 5HD', 'Yorkshire and the Humber', 'Leeds'], ['22 Manor Lane, Bradford BD1 4QU', 'Yorkshire and the Humber', 'Bradford'], ['5 Station Road, York YO1 6HT', 'Yorkshire and the Humber', 'York']];
  var SEC = ['Adult Care', 'Foster Care', 'Early Years', 'Children’s Home'], WHO = ['James Patel', 'Grace Thompson', 'Owen Hughes'];
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var day = function (d) { return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
  /* J69: a learner's own requests carry the learner's name and organisation; a Completed session is in the past and names its trainer */
  var ME = (function () { try { var r = new URLSearchParams(location.search).get('as') || JSON.parse(localStorage.getItem('lmsRole') || '"master"'); return /company|individual/.test(r) && window.LMS && LMS.ROLES ? LMS.ROLES[r] : null; } catch (e) { return null; } })();
  function make(dr) {
    return Array.from({ length: dr ? 6 : 17 }, function (_, i) {
      var d = new Date(2026, 11, 18 - (i * 8) % 60, 9 + i % 8, (i * 17 + 5) % 60), k = i + (dr ? 2 : 0), c = CS[k % 5], v = i % 3 === 1, p = PL[i % 3], st = dr ? 'Draft' : ST[i % 6], w = ME ? ME.name : WHO[i % 3], past = st === 'Completed', opt = [0, 7, 14].map(function (x) { return past ? new Date(d.getFullYear(), d.getMonth(), d.getDate() + 11 + (x ? x / 7 : 0)) : new Date(2027, 1, 8 + i + x); });
      if (!dr && i === 2) { /* J76 C-165: the request the notification is about */ c = CS[0]; p = PL[0]; opt = [14, 21, 28].map(function (x) { return new Date(2027, 0, x); }); }
      if (ME && !dr) { if (i === 0) c = CS[3]; if (i === 2) { c = CS[0]; p = PL[0]; opt = [14, 21, 28].map(function (x) { return new Date(2027, 0, x); }); } if (i === 8 || i === 14) st = 'Requested'; }
      return { id: (dr ? 'd' : 'r') + i, n: i + 1, c: c[0], cf: c[1], ty: v ? 'Virtual' : 'Face to Face', d: day(d) + ', ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2), ts: iso(d), l: 4 + i % 9, w: ['At our site', 'Virtual', 'VTH venue'][i % 3], st: st,
        opt: opt.map(day), optIso: opt.map(iso), name: w, comp: ME ? (ME.key === 'company' ? ME.org : '') : 'Brightwood Care Group', trainer: past ? ['Priya Nair', 'Daniel Cole', 'Ruth Adeyemi'][i % 3] : '', tel: '0113 496 0123', sec: SEC[i % 4], ct: ['Level 2', 'Level 3/4', 'Train The Trainer'][i % 3], tm: i % 2 ? '10:00 - 16:00' : '10:00 - 14:00', po: i % 3 === 2 ? '' : 'PO-' + (7310 + i * 9), addr: v ? '' : p[0], country: 'England', region: p[1], town: p[2],
        day: '07700 90' + (1000 + i * 37), emg: '07700 90' + (2000 + i * 41), fin: ['Priya Hall', 'priya.hall@brightwood.co.uk', '0113 496 0188'], info: ['Two learners need step-free access.', '', 'Please bring spare manikins.'][i % 3], assoc: ['Amira Khan', 'Tom Reid', 'Liam Evans'].slice(0, 1 + i % 3).join(', '), final: /Accepted|Completed/.test(st) ? day(opt[0]) : '' };
    });
  }
  var ALL = {}; make(0).concat(make(1)).forEach(function (r) { ALL[r.id] = r; });
  /* J74 C-168/C-169: drafts and requests made here are kept in this browser, per account: {id: request}, or {id: null} once deleted or sent. New ones come first. */
  var KEY = 'f2Saved:' + (function () { try { return new URLSearchParams(location.search).get('as') || JSON.parse(localStorage.getItem('lmsRole') || '"master"'); } catch (e) { return 'master'; } })();
  function mine() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function keep(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} load(); }
  var BASE = ALL;
  function load() { var o = mine(), m = {}; Object.keys(o).filter(function (k) { return o[k] && !BASE[k]; }).sort(function (a, b) { return +b.slice(2) - +a.slice(2); }).forEach(function (k) { m[k] = o[k]; }); Object.keys(BASE).forEach(function (k) { if (o[k] !== null) m[k] = Object.assign({}, o[k] || BASE[k]); }); ALL = m;
    ['d', 'r'].forEach(function (t) { var n = 0; Object.keys(m).forEach(function (k) { if (k[0] === t) m[k].n = ++n; }); }); }
  load();
  function save(r, id) { var o = mine(), now = new Date(); id = id || (r.st === 'Draft' ? 'dn' : 'rn') + now.getTime(); var old = ALL[id]; r.id = id; r.d = old ? old.d : day(now) + ', ' + ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2); r.ts = old ? old.ts : iso(now); r.opt = r.optIso.map(function (x) { return x ? day(new Date(x + 'T12:00')) : ''; }); o[id] = r; keep(o); return id; }
  function del(id) { var o = mine(); if (BASE[id]) o[id] = null; else delete o[id]; keep(o); }
  /* J74 C-167: the Course list follows the sector. Names are the ones already in this prototype; which sector gets which is ours until the client sends the list. */
  var A = 'First Aid at Work (3 days)', E = 'Emergency First Aid (1 day)', H = 'Moving and Handling (practical)', M = 'Medication Competency', F = 'Fire Marshal', B = 'Basic Life Support', SA = 'Safeguarding Adults Level 2', SC = 'Safeguarding Children Level 2', P = 'Paediatric First Aid', PB = 'Positive Behaviour Support', IC = 'Infection Prevention and Control', CR = 'Conflict Resolution', LW = 'Lone Working', DM = 'Dementia Awareness', FP = 'Falls Prevention', AU = 'Autism Awareness';
  var BY = { 'Adult Care': [A, E, B, H, M, F, SA, DM, FP], 'Adult Social Worker': [E, SA, CR, LW, DM], 'Childminders': [P, E, F, SC], 'Children Services': [P, E, SC, PB, CR, LW], 'Children’s Home': [P, E, M, F, SC, PB, CR], 'Children’s Social Worker': [E, SC, CR, LW], 'Dentists': [B, E, F, IC, SA, SC], 'Early Years': [P, E, F, SC, AU], 'Education': [A, E, P, F, SC, PB, AU], 'Employment Support': [E, SA, CR, LW], 'Family Assessment Centre': [P, E, SC, CR], 'Foster Care': [P, E, M, SC, PB, AU], 'General': [A, E, B, F, H, CR, LW], 'General Practice': [B, E, F, IC, SA, SC, CR], 'Housing': [A, E, F, CR, LW, SA], 'Leadership & Management': [A, E, F, CR], 'Leaving Care': [E, M, SC, PB, LW], 'Nannies': [P, E, SC], 'Nursing': [B, A, H, M, F, IC, SA, FP], 'Opticians': [B, E, F, IC, SA], 'Parental': [P, E, SC], 'Pharmacist': [B, E, F, IC, M, SA], 'Social Worker Children': [E, SC, CR, LW, PB], 'Special Needs': [P, E, H, M, SC, PB, AU], 'Well-being': [E, A, CR, LW], 'Workplace Professionals': [A, E, F, H, CR, LW], 'Young People': [E, P, SC, PB, CR] };

  /* J69: saved templates: the list and the form read the same ones */
  var TPL = [['Quarterly first aid · Leeds', 'First Aid at Work', 12, 0], ['New starters M&H', 'Moving and Handling', 8, 1], ['Nurses medication', 'Medication Competency', 6, 2], ['Fire marshals', 'Fire Marshal', 10, 3], ['BLS refresher', 'Basic Life Support', 12, 4], ['Night team M&H', 'Moving and Handling', 5, 1], ['Bradford first aid', 'Emergency First Aid', 9, -1]];
  function tpl(i) { var t = TPL[i]; if (!t) return null; var r = ALL['r' + (i + 1)], v = i % 3 === 1, p = PL[i === 6 ? 1 : 0]; return Object.assign({}, r, { tpl: t[0], name: ME ? ME.name : '', comp: ME && ME.key !== 'company' ? '' : ME ? ME.org : r.comp, c: t[1], cf: t[3] < 0 ? t[1] : CS[t[3]][1], l: t[2], ty: v ? 'Virtual' : 'Face to Face', optIso: ['', '', ''], addr: v ? '' : p[0], region: p[1], town: p[2] }); }
  return { save: save, del: del, courses: function (s) { return BY[s] || []; }, TPL: TPL, tpl: tpl, list: function (dr) { return Object.keys(ALL).filter(function (k) { return (k[0] === 'd') === !!dr; }).map(function (k) { return ALL[k]; }); }, get: function (id) { return ALL[id]; }, canEdit: function (r) { return /Draft|Change Request|Requested|Accepted/.test(r.st); } };
})();
