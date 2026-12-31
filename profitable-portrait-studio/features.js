/* The Profitable Portrait Studio · every current feature in the new design (member side)
   Adds screens to the prototype before script.js runs. All names, numbers and organizations are sample data. */
(function () {
  'use strict';
  var IC = {
    home: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>',
    road: '<path d="M5 19c3-6 11-2 14-9"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="6" r="2"/>',
    book: '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
    phone: '<path d="M6 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z"/>',
    board: '<rect x="4" y="5" width="4.5" height="14" rx="1.5"/><rect x="9.8" y="5" width="4.5" height="9" rx="1.5"/><rect x="15.5" y="5" width="4.5" height="12" rx="1.5"/>',
    bars: '<path d="M5 20V11M12 20V5M19 20v-6"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    chat: '<path d="M5 5h14v10H9l-4 4z"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.6-4 3.4-6 7-6s6.400 2 7 6"/>',
    help: '<circle cx="12" cy="12" r="8.500"/><path d="M9.700 9.500a2.400 2.400 0 1 1 3.500 2.100c-.8.4-1.200.9-1.200 1.700M12 16.500h.01"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
    inbox: '<path d="M4 13 6.500 5h11L20 13v6H4zM4 13h5l1 2.500h4L15 13h5"/>',
    mail: '<rect x="3.500" y="6" width="17" height="12.500" rx="2"/><path d="m4 7.500 8 6 8-6"/>',
    star: '<path d="m12 3 2.600 5.600 6.100.7-4.500 4.200 1.200 6L12 16.600 6.600 19.500l1.200-6-4.500-4.200 6.100-.7z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.500v3M12 17.500v3M3.500 12h3M17.500 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>',
    swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + '</svg>'; };
  var F = window.PPS = { screens: {}, notes: {}, groups: {}, coach: [], svg: svg, order: [] };

  /* sub navigation of each area; the first entry is the area's own page */
  var SUB = {
    journey: [['journey', 'The road'], ['evaluation', 'My evaluation'], ['vision', 'My why & vision']],
    learn: [['unit', 'This month'], ['program', 'Full program'], ['homework', 'My homework'], ['powerhour', 'Power Hour'], ['library', 'Library & resources']],
    practice: [['practice', 'AI practice call'], ['partners', 'Practice partners']],
    marketing: [['events', 'Event board'], ['mcal', 'Marketing calendar'], ['scan', 'Find new events']],
    numbers: [['results', 'My numbers'], ['goals', 'Goal sheet'], ['phoneboard', 'Phone board']],
    community: [['community', 'Coming up & wins'], ['calendar', 'Calendar'], ['shared', "Members' homework"], ['howdoi', 'How do I…'], ['requests', 'Requests']]
  };
  F.subnav = function (area, cur) {
    return '<nav class="sub" aria-label="In this section">' + SUB[area].map(function (x) {
      return '<a href="#' + x[0] + '"' + (x[0] === cur ? ' class="on" aria-current="page"' : '') + '>' + x[1] + '</a>';
    }).join('') + '</nav>';
  };
  F.add = function (id, area, title, html, note) {
    F.order.push(id); F.groups[id] = area; F.notes[id] = note || '';
    var sec = document.createElement('section');
    sec.className = 'screen'; sec.setAttribute('data-screen', id); sec.setAttribute('data-app', ''); sec.setAttribute('data-title', title);
    sec.innerHTML = '<div class="m-head"><div class="m-head__top"><span class="wordmark wordmark--dark wordmark--sm">The Profitable <em>Portrait</em> Studio</span>' +
      (area === 'coach' ? '<a href="#coachmore" class="avatar avatar--dh" aria-label="Coach menu">DH</a>' : '<a href="#more" class="avatar avatar--me" aria-label="Menu">ME</a>') + '</div></div>' +
      (SUB[area] ? F.subnav(area, id) : '') + html;
    document.getElementById('main').appendChild(sec);
  };
  var head = F.head = function (eye, title, lede, right) {
    return '<div class="page-head" data-a><div><p class="eyebrow">' + eye + '</p><h1 class="h-display">' + title + '</h1>' + (lede ? '<p class="lede">' + lede + '</p>' : '') + '</div>' + (right || '') + '</div>';
  };
  var card = F.card = function (h, right, body, cls) {
    return '<article class="card ' + (cls || '') + '" data-a>' + (h ? '<div class="card__head"><h3>' + h + '</h3>' + (right || '') + '</div>' : '') + body + '</article>';
  };
  var toastBtn = F.btn = function (label, msg, cls) { return '<button type="button" class="btn ' + (cls || 'btn--line btn--sm') + '" data-say="' + msg.replace(/"/g, '&quot;') + '">' + label + '</button>'; };
  var tabs = F.tabs = function (id, list) {
    return '<div class="ptabs" role="tablist" data-tabs="' + id + '">' + list.map(function (x, i) { return '<button type="button" role="tab" data-t="' + i + '" aria-selected="' + (i === 0) + '"' + (i ? '' : ' class="on"') + '>' + x[0] + '</button>'; }).join('') + '</div>' +
      list.map(function (x, i) { return '<div class="ppane" data-pane="' + id + '-' + i + '"' + (i ? ' hidden' : '') + '>' + x[1] + '</div>'; }).join('');
  };
  var av = F.av = function (t, c) { return '<div class="avatar avatar--sm" style="--c:' + c + '" aria-hidden="true">' + t + '</div>'; };
  var check = function (t, right, on) { return '<li><label><input type="checkbox"' + (on ? ' checked' : '') + '><span></span><em class="ck">' + t + '</em>' + (right ? '<small class="ck__r">' + right + '</small>' : '') + '</label></li>'; };
  var IMG = function (id, w) { return 'https://images.unsplash.com/' + id + '?w=' + (w || 700) + '&q=70&auto=format&fit=crop'; };
  var P1 = 'photo-1471341971476-ae15ff5dd4ea', P2 = 'photo-1520390138845-fd2d229dd553', P3 = 'photo-1609220136736-443140cffec6', P4 = 'photo-1554080353-a576cf803bda';

  /* ================= MY JOURNEY ================= */
  var EV = [
    ['Lead Generation', 'Marketing', 86, ['We have at least two active lead sources each month', 'We follow a written marketing calendar', 'We track where every inquiry comes from']],
    ['Lead Follow-up', 'Marketing', 90, ['Every inquiry hears from us within one hour', 'We follow up at least five times', 'We have a saved email and text for each step']],
    ['Discovery Call & Booking', 'Sales', 50, ['We use a written script on every call', 'We ask why this portrait matters now', 'We offer two consultation times before we hang up']],
    ['Planning Consultation', 'Sales', 35, ['We plan the wall before the session', 'All decision-makers attend', 'We talk about investment before the session']],
    ['Portrait Session', 'Artistic', 60, ['Every client gets a preparation guide', 'We photograph to the plan', 'The session starts and ends on time']],
    ['Pre-Sale Momentum', 'Sales', 25, ['We contact the client between session and ordering', 'We share the first image within two days', 'We confirm the ordering date in writing']],
    ['Ordering Appointment', 'Sales', 45, ['We present on a wall-size screen', 'All decision-makers are in the room', 'We guide the choice with a wall plan']],
    ['Production & Quality', 'Artistic', 55, ['We use one order checklist', 'Every order is checked before delivery', 'We track remakes']],
    ['Delivery & Installation', 'Artistic', 40, ['We offer installation', 'We photograph the finished wall', 'We ask for a review at delivery']],
    ['Relationship Growth', 'Marketing', 20, ['We have a 12-month contact plan', 'We ask every client for a referral', 'We invite past clients back each year']]
  ];
  var light = F.light = function (v) { return v >= 80 ? 'green' : v >= 45 ? 'amber' : 'red'; };
  F.EV = EV;
  F.add('evaluation', 'journey', 'My evaluation',
    head('Client Journey Evaluation', 'Where does your studio <em>stand today?</em>', 'Ten stages, three areas: Marketing, Sales and Artistic. Tick what your studio really has. Your lights update as you answer.',
      '<div class="ev-overall"><strong id="evOverall">51</strong><span>%</span><small>overall</small></div>') +
    '<div class="f-side"><article class="card ev-list" data-a><div id="evList"></div></article><article class="card ev-q" data-a id="evQ"></article></div>',
    'The full ten-stage evaluation stays. The member sees one stage at a time instead of one long form, and the traffic light changes while they answer.');

  F.add('vision', 'journey', 'My why & vision',
    head('Start with why', 'The life you want, <em>and the studio that pays for it.</em>', 'Your profile setup in five short steps. David reads it before your first call, so every plan starts from what matters to you.', '<div class="f-prog"><div class="seg"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div><small>4 of 5 steps done</small></div>') +
    '<article class="why-hero" data-a><img src="' + IMG(P3, 1300) + '" alt=""><div><p class="eyebrow eyebrow--light">My why</p><h2>“I want Friday afternoons free for my girls, and a studio that still grows.”</h2>' + toastBtn('Edit my why', 'In the real site this opens the question again.', 'btn--ghost-light btn--sm') + '</div></article>' +
    '<div class="f-2">' +
    card('Vision board', toastBtn('+ Add a picture', 'In the real site you can upload a picture here.'), '<div class="vboard"><figure><img src="' + IMG(P4) + '" alt=""><figcaption>A studio downtown</figcaption></figure><figure><img src="' + IMG(P2) + '" alt=""><figcaption>Two weeks in Italy</figcaption></figure><figure><img src="' + IMG(P1) + '" alt=""><figcaption>One wall portrait a week</figcaption></figure></div>') +
    card('My money plan', '<a class="link" href="#goals">Goal sheet →</a>', '<ul class="kv"><li><span>What I want to take home</span><b>$84,000</b></li><li><span>Studio costs a year</span><b>$71,000</b></li><li><span>Cost of products</span><b>$55,000</b></li><li class="kv__sum"><span>Sales I need this year</span><b>$210,000</b></li></ul><p class="hint">That is about 9 orders a month at your $1,940 average.</p>') + '</div>' +
    card('Profile setup', '<span class="muted">Only you and your coach can see this</span>', '<ol class="setup"><li class="ok"><b>My why</b><small>Done</small></li><li class="ok"><b>Vision board</b><small>3 pictures</small></li><li class="ok"><b>Money plan</b><small>Done</small></li><li class="ok"><b>Session types</b><small>4 genres</small></li><li class="now"><b>Lead sources</b><small>2 minutes left</small></li></ol><div class="row-btns"><a href="#goals" class="btn btn--apricot btn--sm">Finish step 5 <span class="arr">→</span></a>' + toastBtn('Download my worksheets', 'Your worksheets download as one file.') + toastBtn('Print', 'The print version opens here.') + '</div>'),
    'Your Why, the vision board and the money plan already exist. Here they become one warm page, and the setup is five small steps with a finish line.');

  /* ================= LEARN ================= */
  var CLASSES = F.CLASSES = [
    { d: '3', t: 'Marketing', n: 'Fill twelve months with events', past: 1, core: ['Watch: Charitable Organizations, Basics · 18 min', 'Bring last year’s event list'], deep: ['Read: Book Study, chapter 6', 'Watch: Display Marketing Partnerships · 22 min'], hw: ['Add 12 events to your marketing calendar', 'Choose your first gala'], res: ['12-Month Marketing Calendar', 'Gala Planning Sheet'], out: ['A calendar with one event in every month', 'One gala chosen, with a date'] },
    { d: '10', t: 'Sales', n: 'The first call to a foundation', past: 1, core: ['Watch: SK600 Telephone Script · 14 min', 'Print the first call script'], deep: ['Watch: Handling Objections · 22 min'], hw: ['Make 3 foundation calls', 'Send David one thing that was hard'], res: ['Foundation First Call Script', 'Objection Cheat Sheet'], out: ['Three real calls made', 'One meeting booked'] },
    { d: '19', t: 'Artist Mastery', n: 'Design your auction display', past: 1, core: ['Look at 5 sample displays', 'Bring your logo'], deep: ['Watch: Wall Art Presentation · 16 min'], hw: ['Finish your certificate and sign'], res: ['Gift Certificate Template', 'Auction Sign Template'], out: ['A certificate ready to print'] },
    { d: '24', t: 'Group coaching', n: 'Discovery calls that book', past: 0, core: ['Watch: The five-question structure · 14 min', 'Write down your booking rate'], deep: ['Watch: Role-play, three real calls · 11 min'], hw: ['Use the script on 5 calls'], res: ['The 5-Question Discovery Script', 'Booking Rate Tracker'], out: ['Five scripted calls logged'] },
    { d: '27', t: 'Open Q&A', n: 'Bring your questions to David', past: 0, core: ['Send your question before the call'], deep: [], hw: [], res: [], out: ['Your question answered'] }
  ];
  F.add('unit', 'learn', 'This month',
    head('Learning unit · November', 'Build your <em>annual marketing calendar.</em>', 'One topic for the month. Pick a class to see what to do before it, and what to finish after it.', '<div class="f-prog"><div class="seg"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></div><small>3 of 5 classes done</small></div>') +
    '<div class="cls" id="clsTabs" data-a></div><div class="f-side f-side--r"><div id="clsBody"></div><aside class="f-stack">' +
    card('', '', '<p class="eyebrow">This month’s thought</p><p class="quote">“Remember the dashes between the dots.”</p><small class="muted">David Hilton</small>', 'note') +
    card('Ask before class', '', '<p class="muted">David gets your questions 90 minutes before the call.</p><textarea class="f-in" rows="3" aria-label="Your question" placeholder="What do you want David to cover?"></textarea><div class="row-btns">' + toastBtn('Send my question', 'Sent. David gets it 90 minutes before the call.', 'btn--pine btn--sm') + toastBtn('Ask for a private call', 'Your request went to David. He will suggest a time.') + '</div>') +
    card('Questions from this unit', '<span class="muted">12 answered</span>', '<details class="qa"><summary>Can I call a charity I already support?</summary><p>Yes. Start with why you care about their work. It makes the first call warmer.</p></details><details class="qa"><summary>How many events is enough?</summary><p>One in every month is a strong start. Keep two months free for your busy season.</p></details>') + '</aside></div>',
    'Every part of today’s unit page is here: before class, dig deeper, homework, recording, finished results, resources and questions. Only one class is open at a time, so the page no longer feels endless.');

  F.add('program', 'learn', 'Full program',
    head('The complete coaching program', 'Your year, <em>one unit at a time.</em>', 'Monthly studies with implementation weeks between them, so you have time to use what you learn.') +
    '<div class="units" data-a>' + [
      ['ok', 'Start here', 'Getting Started', 'Your why, your goals and your evaluation', 'Finished'],
      ['ok', 'September', 'Success Dashboard', 'Know your numbers and what they tell you', 'Finished'],
      ['ok', 'October', 'Follow-up that Feels Personal', 'Answer every inquiry within an hour', 'Finished'],
      ['now', 'November', 'Build Your Annual Marketing Calendar', 'Twelve months, one event in each', 'You are here'],
      ['', 'December', 'Implementation block', 'Use it: calls, first gala, first display', 'Opens Dec 1'],
      ['', 'January', 'The Discovery Call', 'Turn more inquiries into consultations', 'Opens Jan 1'],
      ['', 'February', 'The Planning Consultation', 'Design the wall before the session', 'Opens Feb 1'],
      ['', 'March', 'The Ordering Appointment', 'A reveal that guides the decision', 'Opens Mar 1']
    ].map(function (u) { return '<a class="unit ' + u[0] + '" href="#' + (u[2] === 'Getting Started' ? 'vision' : 'unit') + '"><span class="unit__m">' + u[1] + '</span><strong>' + u[2] + '</strong><small>' + u[3] + '</small><em>' + u[4] + '</em></a>'; }).join('') + '</div>',
    'The Customer Journey learning page, drawn as one year. Finished units stay open, so members can always go back.');

  F.add('homework', 'learn', 'My homework',
    head('My homework', 'Small steps, <em>finished one by one.</em>', 'What David gave only to you, and what the whole group is working on. Tick a step and it moves to Accomplished.', '<div class="ev-overall"><strong id="hwLeft">5</strong><small>left to do</small></div>') +
    '<div class="f-2">' + card('From David, just for you', '<span class="chip chip--apricot">Personal</span>', '<ul class="checks hw">' + check('Run 5 discovery calls with the script', 'Fri, Nov 27') + check('Send David your price list', 'Mon, Nov 30') + '</ul>') +
    card('For the whole group', '<span class="chip chip--sand">This week</span>', '<ul class="checks hw">' + check('Finish your certificate and sign', 'Artist Mastery') + check('Watch the five-question structure', 'Before Tuesday') + check('Write down your booking rate', 'Before Tuesday') + '</ul>') + '</div>' +
    '<div class="f-2">' + card('Hand in your work', '', '<label class="f-l">Which homework?<select class="f-in"><option>Finish your certificate and sign</option><option>Use the script on 5 calls</option></select></label><label class="f-l">Link<input class="f-in" placeholder="Google Sheet, Canva or any link"></label><button type="button" class="drop" data-say="In the real site you can choose screenshots or a PDF here.">Add screenshots or a PDF</button><ul class="checks">' + check('Share it with the community', '', 1) + '</ul><div class="row-btns"><button type="button" class="btn btn--apricot" data-homework>Hand in <span class="arr">→</span></button></div>') +
    card('Accomplished', '<span class="muted" id="hwDoneN">4 finished</span>', '<ul class="donelist" id="hwDone"><li>Add 12 events to your marketing calendar<small>Nov 5</small></li><li>Make 3 foundation calls<small>Nov 13</small></li><li>Choose your first gala<small>Nov 6</small></li><li>Finish the evaluation<small>Sep 9</small></li></ul>') + '</div>',
    'Personal and group assignments, homework upload, sharing and the accomplished list, all from the current site. Ticking a step gives a small moment of success.');

  F.add('powerhour', 'learn', 'Power Hour',
    head('Power Hour · Fri, Dec 4 · 12–1 PM ET', 'Leave with one <em>finished piece.</em>', 'This is working time, not a class. Pick one piece, open its example and make it yours. David and the team are in the room.', toastBtn('Join the call', 'In the real site this opens Zoom.', 'btn--apricot btn--lg')) +
    '<div class="pieces" data-a>' + [['Gift certificate', 'The piece every gala asks for', 'Template · Example'], ['Auction sign', 'Shows your work from across the room', 'Template · 3 sizes'], ['Thank-you letter', 'For the organizer, after the event', 'Template · Prompt'], ['First call script', 'Made with your studio details', 'Script · Prompt'], ['Bid winner email', 'Books the winner within a day', 'Template · Prompt'], ['Event packing list', 'Nothing forgotten on the day', 'Checklist']].map(function (p) {
      return '<article class="card piece"><h3>' + p[0] + '</h3><p>' + p[1] + '</p><small class="muted">' + p[2] + '</small><div class="row-btns"><button type="button" class="btn btn--pine btn--sm" data-pick>Pick this</button>' + toastBtn('I need help', 'David and the team can see you need help with this piece.') + '</div></article>';
    }).join('') + '</div>',
    'The Power Hour page keeps Pick, Get help and Done. It is now a calm wall of pieces with one button each.');

  var LIB = [['Course', 'SK600 Telephone Basic Script Structure', 'Sales · 3 lessons', 1], ['Course', 'Charitable Organizations: Basics', 'Marketing · 4 lessons', 1], ['Course', 'Display Marketing Partnerships', 'Marketing · 5 lessons', 0], ['Course', 'SK950 Customer Journey Presentations', 'Sales · 6 lessons', 0], ['Template', '12-Month Marketing Calendar', 'Marketing · Sheet', 1], ['Template', 'Gift Certificate', 'Artistic · Design file', 0], ['Prompt', 'Daily Local Gala Scan', 'Marketing · For ChatGPT', 1], ['Prompt', 'Personal Follow-up Email', 'Sales · For ChatGPT', 0], ['Script', 'Foundation First Call', 'Sales · One page', 1], ['Script', 'Price Conversation Cheat Sheet', 'Sales · One page', 0], ['Book', 'The Profitable Portrait Studio Playbook', 'David Hilton · Book study', 1], ['Book', 'The E-Myth Revisited', 'Book club · Recommended by David', 0]];
  F.add('library', 'learn', 'Library & resources',
    head('Library & resources', 'Everything David teaches, <em>in one search.</em>', 'Courses, templates, prompts, scripts and the book club. Search one word and see where it is taught.') +
    '<div class="lib-bar" data-a><label class="search search--lg"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><input id="libQ" aria-label="Search the library" placeholder="Try “gala” or “script”"></label><div class="fchips" id="libF">' + ['All', 'Course', 'Template', 'Prompt', 'Script', 'Book'].map(function (x, i) { return '<button type="button"' + (i ? '' : ' class="on"') + ' data-k="' + x + '">' + (i ? x + 's' : 'All') + '</button>'; }).join('') + '</div></div>' +
    '<div class="lib" id="libList" data-a>' + LIB.map(function (r) {
      return '<article class="card lib__i" data-kind="' + r[0] + '"><span class="chip ' + (r[0] === 'Course' ? 'chip--pine' : r[0] === 'Prompt' ? 'chip--apricot' : 'chip--sand') + '">' + r[0] + '</span><h3>' + r[1] + '</h3><small class="muted">' + r[2] + (r[3] ? ' · Opened by you' : '') + '</small><div class="row-btns">' + (r[0] === 'Course' ? '<a class="btn btn--line btn--sm" href="#lms">Open course</a>' : toastBtn('Open', 'In the real site this opens the resource.')) + (r[0] === 'Prompt' || r[0] === 'Script' || r[0] === 'Template' ? '<button type="button" class="btn btn--line btn--sm" data-custom="' + r[1] + '">Make it mine</button>' : '') + '</div></article>';
    }).join('') + '</div><p class="empty" id="libNone" hidden>Nothing found. Try a shorter word.</p>',
    'The Legacy Learning Center, Resources, Index & Search and Book Club become one library. “Make it mine” fills a template or prompt with the member’s own studio details.');

  /* ================= PRACTICE ================= */
  F.add('practice', 'practice', 'AI practice call',
    head('Practice', 'Say it here first, <em>then say it for real.</em>', 'A practice partner that is ready any time. It plays the client, then gives feedback based only on David’s teaching.') +
    '<div class="f-side f-side--r"><article class="card trainer" data-a><div class="trainer__top"><label class="f-l">Which call?<select class="f-in" id="trWho"><option>A warm foundation director</option><option>A busy director with 30 seconds</option><option>A polite “not this year”</option></select></label><button type="button" class="btn btn--apricot" id="trStart">Start the call <span class="arr">→</span></button></div><div class="ct" id="trChat" aria-live="polite"><p class="ct__hint">Press Start. The phone rings, and you speak first.</p></div><form class="reply" id="trForm" hidden><input aria-label="What you say" id="trIn" autocomplete="off" placeholder="What do you say?"><button class="btn btn--pine btn--sm">Say it</button></form><div class="row-btns"><button type="button" class="btn btn--line btn--sm" id="trEnd" hidden>End the call and get feedback</button></div></article>' +
    '<aside class="f-stack">' + card('Prefer to speak out loud?', '', '<p class="muted">Connect your own ChatGPT once and practise the same calls by voice.</p><div class="row-btns"><a href="#profile" class="btn btn--line btn--sm">Connect my ChatGPT</a></div>') +
    card('Ten minutes a day', '', '<ul class="checks">' + check('Read the script for meaning') + check('Say it out loud once') + check('Practise with a partner') + check('Improve one thing') + '</ul>') +
    card('Your practice', '', '<ul class="kv"><li><span>This week</span><b>38 min</b></li><li><span>Calls practised</span><b>4</b></li><li><span>Getting better at</span><b>Asking “Why now?”</b></li></ul>') + '</aside></div>',
    'The practice call built with David’s own material. In this prototype the replies are fixed samples; on the test site they come from the AI.');

  F.add('partners', 'practice', 'Practice partners',
    head('Practice partners', 'Two members, one script, <em>ten good minutes.</em>', 'Post what you want to practise and when you are free. Another member answers.') +
    '<div class="f-side f-side--r"><div class="f-stack">' + [['JR', '#c98c5a', 'Jenna R.', 'Foundation first call', 'Tue or Thu, 9–11 AM ET', 2], ['MT', '#5f8b78', 'Marcus T.', 'Price conversation', 'Weekday evenings, 6 PM CT', 1], ['SO', '#8a7aa8', 'Sofia O.', 'Ordering appointment opening', 'Fridays, 12 PM PT', 0]].map(function (r) {
      return card('', '', '<div class="post">' + av(r[0], r[1]) + '<div><p><b>' + r[2] + '</b> <span class="chip chip--sand">Looking for a partner</span></p><h3>' + r[3] + '</h3><p class="muted">' + r[4] + '</p><div class="row-btns"><button type="button" class="btn btn--pine btn--sm" data-volunteer>I can practise with you</button><small class="muted">' + r[5] + (r[5] === 1 ? ' reply' : ' replies') + '</small></div></div></div>');
    }).join('') + '</div><aside>' + card('Ask for a partner', '', '<label class="f-l">What do you want to practise?<input class="f-in" placeholder="Foundation first call"></label><label class="f-l">When are you free?<input class="f-in" placeholder="Tue 9–11 AM"></label><label class="f-l">Your time zone<select class="f-in"><option>Eastern</option><option>Central</option><option>Mountain</option><option>Pacific</option></select></label><div class="row-btns">' + toastBtn('Post my request', 'Posted. You will get an email when someone answers.', 'btn--apricot') + '</div>') + '</aside></div>',
    'The practice partner board from Community, now next to the AI practice call, because both answer the same need.');

  /* ================= MARKETING ================= */
  F.EVENTS = [
    { n: 'Harbor Light Children’s Fund', e: 'Winter Gala', d: 'Dec 12', s: 'Booked', w: '24 miles', c: 'Laura Bell', r: 'Event Director', next: 'Print the certificate', day: 12 },
    { n: 'Maple Grove Animal Rescue', e: 'Paws & Pearls Dinner', d: 'Jan 23', s: 'In conversation', w: '11 miles', c: 'Tom Avery', r: 'Fundraising Chair', next: 'Call back on Tuesday', day: 24 },
    { n: 'Riverside Hospital Friends', e: 'Spring Benefit', d: 'Mar 6', s: 'Emailed', w: '18 miles', c: 'Nadia Cole', r: 'Development Manager', next: 'Second follow-up', day: 26 },
    { n: 'Northfield School Trust', e: 'Auction Night', d: 'Mar 20', s: 'New', w: '7 miles', c: 'Owen Hart', r: 'Parent Volunteer Lead', next: 'Make the first call', day: 23 },
    { n: 'Bright Steps Foundation', e: 'Annual Luncheon', d: 'Apr 17', s: 'New', w: '32 miles', c: 'Ellen Marsh', r: 'Director', next: 'Send the first email', day: 25 },
    { n: 'City Youth Orchestra', e: 'Autumn Concert Gala', d: 'Oct 9', s: 'Done', w: '9 miles', c: 'Paul Reyes', r: 'Manager', next: 'Ask to return next year', day: 9 }
  ];
  F.add('events', 'marketing', 'Event board',
    head('My marketing · Event board', 'Every gala, <em>one clear next step.</em>', 'Open an event for its contacts, email, phone script, activity and results.', '<div class="row-btns">' + toastBtn('Sync my tracker', 'Your Google tracker is up to date: 6 events.', 'btn--pine') + toastBtn('Import a list', 'In the real site you can upload a CSV or download the blank template.', 'btn--line') + '</div>') +
    '<div class="stat4" data-a><div><strong>6</strong><small>events you follow</small></div><div><strong>1</strong><small>booked</small></div><div><strong>11</strong><small>leads so far</small></div><div><strong>$6,800</strong><small>sales from events</small></div></div>' +
    tabs('ev', [['Board', '<div class="kan" id="evKan"></div>'], ['List', '<div class="f-table" id="evTable"></div>'], ['This month', '<div id="evCal"></div>']]),
    'Statuses, contacts, scripts, activity and results come straight from the current Event Board. The board shows the next step on every card, so nothing waits forgotten.');

  F.add('mcal', 'marketing', 'Marketing calendar',
    head('My marketing · 2027', 'Twelve months, <em>no empty ones.</em>', 'Plan events, client outreach, print and studio promotions. Click a card to move it forward.', toastBtn('+ Add a card', 'In the real site you can write a new card here.', 'btn--apricot btn--lg')) +
    '<div class="legend legend--pad" data-a><span><i class="dot dot--a"></i>Event</span><span><i class="dot dot--b"></i>Client outreach</span><span><i class="dot dot--c"></i>Print & product</span><span><i class="dot dot--d"></i>Studio promotion</span></div><div class="months" data-a>' +
    [['January', ['a|Paws & Pearls Dinner', 'b|New Year letter']], ['February', ['d|Family portrait week']], ['March', ['a|Spring Benefit', 'a|School Auction Night']], ['April', ['a|Annual Luncheon', 'c|New price guide']], ['May', ['b|Mother’s Day calls']], ['June', ['d|Graduation sessions']], ['July', []], ['August', ['c|Partner display']], ['September', ['b|Past clients invited back']], ['October', ['a|Concert Gala']], ['November', ['d|Holiday wall art']], ['December', ['a|Winter Gala', 'b|Thank-you cards']]].map(function (m) {
      return '<div class="month' + (m[1].length ? '' : ' month--empty') + '"><h4>' + m[0] + '</h4>' + (m[1].map(function (c) { var p = c.split('|'); return '<button type="button" class="mcard mcard--' + p[0] + '" data-move><span>' + p[1] + '</span><small>Planned</small></button>'; }).join('') || '<p>Nothing planned yet.</p><a class="link" href="#scan">Find an event →</a>') + '</div>';
    }).join('') + '</div>' +
    card('Where my leads come from', '<a class="link" href="#goals">Goal sheet →</a>', '<div class="f-table"><table><thead><tr><th>Source</th><th>Lead goal</th><th>Leads now</th><th>Booking goal</th><th>Booked now</th></tr></thead><tbody><tr><td>Charity auctions</td><td>40</td><td>31</td><td>20</td><td>14</td></tr><tr><td>Referrals</td><td>36</td><td>38</td><td>24</td><td>26</td></tr><tr><td>Partner displays</td><td>24</td><td>12</td><td>10</td><td>5</td></tr><tr><td>Past clients</td><td>30</td><td>27</td><td>22</td><td>20</td></tr></tbody></table></div>'),
    'The Marketing Calendar and the lead source table, together. An empty month speaks up and offers a next step.');

  F.add('scan', 'marketing', 'Find new events',
    head('Find new events', 'New galas near you, <em>ready every morning.</em>', 'Your own ChatGPT looks for charity events close to your studio and saves them to your tracker, with contacts and driving distance.') +
    '<div class="f-2">' + card('Your scan', '<span class="chip chip--win">Ready</span>', '<ul class="kv"><li><span>Studio</span><b>Ellison Portrait Co.</b></li><li><span>Search area</span><b>Up to 35 miles</b></li><li><span>Causes you care about</span><b>Children, animals</b></li><li><span>Saves to</span><b>My event tracker</b></li></ul><div class="row-btns"><button type="button" class="btn btn--apricot" data-custom="Daily Local Gala Scan">Copy my prompt</button>' + toastBtn('Change my details', 'Your details come from your profile.') + '</div>') +
    card('How it works', '', '<ol class="steps3"><li><b>Copy your prompt</b><small>It already has your studio details.</small></li><li><b>Paste it into ChatGPT</b><small>It looks for events and contacts.</small></li><li><b>See them on your board</b><small>Each one comes with a first step.</small></li></ol><p class="hint">No Google account? Use the blank template and import your list instead.</p>') + '</div>',
    'The Daily Gala Scan, explained in three steps. It works with a Google tracker or with a simple file.');

  /* ================= NUMBERS ================= */
  F.add('goals', 'numbers', 'Goal sheet',
    head('My numbers · Goal sheet', 'Your goal, <em>broken into real sessions.</em>', 'Start with the big picture. Open a genre to see its session types. Change a number and the totals follow.', toastBtn('Import my goal sheet', 'In the real site you can upload your spreadsheet here.', 'btn--line')) +
    '<div class="stat4" data-a><div><strong id="gGoal">$210,000</strong><small>sales goal</small></div><div><strong>$186,200</strong><small>so far this year</small></div><div><strong id="gSess">118</strong><small>sessions needed</small></div><div><strong id="gPct">89%</strong><small>of the goal reached</small></div></div>' +
    card('Goals by genre', '<span class="muted">Click a genre to open it</span>', '<div class="genres" id="genres"></div>') +
    '<div class="f-2">' + card('Lead sources', '', '<ul class="bars"><li><span>Charity auctions</span><i style="--w:78%"></i><b>31 of 40</b></li><li><span>Referrals</span><i style="--w:100%"></i><b>38 of 36</b></li><li><span>Partner displays</span><i style="--w:50%" class="lo"></i><b>12 of 24</b></li><li><span>Past clients</span><i style="--w:90%"></i><b>27 of 30</b></li></ul>') +
    card('What this means', '', '<p class="big-note">Partner displays are your quiet spot. <b>One new display</b> could bring about 6 more leads by spring.</p><div class="row-btns"><a href="#mcal" class="btn btn--pine btn--sm">Plan a display <span class="arr">→</span></a></div>', 'note') + '</div>',
    'The Goal Sheet keeps genres, session types and lead sources. Totals are worked out for the member, and one sentence explains what the table means.');

  F.add('phoneboard', 'numbers', 'Phone board',
    head('My numbers · Phone board', 'Every booked call, <em>counted in seconds.</em>', 'Type your counts at the end of each day. The totals and the difference are worked out for you.') +
    card('Week of November 16', '<span class="muted" id="pbSaved">Saved to your account</span>', '<div class="f-table"><table id="pb"><thead><tr><th>Day</th><th>Incoming</th><th>Outgoing</th><th>Events</th><th>Goal</th><th>+/−</th></tr></thead><tbody>' + [['Monday', 1, 1, 0, 2], ['Tuesday', 2, 0, 0, 2], ['Wednesday', 0, 1, 0, 2], ['Thursday', 1, 1, 1, 2], ['Friday', 1, 0, 0, 1]].map(function (r) {
      return '<tr><th scope="row">' + r[0] + '</th>' + [1, 2, 3, 4].map(function (k) { return '<td><input type="number" min="0" inputmode="numeric" value="' + r[k] + '" aria-label="' + r[0] + ' ' + ['', 'incoming', 'outgoing', 'events', 'goal'][k] + '"></td>'; }).join('') + '<td class="pb__d"></td></tr>';
    }).join('') + '</tbody><tfoot><tr><th>Total</th><td></td><td></td><td></td><td></td><td></td></tr></tfoot></table></div>') +
    card('', '', '<p class="big-note" id="pbNote"></p>', 'note'),
    'The same weekday board as today. It adds up while the member types and says the result in one plain sentence.');

  /* ================= COMMUNITY ================= */
  F.add('calendar', 'community', 'Calendar',
    head('Calendar', 'One calendar, <em>every call.</em>', 'Click a class to see its topic and join.', toastBtn('Add to my calendar', 'In the real site this connects Google, Apple or Outlook.', 'btn--line')) +
    '<div class="f-side f-side--r"><article class="card" data-a><div class="card__head"><h3>November 2026</h3><span class="muted">Times in Eastern</span></div><div class="cal" id="cal"></div></article><aside><article class="card" id="calDay" data-a></article></aside></div>',
    'The group calendar with class pages behind every date. The day panel shows only what the member needs: topic, time, and one button.');

  F.add('shared', 'community', "Members' homework",
    head('Members’ homework', 'See how <em>other studios did it.</em>', 'Work that members chose to share, sorted by stage of the Client Journey.') +
    '<div class="fchips" id="shF" data-a><button type="button" class="on" data-k="All">All</button><button type="button" data-k="Marketing">Marketing</button><button type="button" data-k="Sales">Sales</button><button type="button" data-k="Artistic">Artistic</button></div><div class="lib" id="shList" data-a>' +
    [['Marketing', P4, 'JR', '#c98c5a', 'Jenna R.', 'My 12-month calendar', 'Stage 1 · Lead Generation', 18], ['Artistic', P1, 'MT', '#5f8b78', 'Marcus T.', 'Auction sign, final version', 'Stage 1 · Lead Generation', 24], ['Sales', P2, 'SO', '#8a7aa8', 'Sofia O.', 'My first call script', 'Stage 3 · Discovery Call', 9], ['Artistic', P3, 'DL', '#a0616a', 'Dana L.', 'Gift certificate design', 'Stage 1 · Lead Generation', 31]].map(function (s) {
      return '<article class="card share" data-kind="' + s[0] + '"><img src="' + IMG(s[1], 500) + '" alt=""><div class="share__b"><small class="muted">' + s[6] + '</small><h3>' + s[5] + '</h3><div class="post post--s">' + av(s[2], s[3]) + '<b>' + s[4] + '</b></div><div class="row-btns"><button class="cheer" data-cheer><span>👏</span> <b>' + s[7] + '</b></button>' + toastBtn('Ask a question', 'In the real site you can write a comment here.') + '</div></div></article>';
    }).join('') + '</div>',
    'Shared homework with likes and comments, as today. Pictures come first, because members learn fastest by looking.');

  F.add('howdoi', 'community', 'How do I…',
    head('How do I…', 'Ask once, <em>help everyone.</em>', 'Answers from the team and from other members.') +
    '<div class="lib-bar" data-a><label class="search search--lg"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><input id="hdQ" aria-label="Search questions" placeholder="Search a question"></label>' + toastBtn('Ask a question', 'In the real site you can write your question here.', 'btn--apricot') + '</div><div id="hdList" class="f-stack">' +
    [['How do I find the materials from the last class?', 'Open Learn, then This month. Pick the class. Recordings, homework and resources are all on that card.', 'Team answer', 14], ['How do I join a live call?', 'Press Join on the class, or go to the Calendar and click the date.', 'Team answer', 11], ['How do I hand in homework?', 'Open Learn, then My homework. Add a link or a screenshot and press Hand in.', 'Team answer', 8], ['How do I change my goals?', 'Open My Numbers, then Goal sheet. Change any number and the totals update.', 'Team answer', 6], ['How do I connect my own ChatGPT?', 'Open My profile, then AI & connections. There are three steps with pictures.', 'Member answer', 5]].map(function (q) {
      return '<details class="card qa qa--lg" data-a><summary><span>' + q[0] + '</span><small class="chip ' + (q[2] === 'Team answer' ? 'chip--win' : 'chip--sand') + '">' + q[2] + '</small></summary><p>' + q[1] + '</p><button class="cheer" data-cheer><span>🙋</span> Me too <b>' + q[3] + '</b></button></details>';
    }).join('') + '</div>',
    'The How Do I page, with the team’s checked answers first. “Me too” shows David which questions come up most.');

  F.add('requests', 'community', 'Requests',
    head('Requests', 'Ask for what <em>you need.</em>', 'Suggest a feature, a lesson or an idea. Vote for what matters to you, and see what the team answers.') +
    '<div class="f-side f-side--r"><div class="f-stack">' + [['A lesson on newborn pricing', 'Lesson', 22, 'Planned', 'David: “Good one. It is planned for February.”'], ['Remind me by text before a class', 'Feature', 17, 'Looking into it', ''], ['More examples of auction displays', 'Idea', 12, 'Done', 'Team: “Added. See the Library, under Templates.”']].map(function (r) {
      return card('', '', '<div class="vote"><button type="button" class="vote__b" data-vote aria-label="Vote"><span>▲</span><b>' + r[2] + '</b></button><div><p><span class="chip chip--sand">' + r[1] + '</span> <span class="chip ' + (r[3] === 'Done' ? 'chip--win' : 'chip--apricot') + '">' + r[3] + '</span></p><h3>' + r[0] + '</h3>' + (r[4] ? '<p class="muted">' + r[4] + '</p>' : '') + '</div></div>');
    }).join('') + '</div><aside>' + card('New request', '', '<label class="f-l">What do you need?<textarea class="f-in" rows="3" placeholder="Write it in your own words"></textarea></label><label class="f-l">Type<select class="f-in"><option>Feature</option><option>Lesson</option><option>Feedback</option><option>Idea</option></select></label>' + toastBtn('Send my request', 'Sent. Other members can now vote for it.', 'btn--apricot')) + '</aside></div>',
    'Requests, votes and replies, unchanged in function. Members can see that their voice moves things.');

  /* ================= ACCOUNT ================= */
  F.add('profile', 'account', 'My profile',
    head('My profile', 'Your studio, <em>in your words.</em>', 'These details fill your scripts, emails and prompts for you.') +
    tabs('pf', [
      ['About me', '<div class="f-2">' + card('Contact details', '', '<div class="post">' + '<div class="avatar avatar--me avatar--lg">ME</div>' + toastBtn('Change photo', 'In the real site you can upload a photo.') + '</div><label class="f-l">Full name<input class="f-in" value="Maya Ellison"></label><label class="f-l">Phone<input class="f-in" value="(555) 010-0142"></label><label class="f-l">Birthday<input class="f-in" value="April 12"></label>') + card('My studio', '', '<label class="f-l">Studio name<input class="f-in" value="Ellison Portrait Co."></label><label class="f-l">Website<input class="f-in" value="ellisonportrait.example"></label><label class="f-l">How my studio sounds<input class="f-in" value="Warm, calm, a little playful"></label>' + toastBtn('Save', 'Saved to your account.', 'btn--apricot')) + '</div>'],
      ['AI & connections', '<div class="f-2">' + card('Use my own ChatGPT', '<span class="chip chip--win">Connected</span>', '<ol class="steps3"><li><b>Create my private link</b><small>Only you can see it.</small></li><li><b>Paste it into ChatGPT</b><small>We show you where, with pictures.</small></li><li><b>Ask a question</b><small>It answers from David’s material.</small></li></ol>') + card('My event tracker', '<span class="chip chip--win">Up to date</span>', '<p class="muted">Your Google Sheet with events and contacts. We read it for your Event board.</p><div class="row-btns">' + toastBtn('Open my tracker', 'In the real site this opens your Google Sheet.') + toastBtn('Check the connection', 'Your tracker connects and can be updated.') + '</div>') + card('My AI key', '', '<p class="muted">For practice calls and Ask Studio Vision inside the site. Your key is stored safely and never shown again.</p><ul class="kv"><li><span>Status</span><b>Working</b></li></ul>') + '</div>'],
      ['Password & emails', '<div class="f-2">' + card('Password', '', toastBtn('Change my password', 'In the real site you get a safe link by email.')) + card('Emails I get', '', '<ul class="checks">' + check('A reminder before each class', '', 1) + check('When David replies', '', 1) + check('When someone answers my post', '', 1) + '</ul>') + '</div>']
    ]),
    'Profile, tracker link, the member’s own AI and password, in three quiet tabs instead of one long page.');

  F.add('help', 'account', 'Help',
    head('Help', 'Lost? <em>Start with these six.</em>', '') +
    '<ol class="six" data-a>' + [['Tell us your why', 'vision'], ['Meet David for your goals', 'calendar'], ['Check your goal sheet', 'goals'], ['Do your evaluation', 'evaluation'], ['Connect your tools', 'profile'], ['Open this month’s unit', 'unit']].map(function (x, i) { return '<li><a href="#' + x[1] + '"><i>' + (i + 1) + '</i><b>' + x[0] + '</b><span class="arr">→</span></a></li>'; }).join('') + '</ol>' +
    '<div class="f-2">' + card('What the lights mean', '', '<ul class="lights"><li><i class="tl tl--green"></i>World class. Keep it going.</li><li><i class="tl tl--amber"></i>It works. This is where you grow.</li><li><i class="tl tl--red"></i>Not consistent yet. David will help.</li></ul>') + card('Still stuck?', '', '<p class="muted">Ask Studio Vision answers from David’s material. If it does not know, it says so and sends your question to the team.</p><div class="row-btns"><button type="button" class="btn btn--apricot btn--sm" data-ask>Ask Studio Vision</button><a href="#howdoi" class="btn btn--line btn--sm">How do I…</a></div>') + '</div>',
    'The Help manual starts with the same six steps as today, and each step opens the right page.');

  var MORE = [['Learn', 'unit', 'book', 'This month, homework, Power Hour, library'], ['Practice', 'practice', 'phone', 'AI practice call and partners'], ['My marketing', 'events', 'board', 'Event board, calendar, new events'], ['Calendar & Community', 'community', 'cal', 'Calls, wins, shared homework, requests'], ['My profile', 'profile', 'user', 'Studio details and connections'], ['Help', 'help', 'help', 'Six steps to start']];
  F.add('more', 'account', 'Menu', head('Menu', 'Where to <em>next?</em>', '') + '<div class="morelist">' + MORE.map(function (m) { return '<a class="card" href="#' + m[1] + '">' + svg(m[2]) + '<div><strong>' + m[0] + '</strong><small class="muted">' + m[3] + '</small></div></a>'; }).join('') + '<button type="button" class="card" data-ask>' + svg('chat') + '<div><strong>Ask Studio Vision</strong><small class="muted">Answers from David’s material</small></div></button><a class="card" href="#coach">' + svg('swap') + '<div><strong>See the coach side</strong><small class="muted">What David and his team see</small></div></a></div>', 'On a phone, everything else lives behind one tab.');
})();
