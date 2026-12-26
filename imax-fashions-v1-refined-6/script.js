/* I-Max Fashions · V1 Refined · shared chrome, data and interactions */
(function () {
  var R = document.body.getAttribute('data-root') || '';
  var PAGE = document.body.getAttribute('data-page') || 'home';
  var IMG = R + 'img/';

  /* ---------- icons ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    bag: '<path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
    bagplus: '<path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/><path d="M12 12v5M9.5 14.5h5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    ret: '<path d="M4 9h11a5 5 0 010 10H9"/><path d="M8 5L4 9l4 4"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v2a2.7 2.7 0 01-5.3 0 2.7 2.7 0 01-5.4 0A2.7 2.7 0 014 11z"/><path d="M5.5 13v7h13v-7"/>',
    filter: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    sort: '<path d="M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/>',
    note: '<path d="M6 4h9l3 3v13H6z"/><path d="M9 11h6M9 15h4"/>',
    ruler: '<path d="M3 15l12-12 6 6-12 12z"/><path d="M7 11l2 2M10 8l2 2M13 5l2 2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    zoom: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    ig: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6"/>',
    tt: '<path d="M14 4v10.5a3.5 3.5 0 11-3.5-3.5"/><path d="M14 4c.5 2.5 2.3 4 5 4"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>'
  };
  function ic(n, c) { return '<svg class="i' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }
  window.IC = ic;

  var LOGO = '<svg class="logo" viewBox="0 0 199 83" role="img" aria-label="I-Max Fashions"><defs><clipPath id="lgc"><rect x="0" y="6.6" width="199" height="43"/></clipPath></defs><g clip-path="url(#lgc)" fill="none" stroke="currentColor" stroke-width="6.7" stroke-miterlimit="20"><path d="M8.5,0V60"/><path stroke-width="6.2" d="M28.1,55L41.9,8.3L56,53.3L70.1,8.3L83.9,55"/><path d="M96.5,55L119,10L141.5,55"/><path d="M158,5L192.9,55M189.6,5L154,55"/></g><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5.6,75.2V61.9H13M5.6,68.2H12"/><path d="M29,75.2L34.6,61.3L40.3,75.2"/><path d="M66.0,63.6 C65.1,62 63.6,61.3 61.6,61.3 C59.0,61.3 57.4,62.7 57.4,64.6 C57.4,66.7 59.4,67.4 61.8,68.1 C64.3,68.8 66.3,69.7 66.3,71.8 C66.3,73.8 64.4,74.9 61.8,74.9 C59.5,74.9 57.6,74 56.9,72.4"/><path d="M83.6,61.3V75.2M93.2,61.3V75.2M83.6,68.2H93.2"/><path d="M112.4,61.3V75.2"/><ellipse cx="135.6" cy="68.2" rx="5.4" ry="6.9"/><path d="M159.6,75.2V61.3L169.2,75.2V61.3"/><path d="M193.0,63.6 C192.1,62 190.6,61.3 188.6,61.3 C186.0,61.3 184.4,62.7 184.4,64.6 C184.4,66.7 186.4,67.4 188.8,68.1 C191.3,68.8 193.3,69.7 193.3,71.8 C193.3,73.8 191.4,74.9 188.8,74.9 C186.5,74.9 184.6,74 183.9,72.4"/></g></svg>';

  /* ---------- products (real I-Max catalogue) ---------- */
  var SZ = ['S', 'M', 'L', 'XL', 'XXL'];
  var PR = [
    { id: 'montana', v: 'Carhartt', t: 'Montana Insulated Jacket', p: 159.99, img: '03e20db3d52d', alt: '85e223dbd1c5', sw: ['#1d1d1d', '#5a3d2b'], sizes: SZ, oos: ['XXL'], badge: 'Bestseller', g: 'men', cat: 'Jackets', col: 'Black' },
    { id: 'bartlett', v: 'Carhartt', t: 'Washed Duck Bartlett Jacket', p: 159.99, img: '13a4c19ff55f', sw: ['#55593f', '#1d1d1d'], sizes: SZ, g: 'men', cat: 'Jackets', col: 'Green' },
    { id: 'arctic', v: 'The North Face', t: 'Arctic Bomber Jacket', p: 300, img: 'c450a21155d8', sw: ['#1d1d1d', '#6b6b60', '#e9e4d8'], sizes: ['XS', 'S', 'M', 'L', 'XL'], badge: 'New', g: 'women', cat: 'Jackets', col: 'Black' },
    { id: 'buddha', v: 'True Religion', t: 'Buddha Logo Zip Hoodie', p: 79.99, img: '37b48c938229', sw: ['#1f2a4a', '#1d1d1d', '#8a8a86'], sizes: SZ, badge: 'New', g: 'men', cat: 'Hoodies', col: 'Navy' },
    { id: 'halfdome', v: 'The North Face', t: "Men's Half Dome Hoodie", p: 65, img: 'df162106c1c5', sw: ['#1f2a4a', '#1d1d1d'], sizes: SZ, g: 'men', cat: 'Hoodies', col: 'Navy' },
    { id: 'bbc', v: 'Billionaire Boys Club', t: 'Curve Pullover Hoodie', p: 148, img: '8de39bcd12a3', sw: ['#1d1d1d', '#d9d6cc'], sizes: SZ, oos: ['S'], badge: 'Few left', g: 'men', cat: 'Hoodies', col: 'Black' },
    { id: 'crystal', v: 'True Religion', t: 'Big T Crystal Zip Hoodie', p: 99.99, img: 'd694e6a6ff48', sw: ['#1d1d1d', '#d7cfc4'], sizes: ['XS', 'S', 'M', 'L', 'XL'], g: 'women', cat: 'Hoodies', col: 'Black' },
    { id: 'smoke', v: 'Smoke Rise', t: 'Unbreakable Cropped Hoodie', p: 59.99, img: '8b8aadff8720', sw: ['#1d1d1d'], sizes: ['M', 'L', 'XL', 'XXL', '3XL'], badge: 'New', g: 'men', cat: 'Hoodies', col: 'Black' },
    { id: 'proclub', v: 'Pro Club', t: 'Heavyweight Full Zip Hoodie', p: 49.99, was: 64.99, img: '8956aeae3cf5', sw: ['#5b4636', '#1d1d1d', '#8a8a86', '#1f2a4a'], sizes: SZ, g: 'men', cat: 'Hoodies', col: 'Brown' },
    { id: 'polo', v: 'Lacoste', t: 'L.12.12 Classic Fit Polo', p: 59.99, was: 89.5, img: '634aed1aa9ea', sw: ['#efe08a', '#ffffff'], sizes: ['S', 'M', 'XL', 'XXL', '3XL'], g: 'men', cat: 'Tops', col: 'Yellow' },
    { id: 'levis', v: "Levi's", t: '501 Original Fit Jeans', p: 79.5, img: '641de3568428', sw: ['#7d9ab8'], sizes: ['30', '32', '34', '36', '38'], g: 'men', cat: 'Jeans', col: 'Blue' },
    { id: 'backcourt', v: 'Lacoste', t: 'Backcourt Sneaker', p: 105, img: '41a2430bec4f', sw: ['#2c5b33', '#ffffff', '#1d1d1d'], sizes: ['8', '8.5', '9', '9.5', '10', '11'], badge: 'New', g: 'shoes', cat: 'Sneakers', col: 'Green' },
    { id: 'mule', v: 'Hunter', t: 'Puffer Slip-On Mule', p: 110, img: '8eb33aac6292', sw: ['#1d1d1d', '#8a8a86'], sizes: ['6', '7', '8', '9', '10', '11'], badge: 'Bestseller', g: 'shoes', cat: 'Slip-ons', col: 'Black' },
    { id: 'clubc', v: 'Reebok', t: 'Club C 85 Vintage', p: 85, img: '7a7151cc9598', sw: ['#f3f1ea', '#1d1d1d'], sizes: ['7', '8', '8.5', '9', '10', '11'], g: 'shoes', cat: 'Sneakers', col: 'White' },
    { id: 'moab', v: 'Merrell', t: 'Moab 3 Mid Waterproof', p: 165, img: '5d3a35ee5f3d', sw: ['#6a5a45'], sizes: ['8', '9', '9.5', '10', '11', '12'], g: 'shoes', cat: 'Boots', col: 'Brown' },
    { id: 'beanie', v: 'The North Face', t: 'Logo Box Cuffed Beanie', p: 35, img: 'deb12ea00b75', sw: ['#6b2a2a', '#1d1d1d', '#1f2a4a', '#c9c3b6'], sizes: ['One size'], g: 'acc', cat: 'Hats', col: 'Red' },
    { id: 'belt', v: 'True Religion', t: 'Studded Horseshoe Belt', p: 29.99, img: '94c3041cd4fa', sw: ['#7a4b2a', '#1d1d1d'], sizes: ['S', 'M', 'L'], g: 'acc', cat: 'Belts', col: 'Brown' }
  ];
  var BY = {}; PR.forEach(function (p) { BY[p.id] = p; });
  /* colour variants: [name, swatch, image] (first = the product's main image) */
  var CV = {
    montana: [['Black', '#1d1d1d'], ['Carhartt Brown', '#5a3d2b', 'v/montana-1']],
    bartlett: [['Moss', '#55593f'], ['Black', '#1d1d1d', 'v/bartlett-1']],
    arctic: [['TNF Black', '#1d1d1d'], ['Midnight Petrol', '#1f5566', 'v/arctic-1'], ['Forest Olive', '#5a6a22', 'v/arctic-2'], ['Dark Chestnut', '#4a3d31', 'v/arctic-3']],
    buddha: [['True Navy', '#1f2a4a'], ['Oatmeal', '#dcd6c8', 'v/buddha-1'], ['Ruby Red', '#c0272d', 'v/buddha-2']],
    halfdome: [['Summit Navy', '#1f2a4a'], ['Mid Grey Heather', '#8a8a8a', 'v/halfdome-1'], ['TNF Black', '#1d1d1d', 'v/halfdome-2'], ['Light Grey Heather', '#c9c9cb', 'v/halfdome-3']],
    bbc: [['Black', '#1d1d1d'], ['Pomegranate', '#7a1f2b', 'v/bbc-1']],
    crystal: [['Black', '#1d1d1d'], ['Red', '#c8202a', 'v/crystal-1']],
    proclub: [['Brown', '#5b4636'], ['Charcoal', '#4a4a4c', 'v/proclub-1'], ['White', '#f4f4f4', 'v/proclub-2'], ['Maroon', '#6b1f2e', 'v/proclub-3']],
    polo: [['Napolitan Yellow', '#efe08a'], ['White', '#ffffff', 'v/polo-1'], ['Navy', '#1c2238', 'v/polo-2'], ['Black', '#1d1d1d', 'v/polo-3']],
    backcourt: [['Green / Off White', '#2c5b33'], ['White / Off White', '#f1eee4', 'v/backcourt-1'], ['Black / Off White', '#1d1d1d', 'v/backcourt-2'], ['Navy / Off White', '#2a2f45', 'v/backcourt-3']],
    mule: [['Black', '#1d1d1d'], ['White', '#f1efe9', 'v/mule-1'], ['Red', '#d0262b', 'v/mule-2']],
    clubc: [['White / Navy', '#f3f1ea'], ['Black / Charcoal', '#1d1d1d', 'v/clubc-1']],
    beanie: [['TNF Red', '#a8232b'], ['TNF Black', '#1d1d1d', 'v/beanie-1'], ['Medium Grey', '#9a9a9a', 'v/beanie-2'], ['Midnight Petrol', '#1f5566', 'v/beanie-3']]
  };
  PR.forEach(function (p) {
    var v = CV[p.id] || [[p.col, p.sw[0]]];
    p.cv = v.map(function (x) { return { n: x[0], c: x[1], img: x[2] || p.img }; });
    p.sw = p.cv.map(function (x) { return x.c; });
  });
  window.IMX = { PR: PR, BY: BY };
  function cvOf(p, c) { return p.cv[Math.min(+c || 0, p.cv.length - 1)]; }
  window.cvOf = cvOf;

  function money(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  function pimg(id) { return IMG + id + '.jpg'; }

  window.cardHTML = function (p, opt) {
    opt = opt || {};
    var b = '';
    if (opt.rank) b = '<span class="rank">' + opt.rank + '</span>';
    else if (p.was) b = '<span class="badge sale">-' + Math.round((1 - p.p / p.was) * 100) + '%</span>';
    else if (p.badge) b = '<span class="badge' + (p.badge === 'New' ? ' dark' : '') + '">' + p.badge + '</span>';
    var url = R + 'product/?p=' + p.id;
    var sw = p.cv.slice(0, 4).map(function (c, i) { return '<button type="button" class="sd' + (i === 0 ? ' on' : '') + '" data-swc="' + i + '" style="background:' + c.c + '" aria-label="' + c.n + '" title="' + c.n + '"' + (i === 0 ? ' aria-pressed="true"' : ' aria-pressed="false"') + '></button>'; }).join('');
    var sizes = p.sizes.map(function (s) { var o = p.oos && p.oos.indexOf(s) > -1; return '<button type="button" data-qadd="' + p.id + '" data-size="' + s + '"' + (o ? ' disabled style="opacity:.35;text-decoration:line-through"' : '') + '>' + s + '</button>'; }).join('');
    return '<article class="card" data-id="' + p.id + '" data-c="0"><div class="mwrap">' +
      '<a class="media" href="' + url + '" aria-label="' + p.v + ' ' + p.t + '">' + b +
      '<img class="main' + (p.alt ? ' has-alt' : '') + '" src="' + pimg(p.img) + '" alt="' + p.v + ' ' + p.t + '" loading="lazy">' +
      (p.alt ? '<img class="alt" src="' + pimg(p.alt) + '" alt="" loading="lazy">' : '') + '</a>' +
      '<button class="fav" type="button" aria-label="Save">' + ic('heart') + '</button>' +
      '<button class="qa" type="button" data-qv="' + p.id + '" aria-label="Quick add ' + p.t + '">' + ic('bagplus') + '</button>' +
      '<div class="qsizes"><p>QUICK ADD · SELECT SIZE</p><div class="sz">' + sizes + '</div></div></div>' +
      '<div class="info"><span class="vendor">' + p.v + '</span><a class="title" href="' + url + '">' + p.t + '</a>' +
      '<span class="price">' + (p.was ? '<span class="now">' + money(p.p) + '</span><s>' + money(p.was) + '</s>' : money(p.p)) + '</span>' +
      '<span class="swatches">' + sw + '<small>' + (p.cv.length > 1 ? p.cv.length + ' colors' : p.cv[0].n) + '</small></span></div></article>';
  };

  /* ---------- chrome ---------- */
  function headerHTML() {
    var nav = [['New', 'collection/?c=new', 'new'], ['Men', 'collection/', 'men'], ['Women', 'collection/?c=women', 'women'], ['Shoes', 'collection/?c=shoes', 'shoes'], ['Accessories', 'collection/?c=acc'], ['Brands', 'brands/', 'brands'], ['Sale', 'collection/?c=sale']];
    return '<div class="announce"><span><b>Free U.S. shipping</b> over $50</span><span class="sep hide-m">|</span><span class="hide-m">Free 30-day returns</span><span class="sep hide-m">|</span><span class="hide-m">Pickup in Brooklyn in 2 hours</span></div>' +
      '<header class="hdr" id="hdr"><div class="wrap">' +
      '<div style="display:flex;align-items:center;gap:4px"><button class="icon-btn m-only" data-open="menu" aria-label="Menu">' + ic('menu') + '</button>' +
      '<a class="logo-link d-only" href="' + R + './" aria-label="I-Max Fashions home">' + LOGO + '</a>' +
      '<button class="icon-btn m-only" data-open="search" aria-label="Search" style="visibility:hidden">' + ic('search') + '</button></div>' +
      '<div><nav><ul class="nav">' + nav.map(function (n) { return '<li data-mega="' + (n[2] || '') + '"><a href="' + R + n[1] + '"' + (n[0] === 'Sale' ? ' class="sale"' : '') + '>' + n[0] + '</a></li>'; }).join('') + '</ul></nav>' +
      '<a class="logo-link m-only" href="' + R + './" aria-label="I-Max Fashions home" style="justify-content:center">' + LOGO + '</a></div>' +
      '<div class="hdr-r"><button class="hdr-search" data-open="search">' + ic('search') + '<span>Search for...</span></button>' +
      '<button class="icon-btn m-only" data-open="search" aria-label="Search">' + ic('search') + '</button>' +
      '<a class="icon-btn d-only" href="#" aria-label="Account">' + ic('user') + '</a>' +
      '<button class="icon-btn" data-open="cart" aria-label="Bag">' + ic('bag') + '<span class="count" data-count>0</span></button></div>' +
      '</div>' + megaHTML() + '</header>';
  }
  function megaHTML() {
    function slug(i) { return i.toLowerCase().replace(/[^a-z0-9]/g, ''); }
    function col(h, items, brand) { return '<div class="mm-c"><h4>' + h + '</h4><ul>' + items.map(function (i) { return '<li><a href="' + R + (brand ? 'collection/?brand=' + slug(i) : 'collection/') + '">' + i + '</a></li>'; }).join('') + '</ul></div>'; }
    function all(label, href) { return '<div class="wrap mega-foot"><a class="mega-all" href="' + R + href + '">' + label + ' <span aria-hidden="true">→</span></a></div>'; }
    var men = '<div class="mega" data-panel="men"><div class="wrap">' +
      col('Clothing', ['Jackets & coats', 'Hoodies & sweatshirts', 'T-shirts', 'Polos', 'Jeans', 'Joggers']) +
      col('Footwear', ['Sneakers', 'Boots', 'Slides & slip-ons', 'Rain boots']) +
      col('Top brands', ['Carhartt', 'The North Face', 'True Religion', "Levi's", 'Billionaire Boys Club', 'Pro Club'], 1) +
      '<div class="mega-promos"><a class="promo" href="' + R + 'collection/"><img src="' + IMG + 'cat-men.jpg" alt=""><span>Winter layers</span></a><a class="promo" href="' + R + 'collection/?c=shoes"><img src="' + IMG + 'cat-shoes.jpg" alt=""><span>Sneaker rotation</span></a></div></div>' + all('Shop all Men', 'collection/') + '</div>';
    var women = '<div class="mega" data-panel="women"><div class="wrap">' +
      col('Clothing', ['Jackets & puffers', 'Hoodies', 'Tops', 'Jeans', 'Sets']) +
      col('Footwear', ['Sneakers', 'Boots', 'Rain boots', 'Slides']) +
      col('Top brands', ['The North Face', 'True Religion', 'Hunter', 'Lacoste', 'Reebok'], 1) +
      '<div class="mega-promos"><a class="promo" href="' + R + 'collection/?c=women"><img src="' + IMG + 'cat-women.jpg" alt=""><span>New for her</span></a><a class="promo" href="' + R + 'collection/?c=women"><img src="' + IMG + 'edit-cold.jpg" alt=""><span>Cold-weather edit</span></a></div></div>' + all('Shop all Women', 'collection/?c=women') + '</div>';
    var shoes = '<div class="mega" data-panel="shoes"><div class="wrap">' +
      col('Men', ['Sneakers', 'Boots', 'Slip-ons']) + col('Women', ['Sneakers', 'Boots', 'Rain boots']) + col('Brands', ['Reebok', 'Lacoste', 'Hunter', 'Merrell', 'Timberland'], 1) +
      '<div class="mega-promos"><a class="promo" href="' + R + 'collection/?c=shoes"><img src="' + IMG + 'af1.jpg" alt=""><span>Clean whites</span></a><a class="promo" href="' + R + 'collection/?c=shoes"><img src="' + IMG + 'edit-sneaker.jpg" alt=""><span>Wheat season</span></a></div></div>' + all('Shop all Shoes', 'collection/?c=shoes') + '</div>';
    var brands = '<div class="mega mega-brands" data-panel="brands"><div class="wrap">' +
      col('A – C', ['47 Brand', 'Billionaire Boys Club', 'Carhartt', 'Champion'], 1) + col('D – L', ['Hunter', 'Keds', 'Lacoste', "Levi's"], 1) + col('M – R', ['Merrell', 'Pro Club', 'Reebok', 'Rothco'], 1) + col('S – Z', ['Smoke Rise', 'Sprayground', 'The North Face', 'True Religion'], 1) +
      '<div class="mega-promos" style="grid-template-columns:1fr"><a class="promo" style="aspect-ratio:16/11" href="' + R + 'brands/"><img src="' + IMG + 'store.jpg" alt="" style="filter:grayscale(1)"><span>All 25+ brands, one Brooklyn store</span></a></div></div>' + all('View all brands A–Z', 'brands/') + '</div>';
    return men + women + shoes + brands;
  }
  function footerHTML() {
    function col(h, items) { return '<div><h5>' + h + '</h5><ul>' + items.map(function (i) { return '<li><a href="' + R + 'collection/">' + i + '</a></li>'; }).join('') + '</ul></div>'; }
    return '<footer class="foot"><div class="wrap"><div class="cols"><div><a href="' + R + './" class="logo-link" aria-label="I-Max Fashions home">' + LOGO + '</a><p class="about">A Brooklyn multi-brand store for name-brand streetwear, sneakers and boots. 100% authentic, since day one.</p>' +
      '<div class="social"><a href="#" aria-label="Instagram">' + ic('ig') + '</a><a href="#" aria-label="TikTok">' + ic('tt') + '</a><a href="#" aria-label="Facebook">' + ic('fb') + '</a></div></div>' +
      col('Shop', ['New arrivals', 'Men', 'Women', 'Shoes', 'Sale']) + col('Brands', ['Carhartt', 'The North Face', 'True Religion', "Levi's", 'All brands A–Z']).replace('href="' + R + 'collection/">All brands', 'href="' + R + 'brands/">All brands') +
      col('Help', ['Shipping', 'Returns & exchanges', 'Size guide', 'Track order', 'Contact us']) +
      '<div><h5>Visit</h5><ul><li>1466 Rockaway Pkwy</li><li>Brooklyn, NY 11236</li><li><a href="tel:7182720196">(718) 272-0196</a></li><li><a href="https://maps.google.com/?q=1466+Rockaway+Pkwy+Brooklyn+NY+11236">Get directions</a></li></ul></div></div>' +
      '<div class="legal"><span>© 2026 I-Max Fashions. Brooklyn, NY.</span><div class="pays"><span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>PAYPAL</span><span>SHOP PAY</span><span>APPLE PAY</span><span>G PAY</span></div></div></div></footer>';
  }
  function overlaysHTML() {
    var pop = ['Carhartt jacket', 'North Face puffer', 'Pro Club hoodie', 'Levi\'s 501', 'Hunter boots', 'Club C', 'Beanies'];
    return '<div class="scrim" id="scrim"></div>' +
      /* cart drawer */
      '<aside class="drawer" id="cart" aria-label="Bag"><div class="dh"><h3>Your bag <small data-count-t></small></h3><button class="x" data-close aria-label="Close">' + ic('x') + '</button></div><div class="db" id="cartBody"></div><div class="df" id="cartFoot"></div></aside>' +
      /* menu drawer */
      '<aside class="drawer left mm" id="menu" aria-label="Menu"><div class="dh">' + '<a href="' + R + './" aria-label="I-Max Fashions home">' + LOGO + '</a><button class="x" data-close aria-label="Close">' + ic('x') + '</button></div><div class="db">' +
      '<div class="mm-tabs"><button class="on" data-mmtab="men">Men</button><button data-mmtab="women">Women</button></div>' +
      '<div class="mm-list" data-mm="men">' + ['New arrivals', 'Jackets & coats', 'Hoodies & sweatshirts', 'T-shirts & polos', 'Jeans & pants', 'Sneakers', 'Boots', 'Accessories', 'Brands A–Z'].map(function (l) { return '<a href="' + R + (l === 'Brands A–Z' ? 'brands/' : 'collection/') + '">' + l + ic('chev') + '</a>'; }).join('') + '<a class="mm-all" href="' + R + 'collection/">Shop all Men' + ic('chev') + '</a>' + '<a class="sale" href="' + R + 'collection/?c=sale">Sale' + ic('chev') + '</a></div>' +
      '<div class="mm-list" data-mm="women" hidden>' + ['New arrivals', 'Jackets & puffers', 'Hoodies', 'Tops', 'Jeans', 'Sneakers', 'Boots & rain boots', 'Accessories', 'Brands A–Z'].map(function (l) { return '<a href="' + R + (l === 'Brands A–Z' ? 'brands/' : 'collection/?c=women') + '">' + l + ic('chev') + '</a>'; }).join('') + '<a class="mm-all" href="' + R + 'collection/?c=women">Shop all Women' + ic('chev') + '</a>' + '<a class="sale" href="' + R + 'collection/?c=sale">Sale' + ic('chev') + '</a></div>' +
      '<div class="mm-promo"><a class="promo" href="' + R + 'collection/"><img src="' + IMG + 'edit-cold.jpg" alt=""><span>Cold-weather edit</span></a><a class="promo" href="' + R + 'collection/?c=shoes"><img src="' + IMG + 'cat-shoes.jpg" alt=""><span>Sneakers</span></a></div>' +
      '<div class="mm-foot"><a href="#">' + ic('user') + 'Sign in / Create account</a><a href="#">' + ic('truck') + 'Track my order</a><a href="https://maps.google.com/?q=1466+Rockaway+Pkwy+Brooklyn+NY+11236">' + ic('pin') + '1466 Rockaway Pkwy, Brooklyn</a><a href="tel:7182720196">' + ic('phone') + '(718) 272-0196</a></div></div></aside>' +
      /* search drawer */
      '<aside class="drawer search-d" id="search" aria-label="Search"><div class="top"><label class="in">' + ic('search') + '<input id="q" type="search" placeholder="Search for..." autocomplete="off"></label><button class="x" data-close aria-label="Close">' + ic('x') + '</button></div>' +
      '<div class="db"><div class="s-cols" id="sIdle"><div><h4>Popular searches</h4><div class="s-pop">' + pop.map(function (q) { return '<button class="chip" data-q="' + q + '">' + q + '</button>'; }).join('') + '</div></div>' +
      '<div><h4>Trending now</h4><div class="s-res" id="sTrend"></div></div></div>' +
      '<div class="s-cols" id="sLive" hidden><div><h4>Suggestions</h4><ul class="s-sug" id="sSug"></ul></div><div><div class="s-head"><h4 id="sTitle">Products</h4><a class="s-all" id="sAll" href="#">See all results</a></div><div class="s-res" id="sRes"></div></div></div>' +
      '<div class="s-none" id="sNone" hidden><p class="s-none-t" id="sNoneT"></p><p class="s-none-s">Check the spelling, or try a brand or product, like "Carhartt" or "hoodie".</p><button type="button" class="btn btn-line btn-sm" id="sEdit">Edit search</button></div></div></aside>' +
      /* quick view */
      '<div class="qv" id="qv" role="dialog" aria-label="Quick add"><div class="ph"><img id="qvImg" alt=""></div><div class="bd"><span class="grab"></span><button class="x" data-close aria-label="Close">' + ic('x') + '</button>' +
      '<div class="mini"><img id="qvMini" alt=""><div><span class="v" id="qvV2"></span><a id="qvFull2" href="#" class="qv-tl"><h3 id="qvT2"></h3></a><div class="pr" id="qvP2"></div></div></div>' +
      '<div class="head-d"><span class="v" id="qvV"></span><a id="qvFull" href="#" class="qv-tl"><h3 id="qvT"></h3></a><div class="pr" id="qvP"></div></div>' +
      '<div class="lbl-row"><span>Color: <b id="qvCol"></b></span></div><div class="swatches qv-sw" id="qvSw"></div>' +
      '<div class="lbl-row"><span>Size: <b id="qvSel">Select a size</b></span><button type="button" data-open-chart>Size guide</button></div><div class="sizes" id="qvSizes"></div><p class="hint" id="qvHint"></p>' +
      '<div class="acts"><button class="btn btn-dark btn-block" id="qvAdd">' + ic('bag') + '<span id="qvAddT">Select a size</span></button></div></div></div>' +
      /* size chart */
      '<aside class="drawer chart" id="chart" aria-label="Size guide"><div class="dh"><h3>Size guide</h3><button class="x" data-close aria-label="Close">' + ic('x') + '</button></div><div class="db"><p class="eyebrow">Men\'s tops & jackets · inches</p><table><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Sleeve</th></tr><tr><td>S</td><td>34–36</td><td>28–30</td><td>32.5</td></tr><tr><td>M</td><td>38–40</td><td>32–34</td><td>33.5</td></tr><tr><td>L</td><td>42–44</td><td>36–38</td><td>34.5</td></tr><tr><td>XL</td><td>46–48</td><td>40–42</td><td>35.5</td></tr><tr><td>XXL</td><td>50–52</td><td>44–46</td><td>36.5</td></tr></table><p class="tip"><b>Between sizes?</b> Size up if you layer a hoodie underneath. Still unsure? Call the store at (718) 272-0196 and we\'ll measure one for you.</p></div></aside>' +
      /* toast + dock */
      '<div class="toast" id="toast">' + ic('check') + '<span id="toastT">Added to bag</span></div>' +
      '<nav class="dock" aria-label="Mobile dock"><a href="' + R + './"' + (PAGE === 'home' ? ' class="on"' : '') + '>' + ic('home') + 'Home</a><button data-open="menu">' + ic('menu') + 'Menu</button><button data-open="search">' + ic('search') + 'Search</button><a href="' + R + 'collection/"' + (PAGE === 'collection' ? ' class="on"' : '') + '>' + ic('grid') + 'Shop</a><button data-open="cart">' + ic('bag') + 'Bag<span class="count" data-count>0</span></button><a href="#">' + ic('user') + 'Account</a></nav>' +
      '<a class="cnote" href="' + R + 'concept-review/"><i></i>Concept<span> theme notes</span></a>';
  }
  var top = document.getElementById('top'); if (top) top.outerHTML = headerHTML();
  var ft = document.getElementById('foot'); if (ft) ft.outerHTML = footerHTML();
  /* mobile footer: collapsible link groups (Concept: footer menus collapse on mobile) */
  document.querySelectorAll('.foot .cols h5').forEach(function (h) {
    h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-expanded', 'false');
    function tg() { var o = h.parentElement.classList.toggle('open'); h.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    h.addEventListener('click', tg); h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg(); } });
  });
  document.body.insertAdjacentHTML('beforeend', overlaysHTML());

  /* ---------- render [data-products] ---------- */
  function renderLists() {
    document.querySelectorAll('[data-products]').forEach(function (el) {
      var ids = el.getAttribute('data-products').split(',');
      var ranked = el.hasAttribute('data-rank');
      el.innerHTML = ids.map(function (id, i) { return BY[id] ? cardHTML(BY[id], ranked ? { rank: i + 1 } : 0) : ''; }).join('');
    });
  }
  renderLists();
  window.renderLists = renderLists;

  /* ---------- cart state ---------- */
  var KEY = 'imx_v1r_cart';
  var cart;
  try { cart = JSON.parse(localStorage.getItem(KEY)); } catch (e) { cart = null; }
  if (!cart) cart = [{ id: 'montana', s: 'L', q: 1 }, { id: 'beanie', s: 'One size', q: 1 }];
  function qvLabel() { var t = document.getElementById('qvAddT'); if (!t || !qvState) return; var p = BY[qvState.id]; t.textContent = qvState.s ? 'Add to bag · ' + money(p.p) : 'Select a size'; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function count() { return cart.reduce(function (a, l) { return a + l.q; }, 0); }
  function subtotal() { return cart.reduce(function (a, l) { return a + BY[l.id].p * l.q; }, 0); }
  var FREE = 50;
  function renderCart() {
    var n = count();
    document.querySelectorAll('[data-count]').forEach(function (c) { c.textContent = n; c.style.display = n ? '' : 'none'; });
    var t = document.querySelector('[data-count-t]'); if (t) t.textContent = '(' + n + ')';
    var body = document.getElementById('cartBody'), foot = document.getElementById('cartFoot');
    if (!body) return;
    if (!n) {
      body.innerHTML = '<div class="empty">' + ic('bag') + '<h3 class="h3">Your bag is empty</h3><p>Start with what Brooklyn is wearing this week.</p><div class="chips"><a class="chip" href="' + R + 'collection/">Men</a><a class="chip" href="' + R + 'collection/?c=women">Women</a><a class="chip" href="' + R + 'collection/?c=shoes">Sneakers</a><a class="chip" href="' + R + 'collection/?c=new">New arrivals</a></div></div>';
      foot.innerHTML = '<a class="btn btn-dark btn-block" href="' + R + 'collection/">Continue shopping</a>';
      return;
    }
    var st = subtotal(), left = Math.max(0, FREE - st), pct = Math.min(100, st / FREE * 100);
    var html = '<div class="ship"><p>' + (left > 0 ? 'You\'re <b>' + money(left) + '</b> away from <b>free shipping</b>' : '<b>You\'ve unlocked free U.S. shipping</b> ✓') + '</p><div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    html += cart.map(function (l, i) {
      var p = BY[l.id];
      var cv = cvOf(p, l.c);
      return '<div class="line"><a href="' + R + 'product/?p=' + p.id + (l.c ? '&c=' + l.c : '') + '" aria-label="View ' + p.t + '"><img src="' + pimg(cv.img) + '" alt=""></a><div><div class="v">' + p.v + '</div><div class="t">' + p.t + '</div><div class="o">' + cv.n + ' / ' + l.s + '</div>' +
        '<div class="qty"><button data-dec="' + i + '" aria-label="Decrease">−</button><span>' + l.q + '</span><button data-inc="' + i + '" aria-label="Increase">+</button></div></div>' +
        '<div class="r"><span class="pr">' + money(p.p * l.q) + '</span><button class="rm" data-rm="' + i + '">Remove</button></div></div>';
    }).join('');
    var inCart = cart.map(function (l) { return l.id; });
    var ups = ['beanie', 'belt', 'proclub', 'clubc', 'halfdome'].filter(function (id) { return inCart.indexOf(id) < 0; }).slice(0, 2);
    if (ups.length) html += '<div class="ups ups-v"><h4>You may also like</h4><div class="row">' + ups.map(function (id) {
      var p = BY[id];
      return '<div class="up"><img src="' + pimg(p.img) + '" alt=""><div><div class="t">' + p.v + ' ' + p.t + '</div><div class="p">' + money(p.p) + '</div></div><button data-qv="' + id + '">Add</button></div>';
    }).join('') + '</div></div>';
    body.innerHTML = html;
    var tot = st;
    foot.innerHTML = '<div class="sub"><span>Subtotal</span><span>' + money(tot) + '</span></div><p>Taxes and shipping calculated at checkout. Or 4 payments of ' + money(tot / 4) + ' with Shop Pay.</p>' +
      '<a class="btn btn-dark btn-block" href="#" style="height:54px">' + ic('lock') + 'Checkout</a><p class="pay-note">Shop Pay, Apple Pay &amp; Google Pay available at checkout</p>';
  }
  function addToCart(id, s, c) {
    c = +c || 0;
    var f = cart.filter(function (l) { return l.id === id && l.s === s && (+l.c || 0) === c; })[0];
    if (f) f.q++; else cart.push({ id: id, s: s, q: 1, c: c });
    save(); renderCart(); closeAll(); setTimeout(function () { openP('cart'); }, 160);
  }
  window.addToCart = addToCart;

  /* ---------- open / close ---------- */
  var scrim = document.getElementById('scrim');
  function openP(id) {
    closeAll(true);
    var el = document.getElementById(id); if (!el) return;
    el.classList.add('open'); scrim.classList.add('on'); document.body.classList.add('lock');
    if (id === 'search') { setTimeout(function () { var q = document.getElementById('q'); q && q.focus(); }, 300); renderSearch(''); }
  }
  function closeAll(keep) {
    document.querySelectorAll('.drawer.open,.qv.open').forEach(function (d) { d.classList.remove('open'); });
    if (!keep) { scrim.classList.remove('on'); document.body.classList.remove('lock'); }
  }
  window.openP = openP; window.closeAll = closeAll;
  scrim.addEventListener('click', function () { closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); closeDD(); } });

  /* ---------- quick view ---------- */
  var qvState = { id: null, s: null, c: 0 };
  function qvColor() {
    var p = BY[qvState.id], cv = cvOf(p, qvState.c);
    document.getElementById('qvImg').src = pimg(cv.img); document.getElementById('qvMini').src = pimg(cv.img);
    document.getElementById('qvCol').textContent = cv.n;
    document.getElementById('qvSw').innerHTML = p.cv.map(function (x, i) { return '<button type="button" class="sd' + (i === qvState.c ? ' on' : '') + '" data-qvc="' + i + '" style="background:' + x.c + '" aria-label="' + x.n + '" title="' + x.n + '"></button>'; }).join('');
    document.getElementById('qvFull').href = document.getElementById('qvFull2').href = R + 'product/?p=' + p.id + (qvState.c ? '&c=' + qvState.c : '');
  }
  function openQV(id, c) {
    var p = BY[id]; qvState = { id: id, s: p.sizes.length === 1 ? p.sizes[0] : null, c: Math.min(+c || 0, p.cv.length - 1) };
    ['', '2'].forEach(function (k) {
      document.getElementById('qvV' + k).textContent = p.v; document.getElementById('qvT' + k).textContent = p.t;
      document.getElementById('qvP' + k).innerHTML = p.was ? '<span style="color:var(--sale)">' + money(p.p) + '</span> <s style="color:var(--faint);font-weight:400">' + money(p.was) + '</s>' : money(p.p);
    });
    document.getElementById('qvSizes').innerHTML = p.sizes.map(function (s) { var o = p.oos && p.oos.indexOf(s) > -1; return '<button type="button" data-qvs="' + s + '"' + (o ? ' class="oos" disabled' : (s === qvState.s ? ' class="on"' : '')) + '>' + s + '</button>'; }).join('');
    document.getElementById('qvSel').textContent = qvState.s || 'Select a size';
    var one = p.sizes.length === 1; document.getElementById('qvSizes').classList.toggle('is-one', one); document.getElementById('qvSizes').previousElementSibling.classList.toggle('is-one', one);
    var h = document.getElementById('qvHint'); h.className = 'hint'; h.textContent = p.oos ? 'Size ' + p.oos.join(', ') + ' sold out online · check in store.' : '';
    qvLabel();
    qvColor();
    openP('qv');
  }
  window.openQV = openQV;

  /* card colour swatches: swap photo, label and links */
  function pickCardColor(btn) {
    var card = btn.closest('.card'); if (!card) return;
    var p = BY[card.getAttribute('data-id')], i = +btn.getAttribute('data-swc'), cv = cvOf(p, i);
    card.setAttribute('data-c', i);
    card.querySelectorAll('[data-swc]').forEach(function (b) { var on = b === btn; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    var img = card.querySelector('img.main'); img.src = pimg(cv.img); img.alt = p.v + ' ' + p.t + ' in ' + cv.n;
    card.classList.toggle('alt-off', i > 0);
    var lbl = card.querySelector('.swatches small'); if (lbl) lbl.textContent = cv.n;
    var href = R + 'product/?p=' + p.id + (i ? '&c=' + i : '');
    card.querySelectorAll('a.media, a.title').forEach(function (a) { a.href = href; });
  }

  /* ---------- search ---------- */
  function srCard(p) { return '<a href="' + R + 'product/?p=' + p.id + '"><span class="sr-im"><img src="' + pimg(p.img) + '" alt=""></span><span class="sr-tx"><small>' + p.v + '</small><b>' + p.t + '</b><span class="sr-p">' + (p.was ? '<span style="color:var(--sale)">' + money(p.p) + '</span> <s>' + money(p.was) + '</s>' : money(p.p)) + '</span></span></a>'; }
  function searchMatch(q) { var w = q.toLowerCase().trim().split(/\s+/).filter(Boolean); return PR.filter(function (p) { var hay = (p.v + ' ' + p.t + ' ' + p.cat + ' ' + p.g + ' ' + (p.cv || []).map(function (c) { return c.n; }).join(' ')).toLowerCase(); return w.every(function (x) { return hay.indexOf(x) > -1; }); }); }
  window.searchMatch = searchMatch;
  function renderSearch(q) {
    var idle = document.getElementById('sIdle'); if (!idle) return;
    var live = document.getElementById('sLive'), none = document.getElementById('sNone');
    document.getElementById('sTrend').innerHTML = ['montana', 'arctic', 'proclub', 'clubc'].map(function (i) { return srCard(BY[i]); }).join('');
    q = (q || '').trim();
    if (!q) { idle.hidden = false; live.hidden = true; none.hidden = true; return; }
    idle.hidden = true;
    var list = searchMatch(q), ql = q.toLowerCase();
    if (!list.length) { live.hidden = true; none.hidden = false; document.getElementById('sNoneT').textContent = 'No results for "' + q + '"'; return; }
    none.hidden = true; live.hidden = false;
    var sug = [], add = function (t) { if (sug.indexOf(t) < 0 && sug.length < 6) sug.push(t); };
    list.forEach(function (p) { if (p.v.toLowerCase().indexOf(ql) > -1 || ql.indexOf(p.v.toLowerCase().split(' ')[0]) > -1) add(p.v); });
    list.forEach(function (p) { add((p.v.split(' ')[0] === 'The' ? p.v : p.v) + ' ' + p.cat.toLowerCase()); });
    list.forEach(function (p) { add(p.t); });
    function hl(t) { var i = t.toLowerCase().indexOf(ql); return i < 0 ? t : t.slice(0, i) + '<b>' + t.slice(i, i + ql.length) + '</b>' + t.slice(i + ql.length); }
    document.getElementById('sSug').innerHTML = sug.map(function (t) { return '<li><a href="' + R + 'collection/?q=' + encodeURIComponent(t) + '">' + ic('search') + '<span>' + hl(t) + '</span></a></li>'; }).join('');
    document.getElementById('sTitle').textContent = 'Products';
    document.getElementById('sRes').innerHTML = list.slice(0, 4).map(srCard).join('');
    var a = document.getElementById('sAll'); a.href = R + 'collection/?q=' + encodeURIComponent(q); a.textContent = 'See all ' + list.length + ' results';
  }

  var qi = document.getElementById('q'); if (qi) qi.addEventListener('input', function () { renderSearch(qi.value); });

  /* ---------- toast ---------- */
  function toast(t) { var el = document.getElementById('toast'); document.getElementById('toastT').textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 1800); }
  window.toast = toast;

  /* ---------- filter dropdowns ---------- */
  function closeDD(except) { document.querySelectorAll('.fdd.open').forEach(function (d) { if (d !== except) d.classList.remove('open'); }); }
  window.closeDD = closeDD;

  /* ---------- delegated clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-open]'))) { e.preventDefault(); var id = el.getAttribute('data-open'); var d = document.getElementById(id); if (d && d.classList.contains('open')) closeAll(); else openP(id); return; }
    if (t.closest('[data-open-chart]')) { e.preventDefault(); openP('chart'); return; }
    if (t.closest('[data-close]')) { closeAll(); return; }
    if ((el = t.closest('[data-qadd]'))) { e.preventDefault(); var cq = el.closest('.card'); addToCart(el.getAttribute('data-qadd'), el.getAttribute('data-size'), cq ? cq.getAttribute('data-c') : 0); return; }
    if ((el = t.closest('[data-swc]'))) { e.preventDefault(); pickCardColor(el); return; }
    if ((el = t.closest('[data-qvc]'))) { qvState.c = +el.getAttribute('data-qvc'); qvColor(); return; }
    if ((el = t.closest('[data-qv]'))) { e.preventDefault(); var cd = el.closest('.card'); openQV(el.getAttribute('data-qv'), cd ? cd.getAttribute('data-c') : 0); return; }
    if ((el = t.closest('[data-qvs]'))) { qvState.s = el.getAttribute('data-qvs'); document.querySelectorAll('#qvSizes button').forEach(function (b) { b.classList.toggle('on', b === el); }); document.getElementById('qvSel').textContent = qvState.s; var h = document.getElementById('qvHint'); h.className = 'hint'; h.textContent = 'In stock · ships in 1–2 business days'; qvLabel(); return; }
    if (t.closest('#qvAdd')) { if (!qvState.s) { var h2 = document.getElementById('qvHint'); h2.className = 'hint err'; h2.textContent = 'Please select a size first.'; return; } addToCart(qvState.id, qvState.s, qvState.c); return; }
    if ((el = t.closest('[data-inc]'))) { cart[+el.getAttribute('data-inc')].q++; save(); renderCart(); return; }
    if ((el = t.closest('[data-dec]'))) { var l = cart[+el.getAttribute('data-dec')]; l.q--; if (l.q < 1) cart.splice(cart.indexOf(l), 1); save(); renderCart(); return; }
    if ((el = t.closest('[data-rm]'))) { cart.splice(+el.getAttribute('data-rm'), 1); save(); renderCart(); return; }
    if ((el = t.closest('.fav'))) { e.preventDefault(); el.classList.toggle('on'); toast(el.classList.contains('on') ? 'Saved to your wishlist' : 'Removed from wishlist'); return; }
    if (t.closest('#sEdit')) { var qe = document.getElementById('q'); qe.select(); qe.focus(); return; }
    if ((el = t.closest('[data-q]'))) { var q = document.getElementById('q'); q.value = el.getAttribute('data-q'); renderSearch(q.value); return; }
    if ((el = t.closest('[data-mmtab]'))) { var tab = el.getAttribute('data-mmtab'); document.querySelectorAll('[data-mmtab]').forEach(function (b) { b.classList.toggle('on', b === el); }); document.querySelectorAll('[data-mm]').forEach(function (l) { l.hidden = l.getAttribute('data-mm') !== tab; }); return; }
    if ((el = t.closest('[data-tab]'))) { var grp = el.parentElement; grp.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('on', b === el); }); var target = document.querySelector(grp.getAttribute('data-target')); target.setAttribute('data-products', el.getAttribute('data-tab')); renderLists(); return; }
    if ((el = t.closest('[data-scroll]'))) { var rail = document.querySelector(el.getAttribute('data-scroll')); rail.scrollBy({ left: (el.hasAttribute('data-prev') ? -1 : 1) * rail.clientWidth * .75, behavior: 'smooth' }); return; }
    if ((el = t.closest('.acc>button'))) { el.parentElement.classList.toggle('open'); return; }
    if ((el = t.closest('.fdd>.chip'))) { var dd = el.parentElement; closeDD(dd); dd.classList.toggle('open'); return; }
    if (!t.closest('.fpanel')) closeDD();
  });

  /* ---------- mega menu ---------- */
  var hdr = document.getElementById('hdr'), megaT;
  if (hdr) {
    hdr.querySelectorAll('.nav>li').forEach(function (li) {
      li.addEventListener('mouseenter', function () {
        clearTimeout(megaT);
        var k = li.getAttribute('data-mega');
        hdr.querySelectorAll('.mega').forEach(function (m) { m.classList.toggle('open', m.getAttribute('data-panel') === k); });
      });
    });
    hdr.addEventListener('mouseleave', function () { megaT = setTimeout(function () { hdr.querySelectorAll('.mega').forEach(function (m) { m.classList.remove('open'); }); }, 120); });
  }

  renderCart();
  document.dispatchEvent(new Event('imx:ready'));
})();

/* ===== V1 Refined 6 additions ===== */
(function () {
  var BY = window.IMX && IMX.BY; if (!BY) return;
  var R = document.body.getAttribute('data-root') || './';
  function m(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  /* Shop the look: OFF on the default homepage (Concept: section disabled). ?look=on previews it. */
  var stl = document.getElementById('stl');
  if (stl && /[?&]look=on/.test(location.search)) stl.hidden = false;
  /* compact product list with live data (name, price, colors) + Quick Add; no hotspots, no "full look" price */
  document.querySelectorAll('[data-look]').forEach(function (el) {
    el.innerHTML = el.getAttribute('data-look').split(',').filter(function (id) { return BY[id]; }).map(function (id) {
      var p = BY[id];
      return '<div class="lk"><a href="' + R + 'product/?p=' + id + '" class="lk-im" aria-label="View ' + p.t + '"><img src="' + R + 'img/' + p.img + '.jpg" alt=""></a>' +
        '<a href="' + R + 'product/?p=' + id + '" class="lk-tx"><small>' + p.v + '</small><b>' + p.t + '</b><span>' + (p.was ? '<em>' + m(p.p) + '</em> <s>' + m(p.was) + '</s>' : m(p.p)) + '</span></a>' +
        '<button class="lk-add" data-qv="' + id + '" aria-label="Quick add ' + p.t + '">' + IC('bag') + '</button></div>';
    }).join('');
  });
  /* Recently viewed (Concept: native Recently viewed products section). Hidden when empty. */
  var RVK = 'imx_v1r_rv';
  function rvGet() { try { return JSON.parse(localStorage.getItem(RVK)) || []; } catch (e) { return []; } }
  window.rvRecord = function (id) { var l = rvGet().filter(function (x) { return x !== id; }); l.unshift(id); try { localStorage.setItem(RVK, JSON.stringify(l.slice(0, 12))); } catch (e) {} };
  window.rvRender = function (current) {
    var sec = document.getElementById('rvSec'), rail = document.getElementById('rv'); if (!sec || !rail) return;
    var ids = rvGet().filter(function (id) { return id !== current && BY[id]; }).slice(0, 8);
    sec.hidden = !ids.length;
    rail.innerHTML = ids.map(function (id) { return cardHTML(BY[id]); }).join('');
  };
})();

/* Shop by brand: on touch screens the tapped card's logo shows its original color while the page opens */
(function(){
  var clear=function(){document.querySelectorAll('.pbrand.is-tap').forEach(function(c){c.classList.remove('is-tap')})};
  document.addEventListener('click',function(e){
    var card=e.target.closest&&e.target.closest('.pbrand');
    clear();
    if(card)card.classList.add('is-tap');
  });
  window.addEventListener('pageshow',clear);
})();
