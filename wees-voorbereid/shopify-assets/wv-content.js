/* Wees Voorbereid · V2 inner pages: contact form, live shipping clock, table of contents, cart page */
(() => {
  const { $, $$, P, eur, pic, url, FREE, cut, delivery, day, pad, add } = WV;

  /* ---------- Contact form (demo: on Shopify this posts to the contact form / inbox) ---------- */
  const form = $('#ctForm');
  if (form) {
    const msg = (f, t) => { f.classList.toggle('bad', !!t); let e = $('.err', f); if (!t) { e && e.remove(); return; } if (!e) { e = document.createElement('small'); e.className = 'err'; f.append(e); } e.textContent = t; };
    const check = el => {
      const f = el.closest('.field'), v = el.value.trim();
      if (!v) return msg(f, 'Vul dit veld in.'), false;
      if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return msg(f, 'Vul een geldig e-mailadres in.'), false;
      return msg(f, ''), true;
    };
    $$('input[required],textarea[required]', form).forEach(el => el.addEventListener('blur', () => check(el)));
    form.addEventListener('submit', e => {
      const bad = $$('input[required],textarea[required]', form).filter(el => !check(el));
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
    });
    if (form.dataset.posted) {
      const name = '';
      form.closest('.form-card').innerHTML = `<div class="form-ok" role="status"><span class="w-ic"><svg viewBox="0 0 24 24"><path d="m6 12 4 4 8-8"/></svg></span><h3>Bedankt${name ? ', ' + name.replace(/[<>&"]/g, '') : ''}!</h3><p>We hebben je bericht goed ontvangen en antwoorden meestal binnen een werkdag.</p></div>`;
    }
  }

  /* ---------- Shipping page: live dispatch clock and delivery dates ---------- */
  if ($('#liveClock')) {
    const tick = () => {
      const k = cut(), d = delivery();
      $('#liveClock').textContent = k.open ? `${pad(k.h)}:${pad(k.m)}:${pad(k.s)}` : 'Morgen';
      $('#liveTxt').textContent = k.open ? 'Nog zo lang om te bestellen. Dan verzenden we je pakket vandaag nog.' : 'Nu besteld = de volgende werkdag verzonden. Voor 15:00 op een werkdag = dezelfde dag.';
      $('#etaBe').textContent = day(d.be); $('#etaNl').textContent = day(d.nl);
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- Table of contents (legal pages + blog articles) ---------- */
  const body = $('#artBody'), toc = $('#artToc');
  if (body && toc) {
    $$('h2', body).filter(h => !h.closest('.art-end')).forEach((h, i) => {
      h.id = h.id || 'deel-' + (i + 1);
      toc.insertAdjacentHTML('beforeend', `<a href="#${h.id}">${h.textContent}</a>`);
    });
  }
  const links = $$('.lg-toc nav a, #artToc a');
  if (links.length) {
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.remove('on')); const a = map.get(e.target.id); a && a.classList.add('on');
    }), { rootMargin: '-12% 0px -60% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); el && io.observe(el); });
  }

  /* ---------- Cart page ---------- */
  const lines = $('#cpLines');
  if (lines) {
    let ctry = 'be';
    const SHIP = (window.WV_DATA && WV_DATA.ship) || { be: 5.95, nl: 6.95 };
    $$('.cs-ctry button').forEach(b => b.addEventListener('click', () => {
      ctry = b.dataset.c; $$('.cs-ctry button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); draw();
    }));
    const upsell = L => {
      const has = k => L.some(l => l.k === k), pk = ['premium', 'plus', 'basis'].find(has);
      let c = [];
      if (pk === 'basis') c.push('zak');
      if (pk) c.push('batterijen', 'nooddeken');
      if (pk && pk !== 'premium') c.push('powerbank');
      if (!pk) c.push('premium');
      c.push('basis', 'radiosolar', 'ehbo', 'thermometer', 'aanstekers');
      return [...new Set(c)].filter(k => P[k] && !P[k].soldout && (!has(k) || ['basis', 'nooddeken', 'batterijen'].includes(k))).slice(0, 3);
    };
    function draw() {
      const L = WV.lines(), s = WV.sub();
      $('#cartGrid').hidden = !L.length; $('#cpEmpty').hidden = !!L.length;
      if (!L.length) return;
      lines.innerHTML = L.map(l => { const p = P[l.k] || {};
        return `<div class="cart-line"><a href="${l.url}" class="cl-pic ${p.cut ? 'cut' : ''}"><img src="${p.cut || l.img}" alt="${l.n}"></a>
          <div class="cl-info"><h3><a href="${l.url}">${l.n}</a></h3><small>${l.vt || p.d || p.cat || ''}</small><div class="qty"><button data-q="-1" data-key="${l.key}" aria-label="Minder">−</button><span>${l.q}</span><button data-q="1" data-key="${l.key}" aria-label="Meer">+</button></div><button class="rm" data-rm="${l.key}">Verwijder</button></div>
          <div class="cl-price"><b>${eur(l.line)}</b>${l.cmp > l.line ? `<s>${eur(l.cmp)}</s><em>Je bespaart ${eur(l.cmp - l.line)}</em>` : ''}</div></div>`; }).join('');
      const save = L.reduce((a, l) => a + Math.max(0, l.cmp - l.line), 0);
      const ship = s >= FREE ? 0 : SHIP[ctry];
      $('#cpSub').textContent = eur(s);
      $('#cpSave').textContent = eur(save); $('#cpSaveRow').hidden = !save;
      $('#cpShipCost').textContent = ship ? eur(ship) : 'Gratis';
      $('#cpTotal').textContent = eur(s + ship);
      $('#cpShipBar').style.width = Math.min(100, s / FREE * 100) + '%';
      $('#cpShip').classList.toggle('done', s >= FREE);
      $('#cpShipMsg').innerHTML = s >= FREE ? '✓ Je bestelling wordt <b>gratis verzonden</b>' : `Nog <b>${eur(FREE - s)}</b> tot gratis verzending`;
      const U = upsell(L);
      $('#cpUpWrap').hidden = !U.length;
      $('#cpUp').innerHTML = U.map(k => { const p = P[k];
        return `<article class="sc ${p.pack ? 'sc-pack' : ''}"><a href="${url(k)}" class="sc-img ${p.pack ? 'ph' : ''}"><img class="m" src="${pic(k)}" alt="${p.n}" loading="lazy"></a><div class="sc-body"><span class="sc-cat">${p.cat}</span><h3><a href="${url(k)}">${p.n}</a></h3><div class="sc-f"><span class="sc-p">${p.from ? '<small>vanaf</small>' : ''}${eur(p.p)}</span><button class="qadd" data-up="${k}" aria-label="${p.n} toevoegen"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>`; }).join('');
    }
    const eta = () => { const k = cut(), d = delivery(); $('#cpEta').innerHTML = k.open ? `Bestel binnen <b>${k.h}u ${pad(k.m)}m</b> · vandaag verzonden` : `Verwacht in België: <b>${day(d.be)}</b>`; };
    eta(); setInterval(eta, 30000);
    WV.onCart(draw);
    $('#cpCheckout').addEventListener('click', () => { location.href = WV.ROOT + 'checkout'; });
  }
})();
