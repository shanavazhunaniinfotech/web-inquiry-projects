"""Builds ocean-theme/index.html: the demo showcase (all home pages, then the main inner pages of
every demo in rows of three). Screenshots live in showcase/shots/<demo>-<page>.webp."""
import os, json
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'index.html')
SIZES = json.load(open(os.path.join(HERE, 'shots', 'sizes.json')))

DEMOS = [
    # key, name, niche (filter), badge, one-liner, fonts, colour swatches (accent first)
    ('v1', 'Jewellery', 'jewellery', 'Hot', 'Fine jewellery in recycled gold. Dark editorial hero, ring builder and gift sets.', 'Barlow + DM Sans', ('#0A7167', '#1B1B1B', '#F2C08F')),
    ('v2', 'Fashion', 'fashion', 'Hot', 'Everyday clothing in natural fabrics. Shop the look, size guide and outfit bundles.', 'Barlow + DM Sans', ('#7A2840', '#E59A8B', '#FBF0EE')),
    ('v3', 'Supplements', 'health', '', 'Clean daily supplements. Goal finder, subscribe and save, and ingredient facts.', 'Bricolage + Jakarta', ('#2E7D32', '#F28C28', '#FDF3E1')),
    ('v4', 'Electronics', 'electronics', '', 'Wireless audio and smart tech. Spec tables, compare tool and bundle deals.', 'Space Grotesk + Inter', ('#5B5BF0', '#C6F432', '#F4F5FB')),
    ('v5', 'Furniture', 'home', 'New', 'Furniture for slow living. Shop by room, dimensions table and 100-night trial.', 'Fraunces + Manrope', ('#8A5A3C', '#2F3A33', '#F3ECE2')),
]
FILTERS = [('all', 'All demos'), ('jewellery', 'Jewellery'), ('fashion', 'Fashion'), ('health', 'Health & Beauty'), ('electronics', 'Electronics'), ('home', 'Home & Furniture')]
PAGES = [
    # key, path, title, label, side text
    ('shop', 'collection/', 'Shop pages', 'Shop', 'Filters in a side panel, sort, quick add and promo banners. Built for big catalogues.'),
    ('product', 'product/', 'Product pages', 'Product', 'Gallery with zoom, variant swatches, sticky add to bag, bundles and reviews.'),
    ('cart', 'cart/?discount=sample', 'Cart pages', 'Cart', 'Free delivery bar, upsells, gift notes and discount codes, on the page and in the side cart.'),
    ('about', 'page/', 'About pages', 'About', 'Brand story, values, team and press sections you can reorder in the editor.'),
    ('contact', 'contact/', 'Contact pages', 'Contact', 'Contact form, store details, map and FAQ, in the same look as each demo.'),
    ('journal', 'blog/', 'Journal pages', 'Journal', 'Blog list with featured post and categories, ready for guides and news.'),
]
FEATURES = [
    ('M3 6h2l2.5 11h11L21 9H7', 'Side cart with upsells', 'Add-ons, free delivery bar and notes without leaving the page.'),
    ('M4 6h16M4 12h10M4 18h7', 'Mega menu', 'Images, columns and promos in the main menu.'),
    ('M4 5h16l-6 7v6l-4 2v-8z', 'Smart filters', 'Price, colour, size and stock filters that work on phones.'),
    ('M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'Quick view', 'See and add any product straight from the grid.'),
    ('M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z', 'Reviews and badges', 'Star ratings, trust badges and sale labels built in.'),
    ('M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2', 'Mobile first', 'Sticky add to bag, thumb-friendly menus and fast pages.'),
]
LOGO = '<svg class="sc-logo__mark" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="currentColor"/><path d="M5 18c3.5-4 7-4 11 0s7.5 4 11 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M5 12.5c3.5-4 7-4 11 0s7.5 4 11 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg><span class="sc-logo__word">LAGOON</span>'
ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
EYE = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>'

def frame(v, shot, alt, badge, url, lazy):
    w, h = SIZES[shot]
    b = '<span class="sc-badge sc-badge--%s">%s</span>' % (badge.lower(), badge) if badge else ''
    return ('<span class="sc-browser"><span class="sc-browser__bar"><i></i><i></i><i></i><span class="sc-browser__url">%s</span>%s</span>'
            '<span class="sc-frame"><img src="showcase/shots/%s.webp" alt="%s" width="%d" height="%d"%s>'
            '<span class="sc-frame__over"><span class="sc-frame__btn">%s Live preview</span></span>'
            '<span class="sc-frame__hint" aria-hidden="true">Hover to scroll</span></span></span>') % (
        url, b, shot, alt, w, h, ' loading="lazy"' if lazy else '', EYE)

def home_card(i, d):
    v, n, niche, badge, desc, fonts, sw = d
    dots = ''.join('<i style="background:%s"></i>' % c for c in sw)
    return ('<li class="sc-card sc-card--home" data-niche="%s" style="--demo:%s"><a class="sc-card__link" href="%s/" target="_blank" rel="noopener">%s'
            '<span class="sc-card__body"><span class="sc-card__num">0%d</span><span class="sc-card__main">'
            '<span class="sc-card__title">%s</span><span class="sc-card__desc">%s</span>'
            '<span class="sc-card__meta"><span class="sc-swatch" title="Colours">%s</span><span class="sc-font">Aa · %s</span></span></span>'
            '<span class="sc-card__go">%s</span></span></a></li>') % (
        niche, sw[0], v, frame(v, v + '-home', n + ' home page, full page preview', badge, 'lagoon.store/' + n.lower(), False),
        i + 1, n, desc, dots, fonts, ARROW)

def page_card(d, k, path, label):
    v, n, niche, badge, desc, fonts, sw = d
    return ('<li class="sc-card" data-niche="%s" style="--demo:%s"><a class="sc-card__link" href="%s/%s" target="_blank" rel="noopener">%s'
            '<span class="sc-card__body sc-card__body--sm"><span class="sc-card__main"><span class="sc-card__crumb"><i></i>Demo %s · %s</span>'
            '<span class="sc-card__title">%s %s</span></span><span class="sc-card__go">%s</span></span></a></li>') % (
        niche, sw[0], v, path, frame(v, '%s-%s' % (v, k), '%s %s page, full page preview' % (n, label.lower()), '', 'lagoon.store/' + n.lower() + '/' + label.lower(), True),
        v[1], n, n, label.lower(), ARROW)

homes = ''.join(home_card(i, d) for i, d in enumerate(DEMOS))
sections = ''
for idx, (k, path, title, label, side) in enumerate(PAGES):
    cards = ''.join(page_card(d, k, path, label) for d in DEMOS)
    sections += '''
<section class="sc-section%s" id="%s" aria-labelledby="h-%s"><div class="sc-container">
  <div class="sc-head"><div><p class="sc-eyebrow"><span>%02d</span> %s template</p><h2 class="sc-h2" id="h-%s">%s</h2></div><p class="sc-head__side">%s</p></div>
  <ul class="sc-grid">%s</ul>
</div></section>''' % (' sc-section--alt' if idx % 2 == 0 else '', k, k, idx + 1, label, k, title, side, cards)

tabs = ''.join('<li><a href="#%s">%s</a></li>' % (k, l) for k, p, t, l, s in PAGES)
chips = ''.join('<button type="button" class="sc-chip%s" data-filter="%s" aria-pressed="%s">%s</button>' % (
    ' is-active' if k == 'all' else '', k, 'true' if k == 'all' else 'false', l.replace('&', '&amp;')) for k, l in FILTERS)
feats = ''.join('<li class="sc-feat"><span class="sc-feat__icon"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="%s" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><strong>%s</strong><span>%s</span></li>' % f for f in FEATURES)

URLS = {'v1': 'jewellery', 'v2': 'fashion', 'v3': 'supplements', 'v4': 'electronics', 'v5': 'furniture'}
def _pick(i, d):
    on = i == 0
    return ('<button type="button" class="sc-pick__btn%s" aria-pressed="%s" data-pick="%d" data-key="%s" data-name="%s" data-font="%s" '
            'data-url="lagoon.store/%s" data-colors="%s" style="--demo:%s"><i></i>%s</button>') % (
        ' is-active' if on else '', 'true' if on else 'false', i, d[0], d[1], d[5], URLS[d[0]], ','.join(d[6]), d[6][0], d[1])
picks = ''.join(_pick(i, d) for i, d in enumerate(DEMOS))
def _stage(page, eager_alt):
    out = ''
    for i, d in enumerate(DEMOS):
        w, h = SIZES['%s-%s' % (d[0], page)]
        alt = ('%s %s page preview' % (d[1], page)) if (i == 0 and eager_alt) else ''
        out += '<img class="sc-stage__img%s" src="showcase/shots/%s-%s.webp" alt="%s" width="%d" height="%d"%s>' % (
            ' is-on' if i == 0 else '', d[0], page, alt, w, h, '' if i == 0 else ' loading="lazy"')
    return out
stage_home = _stage('home', True)
stage_phone = _stage('product', False)
stage_swatch = ''.join('<i style="background:%s"></i>' % c for c in DEMOS[0][6])

html = '''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lagoon Shopify Theme — All demos</title>
  <meta name="description" content="Lagoon Shopify theme: five home page demos (jewellery, fashion, supplements, electronics, furniture) and every main page template.">
  <meta name="robots" content="noindex">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="showcase/showcase.css">
  <link rel="icon" href="data:image/svg+xml,%%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%%3E%%3Crect width='32' height='32' rx='8' fill='%%230A7167'/%%3E%%3Cpath d='M5 19c3.5-4 7-4 11 0s7.5 4 11 0' fill='none' stroke='%%23fff' stroke-width='3' stroke-linecap='round'/%%3E%%3C/svg%%3E">
</head>
<body>
<a class="sc-skip" href="#main">Skip to content</a>
<header class="sc-header"><div class="sc-container sc-header__in">
  <a class="sc-logo" href="./" aria-label="Lagoon theme demos">%(logo)s</a>
  <nav aria-label="Showcase"><ul class="sc-nav"><li><a href="#homes">Home pages</a></li><li><a href="#features">Features</a></li><li><a href="#templates">Templates</a></li></ul></nav>
  <a class="sc-btn sc-btn--sm" href="#homes">Explore demos %(arrow)s</a>
</div></header>
<main id="main">
<section class="sc-hero" aria-labelledby="h-hero">
  <span class="sc-hero__blob sc-hero__blob--a" aria-hidden="true"></span><span class="sc-hero__blob sc-hero__blob--b" aria-hidden="true"></span>
  <div class="sc-container sc-hero__in">
    <div class="sc-hero__copy">
      <a class="sc-pill" href="v5/" target="_blank" rel="noopener"><span>New</span> Furniture demo is live <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <h1 class="sc-h1" id="h-hero"><span class="sc-h1__num">5+</span> ready-made <em>home pages</em></h1>
      <p class="sc-lead">One Shopify theme, five complete stores. Each demo has its own colours, fonts and sections, plus every page a store needs: shop, product, cart, journal, account and more.</p>
      <div class="sc-hero__cta"><a class="sc-btn" href="#homes">Browse home pages %(arrow)s</a><a class="sc-btn sc-btn--ghost" href="#templates">See inner pages</a></div>
      <div class="sc-pick"><span class="sc-pick__label">Preview a store</span><div class="sc-pick__list" role="group" aria-label="Choose a demo to preview">%(picks)s</div></div>
    </div>
    <div class="sc-stage" data-stage>
      <a class="sc-stage__browser" href="v1/" target="_blank" rel="noopener" data-stage-link aria-label="Open the live Jewellery demo">
        <span class="sc-browser__bar"><i></i><i></i><i></i><span class="sc-browser__url" data-stage-url>lagoon.store/jewellery</span><span class="sc-stage__live">Live</span></span>
        <span class="sc-stage__screen">%(stage_home)s</span>
      </a>
      <span class="sc-stage__phone" aria-hidden="true"><span class="sc-stage__notch"></span><span class="sc-stage__screen">%(stage_phone)s</span></span>
      <div class="sc-float sc-float--cart" aria-hidden="true">
        <span class="sc-float__icon"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span class="sc-float__txt"><strong>Added to bag</strong><span class="sc-ship"><span class="sc-ship__bar"><i></i></span><span class="sc-ship__msg"><b>$12 away</b><b>Free shipping unlocked</b></span></span></span>
      </div>
      <div class="sc-float sc-float--style" aria-hidden="true">
        <span class="sc-swatch" data-stage-swatch>%(stage_swatch)s</span>
        <span class="sc-float__txt"><strong data-stage-name>Jewellery</strong><span data-stage-font>Barlow + DM Sans</span></span>
      </div>
      <div class="sc-float sc-float--badge" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" fill="currentColor"/></svg> Online Store 2.0</div>
    </div>
    <ul class="sc-stats">
      <li><span class="sc-stats__icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><strong><span data-count="5">5</span></strong><span>Store demos</span></li>
      <li><span class="sc-stats__icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span><strong><span data-count="30">30</span>+</strong><span>Page templates</span></li>
      <li><span class="sc-stats__icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 18h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><strong><span data-count="100">100</span>%%</strong><span>Mobile ready</span></li>
      <li><span class="sc-stats__icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 2l9 5-9 5-9-5zM3 12l9 5 9-5M3 17l9 5 9-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span><strong>OS 2.0</strong><span>Sections everywhere</span></li>
    </ul>
  </div>
</section>

<section class="sc-section sc-section--homes" id="homes" aria-labelledby="h-homes"><div class="sc-container">
  <div class="sc-head sc-head--center"><div><p class="sc-eyebrow">Pick a starting point</p><h2 class="sc-h2" id="h-homes">Home page <em>demos</em></h2></div>
    <p class="sc-head__side">Hover a preview to scroll the whole page. Click to open the live demo.</p></div>
  <div class="sc-chips" role="group" aria-label="Filter demos by store type">%(chips)s</div>
  <ul class="sc-grid sc-grid--homes">%(homes)s
    <li class="sc-card sc-card--soon" data-niche="soon"><div class="sc-soon"><span class="sc-soon__icon" aria-hidden="true">+</span><strong>More demos coming</strong><span>Beauty, pets and food stores are next. Every demo is free with the theme.</span></div></li>
  </ul>
  <p class="sc-empty" data-empty hidden>No demo for this store type yet. More are coming soon.</p>
</div></section>

<section class="sc-section sc-features" id="features" aria-labelledby="h-features"><div class="sc-container">
  <div class="sc-head sc-head--center"><div><p class="sc-eyebrow">In every demo</p><h2 class="sc-h2" id="h-features">Everything a store <em>needs to sell</em></h2></div></div>
  <ul class="sc-feats">%(feats)s</ul>
</div></section>

<div class="sc-tabs" id="templates"><div class="sc-container sc-tabs__in"><span class="sc-tabs__label">Inner pages</span><ul>%(tabs)s</ul></div></div>
%(sections)s

<section class="sc-section sc-cta"><div class="sc-container"><div class="sc-cta__card">
  <p class="sc-eyebrow">Built for Shopify</p>
  <h2 class="sc-h2">One theme,<br><em>every kind of store.</em></h2>
  <p>Side cart with upsells, mega menu, filters, quick view, room and outfit builders, gift cards and 30+ templates in every demo.</p>
  <a class="sc-btn sc-btn--light" href="v1/states/">See all templates and states %(arrow)s</a>
</div></div></section>
</main>
<footer class="sc-footer"><div class="sc-container sc-footer__in"><a class="sc-logo sc-logo--light" href="./">%(logo)s</a><p>Lagoon Shopify theme · Demo photos from Unsplash</p></div></footer>
<script src="showcase/showcase.js"></script>
</body>
</html>
''' % {'logo': LOGO, 'arrow': ARROW, 'chips': chips, 'homes': homes, 'feats': feats, 'tabs': tabs, 'sections': sections, 'picks': picks, 'stage_home': stage_home, 'stage_phone': stage_phone, 'stage_swatch': stage_swatch}
open(OUT, 'w').write(html)
print('written', len(html))
