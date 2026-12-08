"""Patches the shared theme script (copied from v2) for the v5 furniture home page."""
import os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'script.js')
s = open(P).read()
def R(a, b, c=1):
    global s
    n = s.count(a); assert (n == c) if c else n > 0, (a, n); s = s.replace(a, b)
R("function pUrl(id) { return R + 'product/?id=' + id; }", "function pUrl(id) { return '#quick-' + id; } /* home-only demo: product links open the quick view */")
R("""'<a class="link-arrow" href="' + R + 'product/?id=' + p.id + '">View full details <span aria-hidden="true">→</span></a>' +""", "")
R("'<li><a href=\"' + R + 'article/?id=' + a.id + '\">'", "'<li><a href=\"#journal\">'")
R("if (all) { all.href = R + 'search/?q=' + encodeURIComponent(q); all.hidden = !q;", "if (all) { all.href = '#featured'; all.hidden = true;")
R("location.href = R + 'search/?q=' + encodeURIComponent(sInput.value.trim());", "var first = $('a.sp', $('#search-modal') || document); if (first) first.click();")
R("ocean-v2-cart", "ocean-v5-cart"); R("ocean-v2-prefs", "ocean-v5-prefs")
R("var FREE_SHIP = 100,", "var FREE_SHIP = 500,")
R("if (p.sizes.length > 1 || (p.sizes.length === 1 && !p.giftWrap)) {\n      var lab = p.giftCard ? 'Amount' : 'Size';", "if (p.sizes.length > 1) {\n      var lab = p.giftCard ? 'Amount' : (p.optLabel || 'Size');")
R("var metalRow = '<fieldset class=\"opt\"><legend class=\"opt__label\">Colour: <strong>'", "var metalRow = '<fieldset class=\"opt\"><legend class=\"opt__label\">' + (p.colLabel || 'Colour') + ': <strong>'")
R("var sizeLabel = 'Size';", "var sizeLabel = p.optLabel || 'Size';")
R("(p.sizes.length > 1 && p.type !== 'Accessories' ? ' <a class=\"opt__guide\" href=\"#size-guide\" data-size-guide=\"' + (p.gender === 'men' ? 'men' : 'women') + '\">Size guide</a>' : '')", "''")
R("return [13, 14, 16, 7, 15, 12, 3].map(byId)", "return [15, 17, 18, 11, 16, 6, 5].map(byId)")
R("""      { key: 'top', title: 'Top', hint: 'Start with a top', ids: [7, 3] },
      { key: 'bottom', title: 'Bottom', hint: 'Pick your bottoms', ids: [4, 9] },
      { key: 'extra', title: 'Extra', hint: 'Finish the outfit', ids: [13, 15] }""",
"""      { key: 'top', title: 'Seating', hint: 'Start with a sofa or chair', ids: [1, 2] },
      { key: 'bottom', title: 'Table', hint: 'Add a table', ids: [18, 11] },
      { key: 'extra', title: 'Finishing touch', hint: 'Light or soften the room', ids: [15, 17] }""")
R("var picked = { top: 7, bottom: null, extra: null };", "var picked = { top: 1, bottom: null, extra: null };")
for a, b in [('Outfit discount', 'Room set discount'), ('Outfit complete: all three pieces chosen', 'Room set complete: all three pieces chosen'), ('Add to bag', 'Add to cart'), ('to your bag', 'to your cart'), ('to bag', 'to cart'), ('in your bag', 'in your cart'),
             ("'Outfit added, bundle discount applied' : 'Outfit added to your cart'", "'Room set added, bundle discount applied' : 'Room set added to your cart'"),
             ('The complete look is in your cart', 'The whole room is in your cart')]:
    R(a, b, None)
open(P, 'w').write(s)
print('patched')
