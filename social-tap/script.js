/* Social Tap · Homepage interactions
   Everything shown in matches, feed, ticker and counters is EXAMPLE DATA for the demo. */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const gbp = (n, dp = 0) => '£' + Number(n).toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  const gbp2 = n => gbp(n, n % 1 ? 2 : 0);
  const compact = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'm' : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace('.0', '') + 'k' : String(Math.round(n));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  const toastEl = $('#toast'); let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); };
  $$('[data-toast]').forEach(el => el.addEventListener(el.tagName === 'FORM' ? 'submit' : 'click', e => { e.preventDefault(); toast(el.dataset.toast); if (el.reset) el.reset(); }));

  /* ---------- Header ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  document.addEventListener('click', e => { if (!e.target.closest('.nav-drop')) $$('.nav-drop').forEach(x => x.classList.remove('is-open')); });
  /* mobile drawer: see ui.js */

  /* ---------- Brand / Community side ---------- */
  const brief = $('#brief');
  const pill = $('.mode-pill');
  const placePill = () => { const a = $('.mode-btn.is-active'); if (!a.offsetWidth) return; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft - 5}px)`; };
  let showCoursesFn = null;
  // Home hero collage: main photo, then the small photos and labels pop in one by one (like Pricing)
  function popHero(at) {
    const side = document.querySelector('.hero-side.is-on');
    if (!side || !window.gsap) return null;
    const q = sel => side.querySelectorAll(sel);
    return gsap.timeline({ delay: at, defaults: { ease: 'power3.out', overwrite: 'auto' } })
      .fromTo(q('.hero-photo'), { scale: .94, opacity: 0 }, { scale: 1, opacity: 1, duration: .8 })
      .fromTo(q('.hero-mini'), { scale: 0 }, { scale: 1, duration: .5, stagger: .1, ease: 'back.out(2)' }, '-=.5')
      .fromTo(q('.float-tag'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .1 }, '-=.4');
  }
  // quiet: switch without the swap animation (used on page load, where the hero entrance animates everything)
  function setMode(mode, quiet) {
    if (document.body.dataset.mode === mode) return;
    document.body.dataset.mode = mode;
    $$('.mode-btn').forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    $$('.swap').forEach(s => s.hidden = s.dataset.for !== mode);
    $$('[data-only]').forEach(s => s.hidden = s.dataset.only !== mode);
    $$('.hero-img').forEach(i => i.classList.toggle('is-on', i.dataset.for === mode));
    $$('.hero-side').forEach(i => i.classList.toggle('is-on', i.dataset.for === mode));
    $$('[data-brand][data-person]').forEach(el => {
      const v = el.dataset[mode];
      if (el.tagName === 'IMG') el.src = v; else el.textContent = v;
    });
    $$('[data-ic-brand]').forEach(i => i.className = 'ph-duotone ' + (mode === 'brand' ? i.dataset.icBrand : i.dataset.icPerson));
    if (showCoursesFn) showCoursesFn(mode === 'brand' ? 'brand' : 'member');
    placePill();
    if (quiet) return;
    if (window.gsap && !reduced) popHero(0);
    if (window.gsap && !reduced) gsap.fromTo('.swap:not([hidden]) > *', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .06, ease: 'power3.out' });
  }
  $$('.mode-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  addEventListener('resize', placePill); addEventListener('load', placePill); placePill();
  if (document.fonts) document.fonts.ready.then(placePill);
  // links that belong to one side switch to it first, then the browser scrolls
  $$('[data-mode-link]').forEach(a => a.addEventListener('click', () => setMode(a.dataset.modeLink)));
  // "For Brands" / "For Community" in the menu: open the home page on that side, from any page
  const goSide = (mode, smooth, quiet) => {
    setMode(mode, quiet);
    $$('.nav-drop').forEach(x => x.classList.remove('is-open'));
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    scrollTo({ top: 0, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  };
  $$('[data-mode-top]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    history.replaceState(null, '', a.dataset.modeTop === 'brand' ? '#for-brands' : '#for-community');
    goSide(a.dataset.modeTop, true);
  }));
  const fromHash = quiet => {
    if (location.hash === '#for-community') goSide('person', false, quiet);
    else if (location.hash === '#for-brands') goSide('brand', false, quiet);
    else if (/^#[\w-]+$/.test(location.hash)) {   // a section that belongs to one side (e.g. #join from the phone menu on another page)
      const t = document.querySelector(location.hash);
      if (t && t.dataset.only) {
        setMode(t.dataset.only, true); requestAnimationFrame(() => t.scrollIntoView());
        // photos and sliders above still settle for a moment: keep the section in place until then, or until the visitor moves (QA W-019)
        let moved = false, n = 0;
        ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { moved = true; }, { once: true, passive: true }));
        const hold = setInterval(() => {
          if (moved || ++n > 14) { clearInterval(hold); return; }
          if (n > 3 && Math.abs(t.getBoundingClientRect().top - 90) > 6) t.scrollIntoView({ behavior: 'instant' });
        }, 250);
      }
    }
  };
  fromHash(true); addEventListener('hashchange', () => fromHash(false));
  // shared nav items point to the matching section on each side
  const NAV = { how: { brand: '#how', person: '#how-people' }, pricing: { brand: '#pricing', person: '#earnings' } };
  $$('[data-nav]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    $(NAV[a.dataset.nav][document.body.dataset.mode]).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }));

  /* ---------- Brief box ---------- */
  const searchBar = $('#searchForm');
  const counter = (ta, out) => { const u = () => out.textContent = ta.value.length.toLocaleString('en-GB'); ta.addEventListener('input', u); u(); return u; };
  const updBriefCount = counter(brief, $('#briefCount'));
  function focusSearch() {
    setMode('brand');
    $('#search').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => { brief.focus({ preventScroll: true }); searchBar.classList.add('is-glow'); setTimeout(() => searchBar.classList.remove('is-glow'), 1600); }, 500);
  }
  $$('[data-focus-search]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); focusSearch(); }));
  $$('.brief-chips .chip').forEach(c => c.addEventListener('click', () => { brief.value = c.dataset.brief; updBriefCount(); brief.focus(); }));

  /* ---------- Brief understanding (simple keyword demo) ---------- */
  const CITIES = ['Leeds', 'Manchester', 'London', 'Bristol', 'Birmingham', 'Liverpool', 'Glasgow', 'Edinburgh', 'Sheffield', 'Newcastle', 'Nottingham', 'Cardiff', 'Brighton', 'Leicester', 'Belfast', 'York', 'Oxford', 'Cambridge', 'Bath', 'Norwich'];
  const AREAS = {
    Leeds: ['Headingley', 'Chapel Allerton', 'Kirkstall', 'Roundhay', 'City Centre', 'Horsforth'],
    Manchester: ['Ancoats', 'Didsbury', 'Chorlton', 'Northern Quarter', 'Salford', 'Levenshulme'],
    London: ['Peckham', 'Hackney', 'Brixton', 'Camden', 'Shoreditch', 'Clapham'],
    Bristol: ['Clifton', 'Stokes Croft', 'Bedminster', 'Southville', 'Redland', 'Harbourside'],
    Birmingham: ['Digbeth', 'Moseley', 'Jewellery Quarter', 'Harborne', 'Kings Heath', 'Edgbaston']
  };
  const TOPICS = [
    { re: /caf[eé]|coffee|brunch|restaurant|food|bakery|bar|pub|menu|takeaway/i, tags: ['Food & Drink', 'Brunch', 'Coffee', 'Local eats'] },
    { re: /skin|beauty|serum|make ?up|hair|salon|cosmetic|nail/i, tags: ['Beauty', 'Skincare', 'Self-care', 'Clean beauty'] },
    { re: /gym|fitness|yoga|pilates|run|sport|wellness|health/i, tags: ['Fitness', 'Wellness', 'Healthy living', 'Running'] },
    { re: /music|event|festival|gig|club|concert|night|ticket/i, tags: ['Music', 'Events', 'Nightlife', 'Students'] },
    { re: /fashion|cloth|wear|shoe|trainer|style|boutique|jewel/i, tags: ['Fashion', 'Style', 'Sneakers', 'Thrifting'] },
    { re: /tech|app|gaming|game|gadget|software/i, tags: ['Tech', 'Gaming', 'Gadgets', 'Productivity'] },
    { re: /pet|dog|cat|vet|groom/i, tags: ['Pets', 'Dog walks', 'Pet care', 'Outdoors'] },
    { re: /kid|family|parent|baby|mum|dad|school/i, tags: ['Parenting', 'Family days', 'Kids', 'Local mums'] },
    { re: /home|interior|furniture|garden|decor|plant/i, tags: ['Home & Living', 'Interiors', 'DIY', 'Plants'] },
    { re: /travel|hotel|holiday|tour|stay/i, tags: ['Travel', 'Weekend breaks', 'Adventure', 'Foodie trips'] }
  ];
  const GENERIC = ['Local life', 'Lifestyle', 'Shopping', 'Small business'];
  function parseBrief(text) {
    const city = CITIES.find(c => new RegExp('\\b' + c + '\\b', 'i').test(text)) || null;
    const topic = TOPICS.find(t => t.re.test(text));
    const tags = topic ? topic.tags : GENERIC;
    const students = /student|uni/i.test(text);
    return { city, tags, students };
  }

  /* ---------- "Refine with AI" (demo): turns notes into a structured brief with simple rules ---------- */
  const GOALS = [
    [/launch|new (product|range|menu|serum|collection)|drop\b/i, 'Launch a new product'],
    [/event|gig|festival|ticket|night|concert/i, 'Promote an event'],
    [/sales|sell|orders|shop online|revenue|conversions?/i, 'Increase sales'],
    [/aware|noticed|known|visibility|brand/i, 'Build brand awareness'],
    [/customers|footfall|members|bookings|local/i, 'Win new local customers'],
    [/content|ugc|videos?|photos?/i, 'Create standout content']
  ];
  const CONTENT = [
    [/review|testimonial/i, 'Honest reviews'], [/unbox/i, 'Unboxing'], [/video|reel|tiktok/i, 'UGC videos'],
    [/photo|picture|image/i, 'UGC photos'], [/stor(y|ies)/i, 'Stories'], [/code|discount|offer|referral/i, 'Offer codes'],
    [/how[- ]to|demo|tutorial/i, 'How-to demos'], [/ticket link/i, 'Ticket links']
  ];
  const AUDIENCE = [
    [/student|uni/i, 'Students'], [/\b(families|parents?|mums?|dads?|kids?)\b/i, 'Families'], [/young professional/i, 'Young professionals'],
    [/foodie|food lover/i, 'Foodies'], [/beauty/i, 'Beauty lovers'], [/fitness|gym|running|runner/i, 'Fitness fans'],
    [/music/i, 'Music fans'], [/fashion|style/i, 'Style fans'], [/pet|dog/i, 'Pet owners'], [/local|nearby|area/i, 'Locals nearby']
  ];
  const TIMES = [/(january|february|march|april|may|june|july|august|september|october|november|december)/i, /(weekends?|this month|next month|summer|christmas|launch day|spring|autumn|winter)/i];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function refineBrief(text) {
    const info = parseBrief(text);
    const first = text.split(/(?<=[.!?])\s|\n/)[0].replace(/^(we('| a)re|we are|i('| a)m|i run|i own|my business is|our business is)\s+/i, '').replace(/[.!?]+$/, '');
    const what = cap(first.length > 90 ? first.slice(0, 88).replace(/\s\S*$/, '') + '…' : first);
    const goal = (GOALS.find(g => g[0].test(text)) || [0, 'Win new customers'])[1];
    const aud = [...new Set(AUDIENCE.filter(a => a[0].test(text)).map(a => a[1]))];
    const who = (aud.length ? aud.slice(0, 3) : info.tags.slice(0, 2).map(t => t + ' fans')).join(', ') + (info.city ? ' in ' + info.city : ' across the UK');
    const types = [...new Set(CONTENT.filter(c => c[0].test(text)).map(c => c[1]))];
    const content = (types.length ? types : ['Stories & posts', 'Recommendations']).slice(0, 3).join(', ');
    const when = TIMES.map(r => (text.match(r) || [])[1]).filter(Boolean);
    const specifics = [info.city ? 'Focus on ' + info.city + ' and nearby areas' : 'Open to people across the UK', when.length ? 'Timing: ' + when.map(cap).join(', ') : 'Timing to agree with your people'].join(' · ');
    return { what, goal, who, content, specifics, info };
  }

  /* ---------- People pool (example data) ---------- */
  const POOL = [
    ['Amara O.', 'p1'], ['Kwame A.', 'p2'], ['Mei L.', 'p3'], ['Tom R.', 'p4'], ['Sasha K.', 'p5'], ['Ravi P.', 'p6'],
    ['Zoe M.', 'p7'], ['Leo D.', 'p8'], ['Ellie W.', 'p9'], ['Rosa G.', 'p10'], ['Dan H.', 'p11'], ['Lina B.', 'p12'],
    ['Jess T.', 'p13'], ['Sam C.', 'p14'], ['Hannah F.', 'p15'], ['Niamh R.', 'p16']
  ];
  const BADGES = [
    ['Local Voice', 'var(--pink)', 'ph-map-pin'], ['Niche Expert', 'var(--purple)', 'ph-star'], ['Rising Creator', 'var(--orange)', 'ph-trend-up'],
    ['Community Champion', 'var(--green)', 'ph-heart'], ['Verified', 'var(--blue)', 'ph-seal-check']
  ];
  const EXTRA = ['Dog walks', 'Weekend markets', 'Live music', 'Thrifting', 'Running', 'Photography', 'Cooking', 'Gaming', 'Books', 'Plants'];
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const rng = seed => () => ((seed = Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x6D2B79F5 >>> 0) / 4294967296);

  let people = [], selected = new Set(), boosted = false, lastBrief = '';
  function buildPeople(text, count = 6, offset = 0) {
    const info = parseBrief(text), r = rng(hash(text.toLowerCase()) + offset * 97);
    const start = Math.floor(r() * POOL.length);
    const fallbackCities = ['Leeds', 'Manchester', 'Bristol', 'London', 'Birmingham', 'Sheffield'];
    const out = [];
    for (let i = 0; i < count; i++) {
      const [name, img] = POOL[(start + i * 5 + offset) % POOL.length];
      let loc;
      if (info.city) loc = (AREAS[info.city] ? AREAS[info.city][(i + offset) % 6] + ', ' : '') + info.city;
      else loc = fallbackCities[(i + offset + start) % fallbackCities.length];
      const followers = Math.round((600 + Math.pow(r(), 1.8) * 14000) / 10) * 10;
      const eng = (3 + r() * 6).toFixed(1);
      const t = info.tags;
      const interests = [t[i % t.length], t[(i + 1 + Math.floor(r() * 2)) % t.length], info.students && i % 2 ? 'Students' : EXTRA[Math.floor(r() * EXTRA.length)]];
      const badge = BADGES[(i + start) % BADGES.length];
      const price = Math.max(25, Math.round((25 + followers * 0.0085) / 5) * 5);
      out.push({ id: offset + '-' + i, name, img, loc, followers, eng, interests: [...new Set(interests)], badge, price });
    }
    return out;
  }

  /* ---------- Matching flow ---------- */
  const matching = $('#matching'), panel = $('#panel'), scrim = $('#scrim');
  const SAMPLE_BRIEF = $('.brief-chips .chip').dataset.brief;
  searchBar.addEventListener('submit', e => {
    e.preventDefault();
    if (brief.value.trim().length < 12) {
      brief.value = SAMPLE_BRIEF; updBriefCount();
      toast('We added an example so you can see how it works. Try your own too!');
    }
    runMatch(brief.value.trim());
  });

  function runMatch(text) {
    lastBrief = text;
    const steps = $$('.match-steps li');
    steps.forEach(s => s.classList.remove('is-done'));
    matching.classList.add('is-on'); matching.setAttribute('aria-hidden', 'false');
    const dt = reduced ? 120 : 600;
    steps.forEach((s, i) => setTimeout(() => s.classList.add('is-done'), dt * (i + 1)));
    setTimeout(() => {
      matching.classList.remove('is-on'); matching.setAttribute('aria-hidden', 'true');
      openPanel(text);
    }, dt * (steps.length + 1));
  }

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* ---------- Campaign strategy panel: mini strategy, creators and recommended content, all from the brief ---------- */
  const NOUNS = [[/\b(pub|bar|inn)\b/i, 'pub', 1], [/caf[eé]|coffee/i, 'café', 1], [/restaurant|takeaway|bistro|diner/i, 'restaurant', 1], [/bakery/i, 'bakery', 1],
    [/\bgym|fitness|studio|pilates|yoga/i, 'gym', 1], [/salon|hair|barber|nail/i, 'salon', 1], [/florist|flower/i, 'florist', 1], [/garage|\bmot\b/i, 'garage', 1],
    [/hotel|b&b|guest ?house/i, 'hotel', 1], [/estate agent/i, 'agency', 0], [/skincare|beauty|cosmetic|serum/i, 'brand', 0], [/boutique|shop|store/i, 'shop', 1],
    [/event|gig|festival|concert/i, 'event', 0]];
  const STRATS = {
    'Promote an event': (n, f, v) => ({ sum: `get more people ${v ? 'into your ' + n : 'to your ' + n}${f ? ' for ' + f : ''}`, steps: [['ph-megaphone', 'Build Awareness', `Let locals know about your ${f || 'events'}`], ['ph-users-three', 'Drive Interest', 'Share engaging UGC and stories'], ['ph-calendar-blank', 'Promote Events', `Highlight ${f || 'your dates'} and offers`], ['ph-chart-bar', 'Grow Footfall', 'Bring more people through your doors']],
      rec: [['ph-video-camera', 'UGC Videos', `Real, authentic ${n} experiences`], ['ph-image', 'Social Posts', `Promote ${f || 'your events'} and deals`], ['ph-star', 'Recommendations', 'Trusted support from local voices'], ['ph-tag', 'Event Offers', 'Encourage bookings and more visits']] }),
    'Launch a new product': (n) => ({ sum: `launch your new product with real people trying it first`, steps: [['ph-megaphone', 'Build Buzz', 'Tease the launch with stories'], ['ph-gift', 'Seed Product', 'Get it into real hands first'], ['ph-rocket-launch', 'Launch Day', 'Unboxings and reviews go live'], ['ph-chart-line-up', 'Drive Sales', 'Codes that turn interest into orders']],
      rec: [['ph-gift', 'Unboxings', 'First impressions on launch day'], ['ph-video-camera', 'UGC Videos', 'Real people trying it first'], ['ph-star', 'Honest Reviews', 'Trust before people buy'], ['ph-ticket', 'Launch Codes', 'Turn buzz into pre-orders']] }),
    'Increase sales': (n) => ({ sum: `sell more through trusted recommendations from real fans`, steps: [['ph-storefront', 'Pick Products', 'Best sellers or new stock'], ['ph-users-three', 'Match Fans', 'People who love what you sell'], ['ph-ticket', 'Share Codes', 'Every creator gets a tracked code'], ['ph-chart-line-up', 'Grow Sales', 'Rebook the people who convert']],
      rec: [['ph-ticket', 'Offer Codes', 'Trackable sales from every share'], ['ph-hand-tap', 'Product Demos', 'Show it in real life'], ['ph-star', 'Honest Reviews', 'Trust before people buy'], ['ph-share-fat', 'Brand Posts', 'Reach more of the right fans']] }),
    'Build brand awareness': (n) => ({ sum: `get your ${n} noticed by the right people`, steps: [['ph-megaphone', 'Get Noticed', 'Real people share your story'], ['ph-users-three', 'Go Wide', 'Everyday voices near you'], ['ph-heart', 'Stay Authentic', 'Their words, their style'], ['ph-chart-bar', 'Measure Reach', 'Views, saves and mentions']],
      rec: [['ph-share-fat', 'Brand Posts', 'One-tap shares to real followers'], ['ph-image', 'Social Posts', 'Stories that get you noticed'], ['ph-thumbs-up', 'Recommendations', 'Word of mouth from real people'], ['ph-video-camera', 'UGC Videos', 'Show your brand in action']] }),
    'Create standout content': (n) => ({ sum: `build a library of real, scroll-stopping content for your ${n}`, steps: [['ph-note-pencil', 'Brief Creators', 'Share what you want to show'], ['ph-camera', 'Create Content', 'Photos and videos by real people'], ['ph-sparkle', 'Share It', 'Posted to their own followers'], ['ph-repeat', 'Reuse It', 'Your socials, site and ads']],
      rec: [['ph-video-camera', 'UGC Videos', 'Real people, real reactions'], ['ph-camera', 'UGC Photos', 'A library of on-brand shots'], ['ph-hand-tap', 'Product Demos', 'Show how it works'], ['ph-star', 'Reviews', 'Honest words you can reuse']] }),
    local: (n, f, v) => ({ sum: `bring more local customers ${v ? 'into your ' + n : 'to your ' + n}${f ? ' for ' + f : ''}`, steps: [['ph-megaphone', 'Build Awareness', 'Let locals know about you'], ['ph-star', 'Build Trust', 'Honest reviews and recommendations'], ['ph-ticket', 'Share Offers', 'A reason to visit this week'], ['ph-chart-bar', 'Grow Footfall', 'Bring more people through your doors']],
      rec: [['ph-star', 'Honest Reviews', 'Build trust before people visit'], ['ph-image', 'UGC Photos', `Real people enjoying your ${n}`], ['ph-thumbs-up', 'Recommendations', 'Trusted support from local voices'], ['ph-tag', 'Local Offers', 'A reason to visit this week']] })
  };
  function strategyFor(text, b) {
    const nn = NOUNS.find(x => x[0].test(text)) || [0, 'business', 1];
    const fm = text.match(/\bfor ((?:quiz|live music|music|comedy|karaoke|games?|date|curry|steak|cocktail|open mic)\s+nights?(?:\s+and\s+(?:weekends?|events?))?|weekend brunch|weekends?|brunch)\b/i);
    const f = fm ? fm[1].toLowerCase() : '';
    const s = (STRATS[b.goal] || STRATS.local)(nn[1], f, nn[2]);
    return { ...s, sum: `A targeted, community-led campaign to ${s.sum}${b.info.city && !s.sum.includes(b.info.city) ? ' in ' + b.info.city : ''}.` };
  }
  let rec = [], recSel = new Set();
  function openPanel(text) {
    const b = refineBrief(text), st = strategyFor(text, b);
    people = buildPeople(text, 8); boosted = false;
    selected = new Set(people.slice(0, 4).map(p => p.id));
    rec = st.rec; recSel = new Set(rec.map((_, i) => i));
    $('#miniStrategy').innerHTML = `
      <div class="ms-top"><span class="ms-ic"><i class="ph-duotone ph-crosshair"></i></span><div><h4>Your Mini Strategy</h4><p>${esc(st.sum)}</p></div></div>
      <ol class="ms-steps">${st.steps.map(s => `<li><span class="ms-step-ic"><i class="ph-duotone ${s[0]}"></i></span><strong>${s[1]}</strong><small>${esc(s[2])}</small></li>`).join('')}</ol>`;
    $('#boost').classList.remove('is-added'); $('#boost .more-cr-go').className = 'ph-bold ph-caret-right more-cr-go'; $('#boostTitle').textContent = '+4 more creators'; $('#boostSub').textContent = 'from our community could also support your campaign';
    renderPeople(); renderRec(); updateSum();
    const sc = $('#startCampaign'); sc.disabled = false; sc.innerHTML = 'Submit Campaign To The Community For Free <i class="ph-bold ph-arrow-right"></i>';
    panel.classList.add('is-on'); scrim.classList.add('is-on'); panel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.panel-body').scrollTop = 0;
    setTimeout(() => $('[data-close-panel]').focus(), 400);
  }
  function closePanel() {
    panel.classList.remove('is-on'); scrim.classList.remove('is-on'); panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('[data-close-panel]').addEventListener('click', closePanel);
  scrim.addEventListener('click', closePanel);
  $('[data-edit-brief]').addEventListener('click', () => { closePanel(); focusSearch(); });

  function personCard(p, i) {
    const on = selected.has(p.id), city = p.loc.split(', ').pop();
    return `<button type="button" class="person ${on ? 'is-sel' : ''}" data-id="${p.id}" style="animation-delay:${(i % 4) * 70}ms" aria-pressed="${on}" aria-label="${p.name}, ${city}, ${p.badge[0]}">
      <span class="person-check"><i class="ph-bold ph-check"></i></span>
      <img class="person-av" src="img/${p.img}.jpg" alt="" />
      <strong class="person-name">${p.name}</strong>
      <small class="person-city"><i class="ph-bold ph-map-pin"></i>${city}</small>
      <span class="badge" style="--c:${p.badge[1]}"><i class="ph-bold ${p.badge[2]}"></i>${p.badge[0]}</span>
      <span class="person-stats"><span><b>${compact(p.followers)}</b> reach</span><span><b>${p.eng}%</b> eng.</span></span>
    </button>`;
  }
  function renderPeople() {
    const shown = boosted ? people : people.slice(0, 4);
    $('#people').innerHTML = shown.map(personCard).join('');
    $$('#people .person').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.id;
      selected.has(id) ? selected.delete(id) : selected.add(id);
      b.classList.toggle('is-sel'); b.setAttribute('aria-pressed', selected.has(id));
      updateSum();
    }));
  }
  function renderRec() {
    $('#recContent').innerHTML = rec.map((r, i) => `<button type="button" class="rc-card ${recSel.has(i) ? 'is-sel' : ''}" data-i="${i}" aria-pressed="${recSel.has(i)}"><span class="rc-ic"><i class="ph-duotone ${r[0]}"></i></span><strong>${r[1]}</strong><small>${esc(r[2])}</small></button>`).join('');
    $$('#recContent .rc-card').forEach(c => c.addEventListener('click', () => {
      const i = +c.dataset.i; recSel.has(i) ? recSel.delete(i) : recSel.add(i);
      c.classList.toggle('is-sel'); c.setAttribute('aria-pressed', recSel.has(i));
    }));
  }
  $('#boost').addEventListener('click', () => {
    if (boosted) return;
    boosted = true;
    people.slice(4).forEach(p => selected.add(p.id));
    renderPeople(); updateSum();
    $$('#people .person').forEach((el, i) => { if (i < 4) el.style.animation = 'none', el.style.opacity = 1, el.style.transform = 'none'; });
    $('#boost').classList.add('is-added'); $('#boost .more-cr-go').className = 'ph-fill ph-check-circle more-cr-go'; $('#boostTitle').textContent = '4 more creators added'; $('#boostSub').textContent = 'Tap any creator to add or remove them';
    toast('4 more creators added to your campaign');
  });
  function animateValue(el, to, fmt) {
    const from = +el.dataset.v || 0; el.dataset.v = to;
    if (reduced || !window.gsap) { el.textContent = fmt(to); return; }
    const o = { v: from }; gsap.to(o, { v: to, duration: .45, ease: 'power2.out', onUpdate: () => el.textContent = fmt(o.v) });
  }
  function updateSum() {
    const n = people.filter(p => selected.has(p.id)).length;
    $('#selCount').textContent = n;
    $('#selShown').textContent = boosted ? people.length : 4;
    $('#selTotal').textContent = people.length;
    $('#startCampaign').disabled = n === 0;
  }
  $('#startCampaign').addEventListener('click', function () {
    this.innerHTML = '<i class="ph-bold ph-check-circle"></i> Campaign submitted (demo)';
    this.disabled = true;
    toast('Demo: this would send your campaign to the community, free, and take you to sign-up.');
  });

  /* ---------- Goal plans: each ends by asking about the business ---------- */
  const PLANS = {
    local: { title: 'Grow Your <em>Local Business</em>', img: 'goal-local', intro: 'Get your neighbourhood talking. Real locals share your business with the people who live, work and shop nearby.',
      steps: [['Set your area', 'Pick a radius around your shop or venue'], ['Match local voices', '8–15 trusted locals with nearby followers'], ['Offer an experience', 'A free visit or product to share honestly'], ['Track footfall', 'Codes and check-ins show who came in']],
      promo: [['ph-chat-circle-text', 'Local recommendations'], ['ph-camera', 'Stories & reels'], ['ph-star', 'Honest reviews'], ['ph-ticket', 'Discount codes']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-palette', 'Graphic pack']],
      ask: 'e.g. We\'re a family-run café in Headingley, Leeds. We\'d love more locals in on weekday mornings…',
      tips: ['What your business is and where you are', 'Who your ideal local customer is', 'What you could offer (a free visit, a discount…)', 'When you want more customers'] },
    launch: { title: 'Launch a <em>New Product</em>', img: 'goal-launch', intro: 'Build buzz before and after launch day with real people trying your product first.',
      steps: [['Seed early', 'Send product to matched niche fans'], ['Tease the drop', 'Countdown stories in their circles'], ['Launch day push', 'Coordinated posts and reviews'], ['Keep it going', 'Repost the best UGC in ads']],
      promo: [['ph-package', 'Product seeding'], ['ph-star', 'Product reviews'], ['ph-video', 'Unboxing reels'], ['ph-gift', 'Giveaways']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-microphone', 'AI voiceover'], ['ph-image', 'Image creation']],
      ask: 'e.g. We\'re launching a new vegan serum on 1 March and want beauty lovers to try it first…',
      tips: ['What the product is and what makes it special', 'Your launch date', 'Who it\'s for (age, interests, lifestyle)', 'Content you\'d love: unboxing, reviews, tutorials'] },
    event: { title: 'Promote an <em>Event</em>', img: 'goal-event', intro: 'Fill the room by getting people who\'d actually go to tell their friends.',
      steps: [['Pick your crowd', 'Music fans, students or families nearby'], ['Early-bird push', 'Unique ticket links for each person'], ['Live on the day', 'Stories and clips from the event'], ['Recap & rebook', 'Highlights for next time']],
      promo: [['ph-ticket', 'Ticket links'], ['ph-broadcast', 'Live stories'], ['ph-users-three', 'Group invites'], ['ph-megaphone', 'Event countdowns']],
      studio: [['ph-scissors', 'Video editing'], ['ph-palette', 'Graphic pack']],
      ask: 'e.g. Summer music night in Bristol on 12 July, 400 capacity, aimed at students…',
      tips: ['The event, date and place', 'How many people you want there', 'Who it\'s for', 'Ticket links or offers to share'] },
    sales: { title: 'Increase Your <em>Sales</em>', img: 'goal-sales', intro: 'Put your products in front of people who already love what you sell, with trackable links.',
      steps: [['Choose products', 'Best sellers or new stock'], ['Match the right fans', 'Interest-based buyers'], ['Share with codes', 'Each person gets a tracked code'], ['Scale winners', 'Rebook the people who convert']],
      promo: [['ph-link', 'Affiliate links'], ['ph-percent', 'Discount codes'], ['ph-star', 'Product reviews'], ['ph-shopping-bag', 'Try-on hauls']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-image', 'Image creation']],
      ask: 'e.g. Online clothing boutique, we want more orders from fashion lovers in Manchester…',
      tips: ['What you sell and where (online, in store)', 'Which products to push', 'Who buys from you today', 'Any offer or code you could give'] },
    aware: { title: 'Build Brand <em>Awareness</em>', img: 'goal-aware', intro: 'Get noticed through lots of trusted circles at once, not one expensive celebrity post.',
      steps: [['Define your audience', 'Lifestyles, interests, places'], ['Go wide', '20–50 everyday people'], ['Keep it authentic', 'Their words, their style'], ['Measure reach', 'Views, saves and mentions']],
      promo: [['ph-share-network', 'Social sharing'], ['ph-handshake', 'Brand ambassadors'], ['ph-camera', 'Stories & reels'], ['ph-chat-circle-text', 'Word of mouth']],
      studio: [['ph-palette', 'Graphic pack'], ['ph-microphone', 'AI voiceover']],
      ask: 'e.g. New gym opening in Manchester, we want fitness fans in the city to know our name…',
      tips: ['Who you are and what you stand for', 'Who should know about you', 'Where (town, city or UK-wide)', 'Key messages to get across'] },
    content: { title: 'Create Standout <em>Content</em>', img: 'goal-content', intro: 'Get a library of scroll-stopping content made by real people and polished by our Creative Studio.',
      steps: [['Share your brief', 'Style, message and formats'], ['Pick creators', 'Real customers and small creators'], ['Studio polish', 'Editing, voiceover, graphics'], ['Approve & use', 'Ready for socials and ads']],
      promo: [['ph-video-camera', 'UGC creation'], ['ph-camera', 'Photo content'], ['ph-film-strip', 'Reels & shorts']],
      studio: [['ph-play-circle', 'AI video'], ['ph-scissors', 'Video editing'], ['ph-microphone', 'AI voiceover'], ['ph-palette', 'Graphic design']],
      ask: 'e.g. Coffee brand, we need 10 short UGC videos and some photos for Instagram and TikTok…',
      tips: ['Your brand and its style', 'Content types and how many', 'Where you\'ll use it (socials, ads, website)', 'Any must-haves or no-gos'] }
  };
  const modal = $('#planModal'); let planKey;
  $$('.goal').forEach(g => g.addEventListener('click', () => openPlan(g.dataset.goal)));
  function openPlan(k) {
    const p = PLANS[k]; planKey = k;
    $('#planHero').style.backgroundImage = `url(img/${p.img}.jpg)`;
    $('#planTitle').innerHTML = p.title;
    $('#planIntro').textContent = p.intro;
    $('#planSteps').innerHTML = p.steps.map(s => `<li><strong>${s[0]}</strong>${s[1]}</li>`).join('');
    const chips = a => a.map(c => `<span><i class="ph-duotone ${c[0]}"></i>${c[1]}</span>`).join('');
    $('#planPromo').innerHTML = chips(p.promo); $('#planStudio').innerHTML = chips(p.studio);
    modal.classList.add('is-on'); modal.setAttribute('aria-hidden', 'false'); modal.setAttribute('role', 'dialog'); document.body.style.overflow = 'hidden';
    $('.modal-box').scrollTop = 0;
    setTimeout(() => $('[data-close-modal]').focus(), 200);
  }
  const closeModal = () => { modal.classList.remove('is-on'); modal.setAttribute('aria-hidden', 'true'); modal.removeAttribute('role'); if (!panel.classList.contains('is-on')) document.body.style.overflow = ''; };
  $('[data-close-modal]').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  $('#planForm').addEventListener('submit', e => {
    e.preventDefault();
    // Pre-fill the main brief box with a starter for this goal, then take them there to finish it
    if (!brief.value.trim()) { brief.value = PLANS[planKey].ask.replace(/^e\.g\.\s*/, '').replace(/…$/, ' '); updBriefCount(); }
    closeModal(); focusSearch();
    setTimeout(() => { brief.focus(); brief.setSelectionRange(brief.value.length, brief.value.length); }, reduced ? 50 : 700);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closePanel(); } });

  /* ---------- Community earnings estimator (keeps 88.5% after 10% fee + 1.5% card fee) ---------- */
  const fillRange = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  const KEEP = 0.885;
  const foll = $('#followers'), posts = $('#posts');
  const follVal = () => { const f = 50 * Math.pow(2000, foll.value / 100); return f < 1000 ? Math.round(f / 10) * 10 : f < 10000 ? Math.round(f / 100) * 100 : Math.round(f / 1000) * 1000; };
  function calcPerson() {
    const f = follVal(), n = +posts.value;
    const plats = $$('#platforms .is-active');
    const perCampaign = plats.reduce((a, p) => a + Math.max(15, 91 + f / 1000 * +p.dataset.rate * 1.5), 0);
    const round5 = v => Math.round(v / 5) * 5;
    const low = round5(perCampaign * n * 0.7 * KEEP), high = round5(perCampaign * n * 1.4 * KEEP);
    $('#follOut').textContent = f.toLocaleString('en-GB'); $('#postsOut').textContent = n;
    animateValue($('#earnLow'), low, v => gbp(Math.round(v)));
    animateValue($('#earnHigh'), high, v => gbp(Math.round(v)));
    $('#earnBar').style.width = Math.min(100, 8 + Math.log10(Math.max(high, 1)) / Math.log10(30000) * 92) + '%';
    fillRange(foll); fillRange(posts);
  }
  [foll, posts].forEach(r => r.addEventListener('input', calcPerson));
  $$('#platforms .plat').forEach(p => p.addEventListener('click', () => {
    if (p.classList.contains('is-active') && $$('#platforms .is-active').length === 1) return toast('Pick at least one platform');
    p.classList.toggle('is-active'); p.setAttribute('aria-pressed', p.classList.contains('is-active')); calcPerson();
  }));
  calcPerson();

  /* ---------- Community: ticker ---------- */
  const TICKS = [
    ['ph-coffee', '<em>Café in Leeds</em> matched with 14 local voices'],
    ['ph-barbell', '<em>Gym in Manchester</em> booked 9 fitness fans'],
    ['ph-sparkle', '<em>Skincare brand</em> sent samples to 22 beauty lovers'],
    ['ph-music-notes', '<em>Bristol gig</em> sold 120 tickets via shared links'],
    ['ph-gift', '<em>Amara</em> earned a free brunch for two'],
    ['ph-storefront', '<em>Florist in York</em> joined Social Tap'],
    ['ph-video-camera', '<em>Creative Studio</em> delivered 6 UGC videos'],
    ['ph-coins', '<em>Kwame</em> earned £85 sharing a local bakery'],
    ['ph-dog', '<em>Dog groomer in Brighton</em> matched with 11 pet owners']
  ];
  const tickHTML = TICKS.map(t => `<span><i class="ph-duotone ${t[0]}"></i>${t[1]}</span>`).join('');
  $('#tickerTrack').innerHTML = tickHTML + tickHTML;

  /* ---------- Community: counters ---------- */
  const counterIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    counterIO.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduced || !window.gsap) { el.textContent = to.toLocaleString('en-GB') + suf; return; }
    const o = { v: 0 }; gsap.to(o, { v: to, duration: 2, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-GB') + suf });
  }), { threshold: .6 });
  $$('[data-count]').forEach(c => counterIO.observe(c));

  /* ---------- Community: vertical reels feed ---------- */
  const REELS = [
    ['feed1', 'Creator Story', 'ph-user', 'Zoe M.', 'p7', 'Filming the Bristol gig for 3 local venues 🎶', 412, 68, 'Creator Story'],
    ['feed2', 'Brand Collab', 'ph-tag', 'Kwame A.', 'p2', 'My honest take on the new bakery round the corner', 318, 56, ''],
    ['feed3', 'New Opportunity', 'ph-megaphone', 'Rosa G.', 'p10', 'Leeds café looking for brunch lovers this weekend', 246, 42, ''],
    ['feed4', 'Creator Story', 'ph-user', 'Sasha K.', 'p5', '30 days with a local gym: what actually changed', 427, 73, ''],
    ['feed5', 'Brand Collab', 'ph-tag', 'Mei L.', 'p3', 'Trying a small-batch skincare brand from Manchester', 375, 49, ''],
    ['feed6', 'Brand Collab', 'ph-tag', 'Tom R.', 'p4', 'Coffee crawl: 4 independents worth the walk', 298, 61, ''],
    ['feed7', 'Creator Story', 'ph-user', 'Amara O.', 'p1', 'How I earn rewards sharing places I already love', 189, 27, ''],
    ['feed8', 'New Opportunity', 'ph-megaphone', 'Ravi P.', 'p6', 'Shop reopening: 20 spots for local shoppers', 221, 35, '']
  ];
  const feed = $('#feed');
  feed.innerHTML = REELS.map((r, i) => `
    <article class="reel" data-i="${i}">
      <img src="img/${r[0]}.jpg" alt="" loading="lazy" />
      <div class="reel-progress"><span></span></div>
      <div class="reel-top"><span class="reel-tag"><i class="ph-bold ${r[2]}"></i>${r[1]}</span><button class="reel-mute" aria-label="Sound off"><i class="ph-bold ph-speaker-slash"></i></button></div>
      <button class="reel-play" aria-label="Play"><i class="ph-bold ph-play"></i></button>
      <div class="reel-info"><div class="reel-who"><img src="img/${r[4]}.jpg" alt="" />${r[3]} <i class="ph-bold ph-seal-check"></i></div><p>${r[5]}</p></div>
      <div class="reel-side">
        <button class="like" aria-label="Like"><i class="ph-duotone ph-heart"></i><span>${r[6]}</span></button>
        <button aria-label="Comments"><i class="ph-duotone ph-chat-circle"></i><span>${r[7]}</span></button>
        <button aria-label="Share"><i class="ph-duotone ph-share-fat"></i><span>Share</span></button>
      </div>
    </article>`).join('');

  const reels = $$('.reel', feed);
  let active = null, startT = 0, raf;
  const DUR = 9000;
  function play(reel) {
    if (active && active !== reel) { active.classList.remove('is-playing'); $('.reel-progress span', active).style.width = '0'; }
    active = reel; reel.classList.add('is-playing'); startT = performance.now() - (reel._elapsed || 0);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tickReel);
  }
  function pause(reel) { reel.classList.remove('is-playing'); reel._elapsed = performance.now() - startT; cancelAnimationFrame(raf); }
  function tickReel(now) {
    if (!active) return;
    const p = Math.min(1, (now - startT) / DUR);
    $('.reel-progress span', active).style.width = p * 100 + '%';
    if (p >= 1) { active._elapsed = 0; startT = now; }
    raf = requestAnimationFrame(tickReel);
  }
  reels.forEach(r => {
    $('.reel-play', r).addEventListener('click', () => r.classList.contains('is-playing') ? pause(r) : play(r));
    $('.reel-mute', r).addEventListener('click', e => { e.stopPropagation(); toast('Example video posters for the demo: real videos plug in here'); });
    $('.like', r).addEventListener('click', function () {
      const s = $('span', this), on = this.classList.toggle('liked');
      s.textContent = +s.textContent + (on ? 1 : -1);
      $('i', this).className = on ? 'ph-bold ph-heart' : 'ph-duotone ph-heart';
      if (on && window.gsap) gsap.fromTo($('i', this), { scale: 1.6 }, { scale: 1, duration: .4, ease: 'back.out(3)' });
    });
  });
  // autoplay the most visible reel while the section is on screen
  let feedVisible = false;
  new IntersectionObserver(es => { feedVisible = es[0].isIntersecting; if (!feedVisible && active) pause(active); else pickReel(); }, { threshold: .3 }).observe(feed);
  function pickReel() {
    if (!feedVisible || reduced) return;
    const fr = feed.getBoundingClientRect();
    let best = reels[0], bestD = Infinity;
    reels.forEach(r => { const b = r.getBoundingClientRect(); const d = Math.abs(b.left - fr.left); if (b.right > fr.left && d < bestD) { bestD = d; best = r; } });
    if (best !== active || !best.classList.contains('is-playing')) play(best);
  }
  let st; feed.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(pickReel, 120); }, { passive: true });
  $$('[data-feed]').forEach(b => b.addEventListener('click', () => feed.scrollBy({ left: +b.dataset.feed * (reels[0].offsetWidth + 18), behavior: 'smooth' })));
  // mouse drag to swipe on desktop
  let down = false, sx = 0, sl = 0, moved = false;
  feed.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = feed.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; feed.classList.add('is-drag'); } feed.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; feed.classList.remove('is-drag'); });
  feed.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);


  /* ---------- Content that gets shared: example posts + "Simulate my brand" (demo) ---------- */
  const CX = [
    { ai: true, t: 'Show your brand in action', sub: 'Upload your logo or blog or tell us about your product', ic: 'ph-sparkle', c: 'pink' },
    { t: 'Sharing a brand’s post', ic: 'ph-share-fat', c: 'pink', img: 'feed8', who: ['Ravi P.', 'p6'], d: 'Reposting an existing promotion, announcement or video to their own audience.', cap: 'Spotted this from my favourite local shop 👀 Big reopening on Friday, worth a look!', eff: 'Very low: one tap', best: 'Announcements, launches, events', ov: 'repost',
      sim: B => `Spotted this from ${B.handle} 👀 ${B.hook}. Worth a look!` },
    { t: 'Ready-made promotional content', ic: 'ph-package', c: 'orange', img: 'goal-launch', who: ['Leo D.', 'p8'], d: 'Posting an image, video or caption supplied by the business.', cap: 'NEW in: the spring range is here. Use my link for early access ✨', eff: 'Low: brand supplies it', best: 'Consistent messaging at scale', ov: 'supplied',
      sim: B => `NEW from ${B.name}: ${B.hook}. Use my link for early access ✨` },
    { t: 'UGC photos', ic: 'ph-camera', c: 'blue', img: 'feed6', who: ['Mei L.', 'p3'], d: 'Their own photos featuring a product, visiting a venue or using a service.', cap: 'Saturday coffee run at my favourite little café ☕ the oat flat white is unreal', eff: 'Low to medium', best: 'Cafes, venues, products', ov: '',
      sim: B => `Snapped this at ${B.name} 📸 ${B.hook}. Couldn’t not share!` },
    { t: 'UGC videos', ic: 'ph-video-camera', c: 'purple', img: 'feed4', who: ['Sasha K.', 'p5'], d: 'Their own videos showing or talking about a product, service or experience.', cap: 'Week 3 at my new local gym. Honestly didn’t think I’d love it this much 💪', eff: 'Medium', best: 'Fitness, beauty, experiences', ov: 'video',
      sim: B => `Trying ${B.name} for the first time 🎥 my honest thoughts are in the video!` },
    { t: 'Reviews and testimonials', ic: 'ph-star', c: 'yellow', img: 'feed5', who: ['Hannah F.', 'p15'], d: 'An honest account of something they have actually used or experienced.', cap: 'Used this serum for 4 weeks. Skin feels calmer, no breakouts. Full honest review below ⬇️', eff: 'Medium', best: 'Building trust before purchase', ov: 'stars',
      sim: B => `My honest review of ${B.name}: ${B.hook}. Full thoughts below ⬇️` },
    { t: 'Product demonstrations', ic: 'ph-hand-tap', c: 'green', img: 'goal-content', who: ['Tom R.', 'p4'], d: 'Showing how something works or how they use it.', cap: '3 settings I wish I’d known on day one. Swipe for the before and after 📸', eff: 'Medium', best: 'Gadgets, tools, how-to products', ov: 'video',
      sim: B => `How I actually use ${B.name} day to day. Swipe for the before and after 📸` },
    { t: 'Unboxing and first impressions', ic: 'ph-gift', c: 'pink', img: 'goal-sales', who: ['Ellie W.', 'p9'], d: 'Opening a delivery and sharing their initial reaction.', cap: 'Look what arrived! First impressions: the packaging alone 😍', eff: 'Low to medium', best: 'Ecommerce, subscriptions, gifts', ov: 'video',
      sim: B => `Look what just arrived from ${B.name}! First impressions in the video 😍` },
    { t: 'Experience content', ic: 'ph-map-pin', c: 'orange', img: 'goal-local', who: ['Rosa G.', 'p10'], d: 'Sharing a visit to a restaurant, salon, attraction, hotel or event.', cap: 'Found the cosiest brunch spot in Leeds. Booking again next week 🥞', eff: 'Low: just enjoy it', best: 'Restaurants, salons, attractions', ov: 'location',
      sim: B => `Had the best time with ${B.name}${B.city ? ' in ' + B.city : ''}. Already planning my next visit 🙌` },
    { t: 'Recommendations', ic: 'ph-thumbs-up', c: 'blue', img: 'feed7', who: ['Amara O.', 'p1'], d: 'Explaining why a product or business might interest their friends and followers.', cap: 'If you’re near Chorlton and need a florist, these are the ones. Lovely people 💐', eff: 'Very low', best: 'Local services, word of mouth', ov: '',
      sim: B => `If you haven’t tried ${B.name} yet, you need to. ${cap(B.hook)} 💯` },
    { t: 'Offers and referral content', ic: 'ph-ticket', c: 'green', img: 'hero-b2', who: ['Kwame A.', 'p2'], d: 'Sharing a discount code, special offer or referral link.', cap: 'Friends get 15% off their first order with my code 👇 valid this month only', eff: 'Very low', best: 'Driving sales you can track', ov: 'code',
      sim: B => `Friends get 15% off ${B.name} with my code 👇 valid this month only` },
    { t: 'Challenges and participation', ic: 'ph-trophy', c: 'purple', img: 'feed1', who: ['Zoe M.', 'p7'], d: 'Taking part in a brand’s activity, challenge or themed campaign.', cap: 'Doing the #SummerSounds challenge 🎶 tag 3 friends who’d be front row', eff: 'Medium: fun!', best: 'Events, launches, buzz', ov: 'challenge',
      sim: B => `Doing the #${B.tag}Challenge 🎉 tag 3 friends who should join in!` },
    { t: 'Polls and questions', ic: 'ph-chart-bar', c: 'yellow', img: 'feed2', who: ['Dan H.', 'p11'], d: 'Starting a conversation that brings attention to a business or product.', cap: 'Settle this for me: which new bake should my local bakery keep on the menu?', eff: 'Very low', best: 'Engagement and feedback', ov: 'poll',
      sim: B => `Settle this for me: what should ${B.name} bring out next? Vote below 👇` }
  ];
  const OV = {
    repost: B => `<span class="ov-pill"><i class="ph-bold ph-repeat"></i> Reposted from ${B ? B.handle : '@brand'}</span>`,
    supplied: B => `<span class="ov-pill"><i class="ph-bold ph-package"></i> ${B ? 'Supplied by ' + esc(B.name) : 'Brand-supplied asset'}</span>`,
    video: () => '<span class="ov-play"><i class="ph-bold ph-play"></i></span><span class="ov-time">0:24</span>',
    stars: () => '<span class="ov-stars"><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><b>4.8 / 5</b></span>',
    location: B => `<span class="ov-pill"><i class="ph-bold ph-map-pin"></i> ${B ? esc(B.name) + (B.city ? ', ' + B.city : '') : 'Brunch Club, Leeds'}</span>`,
    code: B => `<span class="ov-code">${B ? B.code : 'TAP15'} <small>15% off</small></span>`,
    challenge: B => `<span class="ov-pill ov-pill--pink"><i class="ph-bold ph-trophy"></i> #${B ? B.tag + 'Challenge' : 'SummerSounds challenge'}</span>`,
    poll: B => `<span class="ov-poll"><span style="--w:64%"><b>${B ? 'Yes please!' : 'Cinnamon swirl'}</b><em>64%</em></span><span style="--w:36%"><b>${B ? 'Surprise me' : 'Lemon crumble'}</b><em>36%</em></span></span>`
  };


  /* ---------- Business type picker (brief box + content section) ---------- */
  // [key, label, icon, ready-to-go brief, short line used in simulated captions]
  const BIZ = [
    ['bakery', 'Bakery', 'ph-bread', "We're an independent bakery and want more local people to try our fresh bread, cakes and coffee. Photos and honest reviews from foodies and families nearby would be great.", 'the cinnamon buns are unreal'],
    ['bar', 'Bar / Pub', 'ph-beer-stein', "We're a local pub and want more people in for quiz nights and weekends. We'd like stories and photos from locals aged 21–40 who love a good night out.", 'best quiz night in town'],
    ['barber', 'Barber Shop', 'ph-scissors', "We're a barber shop and want more bookings from men aged 18–40 nearby. Before-and-after photos and short videos of real cuts would be great.", 'freshest fade I’ve had in ages'],
    ['beauty', 'Beauty Salon', 'ph-flower-lotus', "We're a beauty salon offering nails, brows and facials. We want more local bookings from women aged 20–45, with honest reviews and before-and-after photos.", 'my nails have never looked better'],
    ['cafe', 'Café / Coffee Shop', 'ph-coffee', "We're an independent café and want more local customers, especially at weekends. Young professionals and foodies nearby sharing photos and honest reviews would be great.", 'the oat flat white is unreal'],
    ['garage', 'Car Garage / MOT Centre', 'ph-wrench', "We're a local garage and MOT centre. We want more drivers nearby to trust us with servicing and MOTs, through honest reviews and recommendations from local people.", 'honest, quick and fair prices'],
    ['dealer', 'Car Dealership', 'ph-car-profile', "We're a car dealership and want more test drives this month. We'd like local drivers to share their experience and short videos of their new car.", 'picked up my new car today'],
    ['dentist', 'Dentist', 'ph-tooth', "We're a dental practice taking on new patients. We want local families and professionals to hear about us through honest reviews and recommendations.", 'the friendliest dentist I’ve been to'],
    ['estate', 'Estate Agent', 'ph-house-line', "We're a local estate agent and want more homeowners nearby to book a free valuation. Recommendations and reviews from people we've helped would be great.", 'sold our house in two weeks'],
    ['event', 'Event / Venue', 'ph-ticket', "We're promoting an upcoming event and want to sell more tickets to local people and fans of the scene. Stories, countdowns and ticket links in the run-up would be great.", 'tickets are going fast'],
    ['florist', 'Florist / Flower Shop', 'ph-flower', "We're a local florist and want more orders for birthdays, weddings and everyday bouquets. Photos and recommendations from people nearby would be lovely.", 'the prettiest bouquet I’ve ever been given'],
    ['gym', 'Gym / Fitness Studio', 'ph-barbell', "We're a gym and want more members from people into fitness nearby. Short videos of real people training here and honest reviews would be great.", 'week 3 and I’m hooked'],
    ['hair', 'Hair Salon', 'ph-scissors', "We're a hair salon and want more bookings from people nearby. Before-and-after photos, short videos and honest reviews would be great.", 'obsessed with my new colour'],
    ['hotel', 'Hotel / B&B', 'ph-bed', "We're a hotel and want more bookings for weekend breaks. We'd like couples and families to share their stay through photos, stories and honest reviews.", 'the perfect weekend away'],
    ['online', 'Online Shop', 'ph-shopping-cart', "We're an online shop and want more sales from people who love what we sell. Unboxing videos, honest reviews and discount codes would be great.", 'the packaging alone 😍'],
    ['pets', 'Pet Groomer / Pet Shop', 'ph-paw-print', "We're a local pet groomer and shop. We want more dog and cat owners nearby to book and visit, with cute before-and-after photos and reviews.", 'look how fluffy he is now'],
    ['restaurant', 'Restaurant / Takeaway', 'ph-fork-knife', "We're a restaurant and takeaway and want more bookings and orders from local people. Food photos, short videos and honest reviews from foodies would be great.", 'best dinner we’ve had all year'],
    ['skincare', 'Skincare / Beauty Brand', 'ph-drop', "We're a skincare brand launching a new product. We want beauty lovers to try it and share unboxing videos and honest reviews.", 'my skin has never felt better'],
    ['other', 'Other', 'ph-dots-three-circle', '', 'real people, real recommendations']
  ];
  let bizPicked = null;
  function initBiz(root, onPick) {
    const btn = $('.biz-btn', root), pop = $('.biz-pop', root), input = $('input', pop), list = $('.biz-list', pop);
    const render = q => {
      const items = BIZ.filter(b => !q || b[1].toLowerCase().includes(q.toLowerCase()));
      list.innerHTML = items.map(b => `<li role="option" tabindex="-1" data-k="${b[0]}" aria-selected="${b[0] === root.dataset.val}"><i class="ph-duotone ${b[2]}"></i><span>${b[1]}</span>${b[0] === root.dataset.val ? '<i class="ph-bold ph-check biz-tick"></i>' : ''}</li>`).join('')
        || '<li class="biz-none">No match. Pick “Other” and tell us below.</li>';
    };
    const open = on => {
      pop.hidden = !on; root.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', on);
      if (on) { input.value = ''; render(''); setTimeout(() => input.focus({ preventScroll: true }), 30); }
    };
    btn.addEventListener('click', () => open(pop.hidden));
    input.addEventListener('input', () => render(input.value.trim()));
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); const f = $('li[data-k]', list); if (f) f.click(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); const f = $('li[data-k]', list); if (f) f.focus(); }
    });
    list.addEventListener('keydown', e => {
      const li = e.target.closest('li'); if (!li) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.click(); }
      if (e.key === 'ArrowDown' && li.nextElementSibling) { e.preventDefault(); li.nextElementSibling.focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (li.previousElementSibling || input).focus(); }
    });
    list.addEventListener('click', e => {
      const li = e.target.closest('li[data-k]'); if (!li) return;
      const b = BIZ.find(x => x[0] === li.dataset.k);
      root.dataset.val = b[0]; root.classList.add('has-val');
      $('.biz-val', root).textContent = b[1];
      $('.biz-ic', root).className = 'ph-duotone ' + b[2] + ' biz-ic';
      open(false); btn.focus({ preventScroll: true }); onPick(b);
    });
    document.addEventListener('click', e => { if (!root.contains(e.target)) open(false); });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { e.stopPropagation(); open(false); btn.focus(); } });
  }
  const bizBrief = $('[data-biz="brief"]');
  if (bizBrief) initBiz(bizBrief, b => {
    if (b[0] === 'other') { brief.value = ''; brief.placeholder = 'Tell us what your business does, what you want to promote and who you want to reach…'; }
    else brief.value = b[3];
    updBriefCount(); brief.focus({ preventScroll: true });
    searchBar.classList.add('is-glow'); setTimeout(() => searchBar.classList.remove('is-glow'), 1400);
  });

  // What the visitor gives us (stays in their browser; nothing is uploaded)
  let brandData = null, logoURL = null, fileName = '', cxIndex = 0, simOn = false;
  const brandText = $('#brandText'), brandLink = $('#brandLink'), drop = $('#drop');
  counter(brandText, $('#brandCount'));
  function takeFile(f) {
    if (!f) return;
    fileName = f.name;
    $('#dropTitle').textContent = f.name;
    if (f.type.startsWith('image/')) {
      const rd = new FileReader();
      rd.onload = () => { logoURL = rd.result; const im = $('#dropPreview'); im.src = logoURL; im.hidden = false; drop.classList.add('has-file'); };
      rd.readAsDataURL(f);
    } else { logoURL = null; $('#dropPreview').hidden = true; drop.classList.add('has-file'); }
  }
  $('#logoFile').addEventListener('change', e => takeFile(e.target.files[0]));
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', e => takeFile(e.dataTransfer.files[0]));
  brandLink.addEventListener('click', e => e.preventDefault());
  brandLink.addEventListener('mousedown', e => e.stopPropagation());

  const titleCase = s => s.replace(/[-_]+/g, ' ').replace(/\b(logo|final|v\d+|copy|img|image)\b/gi, '').replace(/\s+/g, ' ').trim().replace(/\b\w/g, c => c.toUpperCase());
  function makeBrand() {
    const text = brandText.value.trim(), link = brandLink.value.trim();
    if (!text && !link && !fileName && !bizPicked) return null;
    let name = (text.match(/^([A-Z][\w&'’]*(?:\s[A-Z][\w&'’]*){0,3})\s(?:is|are)\b/) || [])[1]
      || (text.match(/(?:called|named)\s+([A-Z][\w&'’]*(?:\s[A-Z][\w&'’]*){0,3})/) || [])[1]
      || (fileName && titleCase(fileName.replace(/\.[^.]+$/, '')))
      || (link && titleCase((link.replace(/^https?:\/\//, '').replace(/^www\./, '').split(/[./]/)[0]) || ''))
      || (bizPicked && bizPicked[0] !== 'other' && 'Your ' + bizPicked[1].split(' / ')[0])
      || 'Your Brand';
    const info = parseBrief(text + ' ' + link);
    let hook = (text.split(/(?<=[.!?])\s|\n/)[0] || '').replace(/^.*?\s(?:is|are)\s+/i, '').replace(/^(we('| a)re|we are|i('| a)m)\s+/i, '').replace(/[.!?]+$/, '');
    hook = hook ? hook.charAt(0).toLowerCase() + hook.slice(1) : (bizPicked ? bizPicked[4] : 'real people, real recommendations');
    if (hook.length > 60) hook = hook.slice(0, 60).replace(/\s\S*$/, '').replace(/[\s,;:]+(and|or|with|for|in|to|the|a|of)$/i, '').replace(/[\s,;:]+$/, '');
    const slug = name.replace(/[^A-Za-z0-9]/g, '');
    return { name: esc(name), handle: '@' + slug.toLowerCase(), tag: slug, code: (slug.slice(0, 5) || 'TAP').toUpperCase() + '15', hook: esc(hook), city: info.city, initials: name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() };
  }

  const cxList = $('#cxList');
  cxList.innerHTML = CX.map((x, i) => x.ai ? '' : `<button type="button" class="cx-item" data-i="${i}"><span class="ic ic--${x.c} ic--sm"><i class="${x.ai ? 'ph-fill' : 'ph-duotone'} ${x.ic}"></i></span><span>${x.t}${x.sub ? `<small>${x.sub}</small>` : ''}</span><i class="ph-bold ph-caret-right cx-caret"></i></button>`).join('');
  function renderPost() {
    const x = CX[cxIndex], B = simOn ? brandData : null;
    $('#cxImg').src = `img/${x.img}.jpg`; $('#cxAvatar').src = `img/${x.who[1]}.jpg`; $('#cxName').textContent = x.who[0];
    $('#cxOverlay').innerHTML = OV[x.ov] ? OV[x.ov](B) : '';
    $('#cxCaption').innerHTML = `<b>${x.who[0].replace(/\s.*/, '').toLowerCase()}</b> ${B ? x.sim(B) : x.cap}`;
    const logo = $('#cxLogo');
    logo.hidden = !B;
    if (B) logo.innerHTML = logoURL ? `<img src="${logoURL}" alt="" />` : `<span>${B.initials}</span>`;
    $('#cxChip').innerHTML = B ? '<i class="ph-fill ph-sparkle"></i> AI simulation · ' + B.name : 'Example post';
    $('#cxChip').classList.toggle('example-chip--ai', !!B);
    $('#simLabel').textContent = B ? 'Show the example post' : 'Simulate my brand';
    if (window.gsap && !reduced) gsap.fromTo(['.phone-media img', '.phone-caption', '#cxChip'], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, stagger: .04 });
  }
  function showCx(i, sim) {
    cxIndex = i; const x = CX[i];
    $$('.cx-item', cxList).forEach(b => b.classList.toggle('is-active', +b.dataset.i === i));
    showView(x.ai ? 'ai' : 'post');
    if (x.ai) return;
    simOn = !!(sim && brandData);
    $('#cxTitle').textContent = x.t; $('#cxDesc').textContent = x.d; $('#cxEffort').textContent = x.eff; $('#cxBest').textContent = x.best;
    renderPost();
    if (window.gsap && !reduced) gsap.fromTo('.cx-info > *', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, stagger: .03 });
  }
  $$('.cx-item', cxList).forEach(b => b.addEventListener('click', () => showCx(+b.dataset.i, simOn)));
  // Views: the list of types, and the post / upload panels that slide in over it
  const VIEWS = { home: '#cxHome', post: '#cxPostView', ai: '#cxAiView' };
  function showView(v, init) {
    Object.entries(VIEWS).forEach(([k, sel]) => { const el = $(sel); el.hidden = k !== v; el.classList.toggle('is-on', k === v); });
    if (init) return;
    if (window.gsap && !reduced) gsap.fromTo(VIEWS[v], { opacity: 0, x: v === 'home' ? -40 : 40 }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' });
    const top = $('#cx2').getBoundingClientRect().top;
    if (top < 60 || top > innerHeight * .45) $('#cx2').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
  $$('[data-cx-home]').forEach(b => b.addEventListener('click', () => showView('home')));
  $('#cxOpenUpload').addEventListener('click', () => showCx(0));
  showView('home', true);
  const bizContent = $('[data-biz="content"]');
  if (bizContent) initBiz(bizContent, b => {
    bizPicked = b; brandData = makeBrand(); cxList.classList.add('is-ready');
    toast(`Sector set: ${b[1]}. Now tap “Generate previews”.`);
  });

  $('#genPreviews').addEventListener('click', function () {
    const B = makeBrand();
    if (!B) { toast('Upload your logo, paste a link or tell us about your business first'); brandText.focus(); return; }
    this.disabled = true; this.innerHTML = '<i class="ph-bold ph-spinner-gap spin"></i> Generating previews…';
    setTimeout(() => {
      brandData = B; this.disabled = false; this.innerHTML = 'Generate previews <i class="ph-bold ph-arrow-right"></i>';
      cxList.classList.add('is-ready');
      $('#cxUploadSub').textContent = 'Added: ' + B.name.replace(/&amp;/g, '&');
      toast(`Previews ready for ${B.name.replace(/&amp;/g, '&')}! Tap any content type, then “Simulate my brand”.`);
      showCx(1, true);
      if (innerWidth < 1025) $('#cxPost').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }, reduced ? 100 : 1300);
  });
  // 3-step bar: 1 upload logo · 2 choose sector · Generate previews
  $('#cxGen').addEventListener('click', function () {
    const B = makeBrand();
    if (!B) {
      toast('Upload your logo or choose your sector first');
      const biz = $('[data-biz="content"]'); biz.classList.add('is-glow'); setTimeout(() => biz.classList.remove('is-glow'), 1400);
      $('.biz-btn', biz).focus(); return;
    }
    this.disabled = true; this.innerHTML = '<i class="ph-bold ph-spinner-gap spin"></i> Generating previews…';
    setTimeout(() => {
      brandData = B; this.disabled = false; this.innerHTML = '<i class="ph-fill ph-sparkle"></i> Generate previews <i class="ph-bold ph-arrow-right"></i>';
      cxList.classList.add('is-ready');
      toast(`Previews ready for ${B.name.replace(/&amp;/g, '&')}! Tap any content type to see more.`);
      showCx(1, true);
    }, reduced ? 100 : 1300);
  });
  $('#simulate').addEventListener('click', function () {
    if (!brandData && bizPicked) brandData = makeBrand();
    if (!brandData) {
      showCx(0); toast('First, upload your logo or tell us about your business');
      setTimeout(() => brandText.focus({ preventScroll: true }), 50);
      $('#cxAi').classList.add('is-glow'); setTimeout(() => $('#cxAi').classList.remove('is-glow'), 1600);
      return;
    }
    if (simOn) { simOn = false; renderPost(); return; }
    const lbl = $('#simLabel'); lbl.textContent = 'Simulating…'; this.disabled = true;
    setTimeout(() => { this.disabled = false; simOn = true; renderPost(); }, reduced ? 50 : 900);
  });

  /* ---------- Training teaser (example courses) ---------- */
  const COURSES = {
    brand: [
      ['ph-megaphone', 'pink', 'Social Tap 101 for brands', 'Learn how the platform works and launch your first campaign.', 6, 35, 'Get started'],
      ['ph-target', 'blue', 'Build a social media strategy that works', 'Plan, create and run campaigns that grow your brand and reach the right people.', 5, 30, 'Strategy'],
      ['ph-users-three', 'green', 'Grow through our community', 'Learn how to find, brief and collaborate with the right people to create and share your content.', 4, 25, 'Community'],
      ['ph-chart-bar', 'purple', 'Measure, learn and improve', 'Track results, understand what’s working and use insights to grow your next campaign.', 5, 40, 'Measure']
    ],
    member: [
      ['ph-hand-waving', 'pink', 'Social Tap 101 for our community', 'Set up your profile, connect your socials and make your first share.', 4, 20, 'Get started'],
      ['ph-camera', 'orange', 'Create content brands love', 'Simple tips for great photos, short videos and honest reviews on your phone.', 6, 35, 'Content'],
      ['ph-trend-up', 'blue', 'Grow your reach', 'Engage your friends, family and followers and build trust over time.', 5, 30, 'Growth'],
      ['ph-coins', 'green', 'Get paid and build your profile', 'Pricing your posts, #ad rules and earning badges that unlock better rewards.', 4, 25, 'Earn']
    ]
  };
  const coursesEl = $('#courses');
  const courseSlider = window.STSlider ? STSlider(coursesEl) : { refresh() {} };
  const showCourses = k => {
    $$('[data-train]').forEach(b => b.classList.toggle('is-active', b.dataset.train === k));
    coursesEl.innerHTML = COURSES[k].map(c => `<article class="course">
      <div class="course-top"><span class="ic ic--${c[1]}"><i class="ph-duotone ${c[0]}"></i></span><span class="course-level">${c[6]}</span></div>
      <h3>${c[2]}</h3><p>${c[3]}</p>
      <div class="course-meta"><span><i class="ph-bold ph-list-checks"></i>${c[4]} lessons</span><span><i class="ph-bold ph-clock"></i>${c[5]} min</span></div>
      <span class="course-go">Start course <i class="ph-bold ph-arrow-right"></i></span>
    </article>`).join('');
    courseSlider.refresh();
    if (window.gsap && !reduced) gsap.fromTo('.course', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .07, ease: 'power3.out' });
  };
  $$('[data-train]').forEach(b => b.addEventListener('click', () => showCourses(b.dataset.train)));
  showCourses('brand'); showCoursesFn = showCourses;

  /* ---------- Reveal on scroll ---------- */
  const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); revIO.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; revIO.observe(el); });

  /* ---------- Hero entrance + gentle floating tags (GSAP) ---------- */
  if (window.gsap && !reduced) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.mode-switch', { y: 16, opacity: 0, duration: .5 })
      .from('.swap:not([hidden]) > *', { y: 26, opacity: 0, duration: .7, stagger: .08 }, '-=.2')
      .from('.hero-card', { y: 30, opacity: 0, duration: .6 }, 1)
      ;
    popHero(0.2);
    $$('.hero-visual--duo .float-tag').forEach((t, i) => gsap.to(t, { y: i % 2 ? 8 : -8, duration: 2.6 + (i % 4) * .3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2.4 }));
  }
})();
