/* =========================================================
   OCEAN v5 — demo catalogue (furniture preset: "Lagoon")
   Free Unsplash photos (unsplash.com/license).
   The theme code calls colour options "metals" and the second option
   "sizes" (shared with the jewellery preset). For furniture:
     metals = fabric, leather or wood finish (label set by colLabel)
     sizes  = legs, size or seats (label set by optLabel)
   `gender` holds the home-tab category key: sofas, chairs, tables, beds, storage, decor.
   ========================================================= */
window.OCEAN = (function () {
  'use strict';

  function img(id, w, h, fp) {
    if (!id) return null;
    var u = 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + w + (h ? '&h=' + h : '') + '&q=78';
    if (fp) u += '&crop=focalpoint&fp-x=' + fp[0] + '&fp-y=' + fp[1] + '&fp-z=' + fp[2];
    return u;
  }

  /* Finishes: key → label + swatch colour */
  var FINISHES = {
    forest: { label: 'Forest velvet', hex: '#1F4D43' },
    rust: { label: 'Rust weave', hex: '#B5522B' },
    cream: { label: 'Cream leather', hex: '#E9DDB9' },
    ivory: { label: 'Ivory bouclé', hex: '#EFE9DE' },
    oat: { label: 'Oat linen', hex: '#D8CBB4' },
    tan: { label: 'Tan suede', hex: '#B7875A' },
    cognac: { label: 'Cognac leather', hex: '#8A4A2B' },
    stone: { label: 'Stone weave', hex: '#9C9690' },
    charcoal: { label: 'Charcoal', hex: '#3B3A38' },
    black: { label: 'Black', hex: '#1E1E1E' },
    white: { label: 'Chalk white', hex: '#F2F0EB' },
    oak: { label: 'Natural oak', hex: '#C9A274' },
    walnut: { label: 'Walnut', hex: '#6B4A33' },
    ash: { label: 'Black ash', hex: '#2E2A27' },
    mango: { label: 'Mango wood', hex: '#9B6A42' },
    linen: { label: 'Pearl linen', hex: '#E4DED6' },
    sand: { label: 'Sand', hex: '#D9C6A5' },
    grey: { label: 'Dove grey', hex: '#8F8E96' },
    rattan: { label: 'Natural rattan', hex: '#C49A5C' },
    yellow: { label: 'Standard', hex: '#E2C98F' }
  };

  var LEGS = ['Natural oak', 'Walnut', 'Black ash'];
  var ONE = ['One size'];

  var PRODUCTS = [
    { id: 1, handle: 'arlo-3-seat-sofa', title: 'Arlo 3-Seat Sofa', type: 'Sofas', gender: 'sofas', stone: 'Performance velvet, solid oak legs', price: 1290, compare: 1490, rating: 4.9, reviews: 214, badge: 'Best seller', tags: ['new'],
      colLabel: 'Fabric', optLabel: 'Legs',
      photo: '1555041469-a586c61ea9bc', fp: [0.5, 0.55, 1.15], detail: [[0.25, 0.5, 2.2], [0.8, 0.72, 2.4]],
      metals: ['forest', 'rust', 'cream'], metalPhotos: { rust: '1567016432779-094069958ea5', cream: '1512212621149-107ffe572d2f' }, sizes: LEGS, stock: 18,
      desc: 'A low, deep sofa with feather-wrapped cushions and solid wood legs. Three seats, 220 cm wide, delivered fully assembled.' },
    { id: 2, handle: 'haven-boucle-armchair', title: 'Haven Bouclé Armchair', type: 'Armchairs', gender: 'chairs', stone: 'Bouclé, beech frame', price: 549, compare: 0, rating: 4.8, reviews: 132, badge: '', tags: ['new'],
      colLabel: 'Fabric', optLabel: 'Legs',
      photo: '1567538096630-e0c55bd6374c', fp: [0.5, 0.5, 1.1], detail: [[0.5, 0.35, 2]],
      metals: ['ivory', 'oat'], sizes: ['Natural oak', 'Walnut'], stock: 22,
      desc: 'A soft, buttoned armchair in thick bouclé. Small enough for a bedroom corner, deep enough to curl up in.' },
    { id: 3, handle: 'nora-lounge-chair', title: 'Nora Lounge Chair', type: 'Armchairs', gender: 'chairs', stone: 'Suede seat, powder-coated steel', price: 690, compare: 0, rating: 4.7, reviews: 58, badge: '', tags: [],
      colLabel: 'Seat', optLabel: 'Frame',
      photo: '1501045661006-fcebe0257c3f', fp: [0.45, 0.55, 1.1], detail: [[0.4, 0.45, 2]],
      metals: ['tan', 'charcoal'], sizes: ['Black steel', 'Bronze'], stock: 14,
      desc: 'A low-slung lounge chair with a padded suede seat on a slim steel frame. Pairs with almost anything.' },
    { id: 4, handle: 'milo-leather-swivel-chair', title: 'Milo Leather Swivel Chair', type: 'Armchairs', gender: 'chairs', stone: 'Full-grain leather', price: 790, compare: 890, rating: 4.8, reviews: 76, badge: '', tags: [],
      colLabel: 'Leather', optLabel: 'Base',
      photo: '1612372606404-0ab33e7187ee', fp: [0.6, 0.6, 1.1], detail: [[0.6, 0.5, 2]],
      metals: ['cognac'], sizes: ['Chrome', 'Black'], stock: 9,
      desc: 'Channel-stitched full-grain leather on a 360° swivel base. Develops a rich patina over the years.' },
    { id: 5, handle: 'oslo-dining-chair', title: 'Oslo Oak Dining Chair', type: 'Dining chairs', gender: 'chairs', stone: 'Solid oak, woven seat', price: 189, compare: 0, rating: 4.8, reviews: 167, badge: '', tags: [],
      colLabel: 'Seat', optLabel: 'Wood',
      photo: '1598300042247-d088f8ab3a91', fp: [0.5, 0.55, 1.1], detail: [[0.5, 0.4, 2]],
      metals: ['stone', 'oat'], sizes: ['Natural oak', 'Walnut'], stock: 60,
      desc: 'A curved oak dining chair with an upholstered seat. Light enough to move, strong enough for every day.' },
    { id: 6, handle: 'shell-dining-chair', title: 'Shell Dining Chair', type: 'Dining chairs', gender: 'chairs', stone: 'Recycled shell, beech legs', price: 129, compare: 0, rating: 4.6, reviews: 98, badge: '', tags: [],
      colLabel: 'Colour', optLabel: 'Legs',
      photo: '1592078615290-033ee584e267', fp: [0.5, 0.5, 1.1], detail: [[0.5, 0.45, 1.8]],
      metals: ['black', 'white'], sizes: ['Natural beech'], stock: 80,
      desc: 'A moulded shell chair in recycled plastic with a cushioned seat pad and beech legs.' },
    { id: 7, handle: 'luna-round-table', title: 'Luna Round Table', type: 'Dining tables', gender: 'tables', stone: 'Lacquered top, oak legs', price: 449, compare: 0, rating: 4.7, reviews: 64, badge: '', tags: ['new'],
      colLabel: 'Top', optLabel: 'Diameter',
      photo: '1533090481720-856c6e3c1fdc', fp: [0.45, 0.5, 1.1], detail: [[0.4, 0.35, 2]],
      metals: ['white'], sizes: ['80 cm', '100 cm'], stock: 25,
      desc: 'A round pedestal table that seats two to four. Perfect for a kitchen corner or a small dining room.' },
    { id: 8, handle: 'kai-oak-dining-table', title: 'Kai Oak Dining Table', type: 'Dining tables', gender: 'tables', stone: 'Solid FSC® oak', price: 1190, compare: 0, rating: 4.9, reviews: 88, badge: 'Best seller', tags: [],
      colLabel: 'Wood', optLabel: 'Seats',
      photo: '1577140917170-285929fb55b7', fp: [0.5, 0.6, 1.2], detail: [[0.45, 0.55, 2]],
      metals: ['oak', 'walnut'], sizes: ['4 seats', '6 seats'], stock: 12,
      desc: 'A solid oak table with softly rounded corners and a hard-wax oil finish that is easy to refresh.' },
    { id: 9, handle: 'ren-platform-bed', title: 'Ren Platform Bed', type: 'Beds', gender: 'beds', stone: 'Solid oak, low platform', price: 1390, compare: 0, rating: 4.8, reviews: 71, badge: '', tags: ['new'],
      colLabel: 'Wood', optLabel: 'Size',
      photo: '1617325247661-675ab4b64ae2', fp: [0.5, 0.6, 1.1], detail: [[0.5, 0.75, 2]],
      metals: ['oak', 'walnut'], sizes: ['Double', 'Queen', 'King'], stock: 10,
      desc: 'A low, Japanese-inspired platform bed in solid oak. No box spring needed: the slats sit inside the frame.' },
    { id: 10, handle: 'sloane-upholstered-bed', title: 'Sloane Upholstered Bed', type: 'Beds', gender: 'beds', stone: 'Linen blend, tufted headboard', price: 1690, compare: 1890, rating: 4.9, reviews: 52, badge: '', tags: [],
      colLabel: 'Fabric', optLabel: 'Size',
      photo: '1505693416388-ac5ce068fe85', fp: [0.5, 0.45, 1.1], detail: [[0.5, 0.25, 2]],
      metals: ['linen'], sizes: ['Queen', 'King'], unavailable: ['linen|Super King'], stock: 8,
      desc: 'A tall, buttoned headboard and a padded frame in a soft linen blend. Hotel-style comfort at home.' },
    { id: 11, handle: 'pia-side-table', title: 'Pia Side Table', type: 'Side tables', gender: 'tables', stone: 'Lacquered MDF, beech legs', price: 159, compare: 0, rating: 4.6, reviews: 119, badge: '', tags: [],
      colLabel: 'Colour', optLabel: 'Height',
      photo: '1499933374294-4584851497cc', fp: [0.65, 0.6, 1.2], detail: [[0.65, 0.5, 2]],
      metals: ['white'], sizes: ['45 cm', '55 cm'], stock: 40,
      desc: 'A small round side table on splayed beech legs. Sized for a bedside, a sofa end or a reading chair.' },
    { id: 12, handle: 'ada-sideboard', title: 'Ada Sideboard', type: 'Storage', gender: 'storage', stone: 'Oak veneer, cane doors', price: 1190, compare: 0, rating: 4.8, reviews: 43, badge: '', tags: [],
      colLabel: 'Wood', optLabel: 'Width',
      photo: '1616046229478-9901c5536a45', fp: [0.45, 0.72, 1.3], detail: [[0.45, 0.75, 2]],
      metals: ['oak'], sizes: ['160 cm', '200 cm'], stock: 15,
      desc: 'A long, low sideboard with soft-close doors and adjustable shelves. Built for records, plates or a TV.' },
    { id: 13, handle: 'fern-wardrobe', title: 'Fern Wardrobe', type: 'Storage', gender: 'storage', stone: 'Walnut veneer', price: 1490, compare: 0, rating: 4.7, reviews: 29, badge: '', tags: [],
      colLabel: 'Wood', optLabel: 'Width',
      photo: '1558997519-83ea9252edf8', fp: [0.45, 0.5, 1.1], detail: [[0.5, 0.5, 2]],
      metals: ['walnut'], sizes: ['100 cm', '150 cm'], stock: 0,
      desc: 'A tall two-door wardrobe with a hanging rail and two shelves inside.' },
    { id: 14, handle: 'cubby-wall-shelves', title: 'Cubby Wall Shelves', type: 'Storage', gender: 'storage', stone: 'Oak and lacquer', price: 249, compare: 0, rating: 4.6, reviews: 37, badge: '', tags: [],
      colLabel: 'Finish', optLabel: 'Set',
      photo: '1594026112284-02bb6f3352fe', fp: [0.35, 0.4, 1.3], detail: [[0.3, 0.25, 2]],
      metals: ['oak'], sizes: ['Set of 3', 'Set of 5'], stock: 35,
      desc: 'Floating wall shelves and cubbies you can arrange your own way. Hidden fixings included.' },
    { id: 15, handle: 'arc-floor-lamp', title: 'Arc Floor Lamp', type: 'Lighting', gender: 'decor', stone: 'Powder-coated steel', price: 229, compare: 0, rating: 4.7, reviews: 84, badge: '', tags: [],
      colLabel: 'Colour', optLabel: 'Size',
      photo: '1507473885765-e6ed057f782c', fp: [0.5, 0.4, 1.1], detail: [[0.6, 0.3, 1.8]],
      metals: ['charcoal', 'white'], sizes: ONE, stock: 45,
      desc: 'A tilting reading lamp with a warm dimmable bulb included. Fits neatly behind a sofa or chair.' },
    { id: 16, handle: 'dome-pendant-light', title: 'Dome Pendant Light', type: 'Lighting', gender: 'decor', stone: 'Spun aluminium', price: 149, compare: 0, rating: 4.6, reviews: 53, badge: '', tags: ['new'],
      colLabel: 'Colour', optLabel: 'Size',
      photo: '1513506003901-1e6a229e2d15', fp: [0.5, 0.45, 1.1], detail: [[0.5, 0.5, 1.8]],
      metals: ['white'], sizes: ['30 cm', '40 cm'], stock: 50,
      desc: 'A simple dome pendant in spun aluminium. Hang one over a table or three in a row over a kitchen island.' },
    { id: 17, handle: 'heritage-woven-rug', title: 'Heritage Woven Rug', type: 'Rugs', gender: 'decor', stone: 'Wool and cotton', price: 390, compare: 460, rating: 4.8, reviews: 66, badge: '', tags: [],
      colLabel: 'Colour', optLabel: 'Size',
      photo: '1600166898405-da9535204843', fp: [0.5, 0.5, 1.1], detail: [[0.4, 0.5, 2]],
      metals: ['sand'], sizes: ['160×230 cm', '200×300 cm'], stock: 20,
      desc: 'A flat-woven rug in wool and cotton with a faded heritage pattern and knotted fringe.' },
    { id: 18, handle: 'mango-cube-side-table', title: 'Mango Wood Cube Table', type: 'Side tables', gender: 'tables', stone: 'Solid mango wood', price: 219, compare: 0, rating: 4.7, reviews: 41, badge: '', tags: [],
      colLabel: 'Wood', optLabel: 'Size',
      photo: '1532372320572-cda25653a26d', fp: [0.6, 0.72, 1.3], detail: [[0.6, 0.75, 2]],
      metals: ['mango'], sizes: ONE, stock: 30,
      desc: 'A hollow cube in solid mango wood: a coffee table, a side table or a place for books.' },

    /* Shop the room (living room photo) */
    { id: 22, handle: 'weave-rattan-pendant', title: 'Weave Rattan Pendant', type: 'Lighting', gender: 'decor', stone: 'Hand-woven rattan', price: 179, compare: 0, rating: 4.8, reviews: 47, badge: '', tags: ['look'],
      colLabel: 'Finish', optLabel: 'Size',
      photo: '1615529182904-14819c35db37', fp: [0.47, 0.27, 3], detail: [[0.58, 0.34, 3.2]],
      metals: ['rattan'], sizes: ['35 cm', '45 cm'], stock: 30,
      desc: 'A hand-woven rattan shade that throws soft, patterned light. Fabric cord and ceiling rose included.' },
    { id: 23, handle: 'cove-3-seat-sofa', title: 'Cove 3-Seat Sofa', type: 'Sofas', gender: 'sofas', stone: 'Recycled weave, beech frame', price: 1090, compare: 0, rating: 4.8, reviews: 93, badge: '', tags: ['look'],
      colLabel: 'Fabric', optLabel: 'Legs',
      photo: '1615529182904-14819c35db37', fp: [0.52, 0.65, 2], detail: [[0.4, 0.62, 3]],
      metals: ['grey', 'oat'], sizes: ['Natural oak', 'Walnut'], stock: 16,
      desc: 'A tailored three-seater with a tight back and loose seat cushions in a durable recycled weave.' },
    { id: 24, handle: 'halo-marble-coffee-table', title: 'Halo Marble Coffee Table', type: 'Coffee tables', gender: 'tables', stone: 'Marble top, brass frame', price: 590, compare: 0, rating: 4.7, reviews: 38, badge: '', tags: ['look'],
      colLabel: 'Top', optLabel: 'Size',
      photo: '1615529182904-14819c35db37', fp: [0.52, 0.74, 3], detail: [[0.52, 0.7, 3.4]],
      metals: ['white'], sizes: ['80 cm'], stock: 18,
      desc: 'A round white marble top on a slim brushed-brass frame. Each slab has its own veining.' },
    { id: 25, handle: 'woven-leather-pouf', title: 'Woven Leather Pouf', type: 'Poufs', gender: 'decor', stone: 'Woven leather', price: 249, compare: 0, rating: 4.6, reviews: 27, badge: '', tags: ['look'],
      colLabel: 'Leather', optLabel: 'Size',
      photo: '1615529182904-14819c35db37', fp: [0.23, 0.77, 3.2], detail: [[0.2, 0.75, 3.6]],
      metals: ['cognac'], sizes: ONE, stock: 25,
      desc: 'A firm cube pouf in hand-woven leather. Extra seating, a footrest or a side table.' },

    { id: 20, handle: 'gift-card', title: 'Lagoon Gift Card', type: 'Gift card', gender: 'unisex', stone: 'None', price: 50, compare: 0, rating: null, reviews: 0, badge: '', tags: ['gifts'],
      photo: null, giftCard: true, metals: ['white'], sizes: ['$50', '$100', '$250', '$500'], stock: 999, hidden: true,
      desc: 'Delivered by email on the date you choose, with your message. Never expires.' },
    { id: 21, handle: 'white-glove-assembly', title: 'White-glove assembly', type: 'Service', gender: 'unisex', stone: 'None', price: 49, compare: 0, rating: null, reviews: 0, badge: '', tags: [],
      photo: null, giftWrap: true, metals: ['yellow'], sizes: ['Room of choice'], stock: 999, hidden: true,
      desc: 'Two-person delivery to the room of your choice, full assembly and packaging taken away.' }
  ];

  var COLLECTIONS = [
    { handle: 'all', title: 'All furniture', desc: 'Everything we make, in solid wood and natural fabrics.', image: '1618221195710-dd6b41faaea6' },
    { handle: 'sofas', title: 'Sofas', desc: 'Deep seats and soft fabrics.', image: '1578500494198-246f612d3b3d', match: function (p) { return p.gender === 'sofas'; } },
    { handle: 'chairs', title: 'Chairs', desc: 'Armchairs, lounge and dining chairs.', image: '1586023492125-27b2c045efd7', match: function (p) { return p.gender === 'chairs'; } },
    { handle: 'tables', title: 'Tables', desc: 'Dining, coffee and side tables.', image: '1544457070-4cd773b4d71e', match: function (p) { return p.gender === 'tables'; } },
    { handle: 'beds', title: 'Beds', desc: 'Solid wood and upholstered beds.', image: '1615874959474-d609969a20ed', match: function (p) { return p.gender === 'beds'; } },
    { handle: 'storage', title: 'Storage', desc: 'Sideboards, shelves and wardrobes.', image: '1595428774223-ef52624120d2', match: function (p) { return p.gender === 'storage'; } },
    { handle: 'decor', title: 'Decor', desc: 'Lighting, rugs and finishing touches.', image: '1567225557594-88d73e55f2cb', match: function (p) { return p.gender === 'decor'; } },
    { handle: 'new', title: 'New in', desc: 'Fresh shapes and finishes for the season.', image: '1631679706909-1844bbd07221', match: function (p) { return p.tags.indexOf('new') > -1; } }
  ];

  var ARTICLES = [
    { id: 1, handle: 'choose-a-sofa', title: 'How to choose a sofa you’ll love for years', tag: 'Guides', read: 6, date: '2 Dec 2026', author: 'Lagoon Studio', image: '1567767292278-a4f21aa2d36e', excerpt: 'Measure the room and the doorway, pick a seat depth and choose a fabric that suits how you live.' },
    { id: 2, handle: 'small-bedroom', title: 'Five ways to make a small bedroom feel bigger', tag: 'Rooms', read: 4, date: '25 Nov 2026', author: 'Lagoon Studio', image: '1556020685-ae41abfc9365', excerpt: 'Low beds, light colours, wall storage and one large mirror.' },
    { id: 3, handle: 'wood-care', title: 'Caring for solid wood furniture', tag: 'Care', read: 3, date: '18 Nov 2026', author: 'Lagoon Studio', image: '1598928506311-c55ded91a20c', excerpt: 'Dust, oil once a year and keep it out of direct sun.' },
    { id: 4, handle: 'mixing-woods', title: 'Mixing oak, walnut and rattan in one room', tag: 'Styling', read: 5, date: '11 Nov 2026', author: 'Lagoon Studio', image: '1565183997392-2f6f122e5912', excerpt: 'Pick one main wood, add a contrast and repeat each tone twice.' }
  ];

  return { img: img, METALS: FINISHES, COLOURS: FINISHES, PRODUCTS: PRODUCTS, COLLECTIONS: COLLECTIONS, ARTICLES: ARTICLES };
})();
