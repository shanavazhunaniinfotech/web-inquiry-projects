/* VTH LMS reskin prototype · shared UI helpers for page files (both builders use these; shell owner: VTH Website builder).
   Every helper returns an HTML string. Tables and card grids paginate on the client (UI.mount runs after the page renders).
   Sample people, companies and numbers are made up for the prototype. */
window.PAGE = function (def) { window.__PAGE = def; };
window.UI = (function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ic = function (n, c) { return window.LMS_IC ? window.LMS_IC(n, c) : ''; };
  var uid = 0, T = {};
  var attrs = function (a) { return (a.pop ? ' data-pop="' + a.pop + '"' : '') + (a.toast ? ' data-toast="' + esc(a.toast) + '"' : '') + (a.what ? ' data-what="' + esc(a.what) + '"' : '') + (a.name ? ' data-name="' + esc(a.name) + '"' : '') + (a.attr || ''); };

  /* ---------- seeded sample data ---------- */
  var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  var FIRST = ['Amira', 'Tom', 'Grace', 'Liam', 'Priya', 'Owen', 'Chloe', 'Daniel', 'Hannah', 'Kwame', 'Sofia', 'Ethan', 'Leah', 'Mohammed', 'Ruby', 'Jacob', 'Zara', 'Callum', 'Ellie', 'Rhys', 'Aisha', 'Ben', 'Megan', 'Joseph', 'Niamh', 'Samuel', 'Holly', 'Adam', 'Isla', 'Lewis'];
  var LAST = ['Khan', 'Reid', 'Thompson', 'Evans', 'Patel', 'Hughes', 'Wilson', 'Okafor', 'Davies', 'Mensah', 'Roberts', 'Walker', 'Clarke', 'Ali', 'Wright', 'Green', 'Hussain', 'Murray', 'Hall', 'Jones', 'Begum', 'Taylor', 'Morgan', 'Shaw', 'Byrne', 'Lewis', 'Price', 'Ward', 'Campbell', 'Kelly'];
  var COURSES = ['Safeguarding Adults Level 2', 'Infection Prevention and Control', 'Moving and Handling', 'Fire Safety Awareness', 'Basic Life Support', 'Medication Awareness', 'Food Hygiene Level 2', 'Mental Capacity Act and DoLS', 'Equality, Diversity and Inclusion', 'Health and Safety at Work', 'Information Governance and GDPR', 'Dementia Awareness', 'Safeguarding Children Level 2', 'Paediatric First Aid', 'Prevent Duty', 'Positive Behaviour Support', 'End of Life Care', 'Oral Health in Care', 'Lone Working', 'Conflict Resolution', 'Autism Awareness', 'Diabetes Awareness', 'Epilepsy Awareness', 'Record Keeping', 'Person-Centred Care', 'Duty of Care', 'Nutrition and Hydration', 'Falls Prevention', 'Pressure Area Care', 'Communication Skills'];
  var SUBS = ['Brightwood North', 'Brightwood South', 'Brightwood Homecare', 'Brightwood Lodge', 'Brightwood Children’s Services'];
  var people = [];
  for (var i = 0; i < 120; i++) { var f = FIRST[i % 30], l = LAST[(i * 7 + 3) % 30]; people.push({ id: 1000 + i, name: f + ' ' + l, first: f, user: (f + l).toLowerCase().replace(/[^a-z]/g, '') + (i >= 30 ? i : ''), email: (f + '.' + l).toLowerCase().replace(/[^a-z.]/g, '') + '@brightwood.co.uk', code: ['bwn', 'bws', 'bwh', 'bwl', 'bwc'][i % 5] + '-' + (i % 4 === 3 ? 'young' : 'adult') + '-learner-' + (348210 + i * 37) /* J33 VTH-016/019: live's long hyphenated codes */, sub: SUBS[i % 5], role: pick(['Care Assistant', 'Senior Carer', 'Team Leader', 'Nurse', 'Support Worker', 'Deputy Manager', 'Activities Coordinator']), status: pick(['Active', 'Active', 'Active', 'Active', 'Registered', 'Archived']) }); }
  function date(i, base) { var d = new Date(2026, 11, 18 - (i * (base || 3)) % 300); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function money(n) { n = Math.round(Number(n) * 100) / 100; return '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function img(i, sector) { var S = ['adult-care', 'early-years', 'foster-care', 'education', 'childrens-home', 'social-work', 'leaving-care', 'childminders', 'children-services']; var s = sector || S[i % S.length]; var P = ['mission1', 'mission2', 'mission3', 'mission4', 'mission5', 'slide1', 'slide2', 'slide3', 'experts', 'interactive', 'accessibility']; return '../img/hub/' + s + '/' + P[i % P.length] + '.jpg'; }

  /* ---------- building blocks ---------- */
  function btn(a) {
    var cls = 'btn btn--sm btn--' + (a.kind || 'white'), inner = (a.ic ? ic(a.ic) : '') + esc(a.t);
    return a.href ? '<a class="' + cls + '" href="' + a.href + '"' + attrs(a) + '>' + inner + '</a>' : '<button type="button" class="' + cls + '"' + attrs(a) + '>' + inner + '</button>';
  }
  function head(o) {
    return '<div class="ph"><div><p class="eyebrow">' + esc(o.eyebrow || '') + '</p><h1>' + esc(o.title) + '</h1>' + (o.intro ? '<p class="ph__intro">' + o.intro + '</p>' : '') + '</div>' +
      (o.acts && o.acts.length ? '<div class="ph__acts">' + o.acts.map(btn).join('') + '</div>' : '') + '</div>';
  }
  var TONE = { active: 'mint', completed: 'mint', paid: 'mint', approved: 'mint', live: 'mint', verified: 'mint', valid: 'mint', on: 'mint', success: 'mint', done: 'mint', sent: 'mint', accepted: 'mint', connected: 'mint', compliant: 'mint',
    pending: 'yellow', 'in progress': 'yellow', registered: 'yellow', draft: 'yellow', 'not started': 'yellow', requested: 'yellow', 'coming soon': 'yellow', queued: 'yellow', due: 'yellow', 'due soon': 'yellow', running: 'yellow', processing: 'yellow', new: 'violet', planned: 'violet',
    expired: 'coral', overdue: 'coral', failed: 'coral', archived: 'grey', off: 'grey', paused: 'grey', rejected: 'coral', cancelled: 'grey', frozen: 'coral', unpaid: 'coral', suspended: 'coral', declined: 'coral', 'not compliant': 'coral' };
  function badge(t, tone) { return '<span class="bdge bdge--' + (tone || TONE[String(t).toLowerCase()] || 'violet') + '">' + esc(t) + '</span>'; }
  function stats(list, cls) {
    return '<div class="stats' + (cls ? ' ' + cls : '') + '">' + list.map(function (s) {
      return '<div class="stat stat--' + (s.tone || 'white') + '">' + (s.ic ? '<span class="stat__ic">' + ic(s.ic) + '</span>' : '') + '<span class="stat__t">' + esc(s.t) + '</span><b class="stat__v"' + (s.bal ? ' data-bal="' + esc(s.bal) + '"' + (s.balBase != null ? ' data-bal-base="' + s.balBase + '"' : '') : '') + '>' + esc(s.v) + '</b>' + (s.sub ? '<span class="stat__s">' + s.sub + '</span>' : '') + (s.act || s.act2 ? '<span class="stat__as">' + (s.act ? '<span class="stat__a">' + btn(s.act) + '</span>' : '') + (s.act2 ? '<span class="stat__a">' + btn(s.act2) + '</span>' : '') + '</span>' : '') /* J20: a second button, e.g. our extra beside the live one */ + '</div>';
    }).join('') + '</div>';
  }
  function card(o) {
    return '<section class="card blk' + (o.tone ? ' blk--' + o.tone : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + '>' + (o.t ? '<div class="blk__h"><div><h2>' + esc(o.t) + '</h2>' + (o.sub ? '<p>' + o.sub + '</p>' : '') + '</div>' + (o.cnt ? '<span class="bdge bdge--grey blk__n">' + o.cnt + '</span>' : '') + (o.acts ? '<div class="blk__a">' + o.acts.map(btn).join('') + '</div>' : '') + '</div>' : '') + '<div class="blk__b">' + o.body + '</div></section>';
  }
  function note(t, tone, ico) { return '<div class="note note--' + (tone || 'violet') + '">' + ic(ico || 'help') + '<div>' + t + '</div></div>'; }
  function kv(rows) { /* J38 S-184: on phones short facts sit 2 or 3 in a row; a long value keeps the full width */ var len = function (r) { return String(r[1]).replace(/<[^>]*>/g, '').length; }; return '<dl class="kv' + (rows.length === 3 && rows.every(function (r) { return len(r) <= 10 && String(r[0]).length <= 10; }) ? ' kv--3' : '') + '">' + rows.map(function (r) { return '<div' + (len(r) > 22 ? ' class="kv__w"' : '') + '><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; }
  function grid(cls, items) { return '<div class="g ' + (cls || 'g--3') + '">' + items.join('') + '</div>'; }

  /* tabs: [{t, n, body}] · switching is handled by UI.mount */
  function tabs(o) {
    var id = o.id || ('tb' + (++uid)), act = o.active || 0;
    return '<div class="tabs' + (o.pills ? ' tabs--pills' : '') + '" data-tabs="' + id + '"><div class="tabs__l" role="tablist" aria-label="' + esc(o.label || 'Sections') + '">' +
      o.items.map(function (x, i) { return '<button type="button" role="tab" id="' + id + '-t' + i + '" aria-controls="' + id + '-p' + i + '" aria-selected="' + (i === act) + '" tabindex="' + (i === act ? 0 : -1) + '"' + (x.href ? ' data-href="' + x.href + '"' : '') + '>' + esc(x.t) + (x.n != null ? '<em>' + x.n + '</em>' : '') + '</button>'; }).join('') + '</div>' +
      o.items.map(function (x, i) { return x.body == null ? '' : '<div class="tabs__p" role="tabpanel" id="' + id + '-p' + i + '" aria-labelledby="' + id + '-t' + i + '"' + (i === act ? '' : ' hidden') + '>' + x.body + '</div>'; }).join('') + '</div>';
  }

  /* fields: {t, k, type:text|email|select|textarea|date|number|file|check|radio|switch|tel|search|password, opts, ph, req, full, help, val} */
  function info(t, what) { return '<button type="button" class="infob" data-tip="' + esc(t) + '" aria-label="' + esc('Information: ' + what) + '">' + ic('info') + '</button>'; } /* J33: small i with its own help text (VTH-023, VTH-041) */
  function field(f) {
    var id = f.id || ('f' + (++uid)), req = f.req ? '&nbsp;<span class="req" aria-hidden="true">*</span>' : '', r = f.req ? ' required' : '', w = f.full ? ' fld--full' : '';
    if (f.type === 'check') return '<label class="chk chk--box' + w + '"><input type="checkbox" id="' + id + '"' + (f.val ? ' checked' : '') + (f.req ? ' required' : '') + (f.data || '') + '> ' + f.t + '</label>' + (f.help ? '<small class="fld__h' + w + '">' + f.help + '</small>' : '');
    if (f.type === 'switch') return '<label class="swt' + w + '"><span>' + esc(f.t) + (f.help ? '<small>' + f.help + '</small>' : '') + '</span><input type="checkbox" role="switch" id="' + id + '"' + (f.val ? ' checked' : '') + '><i aria-hidden="true"></i></label>';
    if (f.type === 'radio') return '<fieldset class="fld' + w + '"><legend>' + esc(f.t) + req + '</legend><div class="rads">' + f.opts.map(function (o, i) { return '<label class="opt opt--sm"><input type="radio" name="' + id + '" value="' + esc(o) + '"' + ((typeof f.val === 'string' ? o === f.val : i === (f.val || 0)) ? ' checked' : '') + '><span>' + esc(o) + '</span></label>'; }).join('') + '</div></fieldset>';
    if (f.type === 'file') return '<div class="fld' + w + '"><span class="fld__lw"><span class="fld__l">' + esc(f.t) + req + '</span>' + (f.info ? info(f.info, f.t) : '') + '</span><label class="drop" for="' + id + '">' + ic('file') + '<span><b>Choose a file</b> or drag it here' + (f.help ? '<small>' + f.help + '</small>' : '') + '</span><input type="file" id="' + id + '" class="sr-only"' + (f.accept ? ' accept="' + f.accept + '"' : '') + (f.must ? ' required' : '') + ' data-upf></label><div class="upf" aria-live="polite" hidden></div></div>'; /* J81 VTH-026: the chosen file is shown, with Remove */
    var inner = f.type === 'dial' ? LMS_DIAL.html(f, id) : f.type === 'select' ? '<select id="' + id + '"' + r + (f.data || '') + '>' + (f.opts || []).map(function (o) { return o === '' ? '<option value="">Please select</option>' : '<option' + (o === f.val ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>'
      : f.type === 'textarea' ? '<textarea id="' + id + '" rows="' + (f.rows || 3) + '" placeholder="' + esc(f.ph || '') + '"' + r + '>' + esc(f.val || '') + '</textarea>'
      : (f.type === 'password' ? '<span class="pwf">' : '') + '<input id="' + id + '"' + (f.phone ? ' data-phone' : '') + ' type="' + (f.type || 'text') + '" placeholder="' + esc(f.ph || '') + '" value="' + esc(f.val || '') + '"' + r + (f.dis ? ' disabled' : '') + (f.type === 'number' ? ' min="0"' : '') + '>' + (f.type === 'password' ? '<button type="button" class="iconb iconb--sm" data-pwshow aria-pressed="false" aria-label="Show password: ' + esc(f.t) + '">' + ic('eye') + '</button></span>' : '') /* J69 */;
    if (f.type === 'combo') return '<label class="fld' + w + '" for="' + id + '"><span class="fld__l">' + esc(f.t) + req + '</span><input id="' + id + '" list="' + id + 'l" autocomplete="off" placeholder="' + esc(f.ph || '') + '" value="' + esc(f.val || '') + '"' + r + (f.data || '') + '><datalist id="' + id + 'l">' + (f.opts || []).map(function (o) { return '<option value="' + esc(o) + '">'; }).join('') + '</datalist>' + (f.help ? '<small class="fld__h">' + f.help + '</small>' : '') + '</label>';
    if (f.type === 'addsel') return '<div class="fld' + w + '"><label class="fld__l" for="' + id + '">' + esc(f.t) + req + '</label><div class="addsel"><select id="' + id + '"' + r + '><option value="">Please select</option>' + (f.opts || []).map(function (o) { return '<option' + (o === f.val ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select><button type="button" class="btn btn--sm btn--white" data-addopt="' + id + '" aria-label="Add a ' + esc(f.t.toLowerCase()) + '">' + ic('plus') + 'Add</button></div><div class="addsel__new" hidden><input type="text" placeholder="' + esc(f.addph || (f.t + ' name')) + '" aria-label="' + esc(f.addph || (f.t + ' name')) + '"><button type="button" class="btn btn--sm btn--primary" data-addsave="' + id + '">Save</button></div></div>';
    if (f.info && !f.na) return '<div class="fld' + w + '"><span class="fld__lw"><label class="fld__l" for="' + id + '">' + esc(f.t) + req + '</label>' + info(f.info, f.t) + '</span>' + inner + (f.help ? '<small class="fld__h">' + f.help + '</small>' : '') + '</div>'; /* J33 VTH-023 */
    if (f.na) return '<div class="fld' + w + '"><label class="fld__l" for="' + id + '">' + esc(f.t) + req + '</label>' + inner + '<label class="chk chk--box chk--na"><input type="checkbox" data-na="' + id + '"' + (f.naOn ? ' checked' : '') + '> ' + esc(f.na === 1 ? 'Not available' : f.na) + '</label>' + (f.help ? '<small class="fld__h">' + f.help + '</small>' : '') + '</div>';
    return '<label class="fld' + w + '" for="' + id + '"><span class="fld__l">' + esc(f.t) + req + '</span>' + inner + (f.help ? '<small class="fld__h">' + f.help + '</small>' : '') + '</label>';
  }
  var LOC = { countries: ['England', 'Northern Ireland', 'Scotland', 'Wales', 'Ireland'],
    regions: { England: ['South West', 'South East', 'London', 'Yorkshire and the Humber', 'West Midlands', 'North West', 'North East', 'East of England', 'East Midlands'] },
    /* every English region has a town list (PM ruling 22 Dec); Scotland, Wales, NI, Ireland, UK: type-in */
    towns: { 'South West': ['Barnstaple', 'Bath', 'Bournemouth', 'Bristol', 'Cheltenham', 'Exeter', 'Gloucester', 'Plymouth', 'Poole', 'Salisbury', 'Swindon', 'Taunton', 'Torquay', 'Truro', 'Weston-super-Mare', 'Yeovil'], 'South East': ['Ashford', 'Basingstoke', 'Brighton', 'Canterbury', 'Chichester', 'Crawley', 'Guildford', 'Maidstone', 'Milton Keynes', 'Oxford', 'Portsmouth', 'Reading', 'Slough', 'Southampton', 'Tunbridge Wells', 'Winchester'], London: ['Barnet', 'Bromley', 'Camden', 'Croydon', 'Ealing', 'Enfield', 'Greenwich', 'Hackney', 'Harrow', 'Hounslow', 'Islington', 'Lambeth', 'Lewisham', 'Southwark', 'Wandsworth', 'Westminster'], 'West Midlands': ['Birmingham', 'Coventry', 'Dudley', 'Hereford', 'Kidderminster', 'Lichfield', 'Nuneaton', 'Redditch', 'Shrewsbury', 'Solihull', 'Stafford', 'Stoke-on-Trent', 'Telford', 'Walsall', 'Wolverhampton', 'Worcester'], 'North West': ['Blackburn', 'Blackpool', 'Bolton', 'Burnley', 'Carlisle', 'Chester', 'Crewe', 'Kendal', 'Lancaster', 'Liverpool', 'Manchester', 'Oldham', 'Preston', 'Stockport', 'Warrington', 'Wigan'], 'North East': ['Darlington', 'Durham', 'Gateshead', 'Hartlepool', 'Hexham', 'Middlesbrough', 'Morpeth', 'Newcastle upon Tyne', 'Redcar', 'South Shields', 'Stockton-on-Tees', 'Sunderland', 'Washington', 'Whitley Bay'], 'East of England': ['Basildon', 'Bedford', 'Cambridge', 'Chelmsford', 'Colchester', 'Great Yarmouth', 'Harlow', 'Hemel Hempstead', 'Ipswich', 'King’s Lynn', 'Luton', 'Norwich', 'Peterborough', 'Southend-on-Sea', 'St Albans', 'Watford'], 'East Midlands': ['Boston', 'Chesterfield', 'Corby', 'Derby', 'Grantham', 'Kettering', 'Leicester', 'Lincoln', 'Loughborough', 'Mansfield', 'Newark-on-Trent', 'Northampton', 'Nottingham', 'Skegness', 'Wellingborough', 'Worksop'], 'Yorkshire and the Humber': ['Barnsley', 'Beverley', 'Bradford', 'Bridlington', 'Brighouse', 'Castleford', 'Dewsbury', 'Doncaster', 'Halifax', 'Harrogate', 'Huddersfield', 'Hull', 'Keighley', 'Leeds', 'Northallerton', 'Pontefract', 'Rotherham', 'Scarborough', 'Sheffield', 'Shipley', 'Wakefield', 'York'] } };
  /* loc({ g: 'id prefix', uk: 1 adds "UK" to countries, val: {c, r, t}, req: 1 }) → Country / Region / Town fields */
  /* QA R2 Part B FIX 8 (PM ruling 22 Dec): Region + Town lists for every country. Assumed: lists for non-English countries are a curated sample; live lists not captured. Fields stay combos, so any other town can still be typed in. */
  Object.assign(LOC.regions, {
    Scotland: ['Highlands and Islands', 'North East Scotland', 'Tayside', 'Central Scotland', 'Glasgow and Strathclyde', 'Lothian and Edinburgh', 'South of Scotland'],
    Wales: ['North Wales', 'Mid Wales', 'South West Wales', 'South East Wales'],
    'Northern Ireland': ['County Antrim', 'County Armagh', 'County Down', 'County Fermanagh', 'County Londonderry', 'County Tyrone'],
    Ireland: ['Leinster', 'Munster', 'Connacht', 'Ulster (Republic of Ireland)'],
    UK: LOC.regions.England.concat(['Scotland', 'Wales', 'Northern Ireland'])
  });
  Object.assign(LOC.towns, {
    'Highlands and Islands': ['Inverness', 'Fort William', 'Oban', 'Portree', 'Stornoway', 'Kirkwall', 'Lerwick', 'Thurso', 'Wick', 'Nairn', 'Dingwall', 'Aviemore'],
    'North East Scotland': ['Aberdeen', 'Peterhead', 'Fraserburgh', 'Elgin', 'Inverurie', 'Stonehaven', 'Banff', 'Huntly', 'Ellon', 'Westhill'],
    'Tayside': ['Dundee', 'Perth', 'Arbroath', 'Forfar', 'Montrose', 'Brechin', 'Blairgowrie', 'Pitlochry', 'Crieff', 'Carnoustie'],
    'Central Scotland': ['Stirling', 'Falkirk', 'Grangemouth', 'Alloa', 'Dunfermline', 'Kirkcaldy', 'Glenrothes', 'St Andrews', 'Bo\'ness', 'Callander'],
    'Glasgow and Strathclyde': ['Glasgow', 'Paisley', 'East Kilbride', 'Hamilton', 'Motherwell', 'Kilmarnock', 'Ayr', 'Greenock', 'Cumbernauld', 'Coatbridge', 'Irvine', 'Dumbarton'],
    'Lothian and Edinburgh': ['Edinburgh', 'Livingston', 'Musselburgh', 'Dalkeith', 'Bathgate', 'Penicuik', 'Haddington', 'North Berwick', 'Linlithgow', 'Bonnyrigg'],
    'South of Scotland': ['Dumfries', 'Galashiels', 'Hawick', 'Stranraer', 'Kelso', 'Peebles', 'Selkirk', 'Annan', 'Castle Douglas', 'Jedburgh'],
    'North Wales': ['Wrexham', 'Bangor', 'Llandudno', 'Rhyl', 'Colwyn Bay', 'Caernarfon', 'Mold', 'Holyhead', 'Flint', 'Prestatyn', 'Denbigh'],
    'Mid Wales': ['Aberystwyth', 'Newtown', 'Welshpool', 'Llandrindod Wells', 'Brecon', 'Machynlleth', 'Builth Wells', 'Lampeter', 'Rhayader', 'Llanidloes'],
    'South West Wales': ['Swansea', 'Llanelli', 'Carmarthen', 'Neath', 'Port Talbot', 'Haverfordwest', 'Pembroke', 'Milford Haven', 'Tenby', 'Ammanford'],
    'South East Wales': ['Cardiff', 'Newport', 'Barry', 'Bridgend', 'Merthyr Tydfil', 'Pontypridd', 'Caerphilly', 'Cwmbran', 'Abergavenny', 'Ebbw Vale', 'Penarth', 'Monmouth'],
    'County Antrim': ['Belfast', 'Lisburn', 'Ballymena', 'Antrim', 'Carrickfergus', 'Larne', 'Ballymoney', 'Newtownabbey', 'Ballycastle', 'Portrush'],
    'County Armagh': ['Armagh', 'Craigavon', 'Lurgan', 'Portadown', 'Keady', 'Tandragee', 'Markethill', 'Crossmaglen'],
    'County Down': ['Newry', 'Bangor', 'Newtownards', 'Downpatrick', 'Banbridge', 'Holywood', 'Newcastle', 'Comber', 'Dromore', 'Warrenpoint'],
    'County Fermanagh': ['Enniskillen', 'Lisnaskea', 'Irvinestown', 'Belleek', 'Kesh', 'Derrygonnelly', 'Roslea', 'Newtownbutler'],
    'County Londonderry': ['Derry', 'Coleraine', 'Limavady', 'Magherafelt', 'Portstewart', 'Maghera', 'Dungiven', 'Castledawson', 'Garvagh'],
    'County Tyrone': ['Omagh', 'Dungannon', 'Cookstown', 'Strabane', 'Coalisland', 'Fivemiletown', 'Castlederg', 'Aughnacloy', 'Clogher'],
    'Leinster': ['Dublin', 'Dún Laoghaire', 'Kilkenny', 'Wexford', 'Drogheda', 'Dundalk', 'Navan', 'Athlone', 'Naas', 'Bray', 'Carlow', 'Tullamore'],
    'Munster': ['Cork', 'Limerick', 'Waterford', 'Tralee', 'Ennis', 'Killarney', 'Clonmel', 'Mallow', 'Thurles', 'Youghal', 'Kinsale'],
    'Connacht': ['Galway', 'Sligo', 'Castlebar', 'Westport', 'Ballina', 'Roscommon', 'Carrick-on-Shannon', 'Tuam', 'Loughrea', 'Clifden'],
    'Ulster (Republic of Ireland)': ['Letterkenny', 'Monaghan', 'Cavan', 'Buncrana', 'Donegal', 'Bundoran', 'Carrickmacross', 'Ballyshannon', 'Castleblayney', 'Clones'],
    'Scotland': ['Glasgow', 'Edinburgh', 'Aberdeen', 'Dundee', 'Inverness', 'Perth', 'Stirling', 'Paisley', 'Kilmarnock', 'Ayr', 'Dumfries', 'Falkirk'],
    'Wales': ['Cardiff', 'Swansea', 'Newport', 'Wrexham', 'Bangor', 'Aberystwyth', 'Carmarthen', 'Bridgend', 'Llandudno', 'Merthyr Tydfil', 'Barry', 'Rhyl'],
    'Northern Ireland': ['Belfast', 'Derry', 'Lisburn', 'Newry', 'Armagh', 'Bangor', 'Craigavon', 'Ballymena', 'Omagh', 'Enniskillen', 'Coleraine', 'Dungannon']
  });
  function loc(o) { var g = o.g, v = o.val || {}, cs = LOC.countries.concat(o.uk ? ['UK'] : []), req = o.req === undefined ? 1 : o.req;
    return [{ t: 'Country', type: 'select', id: g + 'C', opts: [''].concat(cs), val: v.c || '', req: req, data: ' data-loc-c="' + g + '"' },
      { t: 'Region', type: 'combo', id: g + 'R', opts: LOC.regions[v.c] || [], val: v.r || '', req: req, ph: 'Search or pick a region', data: ' data-loc-r="' + g + '"' },
      { t: 'Town', type: 'combo', id: g + 'T', opts: LOC.towns[v.r] || [], val: v.t || '', req: req, ph: 'Search or type your town' }].map(function (f) { /* J19 I50: o.sel → Region and Town as plain dropdowns (live F2F form) */ if (o.sel && f.type === 'combo') { f.type = 'select'; f.opts = [''].concat(f.opts); delete f.ph; } return f; }); }
  /* J14 VTH-031: live verification code = 10 characters, mixed-case letters and numbers (e.g. 00lH8qySX3), printed at the foot of each certificate */
  function vcode(i) { var a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', x = ((i + 7) * 2654435761) >>> 0, out = ''; for (var k = 0; k < 10; k++) { out += a[x % a.length]; x = (Math.imul(x, 1103515245) + 12345) >>> 0; } return out; }
  function form(o) {
    return '<form class="frm frm--' + (o.cols || 2) + '" novalidate data-form' + (o.ok ? ' data-ok="' + esc(o.ok) + '"' : '') + (o.okPop ? ' data-okpop="' + o.okPop + '"' : '') + (o.msgs ? ' data-msgs' : '') + '>' + o.fields.map(function (f) { return f.html || field(f); }).join('') +
      (o.submit !== false ? '<div class="frm__f">' + (o.cancel ? '<button type="button" class="btn btn--sm btn--white"' + (o.cancelPop ? ' data-pop="' + o.cancelPop + '"' : ' data-pop="pageLeave"') + '>' + esc(o.cancel) + '</button>' : '') + (o.extra || []).map(btn).join('') + '<button type="submit" class="btn btn--sm btn--primary">' + esc(o.submit || 'Save') + '</button></div>' : '') + '</form>';
  }

  /* table: {id, cols:[{t,k,f(row)}], rows, size, search, filters:[{k,t,opts}], select, acts:[{t,ic,pop,toast}], bulk:[btn], tools:[btn], empty, caption} */
  function table(o) {
    var id = o.id || ('tbl' + (++uid)); o.size = o.size || 10; o.page = 1; o.q = ''; o.fv = {}; o.sel = {}; T[id] = o; autoSort(o);
    var bar = (o.search !== false || o.filters || o.tools || o.range || o.sorts) ? '<div class="tbar">' + (o.search !== false ? '<label class="tbar__s"><span class="sr-only">Search ' + esc(o.caption || 'this list') + '</span>' + ic('search') + '<input type="search" data-tq="' + id + '" placeholder="' + esc(o.ph || 'Search') + '"></label>' : '') +
      (o.filters || []).map(function (f, i) { return '<label class="tbar__f"><span class="sr-only">' + esc(f.t) + '</span><select data-tf="' + id + '" data-i="' + i + '"><option value="">' + esc(f.all || f.t + ': all') + '</option>' + f.opts.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</select></label>'; }).join('') +
      (o.sorts ? '<label class="tbar__f"><span class="sr-only">Sort by</span><select data-tsort="' + id + '"><option value="">Sort by</option>' + o.sorts.map(function (x, i) { return '<option value="' + i + '">' + esc(x.t) + '</option>'; }).join('') + '</select></label>' : '') +
      (o.reset ? '<button type="button" class="btn btn--sm btn--white tbar__reset" data-treset="' + id + '">' + esc(o.resetT || 'Reset') + '</button>' : '') +
      (o.range ? '<div class="tbar__r" role="group" aria-label="' + esc(o.range.t || 'Date range') + '"><label class="tbar__d"><span>' + esc(o.range.from || 'From') + '</span><input type="date" data-trf="' + id + '" aria-label="' + esc((o.range.t || 'Date') + ' from') + '"></label><label class="tbar__d"><span>' + esc(o.range.to || 'To') + '</span><input type="date" data-trt="' + id + '" aria-label="' + esc((o.range.t || 'Date') + ' to') + '"></label>' + (o.range.go ? '<button type="button" class="btn btn--sm btn--primary" data-trgo="' + id + '">Search</button>' : '') + '<button type="button" class="lnk" data-trclear="' + id + '">Clear</button></div>' : '') +
      (o.tools ? '<div class="tbar__t">' + o.tools.map(btn).join('') + '</div>' : '') + '</div>' : '';
    var bulk = o.bulk ? '<div class="bulk' + (o.bulkOn ? ' is-idle' : '') + '" data-bulk="' + id + '"' + (o.bulkOn ? '' : ' hidden') + '><b data-bn></b>' + o.bulk.map(function (b) { return b.html || btn(b); }).join('') + '</div>' : '';
    return '<div class="tblw" data-table="' + id + '">' + bar + bulk + '<div class="tscroll" tabindex="0" role="region" aria-label="' + esc(o.caption || 'Table') + '"><table class="tbl' + (o.dense ? ' tbl--dense' : '') + '"><caption class="sr-only">' + esc(o.caption || '') + '</caption><thead><tr>' + (o.select ? '<th class="tbl__c"><input type="checkbox" data-tall="' + id + '" aria-label="Select all on this page"></th>' : '') +
      o.cols.map(function (c, i) { return '<th scope="col"' + (c.num ? ' class="num"' : '') + (c.sort ? ' aria-sort="none"' : '') + '>' + (c.sort ? '<button type="button" class="ths" data-ths="' + id + '" data-ci="' + i + '">' + esc(c.t) + '<i aria-hidden="true"></i></button>' : esc(c.t)) + (c.help ? info(c.help, c.t) : '') + '</th>'; }).join('') + (o.acts ? '<th scope="col" class="tbl__acth">' + esc(o.actT || 'Action') + '</th>' : '') /* J20 VTH-071: live shows the Action heading */ + '</tr></thead><tbody></tbody></table></div><div class="tfoot"></div></div>';
  }
  /* J33 VTH-001/008/011: a column with sort:1 (or 'field' / function) gets a sort button in its heading. Dates sort by day, empty values stay last. */
  /* J46 M-061, M-062: every action icon shows a short name under it; the full name stays as the tooltip */
  var ACT = {'Add to Favorites': 'Add', 'Remove from Favorites': 'Remove', 'Make a new secret key': 'New key', 'Why it failed': 'Reason', 'What happened?': 'Reason', 'Open this learner’s certificates': 'Open', 'Allocate Credits to Sub Account': 'Allocate', 'Attached Documents': 'Documents', 'Refresh status': 'Refresh', 'Send to email': 'Email', 'Copy verify link': 'Copy link', 'Copy magic link': 'Copy link', 'Send magic link': 'Send link', 'View Activity': 'Activity', 'View details': 'Details', 'View course': 'Course', 'Ask to correct': 'Correct', 'Ask us to delete this data': 'Delete', 'Move to inbox': 'To inbox', 'Read and sign': 'Sign', 'Courses included': 'Courses', 'Learners included': 'Learners', 'Edit temporary course': 'Temporary', 'Resend Request': 'Resend', 'Adjust credits': 'Credits', 'Make Archive': 'Archive', 'Send again': 'Send again', 'Request again': 'Request again', 'Run again': 'Run again', 'No thanks': 'No thanks', 'Copy link': 'Copy link', 'Top up': 'Top up', 'Learning Outcome Report': 'Outcome Report', 'Quick buy': 'Quick buy', 'See learners': 'Learners', 'Send via email': 'Email', 'Course description': 'About', 'Quiz activity': 'Quiz', 'Add to cart': 'Add to cart', 'Remove this allocation': 'Remove', 'Send reminder': 'Remind'};
  function actName(a) { return a.s || ACT[a.t] || String(a.t).split(' ')[0]; }
  /* J47 M-066 to M-068: every date column and every amount column in every table sorts from its heading */
  function autoSort(o) { o.cols.forEach(function (c) { if (c.sort !== undefined) return;
    var txt = function (r) { try { return String((c.f ? c.f(r) : r[c.k]) || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim(); } catch (e) { return ''; } }, val = function (r) { var v = dateMoney(txt(r)); return v === null ? '' : v; };
    var s = o.rows.slice(0, 20).map(txt).filter(function (t) { return t && !/^(–|-|N\/A)$/i.test(t); }); if (s.length > 1 && s.filter(function (t) { return dateMoney(t) !== null; }).length >= s.length * .6) c.sort = val; }); }
  function dateMoney(t) { var m = /^([-−]?)£([\d,]+(?:\.\d+)?)/.exec(t); if (m) return (m[1] ? -1 : 1) * m[2].replace(/,/g, ''); m = /^(\d{2})\/(\d{2})\/(\d{4})(?:,? (\d{1,2}):(\d{2}))?/.exec(t); if (m) return +new Date(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)); var v = sortVal(t); return typeof v === 'number' ? v : null; }
  /* J49 M-071: icons a page draws itself inside a table get their short name too */
  document.addEventListener('lmsfit', function () { [].forEach.call(document.querySelectorAll('td .iconb[title]:not(.iconb--t):not([data-lpm])'), function (e) { var s = document.createElement('span'); s.textContent = e.title.length < 13 && !ACT[e.title] ? e.title : actName({ t: e.title }); s.setAttribute('aria-hidden', 'true'); e.appendChild(s); e.classList.add('iconb--t'); if (/^(Delete|Remove)/.test(e.title)) e.classList.add('iconb--del'); }); });
  function sortVal(v) { if (v == null || v === '' || v === '–') return ''; if (typeof v === 'number') return v; var m = /^(\d{1,2}) ([A-Z][a-z]{2})[a-z]* (\d{4})(?:, (\d{1,2}):(\d{2}))?/.exec(v); if (m) return +new Date(+m[3], 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m[2]) / 3, +m[1], +(m[4] || 0), +(m[5] || 0)); return String(v).toLowerCase(); }
  function markSort(id) { var o = T[id], el = document.querySelector('[data-table="' + id + '"]'); if (!el) return; [].forEach.call(el.querySelectorAll('[data-ths="' + id + '"]'), function (b) { b.closest('th').setAttribute('aria-sort', o.hs && o.hs.i === +b.dataset.ci ? (o.hs.d > 0 ? 'ascending' : 'descending') : 'none'); }); }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-ths]'); if (!b) return; var o = T[b.dataset.ths], i = +b.dataset.ci; o.hs = { i: i, d: o.hs && o.hs.i === i ? -o.hs.d : 1 }; o.page = 1; draw(b.dataset.ths); });
  function rowsOf(o) {
    var q = o.q.toLowerCase();
    var out = o.rows.filter(function (r) {
      if (q && (o.hay ? o.hay(r) : JSON.stringify(r)).toLowerCase().indexOf(q) < 0) return false;
      for (var i in o.fv) { if (o.fv[i] && String(r[o.filters[i].k]) !== o.fv[i]) return false; }
      if (o.range && o.rf && r[o.range.k] < o.rf) return false;
      if (o.range && o.rt && r[o.range.k] > o.rt) return false;
      return true;
    });
    if (o.hs) { var hc = o.cols[o.hs.i], hv = function (r) { return sortVal(typeof hc.sort === 'function' ? hc.sort(r) : r[typeof hc.sort === 'string' ? hc.sort : hc.k]); };
      return out.map(function (r, i) { return [hv(r), i, r]; }).sort(function (a, b) { if (a[0] === '' || b[0] === '') return a[0] === b[0] ? a[1] - b[1] : a[0] === '' ? 1 : -1; return (typeof a[0] === 'number' && typeof b[0] === 'number' ? a[0] - b[0] : String(a[0]).localeCompare(String(b[0]))) * o.hs.d || a[1] - b[1]; }).map(function (x) { return x[2]; }); }
    return o.sorts && o.so !== '' && o.so != null ? out.slice().sort(o.sorts[+o.so].f) : out;
  }
  function pager(id, page, pages, total, size) {
    if (!total) return '';
    var from = (page - 1) * size + 1, to = Math.min(total, page * size), nums = [];
    pages = Math.max(1, pages); for (var p = 1; p <= pages; p++) if (p === 1 || p === pages || Math.abs(p - page) <= 1) nums.push(p); else if (nums[nums.length - 1] !== '…') nums.push('…');
    return '<p class="pager__info">Showing ' + from + '–' + to + ' of ' + total + '</p>' + ('<nav class="pager" aria-label="Pagination"><button type="button" class="pager__end" data-pg="' + id + '" data-p="1"' + (page === 1 ? ' disabled' : '') + ' aria-label="First page">First</button><button type="button" data-pg="' + id + '" data-p="' + (page - 1) + '"' + (page === 1 ? ' disabled' : '') + ' aria-label="Previous page">' + ic('chev', 'pg-prev') + '</button>' +
      nums.map(function (n) { return n === '…' ? '<span class="pager__gap">…</span>' : '<button type="button"' + (page > 1 && page < pages && ((n === page - 1 && n > 2) || (n === page + 1 && n < pages - 1)) ? ' class="pager__n"' : '') + ' data-pg="' + id + '" data-p="' + n + '"' + (n === page ? ' aria-current="page"' : '') + ' aria-label="Page ' + n + '">' + n + '</button>'; }).join('') +
      '<button type="button" data-pg="' + id + '" data-p="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + ' aria-label="Next page">' + ic('chev', 'pg-next') + '</button><button type="button" class="pager__end" data-pg="' + id + '" data-p="' + pages + '"' + (page >= pages ? ' disabled' : '') + ' aria-label="Last page">Last</button>' +
      (pages > 1 ? '<label class="pager__go"><span>Go to page</span><input type="number" min="1" max="' + pages + '" inputmode="numeric" data-pgo="' + id + '" aria-label="Go to page, 1 to ' + pages + '" placeholder="' + page + '"></label><button type="button" class="pager__end" data-pgob="' + id + '">Go</button>' : '') + '</nav>');
  }
  /* J68 VTH-006: an empty list only talks about a search when there is one */
  function blank(o) { var f = Object.keys(o.fv || {}).some(function (k) { return o.fv[k]; }); return !o.q && !f && !o.rf && !o.rt ? o.none || o.empty || (o.rows.length ? 'Nothing matches your search.' : 'Nothing to show yet.') : o.empty || 'Nothing matches your search.'; }
  function drawTable(id) {
    var o = T[id], el = document.querySelector('[data-table="' + id + '"]'); if (!el) return;
    var all = rowsOf(o), pages = Math.max(1, Math.ceil(all.length / o.size)); o.page = Math.min(o.page, pages);
    var rows = all.slice((o.page - 1) * o.size, o.page * o.size), n = o.cols.length + (o.select ? 1 : 0) + (o.acts ? 1 : 0);
    el.querySelector('tbody').innerHTML = rows.length ? rows.map(function (r) {
      var rid = r.id != null ? r.id : o.rows.indexOf(r);
      return '<tr>' + (o.select ? '<td class="tbl__c"><input type="checkbox" data-trow="' + id + '" value="' + rid + '"' + (o.sel[rid] ? ' checked' : '') + ' aria-label="Select row"></td>' : '') +
        o.cols.map(function (c, ci) { var v = c.f ? c.f(r) : esc(r[c.k]); return '<td data-l="' + esc(c.t) + '"' + (c.num ? ' class="num"' : '') + (ci === 0 ? ' class="tbl__first"' : '') + '>' + (v == null || v === '' ? '<span class="muted">–</span>' : v) + '</td>'; }).join('') +
        (o.acts ? '<td class="tbl__acts">' + o.acts.filter(function (a) { return a.hold || !a.when || a.when(r); }).map(function (a) { var s = '<span>' + esc(actName(a)) + '</span>', cl = 'iconb' + (s ? ' iconb--t' : '') + (a.ic === 'trash' ? ' iconb--del' : ''); if (a.hold && !a.when(r)) return '<span class="' + cl + ' iconb--no" aria-hidden="true">' + ic(a.ic) + s + '</span>'; /* J33 VTH-029: the place stays free, so the other icons never move */
          if (a.dis && a.dis(r)) return '<button type="button" class="' + cl + ' iconb--dis" aria-disabled="true" aria-label="' + esc(a.t + '. ' + a.dis(r)) + '" title="' + esc(a.dis(r)) + '" data-toast="' + esc(a.dis(r)) + '">' + ic(a.ic) + s + '</button>'; /* J67 VTH-079: visibly off, says why */
          return a.href ? '<a class="' + cl + '" href="' + (typeof a.href === 'function' ? a.href(r) : a.href) + '" aria-label="' + esc(a.t) + '" title="' + esc(a.t) + '">' + ic(a.ic || 'chev') + s + '</a>' : '<button type="button" class="' + cl + '" aria-label="' + esc(a.t) + '" title="' + esc(a.t) + '"' + attrs(a) + ' data-rid="' + esc(String(rid)) + '">' + ic(a.ic || 'chev') + s + '</button>'; }).join('') + (o.actNote ? o.actNote(r) : '') + '</td>' : '') + '</tr>' + (o.sub && o.open && o.open[rid] ? '<tr class="tbl__subr"><td class="tbl__subc" colspan="' + n + '">' + o.sub(r) + '</td></tr>' : '');
    }).join('') : '<tr><td colspan="' + n + '" class="tbl__empty">' + blank(o) + '</td></tr>';
    el.querySelector(':scope > .tfoot:not(.tfoot--top)').innerHTML = pager(id, o.page, pages, all.length, o.size); topPager(el, id, o, pages, all.length); /* QA R2 FIX 7 */
    if (o.sub) [].forEach.call(el.querySelectorAll('.tbl__subc [data-table]'), function (x) { drawTable(x.dataset.table); }); /* J33 VTH-011: open rows hold their own table */
    markSort(id); syncBulk(id);
  }
  function syncBulk(id) {
    var o = T[id], el = document.querySelector('[data-bulk="' + id + '"]'), n = Object.keys(o.sel).filter(function (k) { return o.sel[k]; }).length;
    if (el && o.bulkOn) { el.classList.toggle('is-idle', !n); [].forEach.call(el.querySelectorAll('button'), function (b) { b.disabled = !n; }); } /* J33 VTH-002/007 */
    if (el) { el.hidden = !n && !o.bulkOn; el.querySelector('[data-bn]').textContent = n + ' ' + (o.bulkUnit ? o.bulkUnit + ' ' : '') + 'selected'; /* o.bulkUnit e.g. 'learner(s)' (QA R2 LATER 23) */ }
    var all = document.querySelector('[data-tall="' + id + '"]'), boxes = document.querySelectorAll('[data-trow="' + id + '"]');
    if (all) all.checked = boxes.length && [].every.call(boxes, function (b) { return b.checked; });
  }

  /* card grid with paging: {id, items, size, card(item,i)} */
  function cards(o) { var id = o.id || ('cg' + (++uid)); o.size = o.size || 6; o.page = 1; o.q = ''; o.fv = {}; o.rows = o.items; o.isGrid = 1; T[id] = o;
    return '<div class="tblw" data-table="' + id + '">' + (o.search ? '<div class="tbar"><label class="tbar__s"><span class="sr-only">Search</span>' + ic('search') + '<input type="search" data-tq="' + id + '" placeholder="' + esc(o.ph || 'Search') + '"></label>' + (o.filters || []).map(function (f, i) { return '<label class="tbar__f"><span class="sr-only">' + esc(f.t) + '</span><select data-tf="' + id + '" data-i="' + i + '"><option value="">' + esc(f.all || f.t + ': all') + '</option>' + f.opts.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div>' : '') + '<div class="g ' + (o.cls || 'g--3') + '" data-cards></div><div class="tfoot"></div></div>'; }
  function drawCards(id) {
    var o = T[id], el = document.querySelector('[data-table="' + id + '"]'); if (!el) return;
    var all = rowsOf(o), pages = Math.max(1, Math.ceil(all.length / o.size)); o.page = Math.min(o.page, pages);
    el.querySelector('[data-cards]').innerHTML = all.slice((o.page - 1) * o.size, o.page * o.size).map(o.card).join('') || '<p class="tbl__empty">' + blank(o) + '</p>';
    el.querySelector(':scope > .tfoot:not(.tfoot--top)').innerHTML = pager(id, o.page, pages, all.length, o.size); topPager(el, id, o, pages, all.length); /* QA R2 FIX 7 */
  }
  /* J46 M-243: the count and the page numbers show once, below every list (client VTH-026 and live) */
  function topPager(el) { var t = el.querySelector(':scope > .tfoot--top'); if (t) t.remove(); }
  function draw(id) { T[id].isGrid ? drawCards(id) : drawTable(id); }
  /* J16 row 53: rows-per-page. Any <select data-tsize="tableId"> sets that table's page size (page files build the select with UI.sizer). */
  document.addEventListener('change', function (e) { var t = e.target, k = t.dataset && t.dataset.tsize; if (k && T[k]) { T[k].size = +t.value || 10; T[k].page = 1; T[k].sel = {}; draw(k); } });
  window.UI_SIZER = function (id, sizes, cur) { return '<label class="tbar__f tbar__size"><span>Show</span><select data-tsize="' + id + '" aria-label="Rows per page">' + sizes.map(function (n) { return '<option' + (n === cur ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select><span>per page</span></label>'; };

  /* simple bar chart: [{l, v}] */
  function bars(list, unit) { var lk = list.some(function (x) { return x.a; }); /* J33 VTH-024: x.a = attributes that make the bar a button */ var m = Math.max.apply(null, list.map(function (x) { return x.v; })) || 1;
    var bl = Math.max.apply(null, list.map(function (x) { return String(x.l).length; })); /* J58 C-127: label size follows the room */
    return '<div class="bars" style="--n:' + list.length + ';--c:' + bl + '" role="' + (lk ? 'group' : 'img') + '" aria-label="' + esc(list.map(function (x) { return x.l + ' ' + x.v + (unit || ''); }).join(', ')) + '">' + list.map(function (x) { var tg = x.a ? 'button' : 'div'; return '<' + tg + ' class="bars__c' + (x.a ? ' bars__c--b" type="button"' + x.a : '"') + '><span class="bars__v">' + x.v + '</span><i style="flex:none;height:max(4px,calc((100% - 56px) * ' + (Math.round(x.v / m * 1000) / 1000) + '))"></i><span class="bars__l">' + esc(x.l) + '</span></' + tg + '>'; }).join('') + '</div>'; }
  function progress(p, label) { return '<div class="prog" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(label || 'Progress') + '"><i style="width:' + p + '%"></i></div>'; }
  function person(p, sub) { return '<span class="who"><span class="av av--sm" aria-hidden="true">' + esc(p.name.split(' ').filter(Boolean).map(function (x) { return x[0]; }).slice(0, 2).join('')) + '</span><span><b>' + esc(p.name) + '</b>' + (sub !== false ? '<small>' + esc(sub || p.email) + '</small>' : '') + '</span></span>'; }

  /* ---------- behaviour (delegated) ---------- */
  function setQ(id, q) { var o = T[id]; if (o) { o.q = q; o.page = 1; draw(id); } }
  function redraw(id) { if (T[id] && document.querySelector('[data-table="' + id + '"]')) draw(id); } /* J18 L30: redraw a table in place (keeps its page, search and filters) */
  function mount(root) { Object.keys(T).forEach(function (id) { if ((root || document).querySelector('[data-table="' + id + '"]')) draw(id); }); }
  document.addEventListener('input', function (e) { var t = e.target;
    if (t.dataset.tq) { var o = T[t.dataset.tq]; o.q = t.value; o.page = 1; draw(t.dataset.tq); } });
  document.addEventListener('change', function (e) { var t = e.target, o;
    if (t.dataset.tf) { o = T[t.dataset.tf]; o.fv[t.dataset.i] = t.value; o.page = 1; draw(t.dataset.tf); }
    if (t.dataset.tsort) { o = T[t.dataset.tsort]; o.so = t.value; o.hs = null; o.page = 1; draw(t.dataset.tsort); }
    if (t.dataset.trf || t.dataset.trt) { var rid = t.dataset.trf || t.dataset.trt; o = T[rid]; o[t.dataset.trf ? 'rf' : 'rt'] = t.value; o.page = 1; draw(rid); }
    if (t.dataset.trow) { o = T[t.dataset.trow]; o.sel[t.value] = t.checked; syncBulk(t.dataset.trow); }
    if (t.dataset.tall) { o = T[t.dataset.tall]; [].forEach.call(document.querySelectorAll('[data-trow="' + t.dataset.tall + '"]'), function (b) { b.checked = t.checked; o.sel[b.value] = t.checked; }); syncBulk(t.dataset.tall); }
  });
  document.addEventListener('click', function (e) {
    var rs = e.target.closest('[data-treset]'); if (rs) { var k = rs.dataset.treset, so = T[k], w0 = document.querySelector('[data-table="' + k + '"]'); so.q = ''; so.fv = {}; so.so = ''; so.rf = so.rt = ''; so.page = 1; [].forEach.call(w0.querySelectorAll('.tbar input, .tbar select'), function (x) { x.value = ''; }); draw(k); window.LMSAPP && LMSAPP.toast('Filters reset.'); return; }
    var rg = e.target.closest('[data-trgo]'); if (rg) { var ob = T[rg.dataset.trgo]; if (ob.rf && ob.rt && ob.rf > ob.rt) { window.LMSAPP && LMSAPP.toast('End Date must be on or after Start Date.'); return; } draw(rg.dataset.trgo); var rn = (document.querySelector('[data-table="' + rg.dataset.trgo + '"] .tcount, [data-table="' + rg.dataset.trgo + '"] [aria-live]') || {}).textContent; window.LMSAPP && LMSAPP.toast(rn || 'Search updated.'); return; }
    var rc = e.target.closest('[data-trclear]'); if (rc) { var ro = T[rc.dataset.trclear]; ro.rf = ro.rt = ''; ro.page = 1; [].forEach.call(document.querySelectorAll('[data-trf="' + rc.dataset.trclear + '"], [data-trt="' + rc.dataset.trclear + '"]'), function (x) { x.value = ''; }); draw(rc.dataset.trclear); window.LMSAPP && LMSAPP.toast('Date range cleared.'); return; }
    var gb = e.target.closest('[data-pgob]'); if (gb) { goPage(gb.dataset.pgob, gb.parentNode.querySelector('[data-pgo]')); return; }
    var b = e.target.closest('[data-pg]'); if (b && !b.disabled) { var o = T[b.dataset.pg]; o.page = +b.dataset.p; draw(b.dataset.pg); var w = document.querySelector('[data-table="' + b.dataset.pg + '"]'); var f = w.querySelector('.pager [aria-current]'); if (f) f.focus({ preventScroll: true }); if (w.getBoundingClientRect().top < 80) w.scrollIntoView({ block: 'start' }); return; }
    var tb = e.target.closest('[role=tab]'); if (tb && tb.closest('[data-tabs]')) {
      if (tb.dataset.href) { location.href = tb.dataset.href; return; }
      var box = tb.closest('[data-tabs]'), list = tb.parentNode;
      [].forEach.call(list.children, function (x) { var on = x === tb; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
    }
  });
  document.addEventListener('keydown', function (e) {
    var tb = e.target.closest && e.target.closest('[role=tab]'); if (!tb || !/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)) return;
    e.preventDefault(); var all = [].slice.call(tb.parentNode.children), i = all.indexOf(tb);
    var n = e.key === 'ArrowRight' ? all[(i + 1) % all.length] : e.key === 'ArrowLeft' ? all[(i - 1 + all.length) % all.length] : e.key === 'Home' ? all[0] : all[all.length - 1]; n.focus(); n.click();
  });
  function goPage(id, inp) {
    var o = T[id]; if (!o || !inp) return; var w = document.querySelector('[data-table="' + id + '"]'), max = +inp.max || 1, n = Math.round(+inp.value);
    if (!n || n < 1 || n > max) { inp.classList.add('is-bad'); inp.setAttribute('aria-invalid', 'true'); window.LMSAPP && LMSAPP.toast('Enter a page from 1 to ' + max + '.'); inp.focus(); return; }
    o.page = n; draw(id); var f = w && w.querySelector('.pager [aria-current]'); if (f) f.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-pgo]')) { e.preventDefault(); goPage(e.target.dataset.pgo, e.target); } });
  /* J14 VTH-024: a "Not available" box switches its field off (no longer required) */
  document.addEventListener('change', function (e) {
    var x = e.target; if (!x.matches) return;
    if (x.matches('[data-na]')) x.dataset.na.split(' ').forEach(function (tid) { var t = document.getElementById(tid); if (!t) return;
      if (x.checked) { t.dataset.wasReq = t.required ? 1 : ''; t.required = false; t.disabled = true; t.dataset.val = t.value; t.value = ''; t.classList.remove('is-bad'); t.removeAttribute('aria-invalid'); }
      else { t.disabled = false; t.required = !!t.dataset.wasReq; if (t.dataset.val) t.value = t.dataset.val; } });
    if (x.matches('[data-loc-c],[data-loc-r]')) locSync(x);
  });
  document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('[data-loc-c],[data-loc-r]')) locSync(e.target); });
  /* J14 VTH-045 / settings: Country → Region → Town (searchable, each depends on the one before; lists from the live capture) */
  function locSync(x) {
    var g = x.dataset.locC || x.dataset.locR, r = document.getElementById(g + 'R'), t = document.getElementById(g + 'T');
    if (x.dataset.locC) { var rl = LOC.regions[x.value] || []; fillDl(g + 'Rl', rl); if (r && r.value && rl.indexOf(r.value) < 0) { r.value = ''; if (t) t.value = ''; } }
    if (x.dataset.locC) fillSel(r, LOC.regions[x.value] || []);
    var tl = LOC.towns[(r || {}).value] || []; fillDl(g + 'Tl', tl); fillSel(t, tl);
  }
  function fillSel(el, l) { if (!el || el.tagName !== 'SELECT') return; var v = el.value; if (!l.length) { el.innerHTML = '<option value="Not listed">Not listed</option>'; el.selectedIndex = 0; el.value = 'Not listed'; return; } el.innerHTML = '<option value="">Please select</option>' + l.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join(''); if (l.indexOf(v) > -1) el.value = v; }
  function fillDl(id, l) { var d = document.getElementById(id); if (d) d.innerHTML = l.map(function (o) { return '<option value="' + esc(o) + '">'; }).join(''); }
  /* select + Add (live "Operational Details": Site / Service / Region with ADD) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-addopt]'); if (a) { var row = a.parentNode.nextElementSibling; row.hidden = !row.hidden; if (!row.hidden) row.querySelector('input').focus(); return; }
    var sv = e.target.closest('[data-addsave]'); if (sv) { var box = sv.parentNode, inp = box.querySelector('input'), sel = document.getElementById(sv.dataset.addsave), v = inp.value.trim();
      if (!v) { inp.classList.add('is-bad'); inp.focus(); return; } inp.classList.remove('is-bad'); var o = document.createElement('option'); o.textContent = v; sel.appendChild(o); sel.value = v; inp.value = ''; box.hidden = true; window.LMSAPP && LMSAPP.toast('“' + v + '” added.'); }
  });
  /* J69: one show / hide button for every password field */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-pwshow]'); if (!b) return; e.preventDefault(); var x = b.parentNode.querySelector('input'), on = x.type === 'password'; x.type = on ? 'text' : 'password'; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/^(Show|Hide)/, on ? 'Hide' : 'Show')); });
  /* J69: searches and filters come back with the browser's Back button */
  var QKEY = 'lmsQ:' + location.pathname.split('/').pop() + location.search;
  function qSave(e) { var t = e.target, k = t.dataset && (t.dataset.tq ? 'q|' + t.dataset.tq : t.dataset.tf ? 'f|' + t.dataset.tf + '|' + t.dataset.i : ''); if (!k || !t.closest('#view')) return; try { var o = JSON.parse(sessionStorage.getItem(QKEY) || '{}'); if (t.value) o[k] = t.value; else delete o[k]; sessionStorage.setItem(QKEY, JSON.stringify(o)); } catch (z) {} }
  document.addEventListener('input', qSave); document.addEventListener('change', qSave);
  function qBack() { var o = {}, n = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type; try { if (n !== 'back_forward') { sessionStorage.removeItem(QKEY); return; } o = JSON.parse(sessionStorage.getItem(QKEY) || '{}'); } catch (z) { return; }
    Object.keys(o).forEach(function (k) { var p = k.split('|'), x = document.querySelector(p[0] === 'q' ? '#view [data-tq="' + p[1] + '"]' : '#view [data-tf="' + p[1] + '"][data-i="' + p[2] + '"]'); if (!x) return; x.value = o[k]; x.dispatchEvent(new Event(p[0] === 'q' ? 'input' : 'change', { bubbles: true })); }); }
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    if (f.hasAttribute('data-msgs')) { if (!formOk(f)) return; } else { /* J76 C-164: every form now says under the field what is wrong */
    var scope = f.dataset.okpop === 'coOk' && f.closest('#main') || f; /* Checkout: billing details sit in their own form on the same page */
    if (!formOk(scope, 'old')) return; }
    f.dispatchEvent(new CustomEvent('lmsok', { bubbles: true })); /* J74: a page can keep what was sent */
    if (f.dataset.okpop) LMSAPP.openPop(f.dataset.okpop, f.querySelector('[type=submit]')); else LMSAPP.toast(f.dataset.ok || 'Saved. (Prototype: nothing was sent.)');
  });

  /* J23: check the pop-up's own fields before its main button closes it (act.run = UI.popOk) */
  /* J33 VTH-015/048: forms marked data-msgs say under each field what is wrong, and the message goes as soon as it is right */
  function lblOf(x) { var b = x.closest('.fld'), l = b && b.querySelector('.fld__l, .msel__t'); return l ? l.textContent.replace(/[*\u00a0]/g, ' ').replace(/\s+/g, ' ').trim() : 'This field'; }
  /* J76 C-164: one set of rules for every form on every page, from the field's type and its label */
  function errOf(x, fmt) { if (x.disabled) return ''; var vd = x.validity || {}, t = x.type, l = lblOf(x), v = t === 'checkbox' ? (x.checked ? '1' : '') : t === 'radio' ? (x.required && ![].some.call(document.getElementsByName(x.name), function (r) { return r.checked; }) ? '' : '1') : x.value.trim();
    if (vd.badInput) return t === 'number' ? 'Please enter numbers only.' : 'Please enter a complete date.';
    if (!v) return x.required && !fmt ? (x.dataset.em || (t === 'checkbox' ? 'Please tick this box to continue.' : l + ' is required.')) : '';
    if (/^(checkbox|radio|file|password|select-one|select-multiple|textarea|range|color|time)$/.test(t)) return '';
    if (t === 'email') return x.multiple || /^[^@\s,;<>()]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(v) && !/\.\.|^\.|\.@/.test(v) ? '' : 'Please enter a valid email address.'; if (x.hasAttribute('data-dial')) return LMS_DIAL.err(x);
    if (t === 'tel' || x.hasAttribute('data-phone') || /\b(phone|mobile|telephone|landline|contact) number\b|^(phone|mobile|telephone|landline)$/i.test(l)) { var n = v.replace(/\D/g, ''); return /^\+?[\d ()-]{7,20}$/.test(v) && n.length > 6 && n.length < 16 && (!/^0[1-9]/.test(n) || n.length === 10 || n.length === 11) ? '' : 'Please enter a valid contact number.'; }
    if (t === 'number') { var q = Number(v), lo = x.min !== '' ? +x.min : null, hi = x.max !== '' ? +x.max : null; if (/^number of learners$/i.test(l)) lo = Math.max(1, lo || 1); if (/^age$/i.test(l)) { lo = 1; hi = 110; }
      if (!isFinite(q) || lo !== null && q < lo || hi !== null && q > hi) return 'Please enter a number ' + (lo !== null && hi !== null ? 'from ' + lo + ' to ' + hi : lo !== null ? 'of ' + lo + ' or more' : 'of ' + hi + ' or less') + '.'; return vd.stepMismatch ? 'Please enter a whole number.' : ''; }
    if (t === 'date') { var d = new Date(v + 'T12:00'), y = d.getFullYear(); if (isNaN(d) || y < 1900 || y > 2100) return 'Please enter a valid date.'; if (/birth|\bdob\b/i.test(l)) return d > new Date() ? 'Date of birth must be in the past.' : y < new Date().getFullYear() - 110 ? 'Please check the year of birth.' : ''; return vd.rangeUnderflow || vd.rangeOverflow ? 'Please choose a date in the allowed range.' : ''; }
    if (t === 'url' || /\b(website|url)\b/i.test(l)) return /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([/:?#]\S*)?$/i.test(v) ? '' : 'Please enter a valid web address, for example www.example.co.uk.';
    if (/\bpost ?code$/i.test(l)) return /^([a-z]{1,2}\d[a-z\d]? ?\d[a-z]{2}|[a-z]\d[\dw] ?[a-z\d]{4})$/i.test(v) ? '' : 'Please enter a valid postcode, for example LS1 5HD.';
    if (/^((your|their|first|last|middle|full|learner|contact|finance contact|friend[’']s|owner|manager)('s|’s)? )?(full |first |last )?(name|surname)$|^type your full name to sign$/i.test(l)) return /\d|[<>@#$%^*=+{}[\]|\\/]/.test(v) ? 'Please use letters only for this name.' : '';
    if (/^(new )?username$/i.test(l)) return /^[a-z0-9._@-]{3,}$/i.test(v) ? '' : 'Use at least 3 letters, numbers or dots, with no spaces.'; return ''; }
  /* searches, filters and table controls are not forms to check */
  function inForm(x) { if (!/^(INPUT|SELECT|TEXTAREA)$/.test(x.tagName) || /^(search|hidden|submit|button)$/.test(x.type) || !x.closest('#view,#popBox') || x.closest('.tbar,.msel,.pager,.tblw,.dial__p,.rf,.addsel__new')) return false; var f = x.closest('form'), s = f && f.querySelector('[type=submit]'); if (s && /^(search|apply|filter|find|show|ask)\b/i.test(s.textContent.trim())) return false; if (!x.id) x.id = 'fv' + (++uid); return true; }
  function setErr(x, t) { var b = x.closest('.fld') || x.parentNode, id = x.id + 'E', m = document.getElementById(id); x.classList.toggle('is-bad', !!t); if (t) x.setAttribute('aria-invalid', 'true'); else x.removeAttribute('aria-invalid');
    if (!t) { if (m) m.remove(); if (x.getAttribute('aria-describedby') === id) x.removeAttribute('aria-describedby'); return; } if (!m) { m = document.createElement('small'); m.id = id; m.className = 'fld__e'; m.setAttribute('role', 'alert'); b.appendChild(m); if (!x.hasAttribute('aria-describedby')) x.setAttribute('aria-describedby', id); } if (m.textContent !== t) m.textContent = t; }
  function formOk(f, mode) { var ms = mode === 'old' || mode === 'fmt', fmt = mode === 'fmt', bad = [].filter.call(f.querySelectorAll('input,select,textarea'), function (x) { if (!inForm(x)) return false; var t = errOf(x, fmt); if (t || x.classList.contains('is-bad') && !fmt) setErr(x, t); return t; }); if (!bad.length) return true; bad[0].focus();
    var miss = ms && bad.filter(function (x) { return x.type === 'checkbox' ? !x.checked : !x.value.trim() && !(x.validity || {}).badInput; });
    window.LMSAPP && LMSAPP.toast(miss && miss.length ? (bad.length === 1 && bad[0].type === 'checkbox' ? 'Please accept the Terms & Conditions.' : 'Please fill in the fields marked *.') : bad.length === 1 || ms ? errOf(bad[0]) : 'Please check the ' + bad.length + ' fields marked in red.'); return false; }
  ['input', 'change'].forEach(function (n) { document.addEventListener(n, function (e) { var x = e.target; if (x.id && x.closest && document.getElementById(x.id + 'E') && inForm(x)) setErr(x, errOf(x)); }); });
  document.addEventListener('focusout', function (e) { var x = e.target; if (!x.closest || !x.tagName || !inForm(x) || document.getElementById(x.id + 'Err') || !x.value && !(x.validity || {}).badInput) return; var t = errOf(x, 1); if (t || document.getElementById(x.id + 'E')) setErr(x, t); });
  /* letters never get into a phone number, nor e, + and - into a number */
  document.addEventListener('input', function (e) { var x = e.target; if (x.type !== 'tel' || e.isComposing) return; var c = x.value.replace(/[^\d+ ()-]/g, ''); if (c !== x.value) x.value = c; }, true);
  document.addEventListener('keydown', function (e) { if (e.target.type === 'number' && /^[eE+-]$/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault(); });
  document.addEventListener('submit', function (e) { var f = e.target; if (f.closest('#view,#popBox') && !formOk(f, 'fmt')) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* J33 VTH-006/012/020/023/025: one tooltip for every icon button and i icon. Shows on hover, keyboard focus and tap; never cut by a table edge. */
  (function () { var tip, on = null, at = '';
    var pos = function (b) { var r = b.getBoundingClientRect(); return Math.round(r.left) + ',' + Math.round(r.top); };
    function show(b) { var t = b.dataset.tip || b.getAttribute('title'); if (!t) return; if (b.hasAttribute('title')) { b.dataset.tip = t; if (!b.getAttribute('aria-label') && !b.textContent.trim()) b.setAttribute('aria-label', t); b.removeAttribute('title'); }
      if (!tip) { tip = document.createElement('div'); tip.id = 'uiTip'; tip.className = 'uitip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); } on = b; tip.textContent = t; tip.classList.add('is-on'); if (b.classList.contains('infob')) b.setAttribute('aria-describedby', 'uiTip');
      var r = b.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)), y = r.top - h - 8; if (y < 8) y = r.bottom + 8; var dk = b.closest('.cp-top'); if (dk) y = dk.getBoundingClientRect().bottom + 6; /* C-205: below the dark player bar, never over it or the links above */ tip.style.left = x + 'px'; tip.style.top = y + 'px'; at = pos(b); }
    function hide() { if (tip) tip.classList.remove('is-on'); if (on) on.removeAttribute('aria-describedby'); on = null; }
    var of = function (e) { return e.target.closest && e.target.closest('.iconb:not(.iconb--no),.infob'); };
    document.addEventListener('mouseover', function (e) { var b = of(e); if (b) { if (b !== on) show(b); } else if (on && document.activeElement !== on) hide(); });
    document.addEventListener('focusin', function (e) { var b = of(e); if (b && b.matches(':focus-visible')) show(b); else if (on) hide(); });
    document.addEventListener('focusout', hide); document.addEventListener('scroll', function () { if (on && pos(on) !== at) hide(); }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && on) hide(); });
    document.addEventListener('click', function (e) { var b = of(e); if (b && b.classList.contains('infob')) { e.preventDefault(); show(b); } else hide(); }); })();

  function popOk(mode) { var bx = document.getElementById('popBox'); return formOk(bx, mode === 'fmt' ? 'fmt' : bx.querySelector('[data-msgs]') ? '' : 'old'); }

  return { qBack: qBack, popOk: popOk, formOk: formOk, setErr: setErr, info: info, esc: esc, btn: btn, head: head, badge: badge, stats: stats, card: card, note: note, kv: kv, grid: grid, tabs: tabs, field: field, form: form, table: table, cards: cards, bars: bars, progress: progress, person: person, mount: mount, icon: ic, setQ: setQ, redraw: redraw,
    loc: loc, LOC: LOC, data: { people: people, courses: COURSES, subs: SUBS, date: date, money: money, img: img, pick: pick, rnd: rnd, vcode: vcode } };
})();

/* ---------- J15 (22 Dec): additive helpers for live-parity filters. Nothing above is changed. ----------
   UI.xtable(o): UI.table(o) plus o.xf = extra filter controls placed in the table bar, with the live option lists:
     {k, t, opts:['All …', 'A', 'B'], f:'field' | function (row, value)}   select (first option = no filter)
     {k, t, type:'date', f}                                                  single date (row field is yyyy-mm-dd)
     {k, t, type:'text', ph, f}                                              extra search box (contains, any case)
   UI.xcards(o): the same for UI.cards (also o.sorts as a "Sort by" select).
   UI.xf(o, k, pred): set/clear one extra predicate and redraw. Any [data-treset] for the table clears them too.
   UI.multi({id, t, opts:[...], ph}): dropdown multi-select with Select All and a count ("Select Learner▼"). */
(function () {
  'use strict';
  var esc = UI.esc, XO = {};
  function xf(o, k, pred) { if (!o._all) o._all = o.rows; o._x = o._x || {}; if (pred) o._x[k] = pred; else delete o._x[k];
    o.rows = o._all.filter(function (r) { for (var j in o._x) if (!o._x[j](r)) return false; return true; }); if (o.isGrid) o.items = o.rows; UI.setQ(o.id, o.q || ''); }
  function ctl(id, x, i) {
    var a = ' data-xs="' + id + '" data-xi="' + i + '"';
    if (x.type === 'date') return '<label class="tbar__d"><span>' + esc(x.t) + '</span><input type="date"' + a + ' aria-label="' + esc(x.t) + '"></label>';
    if (x.type === 'text') return '<label class="tbar__s"><span class="sr-only">' + esc(x.t) + '</span>' + UI.icon('search') + '<input type="search"' + a + ' placeholder="' + esc(x.ph || x.t) + '"></label>';
    return '<label class="tbar__f"><span class="sr-only">' + esc(x.t) + '</span><select' + a + '>' + x.opts.map(function (v, j) { return '<option value="' + (j ? esc(v) : '') + '">' + esc(v) + '</option>'; }).join('') + '</select></label>';
  }
  function inject(html, o) {
    var c = (o.xf || []).map(function (x, i) { return ctl(o.id, x, i); }).join('') + (o.xsorts ? '<label class="tbar__f"><span class="sr-only">Sort by</span><select data-tsort="' + o.id + '"><option value="">Sort by</option>' + o.sorts.map(function (s, i) { return '<option value="' + i + '">' + esc(s.t) + '</option>'; }).join('') + '</select></label>' : '');
    if (!c) return html;
    var t = html.indexOf('<div class="tbar__t">'); if (t > -1) return html.slice(0, t) + c + html.slice(t);
    var b = html.indexOf('<div class="tbar">'); if (b > -1) { var e = html.indexOf('<div class="bulk"'); if (e < 0) e = html.indexOf('<div class="tscroll"'); if (e < 0) e = html.indexOf('<div class="g '); return html.slice(0, e - 6) + c + html.slice(e - 6); }
    var s = html.indexOf('>') + 1; return html.slice(0, s) + '<div class="tbar">' + c + '</div>' + html.slice(s);
  }
  function xtable(o) { o.id = o.id || ('xt' + Math.random().toString(36).slice(2, 7)); XO[o.id] = o; var h = UI.table(o); o._all = o.rows; o._x = {}; return inject(h, o); }
  function xcards(o) { o.id = o.id || ('xc' + Math.random().toString(36).slice(2, 7)); XO[o.id] = o; o.xsorts = !!o.sorts; var h = UI.cards(o); o._all = o.rows; o._x = {}; return inject(h, o); }
  document.addEventListener('change', function (e) { var t = e.target; if (!t.dataset || !t.dataset.xs || t.type === 'search') return; run(t); });
  document.addEventListener('input', function (e) { var t = e.target; if (t.dataset && t.dataset.xs && t.type === 'search') run(t); });
  function run(t) { var o = XO[t.dataset.xs]; if (!o) return; var x = o.xf[+t.dataset.xi], v = t.value;
    var pred = !v ? null : typeof x.f === 'function' ? function (r) { return x.f(r, v); } : x.type === 'text' ? function (r) { return String(r[x.f] || '').toLowerCase().indexOf(v.toLowerCase()) > -1; } : function (r) { return String(r[x.f]) === v; };
    xf(o, 'x' + t.dataset.xi, pred); }
  document.addEventListener('click', function (e) { var r = e.target.closest && e.target.closest('[data-treset]'); if (!r || !XO[r.dataset.treset]) return; var o = XO[r.dataset.treset]; o._x = {}; o.rows = o._all || o.rows; if (o.isGrid) o.items = o.rows; UI.setQ(o.id, ''); });

  /* multi-select */
  function multi(o) { var id = o.id || ('ms' + Math.random().toString(36).slice(2, 7));
    return '<details class="msel" data-msel="' + id + '"><summary><span class="msel__t">' + esc(o.t) + '</span><em data-msn>' + (o.none || 'None selected') + '</em></summary><div class="msel__p">' +
      (o.search !== false ? '<label class="tbar__s msel__s"><span class="sr-only">Search ' + esc(o.t) + '</span>' + UI.icon('search') + '<input type="search" data-msq placeholder="' + esc(o.ph || 'Search') + '"></label>' : '') +
      '<label class="chk msel__all"><input type="checkbox" data-msall> Select All</label><div class="msel__l" role="group" aria-label="' + esc(o.t) + '">' + o.opts.map(function (v) { return '<label class="chk"><input type="checkbox" data-msi value="' + esc(v) + '"> ' + esc(v) + '</label>'; }).join('') + '</div></div></details>'; }
  function msync(box) { var all = box.querySelectorAll('[data-msi]'), on = box.querySelectorAll('[data-msi]:checked'), n = on.length;
    box.querySelector('[data-msn]').textContent = n ? (n === 1 ? on[0].value : n + ' selected') : 'None selected'; box.querySelector('[data-msall]').checked = n && n === all.length;
    box.dispatchEvent(new CustomEvent('msel', { bubbles: true, detail: { id: box.dataset.msel, n: n, values: [].map.call(on, function (x) { return x.value; }) } })); }
  document.addEventListener('change', function (e) { var t = e.target, box = t.closest && t.closest('[data-msel]'); if (!box) return;
    if (t.hasAttribute('data-msall')) [].forEach.call(box.querySelectorAll('[data-msi]'), function (x) { if (!x.closest('label').hidden) x.checked = t.checked; });
    if (t.hasAttribute('data-msall') || t.hasAttribute('data-msi')) msync(box); });
  document.addEventListener('input', function (e) { var t = e.target; if (!t.hasAttribute || !t.hasAttribute('data-msq')) return; var q = t.value.toLowerCase();
    [].forEach.call(t.closest('[data-msel]').querySelectorAll('.msel__l label'), function (l) { l.hidden = l.textContent.toLowerCase().indexOf(q) < 0; }); });
  document.addEventListener('click', function (e) { [].forEach.call(document.querySelectorAll('details.msel[open]'), function (d) { if (!d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var d = e.target.closest && e.target.closest('details.msel[open]'); if (d) { d.open = false; d.querySelector('summary').focus(); } });
  UI.xf = xf; UI.xtable = xtable; UI.xcards = xcards; UI.multi = multi;
})();

/* ---------- J19 (23 Dec): additive helpers for the tester's sheet. Nothing above is changed. ----------
   UI.ftabs({table:o, label, items:[{t, f(row)}], active}): tabs above a UI.xtable that filter it (f = null shows all). o = the object passed to UI.xtable.
   UI.donut(p, sub): ring chart with "p%" and a caption.
   UI.download(name, text, mime): gives the browser a real file.
   UI.calendar({y, m, marks:{'yyyy-mm-dd': 'label'}}): month calendar; the arrows change month. */
(function () {
  'use strict';
  var esc = UI.esc, FT = {}, n = 0;
  function ftabs(o) { var id = 'ft' + (++n); FT[id] = o;
    var h = UI.tabs({ id: id, label: o.label || 'Show', active: o.active || 0, items: o.items.map(function (x) { return { t: x.t, n: x.n }; }) });
    if (o.items[o.active || 0].f) setTimeout(function () { UI.xf(o.table, 'ftab', o.items[o.active || 0].f); }, 0);
    return h.replace('data-tabs="' + id + '"', 'data-tabs="' + id + '" data-ftabs="' + id + '"'); }
  document.addEventListener('click', function (e) { var tb = e.target.closest && e.target.closest('[data-ftabs] [role=tab]'); if (!tb) return;
    var box = tb.closest('[data-ftabs]'), o = FT[box.dataset.ftabs]; if (!o) return; var i = [].indexOf.call(tb.parentNode.children, tb), x = o.items[i];
    UI.xf(o.table, 'ftab', x && x.f ? x.f : null); });
  function donut(p, sub) { var r = 42, c = 2 * Math.PI * r, d = Math.max(0, Math.min(100, p)) / 100 * c;
    return '<figure class="donut" role="img" aria-label="' + esc(p + '% ' + (sub || '')) + '"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="' + r + '" class="donut__bg"/><circle cx="50" cy="50" r="' + r + '" class="donut__fg" stroke-dasharray="' + d.toFixed(1) + ' ' + c.toFixed(1) + '"/></svg><figcaption><b>' + esc(p) + '%</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</figcaption></figure>'; }
  function download(name, text, mime) { var b = new Blob([text], { type: mime || 'text/csv;charset=utf-8' }), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); }
  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], CAL = {};
  function calBody(id) { var s = CAL[id], f = new Date(s.y, s.m, 1), start = f.getDay(), days = new Date(s.y, s.m + 1, 0).getDate(), prev = new Date(s.y, s.m, 0).getDate(), h = '', i;
    for (i = 0; i < 42; i++) { var d = i - start + 1, out = d < 1 || d > days, dn = d < 1 ? prev + d : d > days ? d - days : d,
        key = s.y + '-' + String(s.m + 1).padStart(2, '0') + '-' + String(dn).padStart(2, '0'), mk = !out && s.marks[key];
      h += '<span class="mcal__d' + (out ? ' is-out' : '') + (mk ? ' is-mk' : '') + (!out && s.today === key ? ' is-today' : '') + '"' + (mk ? ' title="' + esc(mk) + '"' : '') + '>' + dn + (mk ? '<span class="sr-only"> ' + esc(mk) + '</span>' : '') + '</span>'; }
    return '<div class="mcal__h"><b>' + MN[s.m] + ' ' + s.y + '</b><span><button type="button" class="iconb" data-calm="' + id + '" data-d="-1" aria-label="Previous month">‹</button><button type="button" class="iconb" data-calm="' + id + '" data-d="1" aria-label="Next month">›</button></span></div><div class="mcal__g">' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(function (x) { return '<span class="mcal__w">' + x + '</span>'; }).join('') + h + '</div>'; }
  function calendar(o) { var id = 'cal' + (++n); CAL[id] = { y: o.y, m: o.m, marks: o.marks || {}, today: o.today || '' }; return '<div class="mcal" data-cal="' + id + '">' + calBody(id) + '</div>'; }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-calm]'); if (!b) return; var s = CAL[b.dataset.calm]; s.m += +b.dataset.d; if (s.m < 0) { s.m = 11; s.y--; } if (s.m > 11) { s.m = 0; s.y++; } b.closest('[data-cal]').innerHTML = calBody(b.dataset.calm); });
  /* J21: UI.doc(title, [[label, value]]) downloads a one-page sample PDF, so document buttons give a real file */
  function doc(title, rows) {
    var clean = function (x) { return String(x == null ? '' : x).replace(/<[^>]*>/g, '').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/[^\x20-\x7e]/g, ' ').replace(/([()\\])/g, '\\$1'); };
    var st = 'BT /F1 11 Tf 60 780 Td (Vocational Training Hub) Tj ET BT /F1 20 Tf 60 740 Td (' + clean(title) + ') Tj ET', y = 700;
    (rows || []).forEach(function (r) { st += ' BT /F1 11 Tf 60 ' + y + ' Td (' + clean(r[0]) + ': ' + clean(r[1]) + ') Tj ET'; y -= 20; });
    st += ' BT /F1 9 Tf 60 60 Td (Sample file from the prototype.) Tj ET';
    var o = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>', '<</Length ' + st.length + '>>\nstream\n' + st + '\nendstream', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>'];
    var out = '%PDF-1.4\n', pos = []; o.forEach(function (b, i) { pos.push(out.length); out += (i + 1) + ' 0 obj\n' + b + '\nendobj\n'; });
    var x = out.length; out += 'xref\n0 6\n0000000000 65535 f \n' + pos.map(function (n) { return ('0000000000' + n).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer<</Size 6/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF';
    if (rows && rows.raw) return out; /* J24: the Library shows the sample file on screen */
    download(clean(title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.pdf', out, 'application/pdf'); }
  /* J75 C-163: UI.pdf(name, [[[size, text, bold]]]) downloads a PDF with every page and line of a document; long lines wrap and long pages run on */
  function pdf(name, pages, raw) {
    var clean = function (x) { return String(x == null ? '' : x).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2022/g, '-').replace(/\s+/g, ' ').replace(/[^\x20-\x7e]/g, ' ').trim(); }, es = function (x) { return x.replace(/([()\\])/g, '\\$1'); }, out = [], st, y;
    var start = function () { st = ''; y = 780; }, end = function () { out.push(st); };
    pages.forEach(function (pg) { start(); pg.forEach(function (l) { var s = l[0], max = Math.floor(475 / (s * (l[2] ? .56 : .5))), row = '', put = function () { if (y < 90) { end(); start(); } st += 'BT /F' + (l[2] ? 2 : 1) + ' ' + s + ' Tf 60 ' + y + ' Td (' + es(row) + ') Tj ET '; y -= Math.round(s * 1.45); row = ''; };
        clean(l[1]).split(' ').forEach(function (w) { if (row && (row + ' ' + w).length > max) put(); row += (row ? ' ' : '') + w; }); if (row) put(); y -= Math.round(s * .45); }); end(); });
    var n = out.length, o = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[' + out.map(function (_, i) { return (5 + i * 2) + ' 0 R'; }).join(' ') + ']/Count ' + n + '>>', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>'];
    out.forEach(function (s, i) { s += 'BT /F1 9 Tf 60 50 Td (Page ' + (i + 1) + ' of ' + n + ') Tj ET'; o.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents ' + (6 + i * 2) + ' 0 R/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>>>', '<</Length ' + s.length + '>>\nstream\n' + s + '\nendstream'); });
    var f = '%PDF-1.4\n', pos = []; o.forEach(function (b, i) { pos.push(f.length); f += (i + 1) + ' 0 obj\n' + b + '\nendobj\n'; });
    var x = f.length; f += 'xref\n0 ' + (o.length + 1) + '\n0000000000 65535 f \n' + pos.map(function (p) { return ('0000000000' + p).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer<</Size ' + (o.length + 1) + '/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF';
    if (raw) return f; download(clean(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.pdf', f, 'application/pdf'); }
  UI.pdf = pdf; UI.ftabs = ftabs; UI.donut = donut; UI.download = download; UI.calendar = calendar; UI.doc = doc;
})();
/* J19 S3/M9: UI.promo(slides) = the live dashboard promo banner slider. slides: [{eyebrow, t, sub, img, btn:{t, href|pop}}].
   Prev/next buttons and dots; moves on every 7 s unless the pointer or focus is on it, or the user prefers reduced motion. Additive only. */
(function () {
  'use strict';
  var esc = UI.esc, n = 0, P = {};
  function slide(x, i) { var b = x.btn || {}; return '<div class="promo__s' + (i ? '' : ' is-on') + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + '"' + (i ? ' aria-hidden="true"' : '') + '>' +
    '<div class="promo__c">' + (x.eyebrow ? '<p class="promo__e">' + esc(x.eyebrow) + '</p>' : '') + '<h2>' + esc(x.t) + '</h2>' + (x.sub ? '<p>' + esc(x.sub) + '</p>' : '') + (x.list ? '<ul class="promo__l">' + x.list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') /* J24 C-001: the live course names */ +
    (b.t ? (b.href ? '<a class="btn btn--sm btn--primary" href="' + b.href + '"' + (i ? ' tabindex="-1"' : '') + '>' + esc(b.t) + '</a>' : '<button type="button" class="btn btn--sm btn--primary" data-pop="' + b.pop + '"' + (i ? ' tabindex="-1"' : '') + '>' + esc(b.t) + '</button>') : '') + '</div>' +
    (x.img ? '<img src="' + x.img + '" alt="" class="promo__i" loading="lazy">' : '') + '</div>'; }
  function promo(slides) { var id = 'pr' + (++n); P[id] = { i: 0, n: slides.length };
    var h = '<section class="promo2" aria-roledescription="carousel" aria-label="Offers and news" data-promo="' + id + '"><div class="promo__w">' + slides.map(slide).join('') + '</div>' +
      (slides.length < 2 ? '' : '<div class="promo__nav"><button type="button" class="promo__b" data-prm="-1" aria-label="Previous slide">‹</button>' + slides.map(function (_, i) { return '<button type="button" class="promo__d" data-prd="' + i + '" aria-label="Slide ' + (i + 1) + '"' + (i ? '' : ' aria-current="true"') + '></button>'; }).join('') + '<button type="button" class="promo__b" data-prm="1" aria-label="Next slide">›</button></div>') + '</section>';
    if (slides.length > 1) setTimeout(function () { tick(id); }, 7000); return h; }
  function go(id, i) { var el = document.querySelector('[data-promo="' + id + '"]'), s = P[id]; if (!el || !s) return; s.i = (i + s.n) % s.n;
    [].forEach.call(el.querySelectorAll('.promo__s'), function (x, k) { var on = k === s.i; x.classList.toggle('is-on', on); if (on) x.removeAttribute('aria-hidden'); else x.setAttribute('aria-hidden', 'true'); [].forEach.call(x.querySelectorAll('a,button'), function (b) { if (on) b.removeAttribute('tabindex'); else b.setAttribute('tabindex', '-1'); }); });
    [].forEach.call(el.querySelectorAll('.promo__d'), function (d, k) { if (k === s.i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); }); }
  function tick(id) { var el = document.querySelector('[data-promo="' + id + '"]'); if (!el) return; var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var away = innerWidth < 600 && el.getBoundingClientRect().top < 0; /* J50 M-251: slides differ in height on phones, so never move the page under someone reading below */
    if (!still && !away && !el.matches(':hover') && !el.contains(document.activeElement)) go(id, P[id].i + 1); setTimeout(function () { tick(id); }, 7000); }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-prm],[data-prd]'); if (!b) return; var id = b.closest('[data-promo]').dataset.promo;
    go(id, b.dataset.prd != null ? +b.dataset.prd : P[id].i + +b.dataset.prm); });
  UI.promo = promo;
})();
/* J25: UI.zip([[file name, text]]) = a real .zip. Same maker as the My Data page. */
UI.zip = function (F) { var E = new TextEncoder(), T = [], out = [], cd = [], off = 0, i, k, c; for (i = 0; i < 256; i++) { c = i; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[i] = c >>> 0; }
  var n2 = function (v) { return [v & 255, v >>> 8 & 255]; }, n4 = function (v) { return n2(v & 65535).concat(n2(v >>> 16)); };
  F.forEach(function (f) { var nm = E.encode(f[0]), b = E.encode(f[1]), r = 0xFFFFFFFF; b.forEach(function (x) { r = T[(r ^ x) & 255] ^ (r >>> 8); }); r = (r ^ 0xFFFFFFFF) >>> 0;
    var m = [].concat(n2(20), n2(0), n2(0), n2(0), n2(0x5D98), n4(r), n4(b.length), n4(b.length), n2(nm.length), n2(0));
    out.push(new Uint8Array(n4(0x04034b50).concat(m)), nm, b); cd.push(new Uint8Array(n4(0x02014b50).concat(n2(20), m, n2(0), n2(0), n2(0), n4(0), n4(off))), nm); off += 30 + nm.length + b.length; });
  var cs = cd.reduce(function (a, x) { return a + x.length; }, 0); return new Blob(out.concat(cd, [new Uint8Array(n4(0x06054b50).concat(n2(0), n2(0), n2(F.length), n2(F.length), n4(cs), n4(off), n2(0)))]), { type: 'application/zip' }); };
/* J25 I-020: sample video player. The prototype has no real recordings, so Play shows the title and steps of the guide, with play / pause, time and a seek bar. */
(function () {
  'use strict';
  var esc = UI.esc, IC = { play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>' }, tm = function (s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-vplay]'); if (!b) return; var box = b.closest('.video, .cc-video'); if (box) start(box, b); });
  function start(box, b) {
    var tl = box.querySelector('.video__t'), p = ((tl && tl.textContent) || b.dataset.vt || '1:00').split(':'), T = Math.max(5, +p[0] * 60 + +p[1]), t = 0, on = true, last = Date.now(), ti = (document.getElementById('popT') || {}).textContent || 'Video';
    var S = [ti].concat([].map.call((box.closest('.pop__body') || document).querySelectorAll('.ticks li'), function (l) { return l.textContent; })).concat(['The finished video will play here.']), cur = -1;
    box.classList.add('video', 'is-play'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Sample video: ' + ti);
    box.innerHTML = '<span class="vp__k">Sample video</span><p class="vp__s"></p><div class="vp__c"><button type="button" class="vp__b"></button><input type="range" class="vp__r" min="0" max="' + T + '" step="1" value="0" aria-label="Seek"><span class="vp__t"></span></div>';
    var s = box.querySelector('.vp__s'), pb = box.querySelector('.vp__b'), r = box.querySelector('.vp__r'), tt = box.querySelector('.vp__t');
    function btn() { pb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (on ? IC.pause : IC.play) + '</svg>'; pb.setAttribute('aria-label', on ? 'Pause' : t >= T ? 'Play again' : 'Play'); }
    function draw() { var i = Math.min(S.length - 1, Math.floor(t / T * S.length)); if (i !== cur) { cur = i; s.innerHTML = '<span>' + esc(S[i]) + '</span>'; s.className = 'vp__s' + (i ? '' : ' is-t'); } r.value = t; r.style.setProperty('--p', t / T * 100 + '%'); r.setAttribute('aria-valuetext', tm(t) + ' of ' + tm(T)); tt.textContent = tm(t) + ' / ' + tm(T); }
    var iv = setInterval(function () { var n = Date.now(); if (!document.body.contains(box) || document.getElementById('pop').hidden) { clearInterval(iv); return; } if (on) { t = Math.min(T, t + (n - last) / 1000); if (t >= T) { on = false; btn(); } draw(); } last = n; }, 250);
    pb.addEventListener('click', function () { if (t >= T) t = 0; on = !on; last = Date.now(); btn(); draw(); });
    r.addEventListener('input', function () { t = +r.value; draw(); btn(); });
    btn(); draw(); if (document.activeElement === document.body) pb.focus({ preventScroll: true }); }
})();

/* J27 M-215: tables fit their box: tighter spacing first, then (tablets, up to 1240px) the phone's card layout */
(function () {
  var STRIP = '.tabs__l,.secnav,.pillnav,.mvk,.obf__t';
  function hbar(s) {
    var b = s.nextElementSibling;
    if (!b || !b.classList.contains('hbar')) {
      b = document.createElement('div'); b.className = 'hbar'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = '<i></i>'; s.parentNode.insertBefore(b, s.nextSibling);
      var go = function (e) { var q = b.getBoundingClientRect(), t = b.firstChild.offsetWidth; s.scrollLeft = (e.clientX - q.left - t / 2) / (q.width - t) * (s.scrollWidth - s.clientWidth); };
      b.addEventListener('pointerdown', function (e) { b.setPointerCapture(e.pointerId); go(e); });
      b.addEventListener('pointermove', function (e) { if (b.hasPointerCapture(e.pointerId)) go(e); });
      s.addEventListener('scroll', function () { place(s, b); }, { passive: true });
    }
    place(s, b);
  }
  function place(s, b) { var k = s.clientWidth / s.scrollWidth, m = s.scrollWidth - s.clientWidth; b.firstChild.style.width = k * 100 + '%'; b.firstChild.style.left = (m > 0 ? s.scrollLeft / m : 0) * (1 - k) * 100 + '%'; }
  /* J56 C-116: a short last column keeps to its content, so the space after it equals the space before the first column */
  function ends(s, over) {
    var t = s.querySelector('.tbl'), r = t && t.tBodies[0] ? [].filter.call(t.tBodies[0].rows, function (x) { return x.cells.length > 1; }) : [];
    if (!r.length || r.some(function (x) { var c = x.cells[x.cells.length - 1]; return c.classList.contains('tbl__acts') || c.querySelector('.prog,img'); })) return;
    s.classList.add('is-end'); if (over() || r[0].cells[r[0].cells.length - 1].offsetWidth > 340) s.classList.remove('is-end');
  }
  /* J67 VTH-077: the hint inside a search box is never cut: the box gets wider first, then the hint a little smaller */
  var PHC = document.createElement('canvas').getContext('2d');
  function hints() {
    [].forEach.call(document.querySelectorAll('input[placeholder]'), function (i) {
      if (!i.offsetParent || !i.placeholder) return; var l = i.closest('.tbar__s:not(.msel__s)'), st, need, has = function () { return i.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight); };
      if (l) l.style.minWidth = ''; i.style.removeProperty('--phs'); st = getComputedStyle(i); PHC.font = st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily; need = PHC.measureText(i.placeholder).width + 2;
      if (l && need > has()) l.style.minWidth = Math.min(l.parentNode.clientWidth, Math.ceil(l.offsetWidth + need - has())) + 'px';
      if (need > has()) i.style.setProperty('--phs', Math.max(.78, Math.floor(has() / need * 100) / 100) + 'em');
    });
  }
  /* J72 C-150: the option picked in a filter is never cut: the filter gets wider first (its bar wraps), then the text a little smaller */
  function picks() {
    [].forEach.call(document.querySelectorAll('#view select'), function (s) {
      if (!s.offsetParent || s.multiple || !s.selectedOptions[0]) return; var l = s.closest('.obcard') ? null : s.closest('.tbar>.tbar__f'), st, need, has = function () { return s.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight); };
      if (l) { l.style.minWidth = ''; s.style.minWidth = ''; s.style.maxWidth = ''; } s.style.fontSize = ''; st = getComputedStyle(s); if (has() < 40) return;
      PHC.font = st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily; need = PHC.measureText(s.selectedOptions[0].text).width + 3;
      if (l && need > has()) { var w = Math.min(l.parentNode.clientWidth, Math.ceil(s.offsetWidth + need - has())) + 'px'; l.style.minWidth = w; s.style.maxWidth = 'none'; s.style.minWidth = w; }
      if (need > has()) s.style.fontSize = Math.max(.8, Math.floor(has() / need * 100) / 100) * parseFloat(st.fontSize) + 'px';
    });
  }
  document.addEventListener('change', function (e) { if (e.target.matches && e.target.matches('#view select')) setTimeout(picks, 0); });
  function fit() {
    document.dispatchEvent(new Event('lmsfit'));
    var w = window.innerWidth; hints(); picks();
    [].forEach.call(document.querySelectorAll('.row2--stk>:last-child'), function (e) { e.style.top = Math.min(88, window.innerHeight - e.offsetHeight - 24) + 'px'; }); /* J59 I-134: the short column stays in view */
    [].forEach.call(document.querySelectorAll('.tscroll'), function (s) {
      var x = s.scrollLeft; s.classList.remove('is-tight', 'is-cards', 'is-scroll', 'is-wrap', 'is-end'); s.classList.toggle('is-narrow', w > 1024 && s.clientWidth > 0 && s.clientWidth < 440); /* J58 S-197: a narrow list shows one card per row */
      if (w < 760 || !s.offsetParent || !s.querySelector('.tbl')) return;
      [].forEach.call(s.querySelectorAll('td:not(.nw)'), function (d) { if (!d.children.length && /^\d{1,2} [A-Z][a-z]{2,3} \d{4}/.test(d.textContent) && d.textContent.length < 24) d.classList.add('nw'); }); /* dates stay on one line */
      var over = function () { return s.scrollWidth > s.clientWidth + 1; };
      /* M-221: the purchase log and background process on tablets keep every value on one line and scrolls, with a bar that always shows (iPad hides its own) */
      if (w <= 1240 && s.closest('[data-table="plog"],[data-table="tjl"]')) { s.classList.add('is-scroll'); s.scrollLeft = x; if (over()) hbar(s); return; }
      if (!over()) { ends(s, over); return; }
      if (w <= 1024 && s.querySelector('td[data-l]')) { s.classList.add('is-cards'); return; } /* J47 M-246: tablets up to 1024px show cards, never a squeezed table */
      s.classList.add('is-tight');
      if (over() && w > 1240) s.classList.add('is-wrap'); /* no room: dates may wrap, never hide behind the icons */
      if (over() && w <= 1365 && s.querySelector('td[data-l]')) { s.classList.remove('is-tight'); s.classList.add('is-cards'); }
      if (!s.classList.contains('is-cards') && !over()) ends(s, over);
    });
    /* J56 C-114: tab rows stay on one line; when they do not fit they slide sideways, with a bar that always shows */
    [].forEach.call(document.querySelectorAll(STRIP), function (s) { /* J57 C-122: pills, tabs on phones and the tab-like buttons too */
      s.classList.remove('is-snug', 'is-snug2'); var o = function () { return s.offsetParent && s.scrollWidth > s.clientWidth + 1; }, n = s.nextElementSibling;
      if (o() && w >= 760) s.classList.add('is-snug'); if (o() && w >= 1180) { s.classList.add('is-snug2'); if (o()) s.classList.remove('is-snug2'); } /* J67 Sub VTH-054: no tab name cut on small laptops */
      if (o()) hbar(s); else if (n && n.classList.contains('hbar')) n.remove();
    });
    [].forEach.call(document.querySelectorAll(STRIP), function (s) { var a = s.querySelector('[aria-selected=true],[aria-current],[aria-pressed=true],.is-on'), k = a && a.textContent + w; if (!a || s.dataset.at === k || !s.offsetParent) return; s.dataset.at = k; var q = a.getBoundingClientRect(), r = s.getBoundingClientRect(); if (q.left < r.left) s.scrollLeft -= r.left - q.left + 24; else if (q.right > r.right) s.scrollLeft += Math.min(q.right - r.right + 24, q.left - r.left); }); /* the chosen tab is always in view */
  }
  function start() {
    var t; fit();
    new MutationObserver(function (m) { if (m.some(function (x) { return x.addedNodes.length; })) fit(); }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', function () { cancelAnimationFrame(t); t = requestAnimationFrame(fit); });
    document.addEventListener('click', function () { requestAnimationFrame(fit); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

/* J58 C-131: our own calendar for date and month boxes, with a clear edge and shadow (the browser's own one cannot be styled). Chrome and Edge with a mouse only; phones, tablets, Safari and Firefox keep theirs. */
(function () {
  'use strict';
  if (!navigator.userAgentData || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  document.documentElement.classList.add('has-cal');
  var M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], box, inp, y, m, cur;
  function p2(n) { return ('0' + n).slice(-2); }
  function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function off(v) { return (inp.min && v < inp.min) || (inp.max && v > inp.max); }
  function close(back) { if (!box) return; box.remove(); box = null; inp.classList.remove('is-cal'); if (back) inp.focus({ preventScroll: true }); }
  function set(v) { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); close(true); }
  function draw(foc) {
    var mon = inp.type === 'month', now = iso(new Date()), h = '', v, i, d;
    if (mon) { for (i = 0; i < 12; i++) { v = y + '-' + p2(i + 1); h += b(v, M[i].slice(0, 3), M[i] + ' ' + y, now.slice(0, 7)); } }
    else { ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].forEach(function (x) { h += '<span class="dcal__w" aria-hidden="true">' + x + '</span>'; });
      d = new Date(y, m, 1); d.setDate(1 - (d.getDay() + 6) % 7);
      for (i = 0; i < 42; i++) { h += b(iso(d), d.getDate(), d.getDate() + ' ' + M[d.getMonth()] + ' ' + d.getFullYear(), now, d.getMonth() !== m); d.setDate(d.getDate() + 1); } }
    var today = mon ? now.slice(0, 7) : now;
    box.innerHTML = '<div class="dcal__h"><button type="button" data-cal="-1" aria-label="Previous ' + (mon ? 'year' : 'month') + '">‹</button><b aria-live="polite">' + (mon ? y : M[m] + ' ' + y) + '</b><button type="button" data-cal="1" aria-label="Next ' + (mon ? 'year' : 'month') + '">›</button></div><div class="dcal__g' + (mon ? ' dcal__g--m' : '') + '">' + h + '</div><div class="dcal__f">' + (inp.required ? '<span></span>' : '<button type="button" data-calv="">Clear</button>') + '<button type="button" data-calv="' + today + '"' + (off(today) ? ' disabled' : '') + '>' + (mon ? 'This month' : 'Today') + '</button></div>';
    if (foc) { var f = box.querySelector('[data-calv="' + cur + '"]'); if (f) f.focus({ preventScroll: true }); }
  }
  function b(v, t, l, now, out) { return '<button type="button" data-calv="' + v + '" aria-label="' + l + '"' + (v === inp.value ? ' aria-pressed="true"' : '') + (off(v) ? ' disabled' : '') + ' class="' + (out ? 'is-out' : '') + (v === now ? ' is-now' : '') + '">' + t + '</button>'; }
  function open(el) {
    if (box) { var same = inp === el; close(same); if (same) return; }
    inp = el; cur = el.value || iso(new Date()).slice(0, el.type === 'month' ? 7 : 10); if (el.max && cur > el.max) cur = el.max; if (el.min && cur < el.min) cur = el.min;
    y = +cur.slice(0, 4); m = +cur.slice(5, 7) - 1;
    box = document.createElement('div'); box.className = 'dcal'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', el.type === 'month' ? 'Choose a month' : 'Choose a date'); document.body.appendChild(box); el.classList.add('is-cal'); draw(true);
    var r = el.getBoundingClientRect(), H = box.offsetHeight, W = box.offsetWidth;
    box.style.left = Math.max(8, Math.min(r.left, document.documentElement.clientWidth - W - 8)) + 'px';
    box.style.top = (r.bottom + 6 + H > innerHeight && r.top - H - 6 > 0 ? r.top - H - 6 : Math.min(r.bottom + 6, innerHeight - H - 8)) + 'px';
  }
  function is(t) { return t && t.matches && t.matches('input[type=date],input[type=month]') && !t.disabled && !t.readOnly; }
  document.addEventListener('click', function (e) {
    var t = e.target, c;
    if (is(t)) { if (e.clientX > t.getBoundingClientRect().right - 44) { e.preventDefault(); open(t); } else if (box) close(); return; }
    if (!box) return;
    if (!box.contains(t)) { close(); return; }
    e.stopPropagation();
    if ((c = t.closest('[data-cal]'))) { var n = +c.dataset.cal; if (inp.type === 'month') y += n; else { m += n; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } } draw(); box.querySelector('[data-cal="' + n + '"]').focus(); return; }
    if ((c = t.closest('[data-calv]'))) set(c.dataset.calv);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (is(e.target) && (e.key === ' ' || e.key === 'F4' || (e.altKey && e.key === 'ArrowDown'))) { e.preventDefault(); open(e.target); return; }
    if (!box) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); return; }
    if (!box.contains(e.target)) return;
    if (e.key === 'Tab') { var a = [].slice.call(box.querySelectorAll('button:not(:disabled)')), i = a.indexOf(e.target); if ((e.shiftKey && i === 0) || (!e.shiftKey && i === a.length - 1)) { e.preventDefault(); a[e.shiftKey ? a.length - 1 : 0].focus(); } e.stopPropagation(); return; }
    var mon = inp.type === 'month', s = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: mon ? -3 : -7, ArrowDown: mon ? 3 : 7 }[e.key], v = e.target.dataset.calv; if (!s || !v || e.target.closest('.dcal__f')) return;
    e.preventDefault(); var d = mon ? new Date(+v.slice(0, 4), +v.slice(5, 7) - 1 + s, 1) : new Date(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8) + s), n = iso(d).slice(0, mon ? 7 : 10); if (off(n)) return;
    cur = n; y = d.getFullYear(); m = d.getMonth(); draw(true);
  }, true);
  window.addEventListener('scroll', function (e) { if (box && !box.contains(e.target)) close(); }, true);
  window.addEventListener('resize', function () { close(); });
})();
/* J59 I-115: a list inside a pop-up opens within the pop-up, so its bottom edge stays whole */
(function () {
  function room(e) {
    var s = e.target.closest && e.target.closest('.pop__box select'); if (!s || s.multiple) return;
    var b = s.closest('.pop__box').getBoundingClientRect(), r = s.getBoundingClientRect(), d = b.bottom - r.bottom - 22, u = r.top - b.top - 22, up = d < 170 && u > d;
    s.classList.toggle('is-up', up); s.style.setProperty('--pk', Math.max(150, Math.min(320, up ? u : d)) + 'px');
  }
  document.addEventListener('pointerdown', room, true); document.addEventListener('focusin', room); document.addEventListener('keydown', room, true);
})();

/* J82 C-217: Town, Region and job title use the portal's own list in place of the browser's, which looks different on every device. Anything can still be typed. */
(function () {
  'use strict';
  var box, inp, cur = -1, quiet = 0, esc = UI.esc;
  function opts() { var l = document.getElementById(inp.dataset.cb); return l ? [].map.call(l.options, function (o) { return o.value; }) : []; }
  function shut() { if (!box) return; box.remove(); box = null; cur = -1; if (inp) { inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); } }
  function place() { var r = inp.getBoundingClientRect(), dn = innerHeight - r.bottom - 12, up = r.top - 12, top = dn < 180 && up > dn; box.style.left = r.left + 'px'; box.style.width = r.width + 'px'; box.style.maxHeight = Math.min(264, Math.max(96, top ? up : dn)) + 'px'; box.style.top = top ? 'auto' : r.bottom + 6 + 'px'; box.style.bottom = top ? innerHeight - r.top + 6 + 'px' : 'auto'; }
  function show(all) { var q = inp.value.trim().toLowerCase(), l = opts(), m = all || !q ? l : l.filter(function (o) { return o.toLowerCase().indexOf(q) > -1; }); if (!l.length) { shut(); return; }
    if (!box) { box = document.createElement('div'); box.className = 'cbx'; box.id = 'cbxL'; box.setAttribute('role', 'listbox'); box.setAttribute('aria-label', 'Suggestions'); document.body.appendChild(box); box.addEventListener('mousedown', function (e) { e.preventDefault(); }); box.addEventListener('click', function (e) { var o = e.target.closest('[role=option]'); if (o) pick(o.dataset.v); }); }
    cur = -1; box.innerHTML = m.length ? m.map(function (o, i) { return '<div role="option" id="cbxO' + i + '" data-v="' + esc(o) + '" aria-selected="' + (o === inp.value) + '">' + esc(o) + '</div>'; }).join('') : '<p>No match in the list. You can keep what you typed.</p>';
    inp.setAttribute('aria-expanded', 'true'); inp.setAttribute('aria-controls', 'cbxL'); place(); var s = box.querySelector('[aria-selected=true]'); if (s) box.scrollTop = s.offsetTop - 60; }
  function pick(v) { quiet = 1; inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); quiet = 0; shut(); }
  function move(s) { var o = box.querySelectorAll('[role=option]'); if (!o.length) return; if (o[cur]) o[cur].classList.remove('is-on'); cur = (cur + s + o.length) % o.length; o[cur].classList.add('is-on'); o[cur].scrollIntoView({ block: 'nearest' }); inp.setAttribute('aria-activedescendant', o[cur].id); }
  document.addEventListener('focusin', function (e) { var t = e.target; if (inp && t !== inp) shut(); if (!t.matches || !t.matches('input[list], input[data-cb]')) return; inp = t; if (t.hasAttribute('list')) { t.dataset.cb = t.getAttribute('list'); t.removeAttribute('list'); t.setAttribute('role', 'combobox'); t.setAttribute('aria-autocomplete', 'list'); t.setAttribute('aria-expanded', 'false'); t.setAttribute('autocomplete', 'off'); } }, true);
  document.addEventListener('focusout', function (e) { if (e.target === inp) shut(); });
  document.addEventListener('click', function (e) { var t = e.target; if (t.matches && t.matches('input[data-cb]') && t === document.activeElement) { if (box) shut(); else show(1); } });
  document.addEventListener('input', function (e) { if (!quiet && e.target === inp && inp.dataset.cb) show(); });
  document.addEventListener('keydown', function (e) { if (e.target !== inp || !inp.dataset.cb) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!box) show(1); if (box) move(e.key === 'ArrowDown' ? 1 : -1); }
    else if (box && e.key === 'Enter' && cur > -1) { e.preventDefault(); pick(box.querySelectorAll('[role=option]')[cur].dataset.v); }
    else if (box && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); } }, true);
  addEventListener('scroll', function (e) { if (box && e.target !== box) place(); }, true); addEventListener('resize', function () { if (box) place(); });
})();
