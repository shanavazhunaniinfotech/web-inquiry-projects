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
    mnav.setAttribute('role', 'dialog');
    mnav.setAttribute('aria-label', 'Menu');
    $$('.mobile-nav > a').forEach(a => a.insertAdjacentHTML('beforeend', '<i class="ph-bold ph-caret-right"></i>'));
    // For Brands / For Community open like the desktop dropdown (Neil, 12 Dec)
    const SUBS = {
      'for-brands': [['ph-magnifying-glass', 'Tell us about your business', '#search', 'brand'], ['ph-target', 'Campaign goals', '#goals', 'brand'],
        ['ph-sparkle', 'Simulate my brand', '#content', 'brand'], ['ph-film-slate', 'Creative Studio', '#studio', 'brand'], ['ph-storefront', 'All about brands', 'brands/index.html']],
      'for-community': [['ph-users-three', 'Join the community', '#join', 'person'], ['ph-coins', 'Earnings estimator', '#earnings', 'person'],
        ['ph-hand-heart', 'Make a difference', '#difference', 'person'], ['ph-users-three', 'All about our community', 'community/index.html']]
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
    const index = () => {
      const its = items(), x = track.scrollLeft;
      let best = 0, d = Infinity;
      its.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - its[0].offsetLeft - x); if (dd < d) { d = dd; best = i; } });
      if (x + track.clientWidth >= track.scrollWidth - 4) best = its.length - 1;
      return best;
    };
    const go = i => {
      const its = items(); if (!its.length) return;
      i = (i + its.length) % its.length;
      track.scrollTo({ left: its[i].offsetLeft - its[0].offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
    };
    const update = () => {
      const on = active();
      nav.hidden = !on;
      if (!on) return;
      const i = index(), its = items();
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

  /* ---------- Live chat (demo: chips give sample replies) ---------- */
  const REPLIES = {
    'How it works': 'Brands tell us what they need and we match them with everyday people in our community, who share it with their friends, family and followers. Brands only pay for completed work.',
    'Join the community': "Joining is free and you only need 50+ followers. Sign up, connect your socials and choose the brands you'd like to share. You get paid as soon as your work is delivered.",
    'Brand questions': "Happy to help! Tell us a little about your business and what you'd like to promote, and we'll point you to the right people and content.",
  };
  const chat = document.createElement('div');
  chat.className = 'st-chat';
  chat.innerHTML = `
    <section class="chat-panel" id="stChatPanel" role="dialog" aria-label="Live chat" hidden>
      <header class="chat-head"><span class="chat-av"><i class="ph-fill ph-chat-circle-dots"></i></span><div><strong>Live chat</strong><small><i></i>We usually reply in a few minutes</small></div>
        <button type="button" class="chat-min" aria-label="Minimise chat"><i class="ph-bold ph-minus"></i></button><button type="button" class="chat-x" aria-label="Close chat"><i class="ph-bold ph-x"></i></button></header>
      <div class="chat-body" aria-live="polite"></div>
      <form class="chat-form"><input type="text" placeholder="Type your message..." aria-label="Type your message" /><button type="submit" aria-label="Send message"><i class="ph-fill ph-paper-plane-right"></i></button></form>
    </section>
    <button type="button" class="chat-fab" aria-expanded="false" aria-controls="stChatPanel"><i class="ph-fill ph-chat-circle-dots"></i><span>Live chat</span></button>`;
  document.body.appendChild(chat);
  const panel = $('.chat-panel', chat), body = $('.chat-body', chat), input = $('.chat-form input', chat), fab = $('.chat-fab', chat);
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (html, who) => { const m = document.createElement('div'); m.className = 'chat-msg chat-msg--' + who; m.innerHTML = html; body.appendChild(m); body.scrollTop = body.scrollHeight; return m; };
  const reset = () => {
    body.innerHTML = '<div class="chat-msg chat-msg--bot"><strong>Hi there 👋 How can we help?</strong><br>Ask us about Social Tap, joining, or opportunities.</div>'
      + '<div class="chat-chips">' + Object.keys(REPLIES).map(k => `<button type="button">${k}</button>`).join('') + '</div>';
  };
  const reply = text => {
    const t = add('<span class="chat-typing" aria-label="Typing"><span></span><span></span><span></span></span>', 'bot');
    setTimeout(() => { t.innerHTML = esc(text); body.scrollTop = body.scrollHeight; }, reduced ? 200 : 900);
  };
  const send = text => {
    text = text.trim(); if (!text) return;
    add(esc(text), 'me');
    reply(REPLIES[text] || "Thanks for your message! This is a demo, so nobody will reply here yet. On the live site our team would pick this up and get back to you.");
  };
  const setChat = open => {
    panel.hidden = !open; chat.classList.toggle('is-open', open); fab.setAttribute('aria-expanded', open);
    if (open) { if (!body.children.length) reset(); setTimeout(() => input.focus({ preventScroll: true }), 60); }
  };
  reset();
  fab.addEventListener('click', () => setChat(true));
  $('.chat-min', chat).addEventListener('click', () => { setChat(false); fab.focus(); });
  $('.chat-x', chat).addEventListener('click', () => { setChat(false); reset(); fab.focus(); });
  body.addEventListener('click', e => { const b = e.target.closest('.chat-chips button'); if (b) send(b.textContent); });
  $('.chat-form', chat).addEventListener('submit', e => { e.preventDefault(); send(input.value); input.value = ''; });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) setChat(false); });
  const openChat = (prefill = '') => { setChat(true); if (prefill) { input.value = prefill; input.setSelectionRange(prefill.length, prefill.length); } };
  window.STChat = { open: openChat };
  $$('[data-chat]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); openChat(el.dataset.chat || ''); }));

  $$('.steps').forEach(s => STSlider(s, { autoplay: 3500, loop: true }));
})();
