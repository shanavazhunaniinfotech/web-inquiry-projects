/* Hobby Index prototype: shared sample data. All names, prices and users are EXAMPLE data. */
window.CV = window.CV || {};
(function (CV) {
  /* Our own pictures (characters always wear the Hobby Index logo). Files: shared/img/<name>-720.webp and -1400.webp */
  var IMG = ((document.currentScript && document.currentScript.src) || '').replace(/[^\/]*$/, '') + 'img/';
  CV.PH = {
    cards: ['card-shop', 'card-fan', 'slab-stand', 'booster-boxes', 'table-of-cards', 'binder', 'hands-graded-card', 'auction', 'card-mailer'],
    slabs: ['auction', 'hands-graded-card', 'slab-stand', 'hands-graded-card', 'hands-graded-card', 'table-of-cards', 'card-fan'],
    hobby: ['card-fan', 'host-pack', 'booster-boxes', 'collector-binder', 'card-shop', 'studio'],
    live: ['studio', 'host-woman', 'host-pack', 'host-man', 'studio', 'host-pointing', 'collector-binder', 'friends-trading'],
    parcel: ['packer', 'card-mailer', 'booster-boxes', 'packer', 'card-mailer', 'booster-boxes'],
    prize: ['trophy', 'prizes', 'booster-boxes', 'slab-stand', 'card-fan', 'table-of-cards'],
    people: ['host-woman', 'friends-phone', 'woman-cheering', 'host-man', 'collector-binder', 'host-pack'],
    chart: ['price-chart'],
    hero: ['price-chart', 'host-woman', 'friends-trading', 'collector-binder'],
    host: ['host-woman', 'host-pack', 'host-man', 'host-pointing']
  };
  CV.ALT = {
    'card-shop': 'Neon-lit card shop with the Hobby Index logo on the wall', 'card-fan': 'Fan of holographic creature cards', 'slab-stand': 'Graded card in a clear case on a stand',
    'booster-boxes': 'Sealed booster boxes and packs', 'table-of-cards': 'Graded creature cards laid out on a table', 'binder': 'Open binder of creature cards',
    'hands-graded-card': 'Hands holding a graded phoenix card', 'auction': 'Auction gavel beside a graded card', 'card-mailer': 'Card packed safely in a padded box',
    'host-woman': 'Hobby Index host holding up a card on a live show', 'host-man': 'Hobby Index host showing a graded card on a live show', 'host-pack': 'Hobby Index host opening a booster pack',
    'host-pointing': 'Hobby Index host pointing at the camera', 'collector-binder': 'Collector looking through a binder of cards', 'packer': 'Hobby Index team member packing a card for posting',
    'trophy': 'Winner in a Hobby Index hoodie holding a trophy', 'prizes': 'Prize box with cards and packs', 'friends-trading': 'Friends in Hobby Index clothing trading cards',
    'friends-phone': 'Friends in Hobby Index clothing looking at a phone', 'woman-cheering': 'Collector in a Hobby Index jacket celebrating', 'studio': 'Hobby Index live show studio and crew',
    'price-chart': 'Rising price chart beside three graded cards'
  };
  function pic(g, i) { var a = CV.PH[g] || []; return a.length ? a[((i % a.length) + a.length) % a.length] : ''; }
  CV.img = function (g, i, w) { var n = pic(g, i); return n ? IMG + n + ((w || 640) > 720 ? '-1400' : '-720') + '.webp' : ''; };
  CV.alt = function (g, i) { return CV.ALT[pic(g, i)] || ''; };

  /* Icons (24px line icons) */
  var I = {
    bag: '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    gavel: '<path d="m14 13-7.5 7.5"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/><path d="M3 21h8"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="12" cy="12" r="1"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 20h8M10 17h4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14a5 5 0 0 1 4 5"/>',
    bars: '<path d="M5 20v-8M12 20V5M19 20v-11"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    gift: '<rect x="3" y="9" width="18" height="5" rx="1"/><path d="M5 14v7h14v-7M12 9v12M12 9c-3 0-5-1-5-3s3-3 5 0c2-3 5-2 5 0s-2 3-5 3z"/>',
    shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
    sparkles: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    send: '<path d="m4 12 16-8-6 16-3-7z"/>',
    min: '<path d="M6 12h12"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>'
  };
  CV.icon = function (n, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || '') + '</svg>';
  };

  /* The nine services, wording as on Neil's mock-up */
  CV.modules = [
    { id: 'marketplace', title: 'Marketplace', sub: 'Buy, sell & make offers', icon: 'bag', c1: '#7155e3', c2: '#5a42d0', dark: false, photo: ['cards', 0],
      intro: 'Browse cards and sealed product from collectors across the UK. Buy now, make an offer, or list your own.',
      steps: ['Search or filter by set, grade and price', 'Buy now or send an offer; sellers reply within 24 hours', 'Your payment is held until you are both happy'] },
    { id: 'auctions', title: 'Auctions', sub: 'Bid and win', icon: 'gavel', c1: '#c2379f', c2: '#9f2a88', dark: false, photo: ['slabs', 0],
      intro: 'Timed auctions with automatic bidding and a short extension if someone bids in the final minutes.',
      steps: ['Set a maximum bid and we bid for you', 'Bids in the last few minutes extend the clock', 'Pay within 48 hours of winning'] },
    { id: 'live-shows', title: 'Live Shows', sub: 'Watch, buy & chat', icon: 'play', c1: '#5560e6', c2: '#3f49c9', dark: false, photo: ['live', 0],
      intro: 'Watch collectors open, sell and auction cards live. Chat, pre-bid and buy without leaving the show.',
      steps: ['Follow hosts and get a reminder when they go live', 'Bid or buy in the show; every purchase is protected', 'Orders from one show ship together'] },
    { id: 'rip-and-ship', title: 'Rip & Ship', sub: 'Live pack openings', icon: 'box', c1: '#fba424', c2: '#f08a10', dark: true, photo: ['hobby', 1],
      intro: 'Buy a sealed pack before the show. The host opens it on camera, then your cards are posted to you or kept safe.',
      steps: ['Buy your pack before the session starts', 'Watch it opened in full view, start to finish', 'Cards are posted to you, with a replay of your pack'] },
    { id: 'breaks', title: 'Breaks', sub: 'Box, pack & case breaks', icon: 'dice', c1: '#a63bd1', c2: '#8527b4', dark: false, photo: ['cards', 3],
      intro: 'Share a box, pack or case with other collectors. Pick your team or take a random spot, and every spot gets a card.',
      steps: ['Choose a spot: pick your team or random', 'The randomiser runs live and a record is saved', 'Everything pulled is shipped to the spot holder'] },
    { id: 'competitions', title: 'Competitions', sub: 'Win amazing prizes', icon: 'trophy', c1: '#fca927', c2: '#f28e12', dark: true, photo: ['prize', 0],
      intro: 'Prize draws and skill competitions with a free entry route available on every one. Rules are shown before you enter.',
      steps: ['Read the rules and the free entry route', 'Enter, 18+ only', 'Winners are drawn on a verified, recorded draw'] },
    { id: 'shared-ownership', title: 'Shared Ownership', sub: 'Own a % of premium cards', icon: 'layers', c1: '#40d18d', c2: '#22b673', dark: true, photo: ['slabs', 2],
      intro: 'A concept for sharing ownership of a card with other collectors. It is not an investment, and no returns are promised or suggested.',
      steps: ['Share ownership of a card you love with other collectors', 'Trade your % or buy from other holders', 'Values can go down as well as up. Concept preview, subject to UK regulatory checks'] },
    { id: 'super-offers', title: 'Super Offers', sub: 'Combine collections', icon: 'users', c1: '#d63c93', c2: '#b82c7c', dark: false, photo: ['people', 1],
      intro: 'Combine your cards with other collectors into one bigger, better listing for a buyer.',
      steps: ['Invite other collectors to add cards', 'Agree the combined price and how it is split', 'The buyer pays once; payment is held until all cards arrive'] },
    { id: 'comps', title: 'Comps', sub: 'Sales data, trends & alerts', icon: 'bars', c1: '#1ddcc7', c2: '#12bba8', dark: true, photo: ['chart', 0],
      intro: 'Recent sales by grade, price trends and alerts, so you know what a card is really worth.',
      steps: ['Search any card and choose its grade', 'See recent sales and the 30-day trend', 'Set an alert for price moves or new listings'] }
  ];

  /* Sample items */
  var setNames = ['Neon Drake', 'Midnight Pitcher', 'Galaxy Guardians', 'Premier Strikers', 'Crimson Courier', 'Solar Sentinel', 'Frostfang', 'Velvet Vanguard', 'Turbo Tidal', 'Ember Oracle', 'Skyline Slugger', 'Jade Phantom'];
  var grades = ['PSA 10', 'PSA 9', 'BGS 9.5', 'CGC 9', 'PSA 10', 'Raw NM', 'PSA 8', 'BGS 10'];
  var sellers = ['SlabCollector', 'CardCrewUK', 'BreakMasters', 'NorthernPulls', 'HoloHaven', 'TheBinderRoom', 'MintCondition', 'PackHunterUK'];
  CV.listings = [];
  for (var i = 0; i < 24; i++) {
    var type = i % 4 === 1 ? 'auction' : (i % 4 === 3 ? 'offers' : 'fixed');
    var sealed = i % 6 === 5;
    CV.listings.push({
      id: 'L' + (i + 1),
      title: setNames[i % setNames.length] + (sealed ? ' Booster Box (sealed)' : ' ' + ['Holo Rare', 'Rookie Card', 'Legend Foil', 'First Edition'][i % 4]),
      grade: sealed ? 'Sealed' : grades[i % grades.length],
      price: [48, 129, 3250, 75, 410, 22, 890, 1599, 64, 245, 18, 520][i % 12] + (i % 5) * 3,
      type: type, seller: sellers[i % sellers.length], ends: type === 'auction' ? ['2h 14m', '5h 40m', '1d 3h', '38m', '2d 6h', '9h 05m'][i % 6] : '',
      bids: type === 'auction' ? 3 + (i * 5) % 19 : 0, img: ['cards', i], tag: ['Graded', 'Ending soon', 'New listing', 'Free postage'][i % 4]
    });
  }
  CV.shows = [
    { id: 1, title: 'Rip & Ship – New Releases!', host: 'CardCrewUK', viewers: 412, kind: 'Rip & Ship', live: true, img: ['hobby', 0] },
    { id: 2, title: 'Graded Card Auction', host: 'SlabCollector', viewers: 286, kind: 'Auction', live: true, img: ['slabs', 1] },
    { id: 3, title: 'Box Break – 36 Packs!', host: 'BreakMasters', viewers: 573, kind: 'Break', live: true, img: ['live', 2] },
    { id: 4, title: 'Sunday Singles Sale', host: 'NorthernPulls', viewers: 198, kind: 'Singles', live: true, img: ['cards', 4] },
    { id: 5, title: 'Vintage Binder Night', host: 'TheBinderRoom', viewers: 143, kind: 'Auction', live: true, img: ['hobby', 3] },
    { id: 6, title: 'Case Break: Premier Strikers', host: 'HoloHaven', viewers: 361, kind: 'Break', live: true, img: ['live', 4] }
  ];
  var up = ['Today 7:00pm', 'Today 8:30pm', 'Tomorrow 6:00pm', 'Tomorrow 7:30pm', 'Sat 2:00pm', 'Sat 8:00pm'];
  var upT = ['Pack Wars: Galaxy Guardians', 'Rookie Hunt Auction', 'Holo Hour', 'Mystery Box Rip', 'Quarter Box Madness', 'Slab Showcase'];
  for (var j = 0; j < 6; j++) CV.shows.push({ id: 7 + j, title: upT[j], host: sellers[(j + 2) % sellers.length], viewers: 0, kind: ['Rip & Ship', 'Auction', 'Singles', 'Rip & Ship', 'Break', 'Auction'][j], live: false, when: up[j], img: [['live', 'hobby', 'cards'][j % 3], j + 1] });
  CV.ripships = []; CV.breaks = [];
  var ripT = ['Galaxy Guardians Booster Box', 'Premier Strikers Hobby Box', 'Neon Drake Starter Packs x10', 'Frostfang Elite Case (6 boxes)', 'Ember Oracle Single Packs', 'Midnight Pitcher Jumbo Pack', 'Solar Sentinel Tin', 'Crimson Courier Blaster', 'Jade Phantom Mega Box'];
  for (var k = 0; k < 9; k++) {
    CV.ripships.push({ id: 'R' + k, title: ripT[k], host: sellers[k % sellers.length], price: [25, 80, 95, 260, 7, 12, 18, 21, 38][k], window: ['Closes in 2h', 'Closes tomorrow 5pm', 'Closes Sat 12pm'][k % 3], spots: 12 + k, img: ['hobby', k] });
    CV.breaks.push({ id: 'B' + k, title: ripT[(k + 3) % 9].replace('Starter Packs x10', 'Box').replace('Single Packs', 'Box') + ' break', host: sellers[(k + 1) % sellers.length], price: [6, 12, 20, 35, 9, 15, 45, 8, 25][k], format: ['Pick your team', 'Random team', 'Random spot', 'Pick your team', 'Hit draft'][k % 5], spots: [30, 32, 36, 24, 20, 30, 12, 28, 18][k], left: [4, 11, 2, 9, 15, 7, 0, 5, 12][k], img: ['cards', k + 2] });
  }
  CV.competitions = [];
  var compT = ['Neon Drake Holo (PSA 10)', 'Premier Strikers Hobby Box', 'Starter Binder Bundle', 'Rookie Card Slab Set', 'Galaxy Guardians Booster Box', 'Collector Display Case', 'Mystery Pack Hamper', 'Legend Foil Single', 'Frostfang Elite Box'];
  for (var m = 0; m < 9; m++) CV.competitions.push({ id: 'C' + m, title: compT[m], kind: m % 3 === 0 ? 'Prize competition' : 'Free prize draw', closes: ['6 days', '2 days', '9 days', '4 days', '12 days', '1 day', '7 days', '3 days', '10 days'][m], entries: 120 + m * 37, value: [3250, 140, 60, 480, 95, 150, 70, 215, 260][m], img: ['prize', m] });
  CV.comps = [];
  var cn = ['Neon Drake Holo', 'Midnight Pitcher Rookie', 'Galaxy Guardians Legend', 'Premier Strikers Auto', 'Frostfang First Edition', 'Crimson Courier Foil', 'Solar Sentinel Holo', 'Velvet Vanguard Rookie', 'Turbo Tidal Foil', 'Ember Oracle Holo'];
  for (var n = 0; n < 20; n++) {
    var ch = [12.4, -3.1, 5.8, 0.9, -7.2, 18.6, 2.3, -1.4, 9.1, 4.7][n % 10];
    CV.comps.push({ id: 'K' + n, title: cn[n % 10], grade: ['PSA 10', 'PSA 9', 'BGS 9.5', 'CGC 9'][n % 4], last: [3250, 410, 880, 120, 1560, 64, 245, 95, 38, 520][n % 10] + (n >= 10 ? 15 : 0), change: ch, sales: 6 + (n * 7) % 31, img: ['cards', n] });
  }
  CV.history = [
    ['14 Dec 2026', 'Auction', 3250], ['11 Dec 2026', 'Offer accepted', 3180], ['07 Dec 2026', 'Buy now', 3100], ['02 Dec 2026', 'Auction', 3045], ['28 Nov 2026', 'Buy now', 2980],
    ['24 Nov 2026', 'Offer accepted', 2900], ['19 Nov 2026', 'Auction', 2875], ['15 Nov 2026', 'Buy now', 2810], ['09 Nov 2026', 'Auction', 2790], ['03 Nov 2026', 'Offer accepted', 2740],
    ['29 Oct 2026', 'Buy now', 2700], ['22 Oct 2026', 'Auction', 2655]
  ];
  CV.series = {
    '7D': [3010, 3040, 3080, 3050, 3120, 3180, 3250],
    '30D': [2790, 2810, 2760, 2875, 2900, 2860, 2980, 3045, 3010, 3100, 3180, 3150, 3250],
    '90D': [2400, 2450, 2380, 2520, 2600, 2580, 2700, 2740, 2790, 2760, 2900, 3045, 3180, 3250],
    '1Y': [1850, 1920, 2050, 2010, 2200, 2150, 2400, 2520, 2650, 2790, 2980, 3100, 3250]
  };
  CV.topics = [
    ['How do you sleeve and store slabs for posting?', 'NorthernPulls', 48, 'Care & storage'], ['Show us your best pull this week', 'HoloHaven', 212, 'Pulls'],
    ['Is it worth grading a raw rookie?', 'MintCondition', 64, 'Grading'], ['Spotting fakes: what to check first', 'SlabCollector', 130, 'Authenticity'],
    ['Best way to ship a high-value card in the UK', 'CardCrewUK', 77, 'Shipping'], ['New to breaks? Start here', 'BreakMasters', 91, 'Breaks'],
    ['Card show meet-ups in the North West', 'TheBinderRoom', 35, 'Events'], ['Binder or box: how do you store yours?', 'PackHunterUK', 58, 'Care & storage'],
    ['Favourite set of the year', 'HoloHaven', 154, 'General'], ['Trade board: looking for Frostfang holos', 'NorthernPulls', 22, 'Trades'],
    ['Understanding comps and price trends', 'SlabCollector', 69, 'Comps'], ['Charity prize draw ideas', 'MintCondition', 17, 'Competitions']
  ];
  CV.notifications = [
    ['SlabCollector just went live: Graded Card Auction', '2 min ago', 'live'], ['Your alert: Neon Drake Holo PSA 10 is up 12.4%', '1 hour ago', 'alert'],
    ['An offer on your Frostfang listing was countered', '3 hours ago', 'offer'], ['You were outbid on Galaxy Guardians Legend', 'Yesterday', 'bid'],
    ['Competition closes tomorrow: Premier Strikers Hobby Box', 'Yesterday', 'comp'], ['Welcome to Hobby Index. Finish your profile to start selling', '2 days ago', 'info'],
    ['New listing from a seller you follow', '2 days ago', 'new'], ['Your order has been posted', '3 days ago', 'order']
  ];
  CV.faq = [
    ['Is Hobby Index free to join?', 'Yes. Creating an account is free. Selling fees are shown before you list anything.'],
    ['How is my payment protected?', 'Payment is held until you and the seller are both happy. If something is wrong, you can raise a dispute from your order.'],
    ['Are competitions legal in the UK?', 'Every competition is run as a free prize draw or a skill competition, and a free entry route is available on all of them. Entrants must be 18+.'],
    ['What is Shared Ownership?', 'A concept for sharing ownership of a card with other collectors. It is not an investment and no returns are promised. It is a preview only, subject to UK regulatory checks.'],
    ['Can I watch live shows without an account?', 'Yes, you can watch. You will need a free account to chat, bid or buy.'],
    ['Which currency do you use?', 'Everything is shown in pounds sterling (£).']
  ];
  CV.testimonials = [
    ['Sam P.', 'Leeds', 'Collects hockey and football cards', 'I could see what my card actually sold for before I listed it. Comps saved me from underpricing by a long way.'],
    ['Priya K.', 'Birmingham', 'Sells graded singles', 'Payment is held until we are both happy, so I post with confidence and buyers trust the listing.'],
    ['Dan R.', 'Bristol', 'Watches live shows most evenings', 'Watching a break live and chatting with the host is the best bit. It feels like being in a card shop with a hundred mates.'],
    ['Aisha M.', 'Manchester', 'New to the hobby', 'Joining took a minute and the guides made it easy to understand grades and what to look for. No pressure at all.'],
    ['Tom W.', 'Glasgow', 'Runs weekly Rip & Ship nights', 'Prices in pounds, tracked postage and clear rules. Finally a hub that is built for UK collectors.'],
    ['Chloe H.', 'Cardiff', 'Collects vintage cards', 'The price alerts told me the moment a card I wanted dropped below my number. I bought it in seconds.']
  ];
  CV.credits = 'The characters, cards and scenes on this website were created for Hobby Index with AI tools. No stock photos are used, and all the card names are made up.';
})(window.CV);
