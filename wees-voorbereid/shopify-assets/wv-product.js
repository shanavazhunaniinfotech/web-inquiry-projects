/* Wees Voorbereid · V2 product page (one template for packs and loose products, like a Shopify product template)
   product/?p=premium | plus | basis | ehbo | radio ...   Preview the sold-out state with &demo=uitverkocht */
(() => {
  const { BASE, I, $$, P, PACKS, R, eur, pic, photo, url, FREE, add, flash, cut, delivery, day, pad, initAcc, toast } = WV;
  if (!document.querySelector('.pd') || !window.WV_PRODUCT) return;
  const $ = s => document.querySelector(s) || document.createElement('div');
  const qs = new URLSearchParams(location.search);
  let k = WV.key(window.WV_PRODUCT);
  if (!P[k]) return;
  let vid = 0; const V = () => P[k].v.find(v => v.id === vid) || P[k].v.find(v => v.a) || P[k].v[0];

  const CUT = n => pic(n);
  const ico = {
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="m6 12 4 4 8-8"/></svg>'
  };
  /* which packs contain a loose product (from the pack contents) */
  const IN = { radiosolar: ['premium'], ehbo: PACKS, powerbank: ['premium'], zaklampsolar: ['plus', 'premium'], zonnepaneel: PACKS, zak: ['plus', 'premium'], nooddeken: PACKS, survivalmes: PACKS, radio: ['basis', 'plus'], zaklamp: ['basis'], aanstekers: PACKS, powerbanksmall: ['basis', 'plus'], batterijen: ['basis', 'plus'], zakmes: [], bigsolar: [], thermometer: [], klapmes: [] };
  const NEXT = { basis: ['plus', 'Alles uit BASIS + zaklamp op zonne-energie en opbergzak'], plus: ['premium', 'De beste toestellen, voor gezinnen tot 4'], premium: ['plus', 'Alles voor kleine gezinnen, voor minder'] };

  let qty = 1; const bumps = new Set();

  /* ---------- Gallery ---------- */
  const track = $('#track');
  function slides(p) {
    if (!p.pack) return [...(p.cut ? [{ src: p.cut, alt: p.n, ct: 1 }] : []), ...p.imgs.map((u, i) => ({ src: u, alt: p.n + (i ? ' ' + (i + 1) : ''), cv: 1 }))];
    const S = [{ src: pic(k), alt: p.n + ': de doos', cv: 1 }, { col: 1 }, ...p.imgs.slice(1).map(u => ({ src: u, alt: p.n, cv: 1 }))];
    if (k === 'premium' && I.couple) S.push({ src: I.couple, alt: 'Gezin thuis met het PREMIUM noodpakket', cv: 1 });
    p.inc.filter(i => i[3] || ['radio', 'zaklamp', 'ehbo'].includes(i[0])).slice(0, 3).forEach(i => S.push({ src: CUT(i[0]), alt: `${i[1]} ${i[2]}`, ct: 1, cap: `${i[1]} · ${i[2]}` }));
    return S;
  }
  function gallery(p) {
    const S = slides(p);
    track.innerHTML = S.map((s, i) => s.col
      ? `<figure class="pd-sl pd-col"><div class="col-grid">${p.inc.map(x => `<span><img src="${CUT(x[0])}" alt="" loading="lazy"></span>`).join('')}</div><figcaption>Alles wat erin zit · ${p.inc.length} producten</figcaption></figure>`
      : `<figure class="pd-sl ${s.cv ? 'cv' : 'ct'}"><img src="${s.src}" alt="${s.alt}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} width="900" height="900">${s.cap ? `<figcaption>${s.cap}</figcaption>` : ''}</figure>`).join('');
    $('#thumbs').innerHTML = S.map((s, i) => `<button class="${i ? '' : 'on'} ${s.col ? 'tcol' : s.ct ? 'tct' : ''}" data-i="${i}" aria-label="Foto ${i + 1}">${s.col ? p.inc.slice(0, 4).map(x => `<img src="${CUT(x[0])}" alt="">`).join('') : `<img src="${s.src}" alt="">`}</button>`).join('');
    $('#dots').innerHTML = S.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
    track.scrollLeft = 0;
  }
  const go = i => { const n = track.children.length; i = (i + n) % n; track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); };
  const cur = () => Math.round(track.scrollLeft / track.clientWidth);
  track.addEventListener('scroll', () => { const i = cur(); $$('#thumbs button').forEach((b, j) => b.classList.toggle('on', i === j)); $$('#dots i').forEach((d, j) => d.classList.toggle('on', i === j)); }, { passive: true });
  $('#thumbs').addEventListener('click', e => { const b = e.target.closest('[data-i]'); b && go(+b.dataset.i); });
  $('#galPrev').addEventListener('click', () => go(cur() - 1));
  $('#galNext').addEventListener('click', () => go(cur() + 1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur() + 1); if (e.key === 'ArrowLeft') go(cur() - 1); });

  /* ---------- Buy box ---------- */
  const bumpList = p => {
    const L = [];
    if (p.pack) {
      L.push(['batterijen', 'Reservebatterijen AA/AAA', 'Voor radio en zaklamp · aanbevolen']);
      if (k === 'basis') L.push(['zak', 'Waterdichte opbergzak', 'Zit niet in BASIS · houdt alles droog']);
      L.push(['basis', k === 'basis' ? 'Tweede BASIS voor in de auto' : '+ BASIS voor in de auto', 'Compact, past in de koffer']);
    } else if (['radio', 'zaklamp'].includes(k)) L.push(['batterijen', 'Extra reservebatterijen', 'Zodat je nooit zonder zit']);
    return L.filter(([b]) => P[b] && !P[b].soldout && b !== k);
  };
  const total = () => V().p * qty + [...bumps].reduce((a, b) => a + P[b].p, 0);

  function buybox() {
    const p = P[k];
    $('#pdKick').innerHTML = p.soldout ? '<span class="tag-out">Tijdelijk uitverkocht</span>' : p.hot ? '★ Meest gekozen' : p.promo ? 'Promo' : p.pack ? p.badge : p.cat;
    $('#pdKick').className = 'pd-k' + (p.hot ? ' hot' : '');
    $('#pdName').textContent = p.n;
    $('#pdSub').textContent = p.pack ? `${p.who} · ${p.items} stuks · 72 uur zelfredzaam` : `${p.cat}${IN[k] && IN[k].length ? ' · zit ook in ' + IN[k].map(x => P[x].s).join(', ') : ''}`;
    const v = V(); $('#pdPrice').innerHTML = `<b>${eur(v.p)}</b>${v.c ? `<s>${eur(v.c)}</s><em>Je bespaart ${eur(v.c - v.p)}</em>` : ''}<span class="pd-vat">Incl. btw · ${v.p >= FREE ? 'gratis verzending' : 'gratis verzending vanaf ' + eur(FREE).replace(',00', '')}</span>`;

    const sw = $('#pdSwitch'), multi = p.v.length > 1;
    sw.hidden = !p.pack && !multi;
    if (!p.pack && multi) sw.innerHTML = `<p class="pd-lbl">${p.opt || 'Kies'}</p><div class="sw-row sw-var">${p.v.map(v => `<button role="radio" aria-checked="${v.id === V().id}" class="sw ${v.id === V().id ? 'on' : ''}" data-var="${v.id}" ${v.a ? '' : 'disabled'}><b>${v.t}</b><span>${eur(v.p)}</span></button>`).join('')}</div>`;
    if (p.pack) sw.innerHTML = `<p class="pd-lbl">Kies je pakket</p><div class="sw-row">${PACKS.map(x => { const q = P[x];
      return `<button role="radio" aria-checked="${x === k}" class="sw ${x === k ? 'on' : ''} ${q.hot ? 'hot' : ''}" data-sw="${x}">${q.hot ? '<span class="sw-tag">Meest gekozen</span>' : ''}<img src="${pic(x)}" alt=""><b>${q.s}</b><small>${q.who}</small><span>${eur(q.p)}</span></button>`; }).join('')}</div>`;

    $('#pdLead').textContent = p.lead || '';
    $('#pdHl').innerHTML = p.pack
      ? [[ico.clock, '72 uur', 'zelfredzaam'], [ico.users, p.who.replace('Gezinnen tot 4', 'Tot 4 personen'), 'samengesteld voor'], [ico.box, p.items + ' stuks', 'in één doos'], [ico.sun, 'Zonnepaneel', 'stroom zonder net']].map(([i, b, s]) => `<li>${i}<span><b>${b}</b>${s}</span></li>`).join('')
      : '';
    $('#pdHl').hidden = !p.pack;

    stock();
    $('#pdBumps').innerHTML = p.soldout ? '' : bumpList(p).map(([b, t, s]) => `<label class="bump"><input type="checkbox" data-bump="${b}" ${bumps.has(b) ? 'checked' : ''}><span class="bump-box"></span><img src="${pic(b)}" alt="" width="46" height="46"><span class="bump-t"><b>${t}</b><small>${s}</small></span><span class="bump-p">+${eur(P[b].p)}</span></label>`).join('');

    if (p.soldout) {
      const alt = p.pack ? NEXT[k] : IN[k] && IN[k].length ? [IN[k][IN[k].length - 1], 'Dit product zit er al in, samen met alles voor 72 uur'] : ['premium', 'Alles voor 72 uur in één doos'];
      $('#pdBuy').innerHTML = `<form class="pd-notify" id="notify"><label class="sr" for="nEm">E-mailadres</label><input id="nEm" type="email" placeholder="jouw@email.be" required><button class="btn btn-ink" type="submit">Mail mij als hij terug is</button></form>
        <a class="pd-alt" href="${url(alt[0])}" data-sw="${P[alt[0]].pack ? alt[0] : ''}"><img src="${pic(alt[0])}" alt=""><span><small>Niet wachten?</small><b>${P[alt[0]].n}</b><em>${alt[1]}</em></span><strong>${eur(P[alt[0]].p)}</strong></a>`;
      $('#notify').addEventListener('submit', e => { e.preventDefault(); const f = new FormData(); f.append('form_type', 'contact'); f.append('utf8', '✓'); f.append('contact[email]', $('#nEm').value); f.append('contact[body]', 'Terug op voorraad melding: ' + p.n);
        fetch(WV.ROOT + 'contact', { method: 'POST', body: f }).finally(() => { e.target.outerHTML = '<p class="pd-notified">✓ Top! We mailen je zodra hij terug op voorraad is.</p>'; }); });
    } else {
      $('#pdBuy').innerHTML = `<div class="qty pd-qty"><button data-d="-1" aria-label="Minder">−</button><span id="qtyN">${qty}</span><button data-d="1" aria-label="Meer">+</button></div><button class="btn btn-y btn-lg pd-atc" id="atc"></button>`;
    }
    price();
  }
  function stock() {
    const p = P[k], s = $('#pdStock');
    if (p.soldout) { s.innerHTML = `<p><span class="dot-out"></span><b>Tijdelijk uitverkocht.</b> Laat je e-mail achter, dan laten we het je meteen weten.</p>`; return; }
    const c = cut(), d = delivery();
    s.innerHTML = `<p><span class="live"></span><b>Op voorraad.</b> ${c.open ? `Bestel binnen <b class="y">${c.h}u ${pad(c.m)}m</b>, dan verzenden we vandaag.` : 'Nu besteld = <b>volgende werkdag</b> verzonden.'}</p>
      <div class="pd-eta"><span><i>BE</i>Verwacht <b>${day(d.be)}</b></span><span><i>NL</i>Verwacht <b>${day(d.nl)}</b></span></div>`;
  }
  function price() {
    const p = P[k], t = total();
    const atc = $('#atc'); if (atc && !atc.classList.contains('added')) atc.innerHTML = `In winkelwagen <span>· ${eur(t)}</span>`;
    const need = FREE - WV.sub() - (p.soldout ? 0 : t);
    $('#pdFree').innerHTML = p.soldout ? '' : need <= 0 ? `${ico.check}<span>Deze bestelling wordt <b>gratis verzonden</b></span>` : `<span>Voeg nog <b>${eur(need)}</b> toe voor gratis verzending</span>`;
    $('#stName').textContent = p.n; $('#stImg').src = pic(k);
    const v = V(); $('#stPrice').innerHTML = `${v.c ? `<s>${eur(v.c)}</s> ` : ''}${eur(v.p)}`;
    $('#stShip').textContent = p.soldout ? '' : cut().open ? 'Vandaag verzonden' : 'Gratis verzending vanaf ' + eur(FREE).replace(',00', '');
    $('#stBtn').innerHTML = p.soldout ? 'Mail mij bij voorraad' : `In winkelwagen<span class="st-t"> · ${eur(t)}</span>`;
  }

  $('#info').addEventListener('change', e => { const b = e.target.closest('[data-bump]'); if (!b) return; b.checked ? bumps.add(b.dataset.bump) : bumps.delete(b.dataset.bump); price(); });
  $('#info').addEventListener('click', e => {
    const d = e.target.closest('[data-d]');
    if (d) { qty = Math.max(1, Math.min(20, qty + +d.dataset.d)); $('#qtyN').textContent = qty; price(); return; }
    if (e.target.closest('#atc')) buy(e.target.closest('#atc'));
  });
  function buy(btn) {
    if (P[k].soldout) { const n = $('#nEm'); n ? (n.focus(), WV.lenis ? WV.lenis.scrollTo('#pdBuy', { offset: -140 }) : n.scrollIntoView({ block: 'center' })) : 0; return; }
    const it = [...bumps].map(b => ({ id: WV.variantOf(b).id, quantity: 1 }));
    it.push({ id: V().id, quantity: qty });
    WV.addMany(it);
    flash(btn, '✓ Toegevoegd');
  }
  $('#stBtn').addEventListener('click', function () { buy(this); });
  document.addEventListener('click', e => { const vb = e.target.closest('[data-var]'); if (vb) { vid = +vb.dataset.var; buybox(); return; } const s = e.target.closest('[data-sw]'); if (!s || !s.dataset.sw) return; e.preventDefault(); if (s.dataset.sw !== k) load(s.dataset.sw, true); });

  /* ---------- Buy-box accordions ---------- */
  function acc() {
    const p = P[k], d = delivery();
    const A = [];
    if (window.WV_DESC && k === WV.key(window.WV_PRODUCT)) A.push(['Productinformatie', `<div class="rte">${window.WV_DESC}</div>`]);
    if (p.pack) A.push(['Wat zit erin?', `<ul class="acc-list">${p.inc.map(i => `<li>${i[1]} <span>${i[2]}</span></li>`).join('')}${(p.miss || []).map(m => `<li class="x">${m}</li>`).join('')}</ul><a href="#inhoud" class="acc-link">Bekijk alles in detail</a>`]);
    A.push(['Verzending &amp; levering', `<p>Besteld op een werkdag voor 15:00 = dezelfde dag verzonden via Bpost of PostNL. Nu besteld verwachten we de levering op <b>${day(d.be)}</b> in België en <b>${day(d.nl)}</b> in Nederland. Gratis vanaf €49, anders €5,95 (BE) of €6,95 (NL). Levering kan ook naar een afhaalpunt.</p>`]);
    A.push(['Retourneren', '<p>Je hebt 14 dagen bedenktijd na ontvangst, en daarna nog 14 dagen om terug te sturen. Ongeopend en in de originele verpakking krijg je het volledige bedrag terug.</p>']);
    if (p.pack) A.push(['Onderhoud &amp; houdbaarheid', '<p>De toestellen gaan jaren mee. Controleer één keer per jaar de batterijen en laad de powerbank op. Handige gewoonte: doe het wanneer de klok verzet wordt.</p>']);
    $('#pdAcc').innerHTML = A.map(([t, b]) => `<details><summary>${t}</summary><div class="acc-b">${b}</div></details>`).join('');
  }

  /* ---------- Contents / pack offer ---------- */
  function inside() {
    const p = P[k], w = $('#inWrap');
    if (p.pack) {
      const ups = p.inc.some(i => i[3]);
      w.innerHTML = `<div class="sec-head split"><div><p class="kicker">Wat zit erin?</p><h2 class="h2">Alles in <br><em>één doos.</em></h2></div><p class="sec-p">${p.inc.length} producten, ${p.items} stuks in totaal.${ups ? ' Upgrades ten opzichte van BASIS zijn geel gemarkeerd.' : ''}</p></div>
        <div class="in-grid">${p.inc.map(([c, t, s, u]) => `<figure class="in-it ${u ? 'up' : ''}">${u ? '<span class="in-up">Upgrade</span>' : ''}<span class="in-img"><img src="${CUT(c)}" alt="${t}" loading="lazy"></span><figcaption><b>${t}</b>${s}</figcaption></figure>`).join('')}
        ${(P.zak ? p.miss || [] : []).map(() => `<figure class="in-it in-miss"><span class="in-up">Niet in BASIS</span><span class="in-img"><img src="${CUT('zak')}" alt="Waterdichte opbergzak" loading="lazy"></span><figcaption><b>Opbergzak</b>los te koop · ${eur(P.zak.p)}</figcaption><button class="btn btn-ink btn-sm" data-up="zak">+ Voeg toe</button></figure>`).join('')}</div>
        <div class="in-add"><div class="in-add-t"><b>Zelf nog toevoegen</b><p>Het pakket bevat de toestellen en hulpmiddelen. Dit leg je er zelf bij:</p></div>
          <ul><li>Water: 3 liter per persoon per dag</li><li>Houdbare voeding</li><li>Je medicatie</li><li>Contant geld &amp; kopieën van documenten</li></ul>
          <a href="${WV.ROOT}#checklist" class="btn btn-ink">Gratis 72u-checklist</a></div>`;
    } else {
      const L = (IN[k] && IN[k].length ? IN[k] : PACKS).filter(x => P[x]);
      const has = IN[k] && IN[k].length;
      w.innerHTML = `<div class="po"><div class="po-l"><p class="kicker light">Liever alles in één keer?</p><h2 class="h2">${has ? 'Dit zit ook in <br><em>onze noodpakketten.</em>' : 'Kies een compleet <br><em>noodpakket.</em>'}</h2><p class="f-p">Licht, radio, warmte, EHBO en stroom voor je gsm, samen in één doos. Klaar voor 72 uur, en vandaag nog verzonden.</p></div>
        <div class="po-r">${L.map(x => { const q = P[x]; return `<a href="${url(x)}" class="hp ${q.hot ? 'on' : ''}"><img src="${pic(x)}" alt="" loading="lazy"><span class="hp-t"><b>${q.s}${q.hot ? ' <i>Meest gekozen</i>' : ''}</b><small>${q.d}</small></span><span class="hp-p">${eur(q.p)}<s>${eur(q.c)}</s></span><span class="hp-a"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>`; }).join('')}</div></div>`;
    }
  }

  /* ---------- Compare (packs only) ---------- */
  const ROWS = [['Noodradio', 'Op batterijen', 'Op batterijen', 'Zonnepaneel + USB'], ['Zaklamp', 'Op batterijen', 'Zonnepaneel + powerbank', 'Zonnepaneel + powerbank'], ['Nooddekens', '2', '2', '4'], ['EHBO-set 280-delig', '✓', '✓', '✓'], ['Zonnepaneel met lader', '✓', '✓', '✓'], ['Aanstekers / lucifers', '2 / 60', '4 / 120', '4 / 120'], ['Survivalmes', '✓', '✓', '✓'], ['Powerbank', '2.200 mAh', '2.200 mAh', '10.000 mAh'], ['Waterdichte opbergzak', '–', '✓', '✓'], ['Voor', '1–2 personen', 'Kleine gezinnen', 'Gezinnen tot 4']];
  function compare() {
    const sec = $('#vergelijk'); sec.hidden = !P[k].pack || PACKS.length < 3; if (sec.hidden) return;
    const col = i => PACKS[i] === k ? 'f' : '';
    $('#cmpWrap').innerHTML = `<div class="sec-head center"><p class="kicker">Vergelijk</p><h2 class="h2">Welk pakket <br><em>past bij jou?</em></h2></div>
      <div class="compare pd-compare"><table><thead><tr><th></th>${PACKS.map((x, i) => `<th class="${col(i)}"><img src="${pic(x)}" alt="" loading="lazy"><b>${P[x].s}</b><span>${eur(P[x].p)}</span>${x === k ? '<em>Je bekijkt dit</em>' : `<button class="btn-txt" data-sw="${x}">Bekijk ${P[x].s}</button>`}</th>`).join('')}</tr></thead>
      <tbody>${ROWS.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map((v, i) => `<td class="${col(i)}">${v}</td>`).join('')}</tr>`).join('')}
      <tr class="tp"><td></td>${PACKS.map((x, i) => `<td class="${col(i)}">${P[x].soldout ? '<span class="tag-out">Uitverkocht</span>' : `<button class="btn ${x === k ? 'btn-y' : 'btn-line'} btn-sm" data-add="${x}">In winkelwagen</button>`}</td>`).join('')}</tr></tbody></table></div>`;
  }

  /* ---------- Reviews ---------- */
  function reviews() {
    const p = P[k], rel = r => r[3] === k ? 2 : (p.pack ? r[3] === 'pack' : r[3] === 'single') ? 1 : 0;
    const L = [...((window.WV_REVIEWS && window.WV_REVIEWS.length) ? window.WV_REVIEWS : R)].sort((a, b) => rel(b) - rel(a));
    const g = $('#rvGrid');
    g.innerHTML = L.map((r, i) => `<figure class="rc ${i === 0 ? 'dk' : ''}">${rel(r) === 2 ? '<span class="rc-tag">Over dit product</span>' : ''}<span class="stars">★★★★★</span><q>${r[0]}</q><figcaption class="rc-f"><span class="rc-a">${r[1].split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span><b>${r[1]}</b><span>${r[2]}</span></span></figcaption></figure>`).join('');
    WV.slider(g);
  }

  /* ---------- Cross-sell ---------- */
  function cross() {
    const p = P[k];
    let L = p.pack ? (k === 'basis' ? ['zak', 'batterijen', 'nooddeken', 'powerbank', 'radiosolar'] : ['batterijen', 'nooddeken', 'powerbank', 'radiosolar', 'ehbo'])
      : ['premium', ...WV.SINGLES.filter(x => P[x].cat === p.cat), 'batterijen', 'nooddeken', 'radiosolar'];
    L = [...new Set(L)].filter(x => P[x] && x !== k && !(k === 'premium' && x === 'powerbank')).slice(0, 4);
    $('#xGrid').innerHTML = L.map(x => { const q = P[x];
      return `<article class="sc ${q.pack ? 'sc-pack' : ''}"><a href="${url(x)}" class="sc-img ${q.pack ? 'ph' : ''}">${q.hot ? '<span class="sc-b sc-hot">★ Meest gekozen</span>' : q.promo ? '<span class="sc-b">Promo</span>' : ''}<img class="m" src="${pic(x)}" alt="${q.n}" loading="lazy" width="600" height="600"></a><div class="sc-body"><span class="sc-cat">${q.cat}</span><h3><a href="${url(x)}">${q.n}</a></h3><div class="sc-f"><span class="sc-p">${q.from ? '<small>vanaf</small>' : ''}${eur(q.p)}${q.c ? `<s>${eur(q.c)}</s>` : ''}</span>${q.soldout ? '' : `<button class="qadd" data-qadd="${x}" aria-label="${q.n} in winkelwagen"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>`}</div></div></article>`; }).join('');
  }

  /* ---------- FAQ + schema ---------- */
  function faq() {
    const p = P[k];
    const who = { basis: 'BASIS is samengesteld voor 1 à 2 personen. Voor een groter gezin raden we PLUS of PREMIUM aan, of een extra BASIS.', plus: 'PLUS is ideaal voor koppels en kleine gezinnen. Voor een gezin van 4 kies je beter PREMIUM, met 4 nooddekens en een grote powerbank.', premium: 'PREMIUM is samengesteld voor gezinnen tot 4 personen en bevat 4 nooddekens. Voor grotere gezinnen voeg je een BASIS of extra nooddekens toe.' };
    const F = p.pack ? [
      ...(who[k] ? [[`Voor hoeveel personen is het ${p.s} pakket?`, who[k]]] : []),
      ['Wat moet ik zelf nog toevoegen?', 'Het pakket bevat alle toestellen en hulpmiddelen. Voeg zelf nog water (3 liter per persoon per dag), houdbare voeding, je medicatie, contant geld, kopieën van documenten en reservesleutels toe. Alles staat op de gratis checklist.'],
      ['Hoe snel wordt mijn pakket geleverd?', 'Bestel je op een werkdag voor 15:00, dan verzenden we dezelfde dag. In België is het meestal de volgende werkdag bij je, in Nederland binnen 2 werkdagen.'],
      ['Hoe lang blijft een noodpakket goed?', 'De toestellen gaan jaren mee. Controleer één keer per jaar de batterijen en laad de powerbank op.'],
      ['Kan ik mijn bestelling retourneren?', 'Ja, je hebt 14 dagen bedenktijd na ontvangst en daarna nog 14 dagen om terug te sturen. Ongeopend en in de originele verpakking ontvang je het volledige bedrag terug.']
    ] : [
      ['Zit dit ook in een noodpakket?', IN[k] && IN[k].length ? `Ja, dit product zit in ${IN[k].filter(x => P[x]).map(x => P[x].s).join(', ')}. Wil je alles in één keer? Dan is een compleet pakket voordeliger.` : 'Niet standaard, maar het is een handige aanvulling op elk noodpakket.'],
      ['Hoe snel wordt het geleverd?', 'Bestel je op een werkdag voor 15:00, dan verzenden we dezelfde dag. In België is het meestal de volgende werkdag bij je, in Nederland binnen 2 werkdagen.'],
      ['Leveren jullie in Nederland?', 'Ja. Gratis vanaf €49, anders €6,95 (België €5,95). We verzenden via Bpost en PostNL en je betaalt met iDEAL, Bancontact, Visa, Mastercard of Amex.'],
      ['Kan ik retourneren?', 'Ja, je hebt 14 dagen bedenktijd na ontvangst en daarna nog 14 dagen om terug te sturen. Ongeopend en in de originele verpakking ontvang je het volledige bedrag terug.']
    ];
    $('#faqAcc').innerHTML = F.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
    const ld = $('#ld') || document.head.appendChild(Object.assign(document.createElement('script'), { id: 'ld', type: 'application/ld+json' }));
    ld.textContent = JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'Product', name: p.n, image: photo(k), description: p.lead || '', brand: { '@type': 'Brand', name: 'Wees Voorbereid' },
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: V().p.toFixed(2), availability: 'https://schema.org/' + (p.soldout ? 'OutOfStock' : 'InStock'), url: location.href } },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: F.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
    ]);
  }

  /* ---------- Load a product (also used by the pack switch, without a page reload) ---------- */
  function load(nk, user) {
    k = nk; qty = 1; vid = 0; bumps.clear();
    const p = P[k];
    document.title = `${p.n}${p.pack ? ' voor 72 uur' : ''} | Wees Voorbereid`;
    const md = document.querySelector('meta[name=description]'); if (md && p.lead) md.content = p.lead;
    $('#crumbs').innerHTML = `<a href="${WV.ROOT}">Home</a><span>/</span><a href="${WV.ROOT}collections/${p.pack ? 'noodpakketten' : (p.cat || 'all').toLowerCase()}">${p.pack ? 'Noodpakketten' : p.cat}</a><span>/</span><span aria-current="page">${p.s || p.n}</span>`;
    $('#galBadge').textContent = p.c ? `−${Math.round((1 - p.p / p.c) * 100)}%` : '';
    $('#galBadge').hidden = !p.c;
    gallery(p); buybox(); acc(); inside(); compare(); reviews(); cross(); faq();
    initAcc();
    if (user) {
      history.replaceState(null, '', url(k));
      const info = $('#info'); info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
      const top = $('.pd').offsetTop; if (scrollY > top + 200) WV.lenis ? WV.lenis.scrollTo(top - 20) : scrollTo({ top: top - 20, behavior: 'smooth' });
    }
  }

  /* ---------- Live bits ---------- */
  setInterval(() => { stock(); price(); }, 30000);
  WV.onCart(() => price());

  /* ---------- Sticky add to cart ---------- */
  const sticky = $('#pdSticky');
  new IntersectionObserver(([e]) => {
    const show = !e.isIntersecting && e.boundingClientRect.top < 0;
    sticky.classList.toggle('show', show); sticky.setAttribute('aria-hidden', !show);
  }).observe($('#pdBuy'));
  addEventListener('popstate', () => location.reload());

  load(k, false);
})();
