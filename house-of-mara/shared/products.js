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
  function set(id, name, price, img, mat, text, items) {
    list.push({ id: id, name: name, price: price, cat: 'gifts', mat: mat, occ: [], tint: 'stone', text: text, with: ['candle', 'beads', 'mustard'].filter(function (x) { return items.indexOf(x) < 0; }), items: items, img: '../img/s/' + img + '.webp', img2: '../img/s/' + img + '.webp', cut: null });
  }
  set('set-sunday', 'The Slow Sunday', 82, 'gift-2', 'Candle and body butter', 'For someone who needs to put their feet up.', ['candle', 'shea']);
  set('set-keys', 'The New Keys', 137, 'gift-1', 'Storage basket and candle', 'A first gift for a first home.', ['striped', 'candle']);
  set('set-table', 'The Long Lunch', 187, 'gift-3', 'Timber bowls and ochre cushion', 'For the friend who always hosts.', ['bowls', 'mustard']);
  window.MARA_PRODUCTS = list;
})();
