/* AI Training Assistant (Neil 25 Dec): panel at the bottom of the home page and pricing/ (Neil 26 Dec).
   - Matches what the visitor types, and the words inside an uploaded document, to our real courses (training/courses.js, loaded on first use).
   - Documents are read in the visitor's own browser; nothing is uploaded or saved.
   - No match: saves a course request (vthCourseReqs) for the admin, same as the search on training/. */
(function () {
  'use strict';
  var d = document, form = d.getElementById('aiaForm'); if (!form) return;
  var ROOT = form.getAttribute('data-root') || '';   /* '' on the home page, '../' on pricing/ */
  var $ = function (id) { return d.getElementById(id); };
  var inp = $('aiaIn'), file = $('aiaFile'), drop = $('aiaDrop'), chip = $('aiaChip'), out = $('aiaOut'), go = $('aiaGo');
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ico = function (n) { return '<svg aria-hidden="true"><use href="#' + n + '"/></svg>'; };
  var MAX = 10 * 1024 * 1024, doc = null, run = 0;
  var URGENT = /safeguarding (concern|issue|worry)|abuse|neglect|self[- ]?harm|suicid|danger|emergency|at risk|allegation|disclos|unsafe|assault|attack|grooming|exploit|\bhit(s|ting)?\b|\bhurt|\bharm|beat(s|en|ing)? (me|him|her|them|up)|kick(ed|s|ing)|punch|bruis|scared|afraid|missing (child|person|young)/i;

  var LEARN = /training|course|session|workshop|refresher|awareness|learn/i;   /* asking for training, not reporting a concern */

  /* what people ask for -> what our course titles say */
  var TOPICS = [
    ['Compliance', /complian|mandatory|inspection|ofsted|\bcqc\b/i, /compliance|family approach to safeguarding|fire safety/i],
    ['Safeguarding', /safeguard|abuse|neglect|child protection|grooming|vulnerab|witchcraft/i, /safeguard|abuse|vulnerab/i],
    ['First aid and accidents', /first[- ]aid|cpr|resus|epipen|anaphyl|accident|incident|injur(y|ies) at/i, /first aid|accidents and incidents/i],
    ['De-escalation', /de-?escalat|aggress|challenging behaviou?r|violen|\bhit(s|ting)?\b|attack|kick|punch|restrain|conflict|angry/i, /de-escalation/i],
    ['ADHD and autism', /adhd|autis|asd\b|neurodiver|send\b|additional needs|special needs/i, /adhd|autis|attention deficit/i],
    ['Dyslexia and dyspraxia', /dyslex|dysprax/i, /dyslex/i],
    ['Data protection', /gdpr|data protection|data privacy|confidential|information governance/i, /gdpr|data protection|data privacy/i],
    ['Food safety', /food|kitchen|catering|allergen/i, /food safety/i],
    ['Fire safety', /\bfire\b|evacuat/i, /fire safety/i],
    ['Alcohol and addiction', /alcohol|addict|drink problem|substance/i, /alcohol|addict/i],
    ['Communication', /communicat|listening|accessible info/i, /listening|accessible information/i],
    ['Brain injury', /brain injur/i, /brain injur/i],
    ['Bullying', /bully/i, /bullying/i],
    ['Mental health', /mental health|anxi|depress/i, /anxiety|depression/i],
    ['Bereavement', /bereave|grief|loss of a/i, /bereavement/i],
    ['Eating disorders', /eating disorder|anorex|bulimi/i, /eating disorder/i],
    ['AI at work', /\bai\b|artificial intell|chatgpt/i, /\bai\b/i],
    ['Sustainability', /sustainab|green workplace|recycl|environmental/i, /sustainable/i],
    ['Teaching and learning', /differentiat|lesson plan|science strand|active learning/i, /differentiated|science strand|active learning/i],
    ['Activities and craft', /\bcraft|activity ideas/i, /\bcraft/i]
  ];
  var SECTS = [['adult-care', /adult care|care home|elderly|older people|domiciliary|adults? social/i], ['childminders', /childmind/i], ['children-services', /children.?s? services/i],
    ['childrens-home', /children.?s home|residential child/i], ['early-years', /early years|nurser(y|ies)|pre-?school|toddler|eyfs/i], ['education', /school|teacher|pupil|classroom|education|college/i],
    ['foster-care', /foster/i], ['leaving-care', /leaving care|care leaver/i], ['social-work', /social work/i]];
  var NICHE = /witchcraft|belief/i;
  var STOP = /^(a|an|the|and|or|of|on|in|for|to|with|about|i|we|my|our|me|us|is|are|at|it|be|this|that|have|has|need|needs|want|looking|find|some|any|new|office|support|session|sessions|course|courses|training|train|staff|team|teams|learn|learning|skills|level|please|help|how|can|you|your|adult|child|children|young|person|people|care|work|working|free|well|being|know|awareness|online|virtual|venue|get|getting|keep|keeps|health|mental|school|schools|most|out|who|they|them|she|her|him|his|its|was|were|been|told|about|being|not|but|all|more|make|give|using|use|help|home|house|plan|day|year|years|guide|social|professional|practical|key|primary|secondary)$/;
  function words(q) {
    return q.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2 && !STOP.test(w); })
      .map(function (w) { return w.length > 4 ? w.replace(/(ing|s)$/, '') : w; });
  }

  /* ---- loading ---- */
  var got = {};
  function script(src) {
    return got[src] = got[src] || new Promise(function (ok, no) {
      var s = d.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { delete got[src]; s.remove(); no(new Error('load')); }; d.head.appendChild(s);
    });
  }
  var ALL = null;
  function courses() {
    return script(ROOT + 'training/courses.js').then(function () {
      if (ALL) return ALL;
      var seen = {}; ALL = [];
      Object.keys(window.VTH_COURSES).forEach(function (k) {
        window.VTH_COURSES[k].courses.forEach(function (c) {
          var key = c.title.toLowerCase(), had = seen[key];
          if (had) { if (had.slugs.indexOf(k) < 0) had.slugs.push(k); return; }
          var o = { c: c, slugs: [k], shared: k.charAt(0) === '_', tw: words(c.title) }; seen[key] = o; ALL.push(o);
        });
      });
      return ALL;
    });
  }

  /* ---- reading a document ---- */
  var CDN = 'https://cdn.jsdelivr.net/npm/';
  function plain(buf) {   /* old .doc / .xls / .ppt: pick the readable text out of the file */
    var u = new Uint8Array(buf), a = '', b = '', i;
    for (i = 0; i < u.length && i < 3e6; i++) a += u[i] > 31 && u[i] < 127 ? String.fromCharCode(u[i]) : '\n';
    for (i = 0; i + 1 < u.length && i < 3e6; i += 2) b += u[i + 1] === 0 && u[i] > 31 && u[i] < 127 ? String.fromCharCode(u[i]) : '\n';
    return (a + '\n' + b).split(/\n+/).filter(function (x) { return x.length > 5 && /[a-z]{3}/i.test(x); }).join(' ');
  }
  function readDoc(f) {
    var ext = (f.name.split('.').pop() || '').toLowerCase();
    return f.arrayBuffer().then(function (buf) {
      if (ext === 'pdf') return script(CDN + 'pdfjs-dist@3.11.174/build/pdf.min.js').then(function () {
        var P = window.pdfjsLib; P.GlobalWorkerOptions.workerSrc = CDN + 'pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        return P.getDocument({ data: buf, isEvalSupported: false }).promise;
      }).then(function (pdf) {
        var ps = []; for (var i = 1; i <= Math.min(pdf.numPages, 40); i++) ps.push(pdf.getPage(i).then(function (p) { return p.getTextContent(); }).then(function (t) { return t.items.map(function (x) { return x.str; }).join(' '); }));
        return Promise.all(ps).then(function (a) { return a.join(' '); });
      });
      if (/x$/.test(ext)) return script(CDN + 'fflate@0.8.2/umd/index.js').then(function () {
        var z = window.fflate.unzipSync(new Uint8Array(buf), { filter: function (e) { return e.originalSize < 2e7 && /^(word\/document|xl\/sharedStrings|xl\/worksheets\/sheet\d+|ppt\/slides\/slide\d+)\.xml$/.test(e.name); } });
        return Object.keys(z).map(function (k) { return window.fflate.strFromU8(z[k]).replace(/<\/(w:p|a:p|si|row)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&'); }).join(' ');
      });
      return plain(buf);
    });
  }
  function note(t) { out.hidden = false; out.innerHTML = '<p class="aia__note">' + t + '</p>'; }
  function setFile(f) {
    if (!f) return;
    if (!/\.(pdf|docx?|xlsx?|pptx?)$/i.test(f.name)) { note('We can read PDF, Word, Excel and PowerPoint files. Please choose one of those.'); return; }
    if (f.size > MAX) { note('That file is over 10 MB. Please choose a smaller one.'); return; }
    doc = f; run++; busy(false); out.hidden = true; out.innerHTML = '';
    chip.hidden = false; chip.querySelector('b').textContent = f.name; drop.hidden = true;
  }
  function clearFile(focus) { doc = null; run++; busy(false); file.value = ''; chip.hidden = true; drop.hidden = false; out.hidden = true; out.innerHTML = ''; if (focus) file.focus(); }
  function busy(on) { go.disabled = on; form.classList.toggle('is-busy', on); go.querySelector('span').textContent = on ? 'Finding your training…' : 'Get AI recommendation'; }

  /* ---- matching ---- */
  function find(typed, text) {
    var both = typed + ' ' + text, sect = null, topics = [], tw = words(typed);
    SECTS.some(function (s) { if (s[1].test(typed)) { sect = s[0]; return true; } return false; });
    if (!sect) { var best = 0; SECTS.forEach(function (s) { var n = (text.match(new RegExp(s[1].source, 'gi')) || []).length; if (n > best) { best = n; sect = s[0]; } }); }
    TOPICS.forEach(function (t) {
      var n = (both.match(new RegExp(t[1].source, 'gi')) || []).length; if (t[1].test(typed)) n += 50;
      if (n) topics.push({ name: t[0], re: t[2], n: n });
    });
    topics.sort(function (a, b) { return b.n - a.n; }); topics = topics.slice(0, 3);
    var hits = ALL.map(function (o) {
      var s = 0, ti = -1;
      topics.some(function (t, i) { if (t.re.test(o.c.title)) { s += 10 - i * 2; ti = i; return true; } return false; });
      tw.forEach(function (w) { if (o.tw.indexOf(w) > -1) s += 6; });
      if (s && /safeguard/i.test(o.c.title) && /safeguard/i.test(both)) s += 2;
      if (s && NICHE.test(o.c.title) && !NICHE.test(both)) s -= 6;   /* general courses before very specific ones */
      if (s && /young person/i.test(o.c.title) && !/young|child|teen|pupil|student/i.test(both)) s -= 4;
      if (s && sect) s += o.slugs.indexOf(sect) > -1 ? 5 : o.shared ? 1 : 0;
      return { o: o, s: s, ti: ti };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    if (!hits.length && sect) hits = ALL.filter(function (o) { return o.slugs.indexOf(sect) > -1; }).map(function (o) { return { o: o, s: 1, ti: -1 }; });   /* only a sector named: its own courses */
    /* one course per topic first, so a plan with several needs is covered */
    var pick = [];
    topics.forEach(function (t, i) { var h = hits.filter(function (x) { return x.ti === i; })[0]; if (h) pick.push(h); });
    hits.forEach(function (h) { if (pick.length < 3 && pick.indexOf(h) < 0) pick.push(h); });
    return { list: pick.slice(0, 3).map(function (h) { return h.o; }), topics: topics.map(function (t) { return t.name; }), sect: sect };
  }
  function saveReq(q, sectName) {
    try {
      var K = 'vthCourseReqs', r = JSON.parse(localStorage.getItem(K) || '[]') || [];
      if (r.some(function (x) { return x.q.toLowerCase() === q.toLowerCase() && Date.now() - new Date(x.at) < 864e5; })) return true;
      var u = (window.VTH_SESSION && window.VTH_SESSION.user) || {};
      r.push({ id: 'R' + Date.now().toString(36).toUpperCase(), q: q, who: u.first ? (u.first + ' ' + (u.last || '')).trim() : 'Visitor', email: u.email || '', sector: sectName || 'All sectors', at: new Date().toISOString(), status: 'New' });
      localStorage.setItem(K, JSON.stringify(r)); return true;
    } catch (e) { return false; }
  }

  /* ---- result ---- */
  function sector(slug) { return (window.VTH_SECTORS || []).filter(function (x) { return x.slug === slug; })[0]; }
  function show(typed, text, name) {
    var sos = URGENT.test(typed) && !LEARN.test(typed);
    var r = find(typed, text), s = r.sect && sector(r.sect), both = typed + ' ' + text, h = '';
    if (sos) h += '<p class="aia__sos"><b>If anyone is in immediate danger, call 999.</b> To talk to our team about a concern, <button type="button" data-chat>open live chat</button>.</p>';
    if (r.list.length) {
      h += '<h3 tabindex="-1">Our recommendation</h3><p class="aia__why">' +
        (name ? 'From <b>' + esc(name) + '</b>' + (r.topics.length ? ' we picked out <b>' + r.topics.map(esc).join(', ') + '</b>.' : '.') : 'The closest courses to “' + esc(typed) + '”.') + '</p>' +
        '<ul class="aia__list">' + r.list.map(function (o) {
          var c = o.c, sc = o.shared ? c.pill || 'All sectors' : (sector(r.sect && o.slugs.indexOf(r.sect) > -1 ? r.sect : o.slugs[0]) || {}).name;
          return '<li><a href="' + ROOT + 'training/?q=' + encodeURIComponent(c.title.slice(0, 80)) + '#catalogue"><small>' + esc(sc || '') + '</small><b>' + esc(c.title) + '</b><span>' +
            [c.level, c.minutes ? c.minutes + ' mins' : '', c.price].filter(Boolean).map(esc).join(' · ') + '</span><i>View course ' + ico('i-arrow') + '</i></a></li>';
        }).join('') + '</ul>';
    } else if (sos) {   /* a concern is never saved as a course request */
      h += '<h3 tabindex="-1">Please speak to a person</h3><p class="aia__why">This assistant only recommends training and doesn’t report concerns.</p>';
    } else {
      var saved = typed && saveReq(typed, s && s.name);
      h += '<h3 tabindex="-1">We don’t have an exact match yet</h3><p class="aia__why">' +
        (saved ? 'We’ve passed “' + esc(typed) + '” to our team as a course request. ' : name ? 'We read <b>' + esc(name) + '</b> but couldn’t match it to a course. Add a few words about what you need. ' : '') +
        'You can also browse all training or ask us in live chat.</p>';
    }
    var venue = /venue|face[- ]to[- ]face|in person|on[- ]site|session|workshop|team|group|whole staff/i.test(both);
    h += '<div class="aia__next">' + (s ? '<a class="btn btn--white btn--sm" href="' + ROOT + 'sector/?s=' + s.slug + '">See ' + esc(s.name) + ' training</a>' : '<a class="btn btn--white btn--sm" href="' + ROOT + 'training/">Browse all training</a>') +
      (venue ? '<a class="btn btn--primary btn--sm" href="' + ROOT + 'face-to-face/#book">Book a team session</a>' : '') +
      '<button type="button" class="btn btn--outline-light btn--sm" data-chat>Ask our team</button></div>';
    out.innerHTML = h; out.hidden = false;
    var t = out.querySelector('h3'); if (t) t.focus({ preventScroll: true });
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();   /* before the scroll: a refresh would stop it */
    var b = out.getBoundingClientRect(); if (b.bottom > innerHeight || b.top < 90) window.scrollBy({ top: Math.min(b.bottom - innerHeight + 24, b.top - 100), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var typed = inp.value.replace(/\s+/g, ' ').trim(), f = doc, me = ++run;
    if (!typed && !f) { note('Tell us what you need, for example “safeguarding for our nursery team”, or upload a document.'); inp.focus(); return; }
    if (!f && !words(typed).length && !TOPICS.concat(SECTS).some(function (t) { return t[1].test(typed); })) { note('Add a little more detail, for example the subject or who it is for.'); inp.focus(); return; }
    busy(true);
    Promise.all([courses(), f ? readDoc(f).catch(function (err) { return { bad: err && err.message === 'load' ? 'net' : 'file' }; }) : '']).then(function (a) {
      if (me !== run) return; busy(false);
      var t = a[1];
      if (f && (t.bad || !/[a-z]{3}/i.test(t))) {
        if (!typed) { note(t.bad === 'net' ? 'We couldn’t open the document just now. Check your connection and try again.' : 'We couldn’t find any text in that document. It may be a scan or password protected. Type what you need instead.'); return; }
        show(typed, '', '');
        out.insertAdjacentHTML('afterbegin', '<p class="aia__note">We couldn’t read ' + esc(f.name) + ', so this is based on what you typed.</p>'); return;
      }
      show(typed, f ? t : '', f ? f.name : '');
    }).catch(function () { if (me !== run) return; busy(false); note('Something went wrong. Check your connection and try again, or <button type="button" data-chat>ask us in live chat</button>.'); });
  });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!go.disabled) form.requestSubmit(); } });
  file.addEventListener('change', function () { setFile(file.files[0]); file.value = ''; });
  chip.querySelector('button').addEventListener('click', function () { clearFile(true); });
  var box = form.closest('.aia');
  ['dragenter', 'dragover'].forEach(function (n) { box.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('is-over'); }); });
  ['dragleave', 'drop'].forEach(function (n) { box.addEventListener(n, function (e) { e.preventDefault(); drop.classList.remove('is-over'); }); });
  box.addEventListener('drop', function (e) { setFile(e.dataTransfer.files[0]); });
})();
