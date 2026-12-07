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
  const burger = $('.burger'), mnav = $('.mobile-nav');
  const setMenu = open => {
    mnav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); mnav.setAttribute('aria-hidden', !open);
    burger.innerHTML = open ? '<i class="ph-bold ph-x"></i>' : '<i class="ph-bold ph-list"></i>';
  };
  burger.addEventListener('click', () => setMenu(!mnav.classList.contains('is-open')));
  $$('.mobile-nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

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
