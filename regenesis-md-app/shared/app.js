/* ReGenesis — mobile app concept prototype */
(function () {
  'use strict';
  const VERSION = +(document.body.dataset.version || 1);

  /* ---------------- icons ---------------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    explore: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevL: '<path d="m15 6-6 6 6 6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    shield: '<path d="m12 3 8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    send: '<path d="m4 12 16-8-6 16-3-7z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
    pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    refill: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
    face: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 10v1M15 10v1M12 10v3h-1M9.5 16s1 1 2.5 1 2.5-1 2.5-1"/>',
    finger: '<path d="M12 11v3a8 8 0 0 1-1.5 4.7M8.5 7.5A5 5 0 0 1 17 11v2.5M7 11a5 5 0 0 1 .3-1.7M7 14v-1M17 17.5a12 12 0 0 1-.8 2.5M14.5 12v2a11 11 0 0 1-1.3 5.3M12 3a8 8 0 0 1 8 8v1M4.5 7A8 8 0 0 1 8 4"/>',
    sparkle: '<path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    clip: '<path d="M9 4h6v3H9z"/><path d="M15 5h3v16H6V5h3"/><path d="m9 13 2 2 4-4"/>',
    snow: '<path d="M12 2v20M4 7l16 10M20 7 4 17"/>'
  };
  const ic = (n, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 1.8}" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;

  /* ---------------- data (from theregenesismd.com) ---------------- */
  const T = {
    sema: { name: 'Semaglutide', cat: 'weight', catName: 'Weight loss & metabolic', price: 249, img: '../img/stretch.jpg', tag: 'Weekly GLP-1',
      blurb: 'A weekly GLP-1 treatment for weight management, if approved by a licensed provider.' },
    tirz: { name: 'Tirzepatide', cat: 'weight', catName: 'Weight loss & metabolic', price: 349, img: '../img/couple.jpg', tag: 'Dual GIP/GLP-1',
      blurb: 'A dual GIP/GLP-1 treatment, prescribed when clinically appropriate.' },
    testo: { name: 'Testosterone Therapy', short: 'Testosterone', cat: 'hormones', catName: 'Hormones', price: 199, img: '../img/porch.jpg', tag: 'Lab-guided',
      blurb: 'Lab-guided hormone replacement for men with low testosterone.' },
    serm: { name: 'Sermorelin', cat: 'longevity', catName: 'Longevity & GH support', price: 179, img: '../img/cooking.jpg', tag: 'Peptide',
      blurb: 'A peptide therapy that supports your body’s own growth hormone.' },
    nad: { name: 'NAD+', cat: 'recovery', catName: 'Energy, recovery & vitality', price: 149, img: '../img/run.jpg', tag: 'Cellular health',
      blurb: 'Cellular-health support, if approved by a licensed provider.' },
    glut: { name: 'Glutathione', cat: 'recovery', catName: 'Energy, recovery & vitality', price: 129, a: 'linear-gradient(150deg,#e7d3a6,#c79d4f 60%,#a87f37)', tag: 'Antioxidant',
      blurb: 'A master antioxidant for cellular detoxification support.' },
    pt: { name: 'PT-141', cat: 'recovery', catName: 'Energy, recovery & vitality', price: 159, a: 'linear-gradient(150deg,#2E5A47,#13301f 70%)', tag: 'Vitality',
      blurb: 'Bremelanotide, for sexual desire and vitality.' }
  };
  const CATS = [
    { id: 'weight', name: 'Weight loss', img: '../img/stretch.jpg' },
    { id: 'hormones', name: 'Hormones', img: '../img/porch.jpg' },
    { id: 'longevity', name: 'Longevity', img: '../img/cooking.jpg' },
    { id: 'recovery', name: 'Recovery', img: '../img/run.jpg' }
  ];
  const PAIRS = {
    sema: [['nad', 'Energy support alongside GLP-1'], ['glut', 'Antioxidant support'], ['serm', 'Supports lean-muscle goals']],
    tirz: [['nad', 'Energy support alongside GLP-1'], ['glut', 'Antioxidant support'], ['serm', 'Supports lean-muscle goals']],
    testo: [['serm', 'Pairs with hormone care'], ['pt', 'Desire & vitality'], ['nad', 'Daily energy']],
    serm: [['nad', 'Cellular energy'], ['glut', 'Antioxidant support'], ['testo', 'Lab-guided hormones']],
    nad: [['glut', 'Popular NAD+ pairing'], ['serm', 'Recovery & sleep goals'], ['pt', 'Vitality']],
    glut: [['nad', 'Popular pairing'], ['serm', 'Longevity support'], ['sema', 'Weight goals']],
    pt: [['testo', 'Hormone health'], ['nad', 'Energy'], ['glut', 'Antioxidant']],
    _: [['nad', 'Most-added this month'], ['glut', 'Antioxidant support'], ['sema', 'Weekly GLP-1']]
  };
  const DETAILS = {
    overview: ['Online intake reviewed by a provider licensed in your state', 'Medication only if approved, filled by a licensed U.S. pharmacy', 'Discreet delivery and refill reminders in the app', 'Unlimited messages with your care team'],
    how: ['Complete your intake: health, goals and medications', 'Provider review: they decide if treatment is appropriate', 'Delivered to you: a licensed pharmacy ships discreetly', 'Track doses and progress, and message your team any time'],
    faq: ['Do I need a prescription? Yes, a licensed provider decides after your intake.', 'What if I’m not eligible? Your payment is fully refunded.', 'Is my information private? Your health data is encrypted and HIPAA-aware.', 'Are compounded medications FDA-approved? No, they are not FDA-approved.']
  };
  const QUIZ = [
    { q: 'What are you looking for?', s: 'Pick the goal that matters most right now.', o: [['⚖️', 'Weight loss', 'GLP-1 and metabolic care'], ['⚡', 'Hormones', 'Energy, mood, drive'], ['🌿', 'Longevity', 'Healthy-aging support'], ['🏃', 'Recovery', 'Energy & cellular health']] },
    { q: 'Have you tried treatment for this before?', s: 'This helps your provider plan the right starting point.', o: [['💊', 'Yes, I’m on it now', 'Switching or continuing'], ['🕰️', 'Yes, in the past', 'Not currently'], ['✨', 'No, this is new', 'First time']] },
    { q: 'Which state do you live in?', s: 'You’ll be matched with a provider licensed in your state.', o: [['📍', 'Texas', ''], ['📍', 'Florida', ''], ['📍', 'California', ''], ['🗺️', 'Another state', 'We’ll check availability']] },
    { q: 'Anything your provider should know?', s: 'You’ll share full details in the secure intake.', o: [['🩺', 'I take other medications', ''], ['📋', 'I have a health condition', ''], ['✅', 'None of these', '']] }
  ];
  const REC = { 0: ['sema', 'tirz'], 1: ['testo', 'pt'], 2: ['serm', 'nad'], 3: ['nad', 'glut'] };
  const WEIGHT = [212.0, 210.4, 208.9, 207.1, 205.8, 204.0, 202.9, 201.6];
  const ENERGY = [2.4, 2.8, 3.0, 3.3, 3.2, 3.7, 3.9, 4.1];
  const REPLIES = [
    'Thanks, Alex! I’ve added that to your chart. Your provider will review it today.',
    'Totally normal in the first weeks. Stay hydrated and keep portions small. I’ll flag it for Dr. Hale too.',
    'Your refill is approved and the pharmacy is preparing it now 📦',
    'Great progress this week. Keep logging; it really helps your provider fine-tune your plan.'
  ];

  /* ---------------- state ---------------- */
  const S = {
    os: 'ios', stack: [{ v: 'home' }], tab: 'home', cart: [], dose: false, mood: null, explore: 'all', ptab: 'weight', dtab: 'overview',
    quiz: { step: 0, ans: {} }, sites: { la: 'used', ra: 'next', lt: 'used', rt: '' },
    msgs: [
      { me: 0, t: 'Hi Alex 👋 I’m Maya from your care team. How are you feeling after week 5?', at: 'Mon 9:12 AM' },
      { me: 1, t: 'Pretty good! A little less hungry in the evenings.', at: 'Mon 9:20 AM' },
      { me: 0, t: 'Love to hear it. Dr. Hale reviewed your check-in. You’re cleared to continue your current plan.', at: 'Mon 10:02 AM' }
    ],
    typing: false, intake: [3], toggles: { health: true, bio: true, remind: true, refill: true }
  };

  const BASE = JSON.parse(JSON.stringify(S));

  /* ---------------- helpers ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const money = n => '$' + n.toLocaleString();
  const isA = st => st.os === 'android';
  function art(id, extra) {
    const t = T[id];
    const style = t.a ? ` style="--a:${t.a}"` : '';
    const inner = t.img ? `<img src="${t.img}" alt="${t.name}" loading="lazy">` : '<span class="vial"></span>';
    return `<div class="art"${style}>${inner}${extra || ''}</div>`;
  }
  function ring(pct, label, sub) {
    const c = 2 * Math.PI * 32, off = c * (1 - pct);
    return `<div class="ring"><svg viewBox="0 0 74 74"><circle class="trk" cx="37" cy="37" r="32" fill="none" stroke-width="6"/><circle class="val" cx="37" cy="37" r="32" fill="none" stroke-width="6" stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg><b><span>${label}<small>${sub}</small></span></b></div>`;
  }
  function lineChart(data, w, h, pad) {
    const min = Math.min(...data), max = Math.max(...data), r = max - min || 1;
    const pts = data.map((v, i) => [pad + i * (w - 2 * pad) / (data.length - 1), pad + (1 - (v - min) / r) * (h - 2 * pad)]);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    return { d, pts, area: d + ` L${pts[pts.length - 1][0]} ${h} L${pts[0][0]} ${h} Z` };
  }
  function cartCount(st) { return st.cart.length; }

  /* ---------------- screens ---------------- */
  const V = {};

  V.home = st => {
    const ch = lineChart(WEIGHT, 160, 64, 6);
    const moods = [['😣', 'Rough'], ['😕', 'Meh'], ['🙂', 'Okay'], ['😊', 'Good'], ['🤩', 'Great']];
    return `
    <div class="ah hello"><div><small>Thursday, Dec 17</small><h1>Morning, <em>Alex</em></h1></div>
      <div class="acts"><button class="ib" data-act="toast:No new alerts. You’re all caught up">${ic('bell')}</button>
      <button class="ib" data-act="cart">${ic('bag')}${cartCount(st) ? `<span class="cnt">${cartCount(st)}</span>` : ''}</button></div></div>
    ${VERSION !== 2 ? '' : `<div class="week">${[['M', 14], ['T', 15], ['W', 16], ['T', 17], ['F', 18], ['S', 19], ['S', 20]].map((d, i) => `<span class="${i === 3 ? 'today' : ''} ${i < 3 ? 'past' : ''}"><small>${d[0]}</small><b>${d[1]}</b>${i === 3 ? `<i class="${st.dose ? 'ok' : ''}"></i>` : ''}${i === 5 ? '<em>📦</em>' : ''}</span>`).join('')}</div>`}
    <div class="dose"><div class="row"><div><span class="lbl">This week’s dose</span><h2>Semaglutide</h2><p>Week 6 · Today, 8:00 AM</p></div>${ring(st.dose ? 0.5 : 0.42, st.dose ? '6' : '5', 'OF 12 WK')}</div>
      <div class="btns"><button class="pbtn ${st.dose ? 'done' : ''}" data-act="dose">${st.dose ? ic('check', 2.4) + ' Dose logged' : 'Log today’s dose'}</button><button class="pbtn ghostb" data-act="toast:Reminder moved to 8:00 PM">${ic('cal')}</button></div></div>
    <div class="qa">
      <button data-act="tab:progress"><span>${ic('pulse')}</span>Progress</button>
      <button data-act="cart"><span>${ic('refill')}</span>Refill</button>
      <button data-act="tab:messages"><span>${ic('chat')}</span>Care team</button>
      <button data-act="go:orders"><span>${ic('truck')}</span>Track</button></div>
    <div class="sh"><h3>Daily check-in</h3><button data-act="tab:progress">History</button></div>
    <div class="card checkin"><span class="lbl">How’s your energy today?</span>
      <div class="mood" style="margin-top:12px">${moods.map((m, i) => `<button class="${st.mood === i ? 'on' : ''}" data-act="mood:${i}"><i>${m[0]}</i>${m[1]}</button>`).join('')}</div></div>
    <div class="sh"><h3>Your progress</h3><button data-act="tab:progress">See all</button></div>
    <button class="card mini" data-act="tab:progress" style="width:calc(100% - 40px);text-align:left">
      <div class="stat"><span class="lbl">Weight · 8 wks</span><br><b>−10.4</b><small>lbs · <span class="up">on track</span></small></div>
      <svg viewBox="0 0 160 64"><defs><linearGradient id="mg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D8B26A" stop-opacity=".45"/><stop offset="1" stop-color="#D8B26A" stop-opacity="0"/></linearGradient></defs><path d="${ch.area}" fill="url(#mg)"/><path d="${ch.d}" fill="none" stroke="#0E251D" stroke-width="2.2" stroke-linecap="round"/><circle cx="${ch.pts[7][0]}" cy="${ch.pts[7][1]}" r="4" fill="#D8B26A" stroke="#0E251D" stroke-width="2"/></svg></button>
    <div class="sh"><h3>On its way</h3><button data-act="go:orders">Track</button></div>
    <button class="card ship" data-act="go:orders" style="width:calc(100% - 40px);text-align:left"><span class="bx">${ic('box')}</span><div style="flex:1"><b>Semaglutide refill</b><small>Shipped · Arrives Sat, Dec 19</small><div class="bar"><i style="width:62%"></i></div></div><span class="go">${ic('chevR', 2.2)}</span></button>
    <div class="sh"><h3>From your care team</h3><button data-act="tab:messages">Open</button></div>
    <button class="card prov" data-act="tab:messages" style="width:calc(100% - 40px);text-align:left"><span class="av on">M</span><div><b>Maya · Care coordinator</b><p>Dr. Hale reviewed your check-in. You’re cleared to continue your current plan.</p></div></button>
    <div class="sh"><h3>Explore treatments</h3><button data-act="tab:explore">View all</button></div>
    <div class="hs">${['tirz', 'nad', 'serm', 'glut', 'testo', 'pt'].map(id => `<button class="tcard" data-act="go:detail:${id}">${art(id, `<span class="tagx">${T[id].tag}</span>`)}<div class="tx"><b>${T[id].short || T[id].name}</b><small>${T[id].catName}</small><div class="pr">From <strong>${money(T[id].price)}</strong>/mo</div></div></button>`).join('')}</div>
    <p class="fine-app pad">Sample patient data. Prescription only if approved by a licensed provider. Individual results vary.</p>`;
  };

  V.explore = st => {
    const list = Object.keys(T).filter(id => st.explore === 'all' || T[id].cat === st.explore);
    const groups = {};
    list.forEach(id => { (groups[T[id].catName] = groups[T[id].catName] || []).push(id); });
    return `
    <div class="ah"><h1>Explore</h1><div class="acts"><button class="ib" data-act="cart">${ic('bag')}${cartCount(st) ? `<span class="cnt">${cartCount(st)}</span>` : ''}</button></div></div>
    <div class="search">${ic('search')}Search treatments, symptoms…</div>
    <div class="chips">${[['all', 'All'], ['weight', 'Weight loss'], ['hormones', 'Hormones'], ['longevity', 'Longevity'], ['recovery', 'Recovery']].map(c => `<button class="chip ${st.explore === c[0] ? 'on' : ''}" data-act="chip:${c[0]}">${c[1]}</button>`).join('')}</div>
    ${st.explore === 'all' ? `<div class="sh"><h3>What are you looking for?</h3></div>
    <div class="cats">${CATS.map(c => `<button class="cat" data-act="chip:${c.id}"><img src="${c.img}" alt=""><span>${c.name}</span><small>${Object.keys(T).filter(id => T[id].cat === c.id).length}</small></button>`).join('')}</div>
    <button class="card" data-act="go:quiz" style="margin:14px 20px 0;width:calc(100% - 40px);display:flex;gap:14px;align-items:center;text-align:left;background:var(--forest);color:var(--linen);border:0"><span class="ib" style="background:var(--gold);border:0;color:var(--forest)">${ic('sparkle')}</span><div style="flex:1"><b style="font-family:var(--serif);font-weight:400;font-size:19px">Not sure which treatment?</b><small style="display:block;font-size:12px;opacity:.65">Take the 1-minute quiz</small></div>${ic('arrow')}</button>` : ''}
    ${Object.keys(groups).map(g => `<div class="grp"><span class="lbl">${g}</span></div>${groups[g].map(id => `
      <div class="trow" data-act="go:detail:${id}" role="button">${art(id)}<div><b>${T[id].name}</b><small>${T[id].blurb}</small><div class="pr">From <strong>${money(T[id].price)}</strong>/mo</div></div>
      <button class="add ${st.cart.includes(id) ? 'in' : ''}" data-act="add:${id}" aria-label="Add">${ic(st.cart.includes(id) ? 'check' : 'plus', 2.2)}</button></div>`).join('')}`).join('')}
    <p class="fine-app pad">Every plan starts with a provider review. Payments are fully refunded if you’re not eligible.</p>`;
  };

  V.detail = (st, id) => {
    const t = T[id], inCart = st.cart.includes(id);
    return `
    <div class="dhero">${art(id)}</div>
    <button class="back float fx" data-act="back">${ic('chevL', 2.2)}</button>
    <button class="ib fx" data-act="cart" style="position:absolute;top:54px;right:16px;z-index:16;background:rgba(250,249,244,.9)">${ic('bag')}${cartCount(st) ? `<span class="cnt">${cartCount(st)}</span>` : ''}</button>
    <div class="dbody"><span class="lbl">${t.catName}</span><h1>${t.name}</h1><p class="sub">${t.blurb}</p>
      <div class="pricebox"><div><small>Starting at</small><b>${money(t.price)}<span style="font-family:var(--sans);font-size:13px;color:var(--muted)">/mo</span></b></div><div style="text-align:right"><small>Not eligible?</small><b style="font-family:var(--sans);font-size:13px;font-weight:800;color:#2f7a52">Full refund</b></div></div>
      <div class="dtabs">${[['overview', 'What’s included'], ['how', 'How it works'], ['faq', 'FAQ']].map(d => `<button class="${st.dtab === d[0] ? 'on' : ''}" data-act="dtab:${d[0]}">${d[1]}</button>`).join('')}</div>
      <ul class="inc">${DETAILS[st.dtab].map((l, i) => `<li><i>${st.dtab === 'how' ? `<b style="font-size:11px">${i + 1}</b>` : ic('check', 3)}</i><span>${l}</span></li>`).join('')}</ul>
      <div class="note" style="margin:0">${ic('shield')}<span>Prescribed only if approved by a licensed provider after reviewing your health history. Compounded medications are not FDA-approved.</span></div>
      <div style="height:90px"></div></div>
    <div class="stickycta fx"><button class="pbtn dark" style="flex:0 0 52px" data-act="toast:Saved to favourites">${ic('heart')}</button><button class="pbtn ${inCart ? 'done' : ''}" data-act="${inCart ? 'cart' : 'add:' + id + ':open'}">${inCart ? ic('check', 2.4) + ' In your plan · View' : 'Add to my plan · ' + money(t.price) + '/mo'}</button></div>`;
  };

  V.quiz = st => {
    const q = QUIZ[st.quiz.step], sel = st.quiz.ans[st.quiz.step];
    return `
    <div class="qtop"><button class="back" data-act="${st.quiz.step ? 'qprev' : 'back'}">${ic(st.quiz.step ? 'chevL' : 'close', 2.2)}</button><div class="qprog"><i style="width:${(st.quiz.step + 1) / (QUIZ.length + 1) * 100}%"></i></div><span class="qstep">${st.quiz.step + 1}/${QUIZ.length}</span></div>
    <div class="qbody"><span class="lbl">Treatment quiz</span><h2>${q.q}</h2><p>${q.s}</p>
      <div class="opts">${q.o.map((o, i) => `<button class="opt ${sel === i ? 'on' : ''}" data-act="qopt:${i}"><span class="oi">${o[0]}</span><div>${o[1]}${o[2] ? `<small>${o[2]}</small>` : ''}</div><span class="rd"></span></button>`).join('')}</div>
      <p class="fine-app">Takes about a minute. Prescription only if approved by a licensed provider.</p></div>
    <div class="stickycta fx"><button class="pbtn dark" data-act="qnext" ${sel == null ? 'style="opacity:.35;pointer-events:none"' : ''}>${st.quiz.step === QUIZ.length - 1 ? 'See my options' : 'Continue'} ${ic('arrow')}</button></div>`;
  };

  V.result = st => {
    const recs = REC[st.quiz.ans[0] || 0];
    return `
    <div class="nav-bar"><button class="back" data-act="back">${ic('chevL', 2.2)}</button><span class="ttl">Your options</span></div>
    <div class="result"><div class="burst">${ic('sparkle', 2)}</div><h2>Options that may fit your goals</h2><p>Based on your answers. A licensed provider in your state makes the final decision after your intake.</p></div>
    ${recs.map(id => `<div class="trow" data-act="go:detail:${id}" role="button">${art(id)}<div><b>${T[id].name}</b><small>${T[id].tag}</small><div class="pr">From <strong>${money(T[id].price)}</strong>/mo</div></div><button class="add ${st.cart.includes(id) ? 'in' : ''}" data-act="add:${id}">${ic(st.cart.includes(id) ? 'check' : 'plus', 2.2)}</button></div>`).join('')}
    <div class="pad" style="margin-top:14px"><button class="pbtn dark" style="width:100%" data-act="startintake">Start my free assessment ${ic('arrow')}</button></div>
    <p class="fine-app pad">Individual results vary. Payments are fully refunded if you’re not eligible.</p>`;
  };

  V.progress = st => {
    const data = st.ptab === 'energy' ? ENERGY : WEIGHT;
    const ch = lineChart(data, 300, 170, 12);
    const big = st.ptab === 'energy' ? `4.1<small>/ 5 avg energy</small>` : `201.6<small>lbs</small>`;
    const s = st.sites, cls = k => 'site ' + (s[k] || '');
    return `
    <div class="ah"><h1>Progress</h1><div class="acts"><button class="ib" data-act="toast:Check-in saved">${ic('plus')}</button></div></div>
    <div class="seg">${[['weight', 'Weight'], ['energy', 'Energy'], ['doses', 'Doses']].map(x => `<button class="${st.ptab === x[0] ? 'on' : ''}" data-act="seg:${x[0]}">${x[1]}</button>`).join('')}</div>
    ${st.ptab !== 'doses' ? `<div class="card chart"><div class="top2"><div><span class="lbl">${st.ptab === 'energy' ? 'Daily check-ins' : 'Current'}</span><div class="big">${big}</div></div><span class="up">${st.ptab === 'energy' ? '▲ 1.7 since wk 1' : '▼ 10.4 lbs · 8 wks'}</span></div>
      <svg viewBox="0 0 300 170" preserveAspectRatio="none"><defs><linearGradient id="gfill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D8B26A" stop-opacity=".4"/><stop offset="1" stop-color="#D8B26A" stop-opacity="0"/></linearGradient></defs>
      ${[0, 1, 2, 3].map(i => `<line x1="0" x2="300" y1="${12 + i * 48.7}" y2="${12 + i * 48.7}" stroke="rgba(14,37,29,.07)" stroke-dasharray="3 4"/>`).join('')}
      <path class="ar" d="${ch.area}"/><path class="ln" d="${ch.d}"/>${ch.pts.map((p, i) => `<circle class="pt ${i === ch.pts.length - 1 ? 'last' : ''}" cx="${p[0]}" cy="${p[1]}" r="${i === ch.pts.length - 1 ? 5.5 : 3.5}"/>`).join('')}</svg>
      <div class="xl">${['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map(x => `<span>${x}</span>`).join('')}</div></div>
    <div class="stats"><div><b>${st.dose ? 6 : 5}</b><small>Doses logged</small></div><div><b>100%</b><small>On schedule</small></div><div><b>23</b><small>Day streak</small></div></div>` : ''}
    <div class="sh"><h3>Injection sites</h3><button data-act="toast:Rotation guide opened">Guide</button></div>
    <div class="card body-map"><svg viewBox="0 0 110 170">
      <path d="M55 6a14 14 0 1 1 0 28 14 14 0 0 1 0-28zM30 40h50q10 0 12 12l4 46h-12l-3-34v34l4 66H72l-8-56h-4l-1 0h-4l-8 56H34l4-66V64l-3 34H23l4-46q2-12 13-12z" fill="#EFEBE0" stroke="#0E251D" stroke-opacity=".25"/>
      <g class="${cls('la')}" data-act="site:la"><circle cx="46" cy="86" r="7"/></g><g class="${cls('ra')}" data-act="site:ra"><circle cx="64" cy="86" r="7"/></g>
      <g class="${cls('lt')}" data-act="site:lt"><circle cx="44" cy="124" r="7"/></g><g class="${cls('rt')}" data-act="site:rt"><circle cx="66" cy="124" r="7"/></g></svg>
      <ul><li><i style="background:var(--gold)"></i><b style="color:var(--forest)">Next: ${{ la: 'Left abdomen', ra: 'Right abdomen', lt: 'Left thigh', rt: 'Right thigh' }[Object.keys(s).find(k => s[k] === 'next')] || 'Any site'}</b></li><li><i style="background:#c9d6ce"></i>Used recently</li><li><i style="background:var(--sand2)"></i>Rested</li><li style="font-size:11px">Tap a site to choose it.</li></ul></div>
    <div class="sh"><h3>Dose log</h3></div>
    <div class="card log">${(st.dose ? [['Week 6', 'Today · R abdomen', 'Just now']] : []).concat([['Week 5', 'Thu, Dec 10 · L thigh', '8:04 AM'], ['Week 4', 'Thu, Dec 3 · L abdomen', '8:11 AM'], ['Week 3', 'Thu, Nov 26 · R thigh', '7:58 AM']]).map(r => `<div class="it"><span class="ck">${ic('check', 3)}</span><div><b>${r[0]} · Semaglutide</b><small>${r[1]}</small></div><span class="r">${r[2]}</span></div>`).join('')}</div>
    <p class="fine-app pad">Sample data shown. Individual results vary.</p>`;
  };

  V.messages = st => `
    <div class="chat-head"><span class="av on">M</span><div><b>Your care team</b><small>● Online · usually replies in 1 hr</small></div><button class="ib" style="margin-left:auto" data-act="toast:Video visits are booked by your provider">${ic('camera')}</button></div>
    <div class="msgs"><span class="day">This week</span>${st.msgs.map(m => `<div class="bub ${m.me ? 'me' : 'them'}">${m.t}<small>${m.at}</small></div>`).join('')}${st.typing ? '<div class="bub them typing"><i></i><i></i><i></i></div>' : ''}</div>
    <div class="quick">${['Side effects question', 'Refill status', 'Change my dose day', 'Upload a photo'].map(q => `<button data-act="quick:${q}">${q}</button>`).join('')}</div>
    <div style="height:70px"></div>`;

  V.orders = st => `
    <div class="nav-bar"><button class="back" data-act="back">${ic('chevL', 2.2)}</button><span class="ttl">Orders</span></div>
    <div class="card track"><div class="eta"><div><span class="lbl">Arriving</span><h2>Sat, Dec 19</h2><small style="color:var(--muted);font-size:12px">Semaglutide · 4-week supply · #RG-20417</small></div><span class="pkg">${ic('box')}</span></div>
      <ul class="tl">
        <li class="done"><span class="nd">${ic('check', 3)}</span><div><b>Provider approved</b><small>Dr. Hale · Sat, Dec 12</small></div></li>
        <li class="done"><span class="nd">${ic('check', 3)}</span><div><b>Pharmacy preparing</b><small>Licensed U.S. pharmacy · Mon, Dec 14</small></div></li>
        <li class="now"><span class="nd"></span><div><b>Shipped</b><small>Discreet packaging · today, 7:40 AM</small></div></li>
        <li><span class="nd"></span><div><b>Out for delivery</b><small>Estimated Sat, Dec 19</small></div></li>
        <li><span class="nd"></span><div><b>Delivered</b><small>We’ll remind you to log your first dose</small></div></li></ul></div>
    <div class="note">${ic('snow')}<span>Ships with a cold pack. Refrigerate on arrival. Your care team can help if anything looks off.</span></div>
    <div class="sh"><h3>Past orders</h3></div>
    <div class="card" style="margin:0 20px;padding:4px 16px">${[['Semaglutide · 4 wks', 'Nov 18 · Delivered', '$249'], ['Semaglutide · 4 wks', 'Oct 21 · Delivered', '$249'], ['Provider assessment', 'Oct 19 · Approved', 'Free']].map(o => `<div class="orow"><div>${o[0]}<small>${o[1]}</small></div><b>${o[2]}</b></div>`).join('')}</div>`;

  V.profile = st => {
    const a = isA(st);
    const row = (icn, t, sub, tg) => `<button class="mi" data-act="${tg ? 'tg:' + tg : 'toast:' + t + ' opened'}"><span class="mic">${ic(icn)}</span><div>${t}${sub ? `<small>${sub}</small>` : ''}</div>${tg ? `<span class="tg ${st.toggles[tg] ? 'on' : ''}"></span>` : `<span class="chev">${ic('chevR', 2)}</span>`}</button>`;
    return `
    <div class="ah"><h1>Profile</h1><div class="acts"><button class="ib" data-act="toast:Settings opened">${ic('user')}</button></div></div>
    <div class="pcard"><div class="r1"><span class="av">A</span><div><b>Alex Morgan</b><small>Member since Oct 2026 · Texas</small></div></div>
      <div class="meta"><div><b>Wk 6</b><br>of plan</div><div><b>${1 + st.cart.length}</b><br>treatments</div><div><b>Dec 19</b><br>next refill</div></div></div>
    <div class="sh"><h3>My care</h3></div>
    <div class="menu">${row('flask', 'Lab results', '2 new results reviewed')}${row('doc', 'Documents & consents', 'Telehealth consent signed')}${row('box', 'Orders & refills', 'Next refill Dec 19')}${row('card', 'Payment methods', 'Visa ending 4021')}</div>
    <div class="sh"><h3>Settings</h3></div>
    <div class="menu">${row('bell', 'Dose reminders', 'Thursdays · 8:00 AM', 'remind')}${row('refill', 'Auto-refill requests', 'Sent to your provider for approval', 'refill')}${row('heart', a ? 'Health Connect' : 'Apple Health', 'Sync weight & activity', 'health')}${row(a ? 'finger' : 'face', a ? 'Fingerprint unlock' : 'Face ID', 'Protect your health data', 'bio')}</div>
    <div class="sh"><h3>Support</h3></div>
    <div class="menu">${row('help', 'Help & contact')}${row('shield', 'Privacy & security')}</div>
    <p class="fine-app pad">Regenesis is a technology platform that connects patients with independent, licensed healthcare providers. If you are experiencing a medical emergency, call 911.</p>`;
  };

  V.lock = st => `
    <div style="position:absolute;inset:0;background:url(../img/couple.jpg) center/cover"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,37,29,.25),rgba(14,37,29,.7))"></div>
    <div style="position:relative;text-align:center;color:#fff;padding-top:${isA(st) ? 70 : 64}px">
      <div style="font-size:14px;font-weight:600;opacity:.9">Thursday, December 17</div>
      <div style="font-size:${isA(st) ? 78 : 84}px;font-weight:${isA(st) ? 400 : 600};letter-spacing:-.03em;line-height:1.05">9:41</div></div>
    <div style="position:absolute;left:12px;right:12px;bottom:90px;display:grid;gap:8px">
      ${[['Time for your weekly dose 💉', 'Semaglutide · Week 6. Tap to log it and see your next injection site.', 'now'], ['Your refill has shipped 📦', 'Arrives Saturday, Dec 19. Ships with a cold pack.', '9:02'], ['New message from your care team', 'Maya: Dr. Hale reviewed your check-in…', '8:15']].map(n => `
      <div style="display:flex;gap:10px;padding:12px;border-radius:${isA(st) ? 20 : 22}px;background:rgba(250,249,244,.82);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);color:var(--forest)">
        <span style="width:38px;height:38px;border-radius:10px;background:var(--forest);color:var(--gold);display:grid;place-items:center;font-family:var(--serif);font-size:18px;flex:0 0 auto">R</span>
        <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800">${n[0]}<span style="font-weight:500;font-size:11px;color:var(--muted)">${n[2]}</span></div><div style="font-size:12px;color:#3c4842;line-height:1.35;margin-top:2px">${n[1]}</div></div></div>`).join('')}
    </div>`;

  V.onboarding = (st, i) => {
    i = i || 0;
    const slides = [
      ['../img/couple.jpg', 'Personalized care, <em>guided by licensed providers.</em>', 'Weight, hormone and peptide care, prescribed only if a licensed provider approves it, and delivered to your door.'],
      ['../img/video.jpg', 'Real providers. <em>Real consultations.</em>', 'Message your care team any time, share check-ins, and get answers between visits.'],
      ['../img/porch.jpg', 'Stay on track, <em>week after week.</em>', 'Dose reminders, progress tracking and discreet refill delivery, all in one place.']
    ];
    return `<div class="onb" data-slide="${i}"><div class="imgs">${slides.map((s, k) => `<img src="${s[0]}" alt="" class="${k === i ? 'on' : ''}">`).join('')}<div class="logo">ReGenesis</div></div>
      <div class="txt"><div class="dots">${slides.map((s, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><h2>${slides[i][1]}</h2><p>${slides[i][2]}</p></div>
      <div class="foot2"><button class="skip" data-act="onbskip">Skip</button><button class="pbtn" data-act="onbnext">${i === 2 ? (isA(st) ? 'Sign in with fingerprint' : 'Continue with Face ID') : 'Next'} ${ic('arrow')}</button></div></div>`;
  };


  V.splash = st => `<div class="splash still"><span>ReGenesis<em>Care, guided</em></span></div>`;

  V.signin = st => `
    <div class="auth">
      <div class="auth-mark">R</div>
      <span class="lbl">Welcome</span>
      <h1>Sign in to <em>ReGenesis</em></h1>
      <p class="auth-sub">Use your email and we’ll send you a one-time code. No password needed.</p>
      <div class="field"><span>Email</span><div>${ic('mail')}alex.morgan@email.com</div></div>
      <button class="pbtn dark wide" data-act="go:code">Send me a code ${ic('arrow')}</button>
      <div class="or"><span>or</span></div>
      <button class="pbtn line wide" data-act="go:code">${ic(isA(st) ? 'finger' : 'face')} ${isA(st) ? 'Sign in with fingerprint' : 'Sign in with Face ID'}</button>
      <p class="fine-app" style="text-align:center">By continuing you agree to the Terms of Service, Privacy Policy and Telehealth Consent.</p>
    </div>`;

  V.code = st => `
    <div class="nav-bar"><button class="back" data-act="back">${ic('chevL', 2.2)}</button><span class="ttl"></span></div>
    <div class="auth" style="padding-top:6px">
      <span class="lbl">Step 2 of 3</span>
      <h1>Check your <em>email</em></h1>
      <p class="auth-sub">We sent a 6-digit code to <b>alex.morgan@email.com</b></p>
      <div class="otp">${['4', '8', '2', '7', '', ''].map((d, i) => `<span class="${i === 4 ? 'cur' : ''} ${d ? 'fill' : ''}">${d}</span>`).join('')}</div>
      <div class="otp-row"><span>Didn’t get it? Check spam.</span><b>Resend in 0:42</b></div>
      <button class="pbtn dark wide" data-act="go:permission">Verify &amp; continue ${ic('arrow')}</button>
      <div class="note" style="margin:16px 0 0">${ic('lock')}<span>Codes expire after 10 minutes. Your health information is encrypted.</span></div>
    </div>`;

  V.permission = st => `
    <div class="perm">
      <div class="perm-art"><span class="pa-ring"></span><span class="pa-ic">${ic('bell')}</span>
        <div class="pa-card"><b>Time for your weekly dose</b><small>Semaglutide · Thu 8:00 AM</small></div></div>
      <span class="lbl">Step 3 of 3</span>
      <h1>Never miss <em>a dose</em></h1>
      <p class="auth-sub">Turn on notifications and we’ll gently remind you when it matters.</p>
      <ul class="perm-list"><li><i>${ic('cal')}</i>Weekly dose reminders</li><li><i>${ic('truck')}</i>Refill and delivery updates</li><li><i>${ic('chat')}</i>Replies from your care team</li></ul>
      <button class="pbtn dark wide" data-act="finishsetup">Allow notifications</button>
      <button class="txtlink" data-act="finishsetup:no">Not now</button>
    </div>`;

  V.intake = st => {
    const opts = ['Type 2 diabetes', 'Thyroid condition', 'Pregnant or planning to be', 'None of these'];
    return `
    <div class="nav-bar"><button class="back" data-act="back">${ic('chevL', 2.2)}</button><span class="ttl">Secure intake</span></div>
    <div class="pad"><div class="qprog" style="margin:2px 0 6px"><i style="width:33%"></i></div><span class="qstep">Step 2 of 6 · saves as you go</span></div>
    <div class="qbody" style="padding-top:18px"><span class="lbl">Your health</span><h2>A little about you</h2><p>Your provider uses this to decide if treatment is appropriate.</p>
      <div class="fgrid"><div class="field"><span>Height</span><div>5′ 9″</div></div><div class="field"><span>Weight</span><div>212 lb</div></div><div class="field" style="grid-column:1/-1"><span>Date of birth</span><div>04 / 12 / 1988</div></div></div>
      <h4 class="fq">Do any of these apply to you?</h4>
      <div class="opts" style="margin-top:10px">${opts.map((o, i) => `<button class="opt chk ${st.intake.includes(i) ? 'on' : ''}" data-act="iopt:${i}"><div>${o}</div><span class="rd">${st.intake.includes(i) ? ic('check', 3) : ''}</span></button>`).join('')}</div>
      <div class="note" style="margin:14px 0 0">${ic('shield')}<span>Only your care team can see your answers.</span></div>
      <div style="height:90px"></div></div>
    <div class="stickycta fx"><button class="pbtn dark" data-act="go:submitted">Continue ${ic('arrow')}</button></div>`;
  };

  V.submitted = st => {
    const items = st.cart.length ? st.cart : ['sema'];
    return `
    <div class="done">
      <div class="burst">${ic('check', 2.4)}</div>
      <span class="lbl">Intake complete</span>
      <h1>Sent for <em>provider review</em></h1>
      <p class="auth-sub">A licensed provider in Texas will review your intake. We’ll notify you as soon as there’s an update.</p>
      <div class="card done-items">${items.map(id => `<div class="ci">${art(id)}<div><b>${T[id].name}</b><small>${T[id].tag} · from ${money(T[id].price)}/mo</small></div></div>`).join('')}</div>
      <ul class="tl done-tl">
        <li class="done"><span class="nd">${ic('check', 3)}</span><div><b>Intake submitted</b><small>Just now</small></div></li>
        <li class="now"><span class="nd"></span><div><b>Provider review</b><small>A licensed provider reviews your history</small></div></li>
        <li><span class="nd"></span><div><b>Pharmacy</b><small>Only if approved</small></div></li>
        <li><span class="nd"></span><div><b>Discreet delivery</b><small>Tracked in the app</small></div></li></ul>
      <div class="note" style="margin:0 0 14px">${ic('shield')}<span>Payments are fully refunded if you’re not eligible.</span></div>
      <button class="pbtn dark wide" data-act="tab:home">Back to home</button>
    </div>`;
  };

  /* ---------------- plan sheet (mobile side cart) ---------------- */
  function sheetHTML(st) {
    const items = st.cart;
    const base = items.length ? items[items.length - 1] : '_';
    let ups = (PAIRS[base] || PAIRS._).filter(p => !items.includes(p[0]));
    if (ups.length < 3) ups = ups.concat(Object.keys(T).filter(id => !items.includes(id) && !ups.find(u => u[0] === id)).map(id => [id, T[id].tag])).slice(0, 4);
    const total = items.reduce((s, id) => s + T[id].price, 0);
    const pct = Math.min(items.length / 2, 1) * 100;
    return `<div class="grab"></div>
      <div class="sh-head"><div><h3>Your plan</h3><small>${items.length ? items.length + ' treatment' + (items.length > 1 ? 's' : '') + ' for provider review' : 'Nothing added yet'}</small></div><button class="ib" data-act="closesheet">${ic('close', 2)}</button></div>
      <div class="sh-body">
        <div class="goal"><div><span>${items.length >= 2 ? '✦ One review, one discreet shipment' : 'Add ' + (2 - items.length) + ' more to bundle into one shipment'}</span><b>${items.length}/2</b></div><div class="bar"><i style="width:${pct}%"></i></div></div>
        ${items.length ? items.map(id => `<div class="ci">${art(id)}<div><b>${T[id].name}</b><small>${T[id].tag} · monthly</small></div><div class="rt"><strong>${money(T[id].price)}/mo</strong><button class="rm" data-act="rm:${id}">Remove</button></div></div>`).join('')
        : `<div class="empty"><b>Build your plan</b>Add a treatment and a licensed provider will review it with your intake.</div>`}
        <div class="ups-h"><b>${items.length ? 'Pairs well with your plan' : 'Popular with members'}</b><small>Provider-reviewed</small></div>
        <div class="ups">${ups.map(u => `<button class="up-card" data-act="add:${u[0]}">${art(u[0])}<div class="tx"><b>${T[u[0]].name}</b><small>${u[1]}</small><div class="ad">${money(T[u[0]].price)}/mo<span>${ic('plus', 2.6)}</span></div></div></button>`).join('')}</div>
        <div class="sum"><div><span>Treatments</span><span>${money(total)}/mo</span></div><div><span>Provider assessment</span><span style="color:#2f7a52;font-weight:700">Free</span></div><div class="tt"><span>Estimated</span><span>${items.length ? 'from ' + money(total) + '/mo' : '$0'}</span></div></div>
        <div class="trust">${ic('shield')}Prescribed only if approved. Payments fully refunded if you’re not eligible.</div>
      </div>
      <div class="sh-foot"><button class="pbtn dark" style="width:100%;${items.length ? '' : 'opacity:.4;pointer-events:none'}" data-act="startintake">Continue to secure intake ${ic('arrow')}</button></div>`;
  }

  /* ---------------- phone shell ---------------- */
  const sbIcons = `<span class="icons"><svg viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.5c2.3 0 4.4.9 6 2.4l1.2-1.3A10.2 10.2 0 0 0 8 .6 10.2 10.2 0 0 0 .8 3.6L2 4.9c1.6-1.5 3.7-2.4 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.6 6.6 0 0 0 8 4.3a6.6 6.6 0 0 0-4.6 1.8l1.2 1.3C5.5 6.6 6.7 6.1 8 6.1zm0 3.4L6 11.6h4z"/></svg><svg viewBox="0 0 27 12" style="width:26px"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/><rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".4"/></svg></span>`;
  const TABS = [['home', 'Home', 'home'], ['explore', 'Explore', 'explore'], ['progress', 'Progress', 'chart'], ['messages', 'Care team', 'chat'], ['profile', 'Profile', 'user']];
  const TAB_VIEWS = TABS.map(t => t[0]);
  const LIGHT = VERSION === 2 ? { detail: 1, lock: 1 } : { detail: 1, lock: 1, onboarding: 1, splash: 1 };
  const FULL = { detail: 1, lock: 1, onboarding: 1, splash: 1, submitted: 1, permission: 1 };

  function tabbarHTML(st, active) {
    return TABS.map(t => `<button class="tab ${active === t[0] ? 'on' : ''}" data-act="tab:${t[0]}">${ic(t[2], active === t[0] ? 2.2 : 1.8)}${t[1]}${t[0] === 'messages' && active !== 'messages' ? '<span class="badge"></span>' : ''}</button>`).join('');
  }
  function shellHTML() {
    return `<div class="scr"><div class="sb"><span>9:41</span>${sbIcons}</div><div class="island"></div>
      <div class="views"></div><nav class="tabbar"></nav>
      <div class="scrim" data-act="closesheet"></div><div class="sheet"></div>
      <div class="toast"><i>${ic('check', 3)}</i><span></span></div><div class="home-ind"></div></div>`;
  }
  function viewHTML(st, name, param) {
    return V[name](st, param);
  }
  function decorate(phone, st, name) {
    const light = !!LIGHT[name] || (VERSION === 1 && !!$('.onb', phone));
    $('.sb', phone).classList.toggle('light', light);
    $('.home-ind', phone).classList.toggle('light', light);
    const tb = $('.tabbar', phone);
    const showTab = TAB_VIEWS.includes(name);
    tb.classList.toggle('hide', !showTab);
    tb.innerHTML = tabbarHTML(st, showTab ? name : st.tab);
  }

  /* static phones from a screen spec */
  function stateFor(spec, os) {
    const st = JSON.parse(JSON.stringify(BASE));
    st.os = os; st.mood = 3;
    Object.assign(st, JSON.parse(JSON.stringify(spec.st || {})));
    return st;
  }
  function renderStatic(el, spec, os) {
    const st = stateFor(spec, os);
    const name = spec.v, param = spec.p;
    el.dataset.os = os;
    el.innerHTML = shellHTML();
    const v = document.createElement('div');
    v.className = 'view' + (FULL[name] ? ' full' : '') + (TAB_VIEWS.includes(name) ? '' : ' no-tab');
    v.innerHTML = viewHTML(st, name, param);
    $('.views', el).appendChild(v);
    liftFx(el, v);
    decorate(el, st, name);
    if (spec.sheet) { $('.sheet', el).innerHTML = sheetHTML(st); $('.sheet', el).classList.add('on'); $('.scrim', el).classList.add('on'); }
    if (spec.toast) { const t = $('.toast', el); $('span', t).textContent = spec.toast; t.classList.add('on'); }
    if (name === 'messages') { const c = document.createElement('div'); c.innerHTML = composerHTML(); $('.scr', el).appendChild(c.firstElementChild); v.scrollTop = 9999; }
    if (spec.scroll) v.scrollTop = spec.scroll;
    el.setAttribute('inert', '');
  }
  function liftFx(phone, v) {
    const scr = $('.scr', phone);
    Array.from(scr.children).forEach(ch => { if (ch.classList.contains('fx')) ch.remove(); });
    Array.from(v.querySelectorAll('.fx')).forEach(f => { if (v.classList.contains('in')) f.classList.add('fx-in'); scr.insertBefore(f, $('.tabbar', phone)); });
  }
  function composerHTML() {
    return `<div class="composer"><button class="ib" data-act="toast:Photo upload opens your camera">${ic('plus')}</button><input id="chatIn" placeholder="Message your care team…" autocomplete="off"><button class="ib send" data-act="send">${ic('send', 2)}</button></div>`;
  }

  /* ---------------- live phone ---------------- */
  const live = $('#livePhone') || document.createElement('div');
  let toastT, onbI = 0, onbTimer;

  function mountLive() {
    live.innerHTML = shellHTML();
    live.dataset.os = S.os;
    render('fade-in');
  }
  function cur() { return S.stack[S.stack.length - 1]; }
  function render(anim, keepScroll) {
    const c = cur(), views = $('.views', live);
    const old = $('.view', views);
    const top = keepScroll && old ? old.scrollTop : 0;
    const v = document.createElement('div');
    v.className = 'view' + (FULL[c.v] ? ' full' : '') + (TAB_VIEWS.includes(c.v) ? '' : ' no-tab') + (anim ? ' ' + anim : '');
    v.innerHTML = viewHTML(S, c.v, c.p);
    views.innerHTML = '';
    views.appendChild(v);
    liftFx(live, v);
    v.scrollTop = top;
    decorate(live, S, c.v);
    const comp = $('.composer', live);
    if (c.v === 'messages') {
      if (!comp) { const d = document.createElement('div'); d.innerHTML = composerHTML(); $('.scr', live).appendChild(d.firstElementChild); }
      if (!keepScroll) v.scrollTop = v.scrollHeight;
    } else if (comp) comp.remove();
    $('.sheet', live).innerHTML = sheetHTML(S);
    document.dispatchEvent(new CustomEvent('rg:screen', { detail: { v: c.v, p: c.p } }));
  }
  function go(v, p) { S.stack.push({ v, p }); if (v === 'detail') S.dtab = 'overview'; render('in'); }
  function back() { if (S.stack.length > 1) { S.stack.pop(); render('back-in', false); } }
  function tab(t) { S.tab = t; S.stack = [{ v: t }]; closeSheet(); render('fade-in'); }
  function openSheet() { $('.sheet', live).innerHTML = sheetHTML(S); $('.sheet', live).classList.add('on'); $('.scrim', live).classList.add('on'); }
  function closeSheet() { $('.sheet', live).classList.remove('on'); $('.scrim', live).classList.remove('on'); }
  function sheetOpen() { return $('.sheet', live).classList.contains('on'); }
  function toast(msg) {
    const t = $('.toast', live);
    $('span', t).textContent = msg;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('on'), 2200);
    if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) { }
  }
  function sendMsg(text) {
    if (!text) return;
    S.msgs.push({ me: 1, t: text.replace(/</g, '&lt;'), at: 'Now' });
    S.typing = true; render(null, false);
    setTimeout(() => {
      S.typing = false;
      S.msgs.push({ me: 0, t: REPLIES[(S.msgs.length / 2 | 0) % REPLIES.length], at: 'Now' });
      if (cur().v === 'messages') render(null, false);
    }, 1600);
  }

  /* onboarding */
  function showOnboarding(startAt, noSplash) {
    clearInterval(onbTimer);
    const scr = $('.scr', live);
    $('.onb', scr) && $('.onb', scr).remove();
    $('.splash', scr) && $('.splash', scr).remove();
    const sp = document.createElement('div');
    sp.className = 'splash'; sp.innerHTML = '<span>ReGenesis<em>Care, guided</em></span>';
    scr.appendChild(sp);
    onbI = 0;
    const holder = document.createElement('div');
    holder.innerHTML = V.onboarding(S, 0);
    scr.appendChild(holder.firstElementChild);
    decorate(live, S, cur().v);
    if (noSplash) sp.remove(); else setTimeout(() => { sp.classList.add('out'); setTimeout(() => sp.remove(), 600); }, 1500);
    if (startAt) setOnb(startAt);
    onbTimer = setInterval(() => { if (onbI < 2) setOnb(onbI + 1); else clearInterval(onbTimer); }, 4200);
  }
  function setOnb(i) {
    onbI = i;
    const o = $('.onb', live); if (!o) return;
    const tmp = document.createElement('div'); tmp.innerHTML = V.onboarding(S, i);
    const n = tmp.firstElementChild;
    $$('.imgs img', o).forEach((im, k) => im.classList.toggle('on', k === i));
    $('.txt', o).innerHTML = $('.txt', n).innerHTML;
    $('.foot2', o).innerHTML = $('.foot2', n).innerHTML;
  }
  function endOnboarding() {
    clearInterval(onbTimer);
    const o = $('.onb', live); if (!o) return;
    o.classList.add('out');
    setTimeout(() => { o.remove(); decorate(live, S, cur().v); }, 550);
    S.stack = [{ v: 'signin' }]; render('fade-in');
  }
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* actions */
  live.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || !live.contains(el)) return;
    e.preventDefault(); e.stopPropagation();
    const [a, b, c] = el.dataset.act.split(':');
    switch (a) {
      case 'tab': tab(b); break;
      case 'go': if (b === 'quiz') S.quiz = { step: 0, ans: {} }; go(b, c); break;
      case 'back': back(); break;
      case 'cart': openSheet(); break;
      case 'closesheet': closeSheet(); break;
      case 'add':
        if (!S.cart.includes(b)) { S.cart.push(b); toast(T[b].name + ' added to your plan'); }
        else if (!sheetOpen() && !c) { S.cart = S.cart.filter(x => x !== b); toast(T[b].name + ' removed'); }
        render(null, true);
        if (c === 'open' || sheetOpen()) openSheet();
        break;
      case 'rm': S.cart = S.cart.filter(x => x !== b); render(null, true); openSheet(); break;
      case 'dose':
        if (!S.dose) { S.dose = true; S.sites.ra = 'used'; S.sites.rt = 'next'; toast('Week 6 dose logged · next site: R thigh'); render(null, true); }
        break;
      case 'mood': S.mood = +b; toast('Check-in saved. Your provider can see it'); render(null, true); break;
      case 'chip': S.explore = b; render(null, false); break;
      case 'dtab': S.dtab = b; render(null, true); break;
      case 'seg': S.ptab = b; render(null, true); break;
      case 'site': Object.keys(S.sites).forEach(k => { if (S.sites[k] === 'next') S.sites[k] = ''; }); S.sites[b] = 'next'; render(null, true); break;
      case 'tg': S.toggles[b] = !S.toggles[b]; render(null, true); break;
      case 'qopt': S.quiz.ans[S.quiz.step] = +b; render(null, true); break;
      case 'qnext':
        if (S.quiz.step < QUIZ.length - 1) { S.quiz.step++; render('in'); }
        else { S.stack.pop(); go('result'); }
        break;
      case 'qprev': S.quiz.step--; render('back-in'); break;
      case 'startintake': closeSheet(); if (!S.cart.length) S.cart = ['sema']; go('intake'); break;
      case 'iopt': { const k = +b; S.intake = S.intake.includes(k) ? S.intake.filter(x => x !== k) : (k === 3 ? [3] : S.intake.filter(x => x !== 3).concat(k)); render(null, true); break; }
      case 'finishsetup': S.tab = 'home'; S.stack = [{ v: 'home' }]; render('fade-in'); toast(b === 'no' ? 'You can turn reminders on in Profile' : 'Reminders on · Thursdays at 8:00 AM'); break;
      case 'send': { const i = $('#chatIn', live); sendMsg(i.value.trim()); i.value = ''; break; }
      case 'quick': sendMsg(el.dataset.act.slice(6)); break;
      case 'onbnext': onbI < 2 ? (clearInterval(onbTimer), setOnb(onbI + 1)) : endOnboarding(); break;
      case 'onbskip': endOnboarding(); break;
      case 'toast': toast(el.dataset.act.slice(6)); break;
    }
  });
  live.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'chatIn') { sendMsg(e.target.value.trim()); e.target.value = ''; } });

  /* =====================================================================
     REVIEW PAGE: every screen, grouped by flow
     ===================================================================== */
  const SCREENS = [
    ['Sign-in and setup', [
      ['splash', 'Splash', { v: 'splash' }],
      ['onb1', 'Welcome 1 of 3', { v: 'onboarding', p: 0 }],
      ['onb2', 'Welcome 2 of 3', { v: 'onboarding', p: 1 }],
      ['onb3', 'Welcome 3 of 3', { v: 'onboarding', p: 2 }],
      ['signin', 'Sign in', { v: 'signin' }],
      ['code', 'Enter code', { v: 'code' }],
      ['perm', 'Turn on reminders', { v: 'permission' }]
    ]],
    ['Home', [
      ['home', 'Home dashboard', { v: 'home' }],
      ['home-dose', 'Dose logged', { v: 'home', st: { dose: true } }],
      ['home-scroll', 'Home, scrolled', { v: 'home', scroll: 560 }],
      ['lock', 'Lock screen reminders', { v: 'lock' }]
    ]],
    ['Treatments', [
      ['explore', 'All treatments', { v: 'explore' }],
      ['explore-w', 'Filtered: weight loss', { v: 'explore', st: { explore: 'weight' } }],
      ['d-sema', 'Semaglutide', { v: 'detail', p: 'sema' }],
      ['d-tirz', 'Tirzepatide · how it works', { v: 'detail', p: 'tirz', st: { dtab: 'how' } }],
      ['d-testo', 'Testosterone · FAQ', { v: 'detail', p: 'testo', st: { dtab: 'faq' } }],
      ['d-nad', 'NAD+', { v: 'detail', p: 'nad' }],
      ['d-glut', 'Glutathione', { v: 'detail', p: 'glut' }]
    ]],
    ['Treatment quiz', [
      ['q1', 'Question 1 · goal', { v: 'quiz', st: { quiz: { step: 0, ans: { 0: 0 } } } }],
      ['q2', 'Question 2 · history', { v: 'quiz', st: { quiz: { step: 1, ans: { 0: 0, 1: 2 } } } }],
      ['q3', 'Question 3 · state', { v: 'quiz', st: { quiz: { step: 2, ans: { 0: 0, 1: 2, 2: 0 } } } }],
      ['q4', 'Question 4 · health', { v: 'quiz', st: { quiz: { step: 3, ans: { 0: 0, 1: 2, 2: 0, 3: 2 } } } }],
      ['result', 'Your options', { v: 'result', st: { quiz: { step: 3, ans: { 0: 0 } } } }]
    ]],
    ['Plan and intake', [
      ['intake', 'Secure intake', { v: 'intake', st: { cart: ['sema', 'nad'] } }],
      ['submitted', 'Sent for provider review', { v: 'submitted', st: { cart: ['sema', 'nad'] } }]
    ]],
    ['Progress', [
      ['p-weight', 'Weight trend', { v: 'progress', st: { dose: true } }],
      ['p-energy', 'Energy check-ins', { v: 'progress', st: { dose: true, ptab: 'energy' } }],
      ['p-doses', 'Injection sites & dose log', { v: 'progress', st: { dose: true, ptab: 'doses' } }]
    ]],
    ['Care team', [
      ['chat', 'Messages', { v: 'messages' }],
      ['chat-typing', 'Care team typing', { v: 'messages', st: { typing: true, msgs: BASE.msgs.concat([{ me: 1, t: 'Is mild nausea normal this week?', at: 'Now' }]) } }]
    ]],
    ['Orders and account', [
      ['orders', 'Delivery tracking', { v: 'orders' }],
      ['profile', 'Profile & settings', { v: 'profile' }],
      ['profile-2', 'Settings, scrolled', { v: 'profile', scroll: 420 }]
    ]],
    ['Popups and sheets', [
      ['sheet-empty', 'Your plan · empty', { v: 'explore', sheet: 1 }],
      ['sheet-one', 'Your plan · add-on suggestions', { v: 'detail', p: 'sema', sheet: 1, st: { cart: ['sema'] } }],
      ['sheet-two', 'Your plan · bundle complete', { v: 'explore', sheet: 1, st: { cart: ['sema', 'nad'] } }],
      ['t-dose', 'Toast · dose logged', { v: 'home', st: { dose: true }, toast: 'Week 6 dose logged · next site: R thigh' }],
      ['t-add', 'Toast · added to plan', { v: 'explore', st: { cart: ['nad'] }, toast: 'NAD+ added to your plan' }],
      ['t-check', 'Toast · check-in saved', { v: 'home', toast: 'Check-in saved. Your provider can see it', scroll: 300 }]
    ]]
  ];
  const ALL = [];
  SCREENS.forEach(g => g[1].forEach(s => ALL.push({ id: s[0], label: s[1], spec: s[2], group: g[0] })));
  const byId = id => ALL.find(x => x.id === id);

  const gallery = $('#gallery'), side = $('#sidebar');
  const countScreens = ALL.filter(x => x.group !== 'Popups and sheets').length;
  const countPop = ALL.length - countScreens;
  $$('[data-count=screens]').forEach(e => e.textContent = countScreens);
  $$('[data-count=popups]').forEach(e => e.textContent = countPop);

  /* gallery, rendered lazily */
  const lazy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (el.dataset.done === S.os) return;
    renderStatic(el, byId(el.dataset.id).spec, S.os); el.dataset.done = S.os;
  }), { rootMargin: '700px 0px' });
  function buildGallery() {
    if (!gallery) return;
    gallery.innerHTML = SCREENS.map(g => `
      <section class="grp-sec">
        <h2>${g[0]} <span class="cnt">${g[1].length}</span></h2>
        <div class="tiles">${g[1].map(s => `<figure class="tile"><button class="tile-btn" data-open="${s[0]}" aria-label="Open ${s[1]} in prototype"><div class="tile-phone"><div class="phone static" data-id="${s[0]}"></div></div><span class="tile-hover">Open in prototype →</span></button><figcaption>${s[1]}</figcaption></figure>`).join('')}</div>
      </section>`).join('');
    $$('.phone.static[data-id]', gallery).forEach(el => lazy.observe(el));
  }
  function renderPeek() { $$('[data-pk]').forEach(el => renderStatic(el, byId(el.dataset.pk).spec, S.os)); }
  function refreshGallery() {
    renderPeek();
    $$('.phone.static[data-id]', gallery).forEach(el => { lazy.unobserve(el); delete el.dataset.done; lazy.observe(el); });
  }
  function buildSide() {
    if (!side) return;
    side.innerHTML = SCREENS.map(g => `<div class="sg"><span class="sg-h">${g[0]}</span>${g[1].map(s => `<button class="sb-item" data-jump="${s[0]}">${s[1]}</button>`).join('')}</div>`).join('');
  }

  /* prototype jumps */
  let curId = 'home';
  function markSide(id) {
    curId = id;
    $$('.sb-item').forEach(b => b.classList.toggle('on', b.dataset.jump === id));
    const it = byId(id);
    if (it && $('#crumb')) $('#crumb').innerHTML = `${it.group} · <b>${it.label}</b>`;
    const on = $('.sb-item.on'); if (on && side && mode === 'proto') { const r = on.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.top < sr.top + 40 || r.bottom > sr.bottom - 40) on.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  function jump(id) {
    const it = byId(id); if (!it) return;
    const sp = it.spec;
    clearInterval(onbTimer);
    const scr = $('.scr', live);
    ['.onb', '.splash'].forEach(q => { const x = $(q, scr); if (x) x.remove(); });
    closeSheet();
    const keepOs = S.os;
    const fresh = stateFor(sp, keepOs);
    Object.keys(fresh).forEach(k => { S[k] = fresh[k]; });
    S.os = keepOs;
    if (sp.v === 'splash') { S.stack = [{ v: 'home' }]; render(); showOnboarding(); markSide(id); return; }
    if (sp.v === 'onboarding') { S.stack = [{ v: 'home' }]; render(); showOnboarding(sp.p, true); markSide(id); return; }
    S.tab = TAB_VIEWS.includes(sp.v) ? sp.v : S.tab;
    S.stack = TAB_VIEWS.includes(sp.v) ? [{ v: sp.v, p: sp.p }] : [{ v: 'home' }, { v: sp.v, p: sp.p }];
    if (sp.v === 'result') S.stack = [{ v: 'explore' }, { v: 'result' }];
    render('fade-in');
    if (sp.scroll) $('.view', live).scrollTop = sp.scroll;
    if (sp.sheet) openSheet();
    if (sp.toast) toast(sp.toast);
    markSide(id);
  }
  document.addEventListener('rg:screen', e => {
    const { v, p } = e.detail;
    const cand = ALL.filter(x => x.spec.v === v && (x.spec.p == null || x.spec.p === p) && !x.spec.toast && !x.spec.sheet && !x.spec.scroll);
    if (!cand.length) return;
    if (byId(curId) && byId(curId).spec.v === v && (byId(curId).spec.p == null || byId(curId).spec.p === p)) return markSide(curId);
    let pick = cand[0];
    if (v === 'quiz') pick = cand.find(x => x.spec.st.quiz.step === S.quiz.step) || pick;
    if (v === 'progress') pick = cand.find(x => (x.spec.st.ptab || 'weight') === S.ptab) || pick;
    markSide(pick.id);
  });

  /* modes */
  let mode = 'gallery';
  function setMode(m, noHash) {
    mode = m;
    document.body.classList.toggle('mode-proto', m === 'proto');
    $$('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
    if (!noHash) history.replaceState(null, '', m === 'proto' ? '#prototype' : location.pathname);
    window.scrollTo(0, 0);
    fit();
  }
  $$('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  $$('[data-goproto]').forEach(b => b.addEventListener('click', () => { setMode('proto'); jump('splash'); }));
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { setMode('proto'); jump(o.dataset.open); return; }
    const j = e.target.closest('[data-jump]'); if (j) { jump(j.dataset.jump); }
  });
  const pb = $('#protoBack'); if (pb) pb.addEventListener('click', () => back());
  const ph = $('#protoHome'); if (ph) ph.addEventListener('click', () => jump('home'));

  /* platform */
  $$('[data-os]').forEach(b => { if (b.closest('.os-seg')) b.addEventListener('click', () => {
    S.os = b.dataset.os;
    $$('.os-seg [data-os]').forEach(x => x.classList.toggle('on', x === b));
    live.dataset.os = S.os;
    const onb = $('.onb', live);
    render(null, true);
    if (onb) setOnb(onbI);
    refreshGallery();
  }); });

  /* fit phone to screen */
  function fit() {
    const h = window.innerHeight, w = window.innerWidth;
    const f = Math.max(.5, Math.min(1, (h - (w < 900 ? 150 : 175)) / 800, (w - 36) / 380));
    document.documentElement.style.setProperty('--fit', f.toFixed(3));
  }
  window.addEventListener('resize', fit); fit();

  /* topbar shadow */
  const tb = $('.rv-top');
  const onSc = () => tb && tb.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onSc, { passive: true }); onSc();

  window.RG = { renderStatic: (el, id, os) => renderStatic(el, byId(id).spec, os || S.os) };
  buildGallery(); buildSide(); renderPeek();
  if ($('#livePhone')) { mountLive(); markSide('home'); }
  if (location.hash === '#prototype') { setMode('proto', true); jump('splash'); }
})();
