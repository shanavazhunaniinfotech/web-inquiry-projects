/* Sample catalogue shared by both versions. In Shopify these become real products and collections.
   All prices, materials and descriptions are PLACEHOLDERS until House of Mara supplies final details. */
(function () {
  var P = [
    ['striped', 'Coiled Storage Basket', 89, 'baskets', 'Coiled grass, hand-stitched', 'house,wedding,because', 'clay', 'Rows of tightly wrapped grass in rust and straw. Big enough for throws, towels or a week of magazines.', 'zigzag,mustard,candle'],
    ['zigzag', 'Zigzag Floor Basket', 139, 'baskets', 'Woven fibre, looped handles', 'house,wedding,birthday', 'sage', 'A generous floor basket with a black zigzag and two looped handles. Good for toys, firewood or a very large fern.', 'striped,diamond,plate-lg'],
    ['lidded', 'Stacking Lidded Baskets', 245, 'baskets', 'Set of three, coiled grass', 'house,wedding,birthday,thanks,because', 'brass', 'Three lidded baskets that stack into one tall piece. Use them together on the floor, or split them between rooms.', 'striped,plate-sm,shea'],
    ['bowls', 'Nesting Timber Bowls', 118, 'table', 'Set of three, carved hardwood', 'house,wedding,thanks', 'stone', 'Three carved bowls that tuck inside one another. Salad in the large, olives in the small.', 'stoneware,burl,candle'],
    ['stoneware', 'Everyday Stoneware Setting', 110, 'table', 'Plate, bowl and tumbler', 'wedding,house', 'stone', 'A plate, a bowl and a two-tone tumbler in warm speckled glazes. Made to be used on a Tuesday.', 'bowls,vases,candle'],
    ['burl', 'Live Edge Carved Bowl', 220, 'table', 'Carved from a single piece', 'wedding,birthday,thanks,because,house', 'sage', 'Carved around the natural shape of the timber, so no two are the same. Lovely with fruit, better left empty.', 'bowls,vases,striped'],
    ['vases', 'Ribbed Clay Vase Trio', 135, 'vases', 'Set of three, matte glaze', 'house,birthday,thanks,because', 'stone', 'Ochre, terracotta and smoke. Three shapes that sit well in a row and need only a stem or two.', 'chalk,burl,candle'],
    ['chalk', 'Chalk Vase Trio', 128, 'vases', 'Set of three, textured clay', 'wedding,house,thanks', 'clay', 'Tall, taller and round. A chalky, hand-finished surface that catches the afternoon light.', 'vases,candle,plate-sm'],
    ['diamond', 'Diamond Weave Cushion', 79, 'textiles', 'Cotton cover, feather inner', 'house,birthday,because', 'stone', 'Charcoal diamonds on natural cotton. The easiest way to wake up a plain sofa.', 'mustard,edge,zigzag'],
    ['mustard', 'Basketweave Cushion, Ochre', 69, 'textiles', 'Handwoven cotton', 'house,birthday,thanks', 'brass', 'Wide ribbons of ochre cotton woven over and under, just like a basket.', 'diamond,edge,striped'],
    ['edge', 'Embroidered Edge Cushion', 85, 'textiles', 'Linen blend, stitched border', 'wedding,thanks', 'sage', 'Soft white with a dark stitched border down each side.', 'plate-lg,diamond,mustard'],
    ['tote', 'Leather Handle Tote', 155, 'bags', 'Woven fibre, leather straps', 'birthday,thanks,because', 'clay', 'A deep woven tote with long leather handles. Market, beach, overnight bag.', 'palm,beads,shea'],
    ['palm', 'Palm Market Bags', 72, 'bags', 'Set of two, woven palm', 'birthday,thanks,because', 'sage', 'One for the farmers market, one for your keys and phone. Light, tough and easy to hang.', 'tote,beads,candle'],
    ['beads', 'Beaded Stacking Bracelets', 29, 'bags', 'Set of three, glass and clay beads', 'birthday,thanks,because', 'brass', 'Bright painted beads on stretch cord. Wear one, or all three at once.', 'tote,palm,shea'],
    ['candle', 'Amber & Fig Candle', 48, 'body', 'Hand-poured, cork lid', 'house,wedding,birthday,thanks,because', 'brass', 'Warm amber, ripe fig and a little smoke, in a glass jar you will want to keep.', 'shea,vases,bowls'],
    ['shea', 'Whipped Shea Body Butter', 34, 'body', 'Shea butter, 200 g', 'birthday,thanks,because', 'sage', 'Thick, soft and quick to sink in. Good for elbows, heels and dry winter hands.', 'candle,beads,palm'],
    ['plate-lg', 'Woven Wall Plate, Dark', 145, 'baskets', 'Coiled fibre, 60 cm', 'house,wedding,birthday,because', 'sage', 'A wide woven plate with a ring of small triangles. Hang it alone or build a wall around it.', 'plate-sm,edge,striped'],
    ['plate-sm', 'Woven Wall Plate, Natural', 98, 'baskets', 'Coiled fibre, 45 cm', 'house,wedding,thanks,because', 'stone', 'The lighter partner to our dark wall plate, with a pale star border.', 'plate-lg,edge,diamond']
  ], cut = 'striped zigzag lidded bowls vases chalk candle tote palm burl shea'.split(' ');
  var list = P.map(function (a) {
    return { id: a[0], name: a[1], price: a[2], cat: a[3], mat: a[4], occ: a[5].split(','), tint: a[6], text: a[7], with: a[8].split(','),
      img: '../img/p/' + a[0] + '-1.webp', img2: '../img/p/' + a[0] + '-2.webp', cut: cut.indexOf(a[0]) > -1 ? '../img/c/' + a[0] + '.webp' : null };
  });
  /* PLACEHOLDER ratings, review counts and badges: replace with real review data before launch */
  var extra = {
    striped: [4.9, 48, 'Best seller'], zigzag: [4.8, 31, 'New'], lidded: [4.9, 22, 'Set of 3'], bowls: [4.8, 40, 'Set of 3'], stoneware: [4.7, 19, 'New'], burl: [5.0, 12, 'One of a kind'],
    vases: [4.8, 27, 'Best seller'], chalk: [4.7, 16, 'Set of 3'], diamond: [4.6, 21, 'Best seller'], mustard: [4.9, 35, 'Best seller'], edge: [4.7, 11, 'New'], tote: [4.9, 44, 'Best seller'],
    palm: [4.8, 29, 'Set of 2'], beads: [4.7, 52, 'Under $50'], candle: [4.9, 63, 'Under $50'], shea: [4.8, 58, 'Under $50'], 'plate-lg': [4.9, 18, 'New'], 'plate-sm': [4.8, 14, 'Gift pick']
  };
  list.forEach(function (p) { var e = extra[p.id]; p.rate = e[0]; p.count = e[1]; p.badge = e[2]; });
  /* Bundles: `value` is the total when the pieces are bought separately */
  function set(id, name, price, value, items, mat, text, occ) {
    var one = list.filter(function (p) { return p.id === items[0]; })[0];
    list.push({ id: id, name: name, price: price, value: value, cat: 'gifts', mat: mat, occ: occ, tint: one.tint, text: text, rate: 4.9, count: 6 + id.length + price % 17, badge: 'Save $' + (value - price),
      with: ['candle', 'beads', 'mustard', 'shea'].filter(function (x) { return items.indexOf(x) < 0; }), items: items, img: one.img, img2: '../img/p/' + items[1] + '-1.webp', cut: null });
  }
  set('set-sunday', 'The Slow Sunday', 74, 82, ['candle', 'shea'], 'Candle and body butter', 'For someone who needs to put their feet up.', ['birthday', 'thanks', 'because']);
  set('set-keys', 'The New Keys', 123, 137, ['striped', 'candle'], 'Storage basket and candle', 'A first gift for a first home.', ['house']);
  set('set-market', 'The Market Day', 95, 106, ['palm', 'shea'], 'Two palm bags and body butter', 'For the early riser with a list.', ['thanks', 'birthday']);
  set('set-table', 'The Long Lunch', 228, 253, ['bowls', 'vases'], 'Timber bowls and vase trio', 'For the friend who always hosts.', ['wedding', 'house']);
  window.MARA_PRODUCTS = list;
})();
