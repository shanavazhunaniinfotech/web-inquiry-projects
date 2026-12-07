/* Good Boy Hunter Co. homepage prototype (v2) */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const I = p => 'img/' + p + '.jpg';
  const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

  /* ---------------- image map (real photos) ---------------- */
  const IMG = {
    megaHat: 'hats/retriever-navy', stageBg: 'how-bg', dogUpload: 'how-upload', birdMallard: 'bird-mallard',
    hatLifestyle: 'how-life', dogWithDuck: 'dog-duck', rvFeature: 'rv-feature', hatOlive: 'hats/retriever-navy',
    storyBg: 'story-bg', founder: 'founder', faqImg: 'faq', newsBg: 'news-bg'
  };
  $$('[data-img]').forEach(el => { const k = IMG[el.dataset.img]; if (k) { el.src = I(k); el.loading = 'lazy'; el.decoding = 'async'; } });
  const patchImg = $('#patchImg'); if (patchImg) patchImg.src = I('dog-duck-sq');

  /* ---------------- announcement rotator ---------------- */
  const msgs = $$('.announce__msgs span'); let mi = 0;
  const showMsg = d => { msgs[mi].classList.remove('is-on'); mi = (mi + d + msgs.length) % msgs.length; msgs[mi].classList.add('is-on'); };
  $$('.announce__arrow').forEach(b => b.addEventListener('click', () => showMsg(+b.dataset.dir)));
  setInterval(() => showMsg(1), 4500);

  /* ---------------- header + mobile nav ---------------- */
  const header = $('#header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 10);
    $('#stickyCta')?.classList.toggle('is-on', scrollY > innerHeight * .9);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mnav = $('#mnav');
  const setNav = o => { mnav.classList.toggle('is-open', o); mnav.setAttribute('aria-hidden', !o); };
  $('#burger').addEventListener('click', () => setNav(true));
  $('#mnavClose').addEventListener('click', () => setNav(false));
  mnav.addEventListener('click', e => { if (e.target === mnav || e.target.closest('a')) setNav(false); });
  addEventListener('keydown', e => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); $('.search input')?.focus(); } });

  /* ---------------- hero slider ---------------- */
  const FEATS = [
    [ico('<rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/>'), 'Any phone photo', 'We check it before we draw'],
    [ico('<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z"/><path d="M13 7l4 4"/>'), 'Name the bird', 'Drawn right in their mouth'],
    [ico('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>'), 'Free proof', 'Approve before we print']
  ];
  const SLIDES = [
    { img: 'hero-1', pos: '60% 40%', eb: 'Custom hats for hunting-dog people', t: 'Your good boy. <em>On your hat.</em>', s: 'Upload a photo of your hunting dog, tell us the bird, and our artists put them on the hat you choose.' },
    { img: 'hero-2', pos: '70% 40%', eb: 'Waterfowl season is here', t: 'Every retrieve <em>deserves a hat.</em>', s: 'Mallard, pintail, honker or teal. Name the bird and we draw it in your dog\'s mouth, feather for feather.' },
    { img: 'hero-3', pos: '62% 55%', eb: 'Drawn by real artists', t: 'From the marsh <em>to the brim.</em>', s: 'Not a filter, not a breed stock image. Your dog\'s face, markings and grey muzzle, on a hat built for the field.' }
  ];
  const slidesEl = $('#heroSlides'), dotsEl = $('#heroDots'), DUR = 6500;
  slidesEl.innerHTML = SLIDES.map((s, i) => `
    <div class="slide${i ? '' : ' is-active'}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}">
      <div class="slide__bg" style="background-image:url(${I(s.img)});background-position:${s.pos}"></div>
      <div class="wrap slide__in">
        <p class="eyebrow"><span class="eyebrow__dot"></span>${s.eb}</p>
        <h${i ? 2 : 1} class="slide__title">${s.t}</h${i ? 2 : 1}>
        <p class="slide__sub">${s.s}</p>
        <div class="slide__ctas">
          <a href="#shop" class="btn btn--sky">Put my dog on a hat ${ico('<path d="M5 12h14M13 6l6 6-6 6"/>')}</a>
          <a href="#how" class="btn btn--ghost">See how it works</a>
        </div>
        <div class="hero-feats">${FEATS.map(f => `<div class="hero-feat"><span class="hero-feat__ic">${f[0]}</span><p><b>${f[1]}</b>${f[2]}</p></div>`).join('')}</div>
      </div>
    </div>`).join('');
  dotsEl.style.setProperty('--dur', DUR + 'ms');
  dotsEl.innerHTML = SLIDES.map((_, i) => `<button class="hdot${i ? '' : ' is-active'}" role="tab" aria-label="Slide ${i + 1}"><svg viewBox="0 0 44 44"><circle class="hdot__track" cx="22" cy="22" r="20" fill="none"/><circle class="hdot__ring" cx="22" cy="22" r="20" fill="none"/></svg>0${i + 1}</button>`).join('');
  const slides = $$('.slide', slidesEl), dots = $$('.hdot', dotsEl);
  let cur = 0, timer;
  const goSlide = n => {
    slides[cur].classList.remove('is-active'); dots[cur].classList.remove('is-active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('is-active');
    void dots[cur].offsetWidth; dots[cur].classList.add('is-active');
    clearTimeout(timer); timer = setTimeout(() => goSlide(cur + 1), DUR);
  };
  dots.forEach((d, i) => d.addEventListener('click', () => goSlide(i)));
  timer = setTimeout(() => goSlide(1), DUR);
  let tx = null;
  slidesEl.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  slidesEl.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) goSlide(cur + (dx < 0 ? 1 : -1)); tx = null; });

  /* ---------------- products (real hat photos) ---------------- */
  const PRODUCTS = [
    { id: 'retriever', name: 'The Retriever Snapback', price: 42, cat: 'trucker', badge: 'Best seller', sky: true, rating: 4.9, reviews: 812,
      colors: [['Navy', 'hats/retriever-navy', '#2E3B5C', '#2E3B5C'], ['Heather Grey', 'hats/retriever-heather', '#9A9A98', '#55575A'], ['Forest', 'hats/retriever-forest', '#2F5A3B', '#2B3A2E'], ['Charcoal', 'hats/retriever-black', '#3E3E40', '#232325']] },
    { id: 'upland', name: 'The Upland Snapback', price: 42, cat: 'trucker', badge: 'New colors', rating: 4.9, reviews: 344,
      colors: [['Heather Grey', 'hats/upland-heather', '#9A9A98', '#55575A'], ['Forest', 'hats/upland-forest', '#2F5A3B', '#2B3A2E'], ['Charcoal', 'hats/upland-black', '#3E3E40', '#232325']] },
    { id: 'marsh', name: 'The Marsh Washed Dad Cap', price: 38, cat: 'classic', badge: 'Gift pick', rating: 4.8, reviews: 291,
      colors: [['Washed Charcoal', 'hats/marsh-charcoal', '#4C4C4E', '#6A6A6C']] },
    { id: 'flyway', name: 'The Flyway Foam Trucker', price: 36, cat: 'trucker', rating: 4.8, reviews: 233,
      colors: [['Bright White', 'hats/flyway-white', '#FFFFFF', '#E9E9E9']] }
  ];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const prodEl = $('#products');
  prodEl.innerHTML = PRODUCTS.map(p => `
    <article class="pcard rv" data-id="${p.id}" data-cat="${p.cat}">
      <div class="pcard__media">
        ${p.badge ? `<span class="pcard__badge${p.sky ? ' pcard__badge--sky' : ''}">${p.badge}</span>` : ''}
        <button class="pcard__fav" aria-label="Save ${p.name}">${ico('<path d="M12 20l-7-7a4.5 4.5 0 016.4-6.4L12 7l.6-.6A4.5 4.5 0 0119 13z"/>')}</button>
        <img class="pcard__img" src="${I(p.colors[0][1])}" alt="${p.name} in ${p.colors[0][0]} with a custom dog patch" loading="lazy">
        <button class="pcard__quick">Personalize · ${money(p.price)}</button>
      </div>
      <div class="pcard__body">
        <p class="pcard__rating"><span class="stars">★★★★★</span> ${p.rating} (${p.reviews})</p>
        <h3 class="pcard__name">${p.name}</h3>
        <p class="pcard__color">${p.colors.length > 1 ? p.colors.length + ' colors · ' : ''}<span>${p.colors[0][0]}</span></p>
        <div class="pcard__row">
          <span class="pcard__price">${money(p.price)}</span>
          <div class="pcard__sws">${p.colors.map((c, i) => `<button class="sw${i ? '' : ' is-on'}" style="--a:${c[2]};--b:${c[3]}" data-i="${i}" aria-label="${c[0]}" title="${c[0]}"></button>`).join('')}</div>
        </div>
      </div>
    </article>`).join('');
  PRODUCTS.forEach(p => p.colors.slice(1).forEach(c => { const im = new Image(); im.src = I(c[1]); }));
  prodEl.addEventListener('click', e => {
    const card = e.target.closest('.pcard'); if (!card) return;
    const p = byId(card.dataset.id);
    const sw = e.target.closest('.sw');
    if (sw) {
      const i = +sw.dataset.i, img = $('.pcard__img', card);
      if (+(card.dataset.ci || 0) === i) return;
      $$('.sw', card).forEach(s => s.classList.toggle('is-on', s === sw));
      card.dataset.ci = i;
      $('.pcard__color span', card).textContent = p.colors[i][0];
      img.classList.add('is-swap');
      setTimeout(() => { img.onload = () => img.classList.remove('is-swap'); img.src = I(p.colors[i][1]); img.alt = `${p.name} in ${p.colors[i][0]} with a custom dog patch`; }, 180);
      return;
    }
    const fav = e.target.closest('.pcard__fav');
    if (fav) { fav.classList.toggle('is-on'); toast(fav.classList.contains('is-on') ? 'Saved to your wishlist' : 'Removed from wishlist'); return; }
    if (e.target.closest('.pcard__quick')) addToCart(p.id, +(card.dataset.ci || 0));
  });
  const setFilter = f => {
    $$('#filters button').forEach(b => b.classList.toggle('is-on', b.dataset.f === f));
    $$('.pcard', prodEl).forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
  };
  $('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.f); });
  $$('[data-filter]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.filter)));

  /* ---------------- how it works stepper ---------------- */
  const hsteps = $$('.hstep'), scenes = $$('.scene'), HDUR = 5200;
  const chip = $('#stageChip'), typeT = $('#typeTarget'), typeC = $('#typeCount');
  const mockHats = $('#mockHats');
  mockHats.innerHTML = [['hats/retriever-navy', 'Snapback'], ['hats/flyway-white', 'Trucker'], ['hats/marsh-charcoal', 'Dad cap']].map((h, i) => `<div class="mock__hat${i ? '' : ' on'}"><img src="${I(h[0])}" alt="" loading="lazy"><span>${h[1]}</span></div>`).join('');
  let hs = 0, htimer, typer, hatT;
  const typeBird = () => {
    clearInterval(typer); const word = 'Drake Mallard'; let n = 0;
    typeT.textContent = ''; typeC.textContent = '0/20';
    typer = setInterval(() => { n++; typeT.textContent = word.slice(0, n); typeC.textContent = n + '/20'; if (n >= word.length) clearInterval(typer); }, 110);
  };
  const cycleHats = () => { clearInterval(hatT); let k = 0; const hh = $$('.mock__hat', mockHats); hh.forEach((h, j) => h.classList.toggle('on', !j)); hatT = setInterval(() => { hh[k].classList.remove('on'); k = (k + 1) % hh.length; hh[k].classList.add('on'); }, 1300); };
  const goStep = n => {
    hs = n;
    hsteps.forEach((b, i) => { b.classList.remove('is-on'); if (i === n) { void b.offsetWidth; b.classList.add('is-on'); } });
    scenes.forEach((s, i) => s.classList.toggle('is-on', i === n));
    chip.textContent = `Step ${n + 1} of 4`;
    if (n === 1) typeBird();
    if (n === 2) cycleHats(); else clearInterval(hatT);
    clearTimeout(htimer); htimer = setTimeout(() => goStep((hs + 1) % 4), HDUR);
  };
  $('#hsteps').style.setProperty('--hdur', HDUR + 'ms');
  hsteps.forEach((b, i) => b.addEventListener('click', () => goStep(i)));
  const howObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { goStep(0); howObs.disconnect(); } }), { threshold: .35 });
  howObs.observe($('#how'));

  /* ---------------- pick the bird ---------------- */
  const BIRDS = {
    water: [['Drake Mallard', 'bird-mallard', 'Greenhead'], ['Wood Duck', 'bird-wood-duck', 'Woodie'], ['Green-winged Teal', 'bird-teal', 'Teal'], ['Northern Pintail', 'bird-pintail', 'Sprig']],
    upland: [['Ring-necked Pheasant', 'bird-pheasant', 'Rooster'], ['Bobwhite Quail', 'bird-quail', 'Bobwhite'], ['Ruffed Grouse', 'bird-grouse', 'Grouse'], ['American Woodcock', 'bird-woodcock', 'Timberdoodle']],
    other: [['Canada Goose', 'bird-goose', 'Honker'], ['Wild Turkey', 'bird-turkey', 'Gobbler'], ['Mourning Dove', 'bird-dove', 'Dove']]
  };
  const birdGrid = $('#birdGrid'), refImg = $('#refImg'), refName = $('#refName'), capName = $('#birdCapName'), patchTxt = $('#patchTxt');
  const swap = document.createElement('div');
  swap.className = 'bird-art__swap';
  swap.innerHTML = `<img src="${I('bird-mallard')}" alt=""><span>Your bird,<br>drawn in</span>`;
  $('#birdFrame').appendChild(swap);
  let birdTab = 'water', chosen = 'Drake Mallard';
  const short = n => n.replace(/^(Drake|Northern|Ring-necked|American|Green-winged|Bobwhite|Ruffed|Wild|Mourning|Canada) /, '').toUpperCase();
  const setBird = (name, img) => {
    chosen = name;
    capName.innerHTML = `<em></em>`; $('em', capName).textContent = name;
    refName.textContent = name;
    patchTxt.textContent = 'MOOSE · ' + short(name);
    if (img) {
      refImg.src = I(img); refImg.alt = name;
      const s = $('img', swap); swap.classList.remove('is-pop'); void swap.offsetWidth; swap.classList.add('is-pop'); s.src = I(img); s.alt = name;
    }
    $$('.bcard', birdGrid).forEach(c => c.classList.toggle('is-on', c.dataset.name === name));
  };
  const renderBirds = () => {
    birdGrid.innerHTML = BIRDS[birdTab].map((b, i) => `<button class="bcard${b[0] === chosen ? ' is-on' : ''}" data-name="${b[0]}" data-img="${b[1]}" style="animation-delay:${i * 60}ms"><img src="${I(b[1])}" alt="${b[0]}" loading="lazy"><span>${b[0]}<small>"${b[2]}"</small></span></button>`).join('')
      + (BIRDS[birdTab].length < 4 ? `<button class="bcard bcard--own" data-own="1" style="animation-delay:180ms"><b>Aa</b><span>Something else?<small>Type any bird below</small></span></button>` : '');
  };
  renderBirds();
  $('#birdTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; birdTab = b.dataset.t; $$('#birdTabs button').forEach(x => x.classList.toggle('is-on', x === b)); renderBirds(); });
  $$('[data-tab]').forEach(a => a.addEventListener('click', () => $(`#birdTabs [data-t="${a.dataset.tab}"]`).click()));
  birdGrid.addEventListener('click', e => {
    const c = e.target.closest('.bcard'); if (!c) return;
    if (c.dataset.own) { $('#birdIn').focus(); return; }
    setBird(c.dataset.name, c.dataset.img);
  });
  const birdIn = $('#birdIn'), birdCount = $('#birdCount');
  birdIn.addEventListener('input', () => {
    const v = birdIn.value.trim(); birdCount.textContent = birdIn.value.length + '/20';
    birdCount.classList.toggle('is-max', birdIn.value.length >= 20);
    if (v) setBird(v.replace(/\b\w/g, m => m.toUpperCase()));
  });
  $('#birdGo').addEventListener('click', () => toast(`Got it: ${chosen}. Now pick your hat.`));

  /* ---------------- reviews ---------------- */
  const REVIEWS = [
    ['rv-1', 'upland', 'Whole family wears them now', 'Bought one for opening day and ended up ordering three more for the kids. They got Pepper\'s white chest blaze perfect.', 'Dana K.', 'Brookings, SD', ['Springer', 'Pheasant']],
    ['rv-2', 'upland', 'Looks exactly like Ruby', 'I sent a so-so photo from the truck. The proof came back in a day and they even caught her orange collar. Unreal.', 'Matt H.', 'Ames, IA', ['Lab mix', 'Bobwhite']],
    ['rv-3', 'gift', 'Best gift I\'ve given my husband', 'Surprised him with his old setter holding a rooster. He wore it out of the box and hasn\'t taken it off.', 'Kelsey W.', 'Bismarck, ND', ['Setter', 'Pheasant']],
    ['rv-4', 'upland', 'Two hats, two birds, one dog', 'Ordered one with a pheasant and one with a sharptail. The pack deal made the second one a no-brainer.', 'Jason P.', 'Burns, OR', ['GSP', 'Sharptail']],
    ['rv-5', 'water', 'Duck camp approved', 'Every guy in the blind asked about it. The wood duck in Tuck\'s mouth looks better than the real one we shot.', 'Amber L.', 'Stuttgart, AR', ['Chessie', 'Wood duck']],
    ['rv-6', 'water', 'Quality is the real deal', 'Not a cheap print. The patch is stitched on clean and the snapback held up to a full season of sleet.', 'Ben T.', 'Grand Forks, ND', ['Black Lab', 'Mallard']],
    ['rv-7', 'water', 'They drew my brant!', 'Typed "Brant" in the bird box not expecting much. The artist nailed the white neck ring. Bucket-list bird, now on my hat.', 'Ray M.', 'Tillamook, OR', ['Lab', 'Brant']],
    ['rv-8', 'gift', 'Got one for my turkey-hunting dad', 'Dad\'s old hound holding a gobbler. He teared up. Shipping was fast and the gift box was a nice touch.', 'Sierra B.', 'Abilene, TX', ['Hound', 'Turkey']]
  ];
  const rvTrack = $('#rvTrack');
  const renderRv = f => {
    rvTrack.innerHTML = REVIEWS.filter(r => f === 'all' || r[1] === f).map((r, i) => `
      <article class="rcard" style="animation-delay:${i * 70}ms">
        <div class="rcard__img"><img src="${I(r[0])}" alt="Customer photo from ${r[5]}" loading="lazy"><span class="rcard__verified">✓ Verified buyer</span></div>
        <div class="rcard__body">
          <span class="stars">★★★★★</span>
          <h4>${r[2]}</h4>
          <p>${r[3]}</p>
          <div class="rcard__meta">${r[6].map(m => `<span>${m}</span>`).join('')}</div>
          <div class="rcard__who"><span>${r[4]}</span><small>${r[5]}</small></div>
        </div>
      </article>`).join('');
    rvTrack.scrollLeft = 0;
  };
  renderRv('all');
  $('#rvFilters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#rvFilters button').forEach(x => x.classList.toggle('is-on', x === b)); renderRv(b.dataset.f); });
  const rvStep = d => { const c = $('.rcard', rvTrack); rvTrack.scrollBy({ left: d * ((c?.offsetWidth || 300) + 22), behavior: 'smooth' }); };
  $('#rvPrev').addEventListener('click', () => rvStep(-1));
  $('#rvNext').addEventListener('click', () => rvStep(1));

  /* ---------------- social bento ---------------- */
  const IG = ico('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>');
  const TILES = [
    ['so-2', 'tall', '@dakota.springers', 'First snow, first flush of the year', '2.4k', '86'],
    ['so-6', 'wide', '@marshrat_mike', 'Opening morning with Tuck. Limit by 8.', '3.1k', '142'],
    ['so-3', '', '@hazel.the.chessie', 'Hazel waiting on the next flight', '1.8k', '64'],
    ['so-4', '', '@drakeseason', 'Blind dog mode: activated', '4.6k', '210'],
    ['so-9', '', '@bayou.retrievers', 'Scouting new water before the opener', '1.2k', '38'],
    ['so-10', 'wide', '@greenhead_gang', 'Two hunters, one very proud Lab', '2.9k', '97'],
    ['so-8', '', '@sawgrass.crew', 'Swamp days with the crew', '980', '31'],
    ['so-7', '', '@prairie.pointers', 'Following the dog, like always', '1.5k', '49'],
    ['so-5', '', '@coldfront.labs', 'Last light, one more flight', '2.2k', '71'],
    ['so-11', '', '@timber.and.teal', 'Flooded timber, happy dog', '1.7k', '55']
  ];
  $('#bento').innerHTML = `
    <div class="profile">
      <span class="profile__av"><svg viewBox="0 0 48 48"><use href="#gbMark"/></svg></span>
      <h3>Good Boy Hunter Co.</h3>
      <p class="profile__handle">@goodboyhunterco</p>
      <div class="profile__stats"><div><b>48.2k</b><span>Followers</span></div><div><b>1,960</b><span>Posts</span></div><div><b>11k</b><span>Tagged</span></div></div>
      <p>Post your dog in the field and tag us. Every month we pick a Dog of the Month and send a free hat.</p>
      <a href="#social" class="btn btn--light">Follow us</a>
    </div>` + TILES.map(t => `
    <a href="#social" class="tile${t[1] ? ' tile--' + t[1] : ''}">
      <img src="${I(t[0])}" alt="${t[3]}" loading="lazy">
      <span class="tile__ig">${IG}</span>
      <div class="tile__ov"><b>${t[2]}</b><p>${t[3]}</p><span><i>♥ ${t[4]}</i><i>💬 ${t[5]}</i></span></div>
    </a>`).join('');

  /* ---------------- FAQ ---------------- */
  const FAQ = {
    photo: [
      ['What kind of photo works best?', 'A clear phone photo in daylight where you can see your dog\'s face and markings. Side or 3/4 angles are great. It doesn\'t need to be professional, and we\'ll tell you if it won\'t work before you pay.'],
      ['Can my dog be holding any bird?', 'Yes. Type any bird in the box (up to 20 characters): mallard, sharptail, chukar, even "tennis ball". Our artists draw it in your dog\'s mouth from real reference photos.'],
      ['Do I see the artwork before it\'s printed?', 'Always. You\'ll get a free digital proof by email within 48 hours. Approve it or ask for changes; redraws are unlimited.'],
      ['Can you add my dog\'s name?', 'Yes. Add their name on the product page and we\'ll print it with the bird on the patch banner, like "MOOSE · MALLARD".']
    ],
    order: [
      ['Can I put two dogs on one hat?', 'Yes, up to two dogs per patch for a small add-on fee. Upload a photo of each and we\'ll draw them together.'],
      ['How does the pack deal work?', 'Add any two or more hats to your bag and 15% comes off automatically at checkout. No code needed.'],
      ['Can I order as a gift without the photo yet?', 'Yes. Choose "Send a gift link" at checkout and the recipient uploads their own dog photo and picks the bird.']
    ],
    ship: [
      ['How long until my hat arrives?', 'Proof in 48 hours, then hats ship 7–10 days after you approve it. Most orders arrive within two weeks.'],
      ['Is shipping free?', 'US shipping is free on orders over $75. Under that it\'s a flat $5.95.'],
      ['Do you ship outside the US?', 'We currently ship to the US and Canada. More countries are coming before next season.']
    ],
    ret: [
      ['What if I don\'t love it?', 'Our 30-day Happy-Dog Guarantee: if the hat isn\'t right, we\'ll redraw and remake it free.'],
      ['Can I return a custom hat?', 'Since every hat is one of one, we remake instead of refund. If it arrives damaged, we replace it right away.']
    ]
  };
  const faqList = $('#faqList');
  const renderFaq = c => {
    faqList.innerHTML = FAQ[c].map((q, i) => `<details class="qa" style="animation-delay:${i * 60}ms"${i ? '' : ' open'}><summary><span class="qa__n">0${i + 1}</span>${q[0]}<span class="qa__ic">${ico('<path d="M12 5v14M5 12h14"/>')}</span></summary><p>${q[1]}</p></details>`).join('');
  };
  renderFaq('photo');
  $('#faqTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#faqTabs button').forEach(x => x.classList.toggle('is-on', x === b)); renderFaq(b.dataset.c); });
  faqList.addEventListener('toggle', e => { if (e.target.open) $$('.qa', faqList).forEach(q => { if (q !== e.target) q.open = false; }); }, true);

  /* ---------------- newsletter + footer images ---------------- */
  $('#newsAvs').innerHTML = ['rv-4', 'rv-6', 'rv-5', 'rv-8'].map(k => `<img src="${I(k)}" alt="" loading="lazy">`).join('');
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Welcome to the Kennel Club! Your 10% code is GOODBOY10'); });
  $('#fctaImgs').innerHTML = ['cta-1', 'cta-3', 'cta-2'].map(k => `<img src="${I(k)}" alt="" loading="lazy">`).join('');

  /* ---------------- cart ---------------- */
  const UPSELLS = [
    { id: 'patch', name: 'Extra dog patch', note: 'Iron-on, for your vest or pack', price: 14, was: 18, img: 'dog-duck-sq' },
    { id: 'flyway', name: 'The Flyway Foam Trucker', note: 'Add a 2nd hat, unlock 15% off', price: 36, img: 'hats/flyway-white', hat: true },
    { id: 'marsh', name: 'The Marsh Washed Dad Cap', note: 'Gift pick · Washed Charcoal', price: 38, img: 'hats/marsh-charcoal', hat: true },
    { id: 'dogname', name: 'Add your dog\'s name', note: 'Printed on the patch banner', price: 6, img: 'bird-mallard' }
  ];
  let lines = [];
  const cart = $('#cart'), overlay = $('#cartOverlay'), body = $('#cartBody');
  const openCart = o => { cart.classList.toggle('is-open', o); overlay.classList.toggle('is-open', o); cart.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : ''; };
  $('#bagBtn').addEventListener('click', () => openCart(true));
  $('#cartClose').addEventListener('click', () => openCart(false));
  overlay.addEventListener('click', () => openCart(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') { openCart(false); setNav(false); } });
  function addToCart(id, ci = 0, extra) {
    const p = id && byId(id);
    const item = p ? { key: id + ':' + ci, name: p.name, meta: `<b>${p.colors[ci][0]}</b> · Bird: ${chosen.replace(/</g, '&lt;')}<br>Dog photo &amp; free proof after checkout`, price: p.price, img: p.colors[ci][1], hat: true }
                   : { key: extra.id, name: extra.name, meta: extra.note, price: extra.price, img: extra.img, hat: false };
    const ex = lines.find(l => l.key === item.key);
    ex ? ex.qty++ : lines.push({ ...item, qty: 1 });
    renderCart(); openCart(true);
    const bb = $('#bagBtn'); bb.classList.remove('bump'); void bb.offsetWidth; bb.classList.add('bump');
  }
  function renderCart() {
    const qty = lines.reduce((a, l) => a + l.qty, 0);
    const hats = lines.filter(l => l.hat).reduce((a, l) => a + l.qty, 0);
    const sub = lines.reduce((a, l) => a + l.price * l.qty, 0);
    const hatSub = lines.filter(l => l.hat).reduce((a, l) => a + l.price * l.qty, 0);
    const save = hats >= 2 ? hatSub * .15 : 0;
    const gift = $('#giftWrap').checked && qty ? 8 : 0;
    const total = sub - save + gift;
    $('#bagCount').textContent = qty; $('#cartQty').textContent = `(${qty})`;
    $('#cartSub').textContent = money(sub); $('#cartSave').textContent = '−' + money(save);
    $('#saveRow').hidden = !save; $('#cartTotal').textContent = money(total);
    const left = Math.max(0, 75 - (sub - save));
    $('#shipMsg').innerHTML = !qty ? 'Free US shipping on orders over <strong>$75</strong>' : left ? `You're <strong>${money(left)}</strong> away from free shipping` : '🎉 You\'ve unlocked <strong>free shipping</strong>';
    const pct = Math.min(100, (sub - save) / 75 * 100);
    $('#shipFill').style.width = pct + '%'; $('.ship-bar__dog').style.left = `clamp(10px, ${pct}%, calc(100% - 10px))`;
    body.innerHTML = qty ? lines.map((l, i) => `
      <div class="line">
        <div class="line__img"><img src="${I(l.img)}" alt=""></div>
        <div>
          <div class="line__top"><p class="line__name">${l.name}</p><p class="line__price">${money(l.price * l.qty)}</p></div>
          <p class="line__meta">${l.meta}</p>
          <div class="line__bot"><div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" data-i="${i}" aria-label="Increase">+</button></div><button class="line__rm" data-rm="${i}">Remove</button></div>
        </div>
      </div>`).join('') + (hats === 1 ? `<p class="cart__nudge">🐕 Add one more hat and save <b>15%</b> on both.</p>` : '')
      : `<div class="empty"><img src="${I('cta-3')}" alt=""><h3>Your bag is empty</h3><p>Your good boy is waiting for his hat.</p><a href="#shop" class="btn btn--dark" id="emptyShop">Shop best sellers</a></div>`;
    $('#emptyShop')?.addEventListener('click', () => openCart(false));
    $$('.up__add').forEach(b => { const on = lines.some(l => l.key === b.dataset.id || l.key.startsWith(b.dataset.id + ':')); b.classList.toggle('is-added', on); b.textContent = on ? 'Added ✓' : 'Add'; });
  }
  body.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const l = lines[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) lines.splice(+q.dataset.i, 1); renderCart(); }
    if (rm) { lines.splice(+rm.dataset.rm, 1); renderCart(); }
  });
  $('#giftWrap').addEventListener('change', renderCart);
  const upTrack = $('#upsellTrack');
  upTrack.innerHTML = UPSELLS.map(u => `<div class="up"><span class="up__img"><img src="${I(u.img)}" alt="" loading="lazy"></span><div class="up__txt"><b>${u.name}</b><small>${u.note}</small><span>${money(u.price)}${u.was ? `<s>${money(u.was)}</s>` : ''}</span></div><button class="up__add" data-id="${u.id}">Add</button></div>`).join('');
  upTrack.addEventListener('click', e => {
    const b = e.target.closest('.up__add'); if (!b) return;
    const u = UPSELLS.find(x => x.id === b.dataset.id);
    u.hat ? addToCart(u.id, 0) : addToCart(null, 0, u);
    toast(`${u.name} added`);
  });
  $('#upPrev').addEventListener('click', () => upTrack.scrollBy({ left: -upTrack.clientWidth, behavior: 'smooth' }));
  $('#upNext').addEventListener('click', () => upTrack.scrollBy({ left: upTrack.clientWidth, behavior: 'smooth' }));
  $('#checkoutBtn').addEventListener('click', () => toast(lines.length ? 'Checkout connects to Shopify. Prototype only.' : 'Add a hat first'));
  renderCart();

  /* ---------------- toast ---------------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }

  /* ---------------- reveal + counters ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1600), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = v.toLocaleString() + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => cio.observe(el));
})();
