"""Builds every Hobby Index Version B page except the home page body.

Run:  python3 cardverse/b/_build_pages.py
Header, footer and page content live here; shared look is in b.css, site.css and pages.css.
The home page (index.html) keeps its own sections; only its header, footer and links are refreshed.
"""
import html
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SVG = {
    'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>', 'down': '<path d="m6 9 6 6 6-6"/>', 'search': '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
}
with open(os.path.join(HERE, '../shared/cv-data.js'), encoding='utf-8') as f:
    for k, v in re.findall(r"^    ([a-z]+): '(<.*?)',?$", f.read(), re.M):
        SVG.setdefault(k, v)


def ic(n):
    return f'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{SVG[n]}</svg>'


# ------------------------------------------------------------------ header and footer
NAV = [
    ('Marketplace', 'marketplace', [('marketplace', 'Browse the Marketplace'), ('auctions', 'Auctions'), ('sell', 'Sell your cards'), ('super-offers', 'Super Offers')]),
    ('Live Shows', 'live-shows', [('live-shows', 'Live right now'), ('breaks', 'Breaks'), ('rip-and-ship', 'Rip &amp; Ship'), ('host', 'Become a host')]),
    ('Competitions', 'competitions', [('competitions', 'Prize draws &amp; competitions'), ('create-raffle', 'Create a Raffle'), ('competition-rules', 'Rules and free entry')]),
    ('Comps', 'comps', None), ('Community', 'community', None), ('Sell', 'sell', None),
]
MOBILE = [('marketplace', 'Marketplace'), ('auctions', 'Auctions'), ('live-shows', 'Live Shows'), ('rip-and-ship', 'Rip &amp; Ship'), ('breaks', 'Breaks'), ('competitions', 'Competitions'), ('comps', 'Comps'), ('community', 'Community'), ('sell', 'Sell'), ('how-it-works', 'How it works'), ('help', 'Help')]
FOOT = [
    ('Shop', [('marketplace', 'Marketplace'), ('auctions', 'Auctions'), ('rip-and-ship', 'Rip &amp; Ship'), ('breaks', 'Breaks'), ('super-offers', 'Super Offers'), ('sell', 'Sell your cards')]),
    ('Watch &amp; play', [('live-shows', 'Live Shows'), ('host', 'Become a host'), ('competitions', 'Competitions'), ('create-raffle', 'Create a Raffle'), ('shared-ownership', 'Shared Ownership')]),
    ('Learn', [('how-it-works', 'How it works'), ('comps', 'Comps'), ('grading-guide', 'Grading guide'), ('community', 'Community'), ('fees', 'Fees')]),
    ('Hobby Index', [('about', 'About'), ('buyer-protection', 'Buyer protection'), ('help', 'Help &amp; support'), ('contact', 'Contact'), ('accessibility', 'Accessibility')]),
]


def header(b, active):
    home = b or './'
    nav = ''
    for name, slug, subs in NAV:
        on = active == name
        if subs:
            nav += f'<div class="b-dd"><button type="button" data-dd aria-expanded="false"{" class=on" if on else ""}>{name} {ic("down")}</button><div class="b-menu" data-dd-panel hidden>' + ''.join(f'<a href="{b}{s}/">{t}</a>' for s, t in subs) + '</div></div>\n    '
        else:
            nav += f'<a href="{b}{slug}/"{" class=on aria-current=true" if on else ""}>{name}</a>'
    mob = ''.join(f'<a href="{b}{s}/"><i>{i:02d}</i>{t}</a>' for i, (s, t) in enumerate(MOBILE, 1))
    return f'''<header class="b-head">
  <div class="b-wrap b-top">
    <a class="b-logo" href="{home}" aria-label="Hobby Index home"><img class="lg-x" src="{b}../shared/icon.png" alt="" width="192" height="192"><img class="lg-l" src="{b}../shared/logo-line.webp" alt="" width="782" height="110"><img class="lg-s" src="{b}../shared/logo-stack.webp" alt="" width="395" height="180"></a>
    <form class="b-search" data-search role="search">{ic("search")}<label class="cv-sr-only" for="q">Search cards, sets and sellers</label><input id="q" type="search" placeholder="Search cards, sets, sellers…" autocomplete="off"><button class="b-go" type="submit" aria-label="Search">{ic("arrow")}</button></form>
    <div class="b-right">
      <a class="b-icon b-bell in-only" href="{b}app/#buy/notifications" aria-label="Notifications">{ic("bell")}<i class="b-red" aria-hidden="true"></i></a>
      <button type="button" class="b-icon" data-cart aria-label="Basket">{ic("bag")}<span class="b-cn" data-cart-n hidden>0</span></button>
      <a class="b-login out-only" href="{b}login/">Log in</a>
      <a class="cv-btn b-join out-only" href="{b}signup/">Sign up free</a>
      <div class="b-dd in-only"><button type="button" class="b-avatar" data-dd aria-expanded="false" aria-label="Your account menu"><span data-user-initial>U</span></button>
        <div class="b-menu right" data-dd-panel hidden><a href="{b}app/#buy/home">Buying dashboard</a><a href="{b}app/#sell/home">Selling dashboard</a><a href="{b}app/#buy/notifications">Notifications</a><a href="{b}app/#buy/settings">Settings</a><button type="button" data-signout>Sign out</button></div></div>
      <button type="button" class="b-burger" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">{ic("menu")}</button>
    </div>
  </div>
  <nav class="b-nav" aria-label="Main"><div class="b-wrap b-nav-in">
    {nav}
  </div></nav>
  <div class="b-mobile" id="mobile-menu" hidden>
    {mob}<button type="button" class="b-mchat" data-chat>{ic("chat")}Chat with us</button>
    <div class="b-mrow out-only"><a class="cv-btn ghost" href="{b}login/">Log in</a><a class="cv-btn" href="{b}signup/">Sign up free</a></div>
    <div class="b-mrow in-only"><a class="cv-btn ghost" href="{b}app/#buy/home">My dashboard</a><button type="button" class="cv-btn ghost" data-signout>Sign out</button></div>
  </div>
</header>'''


def footer(b):
    cols = ''.join(f'<nav aria-label="{t}"><h3>{t}</h3>' + ''.join(f'<a href="{b}{s}/">{n}</a>' for s, n in ls) + ('<button type="button" data-chat>Chat with us</button>' if t == 'Hobby Index' else '') + '</nav>\n      ' for t, ls in FOOT)
    return f'''<footer class="b-foot">
  <div class="b-wrap">
    <p class="b-mega" aria-hidden="true">Hobby Index</p>
    <div class="b-foot-g">
      {cols.rstrip()}
    </div>
    <div class="b-foot-b"><p>© <span data-year>2026</span> Hobby Index. Prototype for review. Sample data only.</p><p><a href="{b}terms/">Terms</a> · <a href="{b}privacy/">Privacy</a> · <a href="{b}cookies/">Cookies</a> · <a href="{b}competition-rules/">Competition rules</a> · <a href="{b}photo-credits/">Image credits</a> · <a href="{b}all-pages/">All pages</a></p></div>
  </div>
</footer>'''


FONTS = '''<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lexend+Exa:wght@500;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">'''
BAR = '''<div class="cv-live-bar"><i aria-hidden="true"></i><span>6 shows are live right now.<span class="b-lg"> Watch free, no account needed.</span></span><a href="../show/?id=1">Watch now</a></div>
<div class="b-ticker" aria-label="Example market prices (sample data)"><div class="b-tick-in" id="ticker"></div></div>'''


def shell(slug, title, desc, body, active='', bars=True):
    return f'''<!DOCTYPE html>
<html lang="en-GB" data-base="../">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Hobby Index</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="robots" content="noindex">
<link rel="icon" href="../../shared/icon.png" type="image/png">
{FONTS}
<link rel="stylesheet" href="../../shared/cv.css">
<link rel="stylesheet" href="../b.css">
<link rel="stylesheet" href="../site.css">
<link rel="stylesheet" href="../pages.css">
</head>
<body class="vb" data-pg="{slug}">
<a class="skip" href="#main">Skip to content</a>

{BAR if bars else ''}

{header('../', active)}

<main id="main">
{body.strip()}
</main>

{footer('../')}

<script src="../../shared/cv-data.js"></script>
<script src="../site.js"></script>
<script src="../../shared/cv.js"></script>
<script src="../b.js"></script>
<script src="../pages.js"></script>
</body>
</html>
'''


# ------------------------------------------------------------------ building blocks
def btn(label, href, ghost=False, arrow=False):
    c = 'cv-btn b-bigbtn' + (' ghost' if ghost else '')
    a = ic('arrow') if arrow else ''
    if href.startswith('@'):
        kind = 'submit' if href == '@data-submit' else 'button'
        return f'<button type="{kind}" class="{c}" {href[1:]}>{label} {a}</button>'
    return f'<a class="{c}" href="{href}">{label} {a}</a>'


def h1(*lines):
    """Lines: plain text, 'o:' for outline, 'g:' for gradient, as on the home page."""
    out = ''
    for l in lines:
        m = re.match(r'([og]):(.*)', l)
        out += f'<span class="{m[1]}">{m[2]}</span>' if m else f'<span>{l}</span>'
    return f'<h1 class="b-h1">{out}</h1>'


def hero(lines, lead, ctas='', vis='', cls='', after=''):
    v = f'<div class="x-vis">{vis}</div>' if vis else ''
    c = f'<div class="b-ctas">{ctas}</div>' if ctas else ''
    return f'''<section class="x-hero {cls}">
  <div class="b-wrap x-hg{'' if vis else ' solo'}"><div class="x-hl">{h1(*lines)}<p class="b-lead">{lead}</p>{c}{after}</div>{v}</div>
</section>'''


def sec(inner, dark=False, sid='', cls=''):
    return f'''<section class="b-sec{' b-dark' if dark else ''} {cls}"{f' id="{sid}"' if sid else ''}><div class="b-wrap">{inner}</div></section>'''


def sh(title, right=''):
    r = f'<p class="b-sh-p">{right}</p>' if right and not right.startswith('<') else right
    return f'<div class="b-sh"><h2>{title}</h2>{r}</div>'


def allk(label, href):
    return f'<a class="b-all" href="{href}">{label} {ic("arrow")}</a>'


def steps(items):
    """Numbered timeline: (title, text)."""
    return '<ol class="x-steps">' + ''.join(f'<li><span class="x-n">{i}</span><h3>{t}</h3><p>{p}</p></li>' for i, (t, p) in enumerate(items, 1)) + '</ol>'


def tiles(items, cls=''):
    """(icon, title, text)"""
    return f'<ul class="x-tiles {cls}">' + ''.join(f'<li><span class="p-ic">{ic(i)}</span><h3>{t}</h3><p>{p}</p></li>' for i, t, p in items) + '</ul>'


def ask(qs, title='Ask <span class="g">the host.</span>'):
    """Same ask-the-host block as the home page, with this page's own questions: (question, answer, icon, target, button)."""
    import json
    data = json.dumps([[q, a, i, t, b] for q, a, i, t, b in qs], ensure_ascii=False).replace('</', '<\\/')
    return f'''<script>window.CV_ASK={data}</script>
<section class="b-sec b-dark" id="questions"><div class="b-wrap">
  {sh(title, 'Pick a question and get a straight answer.')}
  <div class="h-g">
    <div class="h-screen"><img src="../../shared/mascot-hd.webp" alt="Hobby Index host holding up trading cards" loading="lazy" width="2200" height="1287"><div class="h-talk" id="hTalk" aria-live="polite"></div></div>
    <div class="h-side"><div class="h-list" id="faq"></div>
      <form class="h-ask" id="hAsk"><label for="hIn">Something else on your mind?</label><div><input id="hIn" type="text" autocomplete="off" maxlength="300" placeholder="Type your question"><button type="submit" class="cv-btn">Ask</button></div></form></div>
  </div>
</div></section>'''


STRIP = sec(f'''<div class="x-case"><i class="p-sc s1"></i><i class="p-sc s2"></i><i class="p-sc s3"></i><i class="p-sc s4"></i>
  <div class="x-case-h"><h2>Every order is <span class="g">protected.</span></h2>{allk('See buyer protection', '../buyer-protection/')}</div>
  <ul><li>{ic('lock')}<b>Payment held safely</b><span>Released when you are both happy.</span></li><li>{ic('truck')}<b>Tracked UK postage</b><span>Know where your order is.</span></li><li>{ic('shield')}<b>Dispute help</b><span>Our team steps in if it is not as described.</span></li></ul></div>''', cls='x-stripsec')

REVIEWS = f'''<section class="b-sec b-dark" id="reviews"><div class="b-wrap">
  <div class="b-sh"><h2>Collectors <span class="g">rate it.</span></h2><div class="r-score"><b>4.8</b><span><span class="r-stars" role="img" aria-label="4.8 out of 5 stars"></span>average review score</span></div></div>
  <div class="r-stage" id="rStage"><div class="r-card" id="rCard" aria-hidden="true"></div><div class="r-say"><figure id="rSay" aria-live="polite"></figure><div class="r-act"><button type="button" class="cv-btn b-bigbtn" id="rGo"></button><div class="r-nav"><button type="button" class="b-arr" id="rPrev" aria-label="Previous review">{ic('left')}</button><span id="rCount"></span><button type="button" class="b-arr" id="rNext" aria-label="Next review">{ic('right')}</button></div></div></div></div>
  <div class="r-hand" id="rHand" role="group" aria-label="Choose a review"></div>
  <p class="r-eg">Example reviews and score, written for this prototype.</p>
</div></section>'''


def final(title, text, ctas):
    return f'''<section class="x-final"><div class="b-wrap"><div class="x-fin"><div><h2>{title}</h2><p>{text}</p><div class="b-ctas">{ctas}</div></div><img src="../../shared/mascot-hd.webp" alt="" loading="lazy" width="2200" height="1287"></div></div></section>'''


JOIN = final('Ready to join the <span class="g">Collector Hub?</span>', 'Free to join. Start buying, selling and watching live today.', btn('Get started free', '../signup/', arrow=True) + btn('Watch live now', '../live-shows/', True))


def rail(title, key, link='', dark=False):
    return f'''<section class="b-sec{' b-dark' if dark else ''}"><div class="b-wrap">{sh(title, link)}
  <div class="cv-car" data-carousel><div class="cv-track" data-track data-rail="{key}" tabindex="0" aria-label="Scroll sideways"></div>
  <div class="cv-car-bar"><p data-status class="cv-count" aria-live="polite"></p><div><button type="button" class="cv-arr" data-prev aria-label="Previous">{ic('left')}</button><button type="button" class="cv-arr" data-next aria-label="Next">{ic('right')}</button></div></div></div></div></section>'''


def slabs(*ids):
    return '<div class="x-fan">' + ''.join(f'<a href="../card/?id={i}" data-slab="{i}"></a>' for i in ids) + '</div>'


def field(label, name, typ='text', ph='', extra='', hint=''):
    a = f'<small>{hint}</small>' if hint else ''
    if typ == 'textarea':
        inp = f'<textarea id="f-{name}" name="{name}" rows="5" placeholder="{ph}" {extra}></textarea>'
    elif typ == 'select':
        inp = f'<select id="f-{name}" name="{name}" {extra}>' + ''.join(f'<option>{o}</option>' for o in ph) + '</select>'
    else:
        inp = f'<input id="f-{name}" name="{name}" type="{typ}" placeholder="{ph}" {extra}>'
    return f'<div class="x-f"><label for="f-{name}">{label}</label>{inp}{a}<p class="cv-err" role="alert"></p></div>'


PAGES = {}


def page(slug, title, desc, body, active='', bars=True):
    PAGES[slug] = shell(slug, title, desc, body, active, bars)


exec(open(os.path.join(HERE, '_pages_content.py'), encoding='utf-8').read())


# ------------------------------------------------------------------ write everything
def home():
    p = os.path.join(HERE, 'index.html')
    h = open(p, encoding='utf-8').read()
    h = re.sub(r'<header class="b-head">.*?</header>', lambda _: header('', ''), h, flags=re.S)
    h = re.sub(r'<footer class="b-foot">.*?</footer>', lambda _: footer(''), h, flags=re.S)
    h = re.sub(r'href="#/([\w-]+)" data-go="(?!account|notifications)[\w-]+"', r'href="\1/"', h)
    if 'site.css' not in h:
        h = h.replace('<link rel="stylesheet" href="b.css">', '<link rel="stylesheet" href="b.css">\n<link rel="stylesheet" href="site.css">')
        h = h.replace('<script src="../shared/cv.js"></script>', '<script src="site.js"></script>\n<script src="../shared/cv.js"></script>')
    open(p, 'w', encoding='utf-8').write(h)


if __name__ == '__main__':
    for slug, doc in PAGES.items():
        d = os.path.join(HERE, slug)
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, 'index.html'), 'w', encoding='utf-8') as f:
            f.write(doc)
    home()
    print(len(PAGES), 'pages built')
