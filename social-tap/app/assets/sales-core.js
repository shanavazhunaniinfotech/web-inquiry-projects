/* Social Tap · Sales & Bookings (brand dashboard, Phase 2): shared engine.
   Loaded BEFORE app.js on every app/brand/sales-* screen: the screen's renderer writes .content first, then app.js
   adds the shell, tabs, pagers ("Showing X–Y of Z") and modal behaviour (Esc, X, outside click; one at a time).
   Demo state lives in localStorage "st-sx" (Reset demo in the Demo controls puts everything back). */
window.SX = (function () {
  var D = window.SXD;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (n) { n = +n || 0; return (n < 0 ? '−' : '') + '£' + Math.abs(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var toast = function (m) { if (window.stToast) window.stToast(m); };
  var Q = new URLSearchParams(location.search);
  var IMG = D.IMG;
  var ROLE = (document.body && document.body.dataset.role) || 'brand';

  // ------------------------------------------------------------------ state
  var KEY = 'st-sx';
  var ST = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  ST.rec = ST.rec || {}; ST.extra = ST.extra || []; ST.log = ST.log || []; ST.demo = ST.demo || {}; ST.f = ST.f || {}; ST.views = ST.views || []; ST.exports = ST.exports || []; ST.mail = ST.mail || [];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { /* private mode */ } }
  function rec(id) {
    var base = D.R.filter(function (r) { return r.id === id; })[0] || ST.extra.filter(function (r) { return r.id === id; })[0];
    return base ? Object.assign({}, base, ST.rec[id] || {}) : null;
  }
  function all() { return D.R.map(function (r) { return rec(r.id); }).concat(ST.extra.map(function (r) { return rec(r.id); })); }
  function set(id, patch) { if (patch.st && patch.st !== (ST.rec[id] || {}).st && !patch.stAt) patch.stAt = D.NOW.replace(/^.*, /, ''); ST.rec[id] = Object.assign(ST.rec[id] || {}, patch); save(); }
  function stamp() { return D.NOW.replace(/^\w+ /, ''); }
  var SYS = { store: 'Shopify connection', replay: 'Payment provider', payfail: 'Payment provider', timeout: 'System' };
  function log(type, text, ref, by) { ST.log.unshift({ type: type, text: text, ref: ref || '', at: stamp(), by: by || SYS[type] || ({ owner: 'Neil D.', finance: 'Hannah L.', fulfil: 'Callum D.', desk: 'Jess' })[ST.role || 'owner'] }); ST.log = ST.log.slice(0, 80); save(); }
  function biz() { return ST.biz || 'all'; }
  function inBiz(r) { return biz() === 'all' || r.biz === biz(); }

  // ------------------------------------------------------------------ labels
  var KIND = { order: 'Order', appointment: 'Appointment', reservation: 'Reservation', ticket: 'Ticket', enquiry: 'Enquiry', claim: 'In-store claim' };
  var STL = {
    awaiting: ['Paid · awaiting seller', 'b-amber'], accepted: ['Accepted', 'b-blue'], dispatched: ['Dispatched', 'b-blue'], delivered: ['Delivered', 'b-green'],
    declined: ['Declined · refund requested', 'b-red'], 'timed-out': ['Timed out · refunded', 'b-red'], request: ['Request received', 'b-amber'],
    confirmed: ['Confirmed', 'b-blue'], attended: ['Attended', 'b-green'], 'no-show': ['No-show', 'b-red'], cancelled: ['Cancelled', 'b-red'],
    new: ['New · to review', 'b-amber'], qualified: ['Accepted as qualified', 'b-green'], rejected: ['Rejected', 'b-red'], redeemed: ['Redeemed', 'b-green'],
    reported: ['Brand reported', 'b-purple'], arrived: ['Arrived', 'b-blue']
  };
  var PAYL = { paid: ['Paid', 'b-green'], 'refund-requested': ['Refund requested', 'b-amber'], refunded: ['Refunded', 'b-red'], 'part-refunded': ['Part refunded', 'b-amber'], 'at-venue': ['Pay at venue', ''], none: ['No payment', ''], failed: ['Payment failed', 'b-red'], brand: ['Paid to brand', 'b-purple'] };
  var OUTL = { pending: ['Pending', 'b-amber'], available: ['Available', 'b-green'], requested: ['Withdrawal requested', 'b-blue'], paid: ['Paid', 'b-green'], 'on-hold': ['On hold', 'b-red'], reversed: ['Reversed', 'b-red'], 'awaiting-brand': ['Awaiting brand payment', 'b-purple'], 'n/a': ['Not started', ''] };
  function badge(map, k) { var v = map[k] || [k, '']; return '<span class="badge ' + v[1] + '">' + esc(v[0]) + '</span>'; }
  function stB(r) { return badge(STL, r.st); }
  function payB(r) { return badge(PAYL, r.pay); }
  function outB(r) { return badge(OUTL, r.out); }
  function who(cid, sub) {
    var c = D.CREATORS[cid]; if (!c) return '<span class="muted">No creator</span>';
    return '<div class="who"><img class="av av-sm" src="' + c.img + '" alt=""><div><b>' + esc(c.name) + '</b>' + (sub !== false ? '<small>' + esc(sub || c.handle) + '</small>' : '') + '</div></div>';
  }
  function bizMark(id, size) {
    var b = D.BIZ[id]; size = size || 36;
    return '<span class="logo-mark" style="width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size / 4.4) + 'px;background:' + b.col + '">' + b.mark + '</span>';
  }
  // a sale = a paid, accepted order / ticket, or an attended appointment (brief §17 reporting definitions)
  function isSale(r) {
    if (r.kind === 'order') return ['accepted', 'dispatched', 'delivered', 'reported'].indexOf(r.st) > -1 && r.pay !== 'refunded';
    if (r.kind === 'ticket') return r.st === 'confirmed' || r.st === 'attended';
    if (r.kind === 'appointment') return r.st === 'attended';
    return false;
  }
  // the day it was paid: a ticket is bought before the day of the class (QA B-165). r.ts stays the day it takes place
  function paidOn(r) { return r.pd || r.ts; }
  function last30(r) { var d = paidOn(r); return d >= 20260219 && d <= 20260320; }
  // one count for every customer screen (QA B-167): an order counts once the customer paid for it, deposits too; declined, timed-out and cancelled ones never count
  function bought(r) { return r.paid > 0 && ['none', 'at-venue', 'failed'].indexOf(r.pay) < 0 && ['declined', 'timed-out', 'cancelled'].indexOf(r.st) < 0; }
  function given(r) { return r.pay === 'refunded' || r.pay === 'refund-requested' ? r.paid : r.refund || 0; }   // money back to the customer
  function custRows(id, test) { return all().filter(function (r) { return r.cust === id && (!test || test(r)); }); }
  function custTotals(id, test) {
    var t = { n: 0, net: 0, ref: 0, past: D.PAST[id] || [] };
    t.past.forEach(function (x) { if (x[4] > 0) t.n++; t.net += x[4] - x[5]; t.ref += x[5]; });
    custRows(id, test).forEach(function (r) { var g = given(r); if (['none', 'at-venue', 'failed'].indexOf(r.pay) > -1) return; if (bought(r)) t.n++; t.net += r.paid - g; t.ref += g; });
    return t;
  }
  var fee = function (r) { return Math.round(((r.paid - (r.refund || 0)) * 0.05) * 100) / 100; };

  // ------------------------------------------------------------------ one pop-out at a time
  var modal, back;
  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div'); modal.className = 'modal sx-modal'; modal.id = 'sx-modal';
    modal.innerHTML = '<div class="modal-box"><button type="button" class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><div class="sx-mbody"></div></div>';
    document.body.appendChild(modal);
    new MutationObserver(function () {
      var on = modal.classList.contains('is-on');
      if (on) { modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); }
      else { modal.removeAttribute('role'); modal.removeAttribute('aria-modal'); if (back && document.body.contains(back)) back.focus({ preventScroll: true }); }
    }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    return modal;
  }
  // an order number never breaks over two lines (QA B-296)
  function keep(t) { return String(t).replace(/\b[A-Z]{1,4}-[A-Z]?\d+\b/g, '<span style="white-space:nowrap">$&</span>'); }
  function open(o) {
    closeAll();
    var m = ensureModal(); back = document.activeElement;
    m.querySelector('.modal-box').className = 'modal-box' + (o.wide ? ' sx-wide' : '');
    m.setAttribute('aria-labelledby', 'sx-mh');
    $('.sx-mbody', m).innerHTML = (o.tag ? '<span class="label-tag pink">' + esc(o.tag) + '</span>' : '') + '<h2 class="sx-mh" id="sx-mh">' + keep(o.title) + '</h2>' + (o.body || '') + (o.foot ? '<div class="sx-mfoot">' + o.foot + '</div>' : '');
    m.classList.add('is-on');
    setTimeout(function () { var f = $('.sx-mbody input, .sx-mbody select, .sx-mbody textarea, .sx-mbody button, .modal-x', m); if (f) f.focus(); }, 40);
    if (o.on) o.on($('.sx-mbody', m));
    return $('.sx-mbody', m);
  }
  function close() { if (modal) modal.classList.remove('is-on'); }
  function closeAll() { $$('.modal.is-on').forEach(function (m) { m.classList.remove('is-on'); }); $$('[data-sx-pop]').forEach(function (p) { p.hidden = true; }); var dp = $('#sx-demo-panel'); if (dp) { dp.hidden = true; var b = $('#sx-demo-btn'); if (b) b.setAttribute('aria-expanded', 'false'); } }

  // ------------------------------------------------------------------ emails (in-flow "Email sent – view"; the admin list comes in Phase 3)
  var MAILS = {
    'new-order': function (r) { return ['seller', 'New order ' + r.id + ': accept by ' + (r.deadline || 'the deadline'), '<p>Hi ' + D.BIZ[r.biz].name + ',</p><p>' + esc(r.buyer) + ' has paid ' + money(r.paid) + ' for <b>' + esc(r.item) + '</b>.</p><p>Please accept or decline by <b>' + esc(r.deadline || '') + '</b>. If you don\'t respond, we\'ll automatically request a full refund for the buyer.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Accept</span> <span class="btn btn-sm btn-ghost">Decline</span></p>']; },
    'order-accepted': function (r) { return ['buyer', 'Your order ' + r.id + ' is confirmed', '<p>Hi ' + esc(r.buyer.split(' ')[0]) + ',</p><p>' + D.BIZ[r.biz].name + ' has accepted your order for <b>' + esc(r.item) + '</b>. We\'ll email you when it\'s on its way.</p><p>Paid: ' + money(r.paid) + '</p>']; },
    'order-declined': function (r) { return ['buyer', 'Order ' + r.id + ' declined: full refund requested', '<p>Hi ' + esc(r.buyer.split(' ')[0]) + ',</p><p>Sorry, ' + D.BIZ[r.biz].name + ' couldn\'t take your order for <b>' + esc(r.item) + '</b>' + (r.reason ? ' (' + esc(r.reason) + ')' : '') + '.</p><p>We\'ve requested a <b>full refund of ' + money(r.paid) + '</b> to your original payment method. We\'ll email you again when the payment provider confirms it. Banks usually take 3–5 working days.</p>']; },
    'order-timeout': function (r) { return ['buyer', 'Order ' + r.id + ' not accepted in time: full refund requested', '<p>Hi ' + esc(r.buyer.split(' ')[0]) + ',</p><p>' + D.BIZ[r.biz].name + ' didn\'t accept your order within 24 hours, so we\'ve requested a <b>full refund of ' + money(r.paid) + '</b>.</p>']; },
    'dispatched': function (r) { return ['buyer', 'Order ' + r.id + ' is on its way', '<p>Hi ' + esc(r.buyer.split(' ')[0]) + ',</p><p>Your <b>' + esc(r.item) + '</b> has been dispatched.</p><p>Tracking: <b>' + esc(r.track || '') + '</b></p>']; },
    'refund': function (r) { return ['buyer', 'Refund requested for ' + r.id, '<p>Hi ' + esc(r.buyer.split(' ')[0]) + ',</p><p>We\'ve requested a refund of <b>' + money(r.refundNow || r.refund || r.paid) + '</b> for ' + esc(r.item) + '. Reason: ' + esc(r.reason || 'agreed with the seller') + '.</p><p>Status: Refund requested. We\'ll confirm once the payment provider completes it.</p>']; },
    'booking-confirmed': function (r) { return ['customer', 'Booking confirmed: ' + r.item, '<p>Hi ' + esc(r.buyer.split(' ')[0]) + ',</p><p>Your booking at ' + D.BIZ[r.biz].name + ' is confirmed for <b>' + esc(r.date) + '</b> (UK time) with ' + esc(r.staff || 'the team') + '.</p><p>Deposit paid: ' + money(r.paid) + (r.due ? ' · Due at the salon: ' + money(r.due) : '') + '</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Manage my booking</span></p>']; },
    'booking-changed': function (r) { return ['customer', 'Booking changed: now ' + r.date, '<p>Your booking has moved from ' + esc(r.was || '') + ' to <b>' + esc(r.date) + '</b>. Your deposit is carried forward.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Manage my booking</span></p>']; },
    'booking-cancelled': function (r) { return ['customer', 'Booking cancelled: ' + r.item, '<p>Your booking for ' + esc(r.date) + ' is cancelled. ' + (r.pay === 'refunded' ? 'Your deposit of ' + money(r.paid) + ' is being refunded.' : 'Under the cancellation terms you accepted, the deposit is kept.') + '</p><p>If you think this is wrong, reply to ask for a review.</p>']; },
    'no-show': function (r) { return ['customer', 'We missed you today', '<p>We\'ve recorded a missed appointment for ' + esc(r.date) + '. Under the cancellation terms, the ' + money(r.paid) + ' deposit is kept.</p><p>Think this is wrong? <b>Ask for a review</b> and we\'ll look at it.</p>']; },
    'enquiry-accepted': function (r) { return ['customer', 'Your enquiry has been accepted', '<p>' + D.BIZ[r.biz].name + ' will contact you about: <b>' + esc(r.item) + '</b>.</p>']; },
    'enquiry-rejected': function (r) { return ['creator', 'Lead ' + r.id + ' was not accepted', '<p>Reason: <b>' + esc(r.reason || '') + '</b></p><p>If you disagree you can dispute this within 7 days from your Leads page.</p>']; },
    'withdrawal': function (r) { return ['seller', 'Withdrawal requested: ' + money(r.amount), '<p>We\'ve received your request to withdraw <b>' + money(r.amount) + '</b> to Barclays •••• 4821.</p><p>Status: Withdrawal requested. Bank arrival may take 1–3 working days after it\'s paid.</p>']; },
    'approval': function (r) { return ['creator', 'Approval requested: ' + (r.title || 'campaign'), '<p>Grind &amp; Co. has asked you to approve the campaign terms, page and code before it goes live.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Review and approve</span></p>']; },
    'order-paid': function (r) { return ['buyer', 'Order ' + r.id + ': paid, waiting for the seller', '<p>Hi ' + esc((r.buyer || 'there').split(' ')[0]) + ',</p><p>Thanks: you\'ve paid <b>' + money(r.paid) + '</b> for ' + esc(r.item) + '. ' + D.BIZ[r.biz].name + ' must accept your order by <b>' + esc(r.deadline || 'Sat 21 Mar 2026, 9:40am') + '</b>.</p><p>If they decline or don\'t reply in time, we\'ll request a full refund automatically. You don\'t need to do anything.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Check order status</span></p>']; },
    'refund-complete': function (r) { return ['buyer', 'Refund complete for ' + r.id, '<p>Hi ' + esc((r.buyer || 'there').split(' ')[0]) + ',</p><p>The payment provider has confirmed your refund of <b>' + money(r.refundNow || r.paid) + '</b>. It can take 5–10 working days to show on your statement.</p>']; },
    'booking-request': function (r) { return ['customer', 'Booking request received: ' + r.item, '<p>Hi ' + esc((r.buyer || 'there').split(' ')[0]) + ',</p><p>' + D.BIZ[r.biz].name + ' has your request for <b>' + esc(r.date) + '</b> (UK time). It isn\'t confirmed yet: they\'ll reply within 24 hours.</p><p>Nothing has been charged.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Manage my booking</span></p>']; },
    'booking-reminder': function (r) { return ['customer', 'Reminder: ' + r.item + ' tomorrow', '<p>Hi ' + esc((r.buyer || 'there').split(' ')[0]) + ',</p><p>See you on <b>' + esc(r.date) + '</b> (UK time) at ' + esc(r.loc || D.BIZ[r.biz].name) + (r.staff ? ' with ' + esc(r.staff) : '') + '.</p>' + (r.due ? '<p>Still to pay at the salon: ' + money(r.due) + '</p>' : '') + '<p>Need to change it? Free changes up to 48 hours before.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Manage my booking</span></p>']; },
    'code-approved': function (r) { return ['creator', 'Your code ' + r.code + ' is approved', '<p>Hi ' + esc(r.first || 'there') + ',</p><p>' + esc(r.bizName || 'The brand') + ' approved <b>' + esc(r.code) + '</b>. We\'re checking it at the store now; sharing switches on after a successful test checkout.</p>']; },
    'page-approved': function (r) { return ['creator', 'Your page is approved', '<p>Hi ' + esc(r.first || 'there') + ',</p><p>' + esc(r.bizName || 'The brand') + ' approved <b>' + esc(r.title || 'your page') + '</b> (' + esc(r.ver || 'v1') + '). Your sharing links are ready.</p>']; },
    'commission-available': function (r) { return ['creator', 'Commission available: ' + money(r.amount), '<p>Hi ' + esc(r.first || 'there') + ',</p><p><b>' + money(r.amount) + '</b> from ' + esc(r.ref || 'your sales') + ' is now available to withdraw. Its ' + esc(r.term || '14') + '-day period after delivery has ended.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Withdraw</span></p>']; },
    'daily-summary': function (r) { return ['seller', 'Your day: 2 new orders, 1 to accept', '<p>Good evening ' + esc((D.BIZ[r.biz || 'spring'] || {}).name || '') + ',</p><ul><li>New paid orders: <b>2</b> (' + money(198) + ')</li><li>Waiting for you to accept: <b>1</b> (ST-104, by Sat 21 Mar, 9:40am)</li><li>Bookings tomorrow: <b>3</b></li><li>Refunds requested: <b>0</b></li></ul><p>You chose a daily summary in Notifications. Urgent items still come straight away.</p>']; },
    'waitlist': function (r) { return ['customer', 'A place has opened up', '<p>A slot for <b>' + esc(r.item) + '</b> on ' + esc(r.date) + ' is now free. It\'s held for you until <b>' + esc(r.expires || '') + '</b>.</p><p class="sx-mbtns"><span class="btn btn-sm btn-primary">Book this slot</span></p>']; }
  };
  /* Admin › Email templates can change, add and delete emails (QA Admin A-067). Kept in ST.tpl: { edit: {key: {name, to, subj, body}}, del: [keys], add: [...] }.
     The wording is plain text: {{name}} style fields, **bold**, "- " lists and [Button: text]. */
  var TPL = ST.tpl = ST.tpl || {}; TPL.edit = TPL.edit || {}; TPL.del = TPL.del || []; TPL.add = TPL.add || [];
  function fields(r) {
    var m = function (v) { return typeof v === 'number' ? money(v) : ''; }, b = D.BIZ[r.biz];
    return { 'first name': r.first || String(r.buyer || '').split(' ')[0], 'business': r.bizName || (b ? b.name : ''), 'item': r.item, 'order number': r.id, 'amount paid': m(r.paid), 'amount refunded': m(r.refundNow || r.refund), 'amount due': m(r.due), 'amount': m(r.amount),
      'deadline': r.deadline, 'date': r.date, 'old date': r.was, 'staff': r.staff, 'tracking': r.track, 'reason': r.reason, 'code': r.code, 'title': r.title, 'version': r.ver, 'reference': r.ref, 'held until': r.expires };
  }
  function toText(html, r) {   // the built-in email as editable wording, with its sample details turned back into fields
    var t = html.replace(/<span class="btn[^>]*>(.*?)<\/span>/g, '[Button: $1]').replace(/<li>(.*?)<\/li>/g, '- $1\n').replace(/<\/(p|ul)>/g, '\n\n').replace(/<\/?b>/g, '**').replace(/<[^>]+>/g, '');
    t = t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\n{3,}/g, '\n\n').trim();
    var f = fields(r), hold = [];
    Object.keys(f).filter(function (k) { return f[k] && String(f[k]).length > 1; }).sort(function (a, b) { return String(f[b]).length - String(f[a]).length; }).forEach(function (k) {
      var v = String(f[k]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      t = t.replace(new RegExp('(^|[^\\w£])' + v + '(?!\\w)', 'g'), function (x, a) { hold.push(k); return a + '\u0001' + (hold.length - 1) + '\u0002'; });
    });
    return t.replace(/\u0001(\d+)\u0002/g, function (x, i) { return '{{' + hold[+i] + '}}'; });
  }
  function fill(t, r) { var f = fields(r); return t.replace(/\{\{\s*([a-z ]+?)\s*\}\}/gi, function (x, k) { k = k.toLowerCase(); return k in f ? (f[k] == null ? '' : f[k]) : x; }); }
  function toHtml(t, r) {
    return t.trim().split(/\n\s*\n/).map(function (p) {
      var h = esc(fill(p, r)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), n = 0;
      h = h.replace(/\[Button: ?([^\]]+)\]/gi, function (x, b) { return '<span class="btn btn-sm ' + (n++ ? 'btn-ghost' : 'btn-primary') + '">' + b + '</span>'; });
      var l = h.split('\n');
      return l.every(function (x) { return /^- /.test(x); }) ? '<ul>' + l.map(function (x) { return '<li>' + x.slice(2) + '</li>'; }).join('') + '</ul>' : '<p' + (n ? ' class="sx-mbtns"' : '') + '>' + l.join('<br>') + '</p>';
    }).join('');
  }
  // → [who, subject, body], with the admin's wording when there is one
  function mail(key, r) {
    var c = TPL.edit[key] || TPL.add.filter(function (x) { return x.id === key; })[0], m = MAILS[key];
    if (c) return [m ? m(r)[0] : String(c.to).toLowerCase(), fill(c.subj, r), toHtml(c.body, r)];
    return m ? m(r) : null;
  }
  /* A-077: the buttons in an email open the real page, in a new tab */
  function mailTo(label, r, who) {
    var app = '../../', shop = '../../../shop/', l = label.toLowerCase(), id = r && /^[A-Z]{2}-\d+$/.test(r.id || '') ? '?id=' + r.id : '', k = String(who).toLowerCase();
    if (/withdraw|commission|earning/.test(l)) return k === 'creator' ? app + 'creator/sales-earnings/' : app + 'brand/sales/';
    if (/book this|book a|book now/.test(l)) return shop + 'book/index.html';
    if (/manage|my booking/.test(l)) return shop + 'manage-booking/index.html';
    if (/accept|decline/.test(l)) return app + 'brand/sales-order/' + (id ? id + '&decide=1' : '');
    if (/review|approve/.test(l)) return app + 'creator/sales-propose/';
    if (/order/.test(l)) return k === 'seller' ? app + 'brand/sales-orders/' : shop + 'order/index.html' + id;
    if (k === 'seller') return app + 'brand/' + (r && r.kind === 'order' && id ? 'sales-order/' + id : 'sales/');
    if (k === 'creator') return app + 'creator/sales/';
    return r && r.kind === 'appointment' ? shop + 'manage-booking/index.html' : shop + 'order/index.html' + id;
  }
  function mailBtns(h, r, who) { return h.replace(/<span class="btn ([^"]*)">([\s\S]*?)<\/span>/g, function (x, c, t) { return '<a class="btn ' + c + '" target="_blank" rel="noopener" href="' + esc(mailTo(t, r || {}, who)) + '">' + t + '</a>'; }); }
  function mailBox(e, who, r, kind) { return '<div class="sx-mail-meta"><span>To: <b>' + esc(who) + '</b></span><span>From: Social Tap &lt;hello@socialtap.co.uk&gt;</span><span>Sent: ' + esc(stamp()) + '</span></div><div class="sx-mail-body"><img src="' + IMG + 'logo.svg" alt="Social Tap" class="sx-mail-logo">' + mailBtns(e[2], r, kind || e[0] || 'buyer') + '<p class="sx-mail-foot">Social Tap · You\'re getting this because of an order, booking or campaign on Social Tap.</p></div>'; }
  function mailLink(key, r) {
    if (TPL.del.indexOf(key) > -1) return '';   // a deleted email is not sent
    ST.mailCtx = ST.mailCtx || {}; var k = key + ':' + (r && r.id || ''); ST.mailCtx[k] = r; save();
    return '<button type="button" class="link sx-mail" data-mail="' + esc(k) + '"><i class="ph-bold ph-envelope-simple"></i>Email sent – view</button>';
  }
  function showMail(k) {
    var parts = k.split(':'), r = (ST.mailCtx || {})[k] || rec(parts[1]) || {}, e = mail(parts[0], r);
    if (!e) return;
    open({ tag: 'Email preview', title: esc(e[1]), body: mailBox(e, e[0] === 'seller' ? D.BIZ[r.biz || 'spring'].name : e[0] === 'creator' ? 'the creator' : (r.buyer || 'the customer'), r, e[0]), foot: '<button type="button" class="btn btn-ghost" data-close>Close</button>' });
  }

  // ------------------------------------------------------------------ QR (drawn, not downloaded)
  function qr(seed, size) {
    size = size || 132; var n = 21, c = size / n, h = 0, out = '';
    for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    var rnd = function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; };
    var finder = function (x, y) { return '<rect x="' + x * c + '" y="' + y * c + '" width="' + 7 * c + '" height="' + 7 * c + '" fill="#0E0E12"/><rect x="' + (x + 1) * c + '" y="' + (y + 1) * c + '" width="' + 5 * c + '" height="' + 5 * c + '" fill="#fff"/><rect x="' + (x + 2) * c + '" y="' + (y + 2) * c + '" width="' + 3 * c + '" height="' + 3 * c + '" fill="#0E0E12"/>'; };
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
      if (rnd() > 0.52) out += '<rect x="' + x * c + '" y="' + y * c + '" width="' + c + '" height="' + c + '" fill="#0E0E12"/>';
    }
    return '<svg class="sx-qr" viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" role="img" aria-label="QR code for ' + esc(seed) + '"><rect width="' + size + '" height="' + size + '" fill="#fff"/>' + out + finder(0, 0) + finder(14, 0) + finder(0, 14) + '</svg>';
  }

  // ------------------------------------------------------------------ page furniture
  var SECTIONS = {
    orders: [['sales-orders', 'All orders & bookings'], ['sales-calendar', 'Calendar'], ['sales-inbox', 'Order inbox'], ['sales-enquiries', 'Enquiries'], ['sales-refunds', 'Refunds & problems'], ['sales-redeem', 'In-store redemption'], ['sales-import', 'Order import']],
    catalogue: [['sales-catalogue', 'Catalogue'], ['sales-business-page', 'Business page'], ['sales-gifting', 'Gifting'], ['sales-growth', 'Growth offers']],
    campaigns: [['sales-connections', 'Campaign connections'], ['sales-proposals', 'Creator proposals'], ['sales-code', 'Codes'], ['sales-landing', 'Landing pages'], ['sales-sharing', 'Sharing pack'], ['sales-page-report', 'Page report']],
    money: [['sales-performance', 'Sales & performance'], ['sales-statements', 'Statements & withdrawals'], ['sales-commissions', 'Commissions'], ['sales-exports', 'Exports']],
    settings: [['sales-locations', 'Locations, hours & resources'], ['sales-payment-setup', 'Payment set-up'], ['sales-integrations', 'Integrations'], ['sales-team', 'Team permissions'], ['sales-notifications', 'Notifications & terms']],
    perf: null,
    // creator (Phase 3a)
    'cr-sell': [['sales-services', 'My services'], ['sales-propose', 'Propose to a brand'], ['sales-codes', 'My codes'], ['sales-pages', 'My pages'], ['sales-sharing', 'Sharing pack'], ['sales-picks', 'My picks shop']],
    'cr-money': [['sales-performance', 'Sales & performance'], ['sales-transactions', 'Transactions'], ['sales-earnings', 'Earnings & withdrawals'], ['sales-leads', 'Leads'], ['sales-activity', 'Activity & exports']],
    'cr-more': [['sales-gifts', 'Gifts received'], ['sales-picks', 'My picks shop', '?from=gifts'], ['sales-seller', 'Sell my own products']],
    // admin (Phase 3b/3c)
    'ad-ops': [['sales', 'Overview'], ['sales-orders', 'All orders & bookings'], ['sales-support', 'Support cases']],
    'ad-money': [['sales-refunds', 'Refunds & finance'], ['sales-payouts', 'Payouts & holds'], ['sales-fees', 'Fees & rules']],
    'ad-trust': [['sales-attribution', 'Attribution & misuse'], ['sales-approvals', 'Approvals & disclosure'], ['sales-integrations', 'Integrations health']],
    'ad-mail': [['sales-emails', 'Email templates']]
  };
  // creator demo: which creator is logged in (Sarah M. by default; Maya R. owns MAYA10)
  function me() { return ROLE === 'creator' ? (ST.crAs || 'sarah') : null; }
  function mine(r) { return r.creator === me(); }
  function mask(id) { return String(id).replace(/^([A-Z]+-)\d(\d+)$/, '$1•$2'); }   // the last digits stay, so every sale can be told apart (QA C-198)
  function L(p, q) { return '../' + p + '/' + (q || ''); }
  var KF = { paid: ['Paid orders and bookings, last 30 days', function (r) { return last30(r) && isSale(r); }], waiting: ['Waiting on sellers', function (r) { return r.st === 'awaiting' || r.st === 'request' || r.st === 'new'; }] };
  function kf() { return KF[Q.get('f')] || null; }
  function kfBar(f, n, base) { return f ? '<div class="sx-banner sx-banner--info mt-12" id="sx-kf"><i class="ph-duotone ph-funnel"></i><div><b>' + f[0] + ': ' + n + '.</b> Filtered from the dashboard card. <a class="link" href="' + base + '">Show all</a></div></div>' : ''; }
  function subnav(sec) {
    if (sec === 'perf') sec = 'money';
    var page = document.body.dataset.page, list = SECTIONS[sec]; if (!list) return '';
    var on = document.body.dataset.sxTab || page;
    return '<nav class="sx-subnav" aria-label="' + esc(sec) + ' screens">' + list.map(function (p) { return '<a href="' + L(p[0], p[2]) + '"' + (p[0] === on ? ' class="is-on" aria-current="page"' : '') + '>' + esc(p[1]) + '</a>'; }).join('') + '</nav>';
  }
  function bizSwitch() {
    return '<label class="sx-biz" title="Which business you are working on"><i class="ph-bold ph-storefront"></i><select id="sx-biz" aria-label="Business"><option value="all"' + (biz() === 'all' ? ' selected' : '') + '>All 3 businesses</option>' +
      Object.keys(D.BIZ).map(function (k) { return '<option value="' + k + '"' + (biz() === k ? ' selected' : '') + '>' + esc(D.BIZ[k].name) + '</option>'; }).join('') + '</select></label>';
  }
  function head(o) {
    return (o.sec ? subnav(o.sec) : '') + banners() +
      '<div class="page-head sx-head"><div>' + (o.crumbs ? '<div class="crumbs">' + o.crumbs + '</div>' : '<span class="eyebrow">' + esc(o.eyebrow || 'Sales & Bookings') + '</span>') +
      '<h1 class="mt-8">' + keep(o.title) + '</h1>' + (o.sub ? '<p>' + o.sub + '</p>' : '') + '</div><div class="actions">' + (o.noBiz || ROLE !== 'brand' ? '' : bizSwitch()) + (o.actions || '') + '</div></div>';
  }
  function banners() {
    var out = ''; if (ROLE === 'creator') return out;
    if (ST.demo.disc) out += '<div class="sx-banner sx-banner--warn" role="status"><i class="ph-duotone ph-plugs"></i><div><b>Spring Edit\'s Shopify store is disconnected.</b> Last successful sync: 20 Mar 2026, 09:12. Results up to then are kept and still shown. New orders and refunds will be matched when you reconnect.</div><a class="btn btn-sm btn-dark" href="' + L('sales-integrations') + '#spring-shopify">Reconnect</a></div>';
    return out;
  }
  function empty(icon, text) { return '<div class="sx-empty"><i class="ph-duotone ph-' + icon + '"></i><p>' + text + '</p></div>'; }
  function kv(rows) { return '<dl class="sx-kv">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; }

  // ------------------------------------------------------------------ demo controls (G13: backend outcomes shown as toggles)
  var DEMO = [
    ['disc', 'Store disconnected', 'Spring Edit\'s Shopify stops syncing. A banner shows the last sync time; past results stay.'],
    ['replay', 'Replay a paid event', 'The payment provider sends ST-101\'s "paid" event again. Orders, commission and emails must not change.'],
    ['slot', 'Slot just taken', 'The next booking made by phone hits a slot someone else has just taken.'],
    ['payfail', 'Payment failed', 'A buyer\'s card is declined at checkout. No order is created; the seller sees one activity entry.'],
    ['timeout', 'Acceptance deadline passes', 'ST-104 reaches its 24-hour deadline without a response: the order times out and a full refund is requested.']
  ];
  var ROLES = [['owner', 'Neil D. · Owner'], ['finance', 'Hannah L. · Finance'], ['fulfil', 'Callum D. · Fulfilment'], ['desk', 'Jess · Front desk']];
  var MONEY = ['sales-performance', 'sales-statements', 'sales-commissions', 'sales-exports', 'sales-order', 'sales-payment-setup'];
  function canMoney() { var role = ST.role || 'owner'; return role !== 'desk' && role !== 'fulfil'; }
  function blocked(key) {
    if (ROLE !== 'brand') return null;
    var role = ST.role || 'owner';
    if (MONEY.indexOf(key) > -1 && (role === 'desk' || role === 'fulfil')) return ['Money & reports', 'Only the owner and finance can see sales totals, payouts and exports.'];
    if ((key === 'sales-customers' || key === 'sales-customer') && role === 'desk') return ['Customers', 'Front desk can see today\'s bookings but not customer histories or contact details.'];
    return null;
  }
  // tracking links opened in this browser count as visits too, so clicks and visits always match (QA B-170)
  (function () {
    var k = []; try { k = (JSON.parse(localStorage.getItem('st-link')) || {}).clicks || []; } catch (e) { /* private mode */ }
    [['maya-spring', 'spring-edit'], ['ben-picks', 'spring-edit'], ['sarah-halo', 'halo-spring-slots']].forEach(function (x) {
      var p = D.PAGES[x[0]], n = k.filter(function (c) { return c.camp === x[1] && c.creator === p.creator; }).length;
      if (n) { p.visits += n; p.conv = (p.orders / p.visits * 100).toFixed(1) + '%'; }
    });
  })();
  function demoBar() {
    var b = document.createElement('div'); b.className = 'sx-demo';
    b.innerHTML = '<button type="button" class="sx-demo-btn" id="sx-demo-btn" aria-label="Demo controls" title="Demo controls" aria-expanded="false" aria-controls="sx-demo-panel"><i class="ph-bold ph-flask"></i><span>Demo controls</span></button>' +
      '<div class="sx-demo-panel" id="sx-demo-panel" hidden><div class="sx-demo-h"><b>Demo controls</b><button type="button" class="sx-demo-x" aria-label="Close demo controls"><i class="ph-bold ph-x"></i></button></div><p class="small muted">For the demo only. This panel is removed before launch. These switches show what happens when something goes wrong behind the scenes. Clock: ' + esc(D.NOW) + '.</p>' +
      DEMO.map(function (d) { return '<label class="sx-demo-row"><span><b>' + d[1] + '</b><small>' + d[2] + '</small></span><span class="toggle"><input type="checkbox" data-demo="' + d[0] + '"' + (ST.demo[d[0]] ? ' checked' : '') + ' aria-label="' + esc(d[1]) + '"><span></span></span></label>'; }).join('') +
      (ROLE === 'brand' ? '<label class="sx-demo-row"><span><b>Viewing as</b><small>See what each team role can open.</small></span><select class="select sx-sel-sm" id="sx-role" aria-label="Viewing as">' + ROLES.map(function (r) { return '<option value="' + r[0] + '"' + ((ST.role || 'owner') === r[0] ? ' selected' : '') + '>' + r[1] + '</option>'; }).join('') + '</select></label>' : '') +
      (ROLE === 'creator' ? '<label class="sx-demo-row"><span><b>Logged in as</b><small>Each creator sees only their own sales.</small></span><select class="select sx-sel-sm" id="sx-cras" aria-label="Logged in as">' + ['sarah', 'maya', 'ben', 'aisha'].map(function (k) { return '<option value="' + k + '"' + (me() === k ? ' selected' : '') + '>' + D.CREATORS[k].name + '</option>'; }).join('') + '</select></label>' : '') +
      '<button type="button" class="btn btn-sm btn-ghost btn-block" data-demo-reset><i class="ph-bold ph-arrow-counter-clockwise"></i>Reset demo data</button></div>';
    var tr = $('.top-right'), main = $('.content');
    if (ROLE === 'creator' && main && main.parentNode) {   // creator: a line of its own under the top bar, so the search box keeps its size (QA C-177, C-178)
      b.className = 'sx-demo sx-demo--strip'; b.insertAdjacentHTML('afterbegin', '<span class="sx-demo-t"><b>Demo</b>This example is set on Fri 20 Mar 2026.</span>');
      main.parentNode.insertBefore(b, main);
      var host = document.createElement('div'); host.className = 'sx-demo sx-demo--host'; host.appendChild($('.sx-demo-panel', b)); document.body.appendChild(host);
    } else if (tr) tr.insertBefore(b, tr.firstChild); else document.body.appendChild(b);
    var btn = $('#sx-demo-btn'), panel = $('#sx-demo-panel');
    // the panel hangs under its button and stays inside the screen (Creator's picks A-018)
    var place = function () {
      if (panel.hidden) return;
      var r = btn.getBoundingClientRect(), vw = document.documentElement.clientWidth, w = panel.offsetWidth, mid = r.left + r.width / 2, x = Math.max(12, Math.min(mid - w / 2, vw - w - 12));
      panel.style.setProperty('--dx', x + 'px'); panel.style.setProperty('--dy', r.bottom + 10 + 'px'); panel.style.setProperty('--ox', mid - x + 'px');
    };
    addEventListener('resize', place);
    var set_ = function (on) { if (on) closeAll(); panel.hidden = !on; place(); btn.setAttribute('aria-expanded', String(on)); if (!on && document.activeElement && panel.contains(document.activeElement)) btn.focus(); };
    btn.addEventListener('click', function (e) { e.stopPropagation(); set_(panel.hidden); });
    $('.sx-demo-x', panel).addEventListener('click', function () { set_(false); btn.focus(); });
    document.addEventListener('click', function (e) { if (!panel.hidden && !e.target.closest('.sx-demo')) set_(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { set_(false); btn.focus(); } });
    panel.addEventListener('change', function (e) {
      if (e.target.id === 'sx-cras') { ST.crAs = e.target.value; save(); toast('Logged in as ' + D.CREATORS[ST.crAs].name); setTimeout(function () { location.reload(); }, 600); return; }
      if (e.target.id === 'sx-role') { ST.role = e.target.value; save(); toast('Viewing as ' + ROLES.filter(function (r) { return r[0] === ST.role; })[0][1]); setTimeout(function () { location.reload(); }, 600); return; }
      var k = e.target.dataset.demo; if (!k) return; ST.demo[k] = e.target.checked; save();
      if (k === 'disc') { log('store', e.target.checked ? 'Spring Edit\'s Shopify disconnected. Last sync 20 Mar, 09:12.' : 'Spring Edit\'s Shopify reconnected. 2 missed orders and 1 refund matched, 0 duplicates.', ''); }
      if (k === 'replay' && e.target.checked) log('replay', 'Duplicate "paid" event for ST-101 received and ignored. Orders, commission and emails unchanged.', 'ST-101');
      if (k === 'payfail' && e.target.checked) log('payfail', 'Payment failed at checkout (card declined) for Spring Edit · Handbag. No order created; nothing to accept.', '');
      if (k === 'timeout' && e.target.checked) { var r = rec('ST-104'); if (r && r.st === 'awaiting') { set('ST-104', { st: 'timed-out', pay: 'refund-requested', out: 'reversed' }); log('timeout', 'ST-104 not accepted within 24 hours. Full refund of £54.00 requested; Ben\'s commission reversed.', 'ST-104'); } }
      toast(DEMO.filter(function (d) { return d[0] === k; })[0][1] + (e.target.checked ? ': on' : ': off'));
      setTimeout(function () { location.reload(); }, 700);
    });
    $('[data-demo-reset]', panel).addEventListener('click', function () { try { if (window.stLink) window.stLink.reset(); else { localStorage.removeItem(KEY); localStorage.removeItem('st-link'); localStorage.removeItem('st-cat'); } } catch (er) { /* */ } toast('Demo data reset'); setTimeout(function () { location.reload(); }, 600); });
  }

  // ------------------------------------------------------------------ export (§18: every report, row count + filters before download, logged)
  function cell(v) { v = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return v; }
  function csv(rows) { return rows.map(function (r) { return r.map(function (v) { v = cell(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\r\n'); }
  function xls(rows, name) { // SpreadsheetML: Excel opens it; codes and IDs stay text
    var x = function (v) { return String(v == null ? '' : v).replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }); };
    return '<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="' + x(name).slice(0, 30) + '"><Table>' +
      rows.map(function (r, i) { return '<Row>' + r.map(function (v) { var num = i > 0 && typeof v === 'number'; return '<Cell><Data ss:Type="' + (num ? 'Number' : 'String') + '">' + x(num ? v : cell(v)) + '</Data></Cell>'; }).join('') + '</Row>'; }).join('') + '</Table></Worksheet></Workbook>';
  }
  function download(name, text, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  // o: { name, report, rows(scope) -> [[header...], ...rows], filters: 'text' }
  function exportDialog(o) {
    var b = open({ tag: 'Export', title: 'Export ' + esc(o.report), body:
      '<div class="sx-form"><div class="field"><label>What to include</label><div class="chips" data-single id="sx-ex-scope"><button type="button" class="chip is-on" data-toggle data-v="view">Current filtered view</button><button type="button" class="chip" data-toggle data-v="all">All records you can see</button></div></div>' +
      '<div class="g-2 grid"><div class="field"><label for="sx-ex-type">File type</label><select class="select" id="sx-ex-type"><option value="csv">CSV (.csv)</option><option value="xls">Excel (.xls)</option></select></div>' +
      '<div class="field"><label for="sx-ex-basis">Date basis</label><select class="select" id="sx-ex-basis"><option>Order date</option><option>Payment date</option><option>Refund date (financial ledger)</option></select></div></div>' +
      '<div class="field"><label for="sx-ex-cur">Currency</label><select class="select" id="sx-ex-cur"><option>GBP (£)</option></select></div>' +
      '<div class="sx-ex-sum" id="sx-ex-sum"></div><p class="note"><i class="ph-duotone ph-shield-check"></i>Same permissions as the screen: you only get records you can see. Codes stay as text, cells can\'t run formulas, and this export is logged.</p></div>',
      foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sx-ex-go"><i class="ph-bold ph-download-simple"></i>Download</button>' });
    var scope = function () { var c = $('#sx-ex-scope .chip.is-on', b); return c ? c.dataset.v : 'view'; };
    var paint = function () { var rows = o.rows(scope()); $('#sx-ex-sum', b).innerHTML = '<b>' + (rows.length - 1) + ' rows</b> · ' + esc(scope() === 'view' ? (o.filters || 'No filters') : 'All permitted records, no filters') + ' · one row per ' + esc(o.unit || 'order'); };
    b.addEventListener('click', function (e) { if (e.target.closest('#sx-ex-scope .chip')) setTimeout(paint, 0); });
    paint();
    $('#sx-ex-go', b).addEventListener('click', function () {
      var t = $('#sx-ex-type', b).value, rows = o.rows(scope()), fname = 'social-tap-' + o.name + '-20-mar-2026.' + t;
      if (t === 'csv') download(fname, '\ufeff' + csv(rows), 'text/csv;charset=utf-8'); else download(fname, xls(rows, o.report), 'application/vnd.ms-excel');
      ST.exports.unshift({ report: o.report, file: fname, rows: rows.length - 1, filters: scope() === 'view' ? (o.filters || 'No filters') : 'All permitted records', by: 'Neil D.', at: stamp() }); save();
      log('export', 'Exported ' + o.report + ' (' + (rows.length - 1) + ' rows, ' + t.toUpperCase() + ').', '');
      close(); toast('Downloaded ' + fname);
    });
  }

  // ------------------------------------------------------------------ shared delegated events
  document.addEventListener('change', function (e) {
    if (e.target.id === 'sx-biz') { ST.biz = e.target.value; save(); toast('Showing ' + (e.target.value === 'all' ? 'all 3 businesses' : D.BIZ[e.target.value].name)); setTimeout(function () { location.reload(); }, 450); }
  });
  document.addEventListener('click', function (e) {
    var m = e.target.closest('[data-mail]'); if (m) { e.preventDefault(); showMail(m.dataset.mail); return; }
    var q = e.target.closest('[data-qr]'); if (q) { e.preventDefault(); open({ tag: 'QR code', title: 'QR for ' + esc(q.dataset.qr), body: '<div class="sx-qr-big">' + qr(q.dataset.qr, 220) + '<p class="small muted">' + esc(q.dataset.qrUrl || '') + '</p></div><p class="note"><i class="ph-duotone ph-info"></i>Each QR has its own reference, so printed flyers are counted apart from social posts.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Close</button><button type="button" class="btn btn-primary" data-sx-dlqr="' + esc(q.dataset.qr) + '"><i class="ph-bold ph-download-simple"></i>Download QR (SVG)</button>' }); return; }
    var dq = e.target.closest('[data-sx-dlqr]'); if (dq) { download('qr-' + dq.dataset.sxDlqr.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.svg', qr(dq.dataset.sxDlqr, 600).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '), 'image/svg+xml'); toast('QR downloaded'); return; }
    var cp = e.target.closest('[data-copy]'); if (cp) { e.preventDefault(); try { navigator.clipboard.writeText(cp.dataset.copy).catch(function () { /* clipboard not allowed */ }); } catch (er) { /* */ } toast('Copied: ' + cp.dataset.copy); return; }
    var pop = e.target.closest('[data-sx-popbtn]');
    if (pop) { e.stopPropagation(); var p = document.getElementById(pop.dataset.sxPopbtn), was = p.hidden; closeAll(); p.hidden = !was; pop.setAttribute('aria-expanded', String(was)); return; }
    if (!e.target.closest('[data-sx-pop]')) $$('[data-sx-pop]').forEach(function (p) { if (!p.hidden) { p.hidden = true; var b = $('[data-sx-popbtn="' + p.id + '"]'); if (b) b.setAttribute('aria-expanded', 'false'); } });
  });
  addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    $$('[data-sx-pop]').forEach(function (p) { if (!p.hidden) { p.hidden = true; var b = $('[data-sx-popbtn="' + p.id + '"]'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); } } });
  });

  // ------------------------------------------------------------------ run
  var R = {}, AFTER = {};
  // Code totals are worked out from the same records the sales lists, earnings and commissions use (QA 3 round 1, M)
  function codeTotals() {
    var rs = all();
    D.CODES.forEach(function (c) {
      var mine = rs.filter(function (r) { return r.code === c.code; });
      if (!mine.length) return;
      var cust = {}, t = { uses: mine.length, buyers: 0, refunded: 0, disc: 0, net: 0, comm: 0, waiting: 0 };
      mine.forEach(function (r) {
        cust[r.cust] = 1;
        if (r.pay === 'refunded' || r.pay === 'part-refunded' || r.pay === 'refund-requested') t.refunded++;
        if (isSale(r) && !r.due) t.disc += Math.max(0, (r.list || 0) - r.paid); // deposits aren't discounts
        if (isSale(r)) t.net += r.paid - (r.refund || 0);
        if (r.out !== 'reversed') { t.comm += r.comm || 0; if (r.out === 'n/a' && r.comm) t.waiting += r.comm; }
      });
      t.buyers = Object.keys(cust).length;
      ['disc', 'net', 'comm', 'waiting'].forEach(function (k) { t[k] = Math.round(t[k] * 100) / 100; });
      c.first = Math.min(c.first, t.buyers);
      Object.assign(c, t);
    });
  }
  function missing(key) {
    var code = function (v) { return D.CODES.some(function (c) { return c.code === v; }); };
    var page = function (v) { return Object.prototype.hasOwnProperty.call(D.PAGES, v); };
    var own = function (v) { return page(v) && D.PAGES[v].creator === me(); };
    var item = function (v) { return Q.get('new') === '1' || D.CATALOGUE.some(function (c) { return c.id === v; }); };
    var T = {
      'sales-order': ['id', rec, 'Order', 'sales-performance', 'Transactions', '#transactions'], 'sales-booking': ['id', rec, 'Booking', 'sales-calendar', 'Calendar'], 'sales-inbox': ['id', rec, 'Order', 'sales-inbox', 'Order inbox'],
      'sales-code': ['c', code, 'Code', 'sales-performance', 'Codes', '#codes'], 'sales-landing': ['p', page, 'Page', 'sales-landing', 'Landing pages'], 'sales-page-report': ['p', page, 'Page', 'sales-performance', 'Codes and pages', '#codes'], 'sales-sharing': ['p', page, 'Page', 'sales-sharing', 'Sharing pack'],
      'creator:sales-pages': ['p', own, 'Page', 'sales-pages', 'My pages'], 'creator:sales-sharing': ['p', own, 'Page', 'sales-sharing', 'Sharing pack']
    };
    ['product', 'service', 'event', 'voucher', 'bundle'].forEach(function (k) { T['sales-' + k] = ['id', item, 'Item', 'sales-catalogue', 'Catalogue']; });
    var t = T[key], v = t && Q.get(t[0]); if (!v || t[1](v)) return '';
    var to = L(t[3]) + (t[5] || '');
    return head({ crumbs: '<a href="' + to + '"><i class="ph-bold ph-arrow-left"></i>' + t[4] + '</a><span>/</span><span>Not found</span>', title: t[2] + ' <span class="pk">not found</span>', noBiz: true }) +
      '<section class="card mt-16 st-nf"><i class="ph-duotone ph-magnifying-glass"></i><h2>We can\'t find “' + esc(v.slice(0, 40)) + '”</h2><p>The link may be old or mistyped. Check the ID, or pick one from the list.</p><a class="btn btn-primary" href="' + to + '">Back to ' + t[4] + '</a></section>';
  }
  function run() {
    codeTotals();
    var key = (ROLE === 'brand' ? '' : ROLE + ':') + document.body.dataset.page, main = $('.content');
    if (!main || !R[key]) return;
    var bl = blocked(document.body.dataset.page), who = ROLES.filter(function (r) { return r[0] === (ST.role || 'owner'); })[0][1];
    var gone = bl ? '' : missing(key); // a wrong ID in the address never shows someone else's record (QA W-093)
    main.innerHTML = gone ? gone : bl ? head({ title: esc(bl[0]), noBiz: true }) + '<section class="card mt-16 sx-blocked"><i class="ph-duotone ph-lock-key"></i><h2>You don\'t have access to this</h2><p>' + esc(bl[1]) + ' You\'re viewing as <b>' + esc(who) + '</b>.</p><p class="small muted">Ask the owner, Neil D., to change your permissions in Sales settings → Team permissions.</p><div class="row mt-12"><a class="btn btn-primary" href="' + L('sales') + '">Back to Sales overview</a></div></section>' : R[key]();
    if (bl || gone) { document.addEventListener('DOMContentLoaded', demoBar); return; }
    document.addEventListener('DOMContentLoaded', demoBar);
    var pg = document.body.dataset.page; if (AFTER[pg]) document.addEventListener('DOMContentLoaded', function () { AFTER[pg](); });
  }
  return { D: D, $: $, $$: $$, esc: esc, money: money, toast: toast, Q: Q, IMG: IMG, ST: ST, save: save, rec: rec, all: all, set: set, log: log, stamp: stamp, biz: biz, inBiz: inBiz,
    KIND: KIND, STL: STL, PAYL: PAYL, OUTL: OUTL, badge: badge, stB: stB, payB: payB, outB: outB, who: who, bizMark: bizMark, isSale: isSale, fee: fee, paidOn: paidOn, last30: last30, bought: bought, given: given, custTotals: custTotals, canMoney: canMoney, ROLE: ROLE, me: me, mine: mine, mask: mask, MAILS: MAILS, showMail: showMail, SECTIONS: SECTIONS,
    open: open, close: close, closeAll: closeAll, mailLink: mailLink, mail: mail, mailText: toText, mailFields: fields, mailBox: mailBox, mailTry: function (o, r) { return ['', fill(o.subj, r), toHtml(o.body, r)]; }, mailDefault: function (k, r) { var m = MAILS[k](r); return { subj: toText(esc(m[1]), r), body: toText(m[2], r) }; }, TPL: TPL, qr: qr, L: L, kf: kf, kfBar: kfBar, head: head, subnav: subnav, empty: empty, kv: kv, exportDialog: exportDialog, csv: csv, R: R, AFTER: AFTER, run: run };
})();
