/* =========================================================
   OCEAN v2 — demo catalogue (clothing preset: "Lagoon")
   Free Unsplash photos (unsplash.com/license). Each colour can point
   to its own photo with `colourPhotos`, so the card image follows
   the colour a shopper picks.
   Note: the theme code calls colours "metals" internally (shared
   with the jewellery preset). Here METALS = colours.
   ========================================================= */
window.OCEAN = (function () {
  'use strict';

  function img(id, w, h, fp) {
    if (!id) return null;
    var u = 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + w + (h ? '&h=' + h : '') + '&q=78';
    if (fp) u += '&crop=focalpoint&fp-x=' + fp[0] + '&fp-y=' + fp[1] + '&fp-z=' + fp[2];
    return u;
  }

  /* Colour swatches: key → label + swatch colour */
  var COLOURS = {
    rose: { label: 'Dusty rose', hex: '#D9A3A0' },
    wine: { label: 'Wine', hex: '#6E1F2E' },
    camel: { label: 'Camel', hex: '#C19A6B' },
    blush: { label: 'Blush', hex: '#E8C4C0' },
    sky: { label: 'Sky blue', hex: '#9EC1DE' },
    white: { label: 'White', hex: '#F4F2EE' },
    denim: { label: 'Mid wash', hex: '#5A7CA6' },
    light: { label: 'Light wash', hex: '#A9BED3' },
    black: { label: 'Black', hex: '#1E1E1E' },
    grey: { label: 'Heather grey', hex: '#A9A9A9' },
    plum: { label: 'Plum', hex: '#5B2149' },
    red: { label: 'Red', hex: '#C2262E' },
    navy: { label: 'Navy', hex: '#1F2A44' },
    brown: { label: 'Chestnut', hex: '#6B3F24' },
    floral: { label: 'Red floral', hex: '#B9302F' },
    stripe: { label: 'Black stripe', hex: '#2B2B2B' },
    tan: { label: 'Tan', hex: '#B07A4A' },
    gold: { label: 'Gold frame', hex: '#C9A75E' },
    cream: { label: 'Cream', hex: '#EFE8DA' }
  };

  var XS_XL = ['XS', 'S', 'M', 'L', 'XL'], S_XL = ['S', 'M', 'L', 'XL'];

  /* gender: 'women' | 'men' | 'unisex' — used by the home tabs.
     stone = main fabric (shown in search and on product pages). */
  var PRODUCTS = [
    { id: 1, handle: 'linen-wrap-midi-dress', title: 'Linen Wrap Midi Dress', type: 'Dresses', gender: 'women', stone: 'Linen', price: 128, compare: 0, rating: 4.9, reviews: 86, badge: 'Best seller', tags: ['new'],
      photo: '1596783074918-c84cb06531ca', fp: [0.5, 0.42, 1.05], detail: [[0.5, 0.32, 2], [0.5, 0.68, 1.8]],
      metals: ['rose', 'wine'], metalPhotos: { wine: '1585487000160-6ebcfceb0d03' }, sizes: XS_XL, soldOutSizes: ['XL'], stock: 34,
      desc: 'A breezy wrap dress in washed European linen. Ties at the waist, falls to mid-calf and gets softer with every wash.' },
    { id: 2, handle: 'belted-trench-coat', title: 'Belted Trench Coat', type: 'Outerwear', gender: 'women', stone: 'Cotton gabardine', price: 249, compare: 0, rating: 4.8, reviews: 52, badge: '', tags: [],
      photo: '1539533018447-63fcce2678e3', fp: [0.5, 0.4, 1.05], detail: [[0.5, 0.3, 2], [0.5, 0.55, 2]],
      metals: ['camel', 'blush'], metalPhotos: { blush: '1485462537746-965f33f7f6a7' }, sizes: ['XS', 'S', 'M', 'L'], unavailable: ['blush|L'], soldOutSizes: ['XS'], stock: 14,
      desc: 'A water-resistant cotton trench with a removable belt and storm flap. Cut to layer over knits all season.' },
    { id: 3, handle: 'relaxed-oxford-shirt', title: 'Relaxed Oxford Shirt', type: 'Tops', gender: 'men', stone: 'Organic cotton', price: 72, compare: 0, rating: 4.7, reviews: 64, badge: '', tags: [],
      photo: '1620012253295-c15cc3e65df4', fp: [0.5, 0.42, 1.1], detail: [[0.5, 0.3, 2], [0.5, 0.55, 2]],
      metals: ['sky', 'white'], metalPhotos: { white: '1603252109303-2751441dd157' }, sizes: S_XL, stock: 40,
      desc: 'A soft organic-cotton Oxford with a relaxed body and a button-down collar. Wear it tucked, untucked or open over a tee.' },
    { id: 4, handle: 'high-rise-straight-jeans', title: 'High-Rise Straight Jeans', type: 'Bottoms', gender: 'women', stone: 'Organic denim', price: 98, compare: 120, rating: 4.7, reviews: 118, badge: '', tags: [],
      photo: '1541099649105-f69ad21f3246', fp: [0.5, 0.55, 1.05], detail: [[0.5, 0.45, 2], [0.5, 0.75, 2]],
      metals: ['denim', 'light'], metalPhotos: { light: '1475178626620-a4d074967452' }, sizes: ['25', '26', '27', '28', '29'], stock: 28,
      desc: 'Rigid organic denim with a high rise and a straight, full-length leg. Breaks in to fit you, not the other way round.' },
    { id: 5, handle: 'off-shoulder-satin-dress', title: 'Off-Shoulder Satin Dress', type: 'Dresses', gender: 'women', stone: 'Recycled satin', price: 165, compare: 0, rating: 4.9, reviews: 31, badge: '', tags: ['occasion'],
      photo: '1566174053879-31528523f8ae', fp: [0.5, 0.45, 1.05], detail: [[0.5, 0.4, 2], [0.4, 0.6, 2]],
      metals: ['plum', 'red'], metalPhotos: { red: '1612336307429-8a898d10e223' }, sizes: ['XS', 'S', 'M', 'L'], stock: 11,
      desc: 'A fluid satin dress with a soft off-shoulder neckline and a bias-cut skirt. Made for evenings, weddings and everything after.' },
    { id: 6, handle: 'wool-blend-blazer', title: 'Wool-Blend Blazer', type: 'Outerwear', gender: 'men', stone: 'Wool blend', price: 210, compare: 0, rating: 4.8, reviews: 19, badge: 'New', tags: ['new'],
      photo: '1552374196-1ab2a1c593e8', fp: [0.5, 0.4, 1.05], detail: [[0.5, 0.32, 2], [0.45, 0.6, 2]],
      metals: ['camel', 'navy'], metalPhotos: { navy: '1617137968427-85924c800a22' }, sizes: S_XL, stock: 9,
      desc: 'An unstructured single-breasted blazer in a soft wool blend. Half-lined, so it works with a tee as well as a shirt.' },
    { id: 7, handle: 'organic-cotton-tee', title: 'Organic Cotton Tee', type: 'Tops', gender: 'men', stone: 'Organic cotton', price: 32, compare: 0, rating: 4.8, reviews: 240, badge: 'New', tags: ['new'],
      photo: '1521572163474-6864f9cf17ab', fp: [0.5, 0.45, 1.05], detail: [[0.5, 0.25, 2], [0.5, 0.6, 2]],
      metals: ['white', 'black', 'grey'], metalPhotos: { black: '1583743814966-8936f5b7be1a', grey: '1564584217132-2271feaeb3c5' }, sizes: XS_XL, stock: 120,
      sellingPlans: [{ id: 'every3', name: 'Tee refresh: a new tee every 3 months', note: 'Same size and colour, delivered free. Skip or cancel any time.', off: 0.15 }],
      desc: 'Our everyday tee in heavyweight organic cotton. A clean crew neck that keeps its shape wash after wash.' },
    { id: 8, handle: 'floral-tea-dress', title: 'Floral Tea Dress', type: 'Dresses', gender: 'women', stone: 'Viscose', price: 118, compare: 0, rating: 4.6, reviews: 22, badge: 'New', tags: ['new'],
      photo: '1572804013309-59a88b7e92f1', fp: [0.5, 0.45, 1.05], detail: [[0.5, 0.35, 2], [0.5, 0.65, 2]],
      metals: ['floral'], sizes: ['XS', 'S', 'M', 'L'], stock: 0,
      desc: 'A 1950s-inspired tea dress in a bold floral print, with a belted waist and a full, swishy skirt.' },
    { id: 9, handle: 'wide-leg-trousers', title: 'Wide-Leg Trousers', type: 'Bottoms', gender: 'women', stone: 'Viscose blend', price: 88, compare: 0, rating: 4.6, reviews: 40, badge: '', tags: [],
      photo: '1509631179647-0177331693ae', fp: [0.5, 0.62, 1.05], detail: [[0.5, 0.55, 2], [0.5, 0.8, 2]],
      metals: ['stripe'], sizes: ['XS', 'S', 'M', 'L'], stock: 16,
      desc: 'High-waisted trousers with a wide, floor-skimming leg and a bold pinstripe. Side pockets and a hidden zip.' },
    { id: 10, handle: 'leather-biker-jacket', title: 'Leather Biker Jacket', type: 'Outerwear', gender: 'men', stone: 'Leather', price: 295, compare: 0, rating: 4.9, reviews: 27, badge: '', tags: [],
      photo: '1487222477894-8943e31ef7b2', fp: [0.5, 0.5, 1.05], detail: [[0.5, 0.45, 2], [0.4, 0.65, 2]],
      metals: ['brown', 'black'], metalPhotos: { black: '1551028719-00167b16eac5' }, sizes: S_XL, stock: 8,
      desc: 'A classic biker jacket in vegetable-tanned leather, with an asymmetric zip and quilted shoulders. It only gets better with wear.' },
    { id: 11, handle: 'denim-shirt-dress', title: 'Denim Shirt Dress', type: 'Dresses', gender: 'women', stone: 'Organic denim', price: 96, compare: 0, rating: 4.7, reviews: 45, badge: '', tags: [],
      photo: '1591369822096-ffd140ec948f', fp: [0.5, 0.45, 1.05], detail: [[0.5, 0.3, 2], [0.5, 0.65, 2]],
      metals: ['denim'], sizes: ['XS', 'S', 'M', 'L'], stock: 20,
      desc: 'A soft denim shirt dress with short sleeves and a button-through front. Belt it or wear it loose.' },
    { id: 12, handle: 'brushed-cotton-sweatshirt', title: 'Brushed Cotton Sweatshirt', type: 'Tops', gender: 'men', stone: 'Organic cotton', price: 68, compare: 0, rating: 4.8, reviews: 73, badge: '', tags: [],
      photo: '1516826957135-700dedea698c', fp: [0.45, 0.4, 1.05], detail: [[0.45, 0.32, 2], [0.45, 0.6, 2]],
      metals: ['blush', 'white'], metalPhotos: { white: '1620799140408-edc6dcb6d633' }, sizes: S_XL, stock: 30,
      desc: 'A loopback sweatshirt, brushed inside for warmth. Relaxed through the body with ribbed cuffs and hem.' },
    { id: 13, handle: 'leather-top-handle-bag', title: 'Leather Top-Handle Bag', type: 'Accessories', gender: 'women', stone: 'Leather', price: 85, compare: 0, rating: 4.8, reviews: 36, badge: '', tags: [],
      photo: '1584917865442-de89df76afd3', fp: [0.5, 0.5, 1.1], detail: [[0.5, 0.3, 2], [0.5, 0.6, 2]],
      metals: ['red'], sizes: ['One size'], stock: 22,
      desc: 'A structured top-handle bag in smooth leather, with a detachable shoulder strap and a turn-lock clasp.' },
    { id: 14, handle: 'round-sunglasses', title: 'Round Sunglasses', type: 'Accessories', gender: 'unisex', stone: 'Metal', price: 55, compare: 0, rating: 4.6, reviews: 58, badge: '', tags: [],
      photo: '1511499767150-a48a237f0083', fp: [0.5, 0.5, 1.1], detail: [[0.35, 0.5, 2], [0.65, 0.5, 2]],
      metals: ['gold'], sizes: ['One size'], stock: 40,
      desc: 'Lightweight round frames with polarised lenses and 100% UV protection. Comes with a recycled case.' },
    { id: 15, handle: 'suede-low-trainers', title: 'Suede Low Trainers', type: 'Accessories', gender: 'men', stone: 'Suede', price: 110, compare: 0, rating: 4.7, reviews: 49, badge: '', tags: [],
      photo: '1549298916-b41d501d3772', fp: [0.5, 0.5, 1.1], detail: [[0.4, 0.5, 2], [0.6, 0.45, 2]],
      metals: ['tan'], sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'], stock: 26,
      desc: 'Low-top trainers in soft suede with a natural rubber sole. Comfortable from the first wear.' },
    { id: 16, handle: 'washed-cotton-cap', title: 'Washed Cotton Cap', type: 'Accessories', gender: 'unisex', stone: 'Cotton', price: 28, compare: 0, rating: 4.5, reviews: 33, badge: '', tags: [],
      photo: '1521369909029-2afed882baee', fp: [0.5, 0.5, 1.1], detail: [[0.4, 0.45, 2], [0.6, 0.55, 2]],
      metals: ['grey'], sizes: ['One size'], stock: 60,
      desc: 'A garment-washed six-panel cap with an adjustable strap. Broken in from day one.' },

    /* Shop the look: one outfit, four pieces (cropped from the same photo) */
    { id: 17, handle: 'camel-wrap-coat', title: 'Camel Wrap Coat', type: 'Outerwear', gender: 'women', stone: 'Wool blend', price: 289, compare: 0, rating: 4.9, reviews: 38, badge: '', tags: ['look'],
      photo: '1619086303291-0ef7699e4b31', fp: [0.34, 0.55, 2.4], detail: [[0.62, 0.4, 2.4], [0.4, 0.5, 2]],
      metals: ['camel'], sizes: ['XS', 'S', 'M', 'L'], stock: 12, hidden: true,
      desc: 'A long, unlined wrap coat in a soft wool blend, with dropped shoulders and a tie belt.' },
    { id: 18, handle: 'ribbed-turtleneck', title: 'Ribbed Turtleneck', type: 'Tops', gender: 'women', stone: 'Merino', price: 58, compare: 0, rating: 4.8, reviews: 61, badge: '', tags: ['look'],
      photo: '1619086303291-0ef7699e4b31', fp: [0.5, 0.3, 3], detail: [[0.5, 0.26, 3.2], [0.5, 0.34, 2.4]],
      metals: ['cream'], sizes: ['XS', 'S', 'M', 'L'], stock: 30, hidden: true,
      desc: 'A fine-rib merino turtleneck that sits close to the body. Warm, light and easy to layer.' },
    { id: 19, handle: 'white-skinny-jeans', title: 'White Skinny Jeans', type: 'Bottoms', gender: 'women', stone: 'Organic denim', price: 92, compare: 0, rating: 4.6, reviews: 44, badge: '', tags: ['look'],
      photo: '1619086303291-0ef7699e4b31', fp: [0.5, 0.62, 2.6], detail: [[0.5, 0.55, 3], [0.5, 0.72, 2.4]],
      metals: ['white'], sizes: ['25', '26', '27', '28'], stock: 25, hidden: true,
      desc: 'High-rise skinny jeans in stretch organic denim, with a clean ankle-length hem.' },
    { id: 22, handle: 'mesh-stiletto-boots', title: 'Mesh Stiletto Boots', type: 'Accessories', gender: 'women', stone: 'Mesh', price: 135, compare: 0, rating: 4.7, reviews: 17, badge: '', tags: ['look'],
      photo: '1619086303291-0ef7699e4b31', fp: [0.55, 0.86, 3], detail: [[0.62, 0.86, 3.4], [0.48, 0.87, 3.4]],
      metals: ['cream'], sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7'], stock: 10, hidden: true,
      desc: 'Pointed sock boots in a fine mesh, on a slim stiletto heel.' },

    { id: 20, handle: 'gift-card', title: 'Lagoon Gift Card', type: 'Gift card', gender: 'unisex', stone: 'None', price: 50, compare: 0, rating: null, reviews: 0, badge: '', tags: ['gifts'],
      photo: null, giftCard: true, metals: ['white'], sizes: ['$50', '$100', '$250', '$500'], stock: 999, hidden: true,
      desc: 'Delivered by email on the date you choose, with your message. Never expires and can be used on anything in the store.' },
    { id: 21, handle: 'gift-wrap', title: 'Gift wrap', type: 'Gift wrap', gender: 'unisex', stone: 'None', price: 8, compare: 0, rating: null, reviews: 0, badge: '', tags: [],
      photo: null, giftWrap: true, metals: ['white'], sizes: ['Tissue and card'], stock: 999, hidden: true,
      desc: 'Recycled tissue, a cotton ribbon and a handwritten card. A product the merchant picks in theme settings.' }
  ];

  var COLLECTIONS = [
    { handle: 'all', title: 'All clothing', desc: 'Everything we make, in natural and recycled fabrics.', image: '1490481651871-ab68de25d43d' },
    { handle: 'women', title: 'Women', desc: 'Dresses, tops, trousers and outerwear.', image: '1488716820095-cbe80883c496', match: function (p) { return p.gender === 'women'; } },
    { handle: 'men', title: 'Men', desc: 'Shirts, tees, knitwear and jackets.', image: '1552374196-1ab2a1c593e8', match: function (p) { return p.gender === 'men'; } },
    { handle: 'dresses', title: 'Dresses', desc: 'From everyday linen to occasion satin.', image: '1572804013309-59a88b7e92f1', match: function (p) { return p.type === 'Dresses'; } },
    { handle: 'tops', title: 'Tops', desc: 'Tees, shirts and sweatshirts.', image: '1598554747436-c9293d6a588f', match: function (p) { return p.type === 'Tops'; } },
    { handle: 'bottoms', title: 'Bottoms', desc: 'Jeans and trousers in easy fits.', image: '1541099649105-f69ad21f3246', match: function (p) { return p.type === 'Bottoms'; } },
    { handle: 'new', title: 'New in', desc: 'Just landed: fresh colours and easy shapes for the new season.', image: '1485462537746-965f33f7f6a7', match: function (p) { return p.tags.indexOf('new') > -1; } },
    { handle: 'occasion', title: 'Occasion wear', desc: 'Satin, lace and flowing midis for weddings, parties and nights out.', image: '1595777457583-95e059d581b8', match: function (p) { return p.tags.indexOf('occasion') > -1 || p.type === 'Dresses' && p.price >= 110; } },
    { handle: 'gifts', title: 'Gifts under $100', desc: 'Easy wins: accessories, tees and knits they will wear on repeat.', image: '1521369909029-2afed882baee', match: function (p) { return !p.giftWrap && p.price <= 100; } },
    { handle: 'accessories', title: 'Accessories', desc: 'Bags, caps, sunglasses and trainers.', image: '1584917865442-de89df76afd3', match: function (p) { return p.type === 'Accessories'; } }
  ];

  var ARTICLES = [
    { id: 1, handle: 'find-your-fit', title: 'How to find your perfect fit', tag: 'Guides', read: 5, date: '18 Nov 2026', author: 'Ines Moreau', image: '1567401893414-76b7b1e5a7a5', excerpt: 'Measure in two minutes, read a size chart like a pro, and what to do between sizes.' },
    { id: 2, handle: 'capsule-wardrobe', title: 'The capsule wardrobe: 12 pieces, 30 outfits', tag: 'Styling', read: 4, date: '11 Nov 2026', author: 'Ines Moreau', image: '1516762689617-e1cffcef479d', excerpt: 'A simple formula for getting dressed faster with fewer, better clothes.' },
    { id: 3, handle: 'caring-for-wool-and-linen', title: 'Caring for wool and linen so they last', tag: 'Care', read: 3, date: '4 Nov 2026', author: 'Sam Okafor', image: '1434389677669-e08b4cac3105', excerpt: 'Wash less, dry flat and store folded: small habits that add years to your clothes.' },
    { id: 4, handle: 'fabric-101', title: 'Fabric 101: linen, merino and organic cotton', tag: 'Fabrics', read: 6, date: '28 Oct 2026', author: 'Sam Okafor', image: '1523381210434-271e8be1f52b', excerpt: 'What each fibre feels like, how it wears and when to choose it.' }
  ];

  return { img: img, METALS: COLOURS, COLOURS: COLOURS, PRODUCTS: PRODUCTS, COLLECTIONS: COLLECTIONS, ARTICLES: ARTICLES };
})();
