"""Builds ocean-theme/v3/index.html (supplement demo home page, brand "Lagoon").
Starts from the v2 home template so the header, drawers, quick view, side cart and
settings panel keep the shared theme markup, then swaps in:
  - main.html (all home sections for v3)
  - supplement header nav, footer, mobile menu, search chips and cart text.
Placeholders: {{img:ID:w[:h][:fx,fy,fz]}} Unsplash photo, {{pack:KEY:w}} packshot drawn by data.js.
Run: python3 ocean-theme/v3/_build/build_index.py"""
import json, os, re, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
V2_TPL = open(os.path.join(ROOT, '..', 'v2', '_build', 'index.tpl.html')).read()
V1 = open(os.path.join(ROOT, '..', 'v1', 'index.html')).read().split('\n')
MAIN = open(os.path.join(HERE, 'main.html')).read()
t = V2_TPL


def rep(a, b, count=1):
    global t
    n = t.count(a)
    assert n == count, (n, a[:100])
    t = t.replace(a, b)


def sub(pattern, repl):
    global t
    t, n = re.subn(pattern, lambda m: repl, t, flags=re.S)
    assert n == 1, pattern


def line_with(s):
    for l in V1:
        if s in l:
            return l
    raise SystemExit('not found: ' + s)


# ---------- HEAD ----------
TITLE = 'Lagoon — Clean daily supplements, third-party tested'
DESC = 'Lagoon — Shopify theme prototype (supplement preset): greens, magnesium, probiotics, protein and vitamins. Sample content only.'
sub(r'<title>.*?</title>', '<title>%s</title>' % TITLE)
sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC)
sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % TITLE)
sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC)
sub(r'<meta property="og:image" content="[^"]*">', '<meta property="og:image" content="{{img:1610970881699-44a5587cabec:1200:630}}">')
sub(r'<link href="https://fonts.googleapis.com/css2[^"]*" rel="stylesheet">',
    '<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">')
rep('<link rel="stylesheet" href="clothing.css">', '<link rel="stylesheet" href="supplement.css">')
sub(r'<link rel="icon" href="[^"]*">',
    '<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%3E%3Crect width=\'32\' height=\'32\' rx=\'10\' fill=\'%232F7D4F\'/%3E%3Cpath d=\'M16 7c5 3 7 8 4 13-1.6 2.8-5 4-8 3 0-6 1-11 4-16z\' fill=\'%23E6F1E4\'/%3E%3C/svg%3E">')
rep('<body class="template-index">', '<body class="template-index theme-supplement">')

# ---------- ANNOUNCEMENT ----------
rep('<p class="announcement__proof">Natural fabrics · Fit-tested</p>', '<p class="announcement__proof">Third-party tested · Vegan</p>')
rep('<span>Free express shipping on orders over <span data-money="100">$100.00</span></span>', '<span>Free shipping on orders over <span data-money="50">$50.00</span></span>')
rep('<span>Free exchanges on every order</span>', '<span>Subscribe &amp; Save 20% on every order</span>')
rep('<span>Free returns within 30 days</span>', '<span>60-day money-back promise</span>')
rep('<a class="announcement__link" href="account/orders/">Track order</a>', '<a class="announcement__link" href="#faq">Track order</a>')
rep('<a class="announcement__link" href="contact/">Help</a>', '<a class="announcement__link" href="#faq">Help</a>')

# ---------- HEADER ----------
NAV = '''<nav class="nav" aria-label="Main">
        <ul class="nav__list">
          <li class="nav__item has-mega">
            <button class="nav__link" aria-expanded="false" aria-controls="mega-shop">Shop <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
            <div class="mega" id="mega-shop">
              <div class="mega__inner">
                <div class="mega__cols">
                  <div class="mega__col"><p class="mega__title">By goal</p><ul>
                    <li><a href="#shop-energy">Energy</a></li>
                    <li><a href="#shop-sleep">Sleep</a></li>
                    <li><a href="#shop-gut">Gut health</a></li>
                    <li><a href="#shop-immunity">Immunity</a></li>
                    <li><a href="#shop-focus">Focus</a></li>
                    <li><a href="#shop-fitness">Fitness</a></li></ul></div>
                  <div class="mega__col"><p class="mega__title">By format</p><ul>
                    <li><a href="#shop-powders">Powders</a></li>
                    <li><a href="#shop-capsules">Capsules</a></li>
                    <li><a href="#shop-gummies">Gummies <span class="mega__badge">New</span></a></li>
                    <li><a href="#shop-drops">Drops</a></li>
                    <li><a href="#shop-accessories">Accessories</a></li></ul></div>
                  <div class="mega__col"><p class="mega__title">Featured</p><ul>
                    <li><a href="#product">Daily Greens</a></li>
                    <li><a href="#bundle">Build your routine</a></li>
                    <li><a href="#compare">Why Lagoon</a></li>
                    <li><a href="#shop-new">New in</a></li></ul></div>
                  <a class="mega__all" href="#shop-all">Shop all supplements <span aria-hidden="true">→</span></a>
                </div>
                <a class="mega__feature" href="#product">
                  <img src="{{img:1610970881699-44a5587cabec:600:760}}" alt="Green smoothie in a glass with fresh kiwi" width="300" height="380" loading="lazy">
                  <span class="mega__feature-text"><small>Best seller</small>Daily Greens <span aria-hidden="true">→</span></span>
                </a>
                <a class="mega__feature" href="#bundle">
                  <img src="{{img:1515823064-d6e0c04616a7:600:760}}" alt="Matcha latte with latte art" width="300" height="380" loading="lazy">
                  <span class="mega__feature-text"><small>Three steps</small>Build your routine <span aria-hidden="true">→</span></span>
                </a>
              </div>
            </div>
          </li>
          <li class="nav__item"><a class="nav__link" href="#goals">Shop by goal</a></li>
          <li class="nav__item"><a class="nav__link" href="#bundle">Routine <span class="nav__dot" aria-hidden="true"></span></a></li>
        </ul>
      </nav>'''
sub(r'<nav class="nav" aria-label="Main">.*?</nav>', NAV)
rep('<li class="nav__item"><a class="nav__link" href="page/">About</a></li>', '<li class="nav__item"><a class="nav__link" href="#ingredients">Ingredients</a></li>')
rep('<li class="nav__item"><a class="nav__link" href="blog/">Journal</a></li>', '<li class="nav__item"><a class="nav__link" href="#journal">Journal</a></li>')
rep('<a class="icon-btn header__account" href="account/" aria-label="Account and help">', '<a class="icon-btn header__account" href="#faq" aria-label="Help centre">')
rep('<a class="cart-btn cart-pill" href="cart/"', '<a class="cart-btn cart-pill" href="#cart"')

# ---------- MAIN ----------
review_nav = re.search(r'(<div class="slider-nav"><button class="icon-btn icon-btn--outline" aria-label="Previous reviews".*?</div>)', t, flags=re.S).group(1)
main = MAIN.replace('{{REVIEW_NAV}}', review_nav)
sub(r'<main id="main">.*?</main>', '<main id="main">\n' + main + '\n</main>')

# ---------- FOOTER ----------
follow = re.search(r'(<a class="follow-shop".*?</a>)', t, flags=re.S).group(1)
FOOTER = '''<footer class="footer scheme-4" id="footer" data-section="Footer">
  <div class="container">
    <div class="footer__hero">
      <p class="footer__tag">Feel good,<br><em>every day.</em></p>
      <ul class="footer__quick">
        <li><a href="#faq"><span>Help centre</span><small>Answers in minutes</small><i aria-hidden="true">→</i></a></li>
        <li><a href="#product"><span>Subscribe &amp; Save</span><small>20% off every order</small><i aria-hidden="true">→</i></a></li>
        <li><a href="#bundle"><span>Routine builder</span><small>Morning to night</small><i aria-hidden="true">→</i></a></li>
      </ul>
    </div>
    <div class="footer__top">
      <div class="footer__brand">
        <a class="logo logo--light" href="./" aria-label="Lagoon, home"><svg class="logo__mark" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="currentColor"/><path d="M5 18c3.5-4 7-4 11 0s7.5 4 11 0" fill="none" stroke="#0d1422" stroke-width="3" stroke-linecap="round"/><path d="M5 12.5c3.5-4 7-4 11 0s7.5 4 11 0" fill="none" stroke="#0d1422" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg><span class="logo__word">LAGOON</span></a>
        <p class="footer__about">Clean, third-party tested supplements made from whole-food ingredients, with every dose on the label.</p>
        <div class="footer__social-row">
          ''' + follow + '''
          {{SOCIALS}}
        </div>
      </div>
      <nav class="footer__col" aria-label="Shop"><p class="footer__title">Shop by goal</p><ul>
        <li><a href="#shop-energy">Energy</a></li><li><a href="#shop-sleep">Sleep</a></li><li><a href="#shop-gut">Gut health</a></li><li><a href="#shop-immunity">Immunity</a></li><li><a href="#shop-focus">Focus</a></li><li><a href="#shop-fitness">Fitness</a></li></ul></nav>
      <nav class="footer__col" aria-label="Help"><p class="footer__title">Help</p><ul>
        <li><a href="#faq">Contact us</a></li><li><a href="#faq">Shipping &amp; returns</a></li><li><a href="#faq">Subscriptions</a></li><li><a href="#compare">Lab testing</a></li></ul></nav>
      <nav class="footer__col" aria-label="Company"><p class="footer__title">Company</p><ul>
        <li><a href="#ingredients">Ingredients</a></li><li><a href="#features">Our promise</a></li><li><a href="#compare">Why Lagoon</a></li><li><a href="#journal">The Journal</a></li></ul></nav>
    </div>
    <div class="footer__disclaimer">
      <p><strong>Health disclaimer.</strong> *These statements have not been evaluated by the Food and Drug Administration. Lagoon products are not intended to diagnose, treat, cure or prevent any disease. Food supplements should not replace a varied, balanced diet and a healthy lifestyle. Do not exceed the recommended daily dose. If you are pregnant, breastfeeding, taking medication or have a medical condition, speak to your doctor before use. Keep out of reach of children.</p>
      <p>This is a theme demo: all products, prices, reviews and numbers are sample content only.</p>
    </div>
    <div class="footer__bottom">
      <div class="footer__loc">{{DROPDOWNS_UP}}</div>
      {{PAYMENTS}}
      <p class="footer__copy">© 2026 Lagoon · <a href="#footer">Privacy policy</a> · <a href="#footer">Terms of service</a> · Powered by Shopify</p>
    </div>
  </div>
</footer>'''
sub(r'<footer class="footer.*?</footer>', FOOTER)

# ---------- MOBILE MENU ----------
MNAV = '''<nav class="drawer__body mobile-nav" aria-label="Mobile">
    <details><summary>Shop by goal</summary><ul><li><a href="#shop-energy">Energy</a></li><li><a href="#shop-sleep">Sleep</a></li><li><a href="#shop-gut">Gut health</a></li><li><a href="#shop-immunity">Immunity</a></li><li><a href="#shop-focus">Focus</a></li><li><a href="#shop-fitness">Fitness</a></li></ul></details>
    <details><summary>Shop by format</summary><ul><li><a href="#shop-powders">Powders</a></li><li><a href="#shop-capsules">Capsules</a></li><li><a href="#shop-gummies">Gummies</a></li><li><a href="#shop-drops">Drops</a></li><li><a href="#shop-accessories">Accessories</a></li></ul></details>
    <a href="#product">Daily Greens</a>
    <a href="#bundle">Build your routine</a>
    <a href="#ingredients">Ingredients</a>
    <a href="#journal">Journal</a>
    <a href="#faq">Help centre</a>
  </nav>'''
sub(r'<nav class="drawer__body mobile-nav" aria-label="Mobile">.*?</nav>', MNAV)

# ---------- SEARCH ----------
rep('placeholder="Search dresses, linen, denim…"', 'placeholder="Search greens, sleep, protein…"')
sub(r'<ul class="chips">.*?</ul>', '<ul class="chips"><li><button type="button" data-suggest="greens">greens</button></li><li><button type="button" data-suggest="sleep">sleep</button></li><li><button type="button" data-suggest="protein">protein</button></li><li><button type="button" data-suggest="gummies">gummies</button></li></ul>')
rep('<a class="btn btn--outline search-modal__all" href="search/" data-search-all hidden>', '<a class="btn btn--outline search-modal__all" href="#shop-all" data-search-all hidden>')

# ---------- SIDE CART ----------
rep('<p class="ship-meter__text" data-ship-text>Free shipping on orders over $100.00</p>', '<p class="ship-meter__text" data-ship-text>Free shipping on orders over $50.00</p>')
rep('Not sure where to start? Our organic tee is everyone’s first piece.', 'Not sure where to start? Daily Greens is everyone’s first scoop.')
rep('<a class="btn btn--primary" href="collection/?c=all" data-close-drawer>Shop best sellers</a>', '<a class="btn btn--primary" href="#shop-all" data-close-drawer>Shop best sellers</a>')
rep('<p class="mini-title">Complete the look</p>', '<p class="mini-title">Complete your routine</p>')
rep('<span><strong>Add gift wrap</strong> Tissue, ribbon and a card · <span data-money="8">$8.00</span></span>', '<span><strong>Add a gift box</strong> Recycled box and a card · <span data-money="6">$6.00</span></span>')

# ---------- THEME SETTINGS (demo panel) ----------
rep('<label><input type="radio" name="scheme" value="ocean" checked><span style="--a:#0A7167;--b:#EAF7F6"></span>Lagoon</label>', '<label><input type="radio" name="scheme" value="ocean" checked><span style="--a:#2F7D4F;--b:#E6F1E4"></span>Fresh</label>')
rep('<label><input type="radio" name="scheme" value="sand"><span style="--a:#8A5A3B;--b:#F6EFE7"></span>Sand</label>', '<label><input type="radio" name="scheme" value="sand"><span style="--a:#D9622B;--b:#FCEBD6"></span>Citrus</label>')
rep('<label><input type="radio" name="scheme" value="midnight"><span style="--a:#1E2A52;--b:#ECEFF8"></span>Midnight</label>', '<label><input type="radio" name="scheme" value="midnight"><span style="--a:#3E3A7A;--b:#ECEAF8"></span>Night</label>')
t = t.replace('Outfit builder discount', 'Routine builder discount')

# ---------- SCRIPTS ----------
rep('<script src="refresh.js"></script>', '<script src="refresh.js"></script>\n<script src="supplement.js"></script>')

# ---------- SHARED BLOCKS FROM v1 + IMAGE PLACEHOLDERS ----------
dd_top = [l.strip() for l in V1 if l.strip().startswith('<div class="dropdown" data-dropdown>')][0]
dd_up = re.search(r'<div class="footer__loc">(.*)</div>$', line_with('<div class="footer__loc">').strip()).group(1)
socials = re.search(r'(<ul class="socials socials--v2".*</ul>)', line_with('socials socials--v2')).group(1)
payments = line_with('payments payments--icons').strip()
socials = socials.replace('Lagoon', 'Lagoon')
t = t.replace('{{DROPDOWNS}}', dd_top).replace('{{DROPDOWNS_UP}}', dd_up).replace('{{SOCIALS}}', socials).replace('{{PAYMENTS}}', payments)


def U(pid, w, h=None, fp=None):
    u = 'https://images.unsplash.com/photo-%s?auto=format&amp;fit=crop&amp;w=%d' % (pid, w)
    if h:
        u += '&amp;h=%d' % h
    u += '&amp;q=78'
    if fp:
        u += '&amp;crop=focalpoint&amp;fp-x=%s&amp;fp-y=%s&amp;fp-z=%s' % fp
    return u


t = re.sub(r'\{\{img:([\w-]+):(\d+)(?::(\d+))?(?::([\d.]+),([\d.]+),([\d.]+))?\}\}',
           lambda m: U(m.group(1), int(m.group(2)), int(m.group(3)) if m.group(3) else None, (m.group(4), m.group(5), m.group(6)) if m.group(4) else None), t)

# Packshots: drawn by data.js (same SVG the cards use), rendered here once with node
packs = sorted(set(re.findall(r'\{\{pack:([\w-]+):(\d+)\}\}', t)))
if packs:
    js = 'global.window={};require(%s);var D=window.OCEAN;console.log(JSON.stringify(%s.map(function(a){return D.img("pack:"+a[0],+a[1],Math.round(a[1]*1.25));})));' % (
        json.dumps(os.path.join(ROOT, 'data.js')), json.dumps([list(p) for p in packs]))
    uris = json.loads(subprocess.check_output(['node', '-e', js]))
    for (k, w), u in zip(packs, uris):
        t = t.replace('{{pack:%s:%s}}' % (k, w), u.replace('&', '&amp;').replace('"', '&quot;'))

# ---------- Links: v3 now has inner pages (collection, product, blog, account ...) ----------
fav2 = re.search(r'<link rel="icon"[^>]*>', open(os.path.join(ROOT, '..', 'v2', 'index.html')).read()).group(0)
t = re.sub(r'<link rel="icon"[^>]*>', lambda m: fav2, t, count=1)
for a, b in [
    ('class="announcement__link" href="#faq">Track order', 'class="announcement__link" href="account/orders/">Track order'),
    ('class="announcement__link" href="#faq">Help', 'class="announcement__link" href="contact/">Help'),
    ('header__account" href="#faq" aria-label="Help centre"', 'header__account" href="account/" aria-label="Account"'),
    ('href="#faq">Contact us', 'href="contact/">Contact us'),
    ('href="#faq">Shipping &amp; returns', 'href="page/#shipping">Shipping &amp; returns'),
    ('href="#faq">Subscriptions', 'href="account/">Subscriptions'),
    ('href="#compare">Lab testing', 'href="page/">Lab testing'),
    ('href="#features">Our promise', 'href="page/">Our promise'),
    ('href="#footer">Privacy policy', 'href="policies/privacy-policy/">Privacy policy'),
    ('href="#footer">Terms of service', 'href="policies/terms-of-service/">Terms of service'),
    ('class="jfeat" href="#journal"', 'class="jfeat" href="article/?id=1"'),
    ('href="#journal">View all articles', 'href="blog/">View all articles'),
]:
    assert a in t, a; t = t.replace(a, b)
for n in (2, 3, 4):
    t = t.replace('<a class="jitem" href="#journal">', '<a class="jitem" href="article/?id=%d">' % n, 1)
t = t.replace('href="#journal"', 'href="blog/"').replace('href="#faq"', 'href="contact/"').replace('href="#product"', 'href="product/?id=1"')
t = re.sub(r'href="#shop-(\w+)"', r'href="collection/?c=\1"', t)
t = re.sub(r'href="#quick-(\d+)"', r'href="product/?id=\1"', t)

for a, b in [('<a href="product/?id=7">Product (selling plan)</a>', '<a href="product/?id=1">Product (Subscribe &amp; Save)</a>'),
             ('<a href="product/?id=8">Product, sold out</a>', '<a href="product/?id=11">Product, sold out</a>'),
             ('search/?q=linen">', 'search/?q=greens">')]:
    assert a in t, a; t = t.replace(a, b)
assert '{{' not in t, t[t.index('{{') - 80: t.index('{{') + 80]
open(os.path.join(ROOT, 'index.html'), 'w').write(t)
print('written', len(t))
