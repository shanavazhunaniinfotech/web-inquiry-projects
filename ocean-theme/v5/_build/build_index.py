"""Builds ocean-theme/v5/index.html (furniture demo home page).
Chrome (announcement, header, footer, drawers, settings) comes from the v2 template so the
shared CSS/JS work unchanged; the <main> is v5's own (_build/main.html). Home page only:
every link stays on this page (sections, #shop-KEY filters, #quick-ID quick views)."""
import re, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, '/home/user/web-inquiry-projects/ocean-theme/v2/_build')
V1 = open('/home/user/web-inquiry-projects/ocean-theme/v1/index.html').read().split('\n')
TPL = open('/home/user/web-inquiry-projects/ocean-theme/v2/_build/index.tpl.html').read()
MAIN = open(os.path.join(HERE, 'main.html')).read()

def line_with(s):
    for l in V1:
        if s in l: return l
    raise SystemExit('not found: ' + s)
dd_top = [l.strip() for l in V1 if l.strip().startswith('<div class="dropdown" data-dropdown>')][0]
dd_up = re.search(r'<div class="footer__loc">(.*)</div>$', line_with('<div class="footer__loc">').strip()).group(1)
socials = re.search(r'(<ul class="socials socials--v2".*</ul>)', line_with('socials socials--v2')).group(1)
payments = line_with('payments payments--icons').strip()

def U(pid, w, h=None, fp=None):
    u = 'https://images.unsplash.com/photo-%s?auto=format&amp;fit=crop&amp;w=%d' % (pid, w)
    if h: u += '&amp;h=%d' % h
    u += '&amp;q=78'
    if fp: u += '&amp;crop=focalpoint&amp;fp-x=%s&amp;fp-y=%s&amp;fp-z=%s' % fp
    return u

out = TPL[:TPL.index('<main')] + MAIN.strip() + TPL[TPL.index('</main>') + 7:]

def R(a, b, count=1):
    global out
    n = out.count(a)
    if n != count: raise SystemExit('expected %d x %r, found %d' % (count, a[:80], n))
    out = out.replace(a, b)
def RX(pat, b):
    global out
    out, n = re.subn(pat, lambda m: b, out, count=1, flags=re.S)
    if n != 1: raise SystemExit('regex not found: ' + pat[:80])

ARR = '<span aria-hidden="true">→</span>'
# ---- head
R('<title>Lagoon — Everyday clothing in natural fabrics</title>', '<title>Lagoon — Furniture for slow living</title>')
R('content="Lagoon — Everyday clothing in natural fabrics"', 'content="Lagoon — Furniture for slow living"')
R('content="Lagoon — Shopify theme prototype (clothing preset): dresses, tops, denim and outerwear in linen, organic cotton and wool."',
  'content="Lagoon — Shopify theme prototype (furniture preset): sofas, chairs, tables, beds, storage and decor in solid wood and natural fabrics."', 2)
R('{{img:1483985988355-763728e1935b:1200:630}}', '{{img:1631679706909-1844bbd07221:1200:630}}')
RX(r'<link href="https://fonts.googleapis.com/css2[^>]*>', '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">')
R('<link rel="stylesheet" href="clothing.css">', '<link rel="stylesheet" href="furniture.css">')
RX(r'<link rel="icon" href="data:image/svg\+xml,[^"]*">', '<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%3E%3Crect width=\'32\' height=\'32\' rx=\'8\' fill=\'%238C5A3C\'/%3E%3Cpath d=\'M5 19c3.5-4 7-4 11 0s7.5 4 11 0\' fill=\'none\' stroke=\'%23F7F2EA\' stroke-width=\'3\' stroke-linecap=\'round\'/%3E%3C/svg%3E">')
R('<body class="template-index">', '<body class="template-index theme-furniture">')
# ---- announcement
R('Natural fabrics · Fit-tested', 'Solid wood · 10-year guarantee')
R('<span>Free express shipping on orders over <span data-money="100">$100.00</span></span>', '<span>Free white-glove delivery on orders over <span data-money="500">$500.00</span></span>')
R('<span>Free exchanges on every order</span>', '<span>100-night trial on sofas and beds</span>')
R('<span>Free returns within 30 days</span>', '<span>Free fabric and wood swatches</span>')
R('<a class="announcement__link" href="account/orders/">Track order</a>', '<a class="announcement__link" href="#faq">Delivery</a>')
R('<a class="announcement__link" href="contact/">Help</a>', '<a class="announcement__link" href="#faq">Help</a>')
# ---- mega menu
RX(r'<div class="mega__cols">.*?</div>\s*<a class="mega__feature"', '''<div class="mega__cols">
                  <div class="mega__col"><p class="mega__title">Living</p><ul>
                    <li><a href="#shop-sofas">Sofas</a></li>
                    <li><a href="#shop-chairs">Armchairs</a></li>
                    <li><a href="#shop-tables">Coffee &amp; side tables</a></li>
                    <li><a href="#quick-1">Arlo Sofa <span class="mega__badge">New</span></a></li></ul></div>
                  <div class="mega__col"><p class="mega__title">Dining &amp; bedroom</p><ul>
                    <li><a href="#shop-tables">Dining tables</a></li>
                    <li><a href="#shop-chairs">Dining chairs</a></li>
                    <li><a href="#shop-beds">Beds</a></li>
                    <li><a href="#shop-storage">Storage</a></li></ul></div>
                  <div class="mega__col"><p class="mega__title">Featured</p><ul>
                    <li><a href="#shop-new">New in</a></li>
                    <li><a href="#shop-decor">Lighting &amp; decor</a></li>
                    <li><a href="#bundle">Build a room set</a></li>
                    <li><a href="#look">Shop the room</a></li></ul></div>
                  <a class="mega__all" href="#categories">Shop all categories ''' + ARR + '''</a>
                </div>
                <a class="mega__feature"''')
R('<a class="mega__feature" href="product/?id=5">\n                  <img src="{{img:1551803091-e20673f15770:600:760}}" alt="Woman in a navy lace evening dress" width="300" height="380" loading="lazy">\n                  <span class="mega__feature-text"><small>Occasion wear</small>Evening dresses',
  '<a class="mega__feature" href="#look">\n                  <img src="{{img:1615529182904-14819c35db37:600:760}}" alt="Living room with rattan pendants and a grey sofa" width="300" height="380" loading="lazy">\n                  <span class="mega__feature-text"><small>Shop the room</small>The sage living room')
R('<img src="{{img:1525507119028-ed4c629a60a3:600:760}}" alt="Flat lay of a white top, jeans and red shoes" width="300" height="380" loading="lazy">\n                  <span class="mega__feature-text"><small>Three steps</small>Build an outfit',
  '<img src="{{img:1617806118233-18e1de247200:600:760}}" alt="Dining room with green velvet chairs" width="300" height="380" loading="lazy">\n                  <span class="mega__feature-text"><small>Three steps</small>Build a room set')
R('<a class="nav__link" href="collections/">Collections</a>', '<a class="nav__link" href="#categories">Rooms</a>')
R('<a class="nav__link" href="collection/?c=dresses">Occasion', '<a class="nav__link" href="#product">Made to order')
R('<a class="nav__link" href="page/">About</a>', '<a class="nav__link" href="#story">About</a>')
R('<a class="nav__link" href="blog/">Journal</a>', '<a class="nav__link" href="#journal">Journal</a>')
R('href="account/" aria-label="Account and help"', 'href="#faq" aria-label="Help centre"')
R('<a class="cart-btn cart-pill" href="cart/" aria-label="Open bag"', '<a class="cart-btn cart-pill" href="#cart" aria-label="Open cart"')
R('<span class="cart-pill__label">Bag</span>', '<span class="cart-pill__label">Cart</span>')
# ---- footer
R('<p class="footer__tag">Made to be<br><em>lived in.</em></p>', '<p class="footer__tag">Made to be<br><em>lived with.</em></p>')
R('<li><a href="contact/"><span>Help centre</span><small>Answers in minutes</small>', '<li><a href="#faq"><span>Help centre</span><small>Answers in minutes</small>')
R('<li><a href="page/#shipping"><span>Free returns</span><small>Within 30 days</small>', '<li><a href="#features"><span>100-night trial</span><small>On sofas and beds</small>')
R('<li><a href="#size-guide" data-size-guide="women"><span>Size guide</span><small>Find your fit</small>', '<li><a href="#by-room"><span>Design help</span><small>Free room plans</small>')
R('Everyday clothing in linen, organic cotton and wool, cut to fit and made to be worn for years.', 'Furniture in solid wood and natural fabrics, made to order in small workshops and built to be handed down.')
RX(r'<nav class="footer__col" aria-label="Shop">.*?</nav>\s*<nav class="footer__col" aria-label="Help">.*?</nav>\s*<nav class="footer__col" aria-label="Company">.*?</nav>', '''<nav class="footer__col" aria-label="Shop"><p class="footer__title">Shop</p><ul>
        <li><a href="#shop-sofas">Sofas</a></li><li><a href="#shop-chairs">Chairs</a></li><li><a href="#shop-tables">Tables</a></li><li><a href="#shop-beds">Beds</a></li><li><a href="#shop-storage">Storage</a></li><li><a href="#shop-decor">Decor</a></li></ul></nav>
      <nav class="footer__col" aria-label="Help"><p class="footer__title">Help</p><ul>
        <li><a href="#faq">Delivery</a></li><li><a href="#features">100-night trial</a></li><li><a href="#faq">Wood care</a></li><li><a href="#by-room">Design help</a></li><li><a href="mailto:hello@lagoon.example">Contact us</a></li></ul></nav>
      <nav class="footer__col" aria-label="Company"><p class="footer__title">Company</p><ul>
        <li><a href="#story">Our story</a></li><li><a href="#journal">The Journal</a></li><li><a href="#features">Our promise</a></li><li><a href="#reviews">Reviews</a></li></ul></nav>''')
R('· <a href="policies/privacy-policy/">Privacy policy</a> · <a href="policies/terms-of-service/">Terms of service</a> ·', '·')
# ---- mobile menu
RX(r'<nav class="drawer__body mobile-nav" aria-label="Mobile">.*?</nav>', '''<nav class="drawer__body mobile-nav" aria-label="Mobile">
    <details><summary>Living</summary><ul><li><a href="#shop-sofas">Sofas</a></li><li><a href="#shop-chairs">Armchairs</a></li><li><a href="#shop-decor">Lighting &amp; rugs</a></li></ul></details>
    <details><summary>Dining &amp; bedroom</summary><ul><li><a href="#shop-tables">Tables</a></li><li><a href="#shop-beds">Beds</a></li><li><a href="#shop-storage">Storage</a></li></ul></details>
    <a href="#categories">Shop by category</a>
    <a href="#look">Shop the room</a>
    <a href="#bundle">Build a room set</a>
    <a href="#journal">Journal</a>
    <a href="#story">About</a>
  </nav>''')
# ---- search
R('placeholder="Search dresses, linen, denim…"', 'placeholder="Search sofas, oak, lamps…"')
R('<ul class="chips"><li><button type="button" data-suggest="dress">dress</button></li><li><button type="button" data-suggest="linen">linen</button></li><li><button type="button" data-suggest="denim">denim</button></li><li><button type="button" data-suggest="coat">coat</button></li></ul>',
  '<ul class="chips"><li><button type="button" data-suggest="sofa">sofa</button></li><li><button type="button" data-suggest="oak">oak</button></li><li><button type="button" data-suggest="chair">chair</button></li><li><button type="button" data-suggest="lamp">lamp</button></li></ul>')
R('href="search/" data-search-all', 'href="#featured" data-search-all')
# ---- cart drawer
R('Your bag <span data-cart-count-label>', 'Your cart <span data-cart-count-label>')
R('aria-label="Close bag"', 'aria-label="Close cart"')
R('Free shipping on orders over $100.00', 'Free white-glove delivery over $500.00')
R('<p class="h4">Your bag is empty</p>', '<p class="h4">Your cart is empty</p>')
R('Not sure where to start? Our organic tee is everyone’s first piece.', 'Not sure where to start? The Arlo sofa is our most-loved piece.')
R('<a class="btn btn--primary" href="collection/?c=all" data-close-drawer>Shop best sellers</a>', '<a class="btn btn--primary" href="#featured" data-close-drawer>Shop best sellers</a>')
R('<p class="mini-title">Complete the look</p>', '<p class="mini-title">Complete the room</p>')
R('<strong>Add gift wrap</strong> Tissue, ribbon and a card · <span data-money="8">$8.00</span>', '<strong>Add white-glove assembly</strong> Built in the room of your choice · <span data-money="49">$49.00</span>')
# ---- settings panel: home page only for now
RX(r'<ul class="settings__templates">.*?</ul>', '<ul class="settings__templates"><li><a href="./">Home</a></li><li><a href="./?cart=open">Cart drawer, open</a></li><li><a href="#quick-1">Quick view</a></li></ul>')
R('<span style="--a:#0A7167;--b:#EAF7F6"></span>Lagoon', '<span style="--a:#8C5A3C;--b:#F4EEE6"></span>Walnut')
R('<span style="--a:#8A5A3B;--b:#F6EFE7"></span>Sand', '<span style="--a:#5F7356;--b:#EEF1EA"></span>Sage')
R('<span style="--a:#1E2A52;--b:#ECEFF8"></span>Midnight', '<span style="--a:#3D4A5C;--b:#EDEFF2"></span>Slate')
R('<span>Outfit builder discount<small>', '<span>Room set discount<small>')
# ---- scripts
R('<script src="pages.js"></script>\n<script src="refresh.js"></script>', '<script src="refresh.js"></script>\n<script src="furniture.js"></script>')

out = out.replace('{{DROPDOWNS}}', dd_top).replace('{{DROPDOWNS_UP}}', dd_up).replace('{{SOCIALS}}', socials).replace('{{PAYMENTS}}', payments)
out = re.sub(r'\{\{img:([\w-]+):(\d+)(?::(\d+))?(?::([\d.]+),([\d.]+),([\d.]+))?\}\}',
             lambda m: U(m.group(1), int(m.group(2)), int(m.group(3)) if m.group(3) else None, (m.group(4), m.group(5), m.group(6)) if m.group(4) else None), out)
assert '{{' not in out, out[out.index('{{') - 80: out.index('{{') + 80]
bad = [h for h in re.findall(r'<a [^>]*href="([^"]+)"', out) if not h.startswith(('#', './', 'http', 'mailto:', 'tel:'))]
assert not bad, 'links to pages that do not exist yet: %s' % sorted(set(bad))[:10]
open(os.path.join(HERE, '..', 'index.html'), 'w').write(out)
print('written', len(out))
