/* Social Tap · Sell & Book (Neil 20 Dec): the post → landing page mock, and a builder that lets a brand
   (or a creator, for a brand they pitch) add a logo, products and services and see the page live.
   The preview is kept in this browser only (localStorage 'st-sbk'); nothing is uploaded. */
(() => {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/sellbook\.js.*$/, '');
  const IMG = f => /^(data:|https?:)/.test(f) ? f : BASE + 'img/' + f;
  const KEY = 'st-sbk';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '£' + ((+n || 0) % 1 ? (+n).toFixed(2) : (+n || 0));
  const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'yourbrand';

  const DEMO = () => ({
    name: 'Glow Studio', logo: '', color: '#E31276', creator: 'mayastyles', code: 'MAYA10', disc: 10,
    post: 'My go-to hair oil', items: [
      { t: 'product', name: 'Nourishing hair oil', price: 30, img: 'post8.jpg' },
      { t: 'service', name: 'Blow dry', price: 35, mins: 45, times: '10:00, 12:30, 15:00', img: 'p12.jpg' }
    ]
  });
  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) return s; } catch (e) { } return DEMO(); };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { toast('This browser is out of space for the preview. Try a smaller logo.'); } };
  function toast(t) {
    const el = document.getElementById('toast'); if (!el) return;
    el.textContent = t; el.classList.add('is-on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('is-on'), 2600);
  }

  /* ---------- the landing page itself (used by the page mock and the live preview) ---------- */
  function landing(s, live) {
    const items = (s.items || []).slice(0, 4);
    const mark = s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)} logo">` : '<i class="ph-fill ph-flower-lotus" aria-hidden="true"></i>';
    const kind = it => `<span class="sbk-kind">${it.t === 'service' ? 'Service' : 'Product'}</span>`;
    const card = (it, i) => {
      const img = it.img ? `<span class="sbk-pimg"><img src="${esc(IMG(it.img))}" alt="">${kind(it)}</span>` : `<span class="sbk-pimg sbk-pimg--none">${kind(it)}<i class="ph-duotone ${it.t === 'service' ? 'ph-calendar-check' : 'ph-shopping-bag'}" aria-hidden="true"></i></span>`;
      if (it.t === 'service') {
        const times = String(it.times || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 3);
        const pick = live && live.slot && live.slot[i] != null ? live.slot[i] : Math.min(1, times.length - 1);
        return `<div class="sbk-p">${img}<b class="sbk-pn">${esc(it.name || 'Your service')}</b><small class="sbk-pm">${it.mins ? esc(it.mins) + ' mins · ' : ''}${money(it.price)}</small>` +
          `<span class="sbk-times">${times.map((t, n) => `<button type="button" class="sbk-time${n === pick ? ' is-on' : ''}" data-slot="${i}:${n}" aria-pressed="${n === pick}">${esc(t)}</button>`).join('')}</span>` +
          `<button type="button" class="sbk-buy" data-act="book" data-i="${i}">Book${times[pick] ? ' ' + esc(times[pick]) : ''} <i class="ph-bold ph-arrow-right" aria-hidden="true"></i></button></div>`;
      }
      const d = +s.disc || 0, now = d ? (+it.price || 0) * (100 - d) / 100 : +it.price || 0;
      return `<div class="sbk-p">${img}<b class="sbk-pn">${esc(it.name || 'Your product')}</b>` +
        (s.code && d ? `<span class="sbk-code"><span>${esc(s.code)}</span><em><i class="ph-bold ph-check" aria-hidden="true"></i> Applied</em></span>` : '') +
        `<span class="sbk-price">${d ? `<s>${money(it.price)}</s>` : ''}<b>${money(Math.round(now * 100) / 100)}</b></span>` +
        `<button type="button" class="sbk-buy" data-act="buy" data-i="${i}">Buy now <i class="ph-bold ph-arrow-right" aria-hidden="true"></i></button></div>`;
    };
    const svc = items.some(it => it.t === 'service');
    return `<div class="sbk-browser" style="--bc:${esc(s.color || '#E31276')}"><div class="sbk-bar"><span class="sbk-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sbk-url"><i class="ph-bold ph-lock-simple" aria-hidden="true"></i>socialtap.com/${esc(slug(s.creator))}/${esc(slug(s.name))}</span></div>` +
      `<div class="sbk-page"><div class="sbk-brand"><span class="sbk-logo">${mark}</span><b>${esc(s.name || 'Your brand')}</b></div>` +
      `<div class="sbk-grid sbk-grid--${Math.max(1, items.length)}">${items.map(card).join('') || '<p class="sbk-empty">Add a product or service to see it here.</p>'}</div>` +
      (svc ? '<a class="sbk-manage" href="' + BASE + 'shop/manage-booking/index.html">Manage booking</a>' : '') + '</div></div>';
  }
  function post(s) {
    const p = (s.items || [])[0];
    return `<figure class="sbk-post"><img src="${esc(IMG('hp2-main.jpg'))}" alt="A creator holding the product in her post">` +
      `<span class="sbk-who"><img src="${esc(IMG('hp2-main.jpg'))}" alt="">@${esc(slug(s.creator))}</span><span class="sbk-ad">Ad</span>` +
      `<figcaption><b>${esc(s.post || (p ? 'My go-to ' + p.name : 'My favourite find'))}</b>${s.code && s.disc ? `<small>Save ${esc(s.disc)}% with ${esc(s.code)}</small>` : ''}<span class="sbk-shop"><i class="ph-bold ph-link" aria-hidden="true"></i>Shop or book</span></figcaption></figure>`;
  }
  function mock(el) {
    const s = load();
    el.innerHTML = `<div class="sbk-mock">${post(s)}<svg class="sbk-arrow" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 30 C20 34 36 26 52 12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M40 10 L54 10 L50 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>${landing(s)}</div>`;
    wire(el, s);
  }
  // clicks inside a landing page behave like the real thing, as a demo
  function wire(root, s, live) {
    root.onclick = e => {
      const t = e.target.closest('[data-slot],[data-act]'); if (!t) return;
      if (t.dataset.slot) {
        const [i, n] = t.dataset.slot.split(':').map(Number); live = live || { slot: {} }; live.slot = live.slot || {}; live.slot[i] = n;
        const box = t.closest('.sbk-browser'); box.outerHTML = landing(s, live); return;
      }
      const it = s.items[+t.dataset.i] || {};
checkout(s, it, t.dataset.act === 'book' ? (t.textContent.match(/\d{1,2}[:.]\d{2}/) || [''])[0] : '', t);
    };
  }

  /* ---------- the checkout a customer sees: details, promo code, total, then a confirmation (QA W-146). Demo only: nothing is charged or sent ---------- */
  function checkout(s, it, time, back) {
    const svc = it.t === 'service', price = +it.price || 0, code = String(s.code || '').trim().toUpperCase(), d = +s.disc || 0;
    const box = document.createElement('div'); box.className = 'sbk-modal sbk-co is-on'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'sbk-co-h');
    let q = 1, on = !svc && !!code && d > 0, typed = on ? code : '', note = '', bad = false;
    const nested = document.documentElement.classList.contains('sbk-lock'), who = { name: '', email: '' };
    const two = n => '£' + n.toFixed(2);
    const sum = () => { const sub = Math.round(price * q * 100) / 100, off = on ? Math.round(sub * d) / 100 : 0; return { sub, off, total: sub - off }; };
    const pic = it.img ? `<span class="sbk-pimg"><img src="${esc(IMG(it.img))}" alt=""></span>` : `<span class="sbk-pimg sbk-pimg--none"><i class="ph-duotone ${svc ? 'ph-calendar-check' : 'ph-shopping-bag'}" aria-hidden="true"></i></span>`;
    const draw = focus => {
      const t = sum();
      box.innerHTML = `<form class="sbk-cobox" novalidate><div class="sbk-cohead"><div><h2 id="sbk-co-h">${svc ? 'Book your appointment' : 'Checkout'}</h2><p>${esc(s.name || 'Your brand')}</p></div><button type="button" class="icon-btn" data-c="x" aria-label="Close checkout"><i class="ph-bold ph-x"></i></button></div>` +
        `<div class="sbk-coitem">${pic}<div><b>${esc(it.name || (svc ? 'Your service' : 'Your product'))}</b><small>${svc ? [it.mins ? esc(it.mins) + ' mins' : '', time ? 'Tomorrow, ' + esc(time) : ''].filter(Boolean).join(' · ') : two(price) + ' each'}</small></div>` +
        (svc ? '' : `<span class="sbk-qty"><button type="button" data-c="less" aria-label="One less"${q < 2 ? ' disabled' : ''}><i class="ph-bold ph-minus"></i></button><span aria-live="polite">${q}</span><button type="button" data-c="more" aria-label="One more"${q > 8 ? ' disabled' : ''}><i class="ph-bold ph-plus"></i></button></span>`) + '</div>' +
        `<div class="sbk-two"><label>Full name<input class="sbk-in" name="name" autocomplete="off" maxlength="60" value="${esc(who.name)}"></label><label>Email<input class="sbk-in" name="email" type="email" autocomplete="off" maxlength="80" value="${esc(who.email)}"></label></div>` +
        `<div class="sbk-promo"><label>Promo code<input class="sbk-in" name="promo" autocomplete="off" maxlength="14" value="${esc(typed)}"${on ? ' readonly' : ''}${bad ? ' aria-invalid="true"' : ''} aria-describedby="sbk-co-m"></label><button type="button" class="btn btn--ghost btn--sm" data-c="promo">${on ? 'Remove' : 'Apply'}</button></div>` +
        `<p class="sbk-comsg ${on ? 'is-ok' : 'is-bad'}" id="sbk-co-m" role="status"${on || note ? '' : ' hidden'}>${on ? esc(code) + ' applied: ' + d + '% off' : esc(note)}</p>` +
        `<dl class="sbk-cosum"><div><dt>Subtotal</dt><dd>${two(t.sub)}</dd></div>${t.off ? `<div><dt>Discount</dt><dd>−${two(t.off)}</dd></div>` : ''}${svc ? '' : '<div><dt>Delivery</dt><dd>Free</dd></div>'}<div class="is-total"><dt>Total</dt><dd>${two(t.total)}</dd></div></dl>` +
        `<p class="sbk-copay"><i class="ph-duotone ph-shield-check" aria-hidden="true"></i><span>This is a demo. No card is needed and nothing is charged.</span></p>` +
        `<button type="submit" class="btn btn--pink btn--md btn--block">${svc ? 'Book now' : 'Buy now'} · ${two(t.total)}</button></form>`;
      const f = focus && box.querySelector(focus); if (f) f.focus();
    };
    const close = () => { box.remove(); if (!nested) document.documentElement.classList.remove('sbk-lock'); document.removeEventListener('keydown', key, true); if (back && back.isConnected) back.focus(); };
    const key = e => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      if (e.key === 'Tab') { e.stopPropagation(); const f = [...box.querySelectorAll('button:not(:disabled),input,a[href]')], a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    };
    const promo = () => {
      if (on) { on = false; typed = ''; note = ''; bad = false; return draw('[name="promo"]'); }
      typed = box.querySelector('[name="promo"]').value.trim().toUpperCase(); on = !!code && d > 0 && typed === code; bad = !on;
      note = on ? '' : !typed ? 'Type a code first.' : "That code doesn't work here." + (code && d ? ' In this demo, try ' + code + '.' : ''); draw(on ? '[data-c="promo"]' : '[name="promo"]');
    };
    box.addEventListener('input', e => { if (e.target.name in who) who[e.target.name] = e.target.value; if (e.target.name === 'promo') typed = e.target.value; const er = e.target.parentNode.querySelector('.sbk-coerr'); if (er) { er.remove(); e.target.removeAttribute('aria-invalid'); } });
    box.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.name === 'promo') { e.preventDefault(); if (!on) promo(); } });
    box.addEventListener('click', e => {
      if (e.target === box) return close();
      const c = e.target.closest('[data-c]'); if (!c) return;
      if (c.dataset.c === 'x') close();
      if (c.dataset.c === 'less' && q > 1) { q--; draw(q > 1 ? '[data-c="less"]' : '[data-c="more"]'); }
      if (c.dataset.c === 'more' && q < 9) { q++; draw(q < 9 ? '[data-c="more"]' : '[data-c="less"]'); }
      if (c.dataset.c === 'promo') promo();
    });
    box.addEventListener('submit', e => {
      e.preventDefault(); let first;
      [['name', who.name.trim().length > 1, 'Enter your name'], ['email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(who.email.trim()), 'Enter an email like sarah@example.com']].forEach(([n, good, m]) => {
        const el = box.querySelector(`[name="${n}"]`), old = el.parentNode.querySelector('.sbk-coerr'); if (old) old.remove(); el.toggleAttribute('aria-invalid', false);
        if (!good) { el.setAttribute('aria-invalid', 'true'); el.insertAdjacentHTML('afterend', `<span class="sbk-coerr" role="alert">${m}</span>`); first = first || el; }
      });
      if (first) return first.focus();
      const t = sum();
      box.innerHTML = `<div class="sbk-cobox"><div class="sbk-codone"><i class="ph-duotone ph-check-circle" aria-hidden="true"></i></div><div class="sbk-cohead" style="justify-content:center;text-align:center"><div><h2 id="sbk-co-h">${svc ? "You're booked" : 'Order confirmed'}</h2><p>Thank you, ${esc(who.name.trim().split(' ')[0])}. This is where your customer sees that it worked.</p></div></div>` +
        `<dl class="sbk-cosum"><div><dt>${svc ? 'Service' : 'Product'}</dt><dd>${esc(it.name)}${svc ? '' : ' × ' + q}</dd></div>${svc && time ? `<div><dt>When</dt><dd>Tomorrow, ${esc(time)}</dd></div>` : ''}${t.off ? `<div><dt>Code</dt><dd>${esc(code)}</dd></div>` : ''}<div class="is-total"><dt>Total</dt><dd>${two(t.total)}</dd></div></dl>` +
        `<p class="sbk-copay"><i class="ph-duotone ph-chart-line-up" aria-hidden="true"></i><span>The brand sees this ${svc ? 'booking' : 'sale'} and which post it came from. Demo only: nothing was charged.</span></p>` +
        `<div class="sbk-cobtns"><button type="button" class="btn btn--pink btn--md btn--block" data-c="x">Done</button>${svc ? `<a class="btn btn--ghost btn--md btn--block" href="${BASE}shop/manage-booking/index.html">Manage booking</a>` : ''}</div></div>`;
      box.querySelector('[data-c="x"]').focus();
    });
    document.body.appendChild(box); document.documentElement.classList.add('sbk-lock'); document.addEventListener('keydown', key, true); draw('[name="name"]');
  }

  /* ---------- the builder ---------- */
  let dlg;
  function open(role) {
    const s = load(), creator = role === 'creator';
    if (!dlg) { dlg = document.createElement('div'); dlg.className = 'sbk-modal'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-labelledby', 'sbk-h'); document.body.appendChild(dlg); }
    const back = document.activeElement;
    const row = (it, i) => `<fieldset class="sbk-item" data-i="${i}"><legend><span class="sbk-tag sbk-tag--${it.t}">${it.t === 'service' ? '<i class="ph-duotone ph-calendar-check"></i> Service' : '<i class="ph-duotone ph-shopping-bag"></i> Product'}</span></legend>` +
      `<label>Name<input class="sbk-in" data-k="name" value="${esc(it.name)}" maxlength="40" required></label>` +
      `<label class="sbk-half">Price (£)<input class="sbk-in" data-k="price" type="number" min="0" step="0.5" value="${esc(it.price)}"></label>` +
      (it.t === 'service' ? `<label class="sbk-half">Minutes<input class="sbk-in" data-k="mins" type="number" min="5" step="5" value="${esc(it.mins || '')}"></label><label>Times customers can pick<input class="sbk-in" data-k="times" value="${esc(it.times || '')}" placeholder="10:00, 12:30, 15:00"></label>` : '') +
      `<span class="sbk-row"><label class="btn btn--ghost btn--sm sbk-file"><i class="ph-duotone ph-image"></i> ${it.img ? 'Change photo' : 'Add a photo'}<input type="file" accept="image/*" data-pimg="${i}" class="sr-only"></label><button type="button" class="link sbk-del" data-del="${i}">Remove</button></span></fieldset>`;
    const FOOT = c => `<div class="${c}"><button type="button" class="btn btn--ghost" data-do="reset">Start again</button><button type="button" class="btn btn--pink" data-do="save">${creator ? 'Save preview' : 'Use this preview'} <i class="ph-bold ph-arrow-right"></i></button></div>`;
    const draw = () => {
      dlg.innerHTML = `<div class="sbk-sheet"><div class="sbk-side"><div class="sbk-head"><span class="eyebrow">${creator ? 'Show brands what you can create' : 'See your brand on this page'}</span><h2 class="display-sm" id="sbk-h">${creator ? 'Create a <em>preview</em>' : 'Preview my <em>landing page</em>'}</h2><p class="muted">${creator ? "Add the brand's logo, products or services, then share the preview with your proposal." : 'Upload your logo and add your products or services. The preview updates as you type.'}</p></div>` +
        `<form class="sbk-form" novalidate><label class="sbk-logo-in"><span class="sbk-logo">${s.logo ? `<img src="${esc(s.logo)}" alt="">` : '<i class="ph-duotone ph-upload-simple"></i>'}</span><span><b>${s.logo ? 'Change logo' : 'Upload logo'}</b><small>PNG, JPG or SVG. It stays in this browser.</small></span><input type="file" accept="image/*" id="sbk-logo" class="sr-only"></label>` +
        (s.logo ? '<button type="button" class="link sbk-nologo" id="sbk-nologo">Remove logo</button>' : '') +
        `<label>${creator ? "Brand's name" : 'Business name'}<input class="sbk-in" data-g="name" value="${esc(s.name)}" maxlength="30"></label>` +
        `<span class="sbk-row"><label class="sbk-half">Brand colour<input type="color" data-g="color" value="${esc(s.color || '#E31276')}"></label><label class="sbk-half">${creator ? 'Your handle' : "Creator's handle"}<input class="sbk-in" data-g="creator" value="${esc(s.creator)}" maxlength="20"></label></span>` +
        `<span class="sbk-row"><label class="sbk-half">Discount code<input class="sbk-in" data-g="code" value="${esc(s.code)}" maxlength="14"></label><label class="sbk-half">Discount %<input class="sbk-in" data-g="disc" type="number" min="0" max="90" value="${esc(s.disc)}"></label></span>` +
        `<div class="sbk-items">${s.items.map(row).join('')}</div>` +
        `<span class="sbk-row sbk-adds">${s.items.length < 4 ? '<button type="button" class="btn btn--ghost btn--sm" data-add="product"><i class="ph-bold ph-plus"></i> Add a product</button><button type="button" class="btn btn--ghost btn--sm" data-add="service"><i class="ph-bold ph-plus"></i> Add a service</button>' : '<small class="muted">Up to 4 on a preview.</small>'}</span>` +
        `<p class="sbk-err" id="sbk-err" role="alert" hidden></p></form>` + FOOT('sbk-foot sbk-foot-m') + '</div>' +
        `<div class="sbk-live"><span class="sbk-live-l"><i class="ph-fill ph-circle" aria-hidden="true"></i> Live preview</span><div id="sbk-prev"></div>` +
        FOOT('sbk-foot') + '</div>' +
        `<button type="button" class="icon-btn sbk-x" aria-label="Close preview"><i class="ph-bold ph-x"></i></button></div>`;
      paint();
    };
    const paint = () => { const p = dlg.querySelector('#sbk-prev'); p.innerHTML = post(s) + landing(s); wire(p, s); };
    const small = (file, max, cb) => {
      if (!file || !/^image\//.test(file.type)) { err('Please choose an image file.'); return; }
      const r = new FileReader();
      r.onload = () => {
        if (file.type === 'image/svg+xml') { cb(r.result); return; }
        const im = new Image(); im.onload = () => {
          const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          cb(c.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', .85));
        }; im.onerror = () => err("That image couldn't be read. Try another."); im.src = r.result;
      };
      r.readAsDataURL(file);
    };
    const err = t => { const e = dlg.querySelector('#sbk-err'); e.textContent = t; e.hidden = !t; };
    const close = () => { dlg.classList.remove('is-on'); document.documentElement.classList.remove('sbk-lock'); document.removeEventListener('keydown', key); if (back && back.focus) back.focus(); };
    const key = e => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { const f = [...dlg.querySelectorAll('button,input,a[href]')].filter(x => x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    };
    dlg.oninput = e => {
      const t = e.target;
      if (t.dataset.g) { s[t.dataset.g] = t.type === 'number' ? Math.max(0, Math.min(90, +t.value || 0)) : t.value; paint(); }
      else if (t.dataset.k) { s.items[+t.closest('.sbk-item').dataset.i][t.dataset.k] = t.value; paint(); }
    };
    dlg.onchange = e => {
      const t = e.target;
      if (t.id === 'sbk-logo') small(t.files[0], 240, d => { s.logo = d; err(''); draw(); dlg.querySelector('#sbk-logo').parentNode.focus(); });
      if (t.dataset.pimg != null) small(t.files[0], 480, d => { s.items[+t.dataset.pimg].img = d; err(''); draw(); });
    };
    dlg.onclick = e => {
      const t = e.target;
      if (t === dlg || t.closest('.sbk-x')) return close();
      const add = t.closest('[data-add]'), del = t.closest('[data-del]');
      if (add) { s.items.push(add.dataset.add === 'service' ? { t: 'service', name: '', price: 35, mins: 45, times: '10:00, 12:30, 15:00' } : { t: 'product', name: '', price: 20 }); draw(); const ins = dlg.querySelectorAll('.sbk-item [data-k="name"]'); ins[ins.length - 1].focus(); return; }
      if (del) { s.items.splice(+del.dataset.del, 1); draw(); return; }
      if (t.closest('#sbk-nologo')) { s.logo = ''; draw(); return; }
      if (t.closest('[data-do="reset"]')) { Object.assign(s, DEMO(), { name: '', logo: '', items: [{ t: 'product', name: '', price: 20 }] }); draw(); return; }
      if (t.closest('[data-do="save"]')) {
        if (!String(s.name).trim()) { err(creator ? "Add the brand's name." : 'Add your business name.'); dlg.querySelector('[data-g="name"]').focus(); return; }
        const blank = s.items.findIndex(it => !String(it.name || '').trim());
        if (!s.items.length) { err('Add at least one product or service.'); return; }
        if (blank > -1) { err('Give every product and service a name.'); dlg.querySelectorAll('.sbk-item [data-k="name"]')[blank].focus(); return; }
        save(s); document.querySelectorAll('[data-sbk="mock"]').forEach(mock); close();
        toast(creator ? 'Preview saved. Add it to a proposal from your dashboard.' : 'Preview saved. Your page above now shows your brand.');
        document.querySelectorAll('[data-sbk-next]').forEach(n => { n.hidden = false; });
      }
    };
    draw();
    dlg.classList.add('is-on'); document.documentElement.classList.add('sbk-lock');
    document.addEventListener('keydown', key);
    setTimeout(() => { const f = dlg.querySelector('#sbk-logo'); (f && f.parentNode || dlg.querySelector('.sbk-x')).focus(); }, 30);
  }

  document.querySelectorAll('[data-sbk="mock"]').forEach(mock);
  document.addEventListener('click', e => { const b = e.target.closest('[data-sbk-open]'); if (b) { e.preventDefault(); open(b.dataset.sbkOpen); } });
  if (/[#&]preview\b/.test(location.hash)) { const b = document.querySelector('[data-sbk-open]'); if (b) open(b.dataset.sbkOpen); }
  window.STSBK = { open, load, landing };
})();
