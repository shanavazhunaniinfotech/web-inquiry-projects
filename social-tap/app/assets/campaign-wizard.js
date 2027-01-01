/* Social Tap · Create Campaign wizard, screens 00–08 (Neil's "Create Campaign" brief, 9 Dec).
   One campaign record (campaign-store.js) for all three routes. Autosaves after every change; Save & exit resumes
   from the last completed step. AI parts are editable drafts and are only treated as approved once the brand confirms. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var toast = function (m, warn) { if (window.stToast) window.stToast(m, warn); };
  var IMG = '../../../img/';
  var Q = new URLSearchParams(location.search);
  var S = window.stCamp;

  // ---------------------------------------------------------------- content from Neil's brief
  var BRAND = { name: 'Grind & Co.', what: 'Independent coffee shop and brunch café', where: 'Northern Quarter, Manchester', approved: 'Brand profile approved 3 Dec' };
  var GOALS = [['Get more customers', 'storefront'], ['Increase online sales', 'shopping-cart'], ['Build brand awareness', 'megaphone'], ['Promote a product or service', 'tag'], ['Promote an event', 'calendar-star'], ['Generate enquiries', 'chat-circle-text'], ['Grow my social following', 'users-three'], ['Create content', 'camera'], ['Reach new communities', 'globe-hemisphere-west']];
  var STRAT = [
    ['objective', 'Objective', 'target', ['Increase weekday visits to Grind & Co. and awareness of the new menu.', 'Bring new local customers in Monday to Thursday to try the new menu.', 'Make the new menu the reason people choose Grind & Co. on weekdays.'], 'From your goal: more people visiting during the week, and the new menu.'],
    ['audience', 'Audience', 'users-three', ['Local residents, food lovers, families and nearby professionals.', 'Northern Quarter office workers, students and coffee lovers.', 'Families and food lovers within a short trip of the café.'], 'Your brand profile lists coffee lovers, families and people who work nearby.'],
    ['geo', 'Geographic reach', 'map-pin', ['Manchester and surrounding areas, e.g. 10 miles.', 'Manchester city centre and the Northern Quarter, about 3 miles.', 'Greater Manchester, about 15 miles.'], 'People need to be able to visit, so we kept it local to your café.'],
    ['platforms', 'Platforms', 'device-mobile', ['Instagram, Facebook and TikTok.', 'Instagram and TikTok.', 'Instagram and Facebook.'], 'Where local food lovers and families spend the most time.'],
    ['duration', 'Duration', 'calendar-blank', ['Four weeks, proposed.', 'Two weeks, proposed.', 'Six weeks, proposed.'], 'Long enough for several visits and posts, short enough to keep it fresh.'],
    ['partnerships', 'Partnerships', 'handshake', ['Local people who can visit and share authentic experiences.', 'A mix of local everyday people and two experienced food creators.', 'Regular customers who already love the café, plus a few local creators.'], 'Honest local experiences drive visits better than big follower counts.']
  ];
  var HELP = [
    ['share', 'Share existing content', 'Share approved brand videos, posts or promotions.', 'share-network'],
    ['create', 'Create content for me', 'Produce content for the business to use without requiring posting.', 'camera'],
    ['createshare', 'Create and share content', 'Create original content and publish on agreed social accounts.', 'film-strip'],
    ['experience', 'Experience my business', 'Visit or try a product/service and share an honest experience.', 'coffee'],
    ['promote', 'Promote my products', 'Showcase or demonstrate products to relevant people.', 'package'],
    ['ambassador', 'Brand ambassador', 'Build an ongoing relationship.', 'medal']
  ];
  var HELP_AI = ['experience', 'createshare'];
  var FORMATS = [
    ['experience', 'Experience and review videos', 'Authentic visit or product experience.', 'post12.jpg', '"First sip of the new menu": arrive, order, an honest first taste and what they\'d come back for.', 'Instagram Reel or TikTok', '30–60 seconds', 1],
    ['unboxing', 'Unboxing and demonstrations', 'Show a product and how it works.', 'post4.jpg', 'Open the takeaway gift box and show what\'s inside.', 'Instagram Reel', '30–45 seconds', 1],
    ['lifestyle', 'Lifestyle photography', 'Natural images of the product or service.', 'feed6.jpg', 'Natural-light photos of drinks and cakes on the window bar.', 'Instagram post', '3–5 photos', 1],
    ['promo', 'Promotional posts', 'Brand-approved graphics or short posts.', 'post3.jpg', 'Share the new menu graphic with one personal line.', 'Instagram Story or Facebook post', '1 post', 2],
    ['personal', 'Personal recommendations', 'Honest opinions and personal experiences.', 'hm-c-main.jpg', '"Where I\'d take a friend this week, and what to order."', 'Instagram Stories', '3 frames', 3],
    ['event', 'Event coverage', 'Content from an event or local activity.', 'hw-main.jpg', 'Stories from the menu launch evening.', 'Instagram Stories', '5–8 frames', 1],
    ['howto', 'How-to videos', 'Practical tutorials and explanations.', 'post6.jpg', '"How to order the perfect flat white", filmed at the counter.', 'TikTok', '30–60 seconds', 1],
    ['bts', 'Behind the scenes', 'Show the people and process behind a business.', 'hero-b2.jpg', 'Meet the baristas and see the new beans being roasted.', 'Instagram Reel', '30–60 seconds', 1]
  ];
  var FORMAT_AI = { experience: 'Visits plus an honest first taste is the most direct way to get people through the door.', personal: 'Stories from people locals trust feel like a friend\'s tip.', bts: 'Shows the people behind the new menu and builds warmth.' };
  // town, distance, followers and collaborations are the same as in Find my people (QA B-226)
  var PEOPLE = [
    { id: 'sarah', n: 'Sarah M.', img: 'ds-sarah.jpg', area: 'Manchester, 2 miles away', niche: 'Food and lifestyle', tags: ['Food', 'Coffee', 'Friends & family'], fans: [['Instagram', 12.4], ['TikTok', 8.2], ['YouTube', 2.9]], exp: 'Experienced creators', rating: 4.8, collabs: 14, eng: true, port: true, avail: true },
    { id: 'aisha', n: 'Aisha K.', img: 'ds-aisha.jpg', area: 'Manchester, 4 miles away', niche: 'Family-friendly food, days out and local events', tags: ['Food', 'Parenting', 'Local events', 'Friends & family'], fans: [['Instagram', 4.5], ['TikTok', 3.6], ['Facebook', 2]], exp: 'Experienced creators', rating: 4.9, collabs: 9, eng: true, port: true, avail: true },
    { id: 'jamest', n: 'James T.', img: 'ds-james-t.jpg', area: 'Stockport, 7 miles away', niche: 'Barista and home coffee', tags: ['Coffee', 'Food'], fans: [['Instagram', 5.1], ['YouTube', 3.9]], exp: 'Everyday people', rating: 4.7, collabs: 7, eng: false, port: true, avail: true },
    { id: 'amy', n: 'Amy L.', img: 'ds-amy.jpg', area: 'Salford, 4 miles away', niche: 'Mum of two, family weekends', tags: ['Parenting', 'Friends & family', 'Food'], fans: [['Instagram', 9.6], ['Facebook', 5.1]], exp: 'Experienced creators', rating: 4.9, collabs: 12, eng: true, port: false, avail: true },
    { id: 'chloe', n: 'Chloe B.', img: 'ds-chloe.jpg', area: 'Manchester, 8 miles away', niche: 'Wellbeing and healthy brunches', tags: ['Food', 'Fitness'], fans: [['Instagram', 28.7], ['TikTok', 18.1], ['YouTube', 6.4]], exp: 'Professional influencers', rating: 5, collabs: 31, eng: true, port: true, avail: true },
    { id: 'daniel', n: 'Daniel F.', img: 'ds-daniel.jpg', area: 'Manchester, 4 miles away', niche: 'Local venues, food markets and culture nights', tags: ['Local events', 'Food'], fans: [['Instagram', 6.3], ['Facebook', 4.9], ['TikTok', 3.2]], exp: 'Experienced creators', rating: 4.8, collabs: 11, eng: true, port: true, avail: false },
    { id: 'jamesr', n: 'James R.', img: 'ds-james-r.jpg', area: 'Salford, 3 miles away', niche: 'Coffee and morning runs', tags: ['Coffee', 'Fitness', 'Food'], fans: [['Instagram', 6.8], ['YouTube', 3.1], ['Facebook', 1.2]], exp: 'Everyday people', rating: 4.6, collabs: 6, eng: true, port: true, avail: true },
    { id: 'matt', n: 'Matt H.', img: 'ds-matt.jpg', area: 'Sale, 6 miles away', niche: 'Fitness and healthy eating', tags: ['Fitness', 'Food'], fans: [['TikTok', 14], ['YouTube', 8]], exp: 'Experienced creators', rating: 4.5, collabs: 12, eng: true, port: true, avail: true }
  ];
  PEOPLE.forEach(function (p) { p.pf = p.fans.map(function (f) { return f[0]; }); p.fol = Math.round(p.fans.reduce(function (t, f) { return t + f[1]; }, 0) * 10) / 10; p.fanTxt = p.fans.map(function (f) { return f[0] + ' ' + (f[1] % 1 ? f[1] : f[1] + (f[1] < 10 ? '.0' : '')) + 'k'; }).join(' · '); });
  var FG = {
    reach: ['Local', 'Regional', 'National', 'International'],
    interests: ['Food', 'Coffee', 'Fashion', 'Fitness', 'Parenting', 'Technology', 'Students', 'Local events', 'Friends & family', 'Pets', 'Niche communities'],
    platforms: ['Facebook', 'Instagram', 'TikTok', 'YouTube', 'Other supported channels'],
    exp: ['Everyday people', 'Experienced creators', 'Professional influencers'],
    size: ['No minimum', 'Small (under 5k)', 'Medium (5k–50k)', 'Large (50k+)'],
    evidence: [['eng', 'Engagement data available'], ['port', 'Has a portfolio'], ['rating', 'Has ratings'], ['collabs', 'Completed collaborations'], ['avail', 'Available for my dates']]
  };
  // the creative brief: 8 sections; [key, label, missing-if-empty]
  var BRIEF = [
    ['identity', 'Campaign identity', 'identification-card', [['title', 'Title'], ['intro', 'Brand introduction'], ['objective', 'Objective'], ['products', 'Products and services']]],
    ['messages', 'Audience and messages', 'chat-centered-text', [['audience', 'Target audience'], ['keymsg', 'Key messages'], ['ideas', 'Creative ideas'], ['cta', 'Call to action']]],
    ['deliverables', 'Deliverables', 'list-checks', [['deliv', 'Format and quantities'], ['duration', 'Duration'], ['channels', 'Channels'], ['posting', 'Posting requirements'], ['restrict', 'Restrictions']]],
    ['assets', 'Brand assets', 'images', [['assetsTxt', 'Approved logo, imagery, colours and references']]],
    ['commercial', 'Commercial terms', 'currency-gbp', [['rights', 'Usage rights', 1], ['rightsDur', 'Usage duration and channels', 1], ['revisions', 'Revisions', 1], ['costs', 'Costs', 1], ['milestones', 'Payment milestones', 1]]],
    ['logistics', 'Logistics', 'truck', [['delivery', 'Product delivery or collection'], ['visit', 'Visit details'], ['dates', 'Dates and deadlines']]],
    ['compliance', 'Compliance and success', 'shield-check', [['disclosure', 'Advertising disclosure'], ['permissions', 'Permissions'], ['claims', 'Claims'], ['metrics', 'Success metrics']]],
    ['creative', 'Creative assistance (optional)', 'magic-wand', [['scripts', 'Scripts or storyboards'], ['captions', 'Captions'], ['hashtags', 'Hashtags'], ['inspiration', 'Visual inspiration']]]
  ];
  var SECDESC = {
    identity: 'Title, brand introduction, objective, products and services.',
    messages: 'Target audience, key messages, creative ideas, call to action.',
    deliverables: 'Format, quantities, duration, channels, posting requirements and restrictions.',
    assets: 'Approved logo, imagery, colours and references.',
    commercial: 'Usage rights, duration, channels, revisions, costs and payment milestones.',
    logistics: 'Product delivery or collection, visit details, dates and deadlines.',
    compliance: 'Advertising disclosure, permissions, claims and success metrics.',
    creative: 'Optional scripts, storyboards, captions, hashtags and visual inspiration.'
  };
  var STEP_LABEL = ['Get started', 'Your goals', 'AI strategy', 'How people help', 'Content', 'Your people', 'Budget', 'Creative brief', 'Ready'];

  // ---------------------------------------------------------------- the record
  var R = null, cur = 0, saveT = 0;
  function money(n) { return '£' + Math.round(+n || 0).toLocaleString('en-GB'); }
  function persisted() { return R && S.get(R.id); }
  function syncCheck() {
    // campaign-check.js reads these on Publish
    var b = R.brief || {}, v = function (k) { return (b[k] && b[k].v) || ''; };
    $('#cn-name').value = v('title') || R.title || '';
    $('#cn-desc').value = [v('intro'), v('objective'), v('products')].join('\n');
    $('#cn-msg').value = [v('keymsg'), v('ideas'), v('cta'), v('claims')].join('\n');
    $('#cn-do').value = [v('scripts'), v('captions'), v('hashtags')].join('\n');
    $('#cn-dont').value = v('restrict');
  }
  function save(now) {
    clearTimeout(saveT);
    var run = function () {
      var sx = $('#sxc'); if (sx && !sx.hidden) return;   // the sales steps keep their own record; no empty draft here (QA B-253)
      R.at = cur; R.title = (R.brief.title && R.brief.title.v) || R.title;
      S.save(R); syncCheck();
      if (Q.get('from') === 'website') try { sessionStorage.removeItem('st-web-brief'); } catch (e) { /* private mode */ }
      if (!/[?&]c=/.test(location.search)) history.replaceState(null, '', '?c=' + R.id + location.hash);
      var d = new Date();
      $('#cw-saved').innerHTML = '<i class="ph-bold ph-check-circle"></i>Autosaved · ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
      $('#cw-crumb').textContent = R.title || 'New campaign';
    };
    if (now) run(); else saveT = setTimeout(run, 350);
  }

  function editSeed(sd) { // a campaign that is already running opens with its own details, every step open (QA B-116)
    R = S.blank('ai'); R.id = sd.id; R.title = sd.title; R.text = sd.desc; R.status = sd.status; R.editing = true; R.vis = 'publish';
    aiFill(); R.brief.title = { v: sd.title }; R.brief.objective = { v: sd.desc };
    R.brief.rightsDur = { v: '12 months on Grind & Co.\'s own social channels (Instagram, Facebook and TikTok). Ads need separate agreement.' }; R.brief.milestones = { v: 'Paid in full when you approve the content. The money is held safely by Social Tap from when you both accept the work order.' }; // agreed when it went live
    if (/^Ends/.test(sd.when || '')) R.brief.dates = { v: 'Content is due before the campaign ends on ' + sd.when.replace('Ends ', '') + (/Jan/.test(sd.when) ? ' 2027.' : ' 2026.'), ok: false };
    R.budget = sd.spend ? { mode: 'budget', total: sd.spend } : R.budget;
    STRAT.forEach(function (p) { (R.strategy[p[0]] || {}).ok = true; });
    R.briefOk = {}; BRIEF.forEach(function (b) { R.briefOk[b[0]] = true; b[3].forEach(function (f) { if (R.brief[f[0]]) R.brief[f[0]].ok = true; }); });
    R.approved = true; R.claimsOk = true; R.at = 7; R.reached = 8;
  }
  function load() {
    var id = Q.get('c');
    if (id && S.get(id)) { R = S.get(id); return; }
    if (id && S.seeds[id] && S.seeds[id].status !== 'draft' && S.find(id)) { editSeed(S.seeds[id]); return; }
    if (id && S.seeds[id] && S.seeds[id].status === 'draft') { // a draft listed in My campaigns
      var sd = S.seeds[id]; R = S.blank('ai'); R.id = id; R.title = sd.title; R.text = sd.desc; R.at = 1; R.reached = 1; return;
    }
    R = S.blank('ai');
    if (Q.get('route') === 'ai') { R.at = 1; R.reached = 1; }   // "Create with AI" opens the AI step (QA B-100)
    if (Q.get('q')) { R.text = Q.get('q'); R.route = 'ai'; R.at = 1; R.reached = 1; }
    if (Q.get('from') === 'website') { // the brief written on the home page, kept through login (QA W-111)
      var wb = ''; try { wb = sessionStorage.getItem('st-web-brief') || ''; } catch (e) { wb = ''; }
      if (wb) { R.text = wb; R.route = 'ai'; R.at = 1; R.reached = 1; }
    }
    else if (Q.get('from') === 'signup') fromSignup();
    else if (Q.get('from')) followUp(Q.get('from'));
  }
  function fromSignup() { // the brand sign-up step 7 "First campaign" hands its campaign to this flow
    var c = null; try { c = JSON.parse(localStorage.getItem('st-signup-camp') || 'null'); } catch (e) { c = null; }
    if (!c) return;
    R.route = 'ai'; R.text = c.desc || ''; R.title = c.title || '';
    aiFill(); R.brief.title = { v: c.title || R.title, ok: false };
    if (c.reward) R.brief.costs = { v: c.reward + ' per person (from your sign-up).', ok: false, edited: true };
    if (c.del) R.brief.deliv = { v: c.del, ok: false, edited: true };
    if (c.broadcast === false) R.vis = 'find';
    R.at = 2; R.reached = 2;
  }
  function followUp(from) {
    var f = S.find(from); if (!f) return;
    R.route = 'ai'; R.title = 'Follow-up: ' + f.title; R.text = 'A follow-up to "' + f.title + '". Build on what worked best and reach new people nearby.';
    R.goals = ['Get more customers', 'Reach new communities']; R.at = 1; R.reached = 1;
  }

  // ---------------------------------------------------------------- AI drafting (prototype: canned, from Neil's example)
  function parseBudget(t) { t = String(t || ''); var m = t.match(/£\s?([\d,]+(?:\.\d+)?)\s?(k\b)?/i) || t.match(/\b([\d,]+(?:\.\d+)?)()\s?(?:pounds|gbp|quid)\b/i); return m ? Math.round(+m[1].replace(/,/g, '') * (m[2] ? 1000 : 1)) : 0; }
  var WHO = [[/\bdog/i, 'dog owners', 'Pets'], [/\bcat (owner|lover)/i, 'cat owners', 'Pets'], [/\bstudent/i, 'students', 'Students'], [/\b(parent|mum|dad)s?\b/i, 'parents', 'Parenting'], [/\bfamil/i, 'families', 'Parenting'], [/\brunners?\b/i, 'runners', 'Fitness'], [/\b(gym|fitness)/i, 'gym-goers', 'Fitness'], [/\bvegans?\b/i, 'vegans', 'Food'], [/\bvegetarians?\b/i, 'vegetarians', 'Food'], [/\b(office|remote) workers?\b/i, 'office workers', ''], [/\bprofessionals\b/i, 'professionals', ''], [/\bfreelancers?\b/i, 'freelancers', ''], [/\btourists?\b/i, 'tourists', ''], [/\bcoffee (lover|fan|drinker)/i, 'coffee lovers', 'Coffee'], [/\b(food (lover|fan)|foodie)/i, 'food lovers', 'Food'], [/\bcyclists?\b/i, 'cyclists', 'Fitness'], [/\bcouples\b/i, 'couples', ''], [/\bgamers?\b/i, 'gamers', 'Technology'], [/\b(retired|older|pensioners?|over 60)/i, 'older people', ''], [/\b(young people|teenagers|gen z)\b/i, 'young people', 'Students']];
  var TOWNS = 'Manchester|Salford|Stockport|Bolton|Oldham|Rochdale|Bury|Wigan|Altrincham|Didsbury|Chorlton|Ancoats|Leeds|Bradford|Sheffield|York|Hull|Liverpool|Chester|Warrington|Preston|Blackpool|Lancaster|Birmingham|Coventry|Wolverhampton|Nottingham|Leicester|Derby|Stoke|London|Brighton|Bristol|Cardiff|Swansea|Oxford|Cambridge|Norwich|Southampton|Portsmouth|Plymouth|Exeter|Newcastle|Sunderland|Durham|Edinburgh|Glasgow|Aberdeen|Dundee|Belfast';
  var MONTHS = 'January February March April May June July August September October November December'.split(' ');
  function facts() {
    var t = String(R.text || '').replace(/"[^"]*"/g, ' '), f = { who: '', place: '', when: '', month: '', tags: [], menu: /\bmenu\b/i.test(t) || !t.trim() }, m;
    var hits = WHO.filter(function (w) { return w[0].test(t); }).slice(0, 2);
    if (hits.length) { f.who = hits.map(function (w) { return w[1]; }).join(' and '); f.tags = hits.map(function (w) { return w[2]; }).filter(Boolean); }
    else if ((m = t.match(/\b(?:more|attract|reach|target|invite|bring)\s+((?:[a-z'-]+\s){0,2}(?:owners|lovers|fans|workers|drivers|residents|locals|members|teachers|nurses|builders|artists|musicians|readers|walkers|swimmers|shoppers|women|men))\b/i))) f.who = m[1].toLowerCase().replace(/^(more|the|local)\s/, '');
    if ((m = t.match(new RegExp('\\b(' + TOWNS + ')\\b', 'i')))) f.place = TOWNS.split('|').filter(function (x) { return x.toLowerCase() === m[1].toLowerCase(); })[0];
    else if ((m = t.match(/\b(?:in|near|around|from|across)\s+([A-Z][a-z'-]+(?:\s[A-Z][a-z'-]+)?)/)) && MONTHS.indexOf(m[1].split(' ')[0]) < 0 && !/^(Instagram|Facebook|Tik|You|Christmas|Easter|Summer|Winter|Spring|Autumn|Grind)/.test(m[1])) f.place = m[1];
    MONTHS.some(function (x) { if (!(x === 'May' ? /\b(in|for|during|this|next|by|until|all of) may\b/i : new RegExp('\\b' + x + '\\b', 'i')).test(t)) return false; f.month = x + (x === 'December' ? ' 2026' : ' 2027'); f.when = 'in ' + x; return true; });
    if (!f.when) f.when = /\bchristmas\b/i.test(t) ? 'before Christmas' : /\b(during the week|weekdays?|midweek|monday to)/i.test(t) ? 'during the week' : /\bweekends?\b/i.test(t) ? 'at the weekend' : (m = t.match(/\b(summer|spring|autumn|winter)\b/i)) ? 'in ' + m[1].toLowerCase() : '';
    f.week = f.when === 'during the week';
    // the standard café plan fits when nothing different was asked for
    f.own = !!(f.who || f.month || (f.place && f.place !== 'Manchester') || (f.when && !f.week) || !f.menu);
    f.where = f.place || 'Manchester';
    f.act = R.goals.indexOf('Promote an event') > -1 || /\bevent\b/i.test(t) ? 'come to your event at Grind & Co.' : /\b(sales|sell|buy|order online|online)\b/i.test(t) ? 'buy from Grind & Co.' : /\bfollow(ers|ing)?\b/i.test(t) ? 'follow Grind & Co.' : /\b(awareness|know about|hear about)\b/i.test(t) ? 'know about Grind & Co.' : 'visit Grind & Co.';
    f.list = [f.place, f.who, f.month || f.when, parseBudget(t) ? money(parseBudget(t)) : ''].filter(Boolean);
    return f;
  }
  var up = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
  function noMenu(t) { return facts().menu ? t : t.replace(/new menu graphic/g, 'campaign graphic').replace(/menu launch evening/g, 'event').replace(/launching a new menu/g, 'that wants more visits').replace(/the new menu|the new beans/g, function (x) { return x === 'the new beans' ? x : 'our café'; }); }
  // the plan for what was typed; empty when the standard one fits (QA B-217)
  function ownStrat() {
    var f = facts(); if (!f.own) return {};
    var who = f.who || 'local people', Who = up(who), when = f.when ? ' ' + f.when : '', menu = f.menu && !/event|follow/.test(f.act) ? ' and try the new menu' : '', w = 'From your own words: ' + (f.list.join(', ') || 'your goal') + '.';
    return {
      objective: [['Get more ' + who + ' in ' + f.where + ' to ' + (menu + when ? f.act : f.act.replace(/\.$/, '')) + menu + when + '.', 'Make Grind & Co. the place ' + who + ' in ' + f.where + ' choose' + when + '.', 'Bring new faces in' + when + ': ' + who + ' in ' + f.where + ' who don\'t know Grind & Co. yet.'], w],
      audience: [[Who + ' in ' + f.where + ', with their friends and family.', Who + ' in ' + f.where + ' who like good coffee and brunch.', Who + ' who live, work or study in ' + f.where + '.'], w],
      geo: [[f.where + ' and up to 10 miles around it.', f.where + ' only.', f.where + ' and nearby towns, about 20 miles.'], f.place ? 'You asked for people in ' + f.place + '.' : 'You didn\'t name a place, so we used your café\'s town.'],
      duration: [f.month ? ['All of ' + f.month + ', proposed.', 'The first two weeks of ' + f.month + ', proposed.', 'From two weeks before ' + f.month + ' until the end of the month, proposed.'] : ['Four weeks' + (f.when ? ', with visits ' + f.when : '') + ', proposed.', 'Two weeks' + (f.when ? ', with visits ' + f.when : '') + ', proposed.', 'Six weeks' + (f.when ? ', with visits ' + f.when : '') + ', proposed.'], f.when ? 'You asked for ' + (f.month || f.when) + '.' : 'Long enough for several visits and posts, short enough to keep it fresh.'],
      partnerships: [[Who + ' in ' + f.where + ' who can visit and share authentic experiences.', 'A mix of everyday ' + who + ' and two experienced creators in ' + f.where + '.', 'Local creators in ' + f.where + ' whose followers are ' + who + '.'], 'People trust a tip from someone like them.']
    };
  }
  function strat(k) { var p = STRAT.filter(function (x) { return x[0] === k; })[0], o = ownStrat()[k]; return { list: o ? o[0] : p[3], why: o ? o[1] : p[4] }; }
  function aiStrategy(only) {
    STRAT.forEach(function (p) {
      var k = p[0], s = R.strategy[k] || {};
      if (only && only !== k) return;
      if (s.ok) return; // approved parts are kept
      if (s.edited && !only && (s.v || '').trim()) return; // so are your own words
      var o = strat(k), n = only ? ((s.n || 0) + 1) % o.list.length : 0;
      R.strategy[k] = { v: o.list[n], why: o.why, ok: false, n: n, ai: true };
    });
  }
  function aiFill() {
    if (R.aiText !== undefined && R.aiText !== R.text) { // new words, new plan: AI parts you didn't change are written again
      Object.keys(R.strategy).forEach(function (k) { if (R.strategy[k].ai && !R.strategy[k].edited) R.strategy[k].ok = false; });
      Object.keys(R.brief).forEach(function (k) { if (R.brief[k].ai && !R.brief[k].edited) R.brief[k].ok = false; });
      if ((R.brief.title || {}).ai && !R.brief.title.edited) R.title = '';
      R.briefOk = {}; R.approved = false; if (R.peopleAi) R.people.interests = [];
    }
    R.aiText = R.text;
    if (!R.goals.length) R.goals = /event/i.test(R.text) ? ['Promote an event'] : ['Get more customers', 'Build brand awareness'];
    aiStrategy();
    if (!R.help.length) R.help = HELP_AI.slice();
    if (!R.posting) R.posting = 'yes';
    if (!R.formats.length) { R.formats = Object.keys(FORMAT_AI); R.formatsAi = true; }
    if (!R.people.interests.length) { R.people.interests = ['Food', 'Coffee', 'Friends & family']; R.people.platforms = ['Instagram', 'Facebook', 'TikTok']; R.people.exp = ['Everyday people', 'Experienced creators']; R.peopleAi = true;
      var fx = facts(); R.people.areas = fx.where; fx.tags.forEach(function (t) { if (R.people.interests.indexOf(t) < 0) R.people.interests.unshift(t); }); }
    var b = parseBudget(R.text);
    if (b) { R.budget = { mode: 'budget', total: b }; }
    aiBrief();
  }
  function planText() {
    return R.formats.map(function (k) { var f = fmt(k); if (!f) return ''; var q = (R.plan[k] || f[7]); return q + ' × ' + (/scenes$/.test(f[1]) ? f[1] : f[1].replace(/s$/, '')).replace(/ videos?$/, ' video') + ' (' + f[5] + ', ' + f[6] + ')'; }).filter(Boolean).join('\n');
  }
  function briefDraft() {
    var st = function (k) { return (R.strategy[k] && R.strategy[k].v) || ''; };
    var total = R.budget.total, mode = R.budget.mode;
    var F = facts(), who = F.who || 'local people', when = F.when ? ' ' + F.when : '';
    var title = R.title || (F.own && R.goals.indexOf('Promote an event') < 0 ? up(who) + (F.place ? ' in ' + F.place : '') + (F.month ? ', ' + F.month.split(' ')[0] : '') : '') || (R.goals.indexOf('Promote an event') > -1 ? 'Menu Launch Evening' : 'New Menu Weekdays');
    var D = {
      title: [title, 'Weekday Taste Test', 'Try the New Menu'],
      intro: ['Grind & Co. is an independent coffee shop and brunch café in Manchester\'s Northern Quarter, roasting its own beans since 2019.'],
      objective: [st('objective') || 'More weekday visits and awareness of the new menu.'],
      products: ['The new menu: spiced oat latte, cinnamon buns, the brunch stack and proper hot chocolate.', 'The new menu, plus our house-roasted beans to take home.'],
      audience: [st('audience') || 'Local residents, food lovers, families and nearby professionals.'],
      keymsg: ['A brand-new menu, made in-house.\nA relaxed weekday spot in the Northern Quarter.\nGreat coffee from beans we roast ourselves.', 'New menu, same warm welcome.\nPerfect for a weekday break or a catch-up.'],
      ideas: ['Your honest first taste of the new menu.\nA weekday catch-up with a friend at the window bar.\nWhat you\'d order again and why.', 'A "what I ordered" carousel.\nA quick weekday coffee-break routine.'],
      cta: ['Visit Grind & Co. this week and try the new menu.', 'Pop in Monday to Thursday and ask for the new menu.'],
      deliv: [planText() || '1 × Experience and review video (Instagram Reel, 30–60 seconds)'],
      duration: [st('duration') || 'Four weeks, proposed.'],
      channels: [st('platforms') || 'Instagram, Facebook and TikTok.'],
      posting: [R.posting === 'no' ? 'No posting needed: send the content to us to use.' : 'Post on your own account within 7 days of your visit, and keep it up for at least 30 days.'],
      restrict: ['Don\'t mention other cafés.\nNo heavy filters on food.\nNo posts before the campaign starts.'],
      assetsTxt: [(R.assets.length ? R.assets.join(', ') + '. ' : '') + 'Grind & Co. logo pack, the new menu PDF and brand colours (pink, black and white).'],
      rights: ['Grind & Co. can repost and share the content on its own social channels.', 'Grind & Co. can repost and use the content in its own marketing, including ads.'],
      rightsDur: [''], // AI leaves this for the brand to decide
      revisions: ['Up to 1 round of small changes.', 'Up to 2 rounds of small changes.'],
      costs: [mode === 'budget' && total ? 'Indicative total ' + money(total) + ', agreed with each person before work starts.' : mode === 'offers' ? 'People propose a price; you accept the offers you like.' : 'Agreed with each person directly before work starts.'],
      milestones: [''], // missing commercial term: the brand decides
      delivery: ['No product delivery: this is a visit campaign.'],
      visit: ['Visit Monday to Thursday, 8am–5pm. Show your Social Tap pass at the counter for your free drink and dish.'],
      dates: ['Campaign runs for four weeks from launch. Content due within 7 days of your visit.'],
      disclosure: ['Label every paid post clearly with #ad or the platform\'s paid partnership tag.'],
      permissions: ['Only film staff and customers who agree. No children\'s faces without a parent\'s permission.'],
      claims: ['Only claims Grind & Co. can back up. No "best in Manchester" or health claims.'],
      metrics: ['Weekday visits using the campaign code, link clicks and saves, and new followers.'],
      scripts: ['Hook: "I tried the new menu at Grind & Co…"\nShow: ordering, the first taste, the window bar.\nEnd: what you\'d order again.'],
      captions: ['Tried the new menu at @grindandco and the cinnamon bun did not disappoint #ad', 'Weekday coffee break sorted. New menu at @grindandco #ad'],
      hashtags: ['#ad #GrindAndCo #ManchesterFood #NorthernQuarter'],
      inspiration: ['Warm, natural light. Real moments, not posed. See the photos in your brand profile.']
    };
    var ALT = {
      intro: 'Grind & Co. is a friendly, independent café in the Northern Quarter, known for house-roasted coffee and all-day brunch.',
      objective: 'Get more people through the door Monday to Thursday to try the new menu.',
      audience: 'People who live or work near the Northern Quarter, coffee lovers and families looking for a relaxed weekday spot.',
      deliv: (planText() || '1 × Experience and review video') + '\nPlus 1 Story on the day of the visit.',
      duration: 'Four weeks from launch, with content spread across the month.',
      channels: 'Instagram first, then TikTok and Facebook.',
      posting: R.posting === 'no' ? 'No posting: deliver the files to us within 7 days of your visit.' : 'Post within 5 days of your visit and pin it to your profile for a week.',
      restrict: 'Keep it honest: no scripted praise.\nNo competitor names.\nNo filters that change how the food looks.',
      assetsTxt: 'Use the logo and menu photos from your brand profile. Ask us for the new menu PDF.',
      costs: 'Agreed with each person before work starts and shown in their work order.',
      delivery: 'Nothing to post out: people visit the café.',
      visit: 'Weekdays 8am–5pm. Tell the team you\'re with Social Tap and your drink and dish are on us.',
      dates: 'Visits in weeks 1–3, content within 7 days of each visit, campaign ends in week 4.',
      disclosure: 'Use #ad at the start of the caption, or the platform\'s paid partnership label.',
      permissions: 'Ask before filming staff or other customers. No children shown without a parent\'s OK.',
      claims: 'Stick to facts we can prove: what\'s on the menu, prices and opening times.',
      metrics: 'Campaign code uses, saves and shares, and weekday visits compared with last month.',
      scripts: 'Open: walking in from the street.\nMiddle: ordering and the first bite.\nClose: "I\'d come back for…"',
      hashtags: '#ad #GrindAndCo #NQManchester #ManchesterCoffee',
      inspiration: 'Bright mornings at the window bar, steam from the cups, real reactions.'
    };
    Object.keys(ALT).forEach(function (k) { if (D[k] && D[k].length === 1) D[k].push(ALT[k]); });
    if (F.own) { // the brief follows what was typed, like the strategy (QA B-217)
      var thing = F.menu ? 'the new menu' : 'our coffee and brunch';
      Object.assign(D, {
        title: [title, up(who) + ' Welcome', 'See You at Grind & Co.'],
        keymsg: [up(who) + ' are welcome at Grind & Co.' + when + '.\n' + (F.menu ? 'A brand-new menu, made in-house.' : 'All-day brunch, made in-house.') + '\nGreat coffee from beans we roast ourselves.', 'A relaxed spot for ' + who + when + '.\nPerfect for a break or a catch-up.'],
        ideas: ['Your honest first visit' + when + ', as one of the ' + who + ' we\'d love to meet.\nWhat you ordered and why.\nWho you\'d bring next time.', 'A "what I ordered" carousel.\nA short video of your visit from door to table.'],
        cta: ['Visit Grind & Co.' + when + ' and try ' + thing + '.', 'Pop in' + when + ' and say hello.'],
        visit: ['Visit ' + (F.when || 'any day') + ', 8am–5pm. Show your Social Tap pass at the counter for your free drink and dish.', 'Tell the team you\'re with Social Tap and your drink and dish are on us.'],
        dates: [(F.month ? 'Campaign runs in ' + F.month + '.' : 'Campaign runs for four weeks from launch.') + ' Content due within 7 days of your visit.', (F.month ? 'Visits in the first three weeks of ' + F.month + ', content within 7 days of each visit.' : 'Visits in weeks 1–3, content within 7 days of each visit.')],
        metrics: ['Visits using the campaign code, link clicks and saves, and new followers.', 'Campaign code uses, saves and shares, and visits compared with last month.'],
        captions: ['Tried ' + (F.menu ? 'the new menu' : 'brunch') + ' at @grindandco and the cinnamon bun did not disappoint #ad', 'A coffee stop worth the trip. @grindandco #ad'],
        hashtags: ['#ad #GrindAndCo #' + F.where.replace(/[^A-Za-z]/g, '') + 'Food', '#ad #GrindAndCo #' + F.where.replace(/[^A-Za-z]/g, '')]
      });
      if (!F.menu) {
        D.products = ['House-roasted coffee, all-day brunch and cakes baked in-house.', 'Our coffee and brunch, plus house-roasted beans to take home.'];
        D.scripts = ['Hook: "I finally tried Grind & Co…"\nShow: ordering, the first taste, the window bar.\nEnd: what you\'d order again.', 'Open: walking in from the street.\nMiddle: ordering and the first bite.\nClose: "I\'d come back for…"'];
        D.assetsTxt = D.assetsTxt.map(function (x) { return x.replace('Grind & Co. logo pack, the new menu PDF and', 'Grind & Co. logo pack and').replace('logo and menu photos from your brand profile. Ask us for the new menu PDF.', 'logo and photos from your brand profile.'); });
      }
    }
    return D;
  }
  function aiBrief(only) {
    var d = briefDraft();
    Object.keys(d).forEach(function (k) {
      var f = R.brief[k] || {};
      if (only && only !== k) return;
      if (f.ok || f.edited) { if (!only) return; if (f.ok) return; }
      var sec = secOf(k); if (sec && R.briefOk && R.briefOk[sec]) return;
      var list = d[k], n = only ? ((f.n || 0) + 1) % list.length : 0, val = list[n];
      if (only && !val) val = k === 'rightsDur' ? '12 months on Grind & Co.\'s own social channels (Instagram, Facebook and TikTok). Ads need separate agreement.' : k === 'milestones' ? 'Paid in full when you approve the content. The money is held safely by Social Tap from when you both accept the work order.' : val;
      R.brief[k] = { v: val, n: n, ai: true, ok: false };
    });
  }
  function manualBrief() {
    var st = function (k) { return (R.strategy[k] && R.strategy[k].v) || ''; };
    var put = function (k, v) { if (v && !((R.brief[k] || {}).v || '').trim()) R.brief[k] = { v: v, ok: false, mine: true }; };
    put('title', R.title); put('objective', st('objective')); put('audience', st('audience')); put('duration', st('duration')); put('channels', st('platforms'));
  }
  function secOf(k) { for (var i = 0; i < BRIEF.length; i++) for (var j = 0; j < BRIEF[i][3].length; j++) if (BRIEF[i][3][j][0] === k) return BRIEF[i][0]; return ''; }
  function fmt(k) { return FORMATS.filter(function (f) { return f[0] === k; })[0]; }

  // ---------------------------------------------------------------- navigation
  function go(s, scroll) {
    s = Math.max(0, Math.min(8, s));
    if (s > R.reached) s = R.reached;
    cur = s;
    $$('.step-pane').forEach(function (p) { p.classList.toggle('is-on', +p.dataset.s === s); });
    $$('#cw-steps a').forEach(function (a) {
      var n = +a.dataset.s; a.classList.toggle('is-on', n === s); a.classList.toggle('done', n < R.reached && n !== s);
      if (n > R.reached) a.setAttribute('aria-disabled', 'true'); else a.removeAttribute('aria-disabled');
      if (n === s) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
    var on = $('#cw-steps a.is-on'), bar = $('#cw-steps');
    if (on && bar.scrollWidth > bar.clientWidth) bar.scrollLeft += on.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - on.offsetWidth) / 2;
    $('#cw-label').textContent = s === 0 ? 'Get started · Choose how to begin' : 'Step ' + s + ' of 8 · ' + STEP_LABEL[s];
    var nx = $('#cw-next'); if (nx) nx.textContent = s < 8 ? 'Next: ' + STEP_LABEL[s + 1] : '';
    $('#cw-bar').style.setProperty('--w', (s / 8 * 100) + '%');
    history.replaceState(null, '', location.search + '#step-' + s);
    RENDER[s]();
    $('#cw-crumb').textContent = (R.brief.title && R.brief.title.v) || R.title || 'New campaign';
    if (persisted()) save(true);
    if (scroll !== false) scrollTo({ top: 0, behavior: 'smooth' });
    var h = $('.step-pane.is-on h1'); if (h && scroll !== false) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  function err(s, m) { var e = $('#cw-err-' + s); if (e) e.textContent = m || ''; if (m) toast(m, 'warn'); return !m; }
  function next(s) {
    if (!VALID[s]()) return;
    R.reached = Math.max(R.reached, s + 1);
    save(true); go(s + 1);
  }

  // ---------------------------------------------------------------- screen renderers
  var RENDER = {};
  RENDER[0] = function () {
    $('#cw-brand').innerHTML = '<span class="logo-mark" style="background:#4A2C1D">GRIND<br>&amp; CO.</span><div><b class="strong">Using your approved brand profile</b><small>' + esc(BRAND.name) + ' · ' + esc(BRAND.what) + ' · ' + esc(BRAND.where) + '</small></div><span class="badge b-green no-dot"><i class="ph-bold ph-seal-check"></i>' + esc(BRAND.approved) + '</span><a class="link" href="../profile/">View</a>';
    $$('#cw-route .opt').forEach(function (o) { o.classList.toggle('is-on', persisted() ? o.dataset.route === R.route : false); });
  };
  RENDER[1] = function () {
    $('#cw-text').value = R.text || '';
    $('#cw-links').value = R.links || '';
    $('#cw-goals').innerHTML = GOALS.map(function (g) { return '<div class="opt' + (R.goals.indexOf(g[0]) > -1 ? ' is-on' : '') + '" data-goal="' + esc(g[0]) + '" tabindex="0" role="checkbox" aria-checked="' + (R.goals.indexOf(g[0]) > -1) + '"><i class="ph-duotone ph-' + g[1] + '"></i><b>' + esc(g[0]) + '</b></div>'; }).join('');
    assets();
    $('#cw-known').textContent = R.route === 'manual' ? '' : 'We already know your business, location and style from your brand profile, so we\'ll only ask for anything missing.';
    var manual = R.route === 'manual';
    $('#cw-go-1').innerHTML = manual ? 'Continue <i class="ph-bold ph-arrow-right"></i>' : '<i class="ph-bold ph-sparkle"></i>Create my campaign with AI';
    $('[data-cw-manual]').hidden = manual;
    $('#cw-ask').hidden = true;
  };
  function assets() { R.assets = R.assets.filter(function (n, i, a) { return a.indexOf(n) === i; }); $('#cw-assets').innerHTML = R.assets.map(function (n, i) { return '<div class="li"><div class="li-ic"><i class="ph-duotone ph-file"></i></div><div class="li-main"><b>' + esc(n) + '</b><small>Added to this campaign</small></div><button type="button" class="dots" data-rm-asset="' + i + '" aria-label="Remove ' + esc(n) + '"><i class="ph-bold ph-x"></i></button></div>'; }).join(''); }
  function partCard(p, state, manual, kind) {
    var k = p[0], s = state || {}, ok = !!s.ok;
    var acts = manual && !s.v ? '<button type="button" class="btn btn-sm btn-soft" data-' + kind + '-ai="' + k + '"><i class="ph-bold ph-sparkle"></i>Suggest with AI</button>'
      : '<button type="button" class="btn btn-sm btn-ghost" data-' + kind + '-ai="' + k + '"' + (ok ? ' disabled title="Approved parts are kept"' : '') + '><i class="ph-bold ph-arrows-clockwise"></i>Regenerate</button>';
    return '<div class="card cw-part' + (ok ? ' is-ok' : '') + '" data-part="' + k + '"><div class="cw-part-head"><h3><i class="ph-duotone ph-' + p[2] + '"></i>' + esc(p[1]) + '</h3>' + (ok ? '<span class="badge b-green no-dot"><i class="ph-bold ph-check"></i>Approved</span>' : s.ai ? '<span class="badge b-pink no-dot">AI suggestion</span>' : '') + '</div>'
      + '<label class="sr-only" for="st-' + k + '">' + esc(p[1]) + '</label><textarea class="textarea" id="st-' + k + '" data-st="' + k + '" rows="2" placeholder="' + (manual ? 'Write your own, or ask AI for a suggestion' : '') + '">' + esc(s.v || '') + '</textarea>'
      + (s.ai ? '<p class="cw-why"><i class="ph-bold ph-lightbulb"></i><span>Why: ' + esc(s.why || p[4]) + '</span></p>' : '')
      + '<div class="cw-acts">' + acts + '<button type="button" class="btn btn-sm ' + (ok ? 'btn-soft' : 'btn-dark') + '" data-st-ok="' + k + '">' + (ok ? 'Edit again' : '<i class="ph-bold ph-check"></i>Approve') + '</button></div></div>';
  }
  RENDER[2] = function () {
    var manual = R.route === 'manual';
    var n = STRAT.filter(function (p) { return R.strategy[p[0]] && R.strategy[p[0]].ok; }).length;
    $('#cw-strat-note').innerHTML = '<i class="ph-duotone ph-sparkle"></i><div>' + (manual ? '<b class="strong">Your strategy.</b> Fill in each part yourself, or ask AI to suggest one. ' : '<b class="strong">Built from your brand profile and goals.</b> Edit anything, regenerate a single part, or approve it. Approved parts are kept when you regenerate others. AI has also drafted the next steps for you to check. ') + (!manual && facts().list.length ? '<br><b>We used your words:</b> ' + esc(facts().list.join(' · ')) + '. ' : '') + '<br><b>' + n + ' of 6 approved.</b>' + (n < 6 ? ' The button below approves ' + (n ? 'the other ' + (6 - n) : 'all 6') + '.' : '') + '</div>';
    $('[data-cw-next="2"]').innerHTML = (n === 6 ? 'Continue' : n ? 'Approve the other ' + (6 - n) + ' and continue' : 'Approve all 6 and continue') + ' <i class="ph-bold ph-arrow-right"></i>';
    $('#cw-strategy').innerHTML = STRAT.map(function (p) { return partCard(p, R.strategy[p[0]], manual, 'st'); }).join('');
  };
  RENDER[3] = function () {
    $('#cw-help-ai').innerHTML = R.route === 'manual' ? '' : '<i class="ph-duotone ph-sparkle"></i><div><b class="strong">AI recommends:</b> Experience my business and Create and share content. ' + esc(noMenu('For a café launching a new menu, local visits and honest experience content bring people through the door.')) + '</div>';
    $('#cw-help').innerHTML = HELP.map(function (h) {
      var on = R.help.indexOf(h[0]) > -1, rec = R.route !== 'manual' && HELP_AI.indexOf(h[0]) > -1;
      return '<div class="opt' + (on ? ' is-on' : '') + '" data-help="' + h[0] + '" tabindex="0" role="checkbox" aria-checked="' + on + '"><i class="ph-duotone ph-' + h[3] + '"></i><b>' + esc(h[1]) + '</b><span>' + esc(h[2]) + '</span>' + (rec ? '<em class="badge b-pink no-dot"><i class="ph-bold ph-sparkle"></i>Recommended</em>' : '') + '</div>';
    }).join('');
    $$('#cw-posting .chip').forEach(function (c) { c.classList.toggle('is-on', c.dataset.post === R.posting); });
    postingWhy();
  };
  function postingWhy() {
    var p = R.help.some(function (k) { return k === 'share' || k === 'createshare' || k === 'ambassador'; }), c = R.help.indexOf('create') > -1;
    $('#cw-posting-why').textContent = p && c ? 'You picked ways that include posting and content just for you, so it\'s "some of each" unless you change it.' : p ? 'Your choices include sharing on social accounts, so posting is required.' : c ? '"Create content for me" doesn\'t need posting.' : 'Tell people clearly whether they need to post.';
  }
  function autoPosting() {
    if (R.postingSet) return;
    var p = R.help.some(function (k) { return k === 'share' || k === 'createshare' || k === 'ambassador' || k === 'experience' || k === 'promote'; }), c = R.help.indexOf('create') > -1;
    R.posting = p && c ? 'both' : c ? 'no' : 'yes';
  }
  RENDER[4] = function () {
    var ai = R.route !== 'manual';
    $('#cw-formats').innerHTML = FORMATS.map(function (f) {
      var on = R.formats.indexOf(f[0]) > -1;
      return '<div class="opt' + (on ? ' is-on' : '') + '" data-fmt="' + f[0] + '" tabindex="0" role="checkbox" aria-checked="' + on + '"><img src="' + IMG + f[3] + '" alt=""><div><b>' + esc(f[1]) + '</b><span>' + esc(f[2]) + '</span>' + (ai && FORMAT_AI[f[0]] ? '<em class="badge b-pink no-dot"><i class="ph-bold ph-sparkle"></i>Recommended</em>' : '') + '<button type="button" class="link" data-fx="' + f[0] + '">See an example</button></div></div>';
    }).join('') + '<div class="opt cw-notsure" data-fmt="notsure" tabindex="0" role="button"><div><i class="ph-duotone ph-sparkle big"></i><b>Not sure</b><span>Recommend suitable formats for me.</span></div></div>';
    plan();
  };
  function plan() {
    $('#cw-plan-tag').hidden = R.route === 'manual';
    if (!R.formats.length) { $('#cw-plan').innerHTML = '<p class="muted small">Pick formats above, or choose "Not sure" and AI will recommend some.</p>'; return; }
    $('#cw-plan').innerHTML = R.formats.map(function (k) {
      var f = fmt(k); if (!f) return ''; var q = R.plan[k] || f[7];
      return '<div class="cw-plan-row"><div><b>' + esc(f[1]) + '</b><small>' + esc(f[5]) + ' · ' + esc(f[6]) + '</small></div><div class="small">' + esc(noMenu(f[4])) + (FORMAT_AI[k] && R.route !== 'manual' ? '<br><span class="muted"><i class="ph-bold ph-lightbulb"></i> ' + esc(noMenu(FORMAT_AI[k])) + '</span>' : '') + '</div>'
        + '<div class="cn-qty" aria-label="How many per person"><button type="button" data-pq="-1" data-k="' + k + '" aria-label="Fewer">−</button><output>' + q + '</output><button type="button" data-pq="1" data-k="' + k + '" aria-label="More">+</button></div></div>';
    }).join('');
  }
  function score(p) {
    var f = R.people, s = 40;
    var ov = p.tags.filter(function (t) { return f.interests.indexOf(t) > -1; }).length; s += ov * 12;
    if (f.platforms.length) s += p.pf.filter(function (x) { return f.platforms.indexOf(x) > -1; }).length * 6;
    if (f.exp.length && f.exp.indexOf(p.exp) > -1) s += 8;
    var miles = parseFloat(p.area.split(', ')[1]) || 0; if (f.reach === 'Local') s += miles <= +f.radius ? 10 : -25;
    var sz = f.size || ''; if (/Small/.test(sz) && p.fol >= 5) s -= 20; if (/Medium/.test(sz) && (p.fol < 5 || p.fol > 50)) s -= 20; if (/Large/.test(sz) && p.fol < 50) s -= 25;
    return Math.max(5, Math.min(98, s));
  }
  function passes(p) {
    var ev = R.people.evidence || [];
    return ev.every(function (e) { return e === 'rating' ? p.rating > 0 : e === 'collabs' ? p.collabs > 0 : !!p[e]; });
  }
  function reasons(p) {
    var f = R.people, out = [];
    var ov = p.tags.filter(function (t) { return f.interests.indexOf(t) > -1; });
    if (ov.length) out.push('Posts about ' + ov.slice(0, 2).join(' and ').toLowerCase() + ': ' + p.niche.toLowerCase());
    out.push('Lives in ' + p.area);
    if (p.collabs) out.push(p.rating.toFixed(1) + ' rating over ' + p.collabs + ' completed collaborations');
    var pf = p.pf.filter(function (x) { return f.platforms.indexOf(x) > -1; }); if (pf.length) out.push('Active on ' + pf.join(' and '));
    return out.slice(0, 3);
  }
  function flags(p) {
    var out = [];
    if (!p.eng) out.push('No engagement data shared yet');
    if (!p.collabs) out.push('New member: no ratings or completed collaborations yet');
    if (!p.port) out.push('No portfolio yet');
    if (!p.avail) out.push('Not available until February');
    return out;
  }
  function ranked() { return PEOPLE.filter(passes).map(function (p) { return { p: p, s: score(p) }; }).sort(function (a, b) { return b.s - a.s; }); }
  function matchRow(m, invite) {
    var p = m.p, inv = R.invited.indexOf(p.id) > -1;
    return '<div class="li cw-match"><img class="av" src="' + IMG + p.img + '" alt=""><div class="li-main"><b>' + esc(p.n) + ' <span class="badge b-green no-dot">' + m.s + '% match</span></b><small>' + esc(p.niche) + ' · ' + esc(p.exp.replace(/s$/, '').replace('people', 'person').replace(/ creator$| influencer$/, function (x) { return x; })) + '</small>'
      + '<small>' + p.fol + 'k followers (audience size, not reach) · ' + esc(p.fanTxt) + '</small>'
      + '<ul>' + reasons(p).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>'
      + flags(p).map(function (f) { return '<span class="cw-flag"><i class="ph-bold ph-warning"></i>' + esc(f) + '</span>'; }).join('')
      + '<div class="row wrap" style="gap:6px"><button type="button" class="btn btn-sm btn-ghost" data-person="' + p.id + '">View profile</button>' + (invite ? '<button type="button" class="btn btn-sm ' + (inv ? 'btn-soft' : 'btn-primary') + '" data-invite="' + p.id + '" aria-pressed="' + inv + '">' + (inv ? '<i class="ph-bold ph-check"></i>Invited' : 'Invite') + '</button>' : '') + '</div></div></div>';
  }
  function chipGroup(key, list, single) { return '<div class="chips"' + (single ? ' data-single' : '') + ' data-fg="' + key + '">' + list.map(function (v) { var on = single ? R.people[key] === v : R.people[key].indexOf(v) > -1; return '<button type="button" class="chip' + (on ? ' is-on' : '') + '" data-toggle data-fv="' + esc(v) + '" aria-pressed="' + on + '">' + esc(v) + '</button>'; }).join('') + '</div>'; }
  RENDER[5] = function () {
    var f = R.people;
    $('#cw-filters').innerHTML =
      '<div class="cw-fgroup"><p class="cn-sec">Location and audience location</p><p class="hint">Local, regional, national or international; radius or areas.</p>' + chipGroup('reach', FG.reach, true)
      + '<div class="grid g-2 mt-12" style="gap:12px"><div class="field"><label for="cw-areas">Areas</label><input id="cw-areas" class="input" data-pf="areas" value="' + esc(f.areas) + '"></div><div class="field"><label for="cw-radius">Radius: <span class="pk" id="cw-rv">' + f.radius + ' miles</span></label><input id="cw-radius" type="range" min="1" max="50" value="' + f.radius + '" data-pf="radius" style="width:100%;accent-color:var(--pink);height:44px"></div></div></div>'
      + '<div class="cw-fgroup"><p class="cn-sec">Interests and communities</p><p class="hint">Food, fashion, fitness, parenting, technology; friends, family or niche communities.</p>' + chipGroup('interests', FG.interests) + '</div>'
      + '<div class="cw-fgroup"><p class="cn-sec">Platforms</p><p class="hint">Facebook, Instagram, TikTok, YouTube and other supported channels.</p>' + chipGroup('platforms', FG.platforms) + '</div>'
      + '<div class="cw-fgroup"><p class="cn-sec">Creator experience</p><p class="hint">Everyday people, experienced creators or professional influencers.</p>' + chipGroup('exp', FG.exp) + '</div>'
      + '<div class="cw-fgroup"><p class="cn-sec">Audience size</p><p class="hint">No minimum, small, medium or large following.</p>' + chipGroup('size', FG.size, true) + '</div>'
      + '<div class="cw-fgroup"><p class="cn-sec">Evidence and availability</p><p class="hint">Available engagement data, portfolio, ratings, completed collaborations and ability to deliver. Only show people who have:</p><div class="grid g-2" style="gap:8px">' + FG.evidence.map(function (e) { return '<label class="check small"><input type="checkbox" data-ev="' + e[0] + '"' + (f.evidence.indexOf(e[0]) > -1 ? ' checked' : '') + '>' + esc(e[1]) + '</label>'; }).join('') + '</div></div>';
    matches();
  };
  function matches() {
    var list = ranked();
    $('#cw-mcount').textContent = list.length + ' people';
    var near = PEOPLE.some(function (p) { return p.area.split(',')[0] === facts().where; }); $('#cw-mnear').textContent = near ? '' : 'No one from ' + facts().where + ' is in this list yet. These people live closest to your café. Publish your campaign so people in ' + facts().where + ' can find it.';
    $('#cw-matches').innerHTML = list.length ? list.map(function (m) { return matchRow(m, false); }).join('') : '<p class="muted small">No one matches every filter. Try removing an evidence filter.</p>';
  }
  RENDER[6] = function () {
    $$('#cw-bmode .opt').forEach(function (o) { o.classList.toggle('is-on', o.dataset.bm === R.budget.mode); });
    $('#cw-total').value = R.budget.total || '';
    $('#cw-total-card').hidden = R.budget.mode !== 'budget';
    costs();
  };
  function costs() {
    var t = +R.budget.total || 0, show = t || 500, m = R.budget.mode;
    var a = [['Creation and posting', .6], ['Sharing', .2], ['Reserve', .2]];
    $('#cw-alloc').innerHTML = '<div class="card-head"><h3><i class="ph-duotone ph-sparkle"></i>AI allocation example</h3><span class="badge no-dot cw-illus">Illustrative</span></div>'
      + a.map(function (x) { return '<div class="cw-alloc-row"><span>' + x[0] + '</span><b>' + money(show * x[1]) + '</b><div class="bar"><span style="--w:' + (x[1] * 100) + '%"></span></div></div>'; }).join('')
      + '<p class="small mt-12"><b>' + money(show * .6) + ' creation and posting; ' + money(show * .2) + ' sharing; ' + money(show * .2) + ' reserve, before applicable fees.</b></p>'
      + '<p class="hint mt-8">Before applicable fees. We don\'t have enough marketplace data for this area yet, so these figures are illustrative. They aren\'t a guarantee of prices or results.</p>';
    var creator = m === 'budget' ? (t ? 'Up to ' + money(t) + ' (indicative)' : 'Agreed with each person') : m === 'offers' ? 'From offers you accept' : m === 'discuss' ? 'Agreed with each person' : '—';
    $('#cw-costs').innerHTML = '<div class="card-head"><h3><i class="ph-duotone ph-receipt"></i>Cost breakdown</h3></div>'
      + '<div class="cn-kv"><span>Creator costs</span><b>' + creator + '</b></div>'
      + '<div class="cn-kv"><span>Social Tap platform fee</span><b>£0 on your Pro plan</b></div>'
      + '<div class="cn-kv"><span>Other charges</span><b>None</b></div>'
      + '<div class="cn-kv"><span>Charged today</span><b class="pk">£0</b></div>'
      + '<p class="xs muted mt-8">All prices include VAT where it applies. Your invoice shows the VAT on its own line.</p>';
  }
  RENDER[7] = function () {
    var manual = R.route === 'manual', missing = missingTerms();
    $('#cw-brief-note').innerHTML = '<i class="ph-duotone ph-' + (missing.length ? 'warning' : 'sparkle') + '"></i><div>' + (manual ? '<b class="strong">Write your brief.</b> Fill in each section, or ask AI to draft a field. ' : '<b class="strong">Drafted from your approved choices.</b> Edit anything, regenerate one field, and confirm each section. Confirmed sections are kept. ') + (missing.length ? '<b>Missing commercial terms: ' + missing.join(', ') + '.</b> Add them before you publish.' : '') + '</div>';
    var was = {}; $$('#cw-brief details').forEach(function (d) { was[d.dataset.sec] = d.open; }); // keep sections as the user left them
    $('#cw-brief').innerHTML = BRIEF.map(function (sec, i) {
      var ok = R.briefOk && R.briefOk[sec[0]], miss = sec[3].filter(function (f) { return f[2] && !termOk(f[0]); }).length;
      return '<details class="card cw-sec-card"' + ((sec[0] in was ? was[sec[0]] : i < 2 || miss || !ok && i === 4) ? ' open' : '') + ' data-sec="' + sec[0] + '"><summary><h3><i class="ph-duotone ph-' + sec[2] + '"></i>' + esc(sec[1]) + '</h3>' + (ok ? '<span class="badge b-green no-dot"><i class="ph-bold ph-check"></i>Confirmed</span>' : miss ? '<span class="cw-miss">' + miss + ' missing</span>' : '') + '<i class="ph-bold ph-caret-down"></i></summary><div class="cw-sec-body"><p class="xs muted" style="margin:0 0 4px">' + esc(SECDESC[sec[0]]) + '</p>'
        + sec[3].map(function (f) {
          var v = (R.brief[f[0]] || {}).v || '', isMiss = f[2] && !termOk(f[0]);
          return '<div class="cw-field' + (isMiss ? ' is-missing' : '') + '"><label for="bf-' + f[0] + '">' + esc(f[1]) + (isMiss ? ' <span class="cw-miss">' + (v.trim() ? 'Needs a full answer' : 'Missing: needs your decision') + '</span>' : '') + '</label><textarea class="textarea" id="bf-' + f[0] + '" data-bf="' + f[0] + '" rows="2"' + (TERMS[f[0]] ? ' placeholder="Pick one below or write your own"' : '') + '>' + esc(v) + '</textarea>'
            + (TERMS[f[0]] && !ok ? '<div class="chips cw-opts" role="group" aria-label="' + esc(f[1]) + ' options">' + TERMS[f[0]].map(function (o) { return '<button type="button" class="chip' + (o === v ? ' is-on' : '') + '" data-bf-opt="' + f[0] + '">' + esc(o) + '</button>'; }).join('') + '</div><p class="hint cw-ask-term">' + esc(ASK[f[0]]) + '</p>' : '')
            + (ok ? '' : '<div class="row"><button type="button" class="btn btn-sm btn-ghost" data-bf-ai="' + f[0] + '"><i class="ph-bold ph-' + (v ? 'arrows-clockwise' : 'sparkle') + '"></i>' + (v ? 'Regenerate' : (isMiss ? 'Suggest terms' : 'Draft with AI')) + '</button></div>') + '</div>';
        }).join('')
        + '<div class="cw-acts"><button type="button" class="btn btn-sm ' + (ok ? 'btn-soft' : 'btn-dark') + '" data-sec-ok="' + sec[0] + '">' + (ok ? 'Edit this section' : '<i class="ph-bold ph-check"></i>Confirm section') + '</button></div></div></details>';
    }).join('');
    $('#cw-claims').checked = !!R.claimsOk;
  };
  // "x" is not an answer: usage and payment terms need real words (QA B-224)
  var TERMS = { rightsDur: ['12 months on our own social channels', '3 months on our own social channels', '12 months on our social channels and paid ads'], milestones: ['Paid in full when we approve the content', 'Paid for each piece as we approve it'] };
  var ASK = { rightsDur: 'Say how long and where, e.g. "12 months on Instagram".', milestones: 'Say when you pay, e.g. "Paid in full when we approve the content".' };
  function termOk(k) { var v = ((R.brief[k] || {}).v || '').trim(), w = (v.match(/[a-zà-ÿ]{3,}/ig) || []).length; return /^(revisions|costs)$/.test(k) && /\d|\bnone\b|\bfree\b/i.test(v) || v.length >= 8 && w >= 2; }
  function missingTerms() { return BRIEF[4][3].filter(function (f) { return !termOk(f[0]); }).map(function (f) { return f[1].toLowerCase(); }); }
  function checks() {
    var b = function (k) { return ((R.brief[k] || {}).v || '').trim(); };
    var req = ['title', 'keymsg', 'deliv', 'dates'].filter(function (k) { return b(k).length < 3; });
    var stratOk = STRAT.every(function (p) { return R.strategy[p[0]] && R.strategy[p[0]].ok; });
    var miss = missingTerms(), missKey = (BRIEF[4][3].filter(function (f) { return !termOk(f[0]); })[0] || [])[0];
    var needInvite = R.vis === 'find' || R.vis === 'private';
    return [
      [true, 'Brand verified', 'Grind & Co. · ' + BRAND.approved],
      [stratOk, 'Strategy approved', stratOk ? 'All six parts approved' : 'Approve your strategy', 2, '[data-cw-next="2"]'],
      [!!R.approved, 'Creative brief approved', R.approved ? 'Approved by you' : 'Approve your brief', 7, '#cw-claims'],
      [!req.length, 'Required fields', req.length ? 'Missing: ' + req.join(', ').replace('keymsg', 'key messages').replace('deliv', 'deliverables') : 'Title, key messages, deliverables and dates', 7, req.length ? '#bf-' + req[0] : ''],
      [!miss.length, 'Commercial terms', miss.length ? 'Missing: ' + miss.join(', ') : 'Rights, revisions, costs and payment milestones', 7, missKey ? '#bf-' + missKey : ''],
      [!!R.claimsOk, 'Claims reviewed', R.claimsOk ? 'You checked every claim' : 'Tick the claims check in your brief', 7, '#cw-claims']
    ].concat(needInvite ? [[R.invited.length > 0, 'People invited', R.invited.length ? R.invited.length + ' invited' : 'Invite at least one person', 8, '#cw-invite']] : []);
  }
  RENDER[8] = function () {
    $$('#cn-who .opt').forEach(function (o) { o.classList.toggle('is-on', o.dataset.vis === R.vis); });
    checksUI();
    var inv = $('#cw-invite');
    inv.hidden = !(R.vis === 'find' || R.vis === 'private');
    if (!inv.hidden) {
      $('#cw-inv-n').textContent = R.invited.length + ' invited';
      $('#cw-inv-note').textContent = R.vis === 'private' ? 'Only the people you invite can see this campaign.' : 'Invited people get your brief and can accept or reply.';
      $('#cw-inv-list').innerHTML = ranked().map(function (m) { return matchRow(m, true); }).join('');
    }
    summary();
  };
  function checksUI() {
    var cs = checks(), allOk = cs.every(function (c) { return c[0]; }), draft = R.vis === 'save' || !R.vis;
    $('#cw-checks').innerHTML = '<div class="card-head"><h3><i class="ph-duotone ph-list-checks"></i>' + (R.editing ? 'Before you save' : 'Before you go live') + '</h3></div>' + cs.map(function (c) {
      return '<div class="cw-check"><i class="ph-fill ph-' + (c[0] ? 'check-circle ok' : 'warning-circle no') + '"></i><div><b>' + esc(c[1]) + '</b><small>' + esc(c[2]) + '</small>' + (!c[0] && c[3] != null ? '<button type="button" class="link" data-jump="' + c[3] + '"' + (c[4] ? ' data-focus="' + c[4] + '"' : '') + '>Fix it</button>' : '') + '</div></div>';
    }).join('') + (draft || R.editing ? '' : allOk ? '' : '<p class="xs muted mt-8">Saving a draft is always possible.</p>');
    var L = { publish: ['broadcast', 'Publish'], find: ['paper-plane-tilt', 'Invite'], private: ['lock-simple', 'Invite'], save: ['floppy-disk', 'Save draft'] }[R.vis || 'publish'];
    if (R.editing) L = ['floppy-disk', 'Save changes'];
    var btn = $('#cw-launch');
    btn.innerHTML = '<i class="ph-bold ph-' + L[0] + '"></i><span>' + L[1] + '</span>';
    btn.disabled = !R.vis || (!draft && !allOk);
    var left = cs.filter(function (c) { return !c[0]; }), n = left.length + (R.vis ? 0 : 1), h1 = $('.step-pane[data-s="8"] h1'), sub = $('.step-pane[data-s="8"] .step-head p');
    if (!R.editing) {
      h1.innerHTML = R.vis === 'save' ? 'Save it for <span class="pk">later</span>' : n ? n + (n === 1 ? ' thing' : ' things') + ' left before you <span class="pk">publish</span>' : 'Your campaign is <span class="pk">ready</span>';
      sub.textContent = R.vis === 'save' ? 'Your campaign is kept as a draft. You can finish it any time.' : left.length ? 'Finish the points marked in "Before you go live", then publish.' : R.vis ? 'Everything is checked. Publish it when you like.' : 'Choose how to connect with your people.';
    }
    var why = $('#cw-why'); why.textContent = !btn.disabled ? '' : !R.vis ? 'Choose how to connect with your people first.' : 'Still to do: ' + left.map(function (c) { return c[1].toLowerCase(); }).join(', ') + '.'; why.hidden = !btn.disabled;
    if (R.vis === 'save' || !R.vis) btn.removeAttribute('data-done'); else btn.setAttribute('data-done', '../campaigns/');
  }
  // ST2: the page this campaign sends people to (picked at the top of Create a campaign, or changed here)
  var K = window.stLink;
  function linkId() { if (R.page !== undefined) return R.page; var v = ''; try { v = localStorage.getItem('st-cw-link') || ''; } catch (e) { v = ''; } return v; }
  function linkRow() {
    if (!K) return '';
    var p = linkId() ? K.page(linkId()) : null;
    return '<div class="cn-kv"><span>Linked page</span><b>' + (p ? '<a class="link" href="' + esc(K.url(p.path)) + '" target="_blank" rel="noopener">' + esc(p.name) + '</a> · ' + esc(p.type) : '<span class="muted">Not linked to a page yet</span>') + ' <button type="button" class="link" data-cw-link>' + (p ? 'Change' : 'Link a page') + '</button></b></div>';
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-cw-link]') || !window.stPagePicker) return;
    window.stPagePicker({ biz: 'grind', current: linkId(), returnTo: 'campaign-new', beforeCreate: function () { save(true); }, onPick: function (p) { R.page = p.id; try { localStorage.setItem('st-cw-link', p.id); } catch (er) { /* private mode */ } save(true); summary(); toast('Linked to ' + p.name); } });
  });
  function summary() {
    var st = function (k) { return (R.strategy[k] && R.strategy[k].v) || '—'; };
    $('#cw-summary').innerHTML = '<div class="card-head"><h3><i class="ph-duotone ph-clipboard-text"></i>' + esc(R.title || 'Your campaign') + '</h3><a class="link" href="#step-7" data-jump="7">Edit brief</a></div>'
      + linkRow()
      + '<div class="cn-kv"><span>Goals</span><b>' + esc(R.goals.join(', ') || '—') + '</b></div>'
      + '<div class="cn-kv"><span>Objective</span><b>' + esc(st('objective')) + '</b></div>'
      + '<div class="cn-kv"><span>Where</span><b>' + esc(st('geo')) + '</b></div>'
      + '<div class="cn-kv"><span>How people help</span><b>' + esc(R.help.map(function (k) { return HELP.filter(function (h) { return h[0] === k; })[0][1]; }).join(', ') || '—') + '</b></div>'
      + '<div class="cn-kv"><span>Content</span><b>' + esc(R.formats.map(function (k) { var f = fmt(k); return f ? f[1] : ''; }).join(', ') || '—') + '</b></div>'
      + '<div class="cn-kv"><span>Budget</span><b>' + esc(R.budget.mode === 'budget' ? (R.budget.total ? money(R.budget.total) + ' indicative' : 'Budget, no total yet') : R.budget.mode === 'offers' ? 'Receive offers' : R.budget.mode === 'discuss' ? 'Discuss prices directly' : '—') + '</b></div>';
  };

  // ---------------------------------------------------------------- validation per screen
  var VALID = {}, BAD = 'Enter a budget above £0, for example £500. Not sure yet? Choose "Receive offers" or "Discuss prices directly".';
  VALID[0] = function () { return err(0, persisted() || R.routePicked ? '' : 'Choose how you\'d like to begin.'); };
  VALID[1] = function () {
    if (!R.goals.length && (R.text || '').trim().length < 12) return err(1, 'Add at least one goal, or tell us in a sentence what you\'d like to achieve.');
    err(1, '');
    if (R.route === 'manual') return true;
    if (!parseBudget(R.text) && !R.missingAsked && !R.budget.mode) { askBudget(); return false; }
    aiFill(); toast('AI built your strategy and drafted the next steps. Check each one.');
    return true;
  };
  VALID[2] = function () {
    var empty = STRAT.filter(function (p) { return !((R.strategy[p[0]] || {}).v || '').trim(); }).map(function (p) { return p[1].toLowerCase(); });
    if (empty.length) return err(2, 'Fill in: ' + empty.join(', ') + '.');
    STRAT.forEach(function (p) { R.strategy[p[0]].ok = true; }); // "I'm happy with this strategy" confirms every part
    if (R.route === 'manual') manualBrief();
    return err(2, '');
  };
  VALID[3] = function () { return err(3, R.help.length ? '' : 'Choose at least one way people can help.'); };
  VALID[4] = function () {
    if (!R.formats.length) return err(4, 'Pick at least one format, or choose "Not sure".');
    var d = R.brief.deliv; if (!d || (!d.ok && !d.edited)) R.brief.deliv = { v: planText(), ai: true, ok: false };
    return err(4, '');
  };
  VALID[5] = function () { return true; };
  VALID[6] = function () {
    if (!R.budget.mode) return err(6, 'Choose how you want to agree costs.');
    if (R.budget.mode === 'budget' && !(+R.budget.total > 0)) { $('#cw-total').focus(); return err(6, BAD); }
    var c = R.brief.costs; if (!c || !c.ok) { var cur2 = R.brief.costs; R.brief.costs = cur2 && cur2.edited ? cur2 : { v: briefDraft().costs[0], ai: true, ok: false }; }
    return err(6, '');
  };
  VALID[7] = function () {
    if (!R.claimsOk) return err(7, 'Tick the claims check: you review every material claim before it goes out.');
    // approving confirms every section, except one that still has missing terms: that stays open to finish before publishing
    R.approved = true; R.briefOk = R.briefOk || {};
    BRIEF.forEach(function (s) { R.briefOk[s[0]] = !s[3].some(function (f) { return f[2] && !termOk(f[0]); }); });
    return err(7, '');
  };
  function askBudget() {
    R.missingAsked = true;
    var box = $('#cw-ask'); box.hidden = false;
    $('#cw-ask-q').textContent = 'Roughly how much would you like to spend? It helps us suggest the right number of people. You can change it later, or skip it.';
    $('#cw-ask-a').innerHTML = ['£250', '£500', '£1,000', 'Not sure yet'].map(function (v) { return '<button type="button" class="chip" data-toggle data-ask="' + v + '">' + v + '</button>'; }).join('');
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('#cw-ask-a .chip').focus();
  }

  // ---------------------------------------------------------------- Find people first (conversation-led route)
  var PP = { who: null, mine: false, theirs: false };
  function ppList() {
    $('#cw-pp').innerHTML = '<h2 id="m-people-t" style="font-size:22px;font-weight:900">Find people first</h2><p class="muted small">AI-recommended people for ' + esc(BRAND.name) + '. Start a conversation, agree the ideas together, then turn it into a campaign.</p>';
    $('#cw-pp-wrap').hidden = false;
    $('#cw-pp-list').innerHTML = PEOPLE.map(function (p) { return '<button type="button" class="cw-pp-card" data-pp="' + p.id + '"><img src="' + IMG + p.img + '" alt=""><span><b>' + esc(p.n) + '</b><small>' + esc(p.niche) + '</small><small>' + esc(p.area) + '</small></span></button>'; }).join('');
  }
  function ppConvo() {
    $('#cw-pp-wrap').hidden = true;
    var p = PEOPLE.filter(function (x) { return x.id === PP.who; })[0], first = p.n.split(' ')[0];
    $('#cw-pp').innerHTML = '<button type="button" class="link" data-pp-back><i class="ph-bold ph-arrow-left"></i>All people</button>'
      + '<div class="row mt-8" style="gap:12px"><img src="' + IMG + p.img + '" alt="" style="width:48px;height:48px;border-radius:50%;object-fit:cover"><div><h2 id="m-people-t" style="font-size:20px;font-weight:900">Conversation with ' + esc(p.n) + '</h2><small class="muted">' + esc(p.niche) + '</small></div></div>'
      + '<div class="cw-convo" aria-label="Conversation"><div class="cw-msg me">Hi ' + esc(first) + ', we\'re launching a new menu and want more weekday visits. Would you visit and share it?</div><div class="cw-msg">Love that! I could do a Reel of my first taste plus 3 Stories during the week of 5 Jan.</div><div class="cw-msg me">Perfect. We can offer £60 plus a free drink and dish.</div><div class="cw-msg">Sounds good. Can you use the Reel in ads too? And I\'d rather post on a weekend.</div></div>'
      + '<p class="cn-sec mt-16"><i class="ph-duotone ph-sparkle" style="color:var(--pink)"></i> What AI took from this conversation</p>'
      + '<div class="cw-terms"><div class="cw-term"><i class="ph-fill ph-check-circle" style="color:var(--green)"></i><span><b>Agreed:</b> 1 Instagram Reel of the first taste and 3 Stories</span></div><div class="cw-term"><i class="ph-fill ph-check-circle" style="color:var(--green)"></i><span><b>Agreed:</b> visit in the week of 5 Jan</span></div><div class="cw-term"><i class="ph-fill ph-check-circle" style="color:var(--green)"></i><span><b>Agreed:</b> £60 plus a free drink and dish</span></div>'
      + '<div class="cw-term"><i class="ph-fill ph-warning-circle" style="color:#C77A00"></i><span><b>Not resolved:</b> can ' + esc(BRAND.name) + ' use the Reel in paid ads?</span></div><div class="cw-term"><i class="ph-fill ph-warning-circle" style="color:#C77A00"></i><span><b>Not resolved:</b> weekday or weekend posting date</span></div></div>'
      + '<p class="xs muted mt-8">Only agreed terms go into the campaign. Unresolved points are flagged for both of you to decide.</p>'
      + '<div class="card card-soft mt-12" style="padding:14px"><label class="check"><input type="checkbox" id="cw-pp-mine"' + (PP.mine ? ' checked' : '') + '> ' + esc(BRAND.name) + ' confirms the agreed terms</label>'
      + '<div class="row wrap mt-8" style="gap:8px;align-items:center">' + (PP.theirs ? '<span class="badge b-green no-dot"><i class="ph-bold ph-check"></i>' + esc(first) + ' confirmed the agreed terms</span>' : '<button type="button" class="btn btn-sm btn-ghost" data-pp-ask>Ask ' + esc(first) + ' to confirm</button><small class="muted" id="cw-pp-wait"></small>') + '</div></div>'
      + '<div class="row-between mt-16"><a class="btn btn-ghost" href="../messages/">Open in Messages</a><button type="button" class="btn btn-primary" data-pp-make' + (PP.mine && PP.theirs ? '' : ' disabled') + '>Turn into a campaign <i class="ph-bold ph-arrow-right"></i></button></div>'
      + '<p class="xs muted mt-8" id="cw-pp-need">' + (PP.mine && PP.theirs ? '' : 'Both of you need to confirm the terms first.') + '</p>';
  }
  function ppMake() {
    var p = PEOPLE.filter(function (x) { return x.id === PP.who; })[0];
    R.route = 'people'; R.routePicked = true;
    R.convo = { who: p.id, name: p.n };
    R.text = 'Turned from my conversation with ' + p.n + ': a visit to try the new menu, with a Reel and Stories.';
    R.goals = ['Get more customers', 'Create content'];
    aiFill();
    R.help = ['experience', 'createshare']; R.formats = ['experience', 'personal']; R.plan = { experience: 1, personal: 3 };
    R.budget = { mode: 'discuss', total: '' };
    if (R.invited.indexOf(p.id) < 0) R.invited.push(p.id);
    aiBrief();
    R.brief.title = { v: 'New Menu Visit with ' + p.n, ok: false };
    R.brief.deliv = { v: '1 × Instagram Reel of the first taste (30–60 seconds)\n3 × Instagram Stories', ok: false, agreed: true };
    R.brief.costs = { v: '£60 plus a free drink and dish (agreed with ' + p.n + ').', ok: false, agreed: true };
    R.brief.visit = { v: 'Visit in the week of 5 Jan (agreed).', ok: false, agreed: true };
    R.brief.rights = { v: '', ok: false }; // unresolved: ads use
    R.brief.dates = { v: 'Visit in the week of 5 Jan. Posting date: not agreed yet, decide with ' + p.n + '.', ok: false };
    R.reached = 7; save(true);
    window.stCloseModal ? window.stCloseModal() : $$('.modal.is-on').forEach(function (m) { m.classList.remove('is-on'); });
    $('#m-people').classList.remove('is-on');
    toast('Campaign drafted from your agreed conversation. Unresolved points are flagged.');
    go(7);
  }

  // ---------------------------------------------------------------- events
  document.addEventListener('click', function (e) {
    var t = e.target;
    var nx = t.closest('[data-cw-next]'); if (nx) { e.preventDefault(); var s = +nx.dataset.cwNext;
      if (s === 0) {
        var r = $('#cw-route .opt.is-on'); if (!r) { err(0, 'Choose how you\'d like to begin.'); return; }
        err(0, ''); R.route = r.dataset.route; R.routePicked = true;
        if (R.route === 'people') { PP = { who: null, mine: false, theirs: false }; ppList(); openModal('m-people'); return; }
      }
      next(s); return; }
    if (t.closest('[data-cw-back]')) { e.preventDefault(); go(cur - 1); return; }
    if (t.closest('[data-cw-manual]')) { R.route = 'manual'; err(1, ''); RENDER[1](); save(); toast('Switched to creating your own campaign. AI suggestions are optional.'); return; }
    var stp = t.closest('#cw-steps a'); if (stp) { e.preventDefault(); if (stp.getAttribute('aria-disabled') !== 'true') go(+stp.dataset.s); return; }
    var jp = t.closest('[data-jump]'); if (jp) { e.preventDefault(); var fs = jp.dataset.focus;
      if (+jp.dataset.jump !== cur || !fs) go(+jp.dataset.jump, !fs);
      if (fs) setTimeout(function () { var el = $(fs); if (!el) return; var d = el.closest('details'); if (d) d.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus({ preventScroll: true }); }, 60);
      return; }
    var ro = t.closest('#cw-route .opt'); if (ro) { setTimeout(function () { err(0, ''); }, 0); return; }
    if (t.closest('#cw-example')) { $('#cw-text').value = R.text = 'I want more people in Manchester to visit my restaurant during the week. We have a new menu and around £500.'; save(); return; }
    var g = t.closest('[data-goal]'); if (g) { setTimeout(function () { R.goals = $$('#cw-goals .opt.is-on').map(function (o) { o.setAttribute('aria-checked', 'true'); return o.dataset.goal; }); $$('#cw-goals .opt:not(.is-on)').forEach(function (o) { o.setAttribute('aria-checked', 'false'); }); err(1, ''); save(); }, 0); return; }
    var ra = t.closest('[data-rm-asset]'); if (ra) { R.assets.splice(+ra.dataset.rmAsset, 1); assets(); save(); return; }
    var ask = t.closest('[data-ask]'); if (ask) { var v = ask.dataset.ask; if (/£/.test(v)) R.budget = { mode: 'budget', total: +v.replace(/[£,]/g, '') }; $('#cw-ask').hidden = true; save(); next(1); return; }
    var sa = t.closest('[data-st-ai]'); if (sa) { var k = sa.dataset.stAi; if (!R.strategy[k] || !R.strategy[k].v) { var p = STRAT.filter(function (x) { return x[0] === k; })[0]; R.strategy[k] = { v: strat(k).list[0], why: strat(k).why, ok: false, n: 0, ai: true }; } else aiStrategy(k); RENDER[2](); save(); var nf = $('#st-' + k); if (nf) nf.focus(); return; }
    var so = t.closest('[data-st-ok]'); if (so) { var k2 = so.dataset.stOk, st = R.strategy[k2] || (R.strategy[k2] = { v: '' }); if (!st.ok && !(st.v || '').trim()) { toast('Write something first, or ask AI to suggest it.', 'warn'); return; } st.ok = !st.ok; RENDER[2](); save(); var b2 = $('[data-st-ok="' + k2 + '"]'); if (b2) b2.focus(); return; }
    var hp = t.closest('[data-help]'); if (hp) { setTimeout(function () { R.help = $$('#cw-help .opt.is-on').map(function (o) { return o.dataset.help; }); $$('#cw-help .opt').forEach(function (o) { o.setAttribute('aria-checked', o.classList.contains('is-on')); }); autoPosting(); $$('#cw-posting .chip').forEach(function (c) { c.classList.toggle('is-on', c.dataset.post === R.posting); }); postingWhy(); err(3, ''); save(); }, 0); return; }
    var po = t.closest('[data-post]'); if (po) { setTimeout(function () { R.posting = po.dataset.post; R.postingSet = true; save(); }, 0); return; }
    var fx = t.closest('[data-fx]'); if (fx) { e.stopPropagation(); var fcard = fx.closest('.opt'); setTimeout(function () { var on = R.formats.indexOf(fx.dataset.fx) > -1; fcard.classList.toggle('is-on', on); fcard.setAttribute('aria-checked', on); }, 0); var f = fmt(fx.dataset.fx); $('#cw-fx').innerHTML = '<h2 id="m-format-t" style="font-size:22px;font-weight:900">' + esc(f[1]) + '</h2><p class="muted">' + esc(f[2]) + '</p><img src="' + IMG + f[3] + '" alt="Example: ' + esc(f[1]) + '" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin-top:12px"><div class="cn-kv mt-12"><span>Example concept</span><b>' + esc(noMenu(f[4])) + '</b></div><div class="cn-kv"><span>Channel</span><b>' + esc(f[5]) + '</b></div><div class="cn-kv"><span>Length</span><b>' + esc(f[6]) + '</b></div><div class="cn-kv"><span>Suggested quantity</span><b>' + f[7] + ' per person</b></div><div class="row-between mt-16"><button class="btn btn-ghost" data-close>Close</button><button class="btn btn-primary" data-close data-fx-add="' + f[0] + '">' + (R.formats.indexOf(f[0]) > -1 ? 'Keep in my plan' : 'Add to my plan') + '</button></div>'; openModal('m-format'); return; }
    var fa = t.closest('[data-fx-add]'); if (fa) { if (R.formats.indexOf(fa.dataset.fxAdd) < 0) R.formats.push(fa.dataset.fxAdd); RENDER[4](); save(); return; }
    var fm = t.closest('[data-fmt]'); if (fm) { setTimeout(function () {
      if (fm.dataset.fmt === 'notsure') { fm.classList.remove('is-on'); Object.keys(FORMAT_AI).forEach(function (k) { if (R.formats.indexOf(k) < 0) R.formats.push(k); }); toast('AI picked 3 formats that suit your goals. Change anything you like.'); }
      else R.formats = $$('#cw-formats .opt.is-on').map(function (o) { return o.dataset.fmt; }).filter(function (k) { return k !== 'notsure'; });
      RENDER[4](); err(4, ''); save(); }, 0); return; }
    var pq = t.closest('[data-pq]'); if (pq) { var k3 = pq.dataset.k, f3 = fmt(k3); R.plan[k3] = Math.max(1, Math.min(10, (R.plan[k3] || f3[7]) + +pq.dataset.pq)); plan(); save(); var b3 = $('[data-pq="' + pq.dataset.pq + '"][data-k="' + k3 + '"]'); if (b3) b3.focus(); return; }
    var fv = t.closest('[data-fv]'); if (fv) { setTimeout(function () { var grp = fv.closest('[data-fg]').dataset.fg; if (grp === 'reach' || grp === 'size') R.people[grp] = $('[data-fg="' + grp + '"] .chip.is-on') ? $('[data-fg="' + grp + '"] .chip.is-on').dataset.fv : ''; else R.people[grp] = $$('[data-fg="' + grp + '"] .chip.is-on').map(function (c) { return c.dataset.fv; }); $$('[data-fg="' + grp + '"] .chip').forEach(function (c) { c.setAttribute('aria-pressed', c.classList.contains('is-on')); }); matches(); save(); }, 0); return; }
    var bm = t.closest('[data-bm]'); if (bm) { setTimeout(function () { R.budget.mode = bm.dataset.bm; $('#cw-total-card').hidden = R.budget.mode !== 'budget'; costs(); err(6, ''); save(); }, 0); return; }
    var bai = t.closest('[data-bf-ai]'); if (bai) { var k4 = bai.dataset.bfAi; var cur4 = R.brief[k4]; if (cur4) { cur4.edited = false; } aiBrief(k4); RENDER[7](); save(); var nf4 = $('#bf-' + k4); if (nf4) nf4.focus(); return; }
    var bo = t.closest('[data-bf-opt]'); if (bo) { var ta = $('#bf-' + bo.dataset.bfOpt); ta.value = bo.textContent; ta.dispatchEvent(new Event('input', { bubbles: true })); return; }
    var sok = t.closest('[data-sec-ok]'); if (sok) { R.briefOk = R.briefOk || {}; var sk = sok.dataset.secOk;
      if (sk === 'commercial' && !R.briefOk[sk] && missingTerms().length) { RENDER[7](); toast('Finish first: ' + missingTerms().join(', ') + '.', 'warn'); return; } R.briefOk[sk] = !R.briefOk[sk]; if (!R.briefOk[sk]) R.approved = false; RENDER[7](); save(); var b5 = $('[data-sec-ok="' + sk + '"]'); if (b5) b5.focus(); return; }
    var vo = t.closest('#cn-who .opt'); if (vo) { setTimeout(function () { R.vis = vo.dataset.vis; RENDER[8](); save(); }, 0); return; }
    var iv = t.closest('[data-invite]'); if (iv) { var id = iv.dataset.invite, i = R.invited.indexOf(id); if (i > -1) R.invited.splice(i, 1); else R.invited.push(id);
      var on = R.invited.indexOf(id) > -1; iv.className = 'btn btn-sm ' + (on ? 'btn-soft' : 'btn-primary'); iv.setAttribute('aria-pressed', on); iv.innerHTML = on ? '<i class="ph-bold ph-check"></i>Invited' : 'Invite';
      $('#cw-inv-n').textContent = R.invited.length + ' invited'; checksUI(); save(); return; }
    var pr = t.closest('[data-person]'); if (pr) { var pp = PEOPLE.filter(function (x) { return x.id === pr.dataset.person; })[0]; $('#cw-px').innerHTML = '<div class="row" style="gap:14px"><img src="' + IMG + pp.img + '" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover"><div><h2 id="m-person-t" style="font-size:22px;font-weight:900">' + esc(pp.n) + '</h2><small class="muted">' + esc(pp.niche) + '</small></div></div><div class="cn-kv mt-16"><span>Where</span><b>' + esc(pp.area) + '</b></div><div class="cn-kv"><span>Platforms</span><b>' + esc(pp.fanTxt) + '</b></div><div class="cn-kv"><span>Experience</span><b>' + esc(pp.exp) + '</b></div><div class="cn-kv"><span>Followers</span><b>' + pp.fol + 'k (audience size, not reach)</b></div><div class="cn-kv"><span>Rating</span><b>' + (pp.rating ? pp.rating.toFixed(1) + ' from ' + pp.collabs + ' collaborations' : 'No ratings yet') + '</b></div><div class="cn-kv"><span>Engagement data</span><b>' + (pp.eng ? 'Verified, shared with brands' : 'Not shared yet') + '</b></div><h3 class="mt-16" style="font-size:16px;font-weight:800">Content</h3><div id="cw-pxc" class="mt-8"></div><div class="row-between mt-16"><a class="btn btn-ghost" href="../messages/">Message</a><button class="btn btn-primary" data-close>Close</button></div>'; if (window.stContent) stContent.render($('#cw-pxc'), pp.n); openModal('m-person'); return; }
    var ppc = t.closest('[data-pp]'); if (ppc) { PP = { who: ppc.dataset.pp, mine: false, theirs: false }; ppConvo(); return; }
    if (t.closest('[data-pp-back]')) { ppList(); return; }
    if (t.closest('[data-pp-ask]')) { var w = $('#cw-pp-wait'); if (w) w.textContent = 'Waiting for a reply…'; setTimeout(function () { PP.theirs = true; ppConvo(); toast('They confirmed the agreed terms.'); }, 900); return; }
    if (t.closest('[data-pp-make]')) { if (PP.mine && PP.theirs) ppMake(); return; }
    if (t.closest('#cw-exit')) { save(true); location.href = '../campaigns/?saved=' + encodeURIComponent(R.id); return; }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'cw-pp-mine') { PP.mine = t.checked; ppConvo(); var c = $('#cw-pp-mine'); if (c) c.focus(); return; }
    if (t.id === 'cw-upload') { var up = t.files[0]; if (!up) return; var had = R.assets.indexOf(up.name) > -1; if (!had) R.assets.push(up.name); t.value = ''; assets(); save(); toast(had ? up.name + ' replaced with the new file' : up.name + ' added to this campaign'); return; } // one file at a time, the same name replaces the earlier file (QA B-301)
    if (t.dataset.ev) { R.people.evidence = $$('[data-ev]:checked').map(function (c) { return c.dataset.ev; }); matches(); save(); return; }
    if (t.id === 'cw-claims') { R.claimsOk = t.checked; if (t.checked) err(7, ''); save(); return; }
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'cw-text') { R.text = t.value; if (t.value.trim().length >= 12) err(1, ''); save(); return; }
    if (t.id === 'cw-links') { R.links = t.value; save(); return; }
    if (t.dataset.st) { var s = R.strategy[t.dataset.st] || (R.strategy[t.dataset.st] = {}); s.v = t.value; s.edited = true; if (s.ok) { s.ok = false; var card = t.closest('.cw-part'); card.classList.remove('is-ok'); } save(); return; }
    if (t.dataset.pf === 'areas') { R.people.areas = t.value; save(); return; }
    if (t.dataset.pf === 'radius') { R.people.radius = +t.value; $('#cw-rv').textContent = t.value + (t.value === '1' ? ' mile' : ' miles'); matches(); save(); return; }
    if (t.id === 'cw-total') { var bv0 = +t.value; R.budget.total = bv0 > 0 ? bv0 : ''; var bad = t.validity.badInput || t.value !== '' && !(bv0 > 0); $('#cw-err-6').textContent = bad ? BAD : ''; t.classList.toggle('is-bad', bad); t.setAttribute('aria-invalid', bad); costs(); save(); return; }
    if (t.dataset.bf) {
      // typing in a confirmed section reopens it, so it has to be confirmed again (QA B-015)
      var bs = secOf(t.dataset.bf); if (bs && R.briefOk && R.briefOk[bs]) { R.briefOk[bs] = false; R.approved = false; var bv = t.value, bp = t.selectionStart, bid = t.id; (R.brief[t.dataset.bf] || (R.brief[t.dataset.bf] = {})).v = bv; RENDER[7](); t = $('#' + bid); t.focus({ preventScroll: true }); t.setSelectionRange(bp, bp); }
      var b = R.brief[t.dataset.bf] || (R.brief[t.dataset.bf] = {}); b.v = t.value; b.edited = true; var fld = t.closest('.cw-field'); if (fld && TERMS[t.dataset.bf]) $$('[data-bf-opt]', fld).forEach(function (c) { c.classList.toggle('is-on', c.textContent === t.value); });
      var fo = BRIEF[4][3].some(function (x) { return x[0] === t.dataset.bf; }); if (fld && fo && !termOk(t.dataset.bf)) fld.classList.add('is-missing'); else if (fld && t.value.trim()) { fld.classList.remove('is-missing'); var m = $('.cw-miss', fld); if (m) m.remove(); } save(); return; }
  });
  // keyboard: option cards act like buttons
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.opt[tabindex]')) { e.preventDefault(); e.target.click(); }
  });
  // pop-outs: focus moves in, and goes back to what opened it when it closes (Esc, X or outside)
  function openModal(id) {
    var m = document.getElementById(id); if (!m) return;
    var back = document.activeElement;
    m.classList.add('is-on');
    setTimeout(function () { var f = m.querySelector('.modal-box button:not(.modal-x), .modal-box a[href], .modal-box input, .modal-x'); if (f) f.focus(); }, 40);
    var ob = new MutationObserver(function () {
      if (m.classList.contains('is-on')) return;
      ob.disconnect();
      if (back && document.body.contains(back)) back.focus({ preventScroll: true });
    });
    ob.observe(m, { attributes: true, attributeFilter: ['class'] });
  }
  addEventListener('hashchange', function () { var m = location.hash.match(/step-(\d+)/); if (m && +m[1] !== cur) go(+m[1]); });

  // ---------------------------------------------------------------- publish (campaign-check.js runs first and can block it)
  function needReview() { try { return (JSON.parse(localStorage.getItem('st-adm-settings') || '{}') || {}).bc !== false; } catch (e) { return true; } }
  $('#cw-launch').addEventListener('click', function () {
    var v = R.vis || 'save';
    if (v === 'save') { R.status = 'draft'; save(true); location.href = '../campaigns/?saved=' + encodeURIComponent(R.id); return; }
    var cs = checks(); if (!cs.every(function (c) { return c[0]; })) { toast('Finish the checks first.', 'warn'); return; }
    if (R.editing) { save(true); location.href = '../campaign/?c=' + encodeURIComponent(R.id) + '&edited=1'; return; }
    var rev = v === 'publish' && needReview(); // open campaigns are checked by Social Tap first; invited people see theirs at once (QA B-228)
    R.status = v === 'private' ? 'private' : rev ? 'submitted' : 'live'; R.launched = Date.now();
    if (v === 'publish') {
      var list = []; try { list = JSON.parse(localStorage.getItem('st-broadcast') || '[]'); } catch (er) { list = []; }
      var title = R.title || 'New campaign';
      var bv = function (k) { return String((R.brief[k] || {}).v || '').trim(); };
      list = list.filter(function (c) { return c.title !== title; });
      list.unshift({ cid: R.id, wait: rev, title: title, desc: ((R.brief.objective || {}).v || R.text || '').slice(0, 160), reward: R.budget.mode === 'budget' && R.budget.total ? 'Budget ' + money(R.budget.total) : R.budget.mode === 'offers' ? 'Make an offer' : 'Negotiable', extra: R.budget.mode === 'budget' && R.budget.total ? 'total, split across people' : '', due: new Date(Date.now() + 28 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), img: 'post12.jpg',
        deliv: bv('deliv'), posting: bv('posting'), restrict: bv('restrict'), dates: bv('dates'), usage: [bv('rights'), bv('rightsDur')].filter(Boolean).join(' · '), channels: bv('channels') });
      try { localStorage.setItem('st-broadcast', JSON.stringify(list.slice(0, 5))); } catch (er) { /* private mode */ }
    }
    R.page = linkId();
    save(true);
    if (K) K.publish({ id: R.id, title: R.title || (R.brief.title && R.brief.title.v) || 'New campaign', biz: 'grind', goal: 'content', comm: 10, page: R.page || '', creators: (R.invited || []).filter(function (k) { return K.CREATORS[k]; }).concat((R.invited || []).some(function (k) { return K.CREATORS[k]; }) ? [] : ['maya']), img: 'post12.jpg', status: R.status });
    location.href = '../campaign/?c=' + encodeURIComponent(R.id) + '&new=' + (rev ? 'review' : v);
  });

  // ---------------------------------------------------------------- start
  load();
  if (R.editing) {
    document.title = 'Edit ' + R.title + ' · Social Tap'; document.body.classList.add('cw-editing');
    $('.page-head h1').innerHTML = 'Edit <span class="pk">campaign</span>'; $('#cw-crumb').textContent = R.title;
    var rh = $('.step-pane[data-s="8"] .step-head'); rh.querySelector('h1').innerHTML = 'Save your <span class="pk">changes</span>'; rh.querySelector('p').textContent = 'Check your brief and save. People you already work with keep what you agreed.';
  }
  var hm = location.hash.match(/step-(\d+)/), start = hm ? +hm[1] : (persisted() || R.reached ? R.at : 0);
  if (Q.get('saved') === '0') start = 0;
  go(Math.min(start, R.reached), false);
  if (persisted()) { var ud = new Date(R.updated || Date.now()); $('#cw-saved').innerHTML = '<i class="ph-bold ph-check-circle"></i>Autosaved · ' + ('0' + ud.getHours()).slice(-2) + ':' + ('0' + ud.getMinutes()).slice(-2); $('#cw-crumb').textContent = R.title || 'New campaign'; if (start > 0 && Q.get('c') && !R.editing) toast('Welcome back. We saved your progress at step ' + cur + '.'); }
})();
