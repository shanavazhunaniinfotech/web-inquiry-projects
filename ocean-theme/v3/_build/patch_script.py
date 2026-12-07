"""One-off: adapts the shared theme script (copied from v2) for the v3 supplement demo.
Run once after copying v2/script.js. Each replacement must match exactly once."""
F = '/home/user/web-inquiry-projects/ocean-theme/v3/script.js'
s = open(F).read()

def rep(a, b, count=1):
    global s
    n = s.count(a)
    assert n == count, (n, a[:90])
    s = s.replace(a, b)

# Home page only: product links open the quick view (see refresh.js #quick- handler)
rep("function pUrl(id) { return R + 'product/?id=' + id; }",
    "function pUrl(id) { return '#quick-' + id; } /* v3 is home-page only: product links open the quick view */")
rep("'<a class=\"link-arrow\" href=\"' + R + 'product/?id=' + p.id + '\">View full details <span aria-hidden=\"true\">→</span></a>' +",
    "'<p class=\"qv__note\">' + esc(p.desc || '') + '</p>' +")

# Packshots: product photo is a drawn packshot, then lifestyle photos
rep("    if (!p.photo) { (p.media || []).forEach(function (m) { list.push(m); }); return list; }",
    "    if (!p.photo) { (p.media || []).forEach(function (m) { list.push(m); }); return list; }\n"
    "    if (ph.indexOf('pack:') === 0) {\n"
    "      list.push({ type: 'image', ratio: 0.8, src: function (w) { return D.img(ph, w, Math.round(w * 1.25)); }, alt: p.title });\n"
    "      (p.gallery || []).forEach(function (g) { list.push({ type: 'image', ratio: 0.8, src: function (w) { return D.img(g, w, Math.round(w * 1.25)); }, alt: p.title + ', lifestyle photo' }); });\n"
    "      return list;\n"
    "    }")

# Wording: flavours and pack sizes instead of colours and sizes
rep("' colours\">'", "' flavours\">'")
rep('aria-label="Colour for ', 'aria-label="Flavour for ')
rep("var lab = p.giftCard ? 'Amount' : 'Size';", "var lab = p.giftCard ? 'Amount' : 'Pack';")
rep("'Unavailable in this colour'", "'Unavailable in this flavour'", 2)
rep("<legend class=\"opt__label\">Colour: <strong>", "<legend class=\"opt__label\">' + (p.metals.length > 1 ? 'Flavour' : 'Type') + ': <strong>")
rep("var sizeLabel = 'Size';", "var sizeLabel = 'Pack size';")
rep("(p.sizes.length > 1 && p.type !== 'Accessories' ? ' <a class=\"opt__guide\" href=\"#size-guide\" data-size-guide=\"' + (p.gender === 'men' ? 'men' : 'women') + '\">Size guide</a>' :",
    "(false ? '' :")
rep("'Outfit discount'", "'Routine discount'")

# Pack sizes have their own prices (packPrices); plans take a % off that price
rep("function unitOf(l) { var p = byId(l.id), pl = planOf(p, l); return l.price || (pl ? p.price * (1 - (pl.off || 0)) : p.price); }",
    "function basePrice(p, size) { return (p.packPrices && p.packPrices[size]) || p.price; }\n"
    "  function unitOf(l) { var p = byId(l.id), pl = planOf(p, l), b = basePrice(p, l.size); return l.price || (pl ? b * (1 - (pl.off || 0)) : b); }")

# Storage keys, free shipping at $50, upsells
rep("var CART_KEY = 'ocean-v2-cart';", "var CART_KEY = 'ocean-v3-cart';")
rep("var PREF_KEY = 'ocean-v2-prefs';", "var PREF_KEY = 'ocean-v3-prefs';")
rep("var FREE_SHIP = 100, GIFT_WRAP_ID = 21;", "var FREE_SHIP = 50, GIFT_WRAP_ID = 21;")
rep("return [13, 14, 16, 7, 15, 12, 3].map(byId)", "return [14, 9, 7, 15, 4, 12, 2].map(byId)")
rep("metal: 'yellow', size: 'Ribbon and card'", "metal: 'none', size: 'Box and card'")

# Home tabs + "Shop by goal" links filter by type, goal or tag
rep("return p.type.toLowerCase() === activeTab || p.gender === activeTab;",
    "return p.type.toLowerCase() === activeTab || (p.goals || []).indexOf(activeTab) > -1;")

# Daily routine builder (Morning / Afternoon / Night)
rep("""      { key: 'top', title: 'Top', hint: 'Start with a top', ids: [7, 3] },
      { key: 'bottom', title: 'Bottom', hint: 'Pick your bottoms', ids: [4, 9] },
      { key: 'extra', title: 'Extra', hint: 'Finish the outfit', ids: [13, 15] }""",
    """      { key: 'morning', title: 'Morning', hint: 'Start the day', ids: [1, 13] },
      { key: 'afternoon', title: 'Afternoon', hint: 'Keep going', ids: [5, 7] },
      { key: 'night', title: 'Night', hint: 'Wind down', ids: [2, 12] }""")
rep("var picked = { top: 7, bottom: null, extra: null };", "var picked = { morning: 1, afternoon: null, night: null };")
rep("'Outfit complete: all three pieces chosen'", "'Routine complete: morning, afternoon and night'")
rep("'Outfit added, bundle discount applied'", "'Routine added, bundle discount applied'")
rep("'Outfit added to your bag'", "'Your daily routine is in your bag'")
rep("'Choose ' + left + ' more item' + (left > 1 ? 's' : '')", "'Choose ' + left + ' more step' + (left > 1 ? 's' : '')")

open(F, 'w').write(s)
print('patched')
