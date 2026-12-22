/* Wees Voorbereid · V2 shop / collection page */
(() => {
  if (!document.querySelector('#grid')) return;
  const $ = s => document.querySelector(s) || document.createElement('div');
  const { BASE, I, $$, P, PACKS, SINGLES, eur, pic, photo, url, FREE, cut, pad } = WV;

  const C = {
    all: { chip: 'Alles', t: 'Alle <em>producten.</em>', d: 'Complete 72-uurs noodpakketten en losse producten om je eigen kit aan te vullen.', title: 'Shop noodpakketten & losse producten', f: () => true },
    noodpakketten: { chip: 'Noodpakketten', t: 'Noodpakketten <em>voor 72 uur.</em>', d: 'Drie complete pakketten, samengesteld in België. Je kiest enkel hoeveel comfort en extra\'s je wilt.', title: 'Noodpakket kopen voor 72 uur', f: p => p.pack },
    losse: { chip: 'Losse producten', t: 'Losse <em>producten.</em>', d: 'Heb je al iets in huis? Vul je kit aan met precies wat nog ontbreekt.', title: 'Losse noodproducten', f: p => !p.pack },
    elektronica: { chip: 'Elektronica', t: 'Elektronica <em>zonder stroom.</em>', d: 'Noodradio\'s, zaklampen, powerbanks en zonnepanelen. Licht, nieuws en een opgeladen gsm, ook als het net uitvalt.', title: 'Noodradio, zaklamp & powerbank', f: p => p.cat === 'Elektronica' },
    ehbo: { chip: 'EHBO', t: 'EHBO <em>voor thuis en onderweg.</em>', d: 'Eerste zorg bij kleine wondjes, thuis, in de auto of op reis.', title: 'EHBO-set kopen', f: p => p.cat === 'EHBO' },
    survival: { chip: 'Survival', t: 'Survival <em>&amp; warmte.</em>', d: 'Nooddekens, vuur, messen en een waterdichte zak: de basis om warm en droog te blijven.', title: 'Survival producten', f: p => p.cat === 'Survival' }
  };
  const ALL = ['premium', 'plus', 'basis', ...SINGLES].filter(k => P[k]);
  const H2C = { 'noodpakketten': 'noodpakketten', 'losse-producten': 'losse', 'elektronica': 'elektronica', 'ehbo': 'ehbo', 'survival': 'survival' };
  const C2H = { all: 'all', noodpakketten: 'noodpakketten', losse: 'losse-producten', elektronica: 'elektronica', ehbo: 'ehbo', survival: 'survival' };
  const qs = new URLSearchParams(location.search);
  const st = { c: C[qs.get('c')] ? qs.get('c') : (H2C[window.WV_COLLECTION] || 'all'), sort: qs.get('sort') || 'aanbevolen', promo: false, solar: false };

  /* ---------- Chips ---------- */
  const chips = $('#cChips');
  chips.innerHTML = Object.entries(C).map(([k, v]) => `<button role="tab" data-c="${k}">${v.chip} <span>${ALL.filter(x => v.f(P[x])).length}</span></button>`).join('');
  chips.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; st.c = b.dataset.c; draw(true); });
  $$('.sh-tog').forEach(b => b.addEventListener('click', () => { st[b.dataset.t] = !st[b.dataset.t]; draw(true); }));
  const sel = $('#sort'); sel.value = st.sort;
  sel.addEventListener('change', () => { st.sort = sel.value; draw(true); });
  $('#shReset').addEventListener('click', () => { Object.assign(st, { c: 'all', promo: false, solar: false, sort: 'aanbevolen' }); sel.value = 'aanbevolen'; draw(true); });

  /* ---------- Cards ---------- */
  const save = p => p.c ? Math.round((1 - p.p / p.c) * 100) : 0;
  function card(k, i) {
    const p = P[k], alt = p.pack ? (k === 'premium' && I.couple ? I.couple : '') : (p.cut ? photo(k) : '');
    const badge = p.soldout ? '<span class="sc-b sc-out">Tijdelijk uitverkocht</span>' : p.hot ? '<span class="sc-b sc-hot">★ Meest gekozen</span>' : p.promo ? '<span class="sc-b">Promo</span>' : p.pack ? `<span class="sc-b sc-w">${p.badge}</span>` : '';
    return `<article class="sc ${p.pack ? 'sc-pack' : ''} ${p.hot ? 'sc-hotc' : ''}" style="--i:${i}">
      <a href="${url(k)}" class="sc-img ${p.pack ? 'ph' : ''} ${alt ? 'has-alt' : ''}">${badge}${save(p) ? `<span class="sc-pct">−${save(p)}%</span>` : ''}
        <img class="m" src="${pic(k)}" alt="${p.n}" loading="${i < 4 ? 'eager' : 'lazy'}" width="600" height="600">${alt ? `<img class="a" src="${alt}" alt="" loading="lazy">` : ''}</a>
      <div class="sc-body">
        <span class="sc-cat">${p.cat}</span>
        <h3><a href="${url(k)}">${p.n}</a></h3>
        ${p.pack ? `<p class="sc-d">${p.d}</p>` : ''}
        <div class="sc-f">
          <span class="sc-p">${p.from ? '<small>vanaf</small>' : ''}${eur(p.p)}${p.c ? `<s>${eur(p.c)}</s>` : ''}</span>
          ${p.soldout ? `<a class="qadd qadd-out" href="${url(k)}" aria-label="${p.n}: mail mij bij voorraad"><svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/></svg></a>` : `<button class="qadd" data-qadd="${k}" aria-label="${p.n} in winkelwagen"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>`}
        </div>
      </div>
    </article>`;
  }
  const tileFinder = `<a href="${BASE}#keuzehulp" class="sc sc-tile sc-tile-dk"><span class="kicker light">Keuzehulp</span><b>Welk pakket<br><em>past bij jou?</em></b><span class="sc-tile-s">3 vragen · 20 seconden</span><i><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i></a>`;
  const tileShip = `<div class="sc sc-tile sc-tile-y"><span class="kicker ink">Vandaag verzonden</span><b class="sc-clock" id="tileClock">--:--</b><span class="sc-tile-s" id="tileTxt">Besteld voor 15:00 op een werkdag = dezelfde dag de deur uit.</span><span class="sc-tile-f">Gratis verzending vanaf €49 · Bpost &amp; PostNL</span></div>`;

  const tileFill = `<a href="${BASE}#checklist" class="sc sc-tile sc-tile-y sc-fill"><span class="kicker ink">Gratis</span><b>72u-<br>checklist</b><span class="sc-tile-s">Wat moet je zelf nog in huis hebben?</span></a>`;
  const tileFinderFill = `<a href="${BASE}#keuzehulp" class="sc sc-tile sc-tile-dk sc-fill"><span class="kicker light">Twijfel je?</span><b>Doe de <em>keuzehulp</em></b><span class="sc-tile-s">3 vragen · 20 seconden</span></a>`;

  /* ---------- Draw ---------- */
  const grid = $('#grid');
  function list() {
    let L = ALL.filter(k => C[st.c].f(P[k]) && (!st.promo || P[k].c) && (!st.solar || P[k].solar || P[k].pack));
    const by = { laag: (a, b) => P[a].p - P[b].p, hoog: (a, b) => P[b].p - P[a].p, korting: (a, b) => save(P[b]) - save(P[a]), naam: (a, b) => P[a].n.localeCompare(P[b].n, 'nl') }[st.sort];
    if (by) L = [...L].sort(by);
    return L;
  }
  function draw(user) {
    const L = list(), c = C[st.c];
    let h = L.map(card);
    if (st.sort === 'aanbevolen' && !st.promo && !st.solar) {
      if (L.length >= 5 && (st.c === 'all' || st.c === 'losse')) h.splice(3, 0, tileFinder);
      if (L.length >= 8) h.splice(8, 0, tileShip);
    }
    // phones show 2 columns and the tiles take a full row: fill a half-empty last row with a small helper tile
    const tiles = h.length - L.length;
    if (L.length && (L.length + tiles * 2) % 2) h.push(tiles ? tileFill : tileFinderFill);
    grid.innerHTML = h.join('');
    grid.classList.remove('in'); void grid.offsetWidth; grid.classList.add('in');
    $('#shEmpty').hidden = !!L.length;
    $('#shCount').textContent = `${L.length} ${L.length === 1 ? 'product' : 'producten'}`;
    $$('#cChips button').forEach(b => { const on = b.dataset.c === st.c; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $$('.sh-tog').forEach(b => { b.classList.toggle('on', st[b.dataset.t]); b.setAttribute('aria-pressed', st[b.dataset.t]); });
    $('#cTitle').innerHTML = c.t; $('#cDesc').textContent = c.d;
    $('#crumbC').innerHTML = st.c === 'all' ? '' : `<span>/</span>${c.chip}`;
    document.title = `${c.title} | Wees Voorbereid`;
    const q = new URLSearchParams(); if (st.c !== 'all') q.set('c', st.c); if (st.sort !== 'aanbevolen') q.set('sort', st.sort);
    q.delete('c'); history.replaceState(null, '', WV.ROOT + 'collections/' + C2H[st.c] + (q.toString() ? '?' + q : ''));
    if (user) { const top = $('#producten').offsetTop - 70; if (scrollY > top) WV.lenis ? WV.lenis.scrollTo(top, { immediate: true }) : scrollTo(0, top); }
    tick();
  }

  /* ---------- Live dispatch + free-shipping meter ---------- */
  function tick() {
    const k = cut();
    $('#meterCut').innerHTML = k.open ? `Bestel binnen <b>${k.h}u ${pad(k.m)}m</b> · vandaag verzonden` : 'Nu besteld = <b>volgende werkdag</b> verzonden';
    const tc = $('#tileClock');
    if (tc) { tc.textContent = k.open ? `${pad(k.h)}:${pad(k.m)}:${pad(k.s)}` : 'Morgen'; $('#tileTxt').textContent = k.open ? 'Nog zo lang om te bestellen voor verzending vandaag.' : 'Besteld voor 15:00 op een werkdag = dezelfde dag de deur uit.'; }
  }
  setInterval(tick, 1000);
  WV.onCart(s => {
    $('#meterBar').style.width = Math.min(100, s / FREE * 100) + '%';
    $('.sh-meter').classList.toggle('done', s >= FREE);
    $('#meterMsg').innerHTML = !s ? `Gratis verzending vanaf <b>${eur(FREE).replace(',00', '')}</b> in BE &amp; NL` : s >= FREE ? '✓ Jouw bestelling wordt <b>gratis verzonden</b>' : `Nog <b>${eur(FREE - s)}</b> tot gratis verzending`;
  });

  /* ---------- Help band: packs in one line each ---------- */
  $('#helpPacks') && ($('#helpPacks').innerHTML = WV.PACKS.map(k => { const p = P[k];
    return `<a href="${url(k)}" class="hp ${p.hot ? 'on' : ''}"><img src="${pic(k)}" alt="" loading="lazy"><span class="hp-t"><b>${p.s}${p.hot ? ' <i>Meest gekozen</i>' : ''}</b><small>${p.d}</small></span><span class="hp-p">${eur(p.p)}<s>${eur(p.c)}</s></span><span class="hp-a"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>`; }).join(''));

  /* ---------- Toolbar shadow when stuck ---------- */
  const bar = $('#shBar');
  new IntersectionObserver(([e]) => bar.classList.toggle('stuck', e.intersectionRatio < 1), { rootMargin: '-69px 0px 0px 0px', threshold: [1] }).observe(bar);

  draw(false);
})();
