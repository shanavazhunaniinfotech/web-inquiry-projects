"""Adapts v3 pages.js (supplements) into v4/pages.js (electronics). Run from ocean-theme/v4 after copying ../v3/pages.js."""
p='pages.js'; s=open(p).read()
def R(a,b,c=1):
    global s; n=s.count(a); assert n==c,(n,a[:80]); s=s.replace(a,b)
R("""   OCEAN — template scripts (collection, product, cart, search,""","""   OCEAN v4 (electronics) — template scripts (collection, product, cart, search,""")
R("""{ key: 'type', label: 'Format', values: function () { return ['Powders', 'Capsules', 'Gummies', 'Drops', 'Accessories'].map(function (t) { return [t, t]; }); }, test: function (p, v) { return p.type === v; } },
      { key: 'goal', label: 'Goal',""","""{ key: 'type', label: 'Type', values: function () { return ['Headphones', 'Earbuds', 'Speakers', 'Smart Watches', 'Chargers', 'Accessories', 'Smart Home'].map(function (t) { return [t, t]; }); }, test: function (p, v) { return p.type === v; } },
      { key: 'goal', label: 'Category',""")
R("""{ key: 'sale', label: 'Offers', values: function () { return [['sale', 'On sale'], ['subscribe', 'Subscribe & Save']]; }, test: function (p, v) { return v === 'sale' ? !!p.compare : !!p.sellingPlans; } },""",
  """{ key: 'sale', label: 'Offers', values: function () { return [['sale', 'On sale'], ['free', 'Ships free (over $99)']]; }, test: function (p, v) { return v === 'sale' ? !!p.compare : p.price >= 99; } },""")
R("""<li><strong>60-day</strong> promise</li><li>Ships in <strong>2 days</strong></li>""","""<li><strong>2-year</strong> warranty</li><li>Ships in <strong>24 h</strong></li>""")
R("""$('[data-p-crumb-type]').href = p.giftCard ? R + 'collections/' : R + 'collection/?c=' + p.type.toLowerCase();""","""$('[data-p-crumb-type]').href = p.giftCard ? R + 'collections/' : R + 'collection/?c=' + ((p.goals || [])[0] || 'all');""")
R("""    function unitNow() { return p.giftCard ? giftAmount() : p.price * (1 - planOff(p, sel)); }""","""    /* options can have their own price (e.g. the 45 mm watch, the 65 W charger) */
    function basePrice() { return (p.packPrices && p.packPrices[sel.size]) || p.price; }
    function unitNow() { return p.giftCard ? giftAmount() : basePrice() * (1 - planOff(p, sel)); }""")
R("""      return U.priceHTML(p) + (p.compare ? '<span class="badge badge--sale">""","""      if (basePrice() !== p.price) return '<strong data-money="' + basePrice() + '">' + money(basePrice()) + '</strong>';
      return U.priceHTML(p) + (p.compare ? '<span class="badge badge--sale">""")
R("""      var what = 'Size ' + sel.size + ' in ' + D.METALS[sel.metal].label;""","""      var what = (p.sizes.length > 1 ? sel.size + ' in ' : '') + D.METALS[sel.metal].label;""")
R("""'A fresh batch is on the way.'""","""'More stock is on the way.'""",2)
R("""<li>Third-party tested</li><li>Ships in 2 days</li>""","""<li>2-year warranty</li><li>Ships in 24 hours</li>""")
s=s.replace('Add to bag','Add to cart').replace('to your bag','to your cart')
R("""'<li><span class="usps__i">' + CHECK + '</span>Free shipping over ' + money(50) + '</li><li><span class="usps__i">' + CHECK + '</span>60-day money-back promise</li><li><span class="usps__i">' + CHECK + '</span>Third-party tested, every batch</li><li><span class="usps__i">' + CHECK + '</span>Recyclable, plastic-light packaging</li>'""",
  """'<li><span class="usps__i">' + CHECK + '</span>Free shipping over ' + money(99) + '</li><li><span class="usps__i">' + CHECK + '</span>30-day free returns</li><li><span class="usps__i">' + CHECK + '</span>2-year warranty on every device</li><li><span class="usps__i">' + CHECK + '</span>Tech support 7 days a week</li>'""")
a=s.index("""          (p.giftCard ? '' : (p.type === 'Accessories' ? '<details><summary>Materials &amp; care</summary>""")
b=s.index("""          (p.giftCard ? '<details><summary>How gift cards work</summary>""")
s=s[:a]+"""          (p.giftCard ? '' : specsHTML(p) + '<details><summary>In the box</summary><div><ul class="bullets">' + (BOX[p.type] || BOX.Accessories).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></details>') +
"""+s[b:]
R("""'<details><summary>Shipping &amp; 60-day promise</summary><div><p>Free shipping over ' + money(50) + '. Orders ship within 2 working days. Not for you? Get your money back within 60 days, even on an empty pouch.</p></div></details>'""",
  """'<details><summary>Shipping, returns &amp; warranty</summary><div><p>Free shipping over ' + money(99) + '. Orders ship within 24 hours. Not right? Send it back for free within 30 days. Every device has a 2-year warranty: free repair or replacement.</p></div></details>'""")
a=s.index("""          (p.sizes.length > 1 && /^(XS|S|M|L|XL)$/"""); b=s.index("\n",a); s=s[:a]+s[b+1:]
R("""  function planPicker(p, sel) {""","""  /* "Tech specs" table from the product's specs (data.js); rows with no value are skipped */
  var SPEC_LABELS = { battery: 'Battery life', charge: 'Charging', driver: 'Drivers', anc: 'Noise cancelling', bt: 'Connectivity', water: 'Water resistance', weight: 'Weight' };
  function specsHTML(p) {
    var rows = Object.keys(SPEC_LABELS).filter(function (k) { return p.specs && p.specs[k] && p.specs[k] !== '—'; });
    if (!rows.length) return '';
    return '<details open><summary>Tech specs</summary><div><table class="spec-table"><caption class="visually-hidden">' + esc(p.title) + ' specifications</caption><tbody>' +
      rows.map(function (k) { return '<tr><th scope="row">' + SPEC_LABELS[k] + '</th><td>' + esc(p.specs[k]) + '</td></tr>'; }).join('') + '</tbody></table></div></details>';
  }
  var BOX = {
    Headphones: ['Headphones', 'Soft carry case', 'USB-C charging cable', '3.5 mm audio cable', 'Quick start guide'],
    Earbuds: ['Earbuds and charging case', 'Ear tips in 3 sizes', 'USB-C charging cable', 'Quick start guide'],
    Speakers: ['Speaker', 'USB-C charging cable', 'Quick start guide'],
    'Smart Home': ['Device', 'Power adapter', 'Fixing kit (where needed)', 'Quick start guide'],
    'Smart Watches': ['Watch', 'Sport band', 'Magnetic charging cable', 'Quick start guide'],
    Chargers: ['Charger', 'Quick start guide'],
    Accessories: ['Device', 'USB-C cable', 'Quick start guide']
  };
  function planPicker(p, sel) {""")
a=s.index("""      var PTS = {"""); b=s.index("""      var pts = p.highlights""")
s=s[:a]+"""      var PTS = {
        Headphones: [['Adaptive noise cancelling', 'Tunes itself to the room, the train or the plane.'], ['All-day comfort', 'Memory-foam cushions and a light, balanced frame.'], ['Long battery', 'Up to 40 hours, with fast USB-C top-ups.'], ['Two devices at once', 'Switch between phone and laptop without pairing again.']],
        Earbuds: [['Secure, light fit', 'Three tip sizes and a shape that stays put.'], ['Clear calls', 'Six microphones that focus on your voice.'], ['Pocket case', 'Up to 40 hours with the charging case.'], ['Sweat-proof', 'IPX5 or better for workouts and rain.']],
        Speakers: [['Room-filling sound', 'Deep bass and clear vocals at any volume.'], ['Easy pairing', 'Connect in seconds, pair two for stereo.'], ['Built tough', 'Drop-tested and splash-proof where it counts.'], ['Long play time', 'Hours of music between charges.']],
        'Smart Home': [['Works with your home', 'Matter support for lights, plugs and more.'], ['Simple set-up', 'Up and running in a few minutes.'], ['Private by design', 'Mute switch and local processing.'], ['Free updates', 'New features added over the air.']],
        'Smart Watches': [['Always-on display', 'Bright AMOLED you can read in the sun.'], ['Health tracking', 'Heart rate, sleep and 100+ workouts.'], ['Days of battery', 'A full week between charges.'], ['Swim-proof', '5 ATM water resistance.']],
        Chargers: [['Fast and cool', 'GaN parts charge faster with less heat.'], ['One for everything', 'Phones, earbuds, watches and laptops.'], ['Travel friendly', 'Small, light and foldable.'], ['Safe charging', 'Built-in protection against overheating.']],
        Accessories: [['Desk-ready design', 'Clean lines that suit any setup.'], ['Multi-device', 'Switch between computers in one tap.'], ['Long battery', 'Weeks of use from one charge.'], ['Built to last', 'Tested for millions of clicks and presses.']]
      };
"""+s[b:]
R("""      var pts = p.highlights || PTS[p.type] || PTS.Powders;""","""      var pts = p.highlights || PTS[p.type] || PTS.Accessories;""")
R("""      var CAP = [['Real ingredients', 'Whole-food ingredients you can name, at full doses.'], ['Easy routine', 'Fits into the morning, the afternoon or the night.'], ['Lab tested', 'Every batch tested by an independent lab.'], ['Clean label', 'No artificial colours, flavours or sweeteners.']];""",
  """      var CAP = [['Premium materials', 'Soft-touch finishes and metal where it matters.'], ['Smart details', 'Controls placed where your hand expects them.'], ['Tested to last', 'Thousands of hours in our lab before launch.'], ['2-year warranty', 'Free repair or replacement if anything goes wrong.']];""")
R("""<h2 class="h2">Clean formula,<br><em>every</em> day.</h2>""","""<h2 class="h2">Made for<br><em>every</em> day.</h2>""")
R("""'<div class="phl__cta"><a class="btn btn--primary" href="#main">Add to your routine</a><span class="muted">Free shipping over ' + money(50) + ' · 60-day promise</span></div></div>' +""",
  """'<div class="phl__cta"><a class="btn btn--primary" href="#main">Buy now</a><span class="muted">Free shipping over ' + money(99) + ' · 2-year warranty</span></div></div>' +""")
R("ocean-v3-recent","ocean-v4-recent",2)
a=s.index("""  /* ---------- Featured product section (home) ---------- */"""); b=s.index("""  /* =========================================================
     CART PAGE"""); s=s[:a]+s[b:]
R("""      var left = Math.max(0, 100 - t.total);
      $('[data-cp-ship]').innerHTML = left > 0 ? 'Spend <strong>' + money(left) + '</strong> more for free express shipping' : '<strong>Free express shipping unlocked</strong>';
      $('[data-cp-bar]').style.width = Math.min(100, t.total) + '%';""","""      var FREE = 99, left = Math.max(0, FREE - t.total);
      $('[data-cp-ship]').innerHTML = left > 0 ? 'Spend <strong>' + money(left) + '</strong> more for free shipping' : '<strong>Free shipping unlocked</strong>';
      $('[data-cp-bar]').style.width = Math.min(100, t.total / FREE * 100) + '%';""")
R("""[{ t: 'Our ingredients', u: R + 'page/', k: 'ingredients testing lab quality' }, { t: 'Shipping & returns', u: R + 'page/#shipping', k: 'shipping returns delivery' },""",
  """[{ t: 'About Lagoon', u: R + 'page/', k: 'about story sound lab technology' }, { t: 'Shipping, returns & warranty', u: R + 'page/#shipping', k: 'shipping returns delivery warranty repair' },""")
R("""'Start typing to find greens, magnesium, protein and more.'""","""'Start typing to find headphones, speakers, chargers and more.'""")
a=s.index("""  var BODIES = {"""); b=s.index("""  if (is('article')) {""")
s=s[:a]+"""  var BODIES = {
    1: ['Start with where you listen most. Over-ear headphones give the deepest bass, the best noise cancelling and the longest battery. Earbuds win on size, workouts and calls on the go.', 'Comfort matters more than specs on a long flight. Look for soft cushions, a light frame and a clamp that holds without squeezing.', 'If you switch between a phone and a laptop all day, choose a pair with multipoint Bluetooth, so they follow you without pairing again.'],
    2: ['Active noise cancelling uses small microphones to listen to the sound around you, then plays the exact opposite wave to cancel it out.', 'It works best on steady, low sounds like engines, trains and air conditioning. Voices and sudden noises are harder, which is why a good seal matters too.', 'Transparency mode does the opposite: it lets the world back in, so you can hear announcements or chat without taking your headphones off.'],
    3: ['Watts tell you how fast a charger can deliver power. Phones charge quickly at 20–30 W, while most laptops need 45–65 W.', 'GaN (gallium nitride) chargers are smaller and run cooler than older chargers of the same power, so one small plug can replace several.', 'Use a cable rated for your charger. A 100 W USB-C cable works with every charger we sell and will not slow anything down.'],
    4: ['A calmer desk starts with fewer cables. A wireless keyboard and mouse, plus one charger for everything, clears most of the clutter.', 'Put your most-used device within easy reach and keep the rest in a drawer or a tidy tray.', 'Good sound helps you focus. A small speaker or a pair of noise-cancelling headphones makes a busy room feel quieter.']
  };
"""+s[b:]
R("""({ 1: [1, 4, 9], 2: [7, 4, 2], 3: [6, 12, 3], 4: [1, 3, 7] }[a.id] || [1, 4, 9])""","""({ 1: [1, 3, 2], 2: [1, 3, 4], 3: [11, 10, 12], 4: [13, 14, 15] }[a.id] || [1, 3, 2])""")
R("""colorDark: '#0D1422'""","""colorDark: '#1F2433'""")
R("""    put('[data-st-long]', U.cardHTML(U.byId(9)));
    put('[data-st-noimg]', U.cardHTML(Object.assign({}, U.byId(15), { photo: null, title: 'Travel Pill Case (no image yet)' })));
    put('[data-st-sold]', U.cardHTML(U.byId(11)));""","""    put('[data-st-long]', U.cardHTML(U.byId(11)));
    put('[data-st-noimg]', U.cardHTML(Object.assign({}, U.byId(15), { photo: null, title: 'Studio USB Microphone (no image yet)' })));
    put('[data-st-sold]', U.cardHTML(U.byId(9)));""")
R("""    var sp = U.byId(11), ssel = { metal: 'plain', size: '30-day' };""","""    var sp = U.byId(8), ssel = { metal: 'ocean', size: '45 mm' };""")
open(p,'w').write(s)
print('ok')
