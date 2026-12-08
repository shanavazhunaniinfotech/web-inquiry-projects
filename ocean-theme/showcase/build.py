"""Builds ocean-theme/index.html: the demo showcase (all home pages, then the main inner pages of
every demo in rows). Screenshots live in showcase/shots/<demo>-<page>.webp (see make_shots.py)."""
import os, json
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'index.html')
SIZES = json.load(open(os.path.join(HERE, 'shots', 'sizes.json')))

DEMOS = [
    # key, folder, name, niche (filter), badge, one-liner
    ('v1', 'Jewellery', 'jewellery', 'Hot', 'Fine jewellery in recycled gold'),
    ('v2', 'Fashion', 'fashion', 'Hot', 'Everyday clothing in natural fabrics'),
    ('v3', 'Supplements', 'health', '', 'Clean daily supplements'),
    ('v4', 'Electronics', 'electronics', '', 'Wireless audio and smart tech'),
    ('v5', 'Furniture', 'home', 'New', 'Furniture for slow living'),
]
FILTERS = [('all', 'All'), ('jewellery', 'Jewellery'), ('fashion', 'Fashion'), ('health', 'Health & Beauty'), ('electronics', 'Electronics'), ('home', 'Home & Furniture')]
PAGES = [
    # key, path, section title, eyebrow, label
    ('shop', 'collection/', 'Shop pages', 'Collection', 'Shop'),
    ('product', 'product/', 'Product pages', 'Product', 'Product'),
    ('cart', 'cart/?discount=sample', 'Cart pages', 'Cart', 'Cart'),
    ('about', 'page/', 'About pages', 'Page', 'About'),
    ('contact', 'contact/', 'Contact pages', 'Contact', 'Contact'),
    ('journal', 'blog/', 'Journal pages', 'Blog', 'Journal'),
]
LOGO = '<svg class="sc-logo__mark" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="currentColor"/><path d="M5 18c3.5-4 7-4 11 0s7.5 4 11 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M5 12.5c3.5-4 7-4 11 0s7.5 4 11 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg><span class="sc-logo__word">LAGOON</span>'
EXT = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def card(v, name, niche, badge, crumb, title, href, shot, first=False):
    w, h = SIZES[shot]
    b = '<span class="sc-card__badge sc-card__badge--%s">%s</span>' % (badge.lower(), badge) if badge else ''
    return ('<li class="sc-card" data-niche="%s"><a class="sc-card__link" href="%s" target="_blank" rel="noopener">'
            '<span class="sc-card__frame">%s<img src="showcase/shots/%s.webp" alt="%s, full page preview" width="%d" height="%d"%s></span>'
            '<span class="sc-card__foot"><span class="sc-card__crumb">%s</span><span class="sc-card__ext">%s</span>'
            '<span class="sc-card__title">%s</span><span class="sc-card__chip">Demo %s</span></span></a></li>') % (
        niche, href, b, shot, title, w, h, '' if first else ' loading="lazy"', crumb, EXT, title, v[1])

home_cards = ''.join(card(v, n, ni, b, 'Home page &rsaquo; ' + n, n, v + '/', v + '-home', True) for v, n, ni, b, d in DEMOS)
sections = ''
for k, path, title, eyebrow, label in PAGES:
    cards = ''.join(card(v, n, ni, '', label + ' &rsaquo; ' + n, n + ' ' + label.lower(), v + '/' + path, '%s-%s' % (v, k)) for v, n, ni, b, d in DEMOS)
    sections += '''
<section class="sc-section" id="%s" aria-labelledby="h-%s"><div class="sc-container">
  <div class="sc-head"><div><p class="sc-eyebrow">%s</p><h2 class="sc-h2" id="h-%s">%s</h2></div><p class="sc-head__side">The same template in all five demos. Hover to scroll the full page, click to open it.</p></div>
  <ul class="sc-grid">%s</ul>
</div></section>''' % (k, k, eyebrow, k, title, cards)

nav = ''.join('<li><a href="#%s">%s</a></li>' % (k, l) for k, p, t, e, l in PAGES)
chips = ''.join('<button type="button" class="sc-chip%s" data-filter="%s" aria-pressed="%s">%s</button>' % (' is-active' if k == 'all' else '', k, 'true' if k == 'all' else 'false', l.replace('&', '&amp;')) for k, l in FILTERS)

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
  <nav aria-label="Templates"><ul class="sc-nav"><li><a href="#homes">Home pages</a></li>%(nav)s</ul></nav>
  <a class="sc-btn sc-btn--sm" href="#homes">View demos</a>
</div></header>
<main id="main">
<section class="sc-hero" id="homes" aria-labelledby="h-homes"><div class="sc-container">
  <div class="sc-hero__copy">
    <p class="sc-count"><span>5</span><sup>+</sup></p>
    <h1 class="sc-h1" id="h-homes">Home pages</h1>
    <p class="sc-lead">Five ready-made stores built on one theme. Each demo has its own colours, fonts and home page sections, plus <strong>every Shopify template</strong>: shop, product, cart, search, journal, account and more. Pick a look, then make it yours in the theme editor.</p>
  </div>
  <div class="sc-chips" role="group" aria-label="Filter demos by store type">%(chips)s</div>
  <ul class="sc-grid sc-grid--homes">%(homes)s</ul>
  <p class="sc-empty" data-empty hidden>No demo for this store type yet. More are coming soon.</p>
</div></section>
%(sections)s
<section class="sc-section sc-cta"><div class="sc-container"><div class="sc-cta__card">
  <p class="sc-eyebrow">Built for Shopify</p>
  <h2 class="sc-h2">One theme,<br><em>every kind of store.</em></h2>
  <p>Side cart with upsells, mega menu, filters, quick view, room and outfit builders, gift cards and 20+ templates in every demo.</p>
  <a class="sc-btn" href="v1/states/">See all templates and states</a>
</div></div></section>
</main>
<footer class="sc-footer"><div class="sc-container sc-footer__in"><a class="sc-logo sc-logo--light" href="./">%(logo)s</a><p>Lagoon Shopify theme · Demo photos from Unsplash</p></div></footer>
<script src="showcase/showcase.js"></script>
</body>
</html>
''' % {'logo': LOGO, 'nav': nav, 'chips': chips, 'homes': home_cards, 'sections': sections}
open(OUT, 'w').write(html)
print('written', len(html))
