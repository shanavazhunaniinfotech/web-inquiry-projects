"""Adapts v2 pages.js (clothing) into v5/pages.js (furniture).
Run from anywhere: copies ../../v2/pages.js, then patches it."""
import os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, '..', 'pages.js')
shutil.copy(os.path.join(HERE, '..', '..', 'v2', 'pages.js'), P)
s = open(P).read()
def R(a, b, c=1):
    global s
    n = s.count(a); assert n == c, (n, a[:90]); s = s.replace(a, b)
def CUT(a, b, new=''):
    """replace from start of marker a up to (not including) marker b"""
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + new + s[j:]

R("""   OCEAN — template scripts (collection, product, cart, search,""", """   OCEAN v5 (furniture) — template scripts (collection, product, cart, search,""")
# ---- collection filters
R("var state = { avail: [], type: [], metal: [],", "var state = { avail: [], type: [], room: [], metal: [],")
R("""{ key: 'type', label: 'Product type', values: function () { return ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'].map(function (t) { return [t, t]; }); }, test: function (p, v) { return p.type === v; } },""",
  """{ key: 'type', label: 'Product type', values: function () { var u = []; all.forEach(function (p) { if (!p.giftCard && u.indexOf(p.type) < 0) u.push(p.type); }); return u.map(function (t) { return [t, t]; }); }, test: function (p, v) { return p.type === v; } },
      { key: 'room', label: 'Category', values: function () { return [['sofas', 'Sofas'], ['chairs', 'Chairs'], ['tables', 'Tables'], ['beds', 'Beds'], ['storage', 'Storage'], ['decor', 'Decor']]; }, test: function (p, v) { return p.gender === v; } },""")
R("""{ key: 'metal', label: 'Colour', swatch: true,""", """{ key: 'metal', label: 'Finish', swatch: true,""")
a = s.index("      { key: 'size', label: 'Size', chips: true,"); b = s.index("\n", a); s = s[:a] + s[b + 1:]
a = s.index("      { key: 'stone', label: 'Fabric',"); b = s.index("\n", a); s = s[:a] + s[b + 1:]
R("""{ key: 'sale', label: 'Offers', values: function () { return [['sale', 'On sale'], ['subscribe', 'Subscribe & save']]; }, test: function (p, v) { return v === 'sale' ? !!p.compare : !!p.sellingPlans; } },""",
  """{ key: 'sale', label: 'Offers', values: function () { return [['sale', 'On sale'], ['free', 'Free white-glove delivery']]; }, test: function (p, v) { return v === 'sale' ? !!p.compare : p.price >= 500; } },""")
R("""{ key: 'tag', label: 'Collection', values: function () { return [['new', 'New arrivals'], ['occasion', 'Occasion wear'], ['best', 'Best sellers']]; }, test: function (p, v) { return v === 'best' ? (p.reviews || 0) >= 30 : p.tags.indexOf(v) > -1; } },
      { key: 'vendor', label: 'Brand', values: function () { return [['studio', 'Lagoon Studio'], ['occasion', 'Lagoon Occasion']]; }, test: function (p, v) { return (p.tags.indexOf('occasion') > -1 ? 'occasion' : 'studio') === v; } }""",
  """{ key: 'tag', label: 'Collection', values: function () { return [['new', 'New in'], ['look', 'Shop the room'], ['best', 'Best sellers']]; }, test: function (p, v) { return v === 'best' ? (p.reviews || 0) >= 60 : p.tags.indexOf(v) > -1; } }""")
R("""'</strong> styles</li><li>From <strong data-money="' + minP + '">' + money(minP) + '</strong></li><li><strong>Free</strong> exchanges</li><li>Ships in <strong>2 days</strong></li>'""",
  """'</strong> pieces</li><li>From <strong data-money="' + minP + '">' + money(minP) + '</strong></li><li><strong>100-night</strong> trial</li><li><strong>10-year</strong> guarantee</li>'""")
R("""prods.length + ' style' + (prods.length === 1 ? '' : 's')""", """prods.length + ' piece' + (prods.length === 1 ? '' : 's')""")
R("""<p class="worn__title">Worn with</p>""", """<p class="worn__title">Pairs well with</p>""")
# ---- product info
R("""<li>Free exchanges</li><li>Ships in 2 days</li></ul>""", """<li>10-year guarantee</li><li>Made to order</li></ul>""")
R("""'<p class="stock"><span></span>In stock, ready to ship</p>'""", """'<p class="stock"><span></span>In stock, delivered in 2–4 weeks</p>'""")
R("""      var what = 'Size ' + sel.size + ' in ' + D.METALS[sel.metal].label;
      var msg = U.isSoldOut(p) ? 'This style is sold out in every size.'""",
  """      var what = (p.sizes.length > 1 ? sel.size + ' in ' : '') + D.METALS[sel.metal].label;
      var msg = U.isSoldOut(p) ? 'This piece is sold out in every finish.'""")
R("""(U.isSoldOut(p) ? 'We’re making more.' : 'Choose another option above.')""", """(U.isSoldOut(p) ? 'The workshop is making more.' : 'Choose another option above.')""")
R("""while (n < 4) { add++;""", """while (n < 14) { add++;""")
R("""<p><strong>Pickup available at Lagoon Studio</strong></p><p class="muted">Usually ready in 24 hours</p>""", """<p><strong>See it at the Lagoon Studio</strong></p><p class="muted">Sit, touch and try every fabric</p>""")
R("""'<li><span class="usps__i">' + CHECK + '</span>Free shipping over ' + money(100) + '</li><li><span class="usps__i">' + CHECK + '</span>30-day returns and free exchanges</li><li><span class="usps__i">' + CHECK + '</span>Fit-tested on real bodies</li><li><span class="usps__i">' + CHECK + '</span>Plastic-free packaging</li>'""",
  """'<li><span class="usps__i">' + CHECK + '</span>Free white-glove delivery over ' + money(500) + '</li><li><span class="usps__i">' + CHECK + '</span>100-night home trial</li><li><span class="usps__i">' + CHECK + '</span>10-year frame guarantee</li><li><span class="usps__i">' + CHECK + '</span>FSC® certified wood</li>'""")
CUT("""          (p.giftCard ? '' : '<details><summary>Materials &amp; care</summary>""", """          (p.giftCard ? '<details><summary>How gift cards work</summary>""",
    """          (p.giftCard ? '' : '<details><summary>Materials &amp; care</summary><div><ul class="bullets"><li>' + esc(p.stone) + ', ' + ((p.colLabel || 'finish').toLowerCase()) + ': ' + D.METALS[sel.metal].label + '</li>' + (/Lighting|Rugs|Poufs/.test(p.type) ? '<li>Dust with a soft, dry cloth</li><li>Vacuum or wipe gently, never soak</li>' : '<li>Dust with a soft, dry cloth</li><li>Oil solid wood once a year, keep out of direct sun</li><li>Blot spills on fabric straight away</li>') + '<li>Made to order in small workshops in Portugal</li></ul></div></details>') +
          (p.giftCard ? '' : dimsHTML(p)) +
""")
R("""'<details><summary>Shipping &amp; returns</summary><div><p>Free shipping over ' + money(100) + '. Orders ship within 2 working days. Returns are free for 30 days, and exchanges for another size are always free.</p></div></details>'""",
  """'<details><summary>Delivery &amp; 100-night trial</summary><div><p>Free white-glove delivery over ' + money(500) + ': two people bring it to the room of your choice and take the packaging away. Made to order and delivered in 2–4 weeks. Live with sofas and beds for 100 nights; if it isn’t right, we collect it for free.</p></div></details>'""")
a = s.index("""          (p.sizes.length > 1 && /^(XS|S|M|L|XL)$/"""); b = s.index("\n", a); s = s[:a] + s[b + 1:]
R("""  function planPicker(p, sel) {""", """  /* "Dimensions" table (furniture): a merchant fills these from metafields; defaults per type */
  var DIMS = {
    Sofas: [['Width', '220 cm'], ['Depth', '95 cm'], ['Height', '78 cm'], ['Seat height', '44 cm'], ['Seat depth', '60 cm']],
    Armchairs: [['Width', '82 cm'], ['Depth', '86 cm'], ['Height', '76 cm'], ['Seat height', '42 cm']],
    'Dining chairs': [['Width', '52 cm'], ['Depth', '54 cm'], ['Height', '80 cm'], ['Seat height', '46 cm']],
    'Dining tables': [['Length', '180 cm'], ['Width', '90 cm'], ['Height', '75 cm'], ['Seats', '4–6']],
    'Coffee tables': [['Diameter', '80 cm'], ['Height', '38 cm']],
    'Side tables': [['Width', '45 cm'], ['Height', '52 cm']],
    Beds: [['Mattress', 'Choose above'], ['Length', '212 cm'], ['Headboard height', '95 cm'], ['Under-bed space', '18 cm']],
    Storage: [['Width', 'Choose above'], ['Depth', '45 cm'], ['Height', '80–200 cm']],
    Lighting: [['Height', '150–190 cm'], ['Bulb', 'E27, LED, not included'], ['Cable', '2 m, fabric']],
    Rugs: [['Pile height', '8 mm'], ['Backing', 'Cotton'], ['Size', 'Choose above']],
    Poufs: [['Diameter', '50 cm'], ['Height', '40 cm']]
  };
  function dimsHTML(p) {
    var rows = p.dims || DIMS[p.type]; if (!rows) return '';
    return '<details open><summary>Dimensions</summary><div><table class="spec-table"><caption class="visually-hidden">' + esc(p.title) + ' dimensions</caption><tbody>' +
      rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody></table><p class="muted">Measure your doorway and stairs first. Not sure? <a href="' + R + 'contact/">Ask our design team</a>.</p></div></details>';
  }
  function planPicker(p, sel) {""")
R("""'You can only add ' + p.stock + ' of this item to your bag.""", """'You can only add ' + p.stock + ' of this item to your cart.""")
CUT("""      var PTS = {""", """      var pts = p.highlights""", """      var PTS = {
        Sofas: [['Deep, soft seats', 'Feather-wrapped cushions you sink into.'], ['Solid wood frame', 'Kiln-dried FSC® wood, joined and glued.'], ['Easy-care fabric', 'Performance weaves that wipe clean.'], ['10-year guarantee', 'On the frame and the springs.']],
        Armchairs: [['Made for reading', 'Supportive back, arms at the right height.'], ['Solid wood frame', 'Built to be passed down, not thrown out.'], ['Natural fabrics', 'Bouclé, suede and leather that age well.'], ['10-year guarantee', 'On the frame and the springs.']],
        'Dining chairs': [['Comfortable for hours', 'A curved back for long dinners.'], ['Solid wood', 'Strong joints that don’t wobble.'], ['Stacks or tucks in', 'Fits neatly under the table.'], ['Easy to clean', 'Wipe-clean seats and finishes.']],
        'Dining tables': [['Solid FSC® oak', 'Planks chosen for grain and colour.'], ['Seats a crowd', 'Room for 4, or 6 with the larger size.'], ['Hard-wearing finish', 'Oiled to resist heat and water marks.'], ['Made to order', 'Built for you in 2–4 weeks.']],
        Beds: [['Quiet, solid build', 'No creaks, no wobble, no slats sliding.'], ['Mattress-ready', 'Fits standard mattress sizes.'], ['Under-bed storage', 'Space for boxes and baskets.'], ['100-night trial', 'Sleep on it before you decide.']],
        Storage: [['Soft-close doors', 'Quiet hinges and smooth runners.'], ['Adjustable shelves', 'Move them to fit what you own.'], ['Solid and veneer', 'Real wood on every surface.'], ['Wall-fixing kit', 'Included for safety.']],
        Lighting: [['Warm, soft light', 'Made for evenings, not offices.'], ['Natural materials', 'Rattan, linen and spun metal.'], ['Easy to fit', 'Standard E27 bulb and fittings.'], ['2-year warranty', 'On every light we sell.']]
      };
""")
R("""      var pts = p.highlights || PTS[p.type] || PTS.Dresses;""", """      var pts = p.highlights || PTS[p.type] || PTS[p.gender === 'tables' ? 'Dining tables' : 'Storage'];""")
R("""var CAP = [['Fabric up close', 'Natural fibres with a soft, breathable feel.'], ['The details', 'Every seam and button checked before it ships.'], ['True colour', 'Shot in daylight, no filters.'], ['Made to last', 'Reinforced seams that keep their shape, wash after wash.']];""",
  """var CAP = [['Materials up close', 'Natural wood and fabric you can feel.'], ['The details', 'Every joint and seam checked before it ships.'], ['True colour', 'Shot in daylight, no filters.'], ['Built to last', 'Strong joints that stay tight for years.']];""")
R("""<h2 class="h2">Made well,<br>worn daily.</h2>""", """<h2 class="h2">Made well,<br><em>lived with.</em></h2>""")
R("""<span class="muted">Free shipping over ' + money(100) + ' · 30-day returns</span>""", """<span class="muted">Free delivery over ' + money(500) + ' · 100-night trial</span>""")
R("ocean-v2-recent", "ocean-v5-recent", 2)
# home featured-product block is not used on v5 (furniture.js owns it)
CUT("""  /* ---------- Featured product section (home) ---------- */""", """  /* =========================================================
     CART PAGE""")
# ---- cart page
R("""if (/[?&]discount=sample/.test(location.search) && !U.getCart().length) { U.addToCart(5, 1, { silent: true }); U.addToCart(4, 1, { silent: true }); }""",
  """if (/[?&]discount=sample/.test(location.search) && !U.getCart().length) { U.addToCart(1, 1, { silent: true }); U.addToCart(18, 1, { silent: true }); }""")
R("""      var left = Math.max(0, 100 - t.total);
      $('[data-cp-ship]').innerHTML = left > 0 ? 'Spend <strong>' + money(left) + '</strong> more for free express shipping' : '<strong>Free express shipping unlocked</strong>';
      $('[data-cp-bar]').style.width = Math.min(100, t.total) + '%';""",
  """      var FREE = 500, left = Math.max(0, FREE - t.total);
      $('[data-cp-ship]').innerHTML = left > 0 ? 'Spend <strong>' + money(left) + '</strong> more for free white-glove delivery' : '<strong>Free white-glove delivery unlocked</strong>';
      $('[data-cp-bar]').style.width = Math.min(100, t.total / FREE * 100) + '%';""")
# ---- search
R("""[{ t: 'Size guide', u: R + 'page/#size-guide', k: 'size fit guide measure chart' }, { t: 'Shipping & returns', u: R + 'page/#shipping', k: 'shipping returns delivery' },""",
  """[{ t: 'About Lagoon', u: R + 'page/', k: 'about story workshop wood fsc oak' }, { t: 'Delivery & 100-night trial', u: R + 'page/#shipping', k: 'delivery shipping returns trial assembly' },""")
R("""'Start typing to find dresses, tops, denim and more.'""", """'Start typing to find sofas, tables, lamps and more.'""")
# ---- article bodies + products
CUT("""  var BODIES = {""", """  if (is('article')) {""", """  var BODIES = {
    2: ['Start with a low bed. Less height above the mattress makes the ceiling feel higher and the room calmer.', 'Keep the colours light and close together: warm white walls, oak and linen. Then add one darker accent, like a walnut side table.', 'Use the walls. Shelves above the desk and hooks behind the door free up the floor, and one large mirror doubles the light.'],
    3: ['Dust solid wood with a soft, dry cloth every week. Skip sprays with silicone, which build up and dull the finish.', 'Once a year, rub in a thin coat of furniture oil along the grain, leave it for ten minutes and wipe off the rest.', 'Keep wood out of direct sun and away from radiators. Use coasters and trivets, and blot spills straight away.'],
    4: ['Pick one main wood for the big pieces, like oak for the dining table and the floor, so the room feels calm.', 'Add a contrast in a smaller dose: a walnut sideboard or a black ash chair gives the eye somewhere to rest.', 'Repeat each tone at least twice. A rattan pendant looks planned when a rattan basket or chair sits across the room.']
  };
""")
R("""({ 1: [1, 4, 9], 2: [7, 4, 2], 3: [6, 12, 3], 4: [1, 3, 7] }[a.id] || [1, 4, 9])""", """({ 1: [1, 23, 2], 2: [9, 11, 16], 3: [8, 12, 5], 4: [22, 18, 12] }[a.id] || [1, 23, 2])""")
R("""colorDark: '#0D1422'""", """colorDark: '#2C2420'""")
# ---- states gallery
R("""    put('[data-st-long]', U.cardHTML(U.byId(9)));
    put('[data-st-noimg]', U.cardHTML(U.byId(16)));
    put('[data-st-sold]', U.cardHTML(U.byId(8)));
    put('[data-st-noreviews]', U.cardHTML(U.byId(12)));""",
  """    put('[data-st-long]', U.cardHTML(U.byId(4)));
    put('[data-st-noimg]', U.cardHTML(Object.assign({}, U.byId(14), { photo: null, title: 'Cubby Wall Shelves (no image yet)' })));
    put('[data-st-sold]', U.cardHTML(U.byId(13)));
    put('[data-st-noreviews]', U.cardHTML(Object.assign({}, U.byId(16), { rating: null, reviews: 0 })));""")
R("""    var sp = U.byId(2), ssel = { metal: 'blush', size: 'L' };""", """    var sp = U.byId(9), ssel = { metal: 'oak', size: 'King' };""")
s = s.replace("'Size ' + ssel.size + ' is sold out.' : 'Size ' + ssel.size + ' in '", "ssel.size + ' is sold out.' : ssel.size + ' in '")
s = s.replace('Add to bag', 'Add to cart').replace('to your bag', 'to your cart')
open(P, 'w').write(s)
print('ok')
