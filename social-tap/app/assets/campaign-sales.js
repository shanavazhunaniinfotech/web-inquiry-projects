/* B17 · one campaign builder. Adds "What should customers do?" as the first step of Create a campaign.
   "Just create content" hands over to the existing 8-step content flow unchanged; the other goals run a 6-step sales path (#sx-1 … #sx-6). */
(function () {
  var X = window.SX; if (!X) return;
  var D = X.D, esc = X.esc, money = X.money, $ = X.$, $$ = X.$$;
  var S = window.SX_START || { hash: location.hash, search: location.search };
  var sp = new URLSearchParams(S.search);
  // links into the content flow keep working exactly as before
  if (sp.has('c') || sp.has('q') || sp.has('from') || /#step-\d/.test(S.hash)) return;

  var KEY = 'st-sx-camp';
  var GOALS = {
    buy: ['shopping-bag', 'Buy', 'Products, preorders, bundles or downloads', 'Buy now', ['product', 'bundle', 'digital'], 'spring'],
    book: ['calendar-check', 'Book', 'Fill appointments or tables', 'Book a time', ['service', 'reservation'], 'halo'],
    enquire: ['chat-circle-text', 'Enquire or enter', 'Enquiries, quotes, surveys or competitions', 'Send', ['enquiry', 'form'], 'grind'],
    claim: ['ticket', 'Claim', 'An in-store offer, free sample or gift card', 'Claim offer', ['voucher'], 'grind'],
    signup: ['user-plus', 'Sign up', 'A trial, app install, membership or mailing list', 'Sign up', ['signup'], 'grind'],
    register: ['users-three', 'Register', 'Sell places on a class or event', 'Register', ['event'], 'grind']
  };
  var STEPS = ['What should customers do?', 'The offer', 'Rules and checkout', 'Creator rewards', 'Where to send people', 'Review and publish'];
  // what the creator makes; the placements are the ones you chose, with the same names, plus an optional poster (QA B-290)
  var DELIV = [['story', 'Instagram story', 'IG'], ['reel', 'Instagram Reel', 'RL'], ['tiktok', 'TikTok video', 'TT'], ['short', 'YouTube Short', 'YT']], QR = ['qr', 'In-store QR poster', 'QR'];
  function places() { return DELIV.filter(function (d) { return C.deliv.indexOf(d[0]) > -1; }).concat([QR]); }
  function syncPlaces() { var off = C.noPlace || []; C.places = places().filter(function (p) { return p === QR ? C.places.indexOf('qr') > -1 : off.indexOf(p[0]) < 0; }).map(function (p) { return p[0]; }); }
  function newId() { return 'CMP-' + (Date.now() % 100000 + 20000); }
  function blank() { return { id: newId(), step: 1, goal: '', title: '', biz: '', items: [], disc: 10, deliver: 'delivery', accept: '24 hours', term: '14', qs: ['phone'], cancel: '48 hours before. After that, the deposit is kept.', comm: 10, lead: 12, model: '', postFee: 150, win: '7 days', creator: '', invited: [], send: 'page', url: '', places: ['story'], added: [], deliv: ['story'], start: '23 Mar 2026', end: '19 Apr 2026', collect: '', payMode: '', dep: '', done: {}, party: '2–6', tdep: 'none', tiers: ['std'], checkin: true, waitlist: true, perm: true, count: 'redeem', proof: '', renew: '3', code: '', disclose: false, status: 'draft', snap: null, saved: '' }; }
  // every campaign keeps its own copy, so a new one never opens or changes one you already sent (QA B-252)
  var SAVED = 'st-sx-camps', C;
  function saved() { try { return JSON.parse(localStorage.getItem(SAVED)) || {}; } catch (e) { return {}; } }
  try { C = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { C = null; }
  if (sp.get('camp')) C = saved()[sp.get('camp')] || (C && C.id === sp.get('camp') ? C : blank());
  else if (!C || !sp.has('sales')) C = C && C.step && /#sx-\d/.test(S.hash) ? C : blank();
  if (!C.done) { C.done = {}; if (C.status !== 'draft') [1, 2, 3, 4, 5].forEach(function (k) { C.done[k] = 1; }); }
  function nowTxt() { var d = new Date(), h = d.getHours(); return d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear() + ', ' + (h % 12 || 12) + ':' + ('0' + d.getMinutes()).slice(-2) + (h < 12 ? 'am' : 'pm'); }
  function save() { C.saved = nowTxt(); try { localStorage.setItem(KEY, JSON.stringify(C)); var all = saved(); all[C.id] = C; localStorage.setItem(SAVED, JSON.stringify(all)); } catch (e) { /* private mode */ } var s = $('#sxc-saved'); if (s) s.innerHTML = '<i class="ph-bold ph-cloud-check"></i>Saved ' + esc(C.saved.replace(/^.*, /, '')); }
  var G = function () { return GOALS[C.goal] || null; };
  // ------------------------------------------------------------------ ST2 · "Link to a page": which page the campaign sends customers to
  var K = window.stLink;
  // everyone from Find my people who works with the brand can lead, not only the four with a demo login (QA B-264)
  var LOGIN = Object.keys(D.CREATORS);
  if (K && K.FACES) Object.keys(K.FACES).forEach(function (k) { var f = K.FACES[k]; if (!D.CREATORS[k]) D.CREATORS[k] = { id: k, name: f[0], img: X.IMG + f[1], handle: f[2], code: f[0].split(' ')[0].toUpperCase() + '10' }; });
  function freeCode(k) { var b = D.CREATORS[k].code.replace(/\d+$/, ''); return b + ['15', '20', '25', '30'].filter(function (n) { return !D.CODES.some(function (x) { return x.code === b + n; }); })[0]; }
  var LINK = 'st-cw-link';
  var KIND2GOAL = { order: 'buy', appointment: 'book', reservation: 'book', ticket: 'register', claim: 'claim', enquiry: 'enquire' };
  function linked() { return K && C.page ? K.page(C.page) : null; }
  // the account you are in comes first; another business only when this one sells nothing of that kind (QA B-258)
  function homeBiz(k) { var b = X.biz && X.biz() !== 'all' && X.biz() || 'grind'; return D.CATALOGUE.some(function (c) { return c.biz === b && GOALS[k][4].indexOf(c.type) > -1; }) ? b : GOALS[k][5]; }
  function setGoal(k) { if (C.goal !== k) { C.items = []; C.biz = homeBiz(k); C.qs = k === 'enquire' ? ['people', 'postcode'] : ['phone']; C.payMode = ''; if (k === 'signup') C.model = 'lead'; } C.goal = k; }
  function linkPage(p) {
    C.page = p ? p.id : '';
    try { localStorage.setItem(LINK, C.page); } catch (e) { /* private mode */ }
    if (p) { var g = KIND2GOAL[p.kind]; if (g && C.goal !== 'content') setGoal(g); C.biz = p.biz;
      // a page the brand made here is also the offer: add it to the catalogue list and tick it
      if (p.mine && p.price != null) { C.added = (C.added || []).filter(function (x) { return x.id !== p.id; }); C.added.push({ id: p.id, biz: p.biz, type: p.cat || 'product', name: p.name, price: p.price, stock: 'New', st: 'Live', src: 'Social Tap', img: p.img, isNew: true }); if (C.items.indexOf(p.id) < 0) C.items.push(p.id); } }
  }
  if (K && sp.get('linked') && K.page(sp.get('linked'))) { linkPage(K.page(sp.get('linked'))); }
  function linkBlock() {
    var p = linked();
    return '<section class="card sxc-link" aria-labelledby="sxc-link-h"><div class="card-head"><h2 id="sxc-link-h"><i class="ph-duotone ph-link"></i>Link to a page</h2>' + (p ? '<span class="badge b-green no-dot"><i class="ph-bold ph-check"></i>Linked</span>' : '<span class="badge no-dot">Recommended</span>') + '</div>' +
      '<p class="small muted">The product, shop or booking page people land on when they tap a creator\'s link. You can change it later in Campaign connections.</p>' +
      (p ? '<div class="cx-page"><img class="cx-thumb" src="' + X.IMG + esc(p.img) + '" alt=""><div class="cx-pm"><b>' + esc(p.name) + '</b><small>' + esc(p.type) + ' · ' + esc(D.BIZ[p.biz].name) + '</small></div><div class="cx-acts"><a class="btn btn-sm btn-ghost" href="' + esc(K.url(p.path)) + '" target="_blank" rel="noopener"><i class="ph-bold ph-arrow-square-out"></i>Open page</a><button type="button" class="btn btn-sm btn-ghost" id="sxc-link-pick"><i class="ph-bold ph-swap"></i>Change</button><button type="button" class="btn btn-sm btn-ghost" id="sxc-link-rm"><i class="ph-bold ph-x"></i>Remove</button></div></div>'
        : '<div class="row wrap mt-8" style="gap:8px"><button type="button" class="btn btn-sm btn-dark" id="sxc-link-pick"><i class="ph-bold ph-list-magnifying-glass"></i>Choose one of my pages</button><button type="button" class="btn btn-sm btn-ghost" id="sxc-link-new"><i class="ph-bold ph-plus"></i>Create a new page</button></div>') + '</section>';
  }
  function wireLink() {
    var pick = $('#sxc-link-pick'), nw = $('#sxc-link-new'), rm = $('#sxc-link-rm');
    if (pick) pick.addEventListener('click', function () { window.stPagePicker({ biz: C.biz || X.biz(), current: C.page, returnTo: 'campaign-new', beforeCreate: save, onPick: function (p) { linkPage(p); save(); go(1, false); X.toast('Linked to ' + p.name + (KIND2GOAL[p.kind] ? '. Goal set to ' + GOALS[KIND2GOAL[p.kind]][1] + '.' : '')); } }); });
    if (nw) nw.addEventListener('click', function () { window.stPageCreate({ biz: C.biz || (X.biz() !== 'all' ? X.biz() : ''), returnTo: 'campaign-new', before: save }); });
    if (rm) rm.addEventListener('click', function () { linkPage(null); save(); go(1, false); X.toast('Page removed. You can link one later in Campaign connections.'); });
  }
  function cat() { return D.CATALOGUE.concat(C.added || []); }
  var items = function () { return cat().filter(function (c) { return C.items.indexOf(c.id) > -1; }); };
  function ovr(isDef) { return isDef ? '' : ' <span class="badge b-purple no-dot">Changed for this campaign</span>'; }
  function model() { return C.model || (C.goal === 'enquire' ? 'lead' : C.goal === 'book' ? 'booking' : 'sale'); }
  var MODELS = [['sale', 'Commission on each sale'], ['post', 'Fixed fee per post'], ['lead', 'Fee per qualified lead'], ['booking', 'Commission per attended booking'], ['hybrid', 'Post fee + commission']];
  var PAYM = [['none', 'No payment', 'No checkout at all. Nothing is charged.'], ['venue', 'Pay at the venue', 'We show the amount due. Nothing is charged online.'], ['deposit', 'Deposit now, rest later', 'Deposit taken now; the outstanding balance shows on the booking.'], ['full', 'Pay in full now', 'One shared checkout for every item.'], ['external', 'On your own checkout', 'Counts only once your connected store confirms the payment.']];
  function price(c) { return c.price || c.each || 0; }   // a collection has no price of its own: its cheapest item counts
  function allFree() { var it = items(); return it.length > 0 && it.every(function (c) { return !price(c); }); }
  function low() { var p = items().map(price).filter(Boolean); return p.length ? Math.min.apply(null, p) * (1 - C.disc / 100) : 0; }
  // how the customer gets it: sent, collected, emailed, or served at the business (QA B-259)
  var HOW = { delivery: 'delivery', collection: 'collection in store', digital: 'sent by email', cafe: 'served in the café' };
  function how() { var it = items(); if (C.goal !== 'buy') return ''; if (it.length && it.every(function (c) { return c.dine; })) return 'cafe'; return onlyDigital() ? 'digital' : C.deliver; }
  // only the ways to pay that fit the goal, the price and the delivery (QA B-263)
  function payOpts() { var free = allFree(), sells = C.goal === 'buy' || C.goal === 'register', priced = items().some(price), h = how(); return PAYM.filter(function (m) { if (sells && free) return m[0] === 'none'; if (m[0] === 'none') return !(priced && (sells || C.goal === 'book')); if (m[0] === 'venue' && C.goal === 'buy') return h === 'collection' || h === 'cafe'; return true; }); }
  function payMode() { var d = allFree() ? 'none' : ({ buy: 'full', book: 'deposit', register: 'full' })[C.goal] || 'none', o = payOpts().map(function (m) { return m[0]; }); return o.indexOf(C.payMode) > -1 ? C.payMode : o.indexOf(d) > -1 ? d : o[0]; }
  // the deposit: what the brand typed, else the service's own deposit, else a fifth of the price (QA B-261)
  function dep() { if (C.dep !== '' && C.dep != null) return +C.dep || 0; var m = ((items()[0] || {}).stock || '').match(/£(\d+) deposit/); return m ? +m[1] : Math.max(1, Math.round((low() || 25) * 0.2)); }
  function hasType(t) { return items().some(function (c) { return c.type === t; }); }
  var paysNow = function () { var m = payMode(); return m === 'full' || m === 'deposit' || m === 'external'; };

  // ------------------------------------------------------------------ shell
  var head = $('.content .page-head'), top = $('.cn-top'), flow = $('.cn-flow');
  var root = document.createElement('div'); root.id = 'sxc'; root.hidden = true;
  root.innerHTML = '<div class="card cn-top sxc-top"><div class="flow-prog"><small id="sxc-label"></small><div class="bar"><span id="sxc-bar"></span></div></div><span class="saved" id="sxc-saved" aria-live="polite"><i class="ph-bold ph-cloud-check"></i>Saves as you go</span><button type="button" class="btn btn-ghost" id="sxc-exit"><i class="ph-bold ph-floppy-disk"></i>Save &amp; exit</button></div>' +
    '<div class="sxc-flow"><nav class="steps" aria-label="Campaign steps" id="sxc-steps"></nav><section class="sxc-pane" id="sxc-pane" aria-live="polite"></section></div>';
  head.parentNode.insertBefore(root, head.nextSibling);
  function mode(sales) { root.hidden = !sales; top.hidden = sales; flow.hidden = sales; }

  // a step is done when you've been through it and everything in it is filled in (QA B-249, B-250)
  function why(n) {
    if (n === 1) return C.goal ? '' : 'goal';
    if (n === 2) return String(C.title || '').trim().length < 3 ? 'name' : items().length ? '' : 'items';
    if (n === 3) return payMode() === 'deposit' && (dep() <= 0 || (low() && dep() >= low())) ? 'deposit' : '';
    if (n === 4) { var a = pdate(C.start), b = pdate(C.end); return !D.CREATORS[C.creator] ? 'creator' : /^(post|hybrid)$/.test(model()) && !feeOk(C.postFee) ? 'fee' : !C.deliv.length ? 'deliverables' : !a || !b || b <= a ? 'dates' : ''; }
    if (n === 5) return !/^[A-Z0-9]{4,15}$/.test(C.code) || codeTaken(C.code) ? 'code' : C.send === 'external' && !/^https:\/\/[^\s.]+\.[^\s]{2,}/.test(C.url || '') ? 'address' : !C.disclose ? 'label' : !C.places.length && C.send !== 'business' ? 'placement' : '';
    return '';
  }
  function codeTaken(v) { return D.CODES.some(function (x) { return x.code === v; }); }
  function isDone(n) { return !!C.done[n] && !why(n); }
  function firstOpen(n) { for (var k = 1; k < n; k++) if (!isDone(k)) return k; return n; }
  function stepsNav() {
    var far = firstOpen(6);
    $('#sxc-steps').innerHTML = STEPS.map(function (t, i) { var n = i + 1, ok = n <= Math.max(far, C.step) || (n === C.step + 1 && !!C.goal), tick = n !== C.step && n < 6 && isDone(n); return '<a href="#sx-' + n + '" class="' + (n === C.step ? 'is-on' : tick ? 'done' : '') + '"' + (n === C.step ? ' aria-current="step"' : '') + (ok ? '' : ' aria-disabled="true" tabindex="-1"') + '><span class="n">' + (tick ? '<i class="ph-bold ph-check"></i>' : n) + '</span><span class="t">' + t + '</span></a>'; }).join('');
    // keep the active step in the middle on small screens (QA B-013)
    var bar = $('#sxc-steps'), on = $('.is-on', bar); if (on && bar.scrollWidth > bar.clientWidth) bar.scrollLeft += on.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - on.offsetWidth) / 2;
    $('#sxc-label').textContent = 'Step ' + C.step + ' of 6 · ' + STEPS[C.step - 1];
    $('#sxc-bar').style.width = Math.round(C.step / 6 * 100) + '%';
  }
  function foot(nextLabel) { return '<div class="step-foot">' + (C.step > 1 ? '<a class="btn btn-ghost" href="#sx-' + (C.step - 1) + '"><i class="ph-bold ph-arrow-left"></i>Back</a>' : '<span></span>') + (nextLabel === false ? '' : '<button type="button" class="btn btn-primary" id="sxc-next">' + (nextLabel || 'Continue') + '<i class="ph-bold ph-arrow-right"></i></button>') + '</div>'; }
  function sh(t, p) { return '<div class="step-head"><span class="label-tag pink">Sales campaign · step ' + C.step + ' of 6</span><h1>' + t + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function err(el, msg) { var f = el.closest('.field') || el.parentNode, e = f.querySelector('.field-err'); if (!e) { e = document.createElement('span'); e.className = 'field-err'; f.appendChild(e); } e.hidden = !msg; e.textContent = msg || ''; if (msg) { el.setAttribute('aria-invalid', 'true'); el.focus(); } else el.removeAttribute('aria-invalid'); return !msg; }
  function opt(name, val, cur, label, sub) { return '<label class="opt sxc-opt"><input type="radio" name="' + name + '" value="' + val + '"' + (String(cur) === String(val) ? ' checked' : '') + '><span><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span></label>'; }
  function breakdown() {
    // the campaign's own price and reward, not a made-up £100 sale (QA B-256)
    if (allFree() && (C.goal === 'buy' || C.goal === 'register')) return '<p class="small">It\'s free for the customer, so there\'s no sale to take commission or a fee from.</p>';
    var it = items().filter(price)[0], md = model(), uses = md === 'sale' || md === 'booking' || md === 'hybrid', list = it ? price(it) : 100, paid = list * (1 - C.disc / 100), cr = uses ? paid * C.comm / 100 : 0, fee = paid * 0.05;
    return '<div class="sx-money">' + [[it ? 'Price of ' + esc(it.name) : 'Example sale', money(list)]].concat(C.disc ? [['Customer pays with the ' + C.disc + '% code', money(paid)]] : [], uses ? [['Creator commission (' + C.comm + '%)', money(cr)]] : []).concat([['Social Tap sales fee (5%)', money(fee)], ['<b>You receive</b>', '<b>' + money(paid - cr - fee) + '</b>']]).map(function (r) { return '<div><span>' + r[0] + '</span><span>' + r[1] + '</span></div>'; }).join('') + '</div><p class="small muted mt-8">' + (it ? 'For one sale' + (how() === 'delivery' ? ' without delivery' : '') + ', before payment processing costs.' : 'A £100 example, before payment processing costs.') + '</p>';
  }

  function feeOk(v) { return /^\d+(\.\d{1,2})?$/.test(String(v).trim()) && +v >= 5 && +v <= 10000; }
  function postFeeTxt() { if (!feeOk(C.postFee)) return '<b>Content fee:</b> type the fee per post to see it here.'; var n = C.deliv.length || 1; return '<b>Content fee:</b> ' + money(C.postFee) + ' per post' + (n > 1 ? ' × ' + n + ' posts = ' + money(C.postFee * n) : '') + ', paid from protected funds when you approve the post. Kept separate from sales.'; }
  function postTxt() { return allFree() ? 'Royal Mail Tracked 48 · free to the customer, postage paid by you' : 'Royal Mail Tracked 48 · £3.95 paid by the buyer'; }
  function onlyDigital() { var it = items(); return it.length > 0 && it.every(function (c) { return c.type === 'digital'; }); }
  function chips(name, list, cur) { return '<div class="chips">' + list.map(function (o) { var on = Array.isArray(cur) ? cur.indexOf(o[0]) > -1 : cur === o[0]; return '<button type="button" class="chip' + (on ? ' is-on' : '') + '" data-set="' + name + '" data-v="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function setupPanel() {
    var it = items(), out = [];
    it.forEach(function (c) {
      if (c.pre) out.push('<p class="small"><b>' + esc(c.name) + ':</b> preorder, releases ' + esc(c.pre) + '. Buyers can cancel for a full refund until dispatch. <b>Counts as:</b> paid and delivered.</p>');
      if (c.type === 'digital') out.push('<p class="small"><b>' + esc(c.name) + ':</b> download link by email as soon as payment is confirmed, 3 downloads over 30 days. No shipping. <b>Counts as:</b> order paid and access issued.</p>');
      if (c.type === 'reservation') out.push('<div class="grid g-2"><div class="field"><label for="sxc-party">Party size</label><select class="select" id="sxc-party">' + ['1–4', '2–6', '2–8'].map(function (v) { return '<option' + (C.party === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select><span class="hint">Seating capacity comes from your locations: 40 covers.</span></div><div class="field"><label for="sxc-tdep">Deposit</label><select class="select" id="sxc-tdep"><option value="none"' + (C.tdep === 'none' ? ' selected' : '') + '>No deposit</option><option value="5"' + (C.tdep === '5' ? ' selected' : '') + '>£5 a head, taken off the bill</option></select></div></div><p class="small"><b>Counts as:</b> the table is checked in.</p>');
      if (c.type === 'event') out.push('<div class="field"><span class="sxc-legend">Ticket types</span>' + chips('tiers', [['std', 'Standard ' + money(c.price)], ['early', 'Early bird ' + money(c.price * 0.8)], ['pair', 'Pair ' + money(c.price * 1.8)]], C.tiers) + '<span class="hint">Up to 4 tickets per order. Places: 12 per session.</span></div>' + flag('checkin', 'Check-in QR on each ticket', 'Staff scan it at the door') + flag('waitlist', 'Waiting list when full', 'The next person gets 2 hours to book') + '<p class="small"><b>Counts as:</b> a ticket sold and checked in.</p>');
      if (c.type === 'form') out.push('<p class="small"><b>' + esc(c.name) + ':</b> ' + esc(c.stock) + ' · UK residents 18+ · one per person.</p>' + flag('perm', 'Ask permission to contact', 'Unticked by default. No permission = never contacted') + '<p class="small"><b>Counts as:</b> a unique ' + (c.sub === 'competition' ? 'entry' : 'response') + ' you accept. You review within 3 working days.</p>');
      if (c.type === 'voucher' && !c.price && /sample/i.test(c.name)) out.push('<p class="small"><b>' + esc(c.name) + ':</b> free sample, so there is no payment step. <b>Counts as:</b> sample dispatched or handed over.</p>');
      if (c.type === 'voucher') out.push('<div class="field"><label for="sxc-count">What counts for ' + esc(c.name) + '</label><select class="select" id="sxc-count"><option value="issue"' + (C.count === 'issue' ? ' selected' : '') + '>When it is issued' + (c.price ? ' (bought)' : '') + '</option><option value="redeem"' + (C.count === 'redeem' ? ' selected' : '') + '>When it is redeemed</option></select><span class="hint">One or the other, never both. Each ' + (c.price ? 'gift card' : 'voucher') + ' gets a unique token.</span></div>');
      if (c.type === 'signup') out.push('<div class="grid g-2"><div class="field"><label for="sxc-proof">Proof of sign-up</label><select class="select" id="sxc-proof">' + ['Confirmed by your system', 'Install confirmed by the app store', 'First payment confirmed', 'Email double opt-in'].map(function (v) { return '<option' + ((C.proof || ({ app: 'Install confirmed by the app store', list: 'Email double opt-in', membership: 'First payment confirmed' })[c.sub] || 'Confirmed by your system') === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select><span class="hint">A click alone never counts.</span></div>' + (c.sub === 'membership' || c.sub === 'trial' ? '<div class="field"><label for="sxc-renew">Rewards on renewals</label><select class="select" id="sxc-renew">' + [['1', 'First paid month only'], ['3', 'First 3 paid months'], ['6', 'First 6 paid months']].map(function (o) { return '<option value="' + o[0] + '"' + (C.renew === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' : '') + '</div><p class="small"><b>Counts as:</b> a verified ' + ({ trial: 'trial start', app: 'install', membership: 'paid month', list: 'confirmed sign-up' })[c.sub] + '.</p>');
    });
    return out.length ? '<section class="card card-soft sxc-setup"><div class="card-head"><h3><i class="ph-duotone ph-sliders"></i>Set-up for this offer</h3></div>' + out.join('') + '</section>' : '';
  }
  function flag(k, label, sub) { return '<label class="check mt-8"><input type="checkbox" data-flagk="' + k + '"' + (C[k] ? ' checked' : '') + '><span><b>' + label + '</b> <small class="muted">' + sub + '</small></span></label>'; }

  // ------------------------------------------------------------------ steps
  var R = {};
  R[1] = function () {
    return (K && window.stPagePicker ? linkBlock() : '') + sh('What should <span class="pk">customers do?</span>', 'Pick one. We\'ll only ask what that goal needs.') +
      '<div class="sxc-goals" role="radiogroup" aria-label="What should customers do?">' + Object.keys(GOALS).map(function (k) { var g = GOALS[k]; return '<button type="button" class="sxc-goal' + (C.goal === k ? ' is-on' : '') + '" role="radio" aria-checked="' + (C.goal === k) + '" data-goal="' + k + '"><i class="ph-duotone ph-' + g[0] + '"></i><b>' + g[1] + '</b><small>' + g[2] + '</small></button>'; }).join('') +
      '<button type="button" class="sxc-goal sxc-goal--content" data-goal="content"><i class="ph-duotone ph-camera"></i><b>Just create content</b><small>Creators make videos and posts. No customer payment. Opens the content campaign steps.</small></button></div>' +
      '<span class="field-err" id="sxc-goal-err" hidden></span>' +
      '<div class="sx-banner sx-banner--info"><i class="ph-duotone ph-copy"></i><div><b>Done this before?</b> Start from a previous campaign. We copy the set-up into a new draft, never its customers, orders, payouts or live codes.</div><button type="button" class="btn btn-sm btn-ghost" id="sxc-prev">Use a previous campaign</button></div>' + foot();
  };
  function delivBox() {
    var h = how(), biz = D.BIZ[C.biz].name, mixed = items().filter(function (c) { return c.dine; }).map(function (c) { return esc(c.name); });
    if (C.goal !== 'buy' || h === 'digital') return '';
    if (h === 'cafe') return '<fieldset class="field"><legend class="sxc-legend">How customers get it</legend><p class="note"><i class="ph-duotone ph-coffee"></i>Served in the café at ' + esc(biz) + ', ' + PLACE[C.biz][0].split(', ').slice(1).join(', ') + '. Nothing is posted, so there\'s no delivery charge.</p></fieldset>';
    return '<fieldset class="field"><legend class="sxc-legend">How customers get it</legend><div class="sxc-opts">' + opt('deliver', 'delivery', C.deliver, 'Delivery', '<span id="sxc-post">' + postTxt() + '</span>') + opt('deliver', 'collection', C.deliver, 'Collection in store', 'Free') + '</div>' + (mixed.length ? '<span class="hint">' + mixed.join(', ') + ' is served in the café, so it isn\'t posted.</span>' : '') + '<div id="sxc-impact" aria-live="polite"></div>' + (C.deliver === 'collection' ? '<div class="field mt-12"><label for="sxc-collect">Collection location</label><select class="select" id="sxc-collect">' + PLACE[C.biz].map(function (p) { return '<option' + (C.collect === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</select><span class="hint">Your delivery settings stay in the draft but aren\'t published or charged.</span></div>' : '') + '</fieldset>';
  }
  var PLACE = { spring: ['Spring Edit, Market St', 'Spring Edit, King St'], grind: ['Grind & Co., 14 Tib Street'], halo: ['Halo Hair Studio, Ancoats'] };
  R[2] = function () {
    var g = G(), list = cat().filter(function (c) { return g[4].indexOf(c.type) > -1 && c.biz === C.biz; });
    return sh('The <span class="pk">offer</span>', 'Choose from your catalogue. Prices, stock and times come from there, so nothing is typed twice.') +
      '<div class="sx-form"><div class="field"><label for="sxc-biz">Business</label><select class="select" id="sxc-biz">' + Object.keys(D.BIZ).map(function (k) { return '<option value="' + k + '"' + (C.biz === k ? ' selected' : '') + '>' + esc(D.BIZ[k].name) + '</option>'; }).join('') + '</select><span class="hint">Your address, hours and payment set-up come from this business, so we won\'t ask again.</span></div><div class="field"><label for="sxc-title">Campaign name</label><input class="input" id="sxc-title" value="' + esc(C.title) + '" placeholder="e.g. Spring Edit launch" maxlength="60" aria-describedby="sxc-title-hint"><span class="hint" id="sxc-title-hint">Up to 60 characters. Customers see this name.</span></div>' +
      '<fieldset class="field"><legend class="sxc-legend">What\'s included</legend><label class="search mb-12"><i class="ph-bold ph-magnifying-glass"></i><input type="search" id="sxc-q" placeholder="Search the catalogue…" aria-label="Search the catalogue"></label><div class="sxc-items">' + list.map(function (c) { return '<label class="sxc-item"><input type="checkbox" value="' + c.id + '"' + (C.items.indexOf(c.id) > -1 ? ' checked' : '') + '><img src="' + X.IMG + c.img + '" alt=""><span><b>' + esc(c.name) + '</b><small>' + (c.price ? money(c.price) : c.each ? 'From ' + money(c.each) : 'Free') + ' · ' + esc(c.inc ? 'Includes ' + c.inc : c.stock) + ' · ' + esc(D.BIZ[c.biz].short) + (c.isNew ? ' · added here' : '') + '</small></span></label>'; }).join('') + (list.length ? '' : '<p class="small muted">Nothing of this kind in ' + esc(D.BIZ[C.biz].name) + '\'s catalogue yet. Add one below.</p>') + '</div><span class="field-err" id="sxc-items-err" hidden></span><button type="button" class="btn btn-sm btn-ghost mt-8" id="sxc-add"><i class="ph-bold ph-plus"></i>Add a new ' + (C.goal === 'book' ? 'service' : C.goal === 'register' ? 'event' : C.goal === 'enquire' ? 'form' : C.goal === 'claim' ? 'offer' : C.goal === 'signup' ? 'sign-up' : 'product') + ' here</button></fieldset>' +
      (C.goal === 'enquire' ? '' : '<div class="field"><label for="sxc-disc">Customer discount with the creator\'s code</label><select class="select" id="sxc-disc">' + [0, 5, 10, 15, 20].map(function (d) { return '<option value="' + d + '"' + (+C.disc === d ? ' selected' : '') + '>' + (d ? d + '% off' : 'No discount') + '</option>'; }).join('') + '</select></div>') +
      '<div id="sxc-setupbox">' + setupPanel() + '</div>' + '<div id="sxc-dv">' + delivBox() + '</div>' + '</div>' + foot();
  };
  function depTxt() { var l = low(); return l ? 'The customer pays ' + money(dep()) + ' now and ' + money(Math.max(0, l - dep())) + ' later' + (items().length > 1 ? ', on the lowest-priced item' : '') + '.' : 'Taken when they book, then off the bill.'; }
  R[3] = function () {
    var acc = C.goal === 'book' ? 'Before appointments' : 'Acceptance deadline';
    return sh('Rules <span class="pk">&amp; checkout</span>', 'Defaults come from your sales settings. Change them for this campaign only.') +
      '<p class="note mb-12"><i class="ph-duotone ph-arrow-bend-down-right"></i>Stock, availability, payment, delivery and cancellation come from ' + esc(D.BIZ[C.biz].name) + '\'s settings. Anything you change here is marked.</p><div class="sx-form grid g-2">' + (C.goal === 'claim' || C.goal === 'enquire' || C.goal === 'signup' ? '' : '<div class="field"><label for="sxc-acc">' + acc + ovr(C.accept === '24 hours') + '</label><select class="select" id="sxc-acc">' + ['24 hours', '12 hours', '48 hours'].map(function (v) { return '<option' + (C.accept === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select><span class="hint">' + (paysNow() ? 'Not accepted in time = full refund to the buyer.' : 'Not accepted in time = the request lapses and the customer is told. Nothing to refund.') + ' Never accepted by silence.</span></div>') +
      (false ? '<div class="field"><label for="sxc-term">Payout period</label><select class="select" id="sxc-term">' + ['7', '14', '30'].map(function (v) { return '<option value="' + v + '"' + (C.term === v ? ' selected' : '') + '>' + v + ' days after delivery or service' + (v === '14' ? ' (default)' : '') + '</option>'; }).join('') + '</select></div>' : '') + '</div>' +
      '<fieldset class="field mt-12"><legend class="sxc-legend">How customers pay' + ovr(!C.payMode) + '</legend><div class="sxc-opts">' + payOpts().map(function (m) { return opt('paym', m[0], payMode(), m[0] === 'venue' && C.goal === 'buy' ? 'Pay in store' : m[1], m[2]); }).join('') + '</div></fieldset>' +
      (payMode() === 'deposit' ? '<div class="field mt-12"><label for="sxc-dep">Deposit amount</label><div class="input-ic"><i class="ph-bold ph-currency-gbp"></i><input class="input" id="sxc-dep" inputmode="decimal" autocomplete="off" value="' + esc(dep()) + '"></div><span class="hint" id="sxc-dep-h">' + depTxt() + '</span></div>' : '') +
      '<h3 class="sx-h3">' + (C.goal === 'enquire' ? 'Enquiry questions' : 'Checkout questions') + '</h3>' +
      (paysNow() || C.goal === 'enquire' ? '<div class="chips sxc-qs">' + (C.goal === 'enquire' ? [['people', 'How many people?'], ['postcode', 'Postcode'], ['date', 'Date needed']] : [['phone', 'Phone number'], ['notes', 'Notes for us'], ['gift', 'Is it a gift?']].concat(C.goal === 'book' ? [['patch', 'Patch test done?']] : [])).map(function (q) { return '<button type="button" class="chip' + (C.qs.indexOf(q[0]) > -1 ? ' is-on' : '') + '" data-q="' + q[0] + '" aria-pressed="' + (C.qs.indexOf(q[0]) > -1) + '">' + q[1] + '</button>'; }).join('') + '</div>' :
        '<p class="note"><i class="ph-duotone ph-info"></i>' + (payMode() === 'venue' ? 'Paid at the venue, so there\'s no online checkout and checkout questions are skipped. The amount due shows on the booking.' : 'No customer payment, so there\'s no checkout and checkout questions are skipped.' + (C.goal === 'claim' ? ' Staff confirm the claim at the till.' : '')) + '</p>') +
      (C.goal === 'book' || C.goal === 'register' ? '<div class="field mt-16"><label for="sxc-cancel">Cancellation terms</label><textarea class="textarea" id="sxc-cancel" rows="2">Free cancellation up to ' + esc(C.cancel) + '</textarea></div>' : '') + foot();
  };
  R[4] = function () {
    var md = model(), lead = md === 'lead', usesComm = md === 'sale' || md === 'booking' || md === 'hybrid', usesFee = md === 'post' || md === 'hybrid';
    return sh('Creator <span class="pk">rewards</span>', 'Who promotes it and what they earn. On top, Social Tap takes a 5% fee on each sale. There\'s no platform fee on content campaigns.') +
      '<div class="grid g-main"><div class="sx-form"><div class="field"><label for="sxc-creator">Lead creator</label><select class="select" id="sxc-creator"><option value="">Choose a creator</option>' + Object.keys(D.CREATORS).map(function (k) { return '<option value="' + k + '"' + (C.creator === k ? ' selected' : '') + '>' + esc(D.CREATORS[k].name) + '</option>'; }).join('') + '</select><span class="hint">Want to see their profiles first? <a class="link" href="../people/">Find my people</a>. This draft is saved.</span></div>' +
      '<div class="field"><label for="sxc-model">How the creator is paid</label><select class="select" id="sxc-model">' + MODELS.map(function (m) { return '<option value="' + m[0] + '"' + (md === m[0] ? ' selected' : '') + '>' + m[1] + '</option>'; }).join('') + '</select>' + (md === 'lead' ? '<span class="hint">The creator can dispute a rejected lead.</span>' : md === 'booking' ? '<span class="hint">Earned when the customer attends. Deposit and balance never pay twice.</span>' : md === 'hybrid' ? '<span class="hint">Each part is shown and paid separately. Commission capped at £200.</span>' : '') + '</div>' +
      (usesFee ? '<div class="field"><label for="sxc-pf">Fee per post</label><div class="input-ic"><i class="ph-bold ph-currency-gbp"></i><input class="input" id="sxc-pf" inputmode="decimal" autocomplete="off" value="' + esc(C.postFee) + '"></div><span class="hint">Type any amount from £5 to £10,000.</span></div>' : '') +
      (lead ? '<div class="field"><label for="sxc-lead">' + (C.goal === 'signup' ? 'Paid per verified sign-up' : 'Paid per qualified enquiry') + '</label><select class="select" id="sxc-lead">' + [8, 12, 20].map(function (v) { return '<option value="' + v + '"' + (+C.lead === v ? ' selected' : '') + '>' + money(v) + '</option>'; }).join('') + '</select></div>' :
        (usesComm ? '<div class="field"><label for="sxc-comm">Commission on ' + (C.goal === 'book' ? 'attended bookings' : C.goal === 'claim' ? 'verified spend' : 'each sale') + '</label><select class="select" id="sxc-comm">' + [5, 10, 15, 20].map(function (v) { return '<option value="' + v + '"' + (+C.comm === v ? ' selected' : '') + '>' + v + '%' + (v === 10 ? ' (default)' : '') + '</option>'; }).join('') + '</select></div>' : '')) +
      '<div class="field"><span class="sxc-legend">Deliverables</span><div class="chips">' + DELIV.map(function (d) { var on = C.deliv.indexOf(d[0]) > -1; return '<button type="button" class="chip' + (on ? ' is-on' : '') + '" data-dl="' + d[0] + '" aria-pressed="' + on + '">' + d[1] + '</button>'; }).join('') + '</div><span class="field-err" id="sxc-dl-err" hidden></span></div>' +
      '<div class="field"><span class="sxc-legend">Counts as a result</span><p class="small">' + { buy: 'A paid order you accept that isn\'t fully refunded', book: 'An appointment the customer attends', enquire: hasType('form') ? 'A unique entry or response you accept' : 'An enquiry you accept as qualified', claim: C.count === 'issue' ? 'A voucher or gift card issued (not also its redemption)' : 'A redemption staff confirm at the till', register: 'A ticket sold and checked in', signup: 'A verified sign-up, install or paid month' }[C.goal] + '</p></div>' +
      '<div class="grid g-2"><div class="field"><label for="sxc-start">Starts</label><input class="input" type="date" id="sxc-start" value="' + iso(C.start) + '" min="2026-03-20"></div><div class="field"><label for="sxc-end">Ends</label><input class="input" type="date" id="sxc-end" value="' + iso(C.end) + '" min="2026-03-20"></div></div><p class="small muted">Sales campaigns in this demo run on the example date ' + D.NOW.replace(/,.*$/, '') + '.</p>' +
      (paysNow() ? '<div class="field"><label for="sxc-term">Payout period' + ovr(C.term === '14') + '</label><select class="select" id="sxc-term">' + ['7', '14', '30'].map(function (v) { return '<option value="' + v + '"' + (C.term === v ? ' selected' : '') + '>' + v + ' days' + (v === '14' ? ' (default)' : '') + '</option>'; }).join('') + '</select><span class="hint">Counted from delivery, collection or the completed service.</span></div>' : '') +
      '<div class="field"><label for="sxc-win">Link credit window</label><select class="select" id="sxc-win">' + ['1 day', '7 days', '30 days'].map(function (v) { return '<option' + (C.win === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select><span class="hint">A code always credits its owner. A link credits a sale within this window.</span></div>' +
      '<div class="field"><span class="sxc-legend">Other creators</span><ul class="list" id="sxc-inv">' + (C.invited.length ? C.invited.map(function (k) { return '<li class="li">' + X.who(k, 'Invited · participation record only') + '</li>'; }).join('') : '<li class="li muted small">Nobody else yet.</li>') + '</ul><button type="button" class="btn btn-sm btn-ghost mt-8" id="sxc-invite"><i class="ph-bold ph-user-plus"></i>Invite another creator</button></div></div>' +
      (lead ? '<section class="card card-soft"><div class="card-head"><h3><i class="ph-duotone ph-calculator"></i>What you pay</h3></div><p>' + money(C.lead) + ' per enquiry you accept as qualified, plus the 5% Social Tap fee on that amount. Duplicates and enquiries outside the agreed rules aren\'t charged.</p></section>' :
        '<section class="card card-soft"><div class="card-head"><h3><i class="ph-duotone ph-calculator"></i>Worked example</h3></div>' + '<div id="sxc-bd">' + breakdown() + '</div>' + (usesFee ? '<p class="small' + ' mt-12" id="sxc-pft">' + postFeeTxt() + '</p>' : '') + '</section>') + '</div>' + foot();
  };
  R[5] = function () {
    var g = G();
    var lp = linked();
    return sh('Where to <span class="pk">send people</span>', 'Each placement gets its own reference, so you can see which post worked.') +
      (lp ? '<div class="sx-banner sx-banner--info mb-12"><i class="ph-duotone ph-link"></i><div><b>Creators\' tracking links open ' + esc(lp.name) + '.</b> ' + esc(lp.type) + ' · ' + esc(D.BIZ[lp.biz].name) + '</div><a class="btn btn-sm btn-ghost" href="#sx-1">Change page</a></div>' : '<div class="sx-banner sx-banner--warn mb-12"><i class="ph-duotone ph-link-break"></i><div><b>No page linked yet.</b> Tracking links show a holding message until you link one.</div><a class="btn btn-sm btn-ghost" href="#sx-1">Link a page</a></div>') +
      '<fieldset class="field"><legend class="sxc-legend">Send customers to</legend><div class="sxc-opts">' + opt('send', 'page', C.send, 'A landing page for this campaign', 'The creator\'s video, your offer and the ' + g[3].toLowerCase() + ' button') + opt('send', 'business', C.send, 'Your business page', 'Everything you sell, in one place') + opt('send', 'external', C.send, 'Your own website', 'Send people to a page on your site. Tracking needs the store connected or orders imported.') + opt('send', 'code', C.send, 'Code only, no page', 'Customers type the code at your checkout or till. Page design is skipped.') + '</div></fieldset>' +
      '<div id="sxc-pagebox">' + (C.send === 'external' ? '<div class="field"><label for="sxc-url">Web address</label><input class="input" id="sxc-url" type="url" value="' + esc(C.url) + '" placeholder="https://www.yourshop.co.uk/spring"><span class="field-err" hidden></span></div>' : C.send === 'code' ? '<p class="note"><i class="ph-duotone ph-skip-forward"></i>Page design skipped. Results come from code uses only.</p>' : '<p class="small"><a class="link" href="../sales-landing/?p=maya-spring">Design the page</a> <span class="muted">opens the page editor; this draft is saved.</span></p>') + '</div>' +
      '<div class="grid g-2 mt-16"><div class="field"><label for="sxc-code">Creator code</label><input class="input" id="sxc-code" value="' + esc(C.code) + '" autocomplete="off" spellcheck="false"><span class="hint">Letters and numbers, 4–15. Spaces and case are ignored at checkout.</span><span class="field-err" hidden></span></div>' +
      '<fieldset class="field"><legend class="sxc-legend">Placements</legend><div class="sxc-places">' + (syncPlaces(), places()).map(function (p) { var on = C.places.indexOf(p[0]) > -1; return '<label class="check"><input type="checkbox" value="' + p[0] + '"' + (on ? ' checked' : '') + '><span>' + p[1] + ' <code>SP-' + esc(C.code || 'CODE') + '-' + p[2] + '1</code></span></label>'; }).join('') + '</div></fieldset></div>' +
      '<label class="check mt-16"><input type="checkbox" id="sxc-disc-ok"' + (C.disclose ? ' checked' : '') + '><span>Every post will be labelled <b>#ad</b> or "Paid partnership", as the ASA and CMA require.</span></label><span class="field-err" id="sxc-disc-err" hidden></span>' + foot('Review');
  };
  function snapOf() { var m = model(), o = { title: C.title, items: C.items.join(','), disc: C.disc, deliver: how(), pay: payMode(), creator: C.creator, deliv: C.deliv.join(','), start: C.start, end: C.end, model: m, win: C.win, code: C.code, send: C.send }; if (payMode() === 'deposit') o.dep = dep(); if (m === 'lead') o.lead = C.lead; if (m === 'post' || m === 'hybrid') o.postFee = C.postFee; if (m !== 'lead' && m !== 'post') o.comm = C.comm; return o; }
  function diffs() { var now = snapOf(), old = C.snap || {}; return Object.keys(LBL).filter(function (k) { return k in old && k in now && String(now[k]) !== String(old[k]); }); }
  // the words the form uses, never the short codes behind them (QA B-254)
  function say(k, v) {
    if (v == null || v === '') return 'None';
    if (k === 'items') return String(v).split(',').map(function (id) { return (cat().filter(function (c) { return c.id === id; })[0] || { name: 'Removed item' }).name; }).join(', ');
    var pick = function (l) { return (l.filter(function (m) { return m[0] === v; })[0] || [0, v])[1]; };
    if (k === 'model') return pick(MODELS); if (k === 'pay') return pick(PAYM); if (k === 'deliver') return HOW[v] ? HOW[v][0].toUpperCase() + HOW[v].slice(1) : v;
    if (k === 'send') return { page: 'Campaign landing page', business: 'Business page', external: 'Your own website', code: 'Code only, no page' }[v] || v;
    if (k === 'creator') return (D.CREATORS[v] || { name: v }).name; if (k === 'deliv') return String(v).split(',').map(function (d) { return { story: 'Instagram story', reel: 'Instagram Reel', tiktok: 'TikTok video', short: 'YouTube Short' }[d]; }).join(', ');
    return k === 'postFee' || k === 'lead' || k === 'dep' ? money(+v) : v + (k === 'disc' || k === 'comm' ? '%' : '');
  }
  var LBL = { title: 'Name', items: 'Offer', disc: 'Discount', deliver: 'How customers get it', pay: 'How customers pay', dep: 'Deposit', creator: 'Lead creator', deliv: 'Deliverables', start: 'Starts', end: 'Ends', comm: 'Commission', model: 'How the creator is paid', postFee: 'Fee per post', lead: 'Lead fee', win: 'Credit window', code: 'Code', send: 'Destination' };
  R[6] = function () {
    var g = G(), it = items(), cr = D.CREATORS[C.creator], now = snapOf(), chg = diffs(), sent = C.status === 'awaiting' || (C.snap && !C.ok);
    var row = function (l, v, s) { return '<div><dt>' + l + '</dt><dd>' + v + ' <a class="link" href="#sx-' + s + '">Edit</a></dd></div>'; };
    var st = changed() && C.status !== 'draft' ? ['Changes need approval', 'b-amber'] : { draft: ['Draft', ''], awaiting: ['Awaiting approval', 'b-amber'], approved: ['Approved', 'b-green'], scheduled: ['Scheduled', 'b-blue'], live: ['Live', 'b-green'] }[C.status];
    if (!Array.isArray(st)) st = ['Draft', ''];
    return sh('Review <span class="pk">&amp; publish</span>', C.status === 'live' ? 'It\'s live. Check the sharing pack and results.' : C.status === 'approved' ? 'The creator approved it. Publish it when you\'re ready.' : C.status === 'awaiting' ? 'Waiting for the creator to approve.' : 'Check it reads right, test it, then ask the creator to approve.') +
      '<div class="grid g-main"><div class="stack"><section class="card"><div class="card-head"><h3><i class="ph-duotone ph-clipboard-text"></i>' + esc(C.title || 'Your campaign') + '</h3><span class="badge ' + st[1] + '">' + st[0] + '</span></div><dl class="sx-kv">' +
      row('Linked page', linked() ? '<a class="link" href="' + esc(K.url(linked().path)) + '" target="_blank" rel="noopener">' + esc(linked().name) + '</a> · ' + esc(linked().type) : '<span class="muted">Not linked to a page yet</span>', 1) +
      row('Customers', esc(g[1]) + ' · ' + esc(g[2]), 1) + row('Offer', it.map(function (c) { return esc(c.name); }).join(', ') + (C.goal === 'enquire' ? '' : ' · ' + (C.disc ? C.disc + '% off with the code' : 'no discount')) + (C.goal === 'buy' ? ' · ' + HOW[how()] : ''), 2) +
      row('Rules', (PAYM.filter(function (m) { return m[0] === payMode(); })[0][1]) + (payMode() === 'deposit' ? ' (' + money(dep()) + ' deposit)' : '') + (C.goal === 'claim' || C.goal === 'enquire' || C.goal === 'signup' ? '' : ' · accept within ' + esc(C.accept)) + (paysNow() ? ' · payout ' + C.term + ' days after ' + (C.goal === 'buy' ? { delivery: 'delivery', collection: 'collection', digital: 'the download is sent', cafe: 'the visit' }[how()] : C.goal === 'register' ? 'the event' : 'the visit') : ''), 3) +
      row('Rewards', esc(cr.name) + ' · ' + ({ sale: C.comm + '% commission per sale', post: money(C.postFee) + ' per post', lead: money(C.lead) + ' per qualified lead', booking: C.comm + '% per attended booking', hybrid: money(C.postFee) + ' per post + ' + C.comm + '% commission' })[model()] + ' · ' + esc(C.win) + ' link window' + (C.invited.length ? ' · +' + C.invited.length + ' invited' : ''), 4) +
      row('Sends to', (C.send === 'code' ? 'Code only (no page)' : C.send === 'external' ? 'Your website · ' + esc(C.url) : C.send === 'page' ? 'Campaign landing page' : 'Business page') + ' · <code>' + esc(C.code) + '</code> · ' + C.places.length + ' placement' + (C.places.length === 1 ? '' : 's'), 5) + '</dl></section>' +
      (C.snap ? '<section class="card"><div class="card-head"><h3><i class="ph-duotone ph-git-diff"></i>' + (sent ? 'Changes since you sent it' : 'Changes since last approval') + '</h3></div>' + (chg.length ? '<ul class="sx-chg">' + chg.map(function (k) { return '<li><span>' + LBL[k] + '</span><b>' + esc(say(k, C.snap[k])) + ' → ' + esc(say(k, now[k])) + '</b></li>'; }).join('') + '</ul><p class="small mt-8 pk strong">' + (sent ? 'Send it to ' + esc(cr.name) + ' again, so they approve the right terms.' : 'These need the creator\'s approval again before going live.') + '</p>' : '<p class="small muted">' + (sent ? 'No changes. ' + esc(cr.name) + ' hasn\'t answered yet.' : 'No changes since ' + esc(cr.name) + ' approved.') + '</p>') + '</section>' : '') +
      '<section class="card"><div class="card-head"><h3><i class="ph-duotone ph-flask"></i>Test it</h3></div><p class="small muted">Runs a test order with no real money: code applied, commission worked out, refund reversed.</p><div id="sxc-test" aria-live="polite"></div><div class="row mt-12"><button type="button" class="btn btn-ghost" id="sxc-preview"><i class="ph-bold ph-device-mobile"></i>Preview as customer</button><button type="button" class="btn btn-ghost" id="sxc-run"><i class="ph-bold ph-play"></i>Run test</button></div></section></div>' +
      '<div class="stack"><section class="card card-soft"><div class="card-head"><h3><i class="ph-duotone ph-receipt"></i>Fees and disclosure</h3></div>' + (model() === 'lead' ? '<p class="small">' + money(C.lead) + ' per ' + (C.goal === 'signup' ? 'verified sign-up' : 'qualified enquiry') + ' + 5% Social Tap fee.</p>' : breakdown()) + (model() === 'post' || model() === 'hybrid' ? '<p class="small mt-8">' + postFeeTxt() + '</p>' : '') + '<p class="small mt-8">' + (C.disclose ? '<i class="ph-bold ph-check pk"></i> Posts labelled #ad or Paid partnership.' : '<i class="ph-bold ph-warning pk"></i> Not confirmed yet: posts must be labelled #ad. <a class="link" href="#sx-5">Confirm it</a>') + '</p></section>' +
      '<section class="card"><div class="card-head"><h3><i class="ph-duotone ph-paper-plane-tilt"></i>Go live</h3></div>' + goLive() + '</section></div></div>' + foot(false);
  };
  function changed() { return diffs().length > 0; }
  function goLive() {
    var cr = D.CREATORS[C.creator];
    if (changed() && C.status !== 'draft') return '<p class="small">' + (C.status === 'awaiting' ? 'You changed the campaign after sending it to ' + esc(cr.name.replace(/\.$/, '')) + '. Send it again, so they approve the right terms.' : 'You changed the campaign after ' + esc(cr.name) + ' approved it, so it needs approving again.') + '</p><button type="button" class="btn btn-primary mt-12" id="sxc-ask">' + (C.status === 'awaiting' ? 'Send it again' : 'Request approval again') + '</button>';
    if (C.status === 'draft') return '<p class="small">' + esc(cr.name) + ' approves the terms, page and code before anything goes live.</p><button type="button" class="btn btn-primary mt-12" id="sxc-ask">Request approval</button>';
    if (C.status === 'awaiting') return '<p class="small">Sent to ' + esc(cr.name) + ' on ' + esc(C.asked || '') + '. It\'s waiting in their <b>Campaign invites</b> (Creator › Opportunities) with <b>Approve &amp; accept</b>. One click approves it and gives them their tracking link.</p><p class="mt-8">' + (LOGIN.indexOf(C.creator) < 0 ? '<button type="button" class="btn btn-primary btn-sm" id="sxc-approve"><i class="ph-bold ph-magic-wand"></i>Demo: approve as ' + esc(cr.name) + '</button>' : '<a class="btn btn-primary btn-sm" href="../../creator/opportunities/index.html?camp=' + encodeURIComponent(C.id) + '&as=' + encodeURIComponent(C.creator || 'maya') + '"><i class="ph-bold ph-user"></i>Open as ' + esc(cr.name) + ' to approve</a>') + '</p><p class="mt-8">' + X.mailLink('approval', { id: C.id, title: C.title }) + '</p>';
    if (C.status === 'approved') return '<p class="small">' + esc(cr.name) + ' approved it. Publish now or pick a start date.</p><div class="field mt-12"><label for="sxc-when">Start</label><select class="select" id="sxc-when"><option value="now">Now</option>' + (pdate(C.start) > new Date(2026, 2, 20) ? '<option>' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][pdate(C.start).getDay()] + ' ' + esc(C.start) + ', 9:00am</option>' : '') + '</select></div><button type="button" class="btn btn-primary mt-12" id="sxc-pub">Publish</button>';
    return '<div class="sx-banner sx-banner--ok"><i class="ph-duotone ph-check-circle"></i><div><b>' + (C.status === 'live' ? 'Live now.' : 'Scheduled for ' + esc(C.when) + '.') + '</b> The sharing pack is ready for ' + esc(cr.name.replace(/\.$/, '')) + '.</div></div><div class="row mt-12"><a class="btn btn-primary" href="../sales-connections/?camp=' + encodeURIComponent(C.id) + '">See it in Campaign connections</a><a class="btn btn-ghost" href="../campaigns/">My campaigns</a><a class="btn btn-ghost" href="../sales-sharing/?p=maya-spring">Sharing pack</a></div>';
  }

  // ------------------------------------------------------------------ navigation
  // shared demo payload; the creator's approval comes back through st-link (Campaign invites -> Approve & accept)
  function kpay(status) { var md = model(), it0 = items()[0]; return { id: C.id, title: C.title || 'New campaign', biz: C.biz || 'grind', goal: C.goal, comm: md === 'lead' ? +C.lead : md === 'post' ? 0 : +C.comm, flat: md === 'lead', win: C.win, page: C.page || '', creators: [C.creator || 'maya'].concat(C.invited.filter(function (k) { return k !== C.creator; })), img: (it0 && it0.img) || 'post12.jpg', status: status, code: String(C.code || '').replace(/\s+/g, '').toUpperCase(), disc: C.goal === 'enquire' ? 0 : +C.disc || 0, items: C.items.slice(), end: C.end }; }
  function syncApproval() {
    if (!K || !C || C.status !== 'awaiting') return;
    var c = K.camp(C.id), p = c && c.people.filter(function (x) { return x.id === (C.creator || 'maya'); })[0];
    if (p && p.st === 'accepted') { C.status = 'approved'; C.ok = true; save(); }
    else if (p && p.st === 'declined') { C.status = 'draft'; save(); X.toast(D.CREATORS[C.creator].name + ' turned it down. Change the terms and ask again.'); }
  }
  function here(n) { return location.pathname + '?sales=1' + (C.goal ? '&camp=' + encodeURIComponent(C.id) : '') + '#sx-' + n; }
  function go(n, focus) {
    syncApproval();
    n = Math.max(1, Math.min(6, n | 0)); if (n > 1 && !C.goal) n = 1;
    var f = firstOpen(n); if (f < n) { if (focus !== false) X.toast('Finish step ' + f + ' first: ' + STEPS[f - 1]); n = f; }
    C.step = n; if (C.goal) save(); mode(true); stepsNav();
    $('#sxc-pane').innerHTML = R[n]();
    history.replaceState(null, '', here(n));
    var h = $('#sxc-pane h1'); if (h && focus !== false) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    wire(n);
  }
  function toContent() {
    try { localStorage.setItem(LINK, C.page || ''); } catch (e) { /* private mode */ }
    mode(false);
    history.replaceState(null, '', location.pathname + '#step-0');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    var h = $('.step-pane.is-on h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }
  // dates typed as "23 Mar 2026", "23 March 2026" or "23/03/2026"; null if not a real date
  var MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  function pdate(v) {
    v = String(v || '').trim().replace(/^(\d{4})-(\d\d)-(\d\d)$/, '$3/$2/$1'); var m = v.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/), d, mo, y;
    if (m) { d = +m[1]; mo = MON.indexOf(m[2].slice(0, 3).toLowerCase()); y = +m[3]; }
    else { m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (!m) return null; d = +m[1]; mo = +m[2] - 1; y = +m[3]; }
    if (mo < 0 || y < 2000 || y > 2100) return null;
    var dt = new Date(y, mo, d); return dt.getDate() === d && dt.getMonth() === mo ? dt : null;
  }
  function fdate(dt) { return dt.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][dt.getMonth()] + ' ' + dt.getFullYear(); }
  function iso(v) { var d = pdate(v); return d ? d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) : ''; }
  function valid(n) { var ok = check(n); if (ok) { C.done[n] = 1; if (C.goal) save(); } return ok; }
  function check(n) {
    if (n === 1 && !C.goal) { var e = $('#sxc-goal-err'); e.hidden = false; e.textContent = 'Pick what customers should do.'; $('.sxc-goal').focus(); return false; }
    if (n === 2) {
      var t = $('#sxc-title'); if (!err(t, t.value.trim().length < 3 ? 'Give the campaign a name (at least 3 letters).' : '')) return false;
      var ie = $('#sxc-items-err'); if (!C.items.length) { ie.hidden = false; ie.textContent = 'Choose at least one thing customers can ' + G()[1].toLowerCase() + '.'; $('.sxc-item input').focus(); return false; } ie.hidden = true;
    }
    if (n === 3 && $('#sxc-dep')) { var dp = $('#sxc-dep'), dv = parseFloat(dp.value), top = low(); if (!err(dp, !(dv > 0) ? 'Enter the deposit, e.g. 5' : top && dv >= top ? 'The deposit must be less than the price, ' + money(top) + '.' : '')) return false; }
    if (n === 4 && $('#sxc-start')) {
      if (!err($('#sxc-creator'), C.creator ? '' : 'Choose who leads the campaign.')) return false;
      var pfe = $('#sxc-pf'); if (pfe && !err(pfe, feeOk(pfe.value.replace(/[£,\s]/g, '')) ? '' : 'Enter a fee from £5 to £10,000, e.g. 175')) return false;
      var dle = $('#sxc-dl-err'); dle.hidden = !!C.deliv.length; dle.textContent = C.deliv.length ? '' : 'Pick at least one thing the creator will make.'; if (!C.deliv.length) { $('[data-dl]').focus(); return false; }
      var s1 = $('#sxc-start'), e1 = $('#sxc-end'), ds = pdate(s1.value), de1 = pdate(e1.value), today = new Date(2026, 2, 20);
      if (!err(s1, !ds ? 'Pick the start date.' : ds < today ? 'The start date can\'t be in the past.' : '')) return false;
      if (!err(e1, !de1 ? 'Pick the end date.' : de1 < today ? 'The end date can\'t be in the past.' : de1 <= ds ? 'The end date must be after the start date.' : '')) return false;
      C.start = fdate(ds); C.end = fdate(de1); save();
    }
    if (n === 5) {
      var c = $('#sxc-code'), v = c.value.replace(/\s+/g, '').toUpperCase();
      var taken = codeTaken(v);
      if (!err(c, !/^[A-Z0-9]{4,15}$/.test(v) ? 'Use 4–15 letters or numbers, like MAYA15.' : taken ? v + ' is already used by another offer. Try ' + v.replace(/\d+$/, '') + '20.' : '')) return false;
      C.code = v;
      if (C.send === 'external') { var u = $('#sxc-url'); if (!err(u, /^https:\/\/[^\s.]+\.[^\s]{2,}/.test(u.value.trim()) ? '' : 'Enter a full web address starting with https://')) return false; C.url = u.value.trim(); }
      var de = $('#sxc-disc-err'); if (!C.disclose) { de.hidden = false; de.textContent = 'Tick to confirm posts will be labelled as ads.'; $('#sxc-disc-ok').focus(); return false; } de.hidden = true;
      if (!C.places.length && C.send !== 'business') { X.toast('Pick at least one placement'); return false; }
    }
    return true;
  }
  function wire(n) {
    var nx = $('#sxc-next'); if (nx) nx.addEventListener('click', function () { if (valid(n)) location.hash = '#sx-' + (n + 1); });
    var bind = function (sel, key, num) { var el = $(sel); if (el) el.addEventListener('change', function () { C[key] = num ? +el.value : el.value; save(); var bd = $('#sxc-bd'); if (bd) bd.innerHTML = breakdown(); }); };
    if (n === 1) {
      $$('[data-goal]').forEach(function (b) { b.addEventListener('click', function () {
        var k = b.dataset.goal; if (k === 'content') { toContent(); return; }
        var keepBiz = linked() ? C.biz : '';
        setGoal(k); if (keepBiz) C.biz = keepBiz; save(); go(1, false); $('[data-goal="' + k + '"]').focus();
      }); });
      $('#sxc-prev').addEventListener('click', prevDialog);
      wireLink();
    }
    if (n === 2) {
      $('#sxc-title').addEventListener('input', function (e) { C.title = e.target.value; if (C.title.trim().length > 2) err(e.target, ''); save(); });
      $$('.sxc-item input').forEach(function (i) { i.addEventListener('change', function () { C.items = $$('.sxc-item input:checked').map(function (x) { return x.value; }); if (C.items.length) $('#sxc-items-err').hidden = true; save(); }); });
      bind('#sxc-disc', 'disc', true);
      var bindSetup = function () {
        bind('#sxc-party', 'party'); bind('#sxc-tdep', 'tdep'); bind('#sxc-count', 'count'); bind('#sxc-proof', 'proof'); bind('#sxc-renew', 'renew');
        $$('[data-flagk]').forEach(function (b) { b.addEventListener('change', function () { C[b.dataset.flagk] = b.checked; save(); }); });
        $$('[data-set]').forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.set, v = b.dataset.v, a = C[k], i = a.indexOf(v); if (i > -1) { if (a.length > 1) a.splice(i, 1); } else a.push(v); save(); var on = a.indexOf(v) > -1; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); }); });
      };
      var refreshSetup = function () { $('#sxc-setupbox').innerHTML = setupPanel(); bindSetup(); $('#sxc-dv').innerHTML = delivBox(); bindDeliv(); };
      bindSetup();
      $$('.sxc-item input').forEach(function (i) { i.addEventListener('change', function () { setTimeout(refreshSetup, 0); }); });
      $('#sxc-biz').addEventListener('change', function (e) { C.biz = e.target.value; C.items = []; var lp = linked(); if (lp && lp.biz !== C.biz) { linkPage(null); X.toast(lp.name + ' belongs to ' + D.BIZ[lp.biz].name + ', so it was unlinked. Pick a page on step 1.'); } save(); go(2, false); });
      $('#sxc-q').addEventListener('input', function (e) { var q = e.target.value.trim().toLowerCase(); $$('.sxc-item').forEach(function (l) { l.hidden = q && l.textContent.toLowerCase().indexOf(q) < 0; }); });
      $('#sxc-add').addEventListener('click', addDialog);
      var bindDeliv = function () { bind('#sxc-collect', 'collect'); $$('input[name="deliver"]').forEach(function (r) { r.addEventListener('change', function () {
        if (r.value === C.deliver) return;
        var was = C.deliver, to = r.value, box = $('#sxc-impact');
        box.innerHTML = '<div class="sx-banner sx-banner--warn"><i class="ph-duotone ph-warning"></i><div><b>Before you change ' + was + ' to ' + to + ':</b><ul class="sx-ticklist mt-8">' + (to === 'collection' ? '<li class="is-bad"><i class="ph-bold ph-warning"></i>The £3.95 delivery charge is removed from the page and checkout</li><li class="is-bad"><i class="ph-bold ph-warning"></i>Payout starts when the order is collected, not delivered</li><li class="is-bad"><i class="ph-bold ph-warning"></i>The creator must approve again because the terms change</li>' : '<li class="is-bad"><i class="ph-bold ph-warning"></i>Buyers pay £3.95 delivery</li><li class="is-bad"><i class="ph-bold ph-warning"></i>The creator must approve again</li>') + '<li><i class="ph-bold ph-check"></i>Orders already placed keep what they chose</li></ul></div><div class="row"><button type="button" class="btn btn-sm btn-primary" id="sxc-imp-ok">Change to ' + to + '</button><button type="button" class="btn btn-sm btn-ghost" id="sxc-imp-no">Keep ' + was + '</button></div></div>';
        $('#sxc-imp-ok').addEventListener('click', function () { C.deliver = to; save(); go(2, false); X.toast('Changed to ' + to + '. Saved.'); });
        $('#sxc-imp-no').addEventListener('click', function () { $('input[name="deliver"][value="' + was + '"]').checked = true; box.innerHTML = ''; });
      }); }); }; bindDeliv();
    }
    if (n === 3) {
      bind('#sxc-acc', 'accept'); bind('#sxc-term', 'term');
      var dpi = $('#sxc-dep'); if (dpi) dpi.addEventListener('input', function () { C.dep = dpi.value.trim() === '' ? '0' : String(parseFloat(dpi.value) || 0); save(); $('#sxc-dep-h').textContent = depTxt(); if (!why(3)) err(dpi, ''); });
      $$('input[name="paym"]').forEach(function (el) { el.addEventListener('change', function () { C.payMode = el.value; save(); go(3, false); }); });
      $$('[data-q]').forEach(function (b) { b.addEventListener('click', function () { var q = b.dataset.q, i = C.qs.indexOf(q); if (i > -1) C.qs.splice(i, 1); else C.qs.push(q); b.classList.toggle('is-on', i < 0); b.setAttribute('aria-pressed', String(i < 0)); save(); }); });
    }
    if (n === 4) {
      bind('#sxc-term', 'term');
      [['#sxc-start', 'start'], ['#sxc-end', 'end']].forEach(function (x) { $(x[0]).addEventListener('change', function (e) { var d = pdate(e.target.value); C[x[1]] = d ? fdate(d) : ''; if (d) err(e.target, ''); save(); }); });
      $$('[data-dl]').forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.dl, i = C.deliv.indexOf(k); if (i > -1) C.deliv.splice(i, 1); else C.deliv.push(k); syncPlaces(); b.classList.toggle('is-on', i < 0); b.setAttribute('aria-pressed', String(i < 0)); if (C.deliv.length) $('#sxc-dl-err').hidden = true; save(); var pf = $('#sxc-pft'); if (pf) pf.innerHTML = postFeeTxt(); }); });
      var ms = $('#sxc-model'); if (ms) ms.addEventListener('change', function () { C.model = ms.value; save(); go(4, false); });
      var pfs = $('#sxc-pf'); if (pfs) pfs.addEventListener('input', function () { C.postFee = pfs.value.trim().replace(/[£,\s]/g, ''); if (feeOk(C.postFee)) { C.postFee = +C.postFee; if (pfs.hasAttribute('aria-invalid')) err(pfs, ''); } save(); $('#sxc-pft').innerHTML = postFeeTxt(); var bd = $('#sxc-bd'); if (bd) bd.innerHTML = breakdown(); });
      bind('#sxc-creator', 'creator'); bind('#sxc-comm', 'comm', true); bind('#sxc-lead', 'lead', true); bind('#sxc-win', 'win');
      var cs = $('#sxc-creator'); if (cs) cs.addEventListener('change', function () { C.code = C.creator ? freeCode(C.creator) : ''; if (C.creator) err(cs, ''); C.invited = C.invited.filter(function (k) { return k !== C.creator; }); save(); });
      $('#sxc-invite').addEventListener('click', inviteDialog);
    }
    if (n === 5) {
      $$('input[name="send"]').forEach(function (r) { r.addEventListener('change', function () { C.send = r.value; save(); go(5, false); }); });
      $('#sxc-code').addEventListener('input', function (e) { var v = e.target.value.replace(/\s+/g, '').toUpperCase(); C.code = v; save(); $$('.sxc-places code').forEach(function (c, i) { c.textContent = 'SP-' + (v || 'CODE') + '-' + places()[i][2] + '1'; }); });
      $$('.sxc-places input').forEach(function (i) { i.addEventListener('change', function () { C.places = $$('.sxc-places input:checked').map(function (x) { return x.value; }); C.noPlace = C.deliv.filter(function (d) { return C.places.indexOf(d) < 0; }); save(); }); });
      var ur = $('#sxc-url'); if (ur) ur.addEventListener('input', function () { C.url = ur.value.trim(); save(); });
      $('#sxc-disc-ok').addEventListener('change', function (e) { C.disclose = e.target.checked; if (C.disclose) $('#sxc-disc-err').hidden = true; save(); });
    }
    if (n === 6) {
      $('#sxc-preview').addEventListener('click', preview);
      $('#sxc-run').addEventListener('click', runTest);
      var a = $('#sxc-ask'); if (a) a.addEventListener('click', function () { var f = firstOpen(6); if (f < 6) { go(f); return; } C.status = 'awaiting'; C.ok = false; C.asked = D.NOW.replace(/^\w+ /, ''); C.snap = snapOf(); save(); if (K) { var pl = kpay('approval'); pl.creators = [C.creator || 'maya']; pl.approve = pl.creators; K.publish(pl); } X.toast('Approval requested from ' + D.CREATORS[C.creator].name + '. It\'s waiting in their Campaign invites.'); go(6, false); });
      var ap = $('#sxc-approve'); if (ap) ap.addEventListener('click', function () { if (K && K.camp(C.id)) K.join(C.id, C.creator || 'maya', 'accepted'); C.status = 'approved'; C.ok = true; save(); go(6, false); });
      var pb = $('#sxc-pub'); if (pb) pb.addEventListener('click', function () {
        if (changed()) { C.status = 'draft'; save(); X.toast('Changes since approval: ask the creator again'); go(6, false); return; }
        var w = $('#sxc-when').value; C.status = w === 'now' ? 'live' : 'scheduled'; C.when = w; save();
        X.log('campaign', '"' + (C.title || 'Campaign') + '" ' + (w === 'now' ? 'published' : 'scheduled for ' + w) + '. Code ' + C.code + '.', '');
        if (K) K.publish(kpay(w === 'now' ? 'live' : 'scheduled'));
        go(6, false);
      });
    }
  }
  function prevDialog() {
    var P = [['Spring Edit launch', 'buy', ['P-01', 'P-02', 'P-03'], 'MAYA10', 'spring'], ['Halo spring colour', 'book', ['S-01'], 'SARAH10', 'halo'], ['Weekend brunch', 'claim', ['V-01'], 'AISHA15', 'grind']];
    var b = X.open({ tag: 'Start from a previous campaign', title: 'Which one?', body: '<div class="sxc-opts">' + P.map(function (p, i) { return opt('prev', i, 0, esc(p[0]), GOALS[p[1]][1] + ' · ' + D.BIZ[p[4]].name + ' · code ' + p[3]); }).join('') + '</div><div class="note mt-12"><i class="ph-duotone ph-shield-check"></i><span>We copy the set-up into a <b>new draft with new references</b>. Customers, orders, payouts and live codes are never copied.</span></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sxc-copy">Copy into a new draft</button>' });
    $('#sxc-copy', b).addEventListener('click', function () {
      var p = P[+$('input[name="prev"]:checked', b).value], n = blank();
      n.goal = p[1]; n.items = p[2].slice(); n.biz = p[4]; n.title = p[0] + ' (copy)'; n.creator = p[1] === 'book' ? 'sarah' : p[1] === 'claim' ? 'aisha' : 'maya'; n.code = freeCode(n.creator); n.done = { 1: 1 };
      C = n; save(); X.close(); X.toast('Copied into new draft ' + n.id); location.hash = '#sx-2';
    });
  }
  function addDialog() {
    var g = G(), type = g[4][0];
    var b = X.open({ tag: 'Add to catalogue', title: 'Add a new ' + (type === 'enquiry' ? 'form' : type), body: '<div class="sx-form"><div class="field"><label for="sxc-an">Name</label><input class="input" id="sxc-an" placeholder="e.g. Linen shirt"><span class="field-err" hidden></span></div>' + (paysNow() ? '<div class="field"><label for="sxc-ap">Price (£)</label><input class="input" id="sxc-ap" inputmode="decimal" placeholder="e.g. 45"><span class="field-err" hidden></span></div>' : '') + '<p class="small muted">It\'s added to ' + esc(D.BIZ[C.biz].name) + '\'s catalogue too, so other campaigns can use it.</p></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sxc-ago">Add</button>' });
    $('#sxc-ago', b).addEventListener('click', function () {
      var n = $('#sxc-an', b), pr = $('#sxc-ap', b), price = pr ? parseFloat(pr.value) : 0;
      if (!err(n, n.value.trim().length < 2 ? 'Give it a name.' : '')) return;
      if (pr && !err(pr, price > 0 ? '' : 'Enter a price, e.g. 45')) return;
      var id = 'N-' + ((C.added || []).length + 1); C.added = C.added || [];
      C.added.push({ id: id, biz: C.biz, type: type, name: n.value.trim(), price: price || 0, stock: 'New', st: 'Draft', src: 'Social Tap', img: 'post2.jpg', isNew: true });
      C.items.push(id); save(); X.close(); X.toast('Added and selected'); go(2, false);
    });
  }
  function inviteDialog() {
    var opts = Object.keys(D.CREATORS).filter(function (k) { return k !== C.creator && C.invited.indexOf(k) < 0; });
    if (!opts.length) { X.toast('Everyone has been invited'); return; }
    var b = X.open({ tag: 'Invite', title: 'Invite another creator', body: '<div class="field"><label for="sxc-ic">Creator</label><select class="select" id="sxc-ic">' + opts.map(function (k) { return '<option value="' + k + '">' + esc(D.CREATORS[k].name) + '</option>'; }).join('') + '</select></div><p class="small muted mt-8">This adds a participation record only. They get their own code and references; no customers, orders or payouts are shared between creators.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sxc-ic-go">Send invite</button>' });
    $('#sxc-ic-go', b).addEventListener('click', function () { C.invited.push($('#sxc-ic', b).value); save(); X.close(); X.toast('Invite sent'); go(4, false); });
  }
  function preview() {
    var g = G(), it = items()[0] || {}, cr = D.CREATORS[C.creator], pr = price(it), paid = pr * (1 - C.disc / 100), pm = payMode(), split = pm === 'deposit' && pr, h = how();
    var btn = split ? 'Pay ' + money(dep()) + ' deposit' : pm === 'venue' && C.goal === 'buy' ? 'Reserve, pay in store' : g[3];
    X.open({ tag: 'Preview as customer', title: 'What customers see', body: '<div class="sx-bpv"><div class="sx-bpframe"><div class="sx-bpc" style="background-image:url(' + X.IMG + (it.img || 'post2.jpg') + ')"><span>Ad · Paid partnership with ' + esc(cr.name) + '</span></div><div class="sx-bpin"><span class="sx-bpname">' + esc(it.name || C.title) + '</span><small>' + esc(D.BIZ[it.biz || C.biz || 'grind'].name) + '</small>' +
      (pr ? '<p class="mt-8"><b>' + money(paid) + '</b>' + (C.disc ? ' <s class="muted">' + money(pr) + '</s> with ' + esc(C.code) : '') + '</p>' + (split ? '<p class="small">Pay <b>' + money(dep()) + '</b> now, ' + money(Math.max(0, paid - dep())) + ' later.</p>' : '') : '<p class="mt-8"><b>Free</b></p>') + '<div class="sx-bpbtns"><span class="btn btn-primary btn-sm">' + btn + '</span></div><small class="mt-8">' + ({ delivery: pr ? 'Delivery £3.95 · ' : 'Free delivery · ', collection: 'Free collection · ', digital: 'Sent by email straight away · ', cafe: 'Served in the café · ' }[h] || '') + 'Sold by ' + esc(D.BIZ[it.biz || C.biz || 'grind'].name) + ', not the creator.</small></div></div></div>', foot: '<button type="button" class="btn btn-primary" data-close>Close</button>' });
  }
  function runTest() {
    var box = $('#sxc-test'), store = C.goal === 'buy' && C.biz === 'spring' && X.ST.demo.disc;
    box.innerHTML = '<p class="small mt-8"><i class="ph-bold ph-circle-notch sx-spin"></i> Running…</p>';
    setTimeout(function () {
      if (store) { box.innerHTML = '<div class="sx-banner sx-banner--warn"><i class="ph-duotone ph-plugs"></i><div><b>Test failed:</b> Spring Edit\'s Shopify is disconnected, so the code can\'t be checked against the store.</div><div class="row"><a class="btn btn-sm btn-primary" href="../sales-integrations/#spring-shopify">Reconnect</a><button type="button" class="btn btn-sm btn-ghost" id="sxc-retry">Retry</button></div></div>'; $('#sxc-retry').addEventListener('click', runTest); return; }
      var pr = price(items()[0] || {}) || 100, md = model(), who = esc(D.CREATORS[C.creator].name), paid = pr * (1 - C.disc / 100);
      box.innerHTML = '<ul class="sx-ticklist mt-8"><li><i class="ph-bold ph-check"></i>Test order TEST-' + C.id.slice(-4) + ' created (no real money)</li><li><i class="ph-bold ph-check"></i>Code ' + esc(C.code) + ' applied: ' + money(pr) + ' → ' + money(paid) + '</li><li><i class="ph-bold ph-check"></i>' + (md === 'post' ? 'No commission: ' + who + ' earns ' + money(C.postFee) + ' per post' : (md === 'lead' ? 'Lead fee ' + money(C.lead) : 'Commission ' + money(paid * C.comm / 100)) + ' credited to ' + who) + '</li><li><i class="ph-bold ph-check"></i>' + (md === 'post' ? 'Refund went back to the buyer' : 'Refund reversed the commission') + '</li><li><i class="ph-bold ph-check"></i>Test order kept out of reports and payouts</li></ul>';
    }, 700);
  }

  // ------------------------------------------------------------------ start
  $('#sxc-exit').addEventListener('click', function () { save(); location.href = '../sales/'; });
  addEventListener('hashchange', function () { var m = location.hash.match(/^#sx-(\d)$/); if (m && !root.hidden && +m[1] > C.step && !valid(C.step)) { history.replaceState(null, '', here(C.step)); return; } if (m) go(+m[1]); else if (/#step-\d/.test(location.hash)) mode(false); });
  var m0 = S.hash.match(/#sx-(\d)/);
  go(m0 ? +m0[1] : sp.has('sales') ? C.step || 1 : 1, false);
})();
