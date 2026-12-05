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
  $$('.nav-drop-btn').forEach(b => b.addEventListener('click', () => {
    const d = b.parentElement, open = !d.classList.contains('is-open');
    $$('.nav-drop').forEach(x => x.classList.remove('is-open'));
    d.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
  }));
  document.addEventListener('click', e => { if (!e.target.closest('.nav-drop')) $$('.nav-drop').forEach(x => x.classList.remove('is-open')); });
  const burger = $('.burger'), mnav = $('.mobile-nav');
  burger.addEventListener('click', () => {
    const open = !mnav.classList.contains('is-open');
    mnav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open);
    burger.innerHTML = open ? '<i class="ph-bold ph-x"></i>' : '<i class="ph-bold ph-list"></i>';
  });
  $$('.mobile-nav a').forEach(a => a.addEventListener('click', () => { mnav.classList.remove('is-open'); burger.innerHTML = '<i class="ph-bold ph-list"></i>'; }));

  /* ---------- Brand / Person mode ---------- */
  const brief = $('#brief');
  const placeholders = { brand: 'e.g. Independent café in Leeds launching a new brunch menu', person: 'e.g. Coffee, fitness and local food in Manchester' };
  const pill = $('.mode-pill');
  const placePill = () => { const a = $('.mode-btn.is-active'); pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft - 5}px)`; };
  function setMode(mode) {
    document.body.dataset.mode = mode;
    $$('.mode-btn').forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    $$('.swap').forEach(s => s.hidden = s.dataset.for !== mode);
    $$('.hero-img').forEach(i => i.classList.toggle('is-on', i.dataset.for === mode));
    $$('[data-brand][data-person]').forEach(el => {
      const v = el.dataset[mode];
      if (el.tagName === 'IMG') el.src = v; else el.textContent = v;
    });
    $$('[data-ic-brand]').forEach(i => i.className = 'ph-duotone ' + (mode === 'brand' ? i.dataset.icBrand : i.dataset.icPerson));
    brief.placeholder = placeholders[mode];
    placePill();
    if (window.gsap && !reduced) gsap.fromTo('.swap:not([hidden]) > *', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .06, ease: 'power3.out' });
    if (window.gsap && !reduced) gsap.fromTo('.float-tag', { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, stagger: .07, ease: 'back.out(2)' });
  }
  $$('.mode-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  addEventListener('resize', placePill); addEventListener('load', placePill); placePill();
  if (document.fonts) document.fonts.ready.then(placePill);

  /* ---------- Focus search helpers ---------- */
  const searchBar = $('#searchForm');
  function focusSearch() {
    if (document.body.dataset.mode !== 'brand') setMode('brand');
    $('#search').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => { brief.focus({ preventScroll: true }); searchBar.classList.add('is-glow'); setTimeout(() => searchBar.classList.remove('is-glow'), 1600); }, 450);
  }
  $$('[data-focus-search]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); focusSearch(); }));
  $$('.brief-chips .chip').forEach(c => c.addEventListener('click', () => { brief.value = c.dataset.brief; runMatch(c.dataset.brief); }));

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
  searchBar.addEventListener('submit', e => {
    e.preventDefault();
    const text = brief.value.trim();
    if (document.body.dataset.mode === 'person') { toast('Demo: we\'d show local brands looking for people like you. Sign up to see them.'); return; }
    if (text.length < 4) { brief.value = placeholders.brand.replace('e.g. ', ''); }
    runMatch(brief.value.trim());
  });

  function runMatch(text) {
    lastBrief = text;
    const steps = $$('.match-steps li');
    steps.forEach(s => s.classList.remove('is-done'));
    matching.classList.add('is-on'); matching.setAttribute('aria-hidden', 'false');
    const dt = reduced ? 120 : 560;
    steps.forEach((s, i) => setTimeout(() => s.classList.add('is-done'), dt * (i + 1)));
    setTimeout(() => {
      matching.classList.remove('is-on'); matching.setAttribute('aria-hidden', 'true');
      openPanel(text);
    }, dt * (steps.length + 1));
  }

  function openPanel(text) {
    const info = parseBrief(text);
    people = buildPeople(text); boosted = false;
    selected = new Set(people.map(p => p.id));
    $('#boost').classList.remove('is-added');
    $$('#addons input').forEach(i => i.checked = false);
    $('#panelBrief').textContent = '“' + text + '”';
    $('#panelTags').innerHTML = `<span><i class="ph-bold ph-map-pin"></i>${info.city || 'Across the UK'}</span>` + info.tags.slice(0, 3).map(t => `<span>${t}</span>`).join('');
    const extra = buildPeople(text, 3, 7);
    $('#boostPrice').textContent = '+' + gbp(extra.reduce((a, p) => a + p.price, 0));
    renderPeople(); updateSum();
    const sc = $('#startCampaign'); sc.disabled = false; sc.innerHTML = 'Start My Campaign <i class="ph-bold ph-arrow-right"></i>';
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

  function personCard(p, i) {
    const on = selected.has(p.id);
    return `<button class="person ${on ? 'is-sel' : ''}" data-id="${p.id}" style="animation-delay:${i * 70}ms" aria-pressed="${on}">
      <span class="person-check"><i class="ph-bold ph-check"></i></span>
      <span class="person-top"><img src="img/${p.img}.jpg" alt="" /><span><strong>${p.name}</strong><small><i class="ph-bold ph-map-pin"></i>${p.loc}</small></span></span>
      <span class="badge" style="--c:${p.badge[1]}"><i class="ph-bold ${p.badge[2]}"></i>${p.badge[0]}</span>
      <span class="interests">${p.interests.map(t => `<span>${t}</span>`).join('')}</span>
      <span class="person-stats"><span><b>${compact(p.followers)}</b> reach</span><span><b>${p.eng}%</b> eng.</span><span><b>${gbp(p.price)}</b></span></span>
    </button>`;
  }
  function renderPeople() {
    $('#people').innerHTML = people.map(personCard).join('');
    $$('#people .person').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.id;
      selected.has(id) ? selected.delete(id) : selected.add(id);
      b.classList.toggle('is-sel'); b.setAttribute('aria-pressed', selected.has(id));
      updateSum();
    }));
  }
  $('#boost').addEventListener('click', () => {
    if (boosted) return;
    boosted = true;
    const extra = buildPeople(lastBrief, 3, 7);
    people = people.concat(extra); extra.forEach(p => selected.add(p.id));
    renderPeople(); updateSum();
    $$('#people .person').forEach((el, i) => { if (i < people.length - 3) el.style.animation = 'none', el.style.opacity = 1, el.style.transform = 'none'; });
    $('#boost').classList.add('is-added'); $('#boostPrice').textContent = 'Added';
    toast('3 more local voices added to your campaign');
  });
  $$('#addons input').forEach(i => i.addEventListener('change', updateSum));

  function animateValue(el, to, fmt) {
    const from = +el.dataset.v || 0; el.dataset.v = to;
    if (reduced || !window.gsap) { el.textContent = fmt(to); return; }
    const o = { v: from }; gsap.to(o, { v: to, duration: .45, ease: 'power2.out', onUpdate: () => el.textContent = fmt(o.v) });
  }
  function updateSum() {
    const sel = people.filter(p => selected.has(p.id));
    const pTotal = sel.reduce((a, p) => a + p.price, 0);
    const aTotal = $$('#addons input:checked').reduce((a, i) => a + +i.value, 0);
    const admin = Math.round((pTotal + aTotal) * 0.015 * 100) / 100;
    $('#selCount').textContent = sel.length;
    $('#selTotal').textContent = people.length;
    $('#sumPeopleN').textContent = sel.length;
    animateValue($('#sumPeople'), pTotal, v => gbp(Math.round(v)));
    animateValue($('#sumAddons'), aTotal, v => gbp(Math.round(v)));
    animateValue($('#sumAdmin'), admin, v => gbp(v, 2));
    animateValue($('#sumTotal'), pTotal + aTotal + admin, v => gbp(v, 2));
    $('#startCampaign').disabled = sel.length === 0;
  }
  $('#startCampaign').addEventListener('click', function () {
    this.innerHTML = '<i class="ph-bold ph-check-circle"></i> Request sent (demo)';
    this.disabled = true;
    toast('Demo: this would take you to sign-up to confirm your campaign.');
  });

  /* ---------- Goal plans ---------- */
  const PLANS = {
    local: { title: 'Grow Your <em>Local Business</em>', img: 'goal-local', intro: 'Get your neighbourhood talking. Real locals share your business with the people who live, work and shop nearby.',
      steps: [['Set your area', 'Pick a radius around your shop or venue'], ['Match local voices', '8–15 trusted locals with nearby followers'], ['Offer an experience', 'A free visit or product to share honestly'], ['Track footfall', 'Codes and check-ins show who came in']],
      promo: [['ph-chat-circle-text', 'Local recommendations'], ['ph-camera', 'Stories & reels'], ['ph-star', 'Honest reviews'], ['ph-ticket', 'Discount codes']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-palette', 'Graphic pack']], budget: '£400 – £900', brief: 'Independent café in Leeds wants more local customers' },
    launch: { title: 'Launch a <em>New Product</em>', img: 'goal-launch', intro: 'Build buzz before and after launch day with real people trying your product first.',
      steps: [['Seed early', 'Send product to matched niche fans'], ['Tease the drop', 'Countdown stories in their circles'], ['Launch day push', 'Coordinated posts and reviews'], ['Keep it going', 'Repost the best UGC in ads']],
      promo: [['ph-package', 'Product seeding'], ['ph-star', 'Product reviews'], ['ph-video', 'Unboxing reels'], ['ph-gift', 'Giveaways']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-microphone', 'AI voiceover'], ['ph-image', 'Image creation']], budget: '£1,200 – £3,000', brief: 'Vegan skincare brand launching a new serum to beauty lovers in London' },
    event: { title: 'Promote an <em>Event</em>', img: 'goal-event', intro: 'Fill the room by getting people who\'d actually go to tell their friends.',
      steps: [['Pick your crowd', 'Music fans, students or families nearby'], ['Early-bird push', 'Unique ticket links for each person'], ['Live on the day', 'Stories and clips from the event'], ['Recap & rebook', 'Highlights for next time']],
      promo: [['ph-ticket', 'Ticket links'], ['ph-broadcast', 'Live stories'], ['ph-users-three', 'Group invites'], ['ph-megaphone', 'Event countdowns']],
      studio: [['ph-scissors', 'Video editing'], ['ph-palette', 'Graphic pack']], budget: '£600 – £1,500', brief: 'Promote our summer music event in Bristol to students' },
    sales: { title: 'Increase Your <em>Sales</em>', img: 'goal-sales', intro: 'Put your products in front of people who already love what you sell, with trackable links.',
      steps: [['Choose products', 'Best sellers or new stock'], ['Match the right fans', 'Interest-based buyers'], ['Share with codes', 'Each person gets a tracked code'], ['Scale winners', 'Rebook the people who convert']],
      promo: [['ph-link', 'Affiliate links'], ['ph-percent', 'Discount codes'], ['ph-star', 'Product reviews'], ['ph-shopping-bag', 'Try-on hauls']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-image', 'Image creation']], budget: '£800 – £2,500', brief: 'Online clothing boutique wants more sales from fashion lovers in Manchester' },
    aware: { title: 'Build Brand <em>Awareness</em>', img: 'goal-aware', intro: 'Get noticed through lots of trusted circles at once, not one expensive celebrity post.',
      steps: [['Define your audience', 'Lifestyles, interests, places'], ['Go wide', '20–50 everyday people'], ['Keep it authentic', 'Their words, their style'], ['Measure reach', 'Views, saves and mentions']],
      promo: [['ph-share-network', 'Social sharing'], ['ph-handshake', 'Brand ambassadors'], ['ph-camera', 'Stories & reels'], ['ph-chat-circle-text', 'Word of mouth']],
      studio: [['ph-palette', 'Graphic pack'], ['ph-microphone', 'AI voiceover']], budget: '£1,500 – £5,000', brief: 'New gym in Manchester wants brand awareness with fitness fans' },
    content: { title: 'Create Standout <em>Content</em>', img: 'goal-content', intro: 'Get a library of scroll-stopping content made by real people and polished by our Creative Studio.',
      steps: [['Share your brief', 'Style, message and formats'], ['Pick creators', 'Real customers and small creators'], ['Studio polish', 'Editing, voiceover, graphics'], ['Approve & use', 'Ready for socials and ads']],
      promo: [['ph-video-camera', 'UGC creation'], ['ph-camera', 'Photo content'], ['ph-film-strip', 'Reels & shorts']],
      studio: [['ph-play-circle', 'AI video'], ['ph-scissors', 'Video editing'], ['ph-microphone', 'AI voiceover'], ['ph-palette', 'Graphic design']], budget: '£500 – £1,800', brief: 'Coffee brand needs UGC videos and graphics for social media' }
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
    $('#planBudget').textContent = p.budget;
    modal.classList.add('is-on'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    setTimeout(() => $('[data-close-modal]').focus(), 200);
  }
  const closeModal = () => { modal.classList.remove('is-on'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  $('[data-close-modal]').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  $('#planBuild').addEventListener('click', () => {
    closeModal(); if (document.body.dataset.mode !== 'brand') setMode('brand');
    brief.value = PLANS[planKey].brief;
    $('#search').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(() => runMatch(brief.value), reduced ? 50 : 700);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closePanel(); } });

  /* ---------- Calculators ---------- */
  const fillRange = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  const budget = $('#budget');
  function calcBrand() {
    const B = +budget.value, act = $('#reachType .is-active');
    const cpp = +act.dataset.cpp, avg = +act.dataset.avg;
    const n = Math.max(1, Math.floor(B * 0.9 / cpp));
    $('#budgetOut').textContent = gbp(B);
    animateValue($('#kPeople'), n, v => Math.round(v));
    animateValue($('#kReach'), n * avg, v => compact(v));
    $('#fPeople').textContent = gbp2(B * 0.9); $('#fComm').textContent = gbp2(B * 0.1);
    $('#fAdmin').textContent = gbp(B * 0.015, 2); $('#fTotal').textContent = gbp(B * 1.015, 2);
    fillRange(budget);
  }
  budget.addEventListener('input', calcBrand);
  $$('#reachType .pill').forEach(p => p.addEventListener('click', () => { $$('#reachType .pill').forEach(x => x.classList.remove('is-active')); p.classList.add('is-active'); calcBrand(); }));

  const foll = $('#followers'), posts = $('#posts');
  const follVal = () => { const f = 100 * Math.pow(1000, foll.value / 100); return f < 1000 ? Math.round(f / 10) * 10 : f < 10000 ? Math.round(f / 100) * 100 : Math.round(f / 1000) * 1000; };
  function calcPerson() {
    const f = follVal(), n = +posts.value;
    const plats = $$('#platforms .is-active');
    const perCampaign = plats.reduce((a, p) => a + Math.max(8, f / 1000 * +p.dataset.rate), 0);
    const round5 = v => Math.round(v / 5) * 5;
    const low = round5(perCampaign * n * 0.7 * 0.9), high = round5(perCampaign * n * 1.4 * 0.9);
    $('#follOut').textContent = f.toLocaleString('en-GB'); $('#postsOut').textContent = n;
    animateValue($('#earnLow'), low, v => gbp(Math.round(v)));
    animateValue($('#earnHigh'), high, v => gbp(Math.round(v)));
    $('#earnBar').style.width = Math.min(100, 8 + Math.log10(Math.max(high, 1)) / Math.log10(30000) * 92) + '%';
    fillRange(foll); fillRange(posts);
  }
  [foll, posts].forEach(r => r.addEventListener('input', calcPerson));
  $$('#platforms .plat').forEach(p => p.addEventListener('click', () => {
    if (p.classList.contains('is-active') && $$('#platforms .is-active').length === 1) return toast('Pick at least one platform');
    p.classList.toggle('is-active'); calcPerson();
  }));
  function setCalc(tab) {
    $$('.seg-btn').forEach(b => b.classList.toggle('is-active', b.dataset.calcTab === tab));
    $$('.calc-panel').forEach(p => p.hidden = p.dataset.calcPanel !== tab);
  }
  $$('.seg-btn').forEach(b => b.addEventListener('click', () => setCalc(b.dataset.calcTab)));
  $$('[data-calc]').forEach(a => a.addEventListener('click', () => setCalc(a.dataset.calc)));
  calcBrand(); calcPerson();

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
    ['feed8', 'New Opportunity', 'ph-megaphone', 'Ravi P.', 'p6', 'Sneaker drop: 20 spots for local style fans', 221, 35, '']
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


  /* ---------- Content ideas showcase (example posts) ---------- */
  const CX = [
    { t: 'Sharing a brand’s post', ic: 'ph-share-fat', c: 'pink', img: 'feed8', who: ['Ravi P.', 'p6'], d: 'Reposting an existing promotion, announcement or video to their own audience.', cap: 'Spotted this from my local trainer shop 👟 Drop lands Friday, worth a look!', eff: 'Very low: one tap', best: 'Announcements, launches, events', ov: 'repost' },
    { t: 'Ready-made promotional content', ic: 'ph-package', c: 'orange', img: 'goal-launch', who: ['Leo D.', 'p8'], d: 'Posting an image, video or caption supplied by the business.', cap: 'NEW in: the spring range is here. Use my link for early access ✨', eff: 'Low: brand supplies it', best: 'Consistent messaging at scale', ov: 'supplied' },
    { t: 'UGC photos', ic: 'ph-camera', c: 'blue', img: 'feed6', who: ['Mei L.', 'p3'], d: 'Their own photos featuring a product, visiting a venue or using a service.', cap: 'Saturday coffee run at my favourite little café ☕ the oat flat white is unreal', eff: 'Low to medium', best: 'Cafes, venues, products', ov: '' },
    { t: 'UGC videos', ic: 'ph-video-camera', c: 'purple', img: 'feed4', who: ['Sasha K.', 'p5'], d: 'Their own videos showing or talking about a product, service or experience.', cap: 'Week 3 at my new local gym. Honestly didn’t think I’d love it this much 💪', eff: 'Medium', best: 'Fitness, beauty, experiences', ov: 'video' },
    { t: 'Reviews and testimonials', ic: 'ph-star', c: 'yellow', img: 'feed5', who: ['Hannah F.', 'p15'], d: 'An honest account of something they have actually used or experienced.', cap: 'Used this serum for 4 weeks. Skin feels calmer, no breakouts. Full honest review below ⬇️', eff: 'Medium', best: 'Building trust before purchase', ov: 'stars' },
    { t: 'Product demonstrations', ic: 'ph-hand-tap', c: 'green', img: 'goal-content', who: ['Tom R.', 'p4'], d: 'Showing how something works or how they use it.', cap: '3 settings I wish I’d known on day one. Swipe for the before and after 📸', eff: 'Medium', best: 'Gadgets, tools, how-to products', ov: 'video' },
    { t: 'Unboxing and first impressions', ic: 'ph-gift', c: 'pink', img: 'goal-sales', who: ['Ellie W.', 'p9'], d: 'Opening a delivery and sharing their initial reaction.', cap: 'Look what arrived! First impressions: the packaging alone 😍', eff: 'Low to medium', best: 'Ecommerce, subscriptions, gifts', ov: 'video' },
    { t: 'Experience content', ic: 'ph-map-pin', c: 'orange', img: 'goal-local', who: ['Rosa G.', 'p10'], d: 'Sharing a visit to a restaurant, salon, attraction, hotel or event.', cap: 'Found the cosiest brunch spot in Leeds. Booking again next week 🥞', eff: 'Low: just enjoy it', best: 'Restaurants, salons, attractions', ov: 'location' },
    { t: 'Recommendations', ic: 'ph-thumbs-up', c: 'blue', img: 'feed7', who: ['Amara O.', 'p1'], d: 'Explaining why a product or business might interest their friends and followers.', cap: 'If you’re near Chorlton and need a florist, these are the ones. Lovely people 💐', eff: 'Very low', best: 'Local services, word of mouth', ov: '' },
    { t: 'Offers and referral content', ic: 'ph-ticket', c: 'green', img: 'hero-b2', who: ['Kwame A.', 'p2'], d: 'Sharing a discount code, special offer or referral link.', cap: 'Friends get 15% off their first order with my code 👇 valid this month only', eff: 'Very low', best: 'Driving sales you can track', ov: 'code' },
    { t: 'Challenges and participation', ic: 'ph-trophy', c: 'purple', img: 'feed1', who: ['Zoe M.', 'p7'], d: 'Taking part in a brand’s activity, challenge or themed campaign.', cap: 'Doing the #SummerSounds challenge 🎶 tag 3 friends who’d be front row', eff: 'Medium: fun!', best: 'Events, launches, buzz', ov: 'challenge' },
    { t: 'Polls and questions', ic: 'ph-chart-bar', c: 'yellow', img: 'feed2', who: ['Dan H.', 'p11'], d: 'Starting a conversation that brings attention to a business or product.', cap: 'Settle this for me: which new bake should my local bakery keep on the menu?', eff: 'Very low', best: 'Engagement and feedback', ov: 'poll' }
  ];
  const OV = {
    repost: '<span class="ov-pill"><i class="ph-bold ph-repeat"></i> Reposted from @brand</span>',
    supplied: '<span class="ov-pill"><i class="ph-bold ph-package"></i> Brand-supplied asset</span>',
    video: '<span class="ov-play"><i class="ph-bold ph-play"></i></span><span class="ov-time">0:24</span>',
    stars: '<span class="ov-stars"><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><b>4.8 / 5</b></span>',
    location: '<span class="ov-pill"><i class="ph-bold ph-map-pin"></i> Brunch Club, Leeds</span>',
    code: '<span class="ov-code">TAP15 <small>15% off</small></span>',
    challenge: '<span class="ov-pill ov-pill--pink"><i class="ph-bold ph-trophy"></i> #SummerSounds challenge</span>',
    poll: '<span class="ov-poll"><span style="--w:64%"><b>Cinnamon swirl</b><em>64%</em></span><span style="--w:36%"><b>Lemon crumble</b><em>36%</em></span></span>'
  };
  const cxList = $('#cxList');
  if (cxList) {
    cxList.innerHTML = CX.map((x, i) => `<button role="tab" class="cx-item${i ? '' : ' is-active'}" data-i="${i}"><span class="ic ic--${x.c} ic--sm"><i class="ph-duotone ${x.ic}"></i></span><span>${x.t}</span></button>`).join('');
    const showCx = i => {
      const x = CX[i];
      $$('.cx-item', cxList).forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-selected', k === i); });
      $('#cxImg').src = `img/${x.img}.jpg`; $('#cxAvatar').src = `img/${x.who[1]}.jpg`; $('#cxName').textContent = x.who[0];
      $('#cxOverlay').innerHTML = OV[x.ov] || '';
      $('#cxCaption').innerHTML = `<b>${x.who[0].replace(/\s.*/, '').toLowerCase()}</b> ${x.cap}`;
      $('#cxTitle').textContent = x.t; $('#cxDesc').textContent = x.d; $('#cxEffort').textContent = x.eff; $('#cxBest').textContent = x.best;
      if (window.gsap && !reduced) gsap.fromTo(['.phone-media img', '.cx-info > *'], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, stagger: .03 });
    };
    $$('.cx-item', cxList).forEach(b => b.addEventListener('click', () => showCx(+b.dataset.i)));
    showCx(0);
  }

  /* ---------- Training teaser (example courses) ---------- */
  const COURSES = {
    brand: [
      ['ph-rocket-launch', 'pink', 'Social Tap 101 for businesses', 'Set up your profile and launch your first campaign', 6, 35, 'Beginner'],
      ['ph-note-pencil', 'blue', 'Writing a brief people want to share', 'Clear asks, simple rules, great results', 5, 30, 'Beginner'],
      ['ph-ticket', 'green', 'Offers and referral codes that convert', 'Turn shares into trackable sales', 4, 25, 'Intermediate'],
      ['ph-chart-line-up', 'purple', 'Measuring results and ROI', 'Know what worked and rebook the best members', 5, 40, 'Intermediate']
    ],
    member: [
      ['ph-hand-waving', 'pink', 'Your first share, step by step', 'Join, pick a brand and post with confidence', 4, 20, 'Beginner'],
      ['ph-camera', 'orange', 'Great product photos on your phone', 'Light, angles and simple editing', 6, 35, 'Beginner'],
      ['ph-video-camera', 'purple', 'Filming natural UGC videos', 'Hooks, talking to camera and short edits', 7, 45, 'Intermediate'],
      ['ph-scales', 'green', 'Honest reviews and #ad rules', 'Stay trusted and follow UK advertising rules', 3, 15, 'Essential']
    ]
  };
  const coursesEl = $('#courses');
  const showCourses = k => {
    $$('[data-train]').forEach(b => b.classList.toggle('is-active', b.dataset.train === k));
    coursesEl.innerHTML = COURSES[k].map(c => `<article class="course">
      <div class="course-top"><span class="ic ic--${c[1]}"><i class="ph-duotone ${c[0]}"></i></span><span class="course-level">${c[6]}</span></div>
      <h3>${c[2]}</h3><p>${c[3]}</p>
      <div class="course-meta"><span><i class="ph-bold ph-list-checks"></i>${c[4]} lessons</span><span><i class="ph-bold ph-clock"></i>${c[5]} min</span></div>
      <span class="course-go">Start course <i class="ph-bold ph-arrow-right"></i></span>
    </article>`).join('');
    if (window.gsap && !reduced) gsap.fromTo('.course', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .07, ease: 'power3.out' });
  };
  if (coursesEl) { $$('[data-train]').forEach(b => b.addEventListener('click', () => showCourses(b.dataset.train))); showCourses('brand'); }
  $$('[data-mode-link]').forEach(a => a.addEventListener('click', () => setMode(a.dataset.modeLink)));

  /* ---------- Reveal on scroll ---------- */
  const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); revIO.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; revIO.observe(el); });

  /* ---------- Hero entrance + gentle floating tags (GSAP) ---------- */
  if (window.gsap && !reduced) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.mode-switch', { y: 16, opacity: 0, duration: .5 })
      .from('.swap:not([hidden]) > *', { y: 26, opacity: 0, duration: .7, stagger: .08 }, '-=.2')
      .from('.hero-shape', { xPercent: 20, opacity: 0, duration: .9 }, 0.1)
      .from('.hero-photo', { scale: .92, opacity: 0, duration: .9 }, 0.2)
      .from('.hero-mini', { scale: 0, duration: .5, stagger: .1, ease: 'back.out(2)' }, .6)
      .from('.float-tag', { scale: .6, opacity: 0, duration: .5, stagger: .1, ease: 'back.out(2)' }, .7)
      .from('.hero-card', { y: 30, opacity: 0, duration: .6 }, 1)
      .from('.search-bar', { y: 30, opacity: 0, duration: .6 }, .8);
    $$('.float-tag').forEach((t, i) => gsap.to(t, { y: i % 2 ? 8 : -8, duration: 2.4 + i * .3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.4 }));
    gsap.to('.hero-burst', { rotate: 8, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }
})();
