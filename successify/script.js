/* Successify home page prototypes: shared behaviour (chat, pop-ups, forms, lists). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var URLRX = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;
  var ICON = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z"/></svg>'
  };

  /* ---------------- content ---------------- */
  var SERVICES = {
    ai: { t: 'AI Strategy & Implementation', g: 'Grow', c: 'mint', ic: 'chip', d: 'Find where AI saves time and money, then put it to work in your business.', b: ['Identify and automate key processes', 'AI tools to save time and reduce costs', 'Integrate AI into your existing systems', 'Tailored implementation and training'] },
    web: { t: 'Website Design & Build', g: 'Build', c: 'blue', ic: 'monitor', d: 'Bespoke, accessible websites built to convert visitors into enquiries.', b: ['Bespoke, modern and responsive design', 'Built for performance and conversion', 'User-friendly and accessible (WCAG)', 'Mobile, tablet and desktop ready'] },
    dev: { t: 'Custom Development', g: 'Build', c: 'lav', ic: 'code', d: 'Tailored software, integrations and workflows that fit how you work.', b: ['Tailored solutions for your business', 'Secure, scalable and high performance', 'API and third-party integrations', 'Full testing, launch and support'] },
    platform: { t: 'Platform & Web Apps', g: 'Build', c: 'peach', ic: 'layers', d: 'Client, learner and member portals with the features your users need.', b: ['End-to-end platform development', 'Client, learner or member portals', 'Custom features and user journeys', 'Scalable for future growth'] },
    auto: { t: 'Automation & Workflows', g: 'Grow', c: 'peach', ic: 'bolt', d: 'Remove repetitive admin with joined-up, automated workflows.', b: ['Map and simplify your processes', 'Automate forms, approvals and follow-ups', 'Connect the tools you already use', 'Clear reporting on time saved'] },
    brand: { t: 'Branding & Design', g: 'Grow', c: 'pink', ic: 'brush', d: 'A clear, consistent brand across web, social and print.', b: ['Brand strategy and positioning', 'Logo and visual identity design', 'Marketing and campaign materials', 'Design for web, social and print'] },
    cloud: { t: 'Cloud & Infrastructure', g: 'Run', c: 'sky', ic: 'cloud', d: 'Secure, reliable cloud set-up that grows with you and controls costs.', b: ['Cloud setup, migration and optimisation', 'Secure and reliable infrastructure', 'Scalable to meet your demand', 'Cost control and performance monitoring'] },
    hosting: { t: 'Hosting & Domains', g: 'Run', c: 'green', ic: 'server', d: 'Fast, secure hosting and domain management in one place.', b: ['Fast, secure and reliable hosting', 'Domain registration and management', 'Built-in security and backups', 'Plans that grow with you'] },
    seo: { t: 'SEO & Digital Growth', g: 'Grow', c: 'mint', ic: 'chart', d: 'Be found by the right people and turn traffic into enquiries.', b: ['Improve your search engine rankings', 'On-site and technical SEO', 'Content and keyword strategy', 'Ongoing performance reporting'] },
    support: { t: 'Ongoing Support & Management', g: 'Run', c: 'green', ic: 'headset', d: 'A team that looks after your systems so you can focus on your business.', b: ['System updates and performance checks', 'Security monitoring and issue resolution', 'Continuous improvements', 'Flexible support plans'] }
  };
  var SVG = {
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8 20.5h8M12 16.5v4"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L11 15.8 8.2 13z"/><path d="M7.5 14.2c-2 0-3.5 1.6-3.5 3.6 0 1.4-1 2.2-2 2.2 1 1.3 2.7 2 4.4 2 2.6 0 4.6-2 4.6-4.4z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.4 11 4 4 0 0 1 17.5 19z"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h.01M11 17.5h.01"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M6 16v-4M11 16V9M16 16v-6M20 5l-5 4-4-3-6 4"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="7" rx="1.5"/><rect x="17.5" y="13" width="4" height="7" rx="1.5"/><path d="M19.5 20a3 3 0 0 1-3 2H13"/></svg>'
  };
  /* sector templates: [key, sector, group, title, desc, features[], accent] */
  var TEMPLATES = [
    ['adult-care', 'Adult Care', 'Care & support', 'Adult Care Website', 'A professional, compliance-ready website for adult care providers.', ['Modern & accessible', 'Service pages included', 'Easy to update'], '#0fb98f'],
    ['education', 'Education', 'Education & training', 'Education & Training Website', 'For training providers, tutors and education organisations.', ['Course listings & bookings', 'Learner area (optional)', 'Mobile responsive'], '#2f7cf6'],
    ['childrens-services', 'Children’s Services', 'Children & families', 'Children’s Services Website', 'A modern website for children’s services and support organisations.', ['Service & referral pages', 'Meet the team section', 'Policy & safeguarding area'], '#7b4ff0'],
    ['early-years', 'Early Years', 'Education & training', 'Early Years Website', 'For nurseries and pre-schools, with clear information for parents.', ['Room & session pages', 'Enquiry and visit forms', 'Parent information hub'], '#f59e0b'],
    ['childminders', 'Childminders', 'Children & families', 'Childminder Website', 'A simple, friendly site that helps parents find and contact you.', ['Availability & fees page', 'Daily routine section', 'Quick enquiry form'], '#ec4899'],
    ['fostering', 'Fostering', 'Children & families', 'Fostering Agency Website', 'Help prospective foster carers understand the journey and get in touch.', ['Become a carer journey', 'Information events', 'Enquiry tracking'], '#f97316'],
    ['childrens-homes', 'Children’s Homes', 'Care & support', 'Children’s Home Website', 'Present your home, ethos and policies clearly to professionals.', ['Home & ethos pages', 'Referral information', 'Policies & documents'], '#8b5cf6'],
    ['leaving-care', 'Leaving Care', 'Care & support', 'Leaving Care Website', 'Support young people moving on with clear, accessible information.', ['Support pathways', 'Accommodation pages', 'Referral forms'], '#10b981'],
    ['social-workers', 'Social Workers', 'Care & support', 'Social Work Practice Website', 'For independent social work practices and consultancies.', ['Services & expertise', 'Team profiles', 'Secure contact form'], '#e11d48']
  ];

  /* ---------------- modal ---------------- */
  var lastFocus = null;
  function modal(title, body, opts) {
    opts = opts || {};
    closeModal(true);
    lastFocus = document.activeElement;
    var ov = document.createElement('div');
    ov.className = 'sx-ov'; ov.id = 'sx-ov';
    ov.innerHTML = '<div class="sx-modal' + (opts.wide ? ' wide' : '') + (opts.xl ? ' xl' : '') + '" role="dialog" aria-modal="true" aria-labelledby="sx-mt"><div class="sx-mh"><h3 id="sx-mt">' + title + '</h3><button type="button" class="sx-x" aria-label="Close">' + ICON.x + '</button></div><div class="sx-mb">' + body + '</div></div>';
    document.body.appendChild(ov);
    document.documentElement.classList.add('sx-lock');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) closeModal(); });
    $('.sx-x', ov).addEventListener('click', function () { closeModal(); });
    requestAnimationFrame(function () { ov.classList.add('on'); var f = $('input,textarea,select,button:not(.sx-x)', $('.sx-mb', ov)) || $('.sx-x', ov); try { f.focus({ preventScroll: true }); } catch (e) { } });
    return $('.sx-mb', ov);
  }
  function closeModal(quiet) {
    var ov = $('#sx-ov'); if (!ov) return;
    ov.remove(); document.documentElement.classList.remove('sx-lock');
    if (!quiet && lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) { }
  }
  function toast(msg) {
    var t = $('.sx-toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'sx-toast', role: 'status' }));
    t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 3400);
  }
  function fieldErr(form, msg, input) {
    var e = $('.sx-err', form); if (!e) { e = document.createElement('p'); e.className = 'sx-err'; e.setAttribute('role', 'alert'); form.appendChild(e); }
    e.textContent = msg; e.hidden = !msg;
    $$('[aria-invalid]', form).forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
    if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
    return false;
  }

  /* ---------------- UK office hours ---------------- */
  function ukNow() {
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      var wd = p.filter(function (x) { return x.type === 'weekday'; })[0].value, hr = parseInt(p.filter(function (x) { return x.type === 'hour'; })[0].value, 10) % 24;
      return { open: ['Sat', 'Sun'].indexOf(wd) < 0 && hr >= 9 && hr < 17 };
    } catch (e) { return { open: false }; }
  }
  var HOURS = 'Monday to Friday, 9am to 5pm (UK time). Closed at weekends and on UK bank holidays.';

  /* ---------------- live chat ---------------- */
  var URGENT = /(site|website|server|email|e-mail|portal|system|checkout|payment)s?\s*(is |are )?(down|offline|not working|broken|crashed)|hack|breach|malware|virus|ransom|phish|outage|can.?t log ?in|locked out|data (loss|leak)|urgent|emergency|asap|right now|immediately/i;
  var TOPICS = ['Build a new website', 'Free AI report', 'Technical support', 'Hosting & cloud', 'Custom development', 'General enquiry'];
  var chat = { open: false, step: 'topic', data: {}, urgent: false, done: false };
  function buildChat() {
    var l = document.createElement('button');
    l.type = 'button'; l.className = 'sx-launch'; l.setAttribute('aria-label', 'Open live chat'); l.innerHTML = ICON.chat + '<i class="dot"></i>';
    var p = document.createElement('section');
    p.className = 'sx-chat'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Live chat'); p.hidden = true;
    p.innerHTML = '<header><span class="av">' + ICON.spark + '</span><div><b>Successify support</b><small class="st"></small></div><button type="button" class="sx-x" aria-label="Close chat">' + ICON.x + '</button></header>' +
      '<div class="msgs" aria-live="polite"></div><div class="chips"></div>' +
      '<form class="cf"><label class="vh" for="sx-ci">Type your message</label><textarea id="sx-ci" rows="1" placeholder="Type your message…"></textarea><button type="submit" aria-label="Send">' + ICON.send + '</button></form>' +
      '<p class="foot">Prototype chat: messages are not sent or stored.</p>';
    document.body.appendChild(l); document.body.appendChild(p);
    chat.l = l; chat.p = p; chat.msgs = $('.msgs', p); chat.chips = $('.chips', p); chat.ta = $('textarea', p);
    l.addEventListener('click', function () { openChat(); });
    $('.sx-x', p).addEventListener('click', closeChat);
    $('form', p).addEventListener('submit', function (e) { e.preventDefault(); send(chat.ta.value); });
    chat.ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(chat.ta.value); } });
    chat.chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) send(b.textContent); });
  }
  function status() { var o = ukNow().open; $('.st', chat.p).innerHTML = '<i class="' + (o ? 'on' : 'off') + '"></i>' + (o ? 'Online now · team available' : 'Team offline · we reply next working day'); }
  function bubble(t, who, extra) {
    var d = document.createElement('div'); d.className = 'm ' + who + (extra ? ' ' + extra : '');
    d.innerHTML = t; chat.msgs.appendChild(d); chat.msgs.scrollTop = chat.msgs.scrollHeight;
  }
  function bot(t, chips, extra) {
    chat.busy = true; chat.chips.innerHTML = '';
    var ty = document.createElement('div'); ty.className = 'm b typing'; ty.innerHTML = '<i></i><i></i><i></i>'; chat.msgs.appendChild(ty); chat.msgs.scrollTop = chat.msgs.scrollHeight;
    setTimeout(function () {
      ty.remove(); bubble(t, 'b', extra); chat.busy = false;
      chat.chips.innerHTML = (chips || []).map(function (c) { return '<button type="button">' + esc(c) + '</button>'; }).join('');
    }, 650);
  }
  function ask() {
    var s = chat.step;
    if (s === 'topic') bot('Hi there 👋 I’m the Successify assistant. What can we help you with today?', TOPICS);
    else if (s === 'detail') bot('Thanks. In a sentence or two, what would you like to achieve or what is happening?');
    else if (s === 'name') bot('Got it. What’s your name?');
    else if (s === 'email') bot('And the best email address to reach you on?');
    else if (s === 'company') bot('Which company or organisation are you with? (Type “skip” if you’d rather not say.)', ['Skip']);
    else if (s === 'phone') bot('Would you like a call back? Leave a phone number, or type “skip”.', ['Skip']);
  }
  function hoursLine() { return ukNow().open ? 'Our team is online now (' + HOURS.split('.')[0] + ').' : 'Our team is offline right now. We’re available ' + HOURS.split('.')[0].toLowerCase() + ', and we’ll reply then.'; }
  function send(text) {
    text = String(text || '').trim(); if (!text || chat.busy) return;
    bubble(esc(text), 'u'); chat.ta.value = '';
    var s = chat.step;
    if (s !== 'name' && s !== 'email' && s !== 'phone' && URGENT.test(text) && !chat.urgent) {
      chat.urgent = true;
      bot('<span class="flag">Priority</span> This sounds urgent, so I’ve flagged it for the team to see first. ' + esc(hoursLine()) + ' I just need a few details so we can reach you.', null, 'pri');
      chat.data.detail = chat.data.detail || text; chat.step = 'name'; setTimeout(ask, 900); return;
    }
    if (s === 'topic') { chat.data.topic = text; chat.step = 'detail'; ask(); return; }
    if (s === 'detail') { chat.data.detail = text; chat.step = 'name'; ask(); return; }
    if (s === 'name') { if (text.replace(/[^A-Za-zÀ-ɏ]/g, '').length < 2) return bot('Please type your name using letters (at least 2).'); chat.data.name = text; chat.step = 'email'; ask(); return; }
    if (s === 'email') { if (!EMAIL.test(text)) return bot('That email address doesn’t look right. Could you check it?'); chat.data.email = text; chat.step = 'company'; ask(); return; }
    if (s === 'company') { chat.data.company = /^skip$/i.test(text) ? '' : text; chat.step = 'phone'; ask(); return; }
    if (s === 'phone') {
      if (!/^skip$/i.test(text) && !(/^\+?[\d\s()-]+$/.test(text) && text.replace(/\D/g, '').length >= 10 && text.replace(/\D/g, '').length <= 13)) return bot('Please enter a UK phone number (10 to 13 digits), or type “skip”.');
      chat.data.phone = /^skip$/i.test(text) ? '' : text; chat.step = 'done'; chat.done = true;
      var first = chat.data.name.split(/\s+/)[0];
      bot('Thanks, ' + esc(first) + '. ' + (chat.urgent ? 'Your request is marked <b>priority</b>. ' : '') + 'A member of the team will pick this up and reply by email' + (chat.data.phone ? ' or phone' : '') + '. ' + esc(hoursLine()) + '<br><small>Prototype: nothing has been sent.</small>', ['Request a free AI report', 'Start again']);
      return;
    }
    if (s === 'done') {
      if (/start again/i.test(text)) { chat.step = 'topic'; chat.data = {}; chat.urgent = false; chat.done = false; ask(); return; }
      if (/ai report/i.test(text)) { closeChat(); openReport(); return; }
      bot('Thanks, I’ve added that to your request.');
    }
  }
  function openChat(prefill) {
    if (!chat.p) return;
    closeModal(true);
    chat.open = true; chat.p.hidden = false; chat.l.classList.add('hide'); document.documentElement.classList.add('sx-chat-open');
    status();
    if (!chat.msgs.children.length) {
      bubble('Hi there 👋 I’m the Successify assistant. I can answer quick questions, flag anything urgent and pass you to our team.', 'b');
      bubble('<b>Team hours:</b> ' + esc(HOURS), 'b', 'note');
      if (prefill) { chat.step = 'topic'; send(prefill); }
      else { chat.chips.innerHTML = TOPICS.map(function (c) { return '<button type="button">' + esc(c) + '</button>'; }).join(''); }
    } else if (prefill) send(prefill);
    setTimeout(function () { chat.ta.focus(); }, 40);
  }
  function closeChat() { if (!chat.p) return; chat.open = false; chat.p.hidden = true; chat.l.classList.remove('hide'); document.documentElement.classList.remove('sx-chat-open'); chat.l.focus({ preventScroll: true }); }

  /* ---------------- modals: contact, auth, services ---------------- */
  function contactModal() {
    var o = ukNow().open;
    var b = modal('Contact Successify',
      '<p class="sx-hours"><i class="' + (o ? 'on' : 'off') + '"></i><b>' + (o ? 'We’re open now.' : 'We’re closed right now.') + '</b> ' + esc(HOURS) + '</p>' +
      '<div class="sx-opts">' +
      '<button type="button" data-o="chat"><b>Start live chat</b><span>Chat with our team in real time.</span></button>' +
      '<button type="button" data-o="call"><b>Request a call</b><span>Pick a time and we’ll call you.</span></button>' +
      '<button type="button" data-o="ticket"><b>Raise a ticket</b><span>Log a support request for existing clients.</span></button>' +
      '<button type="button" data-o="report"><b>Free AI report</b><span>Tell us about your business.</span></button></div>');
    b.addEventListener('click', function (e) { var x = e.target.closest('[data-o]'); if (!x) return; var o2 = x.dataset.o; if (o2 === 'chat') openChat(); else if (o2 === 'call') callModal(); else if (o2 === 'ticket') ticketModal(); else openReport(); });
  }
  function simpleForm(title, intro, fields, okTitle, okText) {
    var b = modal(title, '<p class="sx-sub">' + intro + '</p><form class="sx-form" novalidate>' + fields + '<button type="submit" class="sx-btn">Send ' + ICON.arrow + '</button><p class="sx-sm">Prototype: nothing is sent or stored.</p></form>');
    var f = $('form', b);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = $$('[data-req]', f).filter(function (i) { return !i.value.trim() || (i.type === 'email' && !EMAIL.test(i.value.trim())) || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 10); })[0];
      if (bad) return fieldErr(f, bad.getAttribute('data-req'), bad);
      var n = (f.elements.name && f.elements.name.value.trim().split(/\s+/)[0]) || '';
      b.innerHTML = '<div class="sx-ok">' + ICON.check + '<h4>' + esc(okTitle + (n ? ', ' + n : '')) + '</h4><p>' + esc(okText) + '</p><button type="button" class="sx-btn ghost" data-close>Close</button></div>';
      $('[data-close]', b).addEventListener('click', function () { closeModal(); });
    });
    return b;
  }
  function callModal() {
    simpleForm('Request a call', 'Choose a time that suits you. Calls are made ' + HOURS.split('.')[0].toLowerCase() + '.',
      '<label>Your name<input name="name" autocomplete="name" data-req="Please enter your name."></label><label>Phone number<input name="tel" type="tel" autocomplete="tel" data-req="Please enter a phone number with at least 10 digits."></label><label>Best time<select name="time"><option>Morning (9am–12pm)</option><option>Afternoon (12pm–5pm)</option></select></label><label>What would you like to talk about?<textarea name="msg" rows="3"></textarea></label>',
      'Thanks', 'We’ll call you at your chosen time on the next working day.');
  }
  function ticketModal() {
    simpleForm('Raise a support ticket', 'For existing clients. Describe the issue and how urgent it is.',
      '<label>Your name<input name="name" autocomplete="name" data-req="Please enter your name."></label><label>Email<input name="email" type="email" autocomplete="email" data-req="Please enter a valid email address."></label><label>Priority<select name="p"><option>Normal</option><option>High: something is not working</option><option>Urgent: site or system is down</option></select></label><label>Describe the issue<textarea name="msg" rows="3" data-req="Please describe the issue."></textarea></label>',
      'Ticket logged', 'Our support team will reply by email. Urgent tickets are seen first during office hours.');
  }
  function authModal(mode) {
    var up = mode === 'up';
    var b = modal(up ? 'Create your account' : 'Log in to your portal',
      '<div class="sx-seg" role="tablist"><button type="button" role="tab" data-m="in" class="' + (up ? '' : 'on') + '">Log in</button><button type="button" role="tab" data-m="up" class="' + (up ? 'on' : '') + '">Create account</button></div>' +
      '<form class="sx-form" novalidate>' + (up ? '<label>Your name<input name="n" autocomplete="name"></label><label>Company<input name="c" autocomplete="organization"></label>' : '') +
      '<label>Email<input name="e" type="email" autocomplete="email"></label><label>Password<input name="p" type="password" autocomplete="' + (up ? 'new-password' : 'current-password') + '"></label>' +
      '<button type="submit" class="sx-btn">' + (up ? 'Create account' : 'Log in') + ' ' + ICON.arrow + '</button>' +
      '<p class="sx-sm">Your portal brings projects, AI reports, files, approvals, invoices and support tickets into one place.</p></form>');
    b.addEventListener('click', function (e) { var t = e.target.closest('[data-m]'); if (t) authModal(t.dataset.m); });
    var f = $('form', b);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { return f.elements[n] ? f.elements[n].value.trim() : ''; };
      if (up && g('n').replace(/[^A-Za-zÀ-ɏ]/g, '').length < 2) return fieldErr(f, 'Please enter your name.', f.elements.n);
      if (!EMAIL.test(g('e'))) return fieldErr(f, 'Please enter a valid email address.', f.elements.e);
      if (g('p').length < 8) return fieldErr(f, 'Your password needs at least 8 characters.', f.elements.p);
      b.innerHTML = '<div class="sx-ok">' + ICON.check + '<h4>This is a design prototype</h4><p>The client and admin portals are not switched on yet, so nothing was saved.</p><div class="sx-row"><button type="button" class="sx-btn" data-chat>Chat with the team</button><button type="button" class="sx-btn ghost" data-close>Close</button></div></div>';
      $('[data-close]', b).addEventListener('click', function () { closeModal(); });
    });
  }
  function serviceModal(key) {
    var s = SERVICES[key]; if (!s) return;
    var b = modal(s.t, '<div class="sx-svc c-' + s.c + '"><span class="ic">' + SVG[s.ic] + '</span><p>' + esc(s.d) + '</p></div><ul class="sx-ticks">' + s.b.map(function (x) { return '<li>' + ICON.check + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="sx-row"><button type="button" class="sx-btn" data-r>Get a free AI report ' + ICON.arrow + '</button><button type="button" class="sx-btn ghost" data-c>Ask about this</button></div>');
    b.addEventListener('click', function (e) {
      if (e.target.closest('[data-r]')) openReport('I’m interested in ' + s.t.toLowerCase() + '. ');
      if (e.target.closest('[data-c]')) openChat('I’d like to know more about ' + s.t);
    });
  }

  /* ---------------- free AI report ---------------- */
  function sampleReport() {
    modal('Example AI report', '<p class="sx-tag">Example content · not a real report</p><div class="sx-rep"><div class="row"><b>Automation opportunities</b><span>Online enquiry form feeding your CRM; automatic booking reminders; invoice follow-ups.</span></div><div class="row"><b>Cost-saving ideas</b><span>Combine overlapping software subscriptions; move hosting to a managed plan.</span></div><div class="row"><b>Growth and efficiency</b><span>Improve mobile page speed; add clearer calls to action on service pages.</span></div><div class="row"><b>Recommended solutions</b><span>Ready-to-go website for your sector, booking system integration, monthly SEO.</span></div></div><div class="sx-row"><button type="button" class="sx-btn" data-r>Request my free report ' + ICON.arrow + '</button></div>', { wide: true }).addEventListener('click', function (e) { if (e.target.closest('[data-r]')) openReport(); });
  }
  function reportStep2Html() {
    return '<div class="sx-form"><label>Your name<input name="name" autocomplete="name"></label><label>Work email<input name="email" type="email" autocomplete="email"></label><label>Company name<input name="company" autocomplete="organization"></label><label>Company size<select name="size"><option value="">Choose (optional)</option><option>Just me</option><option>2–9 people</option><option>10–49 people</option><option>50–249 people</option><option>250+ people</option></select></label><label class="chk"><input type="checkbox" name="ok"> I agree to Successify contacting me about my report.</label></div>';
  }
  function submitReport(f, data, done) {
    var g = function (n) { return f.elements[n] ? f.elements[n].value.trim() : ''; };
    if (g('name').replace(/[^A-Za-zÀ-ɏ]/g, '').length < 2) return fieldErr(f, 'Please enter your name.', f.elements.name);
    if (!EMAIL.test(g('email'))) return fieldErr(f, 'Please enter a valid work email address.', f.elements.email);
    if (!f.elements.ok.checked) return fieldErr(f, 'Please tick the box so we can send you your report.', f.elements.ok);
    done(g('name').split(/\s+/)[0]);
  }
  function thanksHtml(first) {
    return '<div class="sx-ok">' + ICON.check + '<h4>Thanks, ' + esc(first) + '. Your request is in.</h4><p>Our team will review your details and send your free AI report by email. If anything is unclear, we’ll get in touch first.</p><p class="sx-sm">Prototype: nothing has been sent or stored.</p><div class="sx-row"><button type="button" class="sx-btn" data-sample>See an example report</button><button type="button" class="sx-btn ghost" data-chat>Chat with the team</button></div></div>';
  }
  function wireThanks() { }
  /* inline report forms: <form data-report> with textarea[name=about], input[name=url], input[type=file] */
  function inlineReport(f) {
    f.noValidate = true;
    var ta = $('textarea[name=about]', f), cnt = $('[data-count]', f), file = $('input[type=file]', f), urlRow = $('[data-urlrow]', f), more = $('[data-morerow]', f);
    if (ta && cnt) ta.addEventListener('input', function () { cnt.textContent = ta.value.length + ' / 500'; });
    $$('[data-reveal]', f).forEach(function (b) {
      b.addEventListener('click', function () {
        var t = $('[data-' + b.dataset.reveal + 'row]', f);
        if (b.dataset.reveal === 'file') { file.click(); return; }
        if (t) { t.hidden = !t.hidden; b.classList.toggle('on', !t.hidden); if (!t.hidden) $('input,textarea', t).focus(); }
      });
    });
    if (file) file.addEventListener('change', function () { var n = $('[data-filename]', f); if (n) n.textContent = file.files.length ? file.files.length + ' file' + (file.files.length > 1 ? 's' : '') + ' attached: ' + file.files[0].name + (file.files.length > 1 ? '…' : '') : ''; $('[data-reveal=file]', f).classList.toggle('on', !!file.files.length); });
    $$('[data-goal]', document).forEach(function (c) {
      c.addEventListener('click', function () {
        $$('[data-goal]').forEach(function (x) { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); });
        if (ta && !ta.value.trim()) { ta.value = c.dataset.goal + ' '; ta.dispatchEvent(new Event('input')); }
        ta && ta.focus();
      });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var stage = f.getAttribute('data-stage') || '1';
      if (stage === '1') {
        if (!ta.value.trim() || ta.value.trim().length < 10) return fieldErr(f, 'Tell us a little about your business first (at least 10 characters).', ta);
        var u = $('input[name=url]', f);
        if (u && u.value.trim() && !URLRX.test(u.value.trim())) { if (urlRow) urlRow.hidden = false; return fieldErr(f, 'That website address doesn’t look right, for example yourcompany.co.uk.', u); }
        fieldErr(f, '');
        var hold = $('[data-step2]', f);
        if (hold) {
          f.setAttribute('data-stage', '2'); hold.innerHTML = reportStep2Html(); hold.hidden = false;
          $$('[data-step1]', f).forEach(function (x) { x.hidden = true; });
          $$('.sx-steps li', f).forEach(function (li, i) { li.classList.toggle('on', i === 1); li.classList.toggle('done', i === 0); });
          var sb = $('[data-submit]', f); if (sb) sb.innerHTML = 'Send my free report ' + ICON.arrow;
          var bk = $('[data-back]', f); if (bk) bk.hidden = false;
          $('input', hold).focus();
        } else {
          openReport(ta.value.trim(), true);
        }
        return;
      }
      submitReport(f, {}, function (first) {
        $$('.sx-steps li', f).forEach(function (li) { li.classList.remove('on'); li.classList.add('done'); });
        var box = $('[data-body]', f) || f;
        box.innerHTML = thanksHtml(first); wireThanks(box);
        var ac = $('.acts', f); if (ac) ac.hidden = true;
      });
    });
    var bk = $('[data-back]', f);
    if (bk) bk.addEventListener('click', function () {
      f.setAttribute('data-stage', '1'); $('[data-step2]', f).hidden = true; $$('[data-step1]', f).forEach(function (x) { x.hidden = false; });
      $$('.sx-steps li', f).forEach(function (li, i) { li.classList.toggle('on', i === 0); li.classList.remove('done'); });
      $('[data-submit]', f).innerHTML = (f.getAttribute('data-label') || 'Next') + ' ' + ICON.arrow; bk.hidden = true; fieldErr(f, '');
    });
  }
  function openReport(prefill, skipStep1) {
    var inline = $('form[data-report][data-primary]');
    if (inline && !skipStep1 && !$('#sx-ov') && !chat.open) {
      var y = inline.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: 'smooth' });
      var ta = $('textarea[name=about]', inline);
      if (ta && prefill && !ta.value.trim()) { ta.value = prefill; ta.dispatchEvent(new Event('input')); }
      setTimeout(function () { (ta || inline).focus({ preventScroll: true }); inline.classList.add('pulse'); setTimeout(function () { inline.classList.remove('pulse'); }, 1400); }, 450);
      return;
    }
    if (chat.open) closeChat();
    var b = modal('Request your free AI report',
      '<form class="sx-form" novalidate>' + (skipStep1 ? '<input type="hidden" name="about">' : '<label>Tell us about your business<textarea name="about" rows="3" maxlength="500" placeholder="What you do, who you serve and what you’d like to achieve…"></textarea></label><label>Website (optional)<input name="url" inputmode="url" placeholder="yourcompany.co.uk"></label>') +
      reportStep2Html().replace(/^<div class="sx-form">|<\/div>$/g, '') +
      '<button type="submit" class="sx-btn">Send my free report ' + ICON.arrow + '</button><p class="sx-sm">Free and no obligation. Prototype: nothing is sent.</p></form>');
    var f = $('form', b);
    if (prefill) { if (skipStep1) f.elements.about.value = prefill; else { f.elements.about.value = prefill; } }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!skipStep1 && f.elements.about.value.trim().length < 10) return fieldErr(f, 'Tell us a little about your business first (at least 10 characters).', f.elements.about);
      if (!skipStep1 && f.elements.url.value.trim() && !URLRX.test(f.elements.url.value.trim())) return fieldErr(f, 'That website address doesn’t look right, for example yourcompany.co.uk.', f.elements.url);
      submitReport(f, {}, function (first) { b.innerHTML = thanksHtml(first); wireThanks(b); });
    });
  }

  /* ---------------- generic paginated list with tabs ---------------- */
  function pager(host, opts) {
    var st = { tab: opts.tabs[0], page: 1 };
    var tabs = document.createElement('div'); tabs.className = 'sx-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', opts.label);
    var list = $(opts.list, host);
    var pg = document.createElement('div'); pg.className = 'sx-pg'; pg.innerHTML = '<p class="show" aria-live="polite"></p><nav aria-label="' + esc(opts.label) + ' pages"></nav>';
    var tabsHost = $(opts.tabsHost || '[data-tabs]', host) || host;
    tabsHost.appendChild(tabs); list.parentNode.insertBefore(pg, list.nextSibling);
    function per() { return typeof opts.per === 'function' ? opts.per() : opts.per; }
    function draw(scroll) {
      var f = opts.items.filter(function (it) { return st.tab === opts.tabs[0] || opts.group(it) === st.tab; });
      var n = per(), pages = Math.max(1, Math.ceil(f.length / n)); if (st.page > pages) st.page = pages;
      var a = (st.page - 1) * n, b = Math.min(f.length, a + n);
      tabs.innerHTML = opts.tabs.map(function (t) { var c = t === opts.tabs[0] ? opts.items.length : opts.items.filter(function (it) { return opts.group(it) === t; }).length; return '<button type="button" role="tab" aria-selected="' + (t === st.tab) + '" class="' + (t === st.tab ? 'on' : '') + '" data-t="' + esc(t) + '">' + esc(t) + ' <span>' + c + '</span></button>'; }).join('');
      list.innerHTML = f.slice(a, b).map(opts.render).join('');
      $('.show', pg).textContent = 'Showing ' + (f.length ? a + 1 : 0) + '–' + b + ' of ' + f.length;
      var h = '<button type="button" data-p="' + (st.page - 1) + '"' + (st.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">Prev</button>';
      for (var i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === st.page ? ' class="on" aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button>';
      h += '<button type="button" data-p="' + (st.page + 1) + '"' + (st.page === pages ? ' disabled' : '') + ' aria-label="Next page">Next</button>';
      $('nav', pg).innerHTML = h;
      if (scroll) { var y = host.getBoundingClientRect().top + window.scrollY - 90; if (window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' }); }
      if (opts.after) opts.after();
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { st.tab = b.dataset.t; st.page = 1; draw(); } });
    pg.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b && !b.disabled) { st.page = +b.dataset.p; draw(true); } });
    var lastPer = per(); window.addEventListener('resize', function () { if (per() !== lastPer) { lastPer = per(); draw(); } });
    draw();
    return { draw: draw, st: st };
  }

  /* services list */
  function buildServices() {
    var host = $('[data-services]'); if (!host) return;
    var keys = Object.keys(SERVICES);
    pager(host, {
      label: 'Services', list: '.svc-list', tabs: ['All services', 'Build', 'Grow', 'Run'], per: 6,
      items: keys, group: function (k) { return SERVICES[k].g; },
      render: function (k) {
        var s = SERVICES[k];
        return '<article class="svc c-' + s.c + '"><div class="svc-top"><span class="ic">' + SVG[s.ic] + '</span><span class="grp">' + s.g + '</span></div><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p><ul>' + s.b.slice(0, 3).map(function (x) { return '<li>' + ICON.check + esc(x) + '</li>'; }).join('') + '</ul><div class="svc-acts"><button type="button" class="lnk" data-service="' + k + '">Learn more ' + ICON.arrow + '</button><button type="button" class="lnk2" data-reportq="I’m interested in ' + esc(s.t.toLowerCase()) + '. ">Free AI report</button></div></article>';
      }
    });
  }

  /* ready-to-go templates */
  function mini(t) {
    return '<div class="mini" style="--a:' + t[6] + '"><div class="bar"><i></i><i></i><i></i><span></span></div><div class="hero"><div><b>' + esc(t[1]) + '</b><small>Your organisation</small><em></em></div><div class="shape"></div></div><div class="cols"><i></i><i></i><i></i></div></div>';
  }
  function buildTemplates() {
    var host = $('[data-templates]'); if (!host) return;
    var listMode = false;
    var p = pager(host, {
      label: 'Ready-to-go websites', list: '.tpl-list', tabs: ['All sectors', 'Care & support', 'Children & families', 'Education & training'],
      per: function () { return window.innerWidth < 700 ? 3 : 6; },
      items: TEMPLATES, group: function (t) { return t[2]; },
      render: function (t) {
        return '<article class="tpl"><button type="button" class="tpl-prev" data-customise="' + t[0] + '" aria-label="Preview and customise ' + esc(t[3]) + '">' + mini(t) + '</button><div class="tpl-b"><span class="sec">' + esc(t[1]) + '</span><h3>' + esc(t[3]) + '</h3><p>' + esc(t[4]) + '</p><ul>' + t[5].map(function (x) { return '<li>' + ICON.check + esc(x) + '</li>'; }).join('') + '</ul><button type="button" class="sx-btn sm" data-customise="' + t[0] + '">View &amp; customise ' + ICON.arrow + '</button></div></article>';
      },
      after: function () { $('.tpl-list', host).classList.toggle('as-list', listMode); }
    });
    $$('[data-view]', host).forEach(function (b) {
      b.addEventListener('click', function () { listMode = b.dataset.view === 'list'; $$('[data-view]', host).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); p.draw(); });
    });
  }
  function customiseModal(key) {
    var t = TEMPLATES.filter(function (x) { return x[0] === key; })[0] || TEMPLATES[0];
    var cols = ['#0fb98f', '#0f172a', '#2f7cf6', '#7b4ff0', '#ec4899', '#f97316'];
    var b = modal('Customise your website', '<p class="sx-tag">' + esc(t[3]) + ' · interactive preview</p><div class="cz">' +
      '<div class="cz-prev" style="--a:' + t[6] + '">' + mini(t) + '<p class="sx-sm">Preview updates as you choose colours and style.</p></div>' +
      '<form class="sx-form cz-f" novalidate>' +
      '<fieldset><legend><i>1</i>Add your branding</legend><div class="sx-row"><label class="up">Upload your logo<input type="file" accept="image/*,.svg"><span data-fn>PNG, JPG or SVG</span></label><button type="button" class="sx-btn ghost sm" data-nologo>No logo? We can design one</button></div></fieldset>' +
      '<fieldset><legend><i>2</i>Choose your colour</legend><div class="sw">' + cols.map(function (c, i) { return '<button type="button" style="--c:' + c + '" class="' + (c === t[6] ? 'on' : '') + '" aria-label="Colour ' + (i + 1) + '" data-col="' + c + '"></button>'; }).join('') + '<label class="cus">Custom<input type="color" value="' + t[6] + '"></label></div></fieldset>' +
      '<fieldset><legend><i>3</i>Pick a style</legend><div class="sty"><button type="button" class="on" data-sty="modern"><b>Modern</b><small>Clean &amp; professional</small></button><button type="button" data-sty="friendly"><b>Friendly</b><small>Welcoming &amp; open</small></button><button type="button" data-sty="bold"><b>Bold</b><small>Strong &amp; impactful</small></button></div></fieldset>' +
      '<fieldset><legend><i>4</i>Add extras (optional)</legend><div class="ex">' + ['Bookings', 'Client portal', 'Payments', 'Analytics', 'Integrations (CRM, LMS)'].map(function (x) { return '<label><input type="checkbox" name="ex" value="' + x + '"> ' + x + '</label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend><i>5</i>How would you like it?</legend><div class="own"><label><input type="radio" name="own" value="buy" checked><span><b>Purchase outright</b><small>Own it 100% with no ongoing fees</small></span></label><label><input type="radio" name="own" value="rent"><span><b>Hosted &amp; managed</b><small>Monthly plan with updates and support included</small></span></label></div></fieldset>' +
      '<fieldset><legend><i>6</i>Your details</legend><div class="two"><label>Your name<input name="name" autocomplete="name"></label><label>Email<input name="email" type="email" autocomplete="email"></label></div><label>Anything else? (optional)<textarea name="msg" rows="2" placeholder="e.g. add a booking form, link to our existing system"></textarea></label></fieldset>' +
      '<button type="submit" class="sx-btn">Submit customisation request ' + ICON.arrow + '</button><p class="sx-sm">Prototype: nothing is sent or stored.</p></form></div>', { xl: true });
    var prev = $('.cz-prev', b), f = $('form', b);
    b.addEventListener('click', function (e) {
      var c = e.target.closest('[data-col]'); if (c) { $$('[data-col]', b).forEach(function (x) { x.classList.toggle('on', x === c); }); prev.style.setProperty('--a', c.dataset.col); }
      var s = e.target.closest('[data-sty]'); if (s) { $$('[data-sty]', b).forEach(function (x) { x.classList.toggle('on', x === s); }); prev.setAttribute('data-style', s.dataset.sty); }
      if (e.target.closest('[data-nologo]')) toast('Noted: we’ll include logo design in your request.');
    });
    $('input[type=color]', b).addEventListener('input', function (e) { $$('[data-col]', b).forEach(function (x) { x.classList.remove('on'); }); prev.style.setProperty('--a', e.target.value); });
    $('.up input', b).addEventListener('change', function (e) { $('[data-fn]', b).textContent = e.target.files[0] ? e.target.files[0].name + ' (not uploaded)' : 'PNG, JPG or SVG'; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.elements.name.value.trim().replace(/[^A-Za-zÀ-ɏ]/g, '').length < 2) return fieldErr(f, 'Please enter your name.', f.elements.name);
      if (!EMAIL.test(f.elements.email.value.trim())) return fieldErr(f, 'Please enter a valid email address.', f.elements.email);
      var first = f.elements.name.value.trim().split(/\s+/)[0];
      b.innerHTML = '<div class="sx-ok">' + ICON.check + '<h4>Thanks, ' + esc(first) + '. Your request is in.</h4><p>We’ll prepare a branded preview of your ' + esc(t[3].toLowerCase()) + ' and email you to arrange a short call.</p><p class="sx-sm">Prototype: nothing has been sent or stored.</p><div class="sx-row"><button type="button" class="sx-btn ghost" data-close>Close</button></div></div>';
      $('[data-close]', b).addEventListener('click', function () { closeModal(); });
    });
  }

  /* ---------------- misc UI ---------------- */
  function nav() {
    var menu = $('#menu'), burger = $('.burger');
    if (burger && menu) burger.addEventListener('click', function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('sx-menu', o); });
    $$('.has-dd > button').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function (e) { e.stopPropagation(); var li = b.parentNode, o = !li.classList.contains('open'); $$('.has-dd.open').forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); if (o) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); } });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.has-dd')) $$('.has-dd.open').forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); });
    if (menu) $$('a[href^="#"]', menu).forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); document.documentElement.classList.remove('sx-menu'); if (burger) burger.setAttribute('aria-expanded', 'false'); $$('.has-dd.open').forEach(function (x) { x.classList.remove('open'); }); }); });
    var hd = $('header.site'); if (hd) { var on = function () { hd.classList.toggle('scrolled', window.scrollY > 10); }; window.addEventListener('scroll', on, { passive: true }); on(); }
  }
  function faqs() {
    $$('.faq-q').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () { var it = b.parentNode, a = $('.faq-a', it), o = it.classList.toggle('open'); b.setAttribute('aria-expanded', o); a.style.maxHeight = o ? a.scrollHeight + 'px' : 0; });
    });
  }
  function newsletter() {
    $$('form.news').forEach(function (f) {
      f.noValidate = true;
      var m = document.createElement('p'); m.className = 'nmsg'; m.setAttribute('role', 'status'); f.appendChild(m);
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var i = $('input', f), v = i.value.trim();
        if (!EMAIL.test(v)) { m.textContent = 'Please enter a valid email address.'; m.className = 'nmsg err'; i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
        i.setAttribute('aria-invalid', 'false'); i.value = ''; m.textContent = 'Thanks for subscribing. (Prototype: nothing is stored.)'; m.className = 'nmsg ok';
      });
    });
  }
  function steps() {
    $$('[data-journey]').forEach(function (j) {
      var bs = $$('[data-js]', j), panes = $$('[data-jp]', j), i = 0, timer;
      function set(n, user) { i = n; bs.forEach(function (b, k) { b.classList.toggle('on', k === n); b.classList.toggle('done', k < n); b.setAttribute('aria-selected', k === n); }); panes.forEach(function (p, k) { p.hidden = k !== n; }); clearTimeout(timer); if (!user) timer = setTimeout(function () { set((i + 1) % bs.length); }, 4200); }
      bs.forEach(function (b, k) { b.addEventListener('click', function () { set(k, true); }); });
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { set(0); io.disconnect(); } }, { threshold: .4 }); io.observe(j);
    });
  }
  function ownToggle() {
    $$('[data-own]').forEach(function (w) {
      var bs = $$('[data-ow]', w), ps = $$('[data-op]', w);
      bs.forEach(function (b) { b.addEventListener('click', function () { bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); ps.forEach(function (p) { p.classList.toggle('on', p.dataset.op === b.dataset.ow); }); }); });
    });
  }
  function portalTabs() {
    $$('[data-ptabs]').forEach(function (w) {
      var bs = $$('[data-pt]', w), ps = $$('[data-pp]', w);
      bs.forEach(function (b) { b.addEventListener('click', function () { bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); ps.forEach(function (p) { p.hidden = p.dataset.pp !== b.dataset.pt; }); }); });
    });
  }
  function reveal() {
    var els = $$('.rv'); if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .08 });
    els.forEach(function (e, i) { e.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(e); });
  }
  function heroReport() {
    $$('[data-demo-report]').forEach(function (r) {
      var lis = $$('li', r), done = $('.done', r), k = 0;
      function run() {
        r.classList.remove('go'); lis.forEach(function (l) { l.classList.remove('on'); }); if (done) done.classList.remove('on'); k = 0;
        void r.offsetWidth; r.classList.add('go');
        var t = setInterval(function () { if (k < lis.length) { lis[k++].classList.add('on'); } else { clearInterval(t); if (done) done.classList.add('on'); setTimeout(run, 4200); } }, 650);
      }
      setTimeout(run, 500);
    });
  }
  /* keep the chat button off text, buttons and arrows */
  function launcherGuard() {
    var l = chat.l, tick = false;
    function hits(r) {
      var pts = [[r.left + 4, r.top + 4], [r.right - 4, r.top + 4], [r.left + 4, r.bottom - 4], [r.right - 4, r.bottom - 4], [(r.left + r.right) / 2, (r.top + r.bottom) / 2]], seen = [];
      l.style.visibility = 'hidden';
      pts.forEach(function (p) { (document.elementsFromPoint(p[0], p[1]) || []).forEach(function (e) { if (seen.indexOf(e) < 0) seen.push(e); }); });
      l.style.visibility = '';
      for (var i = 0; i < seen.length; i++) {
        var e = seen[i];
        if (e === document.body || e === document.documentElement || e.closest('.sx-chat,.sx-launch')) continue;
        if (e.matches('button,a,input,textarea,select')) { var bb = e.getBoundingClientRect(); if (bb.right > r.left - 6 && bb.left < r.right + 6 && bb.bottom > r.top - 6 && bb.top < r.bottom + 6) return true; }
        var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n, c = 0;
        while ((n = w.nextNode()) && c++ < 60) {
          if (!n.nodeValue.trim()) continue;
          var rg = document.createRange(); rg.selectNodeContents(n); var rs = rg.getClientRects();
          for (var k = 0; k < rs.length; k++) { var q = rs[k]; if (q.right > r.left - 6 && q.left < r.right + 6 && q.bottom > r.top - 6 && q.top < r.bottom + 6) return true; }
        }
      }
      return false;
    }
    function run() { tick = false; if (chat.open) return; var r = l.getBoundingClientRect(); if (r.width) l.classList.toggle('dim', hits(r)); }
    ['scroll', 'resize'].forEach(function (ev) { window.addEventListener(ev, function () { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true }); });
    document.addEventListener('click', function () { setTimeout(run, 60); });
    setTimeout(run, 800);
  }

  /* ---------------- one click handler for data-actions ---------------- */
  function actions() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-chat],[data-contact],[data-auth],[data-report],[data-reportq],[data-service],[data-customise],[data-sample],[data-call],[data-ticket]');
      if (!t) return;
      if (t.closest('form[data-report]') && t.matches('[data-report]')) return;
      e.preventDefault();
      if (t.hasAttribute('data-chat')) openChat(t.getAttribute('data-chat') || undefined);
      else if (t.hasAttribute('data-contact')) contactModal();
      else if (t.hasAttribute('data-auth')) authModal(t.getAttribute('data-auth'));
      else if (t.hasAttribute('data-reportq')) openReport(t.getAttribute('data-reportq'));
      else if (t.hasAttribute('data-report')) openReport();
      else if (t.hasAttribute('data-service')) serviceModal(t.getAttribute('data-service'));
      else if (t.hasAttribute('data-customise')) customiseModal(t.getAttribute('data-customise'));
      else if (t.hasAttribute('data-sample')) sampleReport();
      else if (t.hasAttribute('data-call')) callModal();
      else if (t.hasAttribute('data-ticket')) ticketModal();
      var m = $('#menu'); if (m) { m.classList.remove('open'); document.documentElement.classList.remove('sx-menu'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if ($('#sx-ov')) closeModal(); else if (chat.open) closeChat(); else { $$('.has-dd.open').forEach(function (x) { x.classList.remove('open'); }); var m = $('#menu'); if (m && m.classList.contains('open')) { m.classList.remove('open'); document.documentElement.classList.remove('sx-menu'); } }
    });
  }

  function init() {
    buildChat(); nav(); actions(); buildServices(); buildTemplates(); faqs(); newsletter(); steps(); ownToggle(); portalTabs(); reveal(); heroReport();
    $$('form[data-report]').forEach(inlineReport);
    launcherGuard();
    window.SX = { openChat: openChat, modal: modal, closeModal: closeModal, openReport: openReport };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
