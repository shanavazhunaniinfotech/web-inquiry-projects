/* Social Tap · shared UI: mobile drawer, footer accordion, small-screen sliders */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu: off-canvas drawer, slides in from the right ---------- */
  const burger = $('.burger'), mnav = $('.mobile-nav');
  if (burger && mnav) {
    document.body.appendChild(mnav); // escape the header's backdrop-filter so position:fixed works
    const scrim = document.createElement('div');
    scrim.className = 'mnav-scrim';
    document.body.appendChild(scrim);
    const head = document.createElement('div');
    head.className = 'mnav-head';
    const logo = $('.site-header .logo');
    if (logo) head.appendChild(logo.cloneNode(true));
    head.insertAdjacentHTML('beforeend', '<button class="icon-btn mnav-close" aria-label="Close menu"><i class="ph-bold ph-x"></i></button>');
    mnav.prepend(head);
    mnav.setAttribute('aria-label', 'Menu'); // role=dialog only while open (set in setMenu), so a closed drawer never counts as an open dialog
    $$('.mobile-nav > a').forEach(a => a.insertAdjacentHTML('beforeend', '<i class="ph-bold ph-caret-right"></i>'));
    // For Brands / For Community open like the desktop dropdown (Neil, 12 Dec)
    const SUBS = {
      'for-brands': [['ph-magnifying-glass', 'Tell us about your business', '#search', 'brand'], ['ph-target', 'Campaign goals', '#goals', 'brand'],
        ['ph-sparkle', 'Simulate my brand', '#content', 'brand'], ['ph-film-slate', 'Creative Studio', '#studio', 'brand'], ['ph-shopping-bag', 'Sell & Book', 'sales-bookings/index.html'], ['ph-storefront', 'All about brands', 'brands/index.html']],
      'for-community': [['ph-users-three', 'Join the community', '#join', 'person'], ['ph-coins', 'Earnings estimator', '#earnings', 'person'],
        ['ph-hand-heart', 'Make a difference', '#difference', 'person'], ['ph-coins', 'Sell & Book', 'sell-and-earn/index.html'], ['ph-users-three', 'All about our community', 'community/index.html']]
    };
    $$('.mobile-nav > a').forEach((a, n) => {
      const key = (a.getAttribute('href') || '').split('#')[1];
      if (!SUBS[key]) return;
      const home = a.getAttribute('href').split('#')[0];          // "index.html" or "../index.html"
      const root = home.replace(/index\.html$/, '');
      const id = 'mnav-sub-' + n;
      const g = document.createElement('div');
      g.className = 'mnav-group';
      g.innerHTML = `<button type="button" class="mnav-toggle" aria-expanded="false" aria-controls="${id}">${a.firstChild.textContent.trim()}<i class="ph-bold ph-caret-down"></i></button>` +
        `<div class="mnav-sub" id="${id}"><div>` + SUBS[key].map(([ic, t, h, mode]) =>
          `<a href="${h[0] === '#' ? home + h : root + h}"${mode ? ` data-mode-link="${mode}"` : ''}><span class="mnav-ic"><i class="ph-duotone ${ic}"></i></span>${t}</a>`).join('') + '</div></div>';
      a.replaceWith(g);
      const btn = g.firstChild;
      btn.addEventListener('click', () => {
        const open = !g.classList.contains('is-open');
        $$('.mnav-group.is-open', mnav).forEach(o => { o.classList.remove('is-open'); o.firstChild.setAttribute('aria-expanded', 'false'); });
        g.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open);
      });
    });
    const setMenu = open => {
      mnav.classList.toggle('is-open', open); scrim.classList.toggle('is-on', open);
      document.documentElement.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open); mnav.setAttribute('aria-hidden', !open);
      if (open) { mnav.setAttribute('role', 'dialog'); mnav.setAttribute('aria-modal', 'true'); } else { mnav.removeAttribute('role'); mnav.removeAttribute('aria-modal'); }
      if (open) setTimeout(() => $('.mnav-close', mnav).focus(), 50);
    };
    burger.addEventListener('click', () => setMenu(!mnav.classList.contains('is-open')));
    scrim.addEventListener('click', () => setMenu(false));
    $('.mnav-close', mnav).addEventListener('click', () => { setMenu(false); burger.focus(); });
    $$('a', mnav).forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && mnav.classList.contains('is-open')) setMenu(false); });
    matchMedia('(min-width: 1025px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
  }

  /* ---------- Footer columns: accordion on mobile ---------- */
  const sm = matchMedia('(max-width: 680px)');
  $$('.footer-col:not(.footer-news)').forEach((col, i) => {
    const h = $('h4', col); if (!h) return;
    const links = document.createElement('div');
    links.className = 'footer-links';
    links.id = 'fcol-' + i;
    $$(':scope > a', col).forEach(a => links.appendChild(a));
    col.appendChild(links);
    h.insertAdjacentHTML('beforeend', '<i class="ph-bold ph-caret-down"></i>');
    const sync = () => {
      if (sm.matches) { h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-controls', links.id); h.setAttribute('aria-expanded', col.classList.contains('is-open')); }
      else { h.removeAttribute('role'); h.removeAttribute('tabindex'); h.removeAttribute('aria-expanded'); h.removeAttribute('aria-controls'); }
    };
    const toggle = () => { if (!sm.matches) return; col.classList.toggle('is-open'); sync(); };
    h.addEventListener('click', toggle);
    h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    sm.addEventListener('change', sync); sync();
  });

  /* ---------- FAQs: open and close smoothly, one at a time (QA W-017) ---------- */
  const faqs = $$('details.faq-item');
  const faqSet = (d, open) => {
    const from = d.offsetHeight, sum = $('summary', d);
    if (d._a) d._a.cancel();
    if (open) d.open = true;
    d._want = open; d.classList.toggle('is-closing', !open);
    const done = () => { d._a = null; d.style.overflow = ''; if (!open) d.open = false; d.classList.remove('is-closing'); };
    if (reduced || !d.animate) { done(); return; }
    const to = open ? d.offsetHeight : sum.offsetHeight;
    d.style.overflow = 'hidden';
    d._a = d.animate({ height: [from + 'px', to + 'px'] }, { duration: 280, easing: 'cubic-bezier(.4, 0, .2, 1)' });
    d._a.onfinish = done;
  };
  faqs.forEach(d => {
    d._want = d.open;
    $('summary', d).addEventListener('click', e => {
      e.preventDefault();
      const open = !d._want;
      if (open) faqs.forEach(o => { if (o !== d && o._want) faqSet(o, false); });
      faqSet(d, open);
    });
  });

  /* ---------- Section spacing: light sections next to each other share one gap ---------- */
  const fixSpacing = () => {
    const secs = $$('main > section').filter(s => !s.hidden && getComputedStyle(s).display !== 'none');
    const light = s => { const c = getComputedStyle(s).backgroundColor; return c === 'rgba(0, 0, 0, 0)' || c === 'transparent' || c === 'rgb(255, 255, 255)'; };
    secs.forEach((s, i) => {
      const prev = secs[i - 1], next = secs[i + 1], me = light(s);
      s.classList.toggle('sp-t', me && !!prev && light(prev));
      s.classList.toggle('sp-b', me && !!next && light(next));
    });
  };
  fixSpacing();
  const mainEl = $('main');
  if (mainEl) new MutationObserver(fixSpacing).observe(mainEl, { attributes: true, attributeFilter: ['hidden'], subtree: true });

  /* ---------- Slider: arrows + dots (+ optional autoplay) when a track scrolls sideways ---------- */
  window.STSlider = (track, opts = {}) => {
    if (!track) return { refresh() {} };
    const nav = document.createElement('div');
    nav.className = 'sl-nav';
    nav.innerHTML = '<div class="sl-dots" role="tablist"></div><div class="sl-arrows">' +
      '<button class="sl-btn sl-prev" aria-label="Previous"><i class="ph-bold ph-arrow-left"></i></button>' +
      '<button class="sl-btn sl-next" aria-label="Next"><i class="ph-bold ph-arrow-right"></i></button></div>';
    track.after(nav);
    const dotsEl = $('.sl-dots', nav), prev = $('.sl-prev', nav), next = $('.sl-next', nav);
    const items = () => [...track.children].filter(c => c.offsetParent !== null);
    const active = () => track.scrollWidth - track.clientWidth > 4;
    // the places the row can stop at: one per card, less when several cards show at once
    const stops = () => {
      const its = items(), max = track.scrollWidth - track.clientWidth, out = [];
      its.forEach(it => { const x = Math.min(it.offsetLeft - its[0].offsetLeft, max); if (!out.length || x - out[out.length - 1] > 12) out.push(x); });
      if (out.length > 1 && max - out[out.length - 1] < 13) out[out.length - 1] = max;   // the last stop is the very end
      return out;
    };
    const index = () => {
      const x = track.scrollLeft;
      let best = 0, d = Infinity;
      stops().forEach((s, i) => { const dd = Math.abs(s - x); if (dd < d) { d = dd; best = i; } });
      return best;
    };
    const go = i => {
      const st = stops(); if (!st.length) return;
      i = (i + st.length) % st.length;
      track.scrollTo({ left: st[i], behavior: reduced ? 'auto' : 'smooth' });
    };
    const update = () => {
      const on = active();
      nav.hidden = !on;
      if (!on) return;
      const i = index(), its = stops();
      if (dotsEl.children.length !== its.length) {
        dotsEl.innerHTML = its.map((_, k) => `<button class="sl-dot" role="tab" aria-label="Slide ${k + 1}"></button>`).join('');
        [...dotsEl.children].forEach((d, k) => d.addEventListener('click', () => { go(k); pause(); }));
      }
      [...dotsEl.children].forEach((d, k) => { d.classList.toggle('is-on', k === i); d.setAttribute('aria-selected', k === i); });
      prev.disabled = !opts.loop && i === 0;
      next.disabled = !opts.loop && i === its.length - 1;
    };
    let t, rest = 0;
    const pause = () => { rest = Date.now() + 8000; };
    prev.addEventListener('click', () => { go(index() - 1); pause(); });
    next.addEventListener('click', () => { go(index() + 1); pause(); });
    ['pointerdown', 'touchstart', 'wheel', 'focusin'].forEach(ev => track.addEventListener(ev, pause, { passive: true }));
    let raf; track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(track);   // also when its tab opens
    if (opts.autoplay && !reduced) {
      let visible = false;
      new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: .4 }).observe(track);
      track.addEventListener('mouseenter', () => { rest = Infinity; });
      track.addEventListener('mouseleave', () => { rest = 0; });
      t = setInterval(() => { if (visible && active() && Date.now() > rest && !document.hidden) go(index() + 1); }, opts.autoplay);
    }
    update();
    return { refresh() { track.scrollLeft = 0; dotsEl.innerHTML = ''; update(); } };
  };

  /* ---------- Live AI chat: one shared widget for the website and dashboards (GLOBAL-FEATURES.md, G1) ---------- */
  (() => {
    if (document.documentElement.classList.contains('is-embed')) return; // shown inside a dashboard, which has its own chat
    const me = document.currentScript || $$('script').find(x => /(^|\/)ui\.js(\?|$)/.test(x.getAttribute('src') || ''));
    const c = document.createElement('script'); c.src = new URL('chat.js', me ? me.src : location.href).href; document.body.appendChild(c);
  })();

  /* ---------- Header bell: a small panel. Visitors have no account here, so it points them to log in ---------- */
  (() => {
    const me = document.currentScript || $$('script').find(x => /(^|\/)ui\.js(\?|$)/.test(x.getAttribute('src') || ''));
    const at = f => new URL(f, me ? me.src : location.href).href;
    let panel = null, owner = null;
    const close = () => { if (!panel) return; panel.remove(); panel = null; if (owner) { owner.setAttribute('aria-expanded', 'false'); owner.focus(); } owner = null; };
    $$('header .icon-btn[aria-label="Notifications"]').forEach(btn => {
      btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (panel) { const was = owner; close(); if (was === btn) return; }
        owner = btn; btn.setAttribute('aria-expanded', 'true');
        panel = document.createElement('div'); panel.className = 'st-bell'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Notifications');
        panel.style.cssText = 'position:fixed;z-index:200;width:min(320px,calc(100vw - 24px));background:#fff;border-radius:18px;box-shadow:0 18px 50px rgba(14,14,18,.18),0 0 0 1px rgba(14,14,18,.08);padding:16px;font-size:.92rem;color:#0E0E12';
        panel.innerHTML = '<b style="display:block;font-size:1rem;margin-bottom:10px">Notifications</b>'
          + '<a href="' + at('sales-bookings/index.html') + '" style="display:block;padding:10px 12px;border-radius:12px;background:#FFF0F7;color:inherit;text-decoration:none;margin-bottom:10px"><b>New: Sell &amp; Book</b><br><span style="color:#5B5B6B">Turn posts into sales and bookings.</span></a>'
          + '<p style="margin:0 0 12px;color:#5B5B6B">Log in to see updates on your campaigns, orders and payouts.</p>'
          + '<a class="btn btn--pink btn--sm" href="' + at('app/login/index.html') + '">Log in</a>';
        document.body.appendChild(panel);
        const r = btn.getBoundingClientRect(), w = panel.offsetWidth;
        panel.style.top = (r.bottom + 8) + 'px'; panel.style.left = Math.max(12, Math.min(r.right - w, innerWidth - w - 12)) + 'px';
        panel.querySelector('a').focus();
      });
    });
    document.addEventListener('click', e => { if (panel && !panel.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    addEventListener('scroll', () => { if (panel && owner) { const r = owner.getBoundingClientRect(); panel.style.top = (r.bottom + 8) + 'px'; } }, { passive: true });
  })();

  $$('.steps').forEach(s => STSlider(s, { autoplay: 3500, loop: true }));

  /* ---------- Rows of cards become sliders on tablet and phone (QA W-008 and the same requests) ---------- */
  const cardRows = () => {
    $$('.steps, .courses:not(.courses--lib)').forEach(t => t.classList.add('st-track'));
    $$('.p-steps, .results, .stories, .tracks, .ctx-tabs, .why-grid, .sb-grid:not(.sb-grid--2), .sh-grid3--slide').forEach(t => {
      if (t.dataset.track || t.children.length < 3 || (t.matches('.why-grid') && t.children.length < 5)) return;
      t.dataset.track = '1';
      t.classList.add('st-track');
      if (t.matches('.sh-grid3, .sb-grid:not(.sb-grid--4):not(.sb-grid--5)')) t.classList.add('st-track--late');   // three fit side by side on large tablets
      STSlider(t);
    });
  };
  cardRows();
  addEventListener('DOMContentLoaded', cardRows);
  addEventListener('load', cardRows);

  /* ---------- Example buttons that slide: a thin bar shows there is more (QA W-056, W-065) ---------- */
  $$('.brief-chips, .fd-pills').forEach(r => {
    const bar = () => {
      const max = r.scrollWidth - r.clientWidth, on = max > 3;
      r.classList.toggle('is-slide', on); if (!on) return;
      r.style.setProperty('--sw', (r.clientWidth / r.scrollWidth * 100).toFixed(1) + '%');
      r.style.setProperty('--sx', (r.scrollLeft / max * 100).toFixed(1) + '%');
    };
    r.addEventListener('scroll', bar, { passive: true }); addEventListener('resize', bar); addEventListener('load', bar);
    if (window.ResizeObserver) new ResizeObserver(bar).observe(r);
    bar();
  });
})();

/* "And many more!" shows the other platforms; "Show fewer" hides them again, except the ones that are picked (QA W-082) */
document.querySelectorAll('.plat-more').forEach(b => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-expanded') !== 'true', box = document.getElementById('platforms');
  box.classList.toggle('is-all', on); b.setAttribute('aria-expanded', String(on)); b.classList.toggle('is-open', on);
  b.querySelector('em').innerHTML = on ? 'Show <br />fewer' : 'And many <br />more!';
}));

/* A file must be one of the types the box asks for (QA W-092) */
window.STFile = {
  ok: (f, accept) => !accept || accept.split(',').some(a => {
    a = a.trim().toLowerCase(); const n = f.name.toLowerCase(), t = (f.type || '').toLowerCase();
    return a[0] === '.' ? n.endsWith(a) : a.endsWith('/*') ? t.startsWith(a.slice(0, -1)) : t === a;
  })
};
document.addEventListener('change', e => {
  const i = e.target; if (i.type !== 'file' || !i.accept || i.id === 'logoFile') return;   // the home page shows its own message in the box
  if ([...i.files].every(f => STFile.ok(f, i.accept))) return;
  e.stopImmediatePropagation(); i.value = '';
  const t = document.getElementById('toast'); if (!t) return;
  t.textContent = 'That file type doesn’t work here. Please choose another file.'; t.classList.add('is-on'); setTimeout(() => t.classList.remove('is-on'), 3200);
}, true);

/* ---------- Stay in the loop: messages under the form, on every page (QA W-112). Prototype: emails are kept in this browser only ---------- */
document.querySelectorAll('.news-form').forEach((form, n) => {
  const inp = form.querySelector('input'), msg = document.createElement('p'), KEY = 'st-news';
  let mem = [];
  const list = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return mem; } };
  msg.className = 'news-msg'; msg.id = 'news-msg-' + n; msg.setAttribute('role', 'status'); msg.hidden = true;
  form.after(msg); inp.setAttribute('aria-describedby', msg.id); inp.autocomplete = 'email'; inp.maxLength = 254;
  const say = (kind, icon, text) => {
    msg.hidden = !text; msg.className = 'news-msg is-' + kind; msg.innerHTML = text ? '<i class="ph-fill ' + icon + '" aria-hidden="true"></i><span></span>' : '';
    if (text) msg.lastChild.textContent = text;
    form.classList.toggle('is-err', kind === 'err');
    if (kind === 'err') { inp.setAttribute('aria-invalid', 'true'); inp.focus(); } else inp.removeAttribute('aria-invalid');
  };
  inp.addEventListener('input', () => { if (!msg.hidden) say('', '', ''); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const m = inp.value.trim().toLowerCase(), all = list();
    if (!m) return say('err', 'ph-warning-circle', 'Enter your email address.');
    if (!/^[^@\s]+@[^@\s.]+(\.[^@\s.]+)*\.[^@\s.\d]{2,}$/.test(m) || /\.\.|^\.|\.@/.test(m)) return say('err', 'ph-warning-circle', 'Enter a valid email address, like name@example.com.');
    if (all.includes(m)) return say('info', 'ph-info', 'Already subscribed. This email is on our list.');
    mem = all.concat(m); try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (err) { /* private mode */ }
    form.reset(); say('ok', 'ph-check-circle', 'Thank you! You\u2019re subscribed.');
  });
});

/* width of the page's scroll bar, measured just before a pop-up can open, so the page doesn't move behind it (QA B-281) */
(function () {
  var sbw = function () { if (!document.querySelector('.modal.is-on')) document.documentElement.style.setProperty('--sbw', Math.max(0, innerWidth - document.documentElement.clientWidth) + 'px'); };
  ['pointerdown', 'keydown'].forEach(function (t) { document.addEventListener(t, sbw, true); }); addEventListener('load', sbw); addEventListener('resize', sbw);
})();
