/* =========================================================
   OCEAN v3 — demo catalogue (supplement preset: "Lagoon")
   Sample products, prices and reviews only.
   - Lifestyle and ingredient photos: free Unsplash images (unsplash.com/license).
   - Product packshots are drawn in code (see PACKS + packSVG below), so every
     jar, pouch and bottle carries the sample brand label. Swap `photo` for a
     real product photo ID when you have one.
   Note: the theme code calls variants "metals" (colour) and "sizes"
   internally. Here METALS = flavours and sizes = pack sizes.
   ========================================================= */
window.OCEAN = (function () {
  'use strict';

  /* ---------- Packshot drawings ----------
     shape: jar | bottle | pouch | dropper | tub | shaker | case
     body, cap, label, ink = colours. bg = card background. */
  var PACKS = {
    'greens':          { shape: 'pouch',   name: 'Daily\nGreens',     sub: 'Superfood powder · 30 servings', body: '#2F7D4F', cap: '#1F5C38', label: '#F4F1E6', ink: '#1F5C38', bg: '#E6F1E4' },
    'greens-citrus':   { shape: 'pouch',   name: 'Daily\nGreens',     sub: 'Citrus mint · 30 servings',      body: '#E58A2E', cap: '#B9661A', label: '#FFF6E8', ink: '#9C5112', bg: '#FCEBD6' },
    'sleep':           { shape: 'bottle',  name: 'Deep Sleep\nMagnesium', sub: '60 capsules · Glycinate',    body: '#2E3A66', cap: '#1D2547', label: '#ECEBFA', ink: '#2E3A66', bg: '#E5E6F5' },
    'gut':             { shape: 'bottle',  name: 'Gut\nBalance',      sub: '30 capsules · 10 strains',       body: '#F2A98B', cap: '#C9765A', label: '#FFF7F2', ink: '#9C4F35', bg: '#FCE9E1' },
    'immune':          { shape: 'jar',     name: 'Immune\nC + Zinc',  sub: '60 gummies · Orange',            body: '#F08A24', cap: '#C4650F', label: '#FFF7EC', ink: '#A5520B', bg: '#FDEBD5' },
    'immune-berry':    { shape: 'jar',     name: 'Immune\nC + Zinc',  sub: '60 gummies · Mixed berry',       body: '#B3305A', cap: '#86203F', label: '#FFF1F5', ink: '#86203F', bg: '#F8E0E8' },
    'focus':           { shape: 'pouch',   name: 'Focus\nMushroom',   sub: 'Lion’s mane blend · Cacao',      body: '#6B4A35', cap: '#4C3323', label: '#F6EEE6', ink: '#4C3323', bg: '#EFE5DB' },
    'focus-plain':     { shape: 'pouch',   name: 'Focus\nMushroom',   sub: 'Lion’s mane blend · Unflavoured', body: '#B89B7A', cap: '#8C7155', label: '#FFFBF5', ink: '#6E553D', bg: '#F3ECE2' },
    'protein':         { shape: 'tub',     name: 'Plant\nProtein',    sub: '20 g protein · Vanilla',         body: '#EFE3CB', cap: '#2F7D4F', label: '#2F7D4F', ink: '#FFFFFF', bg: '#F3EEE2' },
    'protein-cacao':   { shape: 'tub',     name: 'Plant\nProtein',    sub: '20 g protein · Cacao',           body: '#5A3A2A', cap: '#2F7D4F', label: '#2F7D4F', ink: '#FFFFFF', bg: '#EDE3DA' },
    'hydrate':         { shape: 'pouch',   name: 'Hydrate\nSticks',   sub: 'Electrolytes · Berry · 20 sticks', body: '#E2557A', cap: '#B8385B', label: '#FFF1F4', ink: '#A12C4C', bg: '#FBE3EA' },
    'hydrate-citrus':  { shape: 'pouch',   name: 'Hydrate\nSticks',   sub: 'Electrolytes · Lemon · 20 sticks', body: '#E9C23B', cap: '#B8951C', label: '#FFFBEA', ink: '#8A6C0D', bg: '#FBF2CF' },
    'calm':            { shape: 'dropper', name: 'Ashwagandha\nCalm', sub: 'Liquid drops · 30 ml',           body: '#A0582A', cap: '#2B2B2B', label: '#FBF4EA', ink: '#7A3F18', bg: '#F4E6D6' },
    'vitd':            { shape: 'dropper', name: 'Vitamin\nD3 + K2', sub: 'Liquid drops · 30 ml',            body: '#C9861F', cap: '#2B2B2B', label: '#FFF8E8', ink: '#8A5A0E', bg: '#FBEFD2' },
    'omega':           { shape: 'bottle',  name: 'Omega-3\nAlgae Oil', sub: '60 softgels · Vegan',           body: '#1F7F86', cap: '#145B60', label: '#EAF7F6', ink: '#145B60', bg: '#DFF1F0' },
    'collagen':        { shape: 'jar',     name: 'Glow\nCollagen',    sub: 'Peptides · Unflavoured',         body: '#E8B4B8', cap: '#C78A90', label: '#FFF8F8', ink: '#9A5A61', bg: '#FAE9EA' },
    'nightgummy':      { shape: 'jar',     name: 'Night\nGummies',    sub: '60 gummies · Blueberry',         body: '#6D5BA8', cap: '#4E3F82', label: '#F3F0FF', ink: '#4E3F82', bg: '#ECE8F8' },
    'matcha':          { shape: 'tub',     name: 'Clean Energy\nMatcha', sub: 'Ceremonial grade · 30 servings', body: '#8DB255', cap: '#5E7F2F', label: '#FBFDF4', ink: '#4E6B24', bg: '#EEF4E2' },
    'shaker':          { shape: 'shaker',  name: 'LAGOON',            sub: 'Steel shaker · 600 ml',           body: '#DADFD9', cap: '#2F7D4F', label: '#2F7D4F', ink: '#FFFFFF', bg: '#EAEFE9' },
    'case':            { shape: 'case',    name: 'LAGOON',            sub: 'Weekly pill case',                body: '#2F7D4F', cap: '#F4F1E6', label: '#F4F1E6', ink: '#1F5C38', bg: '#E6F1E4' }
  };

  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function c(v) { return Math.max(0, Math.min(255, Math.round(v + (amt < 0 ? v * amt : (255 - v) * amt)))); }
    return '#' + ((1 << 24) + (c(r) << 16) + (c(g) << 8) + c(b)).toString(16).slice(1);
  }

  function packSVG(key, w, h) {
    var clear = /-clear$/.test(key); key = key.replace(/-clear$/, ''); /* "greens-clear": no background, for hero/section art */
    var k = PACKS[key] || PACKS.greens, lines = k.name.split('\n');
    var body = k.body, dark = shade(body, -0.22), light = shade(body, 0.18);
    var defs = '<defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="' + light + '"/><stop offset=".45" stop-color="' + body + '"/><stop offset="1" stop-color="' + dark + '"/></linearGradient>' +
      '<radialGradient id="s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>';
    var bg = clear ? '<ellipse cx="200" cy="446" rx="130" ry="16" fill="url(#s)"/>' : '<rect width="400" height="500" fill="' + k.bg + '"/><circle cx="315" cy="110" r="140" fill="#fff" opacity=".45"/><circle cx="70" cy="420" r="90" fill="#fff" opacity=".3"/>' +
      '<ellipse cx="200" cy="446" rx="130" ry="16" fill="url(#s)"/>';
    var s = '', lx = 0, ly = 0, lw = 0, lh = 0, small = false;
    switch (k.shape) {
      case 'pouch':
        s = '<path d="M108 128h184q12 0 13 12l9 282q1 18-17 18H103q-18 0-17-18l9-282q1-12 13-12z" fill="url(#b)"/>' +
          '<path d="M100 166h200" stroke="' + dark + '" stroke-width="3" stroke-dasharray="2 6" opacity=".6"/>' +
          '<path d="M96 138l-6-10M304 138l6-10" stroke="' + dark + '" stroke-width="4" stroke-linecap="round"/>';
        lx = 118; ly = 214; lw = 164; lh = 176; break;
      case 'bottle':
        s = '<rect x="146" y="104" width="108" height="58" rx="10" fill="' + k.cap + '"/>' +
          '<path d="M146 120h108M146 134h108M146 148h108" stroke="' + shade(k.cap, 0.2) + '" stroke-width="2" opacity=".6"/>' +
          '<rect x="156" y="158" width="88" height="22" rx="4" fill="' + dark + '"/>' +
          '<rect x="114" y="174" width="172" height="266" rx="44" fill="url(#b)"/>';
        lx = 114; ly = 236; lw = 172; lh = 150; break;
      case 'jar':
        s = '<rect x="104" y="150" width="192" height="50" rx="12" fill="' + k.cap + '"/>' +
          '<path d="M104 166h192M104 182h192" stroke="' + shade(k.cap, 0.2) + '" stroke-width="2" opacity=".5"/>' +
          '<rect x="94" y="194" width="212" height="246" rx="38" fill="url(#b)"/>';
        lx = 94; ly = 250; lw = 212; lh = 140; break;
      case 'tub':
        s = '<rect x="92" y="150" width="216" height="46" rx="12" fill="' + k.cap + '"/>' +
          '<path d="M96 194h208l-8 230q-1 16-17 16H121q-16 0-17-16z" fill="url(#b)"/>';
        lx = 104; ly = 236; lw = 192; lh = 150; break;
      case 'dropper':
        s = '<rect x="178" y="70" width="44" height="66" rx="22" fill="' + k.cap + '"/>' +
          '<rect x="160" y="130" width="80" height="52" rx="8" fill="' + shade(k.cap, 0.12) + '"/>' +
          '<path d="M160 146h80M160 160h80" stroke="#fff" stroke-width="2" opacity=".15"/>' +
          '<path d="M172 182h56v14q66 8 66 56v170q0 18-18 18H124q-18 0-18-18V252q0-48 66-56z" fill="url(#b)"/>';
        lx = 116; ly = 262; lw = 168; lh = 136; break;
      case 'shaker':
        s = '<rect x="150" y="96" width="100" height="30" rx="10" fill="' + k.cap + '"/>' +
          '<rect x="128" y="122" width="144" height="52" rx="14" fill="' + k.cap + '"/>' +
          '<rect x="132" y="170" width="136" height="270" rx="30" fill="url(#b)"/>';
        lx = 132; ly = 272; lw = 136; lh = 70; small = true; break;
      case 'case':
        s = '<rect x="70" y="230" width="260" height="190" rx="26" fill="url(#b)"/>' +
          '<path d="M70 300h260" stroke="' + dark + '" stroke-width="3"/>' +
          [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<rect x="' + (84 + i * 34.5) + '" y="244" width="28" height="44" rx="8" fill="' + k.cap + '" opacity=".9"/>'; }).join('');
        lx = 70; ly = 318; lw = 260; lh = 80; small = true; break;
    }
    var hi = '<rect x="' + (lx + 14) + '" y="' + (ly - 50) + '" width="12" height="' + (lh + 90) + '" rx="6" fill="#fff" opacity=".16"/>';
    var cx = lx + lw / 2, label = '<rect x="' + lx + '" y="' + ly + '" width="' + lw + '" height="' + lh + '" fill="' + k.label + '"/>';
    var txt;
    if (small) {
      txt = '<text x="' + cx + '" y="' + (ly + lh / 2 + 8) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="22" letter-spacing="5" fill="' + k.ink + '">LAGOON</text>';
    } else {
      var fs = lw < 180 ? 21 : 24, longest = Math.max.apply(null, lines.map(function (l) { return l.length; }));
      if (longest > 10) fs = Math.min(fs, Math.floor((lw - 24) / (longest * 0.58)));
      txt = '<text x="' + cx + '" y="' + (ly + 30) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" letter-spacing="4" fill="' + k.ink + '" opacity=".8">LAGOON</text>' +
        '<path d="M' + (cx - 14) + ' ' + (ly + 42) + 'h28" stroke="' + k.ink + '" stroke-width="2" opacity=".5"/>' +
        lines.map(function (l, i) { return '<text x="' + cx + '" y="' + (ly + 74 + i * (fs + 4)) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="' + fs + '" fill="' + k.ink + '">' + l + '</text>'; }).join('') +
        '<text x="' + cx + '" y="' + (ly + lh - 16) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10.5" fill="' + k.ink + '" opacity=".75">' + k.sub + '</text>';
    }
    var W = w || 400, H = h || Math.round(W * 1.25);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">' + defs + bg + s + label + hi + txt + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* Placeholder product photos (swap for real packshots in the theme editor) */
  var PACK_PHOTO = {
    greens: '1610970881699-44a5587cabec', 'greens-citrus': '1611080626919-7cf5a9dbab5b',
    sleep: '1471864190281-a93a3070b6de', gut: '1631549916768-4119b2e5f926',
    immune: '1582979512210-99b6a53386f9', 'immune-berry': '1464965911861-746a04b4bca6',
    focus: '1504545102780-26774c1bb073', 'focus-plain': '1564890369478-c89ca6d9cde9',
    protein: '1593095948071-474c5cc2989d', 'protein-cacao': '1622484212850-eb596d769edc',
    hydrate: '1548839140-29a749e1cf4d', 'hydrate-citrus': '1611080626919-7cf5a9dbab5b',
    calm: '1608571423902-eed4a5ad8108', vitd: '1576426863848-c21f53c60b19',
    omega: '1584308666744-24d5c474f2ae', collagen: '1610725664285-7c57e6eeac3f',
    nightgummy: '1502741338009-cac2772e18bc', matcha: '1515823064-d6e0c04616a7',
    shaker: '1579722821273-0f6c7d44362f', 'case': '1607619056574-7b8d3ee536b2'
  };

  function img(id, w, h, fp) {
    if (!id) return null;
    if (id.indexOf('pack:') === 0) {
      var k = id.slice(5).replace(/-clear$/, '');
      if (!PACK_PHOTO[k]) return packSVG(id.slice(5), w, h);
      id = PACK_PHOTO[k];
    }
    var u = 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + w + (h ? '&h=' + h : '') + '&q=78';
    if (fp) u += '&crop=focalpoint&fp-x=' + fp[0] + '&fp-y=' + fp[1] + '&fp-z=' + fp[2];
    return u;
  }

  /* Flavour swatches: key → label + swatch colour */
  var FLAVOURS = {
    original: { label: 'Original', hex: '#2F7D4F' },
    citrus: { label: 'Citrus mint', hex: '#E58A2E' },
    orange: { label: 'Orange', hex: '#F08A24' },
    berry: { label: 'Mixed berry', hex: '#B3305A' },
    cacao: { label: 'Cacao', hex: '#6B4A35' },
    plain: { label: 'Unflavoured', hex: '#D9CDBB' },
    vanilla: { label: 'Vanilla', hex: '#EFE3CB' },
    lemon: { label: 'Lemon', hex: '#E9C23B' },
    blueberry: { label: 'Blueberry', hex: '#6D5BA8' },
    matcha: { label: 'Matcha', hex: '#8DB255' },
    none: { label: 'Unflavoured', hex: '#D9CDBB' },
    steel: { label: 'Brushed steel', hex: '#C9CFC8' },
    green: { label: 'Leaf green', hex: '#2F7D4F' }
  };

  var PACK3 = ['30-day', '60-day', '90-day'];
  var PLAN = [{ id: 'sub-30', name: 'Subscribe & save · every 30 days', note: 'Skip, pause or cancel any time', off: 0.2 }];

  /* goals: energy | sleep | gut | immunity | focus | fitness (used by "Shop by goal" and the home tabs)
     packPrices: price for each pack size (the 30-day price is `price`).
     gallery: extra lifestyle photos shown after the packshot in quick view. */
  var PRODUCTS = [
    { id: 1, handle: 'daily-greens', title: 'Daily Greens', type: 'Powders', goals: ['energy', 'gut'], stone: 'Spirulina, wheatgrass, apple', price: 49, compare: 0, rating: 4.9, reviews: 1284, badge: 'Best seller', tags: ['best'],
      photo: 'pack:greens', metals: ['original'], sizes: ['30-day'], packPrices: { '30-day': 49 }, sellingPlans: PLAN, stock: 48,
      gallery: ['1593095948071-474c5cc2989d', '1505576399279-565b52d4ac71'],
      desc: 'One scoop of 40 whole-food ingredients, including greens, fruit, fibre and probiotics. Mix with water or add to a smoothie each morning.' },
    { id: 2, handle: 'deep-sleep-magnesium', title: 'Deep Sleep Magnesium', type: 'Capsules', goals: ['sleep'], stone: 'Magnesium glycinate, L-theanine', price: 32, compare: 0, rating: 4.8, reviews: 642, badge: '', tags: [],
      photo: 'pack:sleep', metals: ['none'], sizes: ['30-day'], packPrices: { '30-day': 32 }, sellingPlans: PLAN, stock: 60,
      gallery: ['1520206183501-b80df61043c2'],
      desc: 'Gentle magnesium glycinate with L-theanine, made to fit an evening wind-down routine. Two capsules an hour before bed.' },
    { id: 3, handle: 'gut-balance-probiotic', title: 'Gut Balance Probiotic', type: 'Capsules', goals: ['gut', 'immunity'], stone: '10 probiotic strains, prebiotic fibre', price: 38, compare: 0, rating: 4.7, reviews: 518, badge: '', tags: [],
      photo: 'pack:gut', metals: ['none'], sizes: ['30-day'], packPrices: { '30-day': 38 }, sellingPlans: PLAN, stock: 9,
      gallery: ['1490645935967-10de6ba17061'],
      desc: 'Ten strains and 25 billion CFU in a shelf-stable capsule, with a prebiotic fibre to go with them. One a day with breakfast.' },
    { id: 4, handle: 'immune-c-zinc-gummies', title: 'Immune C + Zinc Gummies', type: 'Gummies', goals: ['immunity'], stone: 'Vitamin C, zinc, elderberry', price: 26, compare: 0, rating: 4.8, reviews: 903, badge: '', tags: ['new'],
      photo: 'pack:immune', metals: ['orange'], sizes: ['30-day'], packPrices: { '30-day': 26 }, sellingPlans: PLAN, stock: 70,
      gallery: ['1582979512210-99b6a53386f9'],
      desc: 'Chewy vegan gummies with vitamin C, zinc and elderberry. Vitamin C and zinc contribute to the normal function of the immune system.' },
    { id: 5, handle: 'focus-mushroom-blend', title: 'Focus Mushroom Blend', type: 'Powders', goals: ['focus', 'energy'], stone: 'Lion’s mane, cordyceps, cacao', price: 42, compare: 0, rating: 4.7, reviews: 377, badge: '', tags: [],
      photo: 'pack:focus', metals: ['cacao'], sizes: ['30-day'], packPrices: { '30-day': 42 }, sellingPlans: PLAN, stock: 35,
      gallery: ['1504545102780-26774c1bb073'],
      desc: 'Lion’s mane and cordyceps with organic cacao. Stir into coffee or warm milk for a smooth, low-sugar afternoon cup.' },
    { id: 6, handle: 'plant-protein', title: 'Plant Protein', type: 'Powders', goals: ['fitness'], stone: 'Pea and brown rice protein', price: 44, compare: 52, rating: 4.8, reviews: 1120, badge: '', tags: [],
      photo: 'pack:protein', metals: ['vanilla'], sizes: ['30-day'], packPrices: { '30-day': 44 }, sellingPlans: PLAN, stock: 40,
      gallery: ['1579722820308-d74e571900a9'],
      desc: '20 g of complete plant protein per scoop from pea and brown rice. Smooth, not chalky, with no added sugar.' },
    { id: 7, handle: 'hydrate-electrolyte-sticks', title: 'Hydrate Electrolyte Sticks', type: 'Powders', goals: ['fitness', 'energy'], stone: 'Sodium, potassium, magnesium', price: 28, compare: 0, rating: 4.9, reviews: 455, badge: 'New', tags: ['new'],
      photo: 'pack:hydrate', metals: ['berry'], sizes: ['20 sticks'], packPrices: { '20 sticks': 28 }, sellingPlans: PLAN, stock: 80,
      gallery: ['1548839140-29a749e1cf4d'],
      desc: 'A balanced mix of sodium, potassium and magnesium in a single-serve stick. Tear, pour into 500 ml of water and go.' },
    { id: 8, handle: 'ashwagandha-calm-drops', title: 'Ashwagandha Calm Drops', type: 'Drops', goals: ['sleep', 'focus'], stone: 'Ashwagandha root, lemon balm', price: 29, compare: 0, rating: 4.6, reviews: 214, badge: '', tags: [],
      photo: 'pack:calm', metals: ['none'], sizes: ['30 ml'], packPrices: { '30 ml': 29 }, sellingPlans: PLAN, stock: 22,
      gallery: ['1615485500704-8e990f9900f7'],
      desc: 'Ashwagandha root and lemon balm in easy liquid drops. Add a dropper to water or tea as part of your evening routine.' },
    { id: 9, handle: 'vitamin-d3-k2-drops', title: 'Vitamin D3 + K2 Drops', type: 'Drops', goals: ['immunity'], stone: 'Vitamin D3, vitamin K2', price: 22, compare: 0, rating: 4.9, reviews: 688, badge: '', tags: [],
      photo: 'pack:vitd', metals: ['none'], sizes: ['30 ml'], packPrices: { '30 ml': 22 }, sellingPlans: PLAN, stock: 55,
      gallery: ['1608571423902-eed4a5ad8108'],
      desc: 'Plant-based vitamin D3 with K2 in an olive oil base. Vitamin D contributes to the normal function of the immune system.' },
    { id: 10, handle: 'omega-3-algae-oil', title: 'Omega-3 Algae Oil', type: 'Capsules', goals: ['focus'], stone: 'Algae oil (DHA + EPA)', price: 34, compare: 0, rating: 4.7, reviews: 301, badge: '', tags: [],
      photo: 'pack:omega', metals: ['none'], sizes: ['30-day'], packPrices: { '30-day': 34 }, sellingPlans: PLAN, stock: 30,
      gallery: ['1576426863848-c21f53c60b19'],
      desc: 'Vegan omega-3 from algae, the same place fish get it from. DHA contributes to the maintenance of normal brain function.' },
    { id: 11, handle: 'glow-collagen', title: 'Glow Collagen Peptides', type: 'Powders', goals: ['fitness'], stone: 'Collagen peptides, vitamin C', price: 46, compare: 0, rating: 4.6, reviews: 198, badge: '', tags: [],
      photo: 'pack:collagen', metals: ['plain'], sizes: ['30-day'], packPrices: { '30-day': 46 }, sellingPlans: PLAN, stock: 0,
      gallery: ['1610725664285-7c57e6eeac3f'],
      desc: 'Unflavoured collagen peptides with vitamin C. Dissolves into hot or cold drinks without changing the taste.' },
    { id: 12, handle: 'night-gummies', title: 'Night Gummies', type: 'Gummies', goals: ['sleep'], stone: 'Chamomile, lemon balm, magnesium', price: 24, compare: 0, rating: 4.7, reviews: 266, badge: 'New', tags: ['new'],
      photo: 'pack:nightgummy', metals: ['blueberry'], sizes: ['30-day'], packPrices: { '30-day': 24 }, sellingPlans: PLAN, stock: 45,
      gallery: ['1541781774459-bb2af2f05b55'],
      desc: 'Blueberry gummies with chamomile, lemon balm and magnesium. Melatonin-free and part of a calm evening routine.' },
    { id: 13, handle: 'clean-energy-matcha', title: 'Clean Energy Matcha', type: 'Powders', goals: ['energy', 'focus'], stone: 'Ceremonial matcha, L-theanine', price: 36, compare: 0, rating: 4.8, reviews: 412, badge: '', tags: [],
      photo: 'pack:matcha', metals: ['matcha'], sizes: ['30-day'], packPrices: { '30-day': 36 }, sellingPlans: PLAN, stock: 38,
      gallery: ['1515823064-d6e0c04616a7'],
      desc: 'Stone-ground ceremonial matcha with L-theanine for a steady cup without the coffee crash. Whisk with hot water or oat milk.' },
    { id: 14, handle: 'steel-shaker', title: 'Steel Shaker Bottle', type: 'Accessories', goals: ['fitness'], stone: 'Stainless steel', price: 18, compare: 0, rating: 4.8, reviews: 156, badge: '', tags: [],
      photo: 'pack:shaker', metals: ['steel'], sizes: ['600 ml'], stock: 90,
      gallery: ['1517836357463-d25dfeac3438'],
      desc: 'A double-walled steel shaker with a mixing ball and a leak-proof lid. Keeps drinks cold for 12 hours.' },
    { id: 15, handle: 'weekly-pill-case', title: 'Weekly Pill Case', type: 'Accessories', goals: [], stone: 'Recycled plastic', price: 12, compare: 0, rating: 4.7, reviews: 88, badge: '', tags: [],
      photo: 'pack:case', metals: ['green'], sizes: ['7 days'], stock: 120,
      gallery: ['1471864190281-a93a3070b6de'],
      desc: 'Seven snap-shut compartments, one for each day, in a slim case that fits in any bag.' },

    { id: 20, handle: 'gift-card', title: 'Lagoon Gift Card', type: 'Gift card', goals: [], stone: 'None', price: 50, compare: 0, rating: null, reviews: 0, badge: '', tags: [],
      photo: null, giftCard: true, metals: ['none'], sizes: ['$25', '$50', '$100'], stock: 999, hidden: true,
      desc: 'Delivered by email on the date you choose, with your message. Never expires.' },
    { id: 21, handle: 'gift-box', title: 'Gift box', type: 'Gift wrap', goals: [], stone: 'None', price: 6, compare: 0, rating: null, reviews: 0, badge: '', tags: [],
      photo: null, giftWrap: true, metals: ['none'], sizes: ['Box and card'], stock: 999, hidden: true,
      desc: 'A recycled gift box with a handwritten card.' }
  ];

  /* Top up every product to 4 lifestyle photos so the product gallery and "Look closer" grid are full. */
  var GALLERY_POOL = {
    Powders: ['1505576399279-565b52d4ac71', '1540420773420-3366772f4999', '1490645935967-10de6ba17061', '1610970881699-44a5587cabec', '1515823064-d6e0c04616a7'],
    Capsules: ['1584308666744-24d5c474f2ae', '1631549916768-4119b2e5f926', '1607619056574-7b8d3ee536b2', '1576426863848-c21f53c60b19', '1490645935967-10de6ba17061'],
    Gummies: ['1502741338009-cac2772e18bc', '1582979512210-99b6a53386f9', '1541781774459-bb2af2f05b55', '1610725664285-7c57e6eeac3f', '1520206183501-b80df61043c2'],
    Drops: ['1608571423902-eed4a5ad8108', '1615485500704-8e990f9900f7', '1576426863848-c21f53c60b19', '1471864190281-a93a3070b6de', '1520206183501-b80df61043c2'],
    Accessories: ['1579722821273-0f6c7d44362f', '1517836357463-d25dfeac3438', '1607619056574-7b8d3ee536b2', '1548839140-29a749e1cf4d', '1593095948071-474c5cc2989d']
  };
  PRODUCTS.forEach(function (p) {
    var pool = GALLERY_POOL[p.type]; if (!pool || !p.gallery) return;
    var own = PACK_PHOTO[(p.photo || '').replace('pack:', '')];
    p.gallery = p.gallery.filter(function (id) { return id !== own; });
    pool.forEach(function (id) { if (p.gallery.length < 4 && id !== own && p.gallery.indexOf(id) < 0) p.gallery.push(id); });
  });


  var G = function (k) { return function (p) { return (p.goals || []).indexOf(k) > -1; }; };
  var T = function (t) { return function (p) { return p.type === t; }; };
  var COLLECTIONS = [
    { handle: 'all', title: 'All supplements', desc: 'Every Lagoon formula, third-party tested and made from whole-food ingredients.', image: '1490645935967-10de6ba17061' },
    { handle: 'energy', title: 'Energy', desc: 'Natural lift, no crash: greens, matcha and B vitamins.', image: '1484627147104-f5197bcd6651', match: G('energy') },
    { handle: 'sleep', title: 'Sleep', desc: 'Calming formulas for a relaxing evening routine.', image: '1520206183501-b80df61043c2', match: G('sleep') },
    { handle: 'gut', title: 'Gut Health', desc: 'Fibre, probiotics and greens for everyday digestion.', image: '1540420773420-3366772f4999', match: G('gut') },
    { handle: 'immunity', title: 'Immunity', desc: 'Vitamin C, D and zinc for everyday support.', image: '1582979512210-99b6a53386f9', match: G('immunity') },
    { handle: 'focus', title: 'Focus', desc: 'Functional mushrooms and adaptogens for clear, calm attention.', image: '1506126613408-eca07ce68773', match: G('focus') },
    { handle: 'fitness', title: 'Fitness', desc: 'Plant protein, electrolytes and kit for training days.', image: '1518611012118-696072aa579a', match: G('fitness') },
    { handle: 'powders', title: 'Powders', desc: 'Scoop, shake and go: greens, protein and more.', image: '1593095948071-474c5cc2989d', match: T('Powders') },
    { handle: 'capsules', title: 'Capsules', desc: 'Easy-to-swallow capsules for your daily routine.', image: '1471864190281-a93a3070b6de', match: T('Capsules') },
    { handle: 'gummies', title: 'Gummies', desc: 'Tasty chewables with no added sugar.', image: '1502741338009-cac2772e18bc', match: T('Gummies') },
    { handle: 'drops', title: 'Drops', desc: 'Liquid formulas you add to water or take under the tongue.', image: '1608571423902-eed4a5ad8108', match: T('Drops') },
    { handle: 'new', title: 'New in', desc: 'The latest formulas and flavours from the Lagoon lab.', image: '1515823064-d6e0c04616a7', match: function (p) { return p.tags.indexOf('new') > -1 || p.badge === 'New'; } },
    { handle: 'accessories', title: 'Accessories', desc: 'Shakers and cases that make your routine easy.', image: '1579722821273-0f6c7d44362f', match: T('Accessories') }
  ];

  var ARTICLES = [
    { id: 1, handle: 'supplement-routine', title: 'How to build a supplement routine you’ll stick to', tag: 'Guides', read: 5, date: '2 Dec 2026', author: 'Maya Lindqvist', image: '1512621776951-a57141f2eefd', excerpt: 'Start small, stack it onto a habit you already have, and keep it where you can see it.' },
    { id: 2, handle: 'magnesium-101', title: 'Magnesium 101: which type is which?', tag: 'Sleep', read: 4, date: '25 Nov 2026', author: 'Dr. Ana Ruiz', image: '1541781774459-bb2af2f05b55', excerpt: 'Glycinate, citrate, oxide: what the names mean and how to read a label.' },
    { id: 3, handle: 'what-is-in-greens', title: 'What is actually in a scoop of greens?', tag: 'Nutrition', read: 3, date: '18 Nov 2026', author: 'Maya Lindqvist', image: '1498837167922-ddd27525d352', excerpt: 'A look inside our 40 whole-food ingredients, from spirulina to acerola cherry.' },
    { id: 4, handle: 'hydration-training', title: 'Hydration for training days', tag: 'Fitness', read: 6, date: '11 Nov 2026', author: 'Sam Okafor', image: '1552674605-db6ffd4facb5', excerpt: 'How much to drink, when electrolytes help, and simple habits for long sessions.' }
  ];

  var GOALS = [
    { key: 'energy', title: 'Energy' }, { key: 'sleep', title: 'Sleep' }, { key: 'gut', title: 'Gut Health' },
    { key: 'immunity', title: 'Immunity' }, { key: 'focus', title: 'Focus' }, { key: 'fitness', title: 'Fitness' }
  ];

  return { img: img, packSVG: packSVG, METALS: FLAVOURS, FLAVOURS: FLAVOURS, PRODUCTS: PRODUCTS, GOALS: GOALS, COLLECTIONS: COLLECTIONS, ARTICLES: ARTICLES };
})();
