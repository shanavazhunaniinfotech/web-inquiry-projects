/* Book A Trainer home page prototypes: shared behaviour. Nothing here is sent or stored. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var letters = function (s) { return String(s || '').replace(/[^A-Za-zÀ-ɏ]/g, '').length; };
  var sv = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    x: sv('<path d="M6 6l12 12M18 6 6 18"/>'), arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'), check: sv('<path d="m5 12 5 5 9-10"/>'),
    chat: sv('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'), send: sv('<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>'),
    pin: sv('<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'), cal: sv('<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'), plus: sv('<path d="M12 5v14M5 12h14"/>'), gift: sv('<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12M12 9C9 9 7 8 7 6a2 2 0 0 1 4 0c0 1 1 3 1 3s1-2 1-3a2 2 0 0 1 4 0c0 2-2 3-5 3z"/>'),
    screen: sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>')
  };
  var CREDIT = 20;
  // photos are found next to this script, so pages in deeper folders (v2/find-training/) work too
  var IMG = (function () { var c = document.currentScript; return c && c.src ? c.src.replace(/script\.js(\?.*)?$/, '') + 'img/' : '../img/'; })();
  var gbp = function (n) { return '£' + Number(n).toLocaleString('en-GB'); };
  var cr = function (n) { return n + (n === 1 ? ' credit' : ' credits'); };

  /* ---------- example sessions ---------- */
  // title, sector, format, town, days from today, hours, places left, credits per place, photo
  var S = [
    ['Safeguarding Adults, Level 2', 'Adult care', 'At venue', 'Leeds', 16, 4, 6, 3, '7551617'],
    ['Paediatric First Aid', 'Early years', 'At venue', 'Manchester', 19, 6, 5, 4, '8613088'],
    ['Moving and Handling People', 'Adult care', 'At venue', 'Birmingham', 21, 4, 8, 3, 'carers-assisting'],
    ['Therapeutic Parenting', 'Children’s homes', 'Virtual', 'Online', 22, 2, 12, 2, '3769981'],
    ['Emergency First Aid at Work', 'Health & safety', 'At venue', 'Bristol', 23, 6, 7, 4, 'cpr-workshop'],
    ['Autism Awareness', 'Education', 'Virtual', 'Online', 24, 2, 15, 1, '5212345'],
    ['Medication Awareness', 'Adult care', 'Virtual', 'Online', 26, 2, 14, 2, '7551646'],
    ['Designated Safeguarding Lead', 'Education', 'At venue', 'London', 28, 6, 4, 5, '8199166'],
    ['Restorative Practice', 'Children’s homes', 'At venue', 'Sheffield', 29, 4, 9, 3, '7743259'],
    ['Fire Safety Awareness', 'Health & safety', 'Virtual', 'Online', 30, 1, 20, 1, '8761334'],
    ['Dementia Care in Practice', 'Adult care', 'At venue', 'Newcastle', 31, 4, 6, 3, '3768131'],
    ['Early Speech and Language', 'Early years', 'Virtual', 'Online', 33, 2, 11, 2, '8613100'],
    ['Behaviour Support in Class', 'Education', 'At venue', 'Nottingham', 34, 4, 8, 3, '5212336'],
    ['Child Exploitation Awareness', 'Children’s homes', 'Virtual', 'Online', 35, 2, 16, 2, '4260325'],
    ['Infection Prevention and Control', 'Adult care', 'Virtual', 'Online', 36, 2, 18, 1, '6129507'],
    ['Basic Life Support', 'Health & safety', 'At venue', 'Liverpool', 37, 2, 10, 2, 'cpr-practice'],
    ['Safer Sleep and Welfare', 'Early years', 'Virtual', 'Online', 38, 1, 13, 1, '8613320'],
    ['Mental Health First Response', 'Education', 'At venue', 'Cardiff', 40, 6, 5, 4, '8199562'],
    ['Managing Difficult Conversations', 'Children’s homes', 'At venue', 'Leeds', 41, 4, 7, 3, '3184338'],
    ['Risk Assessment Essentials', 'Health & safety', 'Virtual', 'Online', 42, 2, 17, 2, '7868982'],
    ['End of Life Care', 'Adult care', 'At venue', 'Glasgow', 43, 4, 6, 3, '37894674'],
    ['Outdoor Learning for Under Fives', 'Early years', 'At venue', 'York', 44, 4, 9, 3, '8613316'],
    ['Supporting Learners with SEND', 'Education', 'Virtual', 'Online', 45, 2, 12, 2, 'trainer-class'],
    ['Manual Handling of Loads', 'Health & safety', 'At venue', 'Derby', 47, 2, 10, 2, '7868971']
  ].map(function (a, i) {
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + a[4]); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
    return { id: i, t: a[0], sec: a[1], fmt: a[2], town: a[3], date: d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/London' }), hrs: a[5], left: a[6], c: a[7], img: IMG + a[8] + '-m.jpg' };
  });
  var SECTORS = ['Adult care', 'Children’s homes', 'Early years', 'Education', 'Health & safety'];
  var KEYS = [
    [/safeguard|protect/i, [0, 7, 13]], [/first aid|cpr|life support|resus/i, [1, 4, 15]], [/moving|handling|lift|hoist/i, [2, 23]], [/medic|drug/i, [6]], [/autis|send|special|adhd|neuro/i, [5, 22, 12]],
    [/dementia|alzheimer/i, [10, 20]], [/fire/i, [9]], [/infection|hygiene|clean/i, [14]], [/behav|conflict|challeng|difficult|restrain/i, [12, 8, 18]], [/mental|stress|wellbeing/i, [17]], [/end of life|palliative/i, [20]],
    [/parent|foster|attach/i, [3, 8]], [/exploit|online safety/i, [13]], [/risk|health and safety|h&s/i, [19, 9]], [/nurser|early years|toddler|baby|babies/i, [1, 11, 16]], [/school|teach|pupil|class/i, [7, 5, 12]], [/children.?s home|residential/i, [3, 8, 13]], [/care home|carer|adult|support worker/i, [0, 2, 6]]
  ];
  function matchText(q) {
    var ids = [];
    KEYS.forEach(function (k) { if (k[0].test(q)) k[1].forEach(function (i) { if (ids.indexOf(i) < 0) ids.push(i); }); });
    var town = S.map(function (s) { return s.town; }).filter(function (t) { return t !== 'Online' && new RegExp('\\b' + t + '\\b', 'i').test(q); })[0];
    if (town) ids.sort(function (a, b) { return (S[b].town === town) - (S[a].town === town); });
    return { ids: ids, town: town };
  }

  /* ---------- pop-ups ---------- */
  var ov, lastFocus;
  function modal(title, body, wide) {
    closeModal(true); closeChat(true); closeBasket(true); closeMenus(); lastFocus = document.activeElement;
    ov = document.createElement('div'); ov.className = 'b-ov'; ov.id = 'b-ov';
    ov.innerHTML = '<div class="b-modal' + (wide ? ' wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="b-mh"><h3>' + esc(title) + '</h3><button type="button" class="b-x" data-close aria-label="Close">' + IC.x + '</button></div><div class="b-mb">' + body + '</div></div>';
    document.body.appendChild(ov); document.documentElement.classList.add('b-lock');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) closeModal(); });
    var f = $('input,select,textarea,.b-mb button', ov) || $('.b-x', ov); setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) { } }, 30);
    return $('.b-mb', ov);
  }
  function closeModal(quiet) { if (!ov) return; ov.remove(); ov = null; document.documentElement.classList.remove('b-lock'); if (!quiet && lastFocus) try { lastFocus.focus({ preventScroll: true }); } catch (e) { } }
  function trap(e, box) { var f = $$('button,a[href],input,select,textarea', box).filter(function (x) { return x.getClientRects().length && !x.disabled; }); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
  var tt;
  function toast(t) { var x = $('.b-toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'b-toast' })); x.setAttribute('role', 'status'); x.textContent = t; x.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { x.classList.remove('on'); }, 2800); }
  function err(f, msg, el) { var p = $('.b-err', f); if (!p) { p = document.createElement('p'); p.className = 'b-err'; p.setAttribute('role', 'alert'); f.appendChild(p); } $$('[aria-invalid]', f).forEach(function (i) { i.removeAttribute('aria-invalid'); }); p.textContent = msg; p.hidden = !msg; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } }
  function okBox(h, p, extra) { return '<div class="b-ok">' + IC.check + '<h4>' + esc(h) + '</h4><p>' + p + '</p><p class="b-sm">Prototype: nothing has been sent or stored.</p><div class="b-row">' + (extra || '') + '<button type="button" class="b-btn ghost" data-close>Close</button></div></div>'; }

  /* ---------- office hours + chat ---------- */
  function uk() { var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); return !/Sat|Sun/.test(p.weekday) && +p.hour >= 9 && +p.hour < 17; }
  var HOURS = 'Monday to Friday, 9am to 5pm (UK time). Closed at weekends and on UK bank holidays.';
  function hoursLine() { return uk() ? 'Our team is available now (Monday to Friday, 9am to 5pm).' : 'Our team is offline right now. We’re here Monday to Friday, 9am to 5pm (UK time), and we’ll reply then.'; }
  var URGENT = /locked out|can.?t (log|sign) ?in|(site|app|platform)\s*(is )?down|data (breach|leak)|safeguard(ing)? (concern|issue|worry)|abuse|self.?harm|in danger|at risk|missing child|emergency|urgent|today|tomorrow|trainer (hasn.?t|didn.?t|not) (arrived|turn)/i;
  var DANGER = /abuse|self.?harm|in danger|at risk|missing child|emergency|safeguard/i;
  var TOPICS = ['Find training', 'Find a trainer', 'Become a trainer', 'Credits and plans', 'A booking I have', 'Technical help'];
  var ASK = { 'Find training': 'What training do you need, and how many people is it for?', 'Find a trainer': 'What subject should the trainer cover, and is it at your venue or online?', 'Become a trainer': 'Great. Which subjects and sectors do you train in?', 'Credits and plans': '1 credit is £20 and covers places and extra listings. What would you like to know?', 'A booking I have': 'Which session is it, and what do you need to change?', 'Technical help': 'Sorry about that. What’s going wrong, and on which page?' };
  var C = { step: 'topic', d: {} };
  // v2: answer from the shared FAQ list (window.BAT.FAQ, v2/common.js) before handing over to the team
  // Strict: an FAQ answer needs the same question, or that FAQ's distinctive words (BAT.FAQ[i][3]).
  // Common words (training, trainer, session, book, team) never match on their own. After a request
  // topic (Find training, Find a trainer, A booking I have, Technical help) only a clear question can.
  var REQ = ['Find training', 'Find a trainer', 'A booking I have', 'Technical help'];
  var ISQ = /\?\s*$|^(what|whats|how|can|could|do|does|is|are|who|when|where|why|will|would|should|which)\b/i;
  function norm(x) { return String(x).toLowerCase().replace(/[\u2019']/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function faqMatch(x, strict) {
    var F = window.BAT && window.BAT.FAQ; if (!F) return null;
    var n = norm(x), t = String(x).toLowerCase().replace(/\u2019/g, "'"), hit = [];
    for (var i = 0; i < F.length; i++) if (norm(F[i][1]) === n) return F[i];
    if (strict && !ISQ.test(String(x).trim())) return null;
    F.forEach(function (f) { if (f[3] && f[3].test(t)) hit.push(f); });
    return hit.length === 1 ? hit[0] : null;
  }
  function buildChat() {
    var l = document.createElement('button'); l.type = 'button'; l.className = 'b-launch'; l.setAttribute('aria-label', 'Open live chat'); l.innerHTML = IC.chat + '<i></i>';
    var p = document.createElement('section'); p.className = 'b-chat'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Live chat');
    p.innerHTML = '<header><img src="' + IMG + 'logo-mark-gold.svg" alt="" width="34" height="34"><div><b>Book A Trainer</b><small></small></div><button type="button" class="b-x" aria-label="Close chat">' + IC.x + '</button></header><div class="msgs" aria-live="polite"></div><div class="chips"></div><form><label class="vh" for="b-ci">Type your message</label><textarea id="b-ci" rows="1" placeholder="Type your message…"></textarea><button type="submit" aria-label="Send">' + IC.send + '</button></form><p>Prototype chat: messages are not sent or stored.</p>';
    document.body.appendChild(l); document.body.appendChild(p); C.l = l; C.p = p; C.m = $('.msgs', p); C.c = $('.chips', p); C.t = $('textarea', p);
    l.addEventListener('click', function () { openChat(); }); $('.b-x', p).addEventListener('click', function () { closeChat(); });
    $('form', p).addEventListener('submit', function (e) { e.preventDefault(); say(C.t.value); });
    C.t.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); say(C.t.value); } });
    C.c.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) say(b.textContent); });
  }
  function bub(t, w) { var d = document.createElement('div'); d.className = 'm ' + w; d.innerHTML = t; C.m.appendChild(d); C.m.scrollTop = 1e6; }
  function chips(l) { C.c.innerHTML = (l || []).map(function (x) { return '<button type="button">' + esc(x) + '</button>'; }).join(''); C.m.scrollTop = 1e6; }
  function bot(t, l) { C.busy = true; chips(); bub('<i></i><i></i><i></i>', 'b ty'); setTimeout(function () { $('.ty', C.m).remove(); bub(t, 'b'); C.busy = false; chips(l); }, 500); }
  function say(x) {
    x = String(x || '').trim(); if (!x || C.busy) return; bub(esc(x), 'u'); C.t.value = ''; var s = C.step, d = C.d;
    if ((s === 'topic' || s === 'detail') && URGENT.test(x) && !d.urgent) { d.urgent = true; C.step = 'name'; return bot('<b class="flag">Priority</b> This sounds urgent, so I’ve marked it for the team to see first. ' + (DANGER.test(x) ? '<b>If anyone is in immediate danger, call 999 now.</b> ' : '') + esc(hoursLine()) + '<br>What’s your name?'); }
    if (s === 'topic' || s === 'detail' || s === 'faq' || s === 'done') {
      if (s === 'faq' && /^that answers it$/i.test(x)) { C.step = 'topic'; return bot('Good. Ask me anything else, or pick a topic.', TOPICS); }
      if (s === 'faq' && /^talk to the team$/i.test(x)) { C.step = 'name'; return bot('Of course. ' + esc(hoursLine()) + '<br>What’s your name?'); }
      var f = TOPICS.indexOf(x) < 0 && !/^start again$/i.test(x) && faqMatch(x, s === 'detail' && REQ.indexOf(d.topic) > -1); if (f) { C.step = 'faq'; return bot(esc(f[2]) + '<br><small>From our FAQs: “' + esc(f[1]) + '”</small>', ['That answers it', 'Talk to the team']); }
      if (s === 'faq') s = C.step = 'detail';
    }
    if (s === 'topic') { d.topic = x; C.step = 'detail'; return bot(ASK[x] || 'Thanks. Could you tell me a little more?'); }
    if (s === 'detail') { C.step = 'name'; return bot((REQ.indexOf(d.topic) > -1 ? 'Thanks. I’ll pass this to the team so they can sort it out with you. ' : window.BAT && window.BAT.FAQ ? 'I couldn’t find that in our FAQs, so I’ll pass it to the team. ' : 'Thanks. ') + 'What’s your name?'); }
    if (s === 'name') { if (letters(x) < 2) return bot('Please type your name using letters.'); d.name = x; C.step = 'email'; return bot('And the best email address for you?'); }
    if (s === 'email') { if (!EMAIL.test(x)) return bot('That email doesn’t look right. Could you check it?'); C.step = 'phone'; return bot('Would you like a call back? Leave a UK phone number, or type “skip”.', ['Skip']); }
    if (s === 'phone') { var n = x.replace(/\D/g, '').length; if (!/^skip$/i.test(x) && (n < 10 || n > 13)) return bot('Please enter a UK phone number (10 to 13 digits), or type “skip”.', ['Skip']); C.step = 'done'; return bot('Thanks, ' + esc(d.name.split(/\s+/)[0]) + '. ' + (d.urgent ? 'Your message is marked <b>priority</b>. ' : '') + 'The team will reply by email. ' + esc(hoursLine()) + '<br><small>Prototype: nothing has been sent.</small>', ['Start again']); }
    if (/start again/i.test(x)) { C.step = 'topic'; C.d = {}; return bot('What can we help you with?', TOPICS); }
    bot('Thanks, I’ve added that to your message.', ['Start again']);
  }
  function openChat(pre) {
    closeModal(true); closeBasket(true); closeMenus(); C.p.hidden = false; C.l.classList.add('hide'); document.documentElement.classList.add('b-chatting');
    $('small', C.p).innerHTML = '<i class="' + (uk() ? 'on' : '') + '"></i>' + (uk() ? 'Team available now' : 'Team offline · back Mon–Fri 9am–5pm');
    if (!C.m.children.length) { bub('Hi, I can help you find training, find a trainer or pass you to the team.', 'b'); bub('<b>Office hours:</b> ' + HOURS, 'b h'); if (!pre) chips(TOPICS); }
    if (pre && C.step === 'topic') say(pre); setTimeout(function () { C.t.focus({ preventScroll: true }); }, 30);
  }
  function closeChat(q) { if (!C.p || C.p.hidden) return; C.p.hidden = true; C.l.classList.remove('hide'); document.documentElement.classList.remove('b-chatting'); if (!q) C.l.focus({ preventScroll: true }); }

  /* ---------- booking basket ---------- */
  var B = [], bk;
  // v2 keeps the basket (and gift choices) for 7 days in the bat_basket cookie. window.BAT comes from v2/common.js; v1, v3 and v4 don't load it, so they keep the basket in memory as before.
  var KEEP = window.BAT && window.BAT.store;
  function loadB() { var v = KEEP ? KEEP.get('bat_basket') : null; return Array.isArray(v) ? v.filter(function (x) { return x && S[x.id] && x.n > 0; }).map(function (x) { return { id: x.id, n: Math.min(S[x.id].left, x.n), g: !!x.g }; }) : []; }
  if (KEEP) { B = loadB(); window.addEventListener('pageshow', function (e) { if (e.persisted) { B = loadB(); draw(); } }); }
  function buildBasket() {
    bk = document.createElement('div'); bk.className = 'b-bk'; bk.hidden = true;
    bk.innerHTML = '<aside role="dialog" aria-modal="true" aria-label="Your booking basket"></aside>'; document.body.appendChild(bk);
    bk.addEventListener('mousedown', function (e) { if (e.target === bk) closeBasket(); });
    bk.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var i;
      if (b.dataset.q) { i = B.filter(function (x) { return x.id === +b.dataset.id; })[0]; i.n = Math.max(0, Math.min(S[i.id].left, i.n + +b.dataset.q)); if (!i.n) B = B.filter(function (x) { return x !== i; }); draw(); }
      if (b.dataset.up) { add(+b.dataset.up); }
      if ('gift' in b.dataset) { i = B.filter(function (x) { return x.id === +b.dataset.gift; })[0]; i.g = !i.g; draw(); }
      if ('checkout' in b.dataset) checkout();
      if ('browse' in b.dataset) { closeBasket(true); go('#sessions'); }
    });
  }
  function count() { return B.reduce(function (n, x) { return n + x.n; }, 0); }
  function total() { return B.reduce(function (n, x) { return n + x.n * S[x.id].c; }, 0); }
  function draw() {
    if (KEEP) KEEP.set('bat_basket', B.map(function (x) { return { id: x.id, n: x.n, g: x.g ? 1 : 0 }; }), 7);
    $$('[data-count]').forEach(function (e) { e.textContent = count(); e.hidden = !count(); });
    var has = B.map(function (x) { return x.id; }), secs = B.map(function (x) { return S[x.id].sec; });
    var ups = S.filter(function (s) { return has.indexOf(s.id) < 0 && (!secs.length || secs.indexOf(s.sec) > -1); }).slice(0, 3), t = total();
    $('aside', bk).innerHTML = '<div class="bk-h"><div><h3>Your booking basket</h3><small>' + (count() ? count() + (count() === 1 ? ' place' : ' places') + ' selected' : 'No places yet') + '</small></div><button type="button" class="b-x" data-close aria-label="Close basket">' + IC.x + '</button></div><div class="bk-s">' +
      (B.length ? B.map(function (x) { var s = S[x.id]; return '<div class="bk-i"><img src="' + s.img + '" alt="" width="84" height="84"><div><b>' + esc(s.t) + '</b><small>' + esc(s.date + ' · ' + (s.fmt === 'Virtual' ? 'Virtual' : s.town) + ' · ' + s.hrs + (s.hrs === 1 ? ' hour' : ' hours')) + '</small><div class="bk-q"><span><button type="button" data-id="' + s.id + '" data-q="-1" aria-label="One place fewer">–</button><em>' + x.n + '</em><button type="button" data-id="' + s.id + '" data-q="1" aria-label="One more place"' + (x.n >= s.left ? ' disabled' : '') + '>+</button></span><strong>' + cr(x.n * s.c) + '<small>' + gbp(x.n * s.c * CREDIT) + '</small></strong></div><button type="button" class="bk-g' + (x.g ? ' on' : '') + '" data-gift="' + s.id + '" aria-pressed="' + !!x.g + '">' + IC.gift + (x.g ? 'This is a gift for someone' : 'Make this a gift') + '</button></div></div>'; }).join('') : '<div class="bk-e">' + IC.cal + '<b>Your basket is empty</b><p>Pick an open session and book places for yourself or your team.</p><button type="button" class="b-btn" data-browse>Browse sessions</button></div>') +
      '<div class="bk-u"><h4>' + (B.length ? 'Often useful for the same team' : 'Good places to start') + '</h4>' + ups.map(function (s) { return '<div><img src="' + s.img + '" alt="" width="60" height="60"><span><b>' + esc(s.t) + '</b><small>' + esc(s.fmt) + ' · ' + cr(s.c) + '</small></span><button type="button" data-up="' + s.id + '" aria-label="Add ' + esc(s.t) + '">' + IC.plus + 'Add</button></div>'; }).join('') + '</div></div>' +
      (B.length ? '<div class="bk-f"><p><span>Total</span><b>' + cr(t) + ' <small>' + gbp(t * CREDIT) + '</small></b></p><button type="button" class="b-btn" data-checkout>Continue to book ' + IC.arrow + '</button><small>1 credit = £20. Example sessions and prices.</small></div>' : '');
  }
  function add(id, n) { var i = B.filter(function (x) { return x.id === id; })[0]; if (i) i.n = Math.min(S[id].left, i.n + (n || 1)); else B.push({ id: id, n: n || 1 }); openBasket(); }
  function openBasket() { closeModal(true); closeChat(true); closeMenus(); draw(); bk.hidden = false; document.documentElement.classList.add('b-lock', 'b-bkon'); setTimeout(function () { var x = $('.b-x', bk); if (x) x.focus({ preventScroll: true }); }, 30); }
  function closeBasket() { if (!bk || bk.hidden) return; bk.hidden = true; document.documentElement.classList.remove('b-lock', 'b-bkon'); }
  function checkout() {
    var t = total(), n = count();
    var b = modal('Confirm your places', '<p class="b-sub">' + n + (n === 1 ? ' place' : ' places') + ' · ' + cr(t) + ' (' + gbp(t * CREDIT) + ')</p><form class="b-form" novalidate><div class="two"><label>Your name<input name="name" autocomplete="name"></label><label>Email<input name="email" type="email" autocomplete="email"></label></div><label>Who is attending?<select name="who"><option>Me</option><option>My team</option><option>A friend or co-worker (gift)</option></select></label><button type="submit" class="b-btn">Reserve places ' + IC.arrow + '</button><p class="b-sm">Prototype: no payment is taken and nothing is stored.</p></form>');
    var f = $('form', b); f.addEventListener('submit', function (e) { e.preventDefault(); if (letters(f.name.value) < 2) return err(f, 'Please enter your name.', f.elements.name); if (!EMAIL.test(f.email.value)) return err(f, 'Please enter a valid email address.', f.elements.email); b.innerHTML = okBox('Places reserved (demo)', 'On the live site you’d pay with credits, then get joining details and a calendar invite by email.'); B = []; draw(); });
  }

  /* ---------- session lists ---------- */
  var F = { sec: 'All', fmt: '', q: '', ids: null }, lists = [];
  function filtered() { return S.filter(function (s) { return (F.sec === 'All' || s.sec === F.sec) && (!F.fmt || s.fmt === F.fmt) && (!F.ids || F.ids.indexOf(s.id) > -1) && (!F.q || (s.t + ' ' + s.sec + ' ' + s.town + ' ' + s.fmt).toLowerCase().indexOf(F.q.toLowerCase()) > -1); }); }
  function redraw() { lists.forEach(function (l) { l.page = 0; l.draw(); }); }
  function meta(s) { return '<ul><li>' + IC.cal + esc(s.date) + '</li><li>' + (s.fmt === 'Virtual' ? IC.screen : IC.pin) + esc(s.fmt === 'Virtual' ? 'Virtual' : s.town) + '</li><li>' + IC.clock + s.hrs + (s.hrs === 1 ? ' hour' : ' hours') + '</li></ul>'; }
  function buildList(h) {
    var L = { page: 0 }; lists.push(L);
    h.innerHTML = '<div class="sl-bar"><div class="b-tabs" role="group" aria-label="Sector">' + ['All'].concat(SECTORS).map(function (x) { return '<button type="button" data-sec="' + x + '">' + x + '</button>'; }).join('') + '</div><div class="sl-f"><label class="vh" for="sl-q">Search sessions</label><input id="sl-q" type="search" placeholder="Subject or town"><label class="vh" for="sl-m">Format</label><select id="sl-m"><option value="">Any format</option><option>At venue</option><option>Virtual</option></select></div></div><div class="sl" aria-live="polite"></div><div class="b-pg"><p></p><nav aria-label="Pages"></nav></div>';
    var q = $('input', h), m = $('select', h), box = $('.sl', h), pg = $('.b-pg', h);
    L.draw = function () {
      var per = window.innerWidth < 700 ? 4 : +h.dataset.per || 6, all = filtered(), pages = Math.max(1, Math.ceil(all.length / per)); L.page = Math.min(L.page, pages - 1);
      $$('[data-sec]', h).forEach(function (b) { var on = b.dataset.sec === F.sec; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); q.value = F.q; m.value = F.fmt;
      var part = all.slice(L.page * per, L.page * per + per);
      box.innerHTML = part.map(function (s) { return '<article class="ses"><button type="button" class="ses-p" data-session="' + s.id + '" aria-label="View ' + esc(s.t) + '"><img src="' + s.img + '" alt="" loading="lazy" width="640" height="427"><span class="fm">' + esc(s.fmt) + '</span></button><div class="ses-b"><small class="sc">' + esc(s.sec) + '</small><h3>' + esc(s.t) + '</h3>' + meta(s) + '<div class="ses-f"><p><b>' + cr(s.c) + '</b><small>' + gbp(s.c * CREDIT) + ' a place · ' + s.left + ' left</small></p><button type="button" class="b-btn sm" data-add="' + s.id + '" aria-label="Book a place on ' + esc(s.t) + '">Book</button></div></div></article>'; }).join('') ||
        '<div class="sl-none"><b>No example sessions match that.</b><p>Clear the filters, or ask a trainer to run it for you.</p><button type="button" class="b-btn" data-clear>Clear filters</button> <button type="button" class="b-btn ghost" data-request>Request a trainer</button></div>';
      $('p', pg).textContent = all.length ? 'Showing ' + (L.page * per + 1) + '–' + (L.page * per + part.length) + ' of ' + all.length + ' example sessions' : '';
      var n = ''; if (all.length) { n = '<button type="button" data-p="' + (L.page - 1) + '"' + (L.page ? '' : ' disabled') + '>Prev</button>'; for (var i = 0; i < pages; i++) n += '<button type="button" data-p="' + i + '" class="n' + (i === L.page ? ' on' : '') + '" aria-label="Page ' + (i + 1) + '">' + (i + 1) + '</button>'; n += '<button type="button" data-p="' + (L.page + 1) + '"' + (L.page < pages - 1 ? '' : ' disabled') + '>Next</button>'; }
      $('nav', pg).innerHTML = n;
    };
    h.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.sec) { F.sec = b.dataset.sec; F.ids = null; redraw(); } if (b.dataset.p) { L.page = +b.dataset.p; L.draw(); var r = h.getBoundingClientRect(); if (r.top < 0) window.scrollTo({ top: r.top + scrollY - 110, behavior: 'smooth' }); } if ('clear' in b.dataset) { F = { sec: 'All', fmt: '', q: '', ids: null }; redraw(); } });
    q.addEventListener('input', function () { F.q = q.value.trim(); F.ids = null; L.page = 0; L.draw(); q.focus(); }); m.addEventListener('change', function () { F.fmt = m.value; L.page = 0; L.draw(); });
    L.draw(); var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(L.draw, 200); });
  }
  function sessionModal(id) {
    var s = S[id];
    modal(s.t, '<img class="sm-p" src="' + s.img + '" alt="" width="640" height="427"><p class="b-tag">Example session · ' + esc(s.sec) + '</p>' + meta(s) + '<ul class="b-ticks"><li>' + IC.check + 'Clear learning outcomes and a course breakdown</li><li>' + IC.check + (s.fmt === 'Virtual' ? 'Joining link sent before the session' : 'Venue details with a map link') + '</li><li>' + IC.check + 'Certificate issued when the trainer signs off the register</li></ul><p class="sm-t"><b>' + cr(s.c) + '</b> (' + gbp(s.c * CREDIT) + ') a place · ' + s.left + ' places left</p><div class="b-row"><button type="button" class="b-btn" data-add="' + id + '">Book a place ' + IC.arrow + '</button><button type="button" class="b-btn ghost" data-chat="Find training">Ask a question</button></div>');
  }

  /* ---------- AI trainer finder ---------- */
  function finderResult(out, q, fromFile) {
    out.hidden = false; out.innerHTML = '<div class="f-busy"><i></i><i></i><i></i>' + (fromFile ? 'Reading your document…' : 'Matching your request…') + '</div>';
    setTimeout(function () {
      var m = matchText(q), ids = m.ids.slice(0, 3);
      out.innerHTML = (ids.length ? '<p class="f-h"><b>' + (ids.length === 1 ? '1 session fits' : ids.length + ' sessions fit') + (m.town ? ', closest to ' + esc(m.town) + ' first' : '') + '</b><small>Example result' + (fromFile ? ', based on the file name only in this prototype' : '') + '</small></p>' + ids.map(function (i) { var s = S[i]; return '<div class="f-r"><img src="' + s.img + '" alt="" width="64" height="64"><span><b>' + esc(s.t) + '</b><small>' + esc(s.date + ' · ' + (s.fmt === 'Virtual' ? 'Virtual' : s.town) + ' · ' + cr(s.c)) + '</small></span><button type="button" class="b-btn sm" data-session="' + i + '">View</button></div>'; }).join('') : '<p class="f-h"><b>We’d match a trainer to this for you</b><small>None of the example sessions cover it, so a trainer can run it just for your team.</small></p>') +
        '<div class="b-row"><button type="button" class="b-btn ghost sm" data-request="' + esc(q) + '">Request a trainer for this</button>' + (ids.length ? '<button type="button" class="b-btn ghost sm" data-only="' + ids.join() + '">See in the full list</button>' : '') + '</div>';
    }, 700);
  }
  function buildFinder(h) {
    var ta = $('textarea', h), out = $('[data-fout]', h), f = $('form', h), up = $('input[type=file]', h);
    f.addEventListener('submit', function (e) { e.preventDefault(); if (letters(ta.value) < 4) return err(f, 'Tell us what training you need, in a few words.', ta); err(f, ''); ta.removeAttribute('aria-invalid'); finderResult(out, ta.value); });
    $$('[data-ex]', h).forEach(function (b) { b.addEventListener('click', function () { ta.value = b.dataset.ex; err(f, ''); finderResult(out, ta.value); }); });
    if ('demo' in h.dataset) finderResult(out, 'first aid');
    if (up) up.addEventListener('change', function () { var n = up.files[0]; if (!n) return; var l = $('[data-fname]', h); if (l) l.textContent = n.name; err(f, ''); finderResult(out, n.name.replace(/[._-]+/g, ' '), true); up.value = ''; });
  }
  function requestModal(q) {
    var b = modal('Request a trainer', '<p class="b-sub">Tell us the basics. Matching trainers can then offer to run it.</p><form class="b-form" novalidate><label>What training do you need?<textarea name="what" rows="3">' + esc(q || '') + '</textarea></label><div class="two"><label>Where?<select name="where"><option>At our venue</option><option>Virtual</option></select></label><label>How many people?<input name="n" type="number" min="1" max="500" value="10"></label></div><label>Email<input name="email" type="email" autocomplete="email"></label><button type="submit" class="b-btn">Send request ' + IC.arrow + '</button></form>');
    var f = $('form', b); f.addEventListener('submit', function (e) { e.preventDefault(); var x = f.elements; if (letters(x.what.value) < 4) return err(f, 'Please say what training you need.', x.what); if (!(x.n.value >= 1)) return err(f, 'Please enter how many people.', x.n); if (!EMAIL.test(x.email.value)) return err(f, 'Please enter a valid email address.', x.email); b.innerHTML = okBox('Request ready (demo)', 'On the live site, checked trainers who cover this would be able to respond, and you’d choose who to book.'); });
  }

  /* ---------- hero quiz ---------- */
  function buildQuiz(h) {
    var A = {}, st = 0, Q = [['Who needs training?', ['Adult care', 'Children’s homes', 'Early years', 'Education', 'Health & safety'], 'sec'], ['How would you like it?', ['At venue', 'Virtual', 'Either is fine'], 'fmt'], ['How many people?', ['Just me', '2 to 10', '11 or more'], 'n']];
    function d() {
      if (st < 3) h.innerHTML = '<div class="qz-t"><span>Quick match</span><span class="qz-d">' + [0, 1, 2].map(function (i) { return '<i' + (i <= st ? ' class="on"' : '') + '></i>'; }).join('') + '</span></div><h2>' + Q[st][0] + '</h2>' + Q[st][1].map(function (o) { return '<button type="button" class="qz-o" data-o="' + o + '">' + o + IC.arrow + '</button>'; }).join('') + (st ? '<button type="button" class="qz-b" data-back>Back</button>' : '');
      else { F = { sec: A.sec, fmt: /Either/.test(A.fmt) ? '' : A.fmt, q: '', ids: null }; var n = filtered().length; redraw(); h.innerHTML = '<div class="qz-t"><span>Your match</span></div><h2>' + n + ' example ' + (n === 1 ? 'session' : 'sessions') + ' for ' + esc(A.sec.toLowerCase()) + '</h2><p>' + (A.n === '11 or more' ? 'For a bigger group, a private session with your own trainer often works better.' : 'Book places in a few taps, or ask for a private session.') + '</p>' + '<button type="button" class="b-btn" data-go="' + (A.n === '11 or more' ? 'r' : '#sessions') + '">' + (A.n === '11 or more' ? 'Request a trainer' : 'See the sessions') + IC.arrow + '</button>' + (A.n === '11 or more' ? '<button type="button" class="b-btn ghost" data-go="#sessions">See open sessions</button>' : '') + '<button type="button" class="qz-b" data-again>Start again</button>'; }
    }
    h.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.dataset.o) { A[Q[st][2]] = b.dataset.o; st++; d(); } else if ('back' in b.dataset) { st--; d(); } else if ('again' in b.dataset) { st = 0; d(); } else if (b.dataset.go === 'r') requestModal(A.sec + ' training for ' + A.n + ' people'); else if (b.dataset.go) go(b.dataset.go); });
    d();
  }

  /* ---------- small widgets ---------- */
  function buildSearch(f) { f.addEventListener('submit', function (e) { e.preventDefault(); var x = f.elements; F = { sec: x.sector && x.sector.value || 'All', fmt: x.format && x.format.value || '', q: '', ids: null }; var q = x.q.value.trim(); if (q) { var m = matchText(q); if (m.ids.length && !S.some(function (s) { return (s.t + s.town).toLowerCase().indexOf(q.toLowerCase()) > -1; })) F.ids = m.ids; else F.q = q; } redraw(); go('#sessions'); }); }
  function buildEarn(h) { var a = $('[name=price]', h), b = $('[name=places]', h); function d() { var t = a.value * b.value * CREDIT; $('[data-e1]', h).textContent = cr(+a.value) + ' (' + gbp(a.value * CREDIT) + ')'; $('[data-e2]', h).textContent = b.value; $('[data-e3]', h).textContent = gbp(Math.round(t * .9)); $('[data-e4]', h).textContent = gbp(t); } a.addEventListener('input', d); b.addEventListener('input', d); d(); }
  function buildVerify(f) { f.addEventListener('submit', function (e) { e.preventDefault(); var v = f.elements.code.value.trim().toUpperCase(), o = $('[data-vout]', f); o.hidden = false; if (/^BAT-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(v)) { var ok = v === 'BAT-7Q4K-2M9X'; o.className = 'v-o ' + (ok ? 'ok' : 'no'); o.innerHTML = ok ? '<b>Certificate found</b> Safeguarding Adults, Level 2. Example record.' : '<b>No match</b> Check the code, or ask the learner for their certificate link.'; } else { o.className = 'v-o no'; o.innerHTML = '<b>Check the code</b> It looks like BAT-7Q4K-2M9X.'; } }); }
  var OUT = [['Recognise signs that someone may be at risk', 'Know who to tell, and how to record it', 'Practise what to say with real-life examples'], ['Check the scene and call for help', 'Give CPR and use a defibrillator', 'Treat common injuries with confidence'], ['Explain the key ideas in plain words', 'Practise with examples from your own setting', 'Leave with a simple plan to use at work']];
  function buildWiz(f) { var x = f.elements.title, o = $('[data-wout]', f); function d() { var k = /safeg|protect|abuse/i.test(x.value) ? 0 : /first aid|cpr|life/i.test(x.value) ? 1 : 2; o.innerHTML = '<div class="f-busy"><i></i><i></i><i></i>Drafting…</div>'; setTimeout(function () { o.innerHTML = '<p class="w-t"><b>' + esc(x.value) + '</b><small>AI draft · example</small></p><ol>' + OUT[k].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol><p class="w-n">You can edit every word, or start again with a new title.</p><p class="w-s"><b>Next</b><span>Venue or online</span><span>Date and time</span><span>Who’s attending</span><span>Choose a trainer</span></p><button type="button" class="b-btn ghost sm" data-auth="up" data-role="org">Continue with this session</button>'; }, 600); }
    f.addEventListener('submit', function (e) { e.preventDefault(); if (letters(x.value) < 4) return err(f, 'Give your session a title first.', x); err(f, ''); d(); }); $$('[data-wt]', f).forEach(function (b) { b.addEventListener('click', function () { x.value = b.dataset.wt; err(f, ''); d(); }); }); d(); }
  function buildTabs(h) { h.addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (!b || b.closest('[data-tabs]') !== h) return; pick(h, b.dataset.tab); }); var f = $('[data-tab]', h); $$('[data-tab]', h).forEach(function (b) { b.setAttribute('aria-pressed', b === f); }); pick(h, f.dataset.tab); }
  function pick(h, k) { $$('[data-tab]', h).forEach(function (b) { var on = b.dataset.tab === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $$('[data-panel]', h).forEach(function (p) { p.hidden = p.dataset.panel !== k; }); }
  function buildRail(h) { var r = $('.rail', h), p = $$('[data-rail]', h); function s() { p[0].disabled = r.scrollLeft < 4; p[1].disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 4; p[0].parentNode.hidden = r.scrollWidth <= r.clientWidth + 4; } p.forEach(function (b) { b.addEventListener('click', function () { r.scrollBy({ left: +b.dataset.rail * r.clientWidth * .8, behavior: 'smooth' }); }); }); r.addEventListener('scroll', s, { passive: true }); window.addEventListener('resize', s); s(); }
  function buildNews(f) { f.addEventListener('submit', function (e) { e.preventDefault(); var i = f.elements.email, m = $('.nmsg', f); if (!EMAIL.test(i.value.trim())) { m.className = 'nmsg er'; m.textContent = 'Please enter a valid email address.'; i.focus(); return; } m.className = 'nmsg ok'; m.textContent = 'Thank you. You’re on the list (demo).'; i.value = ''; }); }
  function go(h) { var e = $(h); if (e) window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); }

  /* ---------- account pop-up, contact, info ---------- */
  var ROLE = { org: ['Organisation', 'Find trainers and manage team training'], trainer: ['Trainer', 'Deliver sessions and get paid'], learner: ['Learner', 'Book places and keep certificates'] };
  function auth(mode, role, email) {
    role = ROLE[role] ? role : 'org'; var up = mode !== 'in';
    var b = modal(up ? 'Create your account' : 'Sign in', '<div class="b-seg"><button type="button" data-m="up" class="' + (up ? 'on' : '') + '">Create account</button><button type="button" data-m="in" class="' + (up ? '' : 'on') + '">Sign in</button></div><div class="b-roles">' + Object.keys(ROLE).map(function (k) { return '<button type="button" data-r="' + k + '" class="' + (k === role ? 'on' : '') + '" aria-pressed="' + (k === role) + '"><b>' + ROLE[k][0] + '</b><span>' + ROLE[k][1] + '</span></button>'; }).join('') + '</div><form class="b-form" novalidate>' + (up ? '<label>Your name<input name="name" autocomplete="name"></label>' : '') + '<label>Email<input name="email" type="email" autocomplete="email" value="' + esc(email || '') + '"></label><label>Password<input name="pw" type="password" autocomplete="off"></label><button type="submit" class="b-btn">' + (up ? 'Create account' : 'Sign in') + ' ' + IC.arrow + '</button><p class="b-sm">Demo only. Please don’t enter a real password.</p></form>', true);
    b.addEventListener('click', function (e) { var x = e.target.closest('[data-m],[data-r]'); if (!x) return; auth(x.dataset.m || mode, x.dataset.r || role, $('[name=email]', b) && $('[name=email]', b).value); });
    var f = $('form', b); f.addEventListener('submit', function (e) { e.preventDefault(); var x = f.elements; if (up && letters(x.name.value) < 2) return err(f, 'Please enter your name.', x.name); if (!EMAIL.test(x.email.value)) return err(f, 'Please enter a valid email address.', x.email); if (x.pw.value.length < 8) return err(f, 'Use at least 8 characters.', x.pw); b.innerHTML = okBox(up ? 'Account ready (demo)' : 'Signed in (demo)', role === 'trainer' ? 'Next, you’d add your subjects, experience, three references, ID and DBS checks and insurance documents. Our team then reviews your profile.' : role === 'org' ? 'Next, you’d verify your organisation, invite your team and book your first places.' : 'Next, you’d book a place or link to your employer.'); });
  }
  function contact() { modal('Contact us', '<p class="b-hrs"><i class="' + (uk() ? 'on' : '') + '"></i><span><b>' + (uk() ? 'We’re open now.' : 'We’re closed right now.') + '</b> ' + HOURS + '</span></p><div class="b-opts"><button type="button" data-chat><b>Start live chat</b><span>Ask a question or flag something urgent</span></button><button type="button" data-request><b>Request a trainer</b><span>Tell us what your team needs</span></button></div><p class="b-sm">If anyone is in immediate danger, call 999.</p>'); }
  var INFO = {
    privacy: ['Privacy', 'The live site will explain what we collect, why, and how to see or delete your data. Learners choose whether organisations can see their contact details.'],
    terms: ['Terms', 'The live site will hold the full terms for organisations, trainers and learners, including cancellations and disputes.'],
    access: ['Accessibility', 'This page works with a keyboard, has text alternatives for photos and respects reduced motion. Tell us in the chat if something is hard to use.'],
    disputes: ['If something goes wrong', 'Raise a dispute on the session page and talk it through with the other side. You can agree a refund there. If you can’t settle it, you can pass it to Book A Trainer. It also moves to us automatically after 7 days with no reply.'],
    checks: ['How we check trainers', 'Before a trainer goes live they give three references and go through identity (KYC) and DBS checks. We also ask for qualifications, right to work and insurance documents, then our team reviews the profile.'],
    gift: ['Gift a place', 'Choose any open session, add a place to your basket and tap “Make this a gift”. We’ll ask who it’s for when you book.'],
    refer: ['Refer a trainer', 'Know a good trainer? Invite them. When they join, you both get free credits. The number of credits will be confirmed before launch.'],
    vth: ['Vocational Training Hub', 'Connect one or more Vocational Training Hub accounts to bring in your learners. Completed training and certificates are sent back to it.']
  };
  function info(k) { var i = INFO[k]; modal(i[0], '<p>' + i[1] + '</p><div class="b-row"><button type="button" class="b-btn" data-chat>Ask us about this</button>' + (k === 'gift' ? '<button type="button" class="b-btn ghost" data-goto="#sessions">Browse sessions</button>' : k === 'checks' ? '<button type="button" class="b-btn ghost" data-auth="up" data-role="trainer">Become a trainer</button>' : '') + '</div>'); }

  /* ---------- menu ---------- */
  function closeMenus() { $$('.dd-w.open').forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); var m = $('#menu'); if (m && m.classList.contains('open')) { m.classList.remove('open'); $('.burger').setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('b-menu'); } }
  function nav() {
    var b = $('.burger'), m = $('#menu');
    b.addEventListener('click', function (e) { e.stopPropagation(); var o = !m.classList.contains('open'); closeMenus(); if (o) { var hd = b.closest('header').getBoundingClientRect(); m.style.setProperty('--mt', Math.round(hd.bottom) + 'px'); } m.classList.toggle('open', o); b.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('b-menu', o); });
    $$('.dd-w > button').forEach(function (d) { d.addEventListener('click', function (e) { e.stopPropagation(); var w = d.parentNode, o = !w.classList.contains('open'); $$('.dd-w.open').forEach(function (x) { if (x !== w) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); } }); w.classList.toggle('open', o); d.setAttribute('aria-expanded', o); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080) closeMenus(); });
  }

  /* chat button fades whenever it would sit on text or a control */
  function guard() {
    var l = C.l, tick;
    function run() {
      tick = 0; var r = l.getBoundingClientRect(); if (!r.width) return; var seen = [], hit = $$('main button,main a,main input,main select,main textarea,main summary,footer button,footer a,footer input').some(function (e) { var q = e.getBoundingClientRect(); return q.width && q.right > r.left - 4 && q.left < r.right + 4 && q.bottom > r.top - 4 && q.top < r.bottom + 4; }); if (hit) { l.classList.add('dim'); return; } l.style.visibility = 'hidden';
      [[.1, .1], [.9, .1], [.1, .9], [.9, .9], [.5, .5], [.1, .5], [.9, .5], [.5, .1], [.5, .9]].forEach(function (p) { document.elementsFromPoint(r.left + r.width * p[0], r.top + r.height * p[1]).forEach(function (e) { if (seen.indexOf(e) < 0) seen.push(e); }); }); l.style.visibility = '';
      seen.some(function (e) { if (e === document.body || e === document.documentElement || e.closest('.b-chat,.b-launch')) return false; if (e.matches('button,a,input,textarea,select,label,summary')) return hit = true; var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n, c = 0; while ((n = w.nextNode()) && c++ < 60) { if (!n.nodeValue.trim()) continue; var g = document.createRange(); g.selectNodeContents(n); if ([].some.call(g.getClientRects(), function (q) { return q.right > r.left - 6 && q.left < r.right + 6 && q.bottom > r.top - 6 && q.top < r.bottom + 6; })) return hit = true; } return false; });
      l.classList.toggle('dim', hit);
    }
    ['scroll', 'resize'].forEach(function (v) { window.addEventListener(v, function () { if (!tick) tick = requestAnimationFrame(run); }, { passive: true }); }); document.addEventListener('click', function () { setTimeout(run, 80); }); run(); window.addEventListener('load', run); if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); setTimeout(run, 600);
  }

  function init() {
    buildChat(); buildBasket(); nav();
    $$('[data-sessions]').forEach(buildList); $$('[data-finder]').forEach(buildFinder); $$('[data-quiz]').forEach(buildQuiz); $$('[data-search]').forEach(buildSearch); $$('[data-earn]').forEach(buildEarn); $$('[data-verify]').forEach(buildVerify); $$('[data-wiz]').forEach(buildWiz); $$('[data-tabs]').forEach(buildTabs); $$('[data-railbox]').forEach(buildRail); $$('form.news').forEach(buildNews);
    $$('[data-start]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); var i = f.elements.email; if (!EMAIL.test(i.value.trim())) { err(f, 'Please enter a valid email address.', i); return; } err(f, ''); auth('up', 'org', i.value.trim()); }); });
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-close],[data-chat],[data-contact],[data-auth],[data-add],[data-session],[data-request],[data-basket],[data-info],[data-goto],[data-only],[data-sector]'); 
      if (t) {
        var d = t.dataset;
        if ('close' in d) { closeModal(); closeBasket(); } else if ('chat' in d) openChat(d.chat); else if ('contact' in d) contact(); else if ('auth' in d) auth(d.auth, d.role); else if ('add' in d) add(+d.add, +d.n); else if ('session' in d) sessionModal(+d.session); else if ('request' in d) requestModal(d.request); else if ('basket' in d) openBasket(); else if ('info' in d) info(d.info);
        else if ('goto' in d) { closeModal(true); closeMenus(); go(d.goto); } else if ('only' in d) { F = { sec: 'All', fmt: '', q: '', ids: d.only.split(',').map(Number) }; redraw(); go('#sessions'); } else if ('sector' in d) { closeMenus(); F = { sec: d.sector, fmt: '', q: '', ids: null }; redraw(); go('#sessions'); }
      }
      if (!e.target.closest('#menu,.burger')) closeMenus(); else { var a = e.target.closest('#menu a'); if (a) closeMenus(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Tab') { if (ov) trap(e, ov); else if (!bk.hidden) trap(e, bk); } if (e.key !== 'Escape') return; if (ov) closeModal(); else if (!bk.hidden) closeBasket(); else if (!C.p.hidden) closeChat(); else closeMenus(); });
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (x) { x.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(function (e) { io.observe(e); }); } else $$('.rv').forEach(function (e) { e.classList.add('in'); });
    draw(); guard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
