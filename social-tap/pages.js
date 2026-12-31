/* Social Tap · Inner pages. All figures shown are EXAMPLE DATA for the demo. */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gbp = n => '£' + Number(n).toLocaleString('en-GB', { maximumFractionDigits: 0 });

  /* Toast */
  const toastEl = $('#toast'); let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); };
  $$('[data-toast]').forEach(el => el.addEventListener(el.tagName === 'FORM' ? 'submit' : 'click', e => { e.preventDefault(); toast(el.dataset.toast); if (el.reset) el.reset(); }));

  /* Header */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  /* mobile drawer: see ui.js */

  /* Earnings estimator (community page) */
  const foll = $('#followers'), posts = $('#posts');
  if (foll && posts) {
    const KEEP = 0.885; // community keeps 88.5% after the 10% fee and 1.5% card fee
    const fillRange = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
    const follVal = () => { const f = 50 * Math.pow(2000, foll.value / 100); return f < 1000 ? Math.round(f / 10) * 10 : f < 10000 ? Math.round(f / 100) * 100 : Math.round(f / 1000) * 1000; };
    const anim = (el, to) => {
      const from = +(el.dataset.v || 0); el.dataset.v = to;
      if (!window.gsap || reduced) { el.textContent = gbp(to); return; }
      const o = { v: from }; gsap.to(o, { v: to, duration: .5, ease: 'power2.out', onUpdate: () => { el.textContent = gbp(Math.round(o.v)); } });
    };
    const calc = () => {
      const f = follVal(), n = +posts.value;
      const per = $$('#platforms .is-active').reduce((a, p) => a + Math.max(15, 91 + f / 1000 * +p.dataset.rate * 1.5), 0);
      const r5 = v => Math.round(v / 5) * 5;
      const low = r5(per * n * 0.7 * KEEP), high = r5(per * n * 1.4 * KEEP);
      $('#follOut').textContent = f.toLocaleString('en-GB'); $('#postsOut').textContent = n;
      anim($('#earnLow'), low); anim($('#earnHigh'), high);
      $('#earnBar').style.width = Math.min(100, 8 + Math.log10(Math.max(high, 1)) / Math.log10(30000) * 92) + '%';
      fillRange(foll); fillRange(posts);
    };
    [foll, posts].forEach(r => r.addEventListener('input', calc));
    $$('#platforms .plat').forEach(p => p.addEventListener('click', () => {
      if (p.classList.contains('is-active') && $$('#platforms .is-active').length === 1) return toast('Pick at least one platform');
      p.classList.toggle('is-active'); p.setAttribute('aria-pressed', p.classList.contains('is-active')); calc();
    }));
    calc();
  }

  /* Content types: icon + title tabs, one big example in the centre, "Simulate my brand" */
  const ctx = $('#ctx');
  if (ctx) {
    // [who, avatar, example caption, overlay, simulated caption]
    const POSTS = [
      ['Ravi P.', 'p6', 'Spotted this from my favourite local shop 👀 Big reopening on Friday, worth a look!', 'repost', B => `Spotted this from ${B.handle} 👀 ${B.hook}. Worth a look!`],
      ['Leo D.', 'p8', 'NEW in: the spring range is here. Use my link for early access ✨', 'supplied', B => `NEW from ${B.name}: ${B.hook}. Use my link for early access ✨`],
      ['Mei L.', 'p3', 'Saturday coffee run at my favourite little café ☕ the oat flat white is unreal', '', B => `Snapped this at ${B.name} 📸 ${B.hook}. Couldn’t not share!`],
      ['Sasha K.', 'p5', 'Week 3 at my new local gym. Honestly didn’t think I’d love it this much 💪', 'video', B => `Trying ${B.name} for the first time 🎥 my honest thoughts are in the video!`],
      ['Hannah F.', 'p15', 'Used this serum for 4 weeks. Skin feels calmer, no breakouts. Full honest review below ⬇️', 'stars', B => `My honest review of ${B.name}: ${B.hook}. Full thoughts below ⬇️`],
      ['Tom R.', 'p4', '3 settings I wish I’d known on day one. Swipe for the before and after 📸', 'video', B => `How I actually use ${B.name} day to day. Swipe for the before and after 📸`],
      ['Ellie W.', 'p9', 'Look what arrived! First impressions: the packaging alone 😍', 'video', B => `Look what just arrived from ${B.name}! First impressions in the video 😍`],
      ['Rosa G.', 'p10', 'Found the cosiest brunch spot in Leeds. Booking again next week 🥞', 'location', B => `Had the best time at ${B.name}. Already planning my next visit 🙌`],
      ['Amara O.', 'p1', 'If you’re near Chorlton and need a florist, these are the ones. Lovely people 💐', '', B => `If you haven’t tried ${B.name} yet, you need to. ${B.hook.charAt(0).toUpperCase() + B.hook.slice(1)} 💯`],
      ['Kwame A.', 'p2', 'Friends get 15% off their first order with my code 👇 valid this month only', 'code', B => `Friends get 15% off ${B.name} with my code 👇 valid this month only`],
      ['Zoe M.', 'p7', 'Doing the #SummerSounds challenge 🎶 tag 3 friends who’d be front row', 'challenge', B => `Doing the #${B.tag}Challenge 🎉 tag 3 friends who should join in!`],
      ['Dan H.', 'p11', 'Settle this for me: which new bake should my local bakery keep on the menu?', 'poll', B => `Settle this for me: what should ${B.name} bring out next? Vote below 👇`]
    ];
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const OV = {
      repost: B => `<span class="ov-pill"><i class="ph-bold ph-repeat"></i> Reposted from ${B ? B.handle : '@brand'}</span>`,
      supplied: B => `<span class="ov-pill"><i class="ph-bold ph-package"></i> ${B ? 'Supplied by ' + B.name : 'Brand-supplied asset'}</span>`,
      video: () => '<span class="ov-play"><i class="ph-bold ph-play"></i></span><span class="ov-time">0:24</span>',
      stars: () => '<span class="ov-stars"><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><b>4.8 / 5</b></span>',
      location: B => `<span class="ov-pill"><i class="ph-bold ph-map-pin"></i> ${B ? B.name : 'Brunch Club, Leeds'}</span>`,
      code: B => `<span class="ov-code">${B ? B.code : 'TAP15'} <small>15% off</small></span>`,
      challenge: B => `<span class="ov-pill ov-pill--pink"><i class="ph-bold ph-trophy"></i> #${B ? B.tag + 'Challenge' : 'SummerSounds challenge'}</span>`,
      poll: B => `<span class="ov-poll"><span style="--w:64%"><b>${B ? 'Yes please!' : 'Cinnamon swirl'}</b><em>64%</em></span><span style="--w:36%"><b>${B ? 'Surprise me' : 'Lemon crumble'}</b><em>36%</em></span></span>`
    };
    // [key, label, icon, short line used in simulated captions]
    const SECTORS = [
      ['bakery', 'Bakery', 'ph-bread', 'the cinnamon buns are unreal'], ['bar', 'Bar / Pub', 'ph-beer-stein', 'best quiz night in town'],
      ['barber', 'Barber Shop', 'ph-scissors', 'freshest fade I’ve had in ages'], ['beauty', 'Beauty Salon', 'ph-flower-lotus', 'my nails have never looked better'],
      ['cafe', 'Café / Coffee Shop', 'ph-coffee', 'the oat flat white is unreal'], ['garage', 'Car Garage / MOT Centre', 'ph-wrench', 'honest, quick and fair prices'],
      ['dealer', 'Car Dealership', 'ph-car-profile', 'picked up my new car today'], ['dentist', 'Dentist', 'ph-tooth', 'the friendliest dentist I’ve been to'],
      ['estate', 'Estate Agent', 'ph-house-line', 'sold our house in two weeks'], ['event', 'Event / Venue', 'ph-ticket', 'tickets are going fast'],
      ['florist', 'Florist / Flower Shop', 'ph-flower', 'the prettiest bouquet I’ve ever been given'], ['gym', 'Gym / Fitness Studio', 'ph-barbell', 'week 3 and I’m hooked'],
      ['hair', 'Hair Salon', 'ph-scissors', 'obsessed with my new colour'], ['hotel', 'Hotel / B&B', 'ph-bed', 'the perfect weekend away'],
      ['online', 'Online Shop', 'ph-shopping-cart', 'the packaging alone 😍'], ['pets', 'Pet Groomer / Pet Shop', 'ph-paw-print', 'look how fluffy he is now'],
      ['restaurant', 'Restaurant / Takeaway', 'ph-fork-knife', 'best dinner we’ve had all year'], ['skincare', 'Skincare / Beauty Brand', 'ph-drop', 'my skin has never felt better'],
      ['other', 'Other', 'ph-dots-three-circle', 'real people, real recommendations']
    ];
    const tabs = $$('.ctx-tab', ctx), panels = $$('.ctx-panel', ctx), tabsEl = $('.ctx-tabs', ctx);
    let cur = 0, brand = null, logoURL = null, fileName = '';

    const renderPost = i => {
      const p = POSTS[i], post = $('.ctx-post', panels[i]), B = brand;
      const logo = B ? `<span class="cx-logo ctx-logo">${logoURL ? `<img src="${logoURL}" alt="" />` : `<span>${B.initials}</span>`}</span>` : '';
      post.innerHTML = `<div class="ctx-post-head"><img src="../img/${p[1]}.jpg" alt="" /><div><strong>${p[0]}</strong><small>${B ? 'Paid partnership with ' + B.name : 'Community member'} · #ad</small></div>`
        + `<span class="ctx-chip${B ? ' is-ai' : ''}">${B ? '<i class="ph-fill ph-sparkle"></i> Your brand' : 'Example post'}</span></div>`
        + `<div class="ctx-media"><img src="${post.dataset.img}" alt="" />${p[3] ? OV[p[3]](B) : ''}${logo}</div>`
        + `<div class="ctx-acts"><i class="ph-bold ph-heart"></i><i class="ph-bold ph-chat-circle"></i><i class="ph-bold ph-paper-plane-tilt"></i><i class="ph-bold ph-bookmark-simple"></i></div>`
        + `<p class="ctx-cap"><b>${p[0].replace(/\s.*/, '').toLowerCase()}</b> ${B ? p[4](B) : p[2]}</p>`;
    };
    const visible = () => tabs.filter(t => !t.hidden);
    const show = (i, focus) => {
      cur = i;
      tabs.forEach((t, k) => { const on = k === i; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      panels.forEach((p, k) => { p.hidden = k !== i; });
      renderPost(i);
      const t = tabs[i];
      if (tabsEl.scrollWidth > tabsEl.clientWidth + 4) tabsEl.scrollTo({ left: t.offsetLeft - (tabsEl.clientWidth - t.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
      if (focus) t.focus({ preventScroll: true });
      if (window.gsap && !reduced) gsap.fromTo(panels[i], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4, ease: 'power3.out' });
    };
    const step = d => { const v = visible(), k = v.indexOf(tabs[cur]); show(+v[(k + d + v.length) % v.length].dataset.i); };
    tabs.forEach(t => t.addEventListener('click', () => show(+t.dataset.i)));
    tabsEl.addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault(); const v = visible();
      if (e.key === 'Home') show(+v[0].dataset.i, true); else if (e.key === 'End') show(+v[v.length - 1].dataset.i, true);
      else { step(e.key === 'ArrowRight' ? 1 : -1); tabs[cur].focus({ preventScroll: true }); }
    });
    $('.ctx-prev', ctx).addEventListener('click', () => step(-1));
    $('.ctx-next', ctx).addEventListener('click', () => step(1));
    // swipe on phones
    const stage = $('.ctx-panels', ctx); let sx = null, sy = null;
    stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
    });
    // effort filter now filters the tabs
    $$('.ct-filter .seg-btn').forEach(b => b.addEventListener('click', () => {
      $$('.ct-filter .seg-btn').forEach(x => x.classList.toggle('is-active', x === b));
      const f = b.dataset.filter;
      tabs.forEach(t => { t.hidden = f !== 'all' && t.dataset.effort !== f; });
      if (tabs[cur].hidden) show(+visible()[0].dataset.i);
    }));

    // Simulate my brand (demo: everything stays in the browser)
    const sel = $('#simSector'), nameIn = $('#simName'), drop = $('#simDrop'), fileIn = $('#simLogo');
    sel.insertAdjacentHTML('beforeend', SECTORS.map(x => `<option value="${x[0]}">${x[1]}</option>`).join(''));
    sel.addEventListener('change', () => { const x = SECTORS.find(y => y[0] === sel.value); $('#simSectorIc').className = 'ph-duotone ' + (x ? x[2] : 'ph-storefront'); sel.parentElement.classList.toggle('is-set', !!x); });
    const takeFile = file => {
      if (!file || !/^image\//.test(file.type)) { if (file) toast('Please choose an image file for your logo'); return; }
      fileName = file.name;
      const rd = new FileReader();
      rd.onload = () => { logoURL = rd.result; const im = $('#simLogoPrev'); im.src = logoURL; im.hidden = false; drop.classList.add('has-file'); $('#simLogoSub').textContent = fileName; };
      rd.readAsDataURL(file);
    };
    fileIn.addEventListener('change', e => takeFile(e.target.files[0]));
    ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('is-over'); }));
    drop.addEventListener('drop', e => takeFile(e.dataTransfer.files[0]));
    const titleCase = t => t.replace(/[-_]+/g, ' ').replace(/\b(logo|final|v\d+|copy|img|image)\b/gi, '').replace(/\s+/g, ' ').trim().replace(/\b\w/g, c => c.toUpperCase());
    const goBtn = $('#simGo'), resetBtn = $('#simReset');
    goBtn.addEventListener('click', () => {
      const sec = SECTORS.find(y => y[0] === sel.value);
      if (!logoURL && !sec && !nameIn.value.trim()) { toast('Upload your logo or choose your sector first'); return; }
      const name = nameIn.value.trim() || (fileName && titleCase(fileName.replace(/\.[^.]+$/, ''))) || (sec && sec[0] !== 'other' ? 'Your ' + sec[1].split(' / ')[0] : 'Your Brand');
      const slug = name.replace(/[^A-Za-z0-9]/g, '') || 'YourBrand';
      brand = { name: esc(name), handle: '@' + slug.toLowerCase(), tag: slug, code: (slug.slice(0, 5) || 'TAP').toUpperCase() + '15', hook: esc(sec ? sec[3] : 'real people, real recommendations'), initials: name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() };
      $('span', goBtn).textContent = 'Simulating…'; goBtn.disabled = true;
      setTimeout(() => {
        goBtn.disabled = false; $('span', goBtn).textContent = 'Update my preview'; resetBtn.hidden = false;
        show(cur); ctx.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        toast('Done! Tap any content type to see it with your brand');
      }, reduced ? 50 : 900);
    });
    resetBtn.addEventListener('click', () => { brand = null; resetBtn.hidden = true; $('span', goBtn).textContent = 'Simulate my brand'; show(cur); ctx.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); });
    show(0);
  }

  /* Course library (training): search, category, saved, pagination + favourite hearts kept in localStorage */
  const FAV_KEY = 'st-fav-courses';
  const favs = new Set((() => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; } })());
  const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch (e) { /* private mode */ } };
  $$('.lib').forEach(lib => {
    // fill the last row before starting the next page, whatever the number of columns (QA B-021)
    let PER = 9;
    const perPage = () => { const c = cards[0] && getComputedStyle(cards[0].parentNode); if (!c || c.display !== 'grid') return 9; const n = c.gridTemplateColumns.split(' ').length; return Math.ceil(9 / n) * n; };
    const audBtns = $$('[data-aud]', lib.closest('section') || document).filter(b => b.classList.contains('mode-btn') && !b.hidden);
    let aud = audBtns.length ? 'brand' : null;
    const cards = $$('.course', lib), q = $('.lib-search input', lib), cat = $('.lib-cat select', lib);
    const savedBtn = $('.lib-saved', lib), countEl = $('.lib-count', lib), pagesEl = $('.lib-pages', lib), empty = $('.lib-empty', lib);
    let page = 1, onlySaved = false, mine = false, track = null;   // track: "Start track" shows only its three courses, in order (QA W-069)
    const trackBar = document.createElement('div'); trackBar.className = 'lib-track'; trackBar.hidden = true; $('.lib-tools', lib).after(trackBar);
    const endTrack = () => { track = null; trackBar.hidden = true; cards.forEach(el => { el.style.order = ''; }); };
    // dashboards only: "View my courses" shows just the courses this member has started or finished (Neil, 16 Dec 4:31 PM)
    const myList = () => { try { return window.parent !== window && window.parent.stMyCourses || null; } catch (e) { return null; } };
    const myOf = el => { const l = myList(); if (!l) return null; const t = $('h3', el).textContent.trim(); return l.filter(x => x.t === t)[0] || null; };
    const showEl = document.createElement('p'); showEl.className = 'lib-showing'; pagesEl.before(showEl);   // "Showing X–Y of Z" (Neil, 15 Dec)
    const inAud = el => !aud || aud === 'all' || el.dataset.aud === aud;
    cards.forEach(c => { c._text = c.textContent.toLowerCase(); });
    const syncHearts = () => {
      cards.forEach(c => { const on = favs.has(c.dataset.id), b = $('.course-fav', c); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); $('i', b).className = (on ? 'ph-fill' : 'ph-bold') + ' ph-heart'; });
      countEl.textContent = cards.filter(c => inAud(c) && favs.has(c.dataset.id)).length;
    };
    const render = (scroll) => {
      PER = perPage();
      const term = q.value.trim().toLowerCase(), c = cat.value;
      const match = track ? track.map(id => cards.find(el => el.dataset.id === id)).filter(Boolean) : cards.filter(el => inAud(el) && (!term || el._text.includes(term)) && (!c || el.dataset.cat === c) && (!onlySaved || favs.has(el.dataset.id)) && (!mine || myOf(el)));
      const pages = Math.max(1, Math.ceil(match.length / PER));
      page = Math.min(page, pages);
      cards.forEach(el => { el.hidden = true; });
      match.slice((page - 1) * PER, page * PER).forEach(el => { el.hidden = false; });
      empty.hidden = match.length > 0;
      $('p', empty).innerHTML = mine && !term && !c && !onlySaved ? '<strong>No courses started yet.</strong> Turn off "View my courses" to choose one.' : onlySaved && !term && !c ? '<strong>No saved courses yet.</strong> Tap the heart on any course to save it here.' : '<strong>No courses found.</strong> Try another word or category.';
      // Previous · 1 2 3 … n · Next
      let nums = [];
      if (pages > 5 && innerWidth <= 680) nums = page <= 2 ? [1, 2, 3, '…', pages] : page >= pages - 1 ? [1, '…', pages - 2, pages - 1, pages] : [1, '…', page, '…', pages];   // A-080: one line on phones
      else for (let i = 1; i <= pages; i++) if (pages <= 6 || i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
      pagesEl.hidden = pages < 2;
      showEl.hidden = !match.length;
      showEl.innerHTML = `Showing <b>${(page - 1) * PER + 1}–${Math.min(match.length, page * PER)}</b> of <b>${match.length}</b> courses`;
      pagesEl.innerHTML = `<button type="button" class="pg-btn pg-prev" ${page === 1 ? 'disabled' : ''}><i class="ph-bold ph-caret-left"></i> Previous</button><span class="pg-nums">` +
        nums.map(n => n === '…' ? '<span class="pg-gap">…</span>' : `<button type="button" class="pg-num${n === page ? ' is-on' : ''}" ${n === page ? 'aria-current="page"' : ''} data-p="${n}">${n}</button>`).join('') +
        `</span><button type="button" class="pg-btn pg-next" ${page === pages ? 'disabled' : ''}>Next <i class="ph-bold ph-caret-right"></i></button>`;
      if (scroll) lib.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    };
    pagesEl.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      page = b.dataset.p ? +b.dataset.p : page + (b.classList.contains('pg-next') ? 1 : -1);
      render(true);
    });
    q.addEventListener('input', () => { endTrack(); page = 1; render(); });
    cat.addEventListener('change', () => { endTrack(); page = 1; cat.parentElement.classList.toggle('is-set', !!cat.value); render(); });
    savedBtn.addEventListener('click', () => { endTrack(); onlySaved = !onlySaved; savedBtn.classList.toggle('is-on', onlySaved); savedBtn.setAttribute('aria-pressed', onlySaved); page = 1; render(); });
    $('.lib-reset', lib).addEventListener('click', () => { endTrack(); q.value = ''; cat.value = ''; cat.parentElement.classList.remove('is-set'); onlySaved = false; savedBtn.classList.remove('is-on'); savedBtn.setAttribute('aria-pressed', false); page = 1; render(); });
    cards.forEach(c => $('.course-fav', c).addEventListener('click', () => {
      const id = c.dataset.id, on = !favs.has(id);
      on ? favs.add(id) : favs.delete(id); saveFavs(); syncHearts();
      const b = $('.course-fav', c); b.classList.remove('is-pop'); void b.offsetWidth; if (on) b.classList.add('is-pop');
      toast(on ? 'Saved to your favourites' : 'Removed from your favourites');
      if (onlySaved) render();
    }));
    // inside a dashboard, "Start course" opens the dashboard's own course pop-up, so nobody leaves their dashboard (QA W-101)
    cards.forEach(c => $('.course-go', c).addEventListener('click', e => {
      let open = null; try { open = window.parent !== window && window.parent.stOpenCourse; } catch (er) { /* not same origin */ }
      if (open && open($('h3', c).textContent.trim())) e.preventDefault();
    }));
    // Brands | Community toggle (training page)
    if (aud) {
      const sec = lib.closest('section'), sw = $('.aud-switch', sec), pill = $('.mode-pill', sw);
      const placePill = () => { const a = $('.mode-btn.is-active', sw); if (!a || !a.offsetWidth) return; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft - 5}px)`; };
      const fillCats = () => {
        const cats = [...new Set(cards.filter(inAud).map(c => c.dataset.cat))];
        cat.innerHTML = '<option value="">Category</option>' + cats.map(c => `<option value="${c}">${c}</option>`).join('');
        cat.parentElement.classList.remove('is-set');
      };
      const setAud = (a, scroll) => {
        endTrack();
        aud = a;
        audBtns.forEach(b => { const on = b.dataset.aud === a; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
        $$('[data-aud-show]', sec).forEach(el => { el.hidden = el.dataset.audShow !== a; });
        $$('[data-aud-text-brand]', sec).forEach(el => { el.textContent = el.dataset['audText' + (a === 'brand' ? 'Brand' : 'Community')]; });
        fillCats(); page = 1; placePill(); syncHearts(); render();
        if (scroll) sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      };
      audBtns.forEach(b => b.addEventListener('click', () => { if (b.dataset.aud !== aud || track) setAud(b.dataset.aud); }));
      $$('[data-aud-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setAud(a.dataset.audGo, true); }));
      $$('[data-track-ids]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
        q.value = ''; onlySaved = false; savedBtn.classList.remove('is-on'); savedBtn.setAttribute('aria-pressed', false);
        setAud(a.dataset.trackAud);
        track = a.dataset.trackIds.split(','); track.forEach((id, i) => { const c = cards.find(el => el.dataset.id === id); if (c) c.style.order = i + 1; });
        trackBar.innerHTML = `<span><i class="ph-duotone ph-path"></i><span><b>${a.dataset.trackName}</b> Three courses, in this order.</span></span><button type="button">Show all courses</button>`;
        $('button', trackBar).addEventListener('click', () => { endTrack(); page = 1; render(); });
        trackBar.hidden = false; render();
        sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }));
      // W-158: "Browse all courses" goes back to the full list, with search and filters cleared
      $$('[data-all-courses]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault(); q.value = ''; onlySaved = false; savedBtn.classList.remove('is-on'); savedBtn.setAttribute('aria-pressed', false);
        setAud(aud, true);
      }));
      addEventListener('resize', placePill); addEventListener('load', placePill);
      if (document.fonts) document.fonts.ready.then(placePill);
      fillCats(); placePill();
      const h = location.hash;
      if (h === '#community-courses' || h === '#brand-courses') setTimeout(() => setAud(h === '#community-courses' ? 'community' : 'brand', true), 60);
      // dashboards open it on the member's own side: ?aud=community|brand|all (Neil, 15 Dec 8:41 PM)
      const want = new URLSearchParams(location.search).get('aud');
      if (want && want !== aud && audBtns.some(b => b.dataset.aud === want)) setAud(want);
    }
    if (myList() && document.documentElement.classList.contains('is-embed')) {
      const wrap = $('.aud-wrap', lib.closest('section')) || $('.lib-tools', lib);
      const lab = document.createElement('label'); lab.className = 'lib-mine';
      lab.innerHTML = '<input type="checkbox" role="switch" aria-checked="false"><span class="lib-mine-sw" aria-hidden="true"></span>View my courses';
      $('.aud-switch', wrap) ? $('.aud-switch', wrap).after(lab) : wrap.append(lab);
      const box = $('input', lab);
      const deck = on => cards.forEach(el => {
        const m = myOf(el), go = $('.course-go', el); let pr = $('.course-prog', el);
        if (!go._orig) go._orig = go.innerHTML;
        if (on && m) {
          const all = m.done >= m.n, pct = Math.round(m.done / m.n * 100);
          if (!pr) { pr = document.createElement('div'); pr.className = 'course-prog'; $('.course-foot', el).before(pr); }
          pr.innerHTML = `<div class="course-prog-top"><span class="course-state${all ? ' is-done' : ''}"><i class="ph-${all ? 'fill ph-check-circle' : 'bold ph-play-circle'}"></i>${all ? 'Completed' : 'In progress'}</span><b>${pct}%</b></div><span class="course-bar"><span style="width:${pct}%"></span></span><small>${m.done} of ${m.n} lessons done</small>`;
          go.innerHTML = (all ? 'Review course' : 'Continue') + ' <i class="ph-bold ph-arrow-right"></i>';
        } else { if (pr) pr.remove(); go.innerHTML = m ? (m.done >= m.n ? 'Review course' : 'Continue') + ' <i class="ph-bold ph-arrow-right"></i>' : go._orig; } // a started course never says "Start course" (QA B-162)
        if (m) go.setAttribute('aria-label', (m.done >= m.n ? 'Review course: ' : 'Continue: ') + m.t);
      });
      deck(false);
      // "Clear filters" in the empty state also turns "View my courses" off, so everything shows again (QA, 16 Dec)
      $('.lib-reset', lib).addEventListener('click', () => { if (box.checked) { box.checked = false; box.dispatchEvent(new Event('change')); } });
      box.addEventListener('change', () => { mine = box.checked; box.setAttribute('aria-checked', mine); lab.classList.toggle('is-on', mine); lib.classList.toggle('is-mine', mine); deck(mine); page = 1; render(); });
    }
    syncHearts(); render();
    addEventListener('resize', () => { if (perPage() !== PER) render(); });
  });

  /* Community content feed: filter pills, likes and a full-post viewer */
  const feed = $('#feed'), pv = $('#pv');
  if (feed && pv) {
    const DATA = JSON.parse($('#postData').textContent);
    const posts = $$('.fd-post', feed);
    let list = posts, cur = 0, lastFocus = null, playT = null;
    const liked = new Set();
    $$('.fd-pill', feed).forEach(b => b.addEventListener('click', () => {
      $$('.fd-pill', feed).forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b); });
      const t = b.dataset.type;
      posts.forEach(p => { p.hidden = t !== 'all' && p.dataset.type !== t; });
      list = posts.filter(p => !p.hidden);
      if (window.gsap && !reduced) gsap.from(list, { y: 14, opacity: 0, duration: .4, stagger: .04, ease: 'power2.out', clearProps: 'all' });
    }));
    const setLike = (i, on) => {
      on ? liked.add(i) : liked.delete(i);
      const card = posts[i], b = $('.fd-like', card);
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); $('i', b).className = (on ? 'ph-fill' : 'ph-bold') + ' ph-heart';
      if (pv.classList.contains('is-on') && cur === i) syncLike();
    };
    posts.forEach((p, i) => {
      $('.fd-like', p).addEventListener('click', e => { e.stopPropagation(); setLike(i, !liked.has(i)); });
      p.addEventListener('click', e => { if (!e.target.closest('.fd-like')) open(i); });
    });
    const syncLike = () => {
      const on = liked.has(cur), b = $('#pvLike');
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); $('i', b).className = (on ? 'ph-fill' : 'ph-bold') + ' ph-heart';
      $('#pvLikes').textContent = DATA[cur].likes;
    };
    const stopVideo = () => { clearInterval(playT); pv.classList.remove('is-playing'); $('#pvBar span').style.width = '0%'; $('#pvPlay i').className = 'ph-fill ph-play'; $('#pvPlay').setAttribute('aria-label', 'Play video'); };
    const fill = i => {
      const d = DATA[i]; cur = i; stopVideo();
      $('#pvImg').src = '../img/' + d.img + '.jpg'; $('#pvImg').alt = 'Post by @' + d.h;
      $('#pvPlat').src = '../img/logos/' + d.plat + '.svg'; $('#pvPlat').alt = d.plat === 'tiktok' ? 'TikTok' : 'Instagram';
      $('#pvAv').src = '../img/' + d.av + '.jpg';
      $('#pvH').innerHTML = '@' + d.h + ' <i class="ph-fill ph-seal-check"></i>'; $('#pvH2').textContent = '@' + d.h;
      $('#pvCity').innerHTML = '<i class="ph-bold ph-map-pin"></i>' + d.city;
      $('#pvCap').innerHTML = d.cap; $('#pvTags').textContent = d.tags;
      $('#pvBic').className = 'ph-duotone ' + d.bic; $('#pvBiz').innerHTML = d.biz; $('#pvType').textContent = d.tl;
      $('#pvComms').innerHTML = d.comms.map(c => `<li><img src="../img/${c[0]}.jpg" alt="" /><p><strong>@${c[1]}</strong> ${c[2]}</p><i class="ph-bold ph-heart"></i></li>`).join('') +
        `<li class="pv-more">View all ${d.com} comments</li>`;
      $('#pvWhen').textContent = d.when;
      pv.classList.toggle('is-video', d.fmt === 'video'); $('#pvDur').textContent = d.dur || '';
      syncLike();
      $('.pv-body', pv).scrollTop = 0;
    };
    const play = () => {
      const d = DATA[cur]; if (d.fmt !== 'video') return;
      const [m, s] = d.dur.split(':').map(Number), total = (m * 60 + s) * 1000; let t0 = Date.now();
      pv.classList.add('is-playing'); $('#pvPlay i').className = 'ph-fill ph-pause'; $('#pvPlay').setAttribute('aria-label', 'Pause video');
      clearInterval(playT);
      playT = setInterval(() => { const p = ((Date.now() - t0) % total) / total * 100; $('#pvBar span').style.width = p + '%'; }, 100);
    };
    $('#pvPlay').addEventListener('click', () => pv.classList.contains('is-playing') ? stopVideo() : play());
    $('.pv-media', pv).addEventListener('dblclick', () => setLike(cur, true));
    $('#pvLike').addEventListener('click', () => setLike(cur, !liked.has(cur)));
    const open = i => {
      lastFocus = document.activeElement; fill(i);
      pv.classList.add('is-on'); pv.setAttribute('aria-hidden', 'false'); pv.setAttribute('role', 'dialog'); document.documentElement.classList.add('pv-open');
      if (DATA[i].fmt === 'video') play();
      setTimeout(() => $('.pv-close', pv).focus(), 60);
    };
    const close = () => { stopVideo(); pv.classList.remove('is-on'); pv.setAttribute('aria-hidden', 'true'); pv.removeAttribute('role'); document.documentElement.classList.remove('pv-open'); if (lastFocus) lastFocus.focus(); };
    const step = dir => { const order = list.map(p => +p.dataset.i); const k = order.indexOf(cur); const n = order[(k + dir + order.length) % order.length]; fill(n); if (DATA[n].fmt === 'video') play(); };
    $('.pv-close', pv).addEventListener('click', close);
    $('.pv-prev', pv).addEventListener('click', () => step(-1));
    $('.pv-next', pv).addEventListener('click', () => step(1));
    pv.addEventListener('click', e => { if (e.target === pv) close(); });
    addEventListener('keydown', e => {
      if (!pv.classList.contains('is-on')) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') { const f = $$('button, a[href]', pv).filter(x => x.offsetParent !== null); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
  }

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  /* Hero entrance */
  if (window.gsap && !reduced) {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.ph-copy > *', { y: 22, opacity: 0, duration: .6, stagger: .08 })
      .from('.ph-photo, .ph-collage .hero-photo, .hero-collage', { scale: .94, opacity: 0, duration: .8 }, '<.1')
      .from('.ph-collage .hero-mini', { scale: 0, duration: .5, stagger: .1, ease: 'back.out(2)' }, '-=.5')
      .from('.hc-mini', { scale: 0, rotate: -8, duration: .55, stagger: .12, ease: 'back.out(2)' }, '-=.45')
      .from('.ph-visual .float-tag, .ph-collage .float-tag, .hc-wrap .float-tag, .ph-card', { y: 16, opacity: 0, duration: .5, stagger: .1 }, '-=.4');
    $$('.ph-visual .float-tag, .ph-collage .float-tag, .hc-wrap .float-tag').forEach((t, i) => gsap.to(t, { y: i % 2 ? 8 : -8, duration: 2.6 + i * .3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.2 }));
  }
})();
