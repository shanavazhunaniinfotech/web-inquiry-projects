/* FinePS — inner pages (shop, categories, product, industries, bulk quote, contact, cart) */
(function () {
  'use strict';
  const FPS = window.FPS; const B = FPS.B;
  const { $, $$, esc, money, icon, im, fmtSize, fmtLen, fmtYd, num, short, ILL, visual, MK, netInfo, ftLen, dotsCount, LINE_ORDER, INDS, ut, toast, openQuote, slug, CATS, FAMINFO, PRODUCTS, PBY, purl, pItems, pFrom, imgFor, BY } = FPS;
  const page = document.body.dataset.page, key = document.body.dataset.key;
  const params = new URLSearchParams(location.search);
  const ORDER = ['masking', ...LINE_ORDER];

  /* ---------- shared bits ---------- */
  const crumbs = list => `<nav class="crumbs" aria-label="Breadcrumb"><a href="${B || './'}">Home</a>${list.map(([n, h]) => `${icon('chev', 'ic cr')}${h ? `<a href="${h}">${n}</a>` : `<span aria-current="page">${n}</span>`}`).join('')}</nav>`;
  const bulkBox = (name) => `<aside class="bulk" aria-label="Bulk orders"><span class="bulk__ic">${icon('chat')}</span><p><b>Need a larger quantity?</b> We offer deeper pricing on bulk, corporate and government orders. <button class="bulk__a" data-quote="${esc(name || '')}">Request a quote</button> and we'll get right back to you.</p></aside>`;
  const lineName = k => (CATS[k] || {}).n || '';
  function gcard(p) {
    const items = pItems(p), sizes = [...new Set(items.map(x => x.s).filter(Boolean))];
    const inStock = !p.soon && items.some(x => x.a);
    const cm = FPS.comingFor(p);
    const badge = p.soon && cm.length ? '<span class="new">Arriving soon</span>' : p.soon ? '<span class="req-b">On request</span>' : inStock ? '<span class="gc__in">In stock</span>' : '<span class="req-b">Contact us</span>';
    return `<article class="gc" data-soon="${p.soon ? 1 : 0}"><a class="gc__m" href="${purl(p.id)}">${badge}${visual(p)}</a><div class="gc__b"><small>${lineName(p.line)}</small><h3><a href="${purl(p.id)}">${p.n}</a></h3>
      ${MK[p.id] && MK[p.id].temp ? `<p class="gc__sp">${icon('thermo')}${MK[p.id].temp.replace(/ for .*$/, '')}${MK[p.id].adh ? ' · ' + MK[p.id].adh : ''}</p>` : ''}<p>${FPS.PSIZES[p.id] ? FPS.PSIZES[p.id].rows.length + ' sizes · part numbers listed' : p.soon && cm.length ? cm.length + ' sizes coming · ' + cm.map(i => fmtSize(i.s)).join(', ') : p.soon ? (p.opts ? p.opts + ' · ' : '') + 'Sizes in inches or mm on request' : (sizes.length > 1 ? sizes.length + ' sizes' : items.length > 1 ? items.length + ' options' : 'Single item') + (p.line === 'masking' ? ' · single roll' : '')}</p>
      <div class="gc__f"><b>${p.soon ? 'Quote' : (sizes.length > 1 || items.length > 1 ? '<small>from</small> ' : '') + money(pFrom(p))}</b>${p.soon ? `<button class="add add--q" data-quote="${esc(p.n)}" data-vis="${p.img || p.ill}" data-note="${esc(lineName(p.line))} · available on request">Request</button>` : `<a class="add" href="${purl(p.id)}">Choose size</a>`}</div></div></article>`;
  }
  const grid = list => `<div class="gg">${list.map(gcard).join('')}</div>`;

  /* ---------- collection pages ---------- */
  const tapeRow = p => {
    const m = Object.assign({}, MK[p.id] || {}, { pfx: (MK[p.id] || {}).pfx || p.pfx, temp: (MK[p.id] || {}).temp || p.temp }), it = pItems(p), cm = FPS.comingFor(p), inStock = !p.soon && it.length;
    const widths = [...new Set((inStock ? it : cm).map(i => fmtSize(i.s)))];
    const sizes = widths.length ? `${widths.length} ${widths.length > 1 ? 'widths' : 'width'}${cm.length && !inStock ? ' coming' : ''}: ${widths.length > 4 ? widths[0] + ' – ' + widths[widths.length - 1] : widths.join(', ')}` : (p.opts ? p.opts : 'Widths in inches or mm on request');
    const price = inStock ? `<small>Starting at</small><b>${money(pFrom(p))}</b><small>per roll</small>` : cm.length ? `<b class="tr__s">Arriving soon</b><small>Price coming soon</small>` : `<b class="tr__s">On request</b><small>We'll quote quickly</small>`;
    return `<article class="tr"><a class="tr__m" href="${purl(p.id)}">${visual(p)}</a><div class="tr__b">${m.pfx ? `<small class="tr__pn">Part number: ${m.pfx}</small>` : ''}<h3><a href="${purl(p.id)}">${p.n}</a>${p.isNew || cm.length ? ' <span class="new">New</span>' : ''}</h3><p>${m.d || p.d || 'Available on request. Tell us the width and quantity and we\'ll send availability and pricing.'}</p>
      <ul class="tr__k">${m.temp ? `<li>${icon('thermo')}${m.temp}</li>` : ''}<li>${icon('ruler')}${sizes}</li>${m.yd ? `<li>${icon('box')}${m.yd} yd rolls</li>` : ''}${m.adh ? `<li>${icon('layers')}${m.adh} adhesive</li>` : ''}</ul></div>
      <div class="tr__p">${price}${inStock ? `<a class="bt bt--green bt--sm" href="${purl(p.id)}">${p.fam === 'dots' ? 'Choose size' : 'Choose width'}</a>` : `<a class="bt bt--line bt--sm" href="${purl(p.id)}">${cm.length ? 'See sizes' : 'Details'}</a><button class="tl" data-quote="${esc(p.n)}" data-vis="${p.img || p.ill}">Request a quote</button>`}</div></article>`;
  };
  const TAPE_GROUPS = FPS.TAPECATS.map(t => [CATS[t.key].n, t.ids, t.key]);
  const subOf = k => FPS.SUBCATS.find(t => t.key === k);
  const subFor = id => FPS.SUBCATS.find(t => t.ids.includes(id) && t.key !== 'masking-dots') || FPS.SUBCATS.find(t => t.ids.includes(id));
  function collection() {
    const C = CATS[key], list = subOf(key) ? subOf(key).ids.map(i => PBY[i]).filter(Boolean) : PRODUCTS.filter(p => p.line === key);
    if (key === 'masking' || subOf(key)) return tapeCollection(C, list);
    const hasStock = list.some(p => !p.soon), hasReq = list.some(p => p.soon);
    let filter = 'all';
    const tapeTable = key !== 'masking' ? '' : `<details class="cmp"><summary><span>${icon('grid')}Compare masking tapes</span><small>Temperature, adhesive, roll length and widths side by side</small>${icon('chev', 'ic chev')}</summary><div class="cmp__wrap"><table class="cmp__t" id="cmpT"></table></div></details>`;
    $('#pg').innerHTML = `<section class="phd"><div class="w">${crumbs([[C.n]])}<div class="phd__g"><div><h1>${C.n}${C.isNew ? ' <span class="new">New</span>' : ''}</h1><p>${C.d}</p><p class="phd__n">${list.length} products · ${list.filter(p => !p.soon).length} in stock</p></div><div class="phd__v">${C.img ? `<img src="${im(C.img)}" alt="">` : ILL[C.ill]}</div></div></div></section>
      <section class="sec sec--top"><div class="w">
        ${hasStock && hasReq ? `<div class="tabs" id="cf" role="tablist"><button role="tab" aria-selected="true" data-f="all">All (${list.length})</button><button role="tab" aria-selected="false" data-f="0">In stock (${list.filter(p => !p.soon).length})</button><button role="tab" aria-selected="false" data-f="1">On request (${list.filter(p => p.soon).length})</button></div>` : ''}
        <div id="cg">${grid(list)}</div>
        ${tapeTable}
        ${bulkBox(C.n)}
      </div></section>
      <section class="sec sec--soft"><div class="w"><div class="sh"><div><p class="ey">Keep shopping</p><h2 class="h2">Other categories</h2></div><a class="tl" href="${B}shop/">Shop all products ${icon('arrow')}</a></div>
      <div class="oc">${ORDER.filter(k => k !== key).map(k => `<a class="oc__i" href="${CATS[k].page}"><span>${CATS[k].img ? `<img src="${im(CATS[k].img)}" alt="">` : ILL[CATS[k].ill]}</span><b>${CATS[k].n}</b>${icon('arrow')}</a>`).join('')}</div></div></section>`;
    const cf = $('#cf');
    if (cf) cf.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f; $$('button', cf).forEach(x => x.setAttribute('aria-selected', x === b)); $('#cg').innerHTML = grid(list.filter(p => filter === 'all' || String(+!!p.soon) === filter)); });
    const cmp = () => { const t = $('#cmpT'); if (!t) return; t.innerHTML = `<thead><tr><th>Tape</th><th>Temperature</th><th>Best for</th><th>Adhesive</th><th>Roll length</th><th>Widths (${FPS.UNIT === 'mm' ? 'mm' : 'in'})</th><th>From</th></tr></thead><tbody>` + list.map(p => { const m = MK[p.id], it = pItems(p); return `<tr><td><a href="${purl(p.id)}">${visual(p)}${p.n}</a></td>${m.soon ? '<td colspan="5" class="m">On request</td>' : `<td>${m.temp}</td><td>${m.best || ''}</td><td>${m.adh}</td><td>${fmtYd(m.yd)}</td><td>${it.map(x => fmtSize(x.s).replace(' mm', '')).join(', ')}</td>`}<td>${m.soon ? `<button class="tl" data-quote="${esc(p.n)}">Quote</button>` : '<b>' + money(pFrom(p)) + '</b>'}</td></tr>`; }).join('') + '</tbody>'; };
    cmp(); FPS.onUnit(cmp);
  }

  function tapeCollection(C, list) {
    const poly = !!subOf(key), par = poly ? CATS[C.parent] : null;
    let sort = 'pos';
    const sorted = () => sort === 'pos' ? list : list.slice().sort((a, b) => sort === 'name' ? a.n.localeCompare(b.n) : (pFrom(a) || 1e9) - (pFrom(b) || 1e9));
    const body = () => poly ? `<div class="trl">${sorted().map(tapeRow).join('')}</div>`
      : TAPE_GROUPS.map(([h, ids, sub]) => `<div class="trg"><div class="grp__h"><h2>${h}</h2>${sub ? `<a class="tl" href="${CATS[sub].page}">View page ${icon('arrow')}</a>` : ''}</div><div class="trl">${ids.map(i => tapeRow(PBY[i])).join('')}</div></div>`).join('');
    $('#pg').innerHTML = `<section class="phd"><div class="w">${crumbs(poly ? [[par.n, par.page], [C.n]] : [[C.n]])}<div class="phd__g"><div><h1>${C.n}</h1><p>${C.d}</p><p class="phd__n">${list.length} products</p></div><div class="phd__v">${C.img ? `<img src="${im(C.img)}" alt="">` : ILL[C.ill]}</div></div></div></section>
      <section class="sec sec--top"><div class="w">
        <div class="trbar">${poly ? '' : `<nav class="trnav" aria-label="Tape types">${TAPE_GROUPS.map(([h, , sub]) => `<a href="${CATS[sub].page}">${h}</a>`).join('')}</nav>`}${poly ? `<span>${list.length} items</span><label class="trsort">Sort by <span class="sel"><select id="trSort"><option value="pos">Position</option><option value="name">Product name</option><option value="price">Price</option></select></span></label>` : ''}</div>
        <div id="trBody">${body()}</div>
        ${poly ? '' : `<details class="cmp"><summary><span>${icon('grid')}Compare masking tapes</span><small>Temperature, adhesive, roll length and widths side by side</small>${icon('chev', 'ic chev')}</summary><div class="cmp__wrap"><table class="cmp__t" id="cmpT"></table></div></details>`}
        ${bulkBox(C.n)}
      </div></section>
      <section class="sec sec--soft"><div class="w"><div class="sh"><div><p class="ey">Keep shopping</p><h2 class="h2">Other categories</h2></div><a class="tl" href="${B}shop/">Shop all products ${icon('arrow')}</a></div>
      <div class="oc">${ORDER.filter(k => k !== (par ? C.parent : 'masking')).map(k => `<a class="oc__i" href="${CATS[k].page}"><span>${CATS[k].img ? `<img src="${im(CATS[k].img)}" alt="">` : ILL[CATS[k].ill]}</span><b>${CATS[k].n}</b>${icon('arrow')}</a>`).join('')}</div></div></section>`;
    $$('.trg').forEach((g, i) => g.id = slug(TAPE_GROUPS[i][0]));
    const so = $('#trSort'); if (so) so.addEventListener('change', () => { sort = so.value; $('#trBody').innerHTML = body(); });
    const cmp = () => { const t = $('#cmpT'); if (!t) return; t.innerHTML = `<thead><tr><th>Tape</th><th>Temperature</th><th>Best for</th><th>Adhesive</th><th>Roll length</th><th>Widths (${FPS.UNIT === 'mm' ? 'mm' : 'in'})</th><th>From</th></tr></thead><tbody>` + list.map(p => { const m = MK[p.id], it = pItems(p), cm = FPS.comingFor(p); return `<tr><td><a href="${purl(p.id)}">${visual(p)}${p.n}</a></td>${m.temp ? `<td>${m.temp}</td><td>${m.best || ''}</td><td>${m.adh || ''}</td><td>${m.yd ? fmtYd(m.yd) : ''}</td><td>${(it.length ? it : cm).map(x => fmtSize(x.s).replace(' mm', '')).join(', ') || '—'}</td>` : '<td colspan="5" class="m">On request</td>'}<td>${it.length ? '<b>' + money(pFrom(p)) + '</b>' : cm.length ? 'Arriving soon' : `<button class="tl" data-quote="${esc(p.n)}">Quote</button>`}</td></tr>`; }).join('') + '</tbody>'; };
    cmp(); FPS.onUnit(() => { cmp(); $('#trBody').innerHTML = body(); });
  }

  /* ---------- shop all ---------- */
  function shop() {
    const groups = [...ORDER, 'auto'];
    $('#pg').innerHTML = `<section class="phd"><div class="w">${crumbs([['Shop all products']])}<div class="phd__g"><div><h1>Shop all products</h1><p>Masking tape, die-cuts, netting, spiral wrap, caps, plugs, hooks and screen supplies. In-stock items ship at a flat price; everything else we quote quickly.</p><p class="phd__n">${PRODUCTS.length} products</p></div><div class="phd__v"><img src="${im('cut-pet-lineup')}" alt=""></div></div></div></section>
      <div class="jump"><div class="w">${groups.map(k => `<a href="#${k}">${CATS[k].n}</a>`).join('')}</div></div>
      <section class="sec sec--top"><div class="w">${groups.map(k => { const list = PRODUCTS.filter(p => p.line === k); return `<div class="grp" id="${k}"><div class="grp__h"><h2>${CATS[k].n}${CATS[k].isNew ? ' <span class="new">New</span>' : ''}</h2>${k !== 'auto' ? `<a class="tl" href="${CATS[k].page}">View category ${icon('arrow')}</a>` : ''}</div>${grid(list)}</div>`; }).join('')}
      ${bulkBox()}</div></section>`;
  }

  /* ---------- product page ---------- */
  const psU = v => FPS.UNIT === 'mm' ? (+v).toFixed(1).replace(/\.0$/, '') + ' mm' : (v / 25.4).toFixed(3).replace(/^0/, '') + '"';
  const psLabel = (PS, r) => PS.cols.length > 4 ? `${psU(r[0])} plug${r[3] ? ' · fits ' + r[3] : ''}${r[4] ? ' / ' + r[4] + ' UNF' : ''}${r[5] ? ' / ' + r[5] + ' BSP' : ''} · ${r[r.length - 1]}` : `ID ${psU(r[0])} × ${psU(r[2])} long · ${r[r.length - 1]}`;
  function product() {
    const id = params.get('id') || 'pet';
    const p = PBY[id] || PBY.pet;
    const fi = FAMINFO[p.fam] || {}, m = MK[p.id];
    const C = CATS[p.line] || CATS.masking, SC = subFor(p.id);
    document.title = `${p.n} | FinePS`;
    const md = document.querySelector('meta[name=description]'); if (md) md.setAttribute('content', `${p.n} from FinePS. ${(m && m.d) || fi.d || C.d}`);
    const items = pItems(p).concat(FPS.comingFor(p)).sort((a, b) => num(a.s) - num(b.s));
    const pnOf = i => i.pn || FPS.partNo(p.fam, i.s, i.k);
    const st = { h: null, q: 1, v: '', img: 0 };
    const pick0 = items.find(x => x.a && (/^1"$/.test(x.s) || x.s === '0.185' || x.s === '2.00–2.50"')) || items.find(x => x.a) || items[0];
    if (pick0) { st.h = pick0.h; st.v = (pick0.v || [])[0] || ''; }
    if (pick0) st.img = 0;
    const desc = p.d || (m && m.d) || fi.d || `${p.n} for ${C.n.toLowerCase()} work. Tell us the size and quantity you need and we'll send availability and pricing — usually within one business day.`;
    const galFor = x => {
      if (p.imgs) return p.imgs;
      if (p.soon) return [];
      if (p.fam === 'netting' && x && netInfo(x.s)) return FPS.NETGAL[netInfo(x.s)[1]] || fi.imgs;
      const g = (fi.imgs || [p.img]).slice();
      if (p.fam === 'spline' && x) { const k = num(x.s).toFixed(3); if (FPS.SPL_PROF.includes(k)) g.splice(1, 0, 'sp-prof-' + k.slice(2)); }
      if (p.fam === 'flat' && x && num(x.s) > .3) return ['p-fl315-100', 'p-fl315-250', 'p-fl315-500', 'p-fl290-1000', 'p-fl315-detail', 'p-fl315-coil', 'p-fl-howto', 'app-pool-enclosure'];
      return g;
    };
    const mainFor = x => { const g = galFor(x), i = /^(spline|flat)$/.test(p.fam) ? g.indexOf(imgFor(x)) : -1; return i > -1 ? i : 0; };
    let imgs = [];
    const related = PRODUCTS.filter(x => x.line === p.line && x.id !== p.id).sort((a, b) => a.soon - b.soon).slice(0, 4);
    $('#pg').innerHTML = `<section class="sec sec--pd"><div class="w">${crumbs(SC ? [[CATS[CATS[SC.key].parent].n, CATS[CATS[SC.key].parent].page], [CATS[SC.key].n, CATS[SC.key].page], [p.n]] : [[C.n, C.page.includes('shop/') ? B + 'shop/' : C.page], [p.n]])}<div class="pd" id="pd"></div></div></section>
      <section class="sec sec--soft"><div class="w pdx" id="pdx"></div></section>
      ${related.length ? `<section class="sec"><div class="w"><div class="sh"><div><p class="ey">${C.n}</p><h2 class="h2">You may also need</h2></div><a class="tl" href="${C.page}">View all ${icon('arrow')}</a></div>${grid(related)}</div></section>` : ''}`;
    function sel() { return BY[st.h]; }
    function render() {
      const x = sel();
      imgs = galFor(x); if (st.img >= imgs.length) st.img = 0;
      const gal = p.soon && !imgs.length ? `<div class="gal"><div class="gal__m gal__m--ill">${ILL[p.ill]}</div></div>`
        : `<div class="gal"><div class="gal__m${/^(p|app|n)-/.test(imgs[st.img] || imgs[0]) ? ' gal__m--ph' : ''}"><img src="${im(imgs[st.img] || imgs[0])}" alt="${esc(p.n)}"></div>${imgs.length > 1 ? `<div class="gal__t">${imgs.map((g, i) => `<button class="${i === st.img ? 'is-on' : ''}${/^(p|app|n)-/.test(g) ? ' ph' : ''}" data-g="${i}" aria-label="Image ${i + 1}"><img src="${im(g)}" alt=""></button>`).join('')}</div>` : ''}</div>`;
      let buy;
      const PS = FPS.PSIZES[p.id];
      if (PS) {
        const L = r => psLabel(PS, r);
        if (st.ps == null) st.ps = 0;
        const row = PS.rows[st.ps];
        buy = `<div class="req"><b>Choose your size</b><p>${PS.rows.length} sizes with part numbers. Prices on request – we'll reply quickly.</p>
          <div class="fld"><span class="fld__l">Size · ${PS.rows.length} sizes ${ut()}</span><span class="sel"><select id="psSel" aria-label="Size">${PS.rows.map((r, i) => `<option value="${i}" ${i === st.ps ? 'selected' : ''}>${L(r)}</option>`).join('')}</select></span></div>
          <span class="pc__len">${icon('tag')}Part no. ${row[row.length - 1]}</span>
          <div class="buy__row"><div class="fld"><span class="fld__l">Quantity</span><div class="qty"><button type="button" data-st="-1" aria-label="Less">${icon('minus')}</button><input id="pdQ" type="number" min="1" value="${st.q}" aria-label="Quantity"><button type="button" data-st="1" aria-label="More">${icon('plus')}</button></div></div>
          <button class="bt bt--dark bt--lg" data-quote="${esc(p.n)}" data-size="${esc(L(row) + ' · Part no. ' + row[row.length - 1] + ' · Qty ' + st.q)}" data-vis="${p.img || p.ill}" data-note="Part no. ${row[row.length - 1]}">${icon('chat')}Request a quote</button></div></div>`;
      } else if ((p.soon && !items.length) || !x) {
        buy = `<div class="req"><b>Request this product</b><p>Tell us the size and quantity — we'll reply with availability and pricing.</p>
          <div class="fld"><span class="fld__l">Size you need ${ut()}</span><div class="req__f"><input id="reqW" placeholder="${FPS.UNIT === 'mm' ? 'e.g. 25 mm' : 'e.g. 1 inch'}" aria-label="Size you need"><input id="reqQ" placeholder="Quantity" aria-label="Quantity" style="max-width:140px"></div></div>
          <button class="bt bt--dark bt--lg bt--block" id="reqBtn" data-quote="${esc(p.n)}" data-vis="${p.img || p.ill}" data-note="${esc(C.n)} · available on request">Request a quote ${icon('arrow')}</button></div>`;
      } else {
        const sizes = [...new Set(items.map(i => i.s).filter(Boolean))].sort((a, b) => num(a) - num(b));
        const lens = [...new Set(items.filter(i => i.s === x.s).map(i => i.k).filter(Boolean))];
        const extra = s => ((p.fam === 'dots' || p.id === 'high-temp-paper-discs') ? ' · ' + dotsCount(items.find(i => i.s === s)) : p.fam === 'netting' && netInfo(s) ? ' · ' + netInfo(s)[2] + ' · ' + ftLen(netInfo(s)[3]) : '') + (items.filter(i => i.s === s).every(i => i.coming) ? ' · arriving soon' : '');
        const sizeSel = sizes.length > 1 ? `<div class="fld"><span class="fld__l">${fi.lbl || 'Size'} · ${sizes.length} sizes ${ut()}</span><span class="sel"><select id="pdS" aria-label="${fi.lbl || 'Size'}">${sizes.map(s => `<option value="${esc(s)}" ${s === x.s ? 'selected' : ''}>${fmtSize(s)}${extra(s)}</option>`).join('')}</select></span></div>`
          : !sizes.length && items.length > 1 ? `<div class="fld"><span class="fld__l">Option</span><span class="sel"><select id="pdO" aria-label="Option">${items.map(i => `<option value="${i.h}" ${i.h === x.h ? 'selected' : ''}>${short(i)}</option>`).join('')}</select></span></div>` : '';
        const lenRow = lens.length > 1 ? `<div class="opt"><span class="fld__l">Length</span><div class="chips">${lens.map(k => `<button class="ch" data-k="${esc(k)}" aria-pressed="${k === x.k}">${fmtLen(k)}${k === '15 lb roll' && FPS.splFt(x.s) ? ` <small>· ≈${FPS.splFt(x.s).toLocaleString()} ft</small>` : ''}</button>`).join('')}</div></div>` : '';
        const colRow = x.v && x.v.length > 1 ? `<div class="opt"><span class="fld__l">Colour</span><div class="chips">${x.v.map(c => `<button class="ch" data-v="${esc(c)}" aria-pressed="${c === st.v}">${c}</button>`).join('')}</div></div>` : '';
        const thick = p.id === 'pet' ? `<div class="opt"><span class="fld__l">Thickness</span><div class="chips"><button class="ch" aria-pressed="true">2 mil</button><button class="ch" data-quote="${esc(p.n)} — 1 mil" data-vis="${p.img}" data-note="1 mil — available on request">1 mil <small>· request</small></button><button class="ch" data-quote="${esc(p.n)} — 5 mil" data-vis="${p.img}" data-note="5 mil — available on request">5 mil <small>· request</small></button></div></div>` : '';
        const ni = p.fam === 'netting' && netInfo(x.s);
        const selTxt = [x.s && fmtSize(x.s), p.fam === 'netting' && ni ? ni[2] + ' · ' + ftLen(ni[3]) + ' roll' : '', x.k && x.k !== 'Single roll' ? fmtLen(x.k) + (x.k === '15 lb roll' && FPS.splFt(x.s) ? ' (approx. ' + FPS.splFt(x.s).toLocaleString() + ' ft)' : '') : p.line === 'masking' ? 'single roll' : '', st.v].filter(Boolean).join(' · ');
        buy = `${thick}${sizeSel}${lenRow}${colRow}${ni ? `<span class="pc__len">${icon('ruler')}${ftLen(ni[3])} roll · ${ni[2]} · Part no. ${ni[1]}</span>` : pnOf(x) || (m && m.yd) ? `<span class="pc__len">${icon('ruler')}${[m && m.yd ? m.yd + ' yd (' + ({ pet: 66, glass: 30, paper: 50, blue: 66, polyimide: 66, 'paper-blue': 50, 'paper-orange': 50 }[m.id] || Math.round(m.yd * 0.9144)) + ' m) roll' : '', p.fam === 'dots' || p.id === 'high-temp-paper-discs' ? dotsCount(x) : '', pnOf(x) ? 'Part no. ' + pnOf(x) : ''].filter(Boolean).join(' · ')}</span>` : ''}
          ${selTxt ? `<p class="pd__sel">${icon('check')}<span>You selected: <b>${selTxt}</b></span></p>` : ''}
          ${x.coming ? `<div class="price"><b class="price__soon">Price coming soon</b><span class="stk stk--o"><i></i>Arriving soon</span></div>
          <button class="bt bt--dark bt--lg bt--block" data-quote="${esc(p.n)}" data-size="${esc(fmtSize(x.s))}" data-vis="${p.img || p.ill}" data-note="Part no. ${esc(x.pn)} · arriving soon">${icon('chat')}Request a quote for this size</button>` : `<div class="price"><b>${money(x.p)}</b><small>${ni ? 'per ' + ftLen(ni[3]) + ' roll' : p.line === 'masking' || p.fam === 'dots' ? 'per roll' : x.k && x.k !== 'Single roll' ? 'per ' + fmtLen(x.k) : 'each'}</small>${x.a ? `<span class="stk"><i></i>In stock</span>` : `<span class="stk stk--o"><i></i>${x.way ? 'Out of stock · more arriving soon' : 'Out of stock'}</span>`}</div>
          <div class="buy__row"><div class="fld"><span class="fld__l">Quantity</span><div class="qty"><button type="button" data-st="-1" aria-label="Less">${icon('minus')}</button><input id="pdQ" type="number" min="1" value="${st.q}" aria-label="Quantity"><button type="button" data-st="1" aria-label="More">${icon('plus')}</button></div></div>
          ${x.a ? `<button class="bt bt--green bt--lg" data-add="${x.h}" data-qty="${st.q}" data-variant="${esc(st.v)}">${icon('cart')}Add to cart · ${money(x.p * st.q)}</button>` : `<button class="bt bt--dark bt--lg" data-quote="${esc(p.n)}" data-size="${esc(fmtSize(x.s))}" data-vis="${imgFor(x)}" data-note="Out of stock — we'll confirm availability">${icon('chat')}Contact us for this size</button>`}</div>`}`;
      }
      const tm = m && m.temp ? m : p.temp ? p : null;
      const temp = tm ? `<div class="tempx">${icon('thermo')}<span><b>Temperature range: ${tm.temp}</b><small>${tm.tnote || ''}</small></span></div>` : '';
      $('#pd').innerHTML = `${gal}<div class="pd__i">${p.soon ? '<span class="req-b">Available on request</span>' : p.isNew ? '<span class="new">New</span>' : ''}<p class="pd__k">${C.n}</p><h1>${p.n}</h1><p class="pd__d">${desc}</p>${temp}
        <div class="pd__buy">${buy}</div>
        <ul class="pd__ok"><li>${icon('truck')}Ships to all 50 states</li><li>${icon('return')}30-day returns</li><li>${icon('lock')}Secure checkout</li></ul>
        ${bulkBox(p.n)}</div>`;
      // details below
      const spec = p.spec || fi.spec || (p.opts ? [['Thickness options', p.opts]] : []);
      const uses = p.uses || fi.uses || (m && m.uses) || [];
      const PSt = FPS.PSIZES[p.id];
      const chart = PSt ? `<div class="pdx__c"><div class="pdx__h"><h2>Sizes &amp; part numbers <small class="psc">${PSt.rows.length} sizes</small></h2><div class="psf"><input id="psFind" type="search" placeholder="Search size or part no." aria-label="Search sizes" value="${esc(st.pf || '')}">${ut()}</div></div>
        <div class="tw psw"><table class="tbl" id="psTbl"><thead><tr>${PSt.cols.map(c => `<th>${c}</th>`).join('')}<th>Part no.</th><th></th></tr></thead><tbody>${PSt.rows.map((r, i) => `<tr data-pr="${esc(r.join(' ').toLowerCase())}">${r.slice(0, -1).map((v, j) => `<td>${PSt.mm.includes(j) ? '<b>' + psU(v) + '</b>' : (v || '—')}</td>`).join('')}<td>${r[r.length - 1]}</td><td><button class="add add--q" data-psq="${i}">Quote</button></td></tr>`).join('')}</tbody></table></div></div>`
        : items.length > 1 ? `<div class="pdx__c"><div class="pdx__h"><h2>Sizes &amp; prices</h2>${items.some(i => i.s) ? ut() : ''}</div><div class="tw"><table class="tbl"><thead><tr><th>${fi.lbl || 'Size'}</th>${items.some(i => i.k && i.k !== 'Single roll') || p.fam === 'netting' ? '<th>Roll / length</th>' : ''}${p.fam === 'netting' ? '<th>Colour</th><th>Part no.</th>' : ''}${p.fam === 'dots' || p.id === 'high-temp-paper-discs' ? '<th>Per roll</th>' : ''}${items.some(i => pnOf(i)) ? '<th>Part no.</th>' : ''}<th>Price</th><th>Stock</th><th></th></tr></thead><tbody>${items.map(i => { const n2 = p.fam === 'netting' && netInfo(i.s); return `<tr><td><b>${i.s ? fmtSize(i.s) : short(i)}</b></td>${items.some(j => j.k && j.k !== 'Single roll') || p.fam === 'netting' ? `<td>${n2 ? ftLen(n2[3]) : fmtLen(i.k) + (i.k === '15 lb roll' && FPS.splFt(i.s) ? ' · ≈' + FPS.splFt(i.s).toLocaleString() + ' ft' : '')}</td>` : ''}${p.fam === 'netting' ? `<td>${n2 ? n2[2] : ''}</td><td>${n2 ? n2[1] : ''}</td>` : ''}${p.fam === 'dots' || p.id === 'high-temp-paper-discs' ? `<td>${dotsCount(i).replace(' / roll', '')}</td>` : ''}${items.some(j => pnOf(j)) ? `<td>${pnOf(i) || '—'}</td>` : ''}<td>${i.coming ? '<span class="m">Coming soon</span>' : money(i.p)}</td><td>${i.a ? '<span class="stk"><i></i>In stock</span>' : `<span class="stk stk--o"><i></i>${i.coming ? 'Arriving soon' : i.way ? 'Out · arriving' : 'Out'}</span>`}</td><td>${i.a ? `<button class="add" data-add="${i.h}" data-variant="${esc((i.v || [])[0] || '')}">${icon('plus')}Add</button>` : `<button class="add add--q" data-quote="${esc(p.n)}" data-size="${esc(fmtSize(i.s))}">Contact</button>`}</td></tr>`; }).join('')}</tbody></table></div></div>` : '';
      $('#pdx').innerHTML = `<div class="pdx__g"><div class="pdx__c"><h2>Specifications</h2>${spec.length ? `<table class="tbl tbl--spec"><tbody>${spec.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>` : '<p>Specifications available on request — we\'ll send the data sheet with your quote.</p>'}</div>
        <div class="pdx__c"><h2>Common uses</h2>${uses.length ? `<ul class="uses2">${uses.map(u => `<li>${icon('check')}${u}</li>`).join('')}</ul>` : '<p>Tell us your application and we\'ll confirm this is the right product.</p>'}<h2 style="margin-top:28px">Shipping &amp; returns</h2><p>Free Standard Shipping (5–8 business days) on orders of $50 or more, or Expedited (2–4 days) priced by zone and order weight. Returns within 30 days with an RGA number (custom items can't be returned). <a class="tl" href="${B}help/#shipping">Details</a></p></div></div>${chart}`;
      const r = $('#reqW'); if (r) r.addEventListener('input', () => { $('#reqBtn').dataset.size = [r.value, $('#reqQ').value && 'Qty ' + $('#reqQ').value].filter(Boolean).join(' · '); });
      const rq = $('#reqQ'); if (rq) rq.addEventListener('input', () => r.dispatchEvent(new Event('input')));
    }
    $('#pg').addEventListener('input', e => { if (e.target.id !== 'psFind') return; st.pf = e.target.value; const q = st.pf.trim().toLowerCase(); $$('#psTbl tbody tr').forEach(tr => tr.hidden = q && !tr.dataset.pr.includes(q)); });
    $('#pg').addEventListener('click', e => {
      const pq = e.target.closest('[data-psq]'); if (pq) { st.ps = +pq.dataset.psq; render(); scrollTo({ top: $('#pd').getBoundingClientRect().top + scrollY - 140, behavior: 'smooth' }); return; }
      const g = e.target.closest('[data-g]'); if (g) { st.img = +g.dataset.g; render(); return; }
      const k = e.target.closest('.pd [data-k]'); if (k) { const x = sel(), n = items.find(i => i.s === x.s && i.k === k.dataset.k); if (n) { st.h = n.h; st.img = mainFor(n); render(); } return; }
      const v = e.target.closest('.pd [data-v]'); if (v) { st.v = v.dataset.v; render(); return; }
      const s = e.target.closest('.pd [data-st]'); if (s) { st.q = Math.max(1, st.q + +s.dataset.st); render(); }
    });
    $('#pg').addEventListener('change', e => {
      if (e.target.id === 'pdS') { const x = sel(); const n = items.find(i => i.s === e.target.value && i.k === x.k && i.a) || items.find(i => i.s === e.target.value && i.a) || items.find(i => i.s === e.target.value); st.h = n.h; st.v = (n.v || [])[0] || ''; st.img = mainFor(n); render(); }
      if (e.target.id === 'pdO') { st.h = e.target.value; render(); }
      if (e.target.id === 'psSel') { st.ps = +e.target.value; render(); return; }
      if (e.target.id === 'pdQ') { st.q = Math.max(1, +e.target.value | 0 || 1); render(); }
    });
    if (pick0) st.img = mainFor(pick0);
    render(); FPS.onUnit(render);
  }

  /* ---------- industries ---------- */
  function industries() {
    const LONG = {
      'Powder coating': 'Mask threads, holes, studs and faces so they stay clean through spray and cure. Green PET tape and dots hold up to 400°F and peel off without residue.',
      'Plating & anodizing': 'Keep plating and anodizing chemicals off the areas that must stay bare, with tapes and caps that hold tight in the bath.',
      'Paint & auto refinish': 'Crisp paint lines on panels, trim and parts — paper masking that lifts off clean, plus high-temp paper for bake ovens.',
      'Electronics': 'Insulate, mask and protect boards, coils and cables with polyimide, glass cloth and copper foil tapes.',
      'Machining & packaging': 'Protect finished parts from nicks, scratches and tangles in storage and transit with expandable PE netting and spiral wrap.',
      'Window & door': 'Everything to build and repair window, door and pool-cage screens: spline in 40+ sizes, tools, clips and bug seals.'
    };
    $('#pg').innerHTML = `<section class="phd"><div class="w">${crumbs([['Industries']])}<div class="phd__g"><div><h1>Shop by industry</h1><p>We supply finishing shops, plating lines, paint shops, electronics makers, machine shops and screen contractors. Pick your process to see what fits.</p></div><div class="phd__v"><img src="${im('cut-glass-cloth')}" alt=""></div></div></div></section>
      <div class="jump"><div class="w">${INDS.map(i => `<a href="#${slug(i.n)}">${i.n}</a>`).join('')}</div></div>
      <section class="sec sec--top"><div class="w">${INDS.map((i, n) => { const recs = i.rec.flatMap(([t, id]) => t === 'tape' ? [PBY[id]] : PRODUCTS.filter(p => p.line === id).slice(0, 1)).filter(Boolean).slice(0, 4); return `<div class="ibk ${n % 2 ? "ibk--r" : ""}" id="${slug(i.n)}"><img src="${im(i.img)}" alt="${esc(i.n)}" loading="lazy"><div class="ibk__c"><p class="ey">Industry 0${n + 1}</p><h2>${i.n}</h2><p>${LONG[i.n] || i.d}</p><div class="ibk__r">${recs.map(p => `<a href="${purl(p.id)}"><span class="th">${visual(p)}</span><span><b>${p.n}</b><small>${p.soon ? 'Available on request' : 'from ' + money(pFrom(p))}</small></span>${icon('arrow')}</a>`).join('')}</div><button class="bt bt--dark" data-quote="${esc(i.n)} supplies">Get a quote for ${i.n.toLowerCase()}</button></div></div>`; }).join('')}
      ${bulkBox()}</div></section>`;
  }

  /* ---------- bulk quote page ---------- */
  function bulk() {
    const pre = params.get('p');
    const opts = PRODUCTS.map(p => `<option ${pre && PBY[pre] === p ? 'selected' : ''}>${p.n}</option>`).join('');
    const row = () => `<div class="bq__row"><label class="fl2"><span>Product</span><span class="sel"><select name="product">${opts}</select></span></label><label class="fl2"><span>Size (in or mm)</span><input name="size" placeholder="e.g. 1 inch or 25 mm"></label><label class="fl2"><span>Quantity</span><input name="qty" placeholder="e.g. 50 rolls"></label><button type="button" class="ib bq__x" aria-label="Remove line">${icon('x')}</button></div>`;
    $('#bqRows').innerHTML = row();
    $('#bqAdd').addEventListener('click', () => $('#bqRows').insertAdjacentHTML('beforeend', row()));
    $('#bqRows').addEventListener('click', e => { const x = e.target.closest('.bq__x'); if (x && $$('.bq__row').length > 1) x.parentElement.remove(); });
  }

  /* ---------- simple forms (bulk, contact) ---------- */
  $$('form.frm').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); let ok = true;
    $$('input[required]', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('is-err', bad); if (bad) ok = false; });
    if (!ok) return toast('Please fill in the highlighted fields');
    f.hidden = true; const d = $('.frm__ok', f.parentElement); if (d) d.hidden = false; scrollTo({ top: f.parentElement.getBoundingClientRect().top + scrollY - 160, behavior: 'smooth' });
  }));

  /* ---------- cart page ---------- */
  function cartPage() {
    function render() {
      const c = FPS.cart;
      const sub = c.reduce((a, i) => a + BY[i.h].p * i.q, 0);
      $('#pg').innerHTML = `<section class="phd phd--s"><div class="w">${crumbs([['Cart']])}<h1>Your cart</h1></div></section><section class="sec sec--top"><div class="w">${c.length ? `<div class="cp"><div class="cp__l"><table class="tbl cp__t"><thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th></tr></thead><tbody>${c.map((i, x) => { const p = BY[i.h]; return `<tr><td><div class="cp__p"><img src="${im(imgFor(p))}" alt=""><span><b>${short(p)}</b><small>${[p.s && fmtSize(p.s), i.v, p.k && p.k !== 'Single roll' ? fmtLen(p.k) : 'Single roll'].filter(Boolean).join(' · ')}</small><button class="ci__rm" data-rm="${x}">Remove</button></span></div></td><td>${money(p.p)}</td><td><div class="qty"><button data-cq="-1" data-i="${x}" aria-label="Decrease">${icon('minus')}</button><span style="min-width:30px;text-align:center;font-weight:700">${i.q}</span><button data-cq="1" data-i="${x}" aria-label="Increase">${icon('plus')}</button></div></td><td><b>${money(p.p * i.q)}</b></td></tr>`; }).join('')}</tbody></table>${bulkBox()}</div>
        <aside class="cp__s"><h2>Order summary</h2><div class="cp__r"><span>Subtotal</span><b>${money(sub)}</b></div><div class="cp__r"><span>Shipping</span><span>${FPS.shipCost() ? money(FPS.shipCost()) + ' Expedited' : sub >= 50 ? '<b class="g">FREE</b> Standard' : 'Standard, at checkout'}</span></div><div class="se cp__se"><p class="se__h">${icon('truck')}Estimate shipping</p>${FPS.shipBox()}</div><div class="cp__r cp__tot"><span>Estimated total</span><b>${money(sub + FPS.shipCost())}</b></div><p class="cp__tx">Taxes calculated at checkout.</p><button class="bt bt--dark bt--lg bt--block" id="checkout2">${icon('lock')}Secure checkout</button><a class="bt bt--line bt--block" href="${B}shop/">Continue shopping</a><ul class="pay"><li>VISA</li><li>Mastercard</li><li>AMEX</li><li>Discover</li><li>Apple Pay</li><li>G Pay</li><li>Shop Pay</li></ul></aside></div>`
        : `<div class="empty">${icon('cart')}<h2>Your cart is empty</h2><p>Start with our most popular masking tape.</p><div class="hero__cta" style="justify-content:center"><a class="bt bt--dark bt--lg" href="${B}masking-tapes/">Shop masking tapes</a><a class="bt bt--line bt--lg" href="${B}shop/">Shop all products</a></div></div>`}</div></section>`;
    }
    $('#pg').addEventListener('click', e => {
      const q = e.target.closest('[data-cq]'), rm = e.target.closest('#pg [data-rm]');
      if (!q && !rm) { if (e.target.closest('#checkout2')) toast('Prototype: this opens Shopify secure checkout'); return; }
      const c = FPS.cart.slice();
      if (q) { const i = c[+q.dataset.i]; i.q += +q.dataset.cq; if (i.q < 1) c.splice(+q.dataset.i, 1); }
      if (rm) c.splice(+rm.dataset.rm, 1);
      FPS.setCart(c); render();
    });
    render(); FPS.onUnit(render);
    new MutationObserver(() => { if (FPS.cart.length !== $$('.cp__t tbody tr').length) render(); }).observe($('#cartCount'), { childList: true });
  }

  if (page === 'collection') collection();
  if (page === 'shop') shop();
  if (page === 'product') product();
  if (page === 'industries') industries();
  if (page === 'bulk') bulk();
  if (page === 'cart') cartPage();
  if (page === 'account') {
    const t = $('#acTabs');
    t.addEventListener('click', e => { const b = e.target.closest('[data-ac]'); if (!b) return; $$('button', t).forEach(x => x.setAttribute('aria-selected', x === b)); $$('.ac__p').forEach(p => p.hidden = p.id !== b.dataset.ac); });
    if (location.hash === '#apply') t.querySelector('[data-ac="acApply"]').click();
  }
})();
