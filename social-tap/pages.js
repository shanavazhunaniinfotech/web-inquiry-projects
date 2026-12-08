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

  /* Content type filter */
  $$('.ct-filter .seg-btn').forEach(b => b.addEventListener('click', () => {
    $$('.ct-filter .seg-btn').forEach(x => x.classList.toggle('is-active', x === b));
    const f = b.dataset.filter;
    $$('.ct').forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.effort !== f));
  }));

  /* Course library (training): search, category, saved, pagination + favourite hearts kept in localStorage */
  const FAV_KEY = 'st-fav-courses';
  const favs = new Set((() => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; } })());
  const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch (e) { /* private mode */ } };
  $$('.lib').forEach(lib => {
    const PER = 6;
    const cards = $$('.course', lib), q = $('.lib-search input', lib), cat = $('.lib-cat select', lib);
    const savedBtn = $('.lib-saved', lib), countEl = $('.lib-count', lib), pagesEl = $('.lib-pages', lib), empty = $('.lib-empty', lib);
    let page = 1, onlySaved = false;
    cards.forEach(c => { c._text = c.textContent.toLowerCase(); });
    const syncHearts = () => {
      cards.forEach(c => { const on = favs.has(c.dataset.id), b = $('.course-fav', c); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); $('i', b).className = (on ? 'ph-fill' : 'ph-bold') + ' ph-heart'; });
      countEl.textContent = cards.filter(c => favs.has(c.dataset.id)).length;
    };
    const render = (scroll) => {
      const term = q.value.trim().toLowerCase(), c = cat.value;
      const match = cards.filter(el => (!term || el._text.includes(term)) && (!c || el.dataset.cat === c) && (!onlySaved || favs.has(el.dataset.id)));
      const pages = Math.max(1, Math.ceil(match.length / PER));
      page = Math.min(page, pages);
      cards.forEach(el => { el.hidden = true; });
      match.slice((page - 1) * PER, page * PER).forEach(el => { el.hidden = false; });
      empty.hidden = match.length > 0;
      $('p', empty).innerHTML = onlySaved && !term && !c ? '<strong>No saved courses yet.</strong> Tap the heart on any course to save it here.' : '<strong>No courses found.</strong> Try another word or category.';
      // Previous · 1 2 3 … n · Next
      let nums = [];
      for (let i = 1; i <= pages; i++) if (pages <= 6 || i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
      pagesEl.hidden = pages < 2;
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
    q.addEventListener('input', () => { page = 1; render(); });
    cat.addEventListener('change', () => { page = 1; cat.parentElement.classList.toggle('is-set', !!cat.value); render(); });
    savedBtn.addEventListener('click', () => { onlySaved = !onlySaved; savedBtn.classList.toggle('is-on', onlySaved); savedBtn.setAttribute('aria-pressed', onlySaved); page = 1; render(); });
    $('.lib-reset', lib).addEventListener('click', () => { q.value = ''; cat.value = ''; cat.parentElement.classList.remove('is-set'); onlySaved = false; savedBtn.classList.remove('is-on'); savedBtn.setAttribute('aria-pressed', false); page = 1; render(); });
    cards.forEach(c => $('.course-fav', c).addEventListener('click', () => {
      const id = c.dataset.id, on = !favs.has(id);
      on ? favs.add(id) : favs.delete(id); saveFavs(); syncHearts();
      const b = $('.course-fav', c); b.classList.remove('is-pop'); void b.offsetWidth; if (on) b.classList.add('is-pop');
      toast(on ? 'Saved to your favourites' : 'Removed from your favourites');
      if (onlySaved) render();
    }));
    syncHearts(); render();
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
      pv.classList.add('is-on'); pv.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('pv-open');
      if (DATA[i].fmt === 'video') play();
      setTimeout(() => $('.pv-close', pv).focus(), 60);
    };
    const close = () => { stopVideo(); pv.classList.remove('is-on'); pv.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('pv-open'); if (lastFocus) lastFocus.focus(); };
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
      .from('.ph-photo, .ph-collage .hero-photo', { scale: .94, opacity: 0, duration: .8 }, '<.1')
      .from('.ph-collage .hero-mini', { scale: 0, duration: .5, stagger: .1, ease: 'back.out(2)' }, '-=.5')
      .from('.ph-visual .float-tag, .ph-collage .float-tag, .ph-card', { y: 16, opacity: 0, duration: .5, stagger: .1 }, '-=.4');
    $$('.ph-visual .float-tag, .ph-collage .float-tag').forEach((t, i) => gsap.to(t, { y: i % 2 ? 8 : -8, duration: 2.6 + i * .3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.2 }));
  }
})();
