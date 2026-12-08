/* =========================================================
   OCEAN v4 — electronics preset ("Lagoon") · sample catalogue
   Everything here is sample content: names, prices, specs and
   reviews are made up for the demo. Photos are free Unsplash images.

   How to edit a product:
   - photo        Unsplash photo ID of the main image
   - metals       the colour options (keys of COLOURS below)
   - metalPhotos  optional photo per colour (the card / quick view swap to it)
   - sizes        options such as case size; packPrices sets a price per option
   - goals        category keys used by the tabs and "Shop by category":
                  headphones | speakers | watches | chargers | accessories | smarthome
   - specs        short spec list shown in quick view search, compare and bundles
   ========================================================= */
window.OCEAN = (function () {
  'use strict';

  /* Unsplash image URL. fp = [x, y, zoom] focal point for tighter crops */
  function img(id, w, h, fp) {
    if (!id) return null;
    var u = 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + w + (h ? '&h=' + h : '') + '&q=80';
    if (fp) u += '&crop=focalpoint&fp-x=' + fp[0] + '&fp-y=' + fp[1] + '&fp-z=' + fp[2];
    return u;
  }

  /* Colour options (the theme calls these "metals" internally) */
  var COLOURS = {
    midnight: { label: 'Midnight', hex: '#1E2129' },
    silver: { label: 'Silver', hex: '#CDD1D7' },
    bronze: { label: 'Bronze', hex: '#B58A5A' },
    rose: { label: 'Rose', hex: '#EBB8C0' },
    white: { label: 'Cloud white', hex: '#F1F1EF' },
    black: { label: 'Carbon black', hex: '#26272B' },
    red: { label: 'Signal red', hex: '#D7263D' },
    ocean: { label: 'Ocean blue', hex: '#2F6FD6' },
    graphite: { label: 'Graphite', hex: '#3A3D44' },
    retro: { label: 'Retro', hex: '#E9B44C' },
    coral: { label: 'Coral', hex: '#E8735E' },
    charcoal: { label: 'Charcoal', hex: '#3B4048' },
    none: { label: 'Standard', hex: '#C8CCD2' }
  };

  var PRODUCTS = [
    { id: 1, handle: 'aura-pro', title: 'Aura Pro ANC Headphones', type: 'Headphones', goals: ['headphones'], stone: 'Adaptive noise cancelling, 40 h battery', price: 249, compare: 299, rating: 4.8, reviews: 1842, badge: 'Best seller', tags: ['best'],
      photo: '1546435770-a3e426bf472b', metals: ['midnight', 'silver', 'bronze'], sizes: ['Standard'], stock: 40,
      metalPhotos: { midnight: '1546435770-a3e426bf472b', silver: '1583394838336-acd977736f90', bronze: '1585771724684-38269d6639fd' },
      specs: { battery: '40 h (ANC on)', charge: '10 min = 5 h', driver: '40 mm', anc: 'Adaptive ANC', bt: 'Bluetooth 5.3, multipoint', weight: '254 g', water: '—' },
      desc: 'Over-ear headphones with adaptive noise cancelling that adjusts to the room around you, 40 hours of battery and soft memory-foam cushions for all-day wear.' },
    { id: 2, handle: 'aura-max', title: 'Aura Max Studio Headphones', type: 'Headphones', goals: ['headphones'], stone: 'Hi-Res audio, aluminium frame', price: 269, compare: 349, rating: 4.9, reviews: 612, badge: 'New', tags: ['new'],
      photo: '1613040809024-b4ef7ba99bc3', metals: ['rose', 'silver'], sizes: ['Standard'], stock: 14,
      metalPhotos: { rose: '1613040809024-b4ef7ba99bc3', silver: '1609081219090-a6d81d3085bf' },
      specs: { battery: '30 h (ANC on)', charge: '5 min = 2 h', driver: '45 mm', anc: 'Pro ANC + transparency', bt: 'Bluetooth 5.3, Hi-Res', weight: '312 g', water: '—' },
      desc: 'Our flagship studio headphones: an aluminium frame, 45 mm custom drivers and Hi-Res wireless sound with spatial audio.' },
    { id: 3, handle: 'pulse-buds-pro', title: 'Pulse Buds Pro', type: 'Earbuds', goals: ['headphones'], stone: 'True wireless earbuds with ANC', price: 129, compare: 0, rating: 4.7, reviews: 2310, badge: 'Best seller', tags: ['best'],
      photo: '1590658268037-6bf12165a8df', metals: ['white', 'black'], sizes: ['Standard'], stock: 60,
      metalPhotos: { white: '1590658268037-6bf12165a8df', black: '1578319439584-104c94d37305' },
      specs: { battery: '8 h + 32 h case', charge: '5 min = 1 h', driver: '11 mm', anc: 'Hybrid ANC', bt: 'Bluetooth 5.3, multipoint', weight: '5 g per bud', water: 'IPX5' },
      desc: 'Small, light earbuds with hybrid noise cancelling, six microphones for clear calls and a wireless-charging case.' },
    { id: 4, handle: 'pulse-buds-sport', title: 'Pulse Buds Sport', type: 'Earbuds', goals: ['headphones'], stone: 'Sweat-proof sport earbuds', price: 89, compare: 109, rating: 4.6, reviews: 744, badge: '', tags: [],
      photo: '1606220588913-b3aacb4d2f46', metals: ['red'], sizes: ['Standard'], stock: 38,
      specs: { battery: '10 h + 30 h case', charge: '10 min = 2 h', driver: '10 mm', anc: 'Passive', bt: 'Bluetooth 5.3', weight: '6 g per bud', water: 'IPX7' },
      desc: 'Secure-fit wing tips, IPX7 sweat and rain protection and a punchy bass mode for training days.' },
    { id: 5, handle: 'boom-go', title: 'Boom Go Portable Speaker', type: 'Speakers', goals: ['speakers'], stone: '360° sound, 24 h battery, waterproof', price: 119, compare: 0, rating: 4.7, reviews: 958, badge: '', tags: [],
      photo: '1589256469067-ea99122bbdc4', metals: ['black'], sizes: ['Standard'], stock: 45,
      specs: { battery: '24 h', charge: 'USB-C, 3 h full', driver: '2 × 48 mm + passive bass', anc: '—', bt: 'Bluetooth 5.3, party pairing', weight: '540 g', water: 'IP67' },
      desc: '360° sound with light that pulses to the beat, 24 hours of play and IP67 protection for the pool, the beach or the shower.' },
    { id: 6, handle: 'orbit-speaker', title: 'Orbit Smart Speaker', type: 'Smart Home', goals: ['speakers', 'smarthome'], stone: 'Voice control, room-filling sound', price: 99, compare: 0, rating: 4.6, reviews: 503, badge: '', tags: [],
      photo: '1519558260268-cde7e03a0152', metals: ['charcoal'], sizes: ['Standard'], stock: 52, fp: [0.42, 0.45, 1.1],
      specs: { battery: 'Mains powered', charge: '—', driver: '3 in woofer + 2 tweeters', anc: '—', bt: 'Wi-Fi 6, Bluetooth 5.2, Matter', weight: '780 g', water: '—' },
      desc: 'A smart speaker that fills the room, controls your lights and plugs, and works with the most popular smart home standards.' },
    { id: 7, handle: 'orbit-mini', title: 'Orbit Mini', type: 'Smart Home', goals: ['smarthome', 'speakers'], stone: 'Compact smart speaker', price: 49, compare: 0, rating: 4.5, reviews: 1206, badge: '', tags: [],
      photo: '1507646227500-4d389b0012be', metals: ['coral'], sizes: ['Standard'], stock: 90, fp: [0.48, 0.5, 1.1],
      specs: { battery: 'Mains powered', charge: '—', driver: '40 mm', anc: '—', bt: 'Wi-Fi, Bluetooth 5.0', weight: '180 g', water: '—' },
      desc: 'A small smart speaker for every room: timers, music, calls and smart home control with your voice.' },
    { id: 8, handle: 'vector-smartwatch', title: 'Vector Smartwatch', type: 'Smart Watches', goals: ['watches'], stone: 'AMOLED, GPS, heart rate, 7-day battery', price: 199, compare: 0, rating: 4.7, reviews: 1388, badge: 'New', tags: ['new'],
      photo: '1617043786394-f977fa12eddf', metals: ['black', 'ocean'], sizes: ['41 mm', '45 mm'], packPrices: { '41 mm': 199, '45 mm': 229 }, stock: 33, unavailable: ['ocean|45 mm'], /* Ocean blue comes in 41 mm only */
      metalPhotos: { black: '1617043786394-f977fa12eddf', ocean: '1631281956016-3cdc1b2fe5fb' },
      specs: { battery: '7 days', charge: '30 min = 80%', driver: '—', anc: '—', bt: 'Bluetooth 5.3, GPS', weight: '38 g', water: '5 ATM' },
      desc: 'A bright always-on AMOLED display, built-in GPS, heart-rate and sleep tracking, and a full week of battery.' },
    { id: 9, handle: 'vector-band', title: 'Vector Band', type: 'Smart Watches', goals: ['watches'], stone: 'Slim fitness tracker', price: 59, compare: 0, rating: 4.5, reviews: 860, badge: '', tags: [],
      photo: '1575311373937-040b8e1fd5b6', metals: ['black'], sizes: ['Standard'], stock: 0, /* sold out: shows the sold-out state */
      specs: { battery: '14 days', charge: 'Magnetic, 2 h', driver: '—', anc: '—', bt: 'Bluetooth 5.2', weight: '22 g', water: '5 ATM' },
      desc: 'A slim tracker for steps, sleep, heart rate and 30 workout modes, with two weeks between charges.' },
    { id: 10, handle: 'magcharge-pad', title: 'MagCharge 15W Wireless Pad', type: 'Chargers', goals: ['chargers'], stone: 'Magnetic 15 W wireless charging', price: 39, compare: 0, rating: 4.6, reviews: 1104, badge: '', tags: [],
      photo: '1615526675159-e248c3021d3f', metals: ['silver'], sizes: ['Standard'], stock: 80, fp: [0.44, 0.52, 1.6],
      specs: { battery: '—', charge: '15 W magnetic', driver: '—', anc: '—', bt: 'Qi2', weight: '62 g', water: '—' },
      desc: 'Snaps onto your phone and charges at up to 15 W. Aluminium ring, braided 1.5 m USB-C cable.' },
    { id: 11, handle: 'powercore-30w', title: 'PowerCore 30W USB-C Charger', type: 'Chargers', goals: ['chargers'], stone: 'GaN fast charger, foldable plug', price: 29, compare: 0, rating: 4.8, reviews: 2040, badge: '', tags: [],
      photo: '1600490722773-35753aea6332', metals: ['white'], sizes: ['30 W', '65 W'], packPrices: { '30 W': 29, '65 W': 49 }, stock: 120, fp: [0.42, 0.5, 1.2],
      specs: { battery: '—', charge: '30 W / 65 W USB-C PD', driver: '—', anc: '—', bt: 'GaN', weight: '48 g', water: '—' },
      desc: 'A tiny GaN wall charger that fast-charges phones, earbuds and watches. The 65 W model charges most laptops too.' },
    { id: 12, handle: 'braidlink-cable', title: 'BraidLink USB-C Cable', type: 'Chargers', goals: ['chargers', 'accessories'], stone: 'Braided 100 W cable, 2 m', price: 19, compare: 0, rating: 4.7, reviews: 3120, badge: '', tags: [],
      photo: '1574920162043-b872873f19c8', metals: ['white'], sizes: ['1 m', '2 m'], packPrices: { '1 m': 15, '2 m': 19 }, stock: 200, fp: [0.5, 0.55, 1.5],
      specs: { battery: '—', charge: '100 W USB-C PD', driver: '—', anc: '—', bt: 'USB 2.0 data', weight: '40 g', water: '—' },
      desc: 'A tough braided USB-C cable rated for 100 W and 30,000 bends, with a soft-touch strap to keep it tidy.' },
    { id: 13, handle: 'keys75-keyboard', title: 'Keys75 Wireless Keyboard', type: 'Accessories', goals: ['accessories'], stone: 'Low-profile mechanical, 3 devices', price: 119, compare: 0, rating: 4.8, reviews: 690, badge: '', tags: [],
      photo: '1618384887929-16ec33fab9ef', metals: ['graphite', 'retro'], sizes: ['Standard'], stock: 28,
      metalPhotos: { graphite: '1618384887929-16ec33fab9ef', retro: '1595225476474-87563907a212' },
      specs: { battery: '200 h (backlight off)', charge: 'USB-C', driver: '—', anc: '—', bt: 'Bluetooth 5.1, 2.4 GHz, 3 devices', weight: '660 g', water: '—' },
      desc: 'A compact 75% mechanical keyboard with hot-swap switches, white backlight and quick switching between three devices.' },
    { id: 14, handle: 'glide-mouse', title: 'Glide Wireless Mouse', type: 'Accessories', goals: ['accessories'], stone: 'Silent clicks, 70-day battery', price: 49, compare: 0, rating: 4.6, reviews: 980, badge: '', tags: [],
      photo: '1527864550417-7fd91fc51a46', metals: ['graphite'], sizes: ['Standard'], stock: 64,
      specs: { battery: '70 days', charge: 'USB-C, 1 min = 3 h', driver: '—', anc: '—', bt: 'Bluetooth 5.1, 2.4 GHz', weight: '98 g', water: '—' },
      desc: 'A sculpted wireless mouse with silent clicks, a fast-scroll wheel and 70 days on one charge.' },
    { id: 15, handle: 'studio-mic', title: 'Studio USB Microphone', type: 'Accessories', goals: ['accessories'], stone: 'Broadcast sound, USB-C', price: 139, compare: 0, rating: 4.8, reviews: 402, badge: '', tags: ['new'],
      photo: '1590602847861-f357a9332bbc', metals: ['black'], sizes: ['Standard'], stock: 18,
      specs: { battery: '—', charge: 'USB-C powered', driver: '—', anc: 'Built-in noise filter', bt: 'USB-C, 24-bit / 48 kHz', weight: '410 g', water: '—' },
      desc: 'A dynamic microphone with broadcast-quality sound for calls, streams and podcasts. Plug in over USB-C and go.' },
    { id: 16, handle: 'guard-smart-lock', title: 'Guard Smart Lock', type: 'Smart Home', goals: ['smarthome'], stone: 'Unlock with your phone or a code', price: 179, compare: 0, rating: 4.6, reviews: 287, badge: '', tags: [],
      photo: '1558002038-1055907df827', metals: ['silver'], sizes: ['Standard'], stock: 9,
      specs: { battery: '6 months (4 × AA)', charge: '—', driver: '—', anc: '—', bt: 'Bluetooth 5.0, Matter', weight: '480 g', water: '—' },
      desc: 'Fits over your existing lock in minutes. Unlock with your phone, share guest codes and see who came home.' },
    { id: 20, handle: 'gift-card', title: 'Lagoon Gift Card', type: 'Gift card', goals: [], stone: 'None', price: 50, compare: 0, rating: null, reviews: 0, badge: '', tags: [],
      photo: null, giftCard: true, metals: ['none'], sizes: ['$25', '$50', '$100'], stock: 999, hidden: true, desc: 'A digital gift card, sent by email.' },
    { id: 21, handle: 'gift-box', title: 'Protective gift box', type: 'Gift wrap', goals: [], stone: 'None', price: 6, compare: 0, rating: null, reviews: 0, badge: '', tags: [],
      photo: null, giftWrap: true, metals: ['none'], sizes: ['Box and card'], stock: 999, hidden: true, desc: 'A padded recycled gift box with a card.' }
  ];

  var ARTICLES = [
    { id: 1, handle: 'choose-headphones', title: 'Over-ear or earbuds? How to choose your next headphones', tag: 'Buying guide', read: 6, date: '2 Dec 2026', author: 'Lagoon Lab', image: '1484704849700-f032a568e944', excerpt: 'Comfort, battery, noise cancelling and calls: what matters most for how you listen.' },
    { id: 2, handle: 'anc-explained', title: 'Active noise cancelling, explained simply', tag: 'Tech', read: 4, date: '25 Nov 2026', author: 'Lagoon Lab', image: '1518770660439-4636190af475', excerpt: 'How tiny microphones and smart chips cancel the noise around you, and when to turn it off.' },
    { id: 3, handle: 'charger-guide', title: 'Watts, GaN and USB-C: the charger guide', tag: 'Guides', read: 5, date: '18 Nov 2026', author: 'Lagoon Lab', image: '1600490722773-35753aea6332', excerpt: 'One charger for your phone, earbuds and laptop: what the numbers on the box really mean.' },
    { id: 4, handle: 'desk-setup', title: '5 upgrades for a calmer desk setup', tag: 'Setups', read: 3, date: '11 Nov 2026', author: 'Lagoon Lab', image: '1587831990711-23ca6441447b', excerpt: 'Fewer cables, better sound and a keyboard you enjoy typing on. Small changes that add up.' }
  ];

  /* Categories (used by the home tabs, collection filters and "Shop by category") */
  var GOALS = [
    { key: 'headphones', title: 'Headphones' },
    { key: 'speakers', title: 'Speakers' },
    { key: 'watches', title: 'Smart Watches' },
    { key: 'chargers', title: 'Chargers' },
    { key: 'accessories', title: 'Accessories' },
    { key: 'smarthome', title: 'Smart Home' }
  ];
  function inGoal(k) { return function (p) { return (p.goals || []).indexOf(k) > -1; }; }
  /* Collections: handle (?c=), title, description, header image and which products belong */
  var COLLECTIONS = [
    { handle: 'all', title: 'All devices', desc: 'Every Lagoon device: wireless audio, wearables, chargers and smart home, all with a 2-year warranty.', image: '1587831990711-23ca6441447b' },
    { handle: 'headphones', title: 'Headphones', desc: 'Over-ear and true wireless, with noise cancelling that adapts to where you are.', image: '1484704849700-f032a568e944', match: inGoal('headphones') },
    { handle: 'speakers', title: 'Speakers', desc: 'Portable and smart speakers with room-filling sound.', image: '1589256469067-ea99122bbdc4', match: inGoal('speakers') },
    { handle: 'watches', title: 'Smart Watches', desc: 'Health, fitness and notifications on your wrist, with days of battery.', image: '1617043786394-f977fa12eddf', match: inGoal('watches') },
    { handle: 'chargers', title: 'Chargers', desc: 'Fast GaN chargers, wireless pads and cables built to last.', image: '1600490722773-35753aea6332', match: inGoal('chargers') },
    { handle: 'accessories', title: 'Accessories', desc: 'Keyboards, mice and microphones for a better desk.', image: '1595225476474-87563907a212', match: inGoal('accessories') },
    { handle: 'smarthome', title: 'Smart Home', desc: 'Speakers and locks that make every room a little smarter.', image: '1519558260268-cde7e03a0152', match: inGoal('smarthome') },
    { handle: 'new', title: 'New in', desc: 'The latest Lagoon launches.', image: '1613040809024-b4ef7ba99bc3', match: function (p) { return p.tags.indexOf('new') > -1; } },
    { handle: 'sale', title: 'On sale', desc: 'Limited-time prices on our best sellers.', image: '1505740420928-5e560c06d30e', match: function (p) { return !!p.compare; } },
    { handle: 'archive', title: 'Archive', desc: 'Retired products live here.', match: function () { return false; } }
  ];

  return { img: img, METALS: COLOURS, COLOURS: COLOURS, PRODUCTS: PRODUCTS, ARTICLES: ARTICLES, COLLECTIONS: COLLECTIONS, GOALS: GOALS };
})();
