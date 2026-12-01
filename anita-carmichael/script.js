(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header ---------- */
  const hdr = $('.hdr');
  const mbar = $('.mbar');
  const hero = $('.hero');
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-solid', y > 24);
    if (mbar) mbar.classList.toggle('on', y > hero.offsetHeight * 0.6);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // active nav link
  const links = $$('.nav a');
  const ids = links.map(a => a.getAttribute('href').slice(1));
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });

  // mobile menu
  const burger = $('.burger'), mnav = $('#mnav');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mnav.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', mnav).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- sound-wave motif ---------- */
  const waves = $$('[data-wave]').map(p => {
    const svg = p.ownerSVGElement, vb = svg.viewBox.baseVal;
    return { p, w: vb.width, h: vb.height, alt: p.hasAttribute('data-wave-alt') };
  });
  const drawWaves = t => {
    waves.forEach(({ p, w, h, alt }) => {
      const mid = h / 2, n = 120;
      let d = '';
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * w;
        const env = Math.sin((i / n) * Math.PI); // taper at ends
        const y = mid + env * (h * 0.34) *
          (Math.sin(i * 0.22 + t * (alt ? 1.3 : 1)) * 0.6 + Math.sin(i * 0.07 - t * 0.6 + (alt ? 2 : 0)) * 0.4);
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      p.setAttribute('d', d);
    });
  };
  if (reduce) drawWaves(0);
  else { const loop = ts => { drawWaves(ts / 1400); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

  /* ---------- mini player (Spotify) ---------- */
  const bars = $('[data-bars]');
  if (bars) {
    const n = 56;
    for (let i = 0; i < n; i++) {
      const b = document.createElement('i');
      b.style.height = (18 + Math.abs(Math.sin(i * 0.5) * 60 + Math.sin(i * 1.7) * 22)) + '%';
      bars.appendChild(b);
    }
  }
  const player = $('[data-player]'), embed = $('[data-embed]'), release = $('.release');
  const playBtn = player && $('.player__play', player);
  let barTimer;
  playBtn && playBtn.addEventListener('click', () => {
    const on = playBtn.getAttribute('aria-pressed') !== 'true';
    playBtn.setAttribute('aria-pressed', on);
    release.classList.toggle('is-playing', on);
    if (on && !embed.firstChild) {
      embed.innerHTML = '<iframe title="Me & Mrs Jones on Spotify" src="https://open.spotify.com/embed/album/6oPR9eaJHCuoQCLVNt5LKQ?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>';
      embed.hidden = false;
      $('.player__note', player).textContent = 'Press play in the Spotify player below';
    }
    const items = $$('i', bars);
    clearInterval(barTimer);
    if (on && !reduce) {
      let k = 0;
      barTimer = setInterval(() => {
        k = (k + 1) % (items.length + 1);
        items.forEach((b, i) => b.classList.toggle('on', i < k));
        const s = Math.round((k / items.length) * 30);
        $('[data-time]').textContent = `0:${String(s).padStart(2, '0')} / 0:30`;
      }, 540);
    }
  });

  /* ---------- live date filter ---------- */
  const tabs = $$('.tabs [role=tab]');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    const f = t.dataset.filter;
    $$('.date').forEach(d => d.hidden = f !== 'all' && d.dataset.type !== f);
  }));
  // arrow-key support for tabs
  $('.tabs').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const i = tabs.indexOf(document.activeElement);
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    n.focus(); n.click();
  });

  /* ---------- featured video ---------- */
  const vf = $('.vframe'), vid = $('#liveVid');
  $('.vframe__play').addEventListener('click', () => {
    vf.classList.add('is-on');
    vid.controls = true;
    vid.play();
    vid.focus();
  });
  vid.addEventListener('ended', () => { vf.classList.remove('is-on'); vid.controls = false; });

  /* ---------- press carousel ---------- */
  const car = $('[data-carousel]');
  const slides = $$('.quote', car), dots = $$('.dots button', car);
  let cur = 0, timer;
  const go = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('is-on', k === cur); s.setAttribute('aria-hidden', k !== cur); });
    dots.forEach((d, k) => d.setAttribute('aria-current', k === cur));
  };
  const auto = () => { if (reduce) return; clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); };
  $('[data-prev]', car).addEventListener('click', () => { go(cur - 1); auto(); });
  $('[data-next]', car).addEventListener('click', () => { go(cur + 1); auto(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); auto(); }));
  car.addEventListener('mouseenter', () => clearInterval(timer));
  car.addEventListener('mouseleave', auto);
  car.addEventListener('focusin', () => clearInterval(timer));
  go(0); auto();

  /* ---------- toast ---------- */
  const toastEl = $('.toast');
  let tt;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 2600); };

  /* ---------- side cart ---------- */
  const P = {
    gh:  { t: 'Grooves & Hooves', f: 'CD · Latest album', p: 12.99, img: 'assets/cover-grooves-hooves.jpg' },
    lmr: { t: 'Lipstick on My Reed', f: 'CD · 2021', p: 12.99, img: 'assets/cover-lipstick.jpg' },
    sax: { t: 'Saxotronix', f: 'CD', p: 12.00, img: 'assets/cover-saxotronix.jpg' },
    dj:  { t: 'Dinner Jazz', f: 'CD', p: 12.00, img: 'assets/cover-dinner-jazz.jpg' },
    un:  { t: 'The Unadulterated', f: 'CD', p: 12.99, img: 'assets/cover-unadulterated.jpg' },
    lb:  { t: 'Unplugged: Live in Barcelona', f: 'CD · Live album', p: 12.00, img: 'assets/cover-barcelona.jpg' }
  };
  const UPS_ORDER = ['un', 'lb', 'gh', 'lmr', 'sax', 'dj'];
  const GOAL = 2, SHIP = 2.95;
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('ac-cart')) || {}; } catch (e) { cart = {}; }
  const save = () => { try { localStorage.setItem('ac-cart', JSON.stringify(cart)); } catch (e) {} };
  const gbp = n => '£' + n.toFixed(2);

  const cartEl = $('#cart'), scrim = $('.scrim');
  let lastFocus;
  const openCart = () => {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('on'));
    cartEl.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.cart__head .ibtn').focus(), 80);
  };
  const closeCart = () => {
    scrim.classList.remove('on'); setTimeout(() => scrim.hidden = true, 350);
    cartEl.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  };
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (cartEl.classList.contains('on')) closeCart(); if (!lb.hidden) closeLb(); if (!mnav.hidden) setMenu(false); }
    if (e.key === 'Tab' && cartEl.classList.contains('on')) { // focus trap
      const f = $$('button, a[href], input', cartEl).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  const render = () => {
    const keys = Object.keys(cart).filter(k => cart[k] > 0);
    const count = keys.reduce((a, k) => a + cart[k], 0);
    const sub = keys.reduce((a, k) => a + cart[k] * P[k].p, 0);
    $('[data-items]').innerHTML = keys.map(k => `
      <li class="ci">
        <img src="${P[k].img}" alt="">
        <div><strong>${P[k].t}</strong><small>${P[k].f}</small>
          <div class="qty" role="group" aria-label="Quantity of ${P[k].t}">
            <button type="button" data-dec="${k}" aria-label="Decrease quantity">−</button><span>${cart[k]}</span><button type="button" data-inc="${k}" aria-label="Increase quantity">+</button>
          </div></div>
        <div class="ci__r"><strong>${gbp(cart[k] * P[k].p)}</strong><button class="ci__rm" type="button" data-rm="${k}">Remove<span class="sr"> ${P[k].t}</span></button></div>
      </li>`).join('');
    $('[data-empty]').hidden = count > 0;

    // upsells: titles not yet in the bag
    const ups = UPS_ORDER.filter(k => !cart[k]).slice(0, 3);
    $('[data-ups]').innerHTML = ups.map(k => `
      <li class="up"><img src="${P[k].img}" alt="">
        <div><strong>${P[k].t}</strong><small>${gbp(P[k].p)} · ${P[k].f}</small></div>
        <button type="button" data-add="${k}" aria-label="Add ${P[k].t} to basket">+ Add</button></li>`).join('');
    $('.ups').hidden = !ups.length;

    // free postage goal
    const left = Math.max(0, GOAL - count);
    $('[data-goal-bar]').style.width = Math.min(100, (count / GOAL) * 100) + '%';
    $('.meter').setAttribute('aria-valuenow', Math.min(count, GOAL));
    $('[data-goal-msg]').innerHTML = count === 0 ? `Add ${GOAL} CDs for <strong>free UK postage</strong>`
      : left ? `Add <strong>${left} more CD</strong> for free UK postage`
      : `<strong>You’ve unlocked free UK postage</strong> ✦`;
    $('[data-ship]').textContent = count === 0 ? '—' : left ? gbp(SHIP) : 'Free';
    $('[data-subtotal]').textContent = gbp(sub);

    const n = $('[data-cart-count]');
    n.textContent = count; n.classList.toggle('has', count > 0);
    $('.cart-btn').setAttribute('aria-label', `Open basket, ${count} item${count === 1 ? '' : 's'}`);
    save();
  };

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'), inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-rm]');
    if (a) {
      const k = a.dataset.add; cart[k] = (cart[k] || 0) + 1; render();
      const btn = $('.cart-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
      if (!cartEl.classList.contains('on')) openCart(); else toast(`${P[k].t} added`);
    }
    if (inc) { cart[inc.dataset.inc]++; render(); }
    if (dec) { const k = dec.dataset.dec; cart[k] = Math.max(0, cart[k] - 1); if (!cart[k]) delete cart[k]; render(); }
    if (rm) { delete cart[rm.dataset.rm]; render(); }
  });
  $('[data-checkout]').addEventListener('click', () => {
    if (!Object.keys(cart).length) { toast('Your record bag is empty'); return; }
    toast('Demo: checkout connects to the live store');
  });
  render();

  /* ---------- booking form ---------- */
  const form = $('#enquiry');
  const rules = {
    name: v => v.trim().length > 1,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    type: v => !!v
  };
  const check = el => {
    const ok = rules[el.name] ? rules[el.name](el.value) : true;
    const f = el.closest('.field');
    f.classList.toggle('bad', !ok);
    el.setAttribute('aria-invalid', !ok);
    const err = $('.err', f); if (err) el.setAttribute('aria-describedby', err.id);
    return ok;
  };
  $$('input, select', form).forEach(el => el.addEventListener('blur', () => { if (rules[el.name] && el.value) check(el); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const els = $$('[name=name],[name=email],[name=type]', form);
    const bad = els.filter(el => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    const ok = $('.form__ok', form);
    ok.hidden = false;
    $('[type=submit]', form).textContent = 'Enquiry sent ✓';
    $('[type=submit]', form).disabled = true;
  });

  /* ---------- signup ---------- */
  const sf = $('#signupForm'), sm = $('[data-signup-msg]');
  sf.addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#s-email').value;
    if (!rules.email(v)) { sm.textContent = 'Please enter a valid email address.'; sm.className = 'muted center signup__msg bad'; $('#s-email').focus(); return; }
    sm.textContent = 'You’re on the list. See you in the front row ✦';
    sm.className = 'muted center signup__msg ok';
    sf.reset();
  });

  /* ---------- lightbox ---------- */
  const lb = $('.lb'), lbImg = $('img', lb);
  let lbFrom;
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; lbFrom && lbFrom.focus(); };
  $$('[data-gallery] button').forEach(b => b.addEventListener('click', () => {
    lbFrom = b; lbImg.src = b.dataset.full; lbImg.alt = $('img', b).alt;
    lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb__x').focus();
  }));
  $('.lb__x').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });

  /* ---------- grid overlay (?grid=1 or press G) ---------- */
  const toggleGrid = () => {
    const g = $('.grid-overlay');
    if (g) return g.remove();
    const o = document.createElement('div'); o.className = 'grid-overlay';
    o.innerHTML = '<div class="wrap">' + '<i></i>'.repeat(12) + '</div>';
    document.body.appendChild(o);
  };
  if (/[?&]grid=1/.test(location.search)) toggleGrid();
  document.addEventListener('keydown', e => { if (e.key.toLowerCase() === 'g' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) toggleGrid(); });

  /* ---------- GSAP reveals ---------- */
  (() => {
    if (reduce || !window.gsap || !window.ScrollTrigger) return;
    addEventListener('load', () => ScrollTrigger.refresh());
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('rv-ready');
    gsap.from('.hero__media img', { scale: 1.08, duration: 2.2, ease: 'power2.out' });
    $$('[data-rv]').forEach(el => {
      const inHero = el.closest('.hero');
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        delay: inHero ? 0.15 + [...el.parentNode.children].indexOf(el) * 0.12 : 0,
        scrollTrigger: inHero ? null : { trigger: el, start: 'top 88%', once: true }
      });
    });
    gsap.to('.release__art img', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.release', scrub: true } });
    gsap.to('.book__bg img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.book', scrub: true } });
  })();
})();
