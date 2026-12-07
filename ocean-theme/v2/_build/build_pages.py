"""Builds v2 inner pages: v2 chrome (header/footer/drawers from the built v2 home) + v1 page bodies,
then clothing copy from copy_pages.py. Run build_index.py first."""
import re, os, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from copy_pages import COPY, GLOBAL, TPL_FIX
V1 = '/home/user/web-inquiry-projects/ocean-theme/v1/'
V2 = '/home/user/web-inquiry-projects/ocean-theme/v2/'
home = open(V2 + 'index.html').read()
HEAD, TAIL = home[:home.index('<main')], home[home.index('</main>') + 7:]
v1prod = open(V1 + 'product/index.html').read()
NEWS = re.search(r'\n        <form class="footer__news".*?</form>', v1prod, re.S).group(0)
TPL_LIST = re.search(r'<ul class="settings__templates">.*?</ul>', home).group(0)
DESC = re.search(r'<meta name="description" content="[^"]*">', home).group(0)
SKIP = ('http', '#', 'data:', 'mailto:', 'tel:', 'javascript:')

def prefix(html, R):
    def f(m):
        v = m.group(2)
        if v.startswith(SKIP) or not R: return m.group(0)
        if v == './' or v.startswith('./'): v = v[2:]
        return '%s="%s%s"' % (m.group(1), R, v)
    return re.sub(r'\b(href|src|action)="([^"]*)"', f, html)

def chrome(R, title, body_cls, v1page):
    h = HEAD
    h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\g<1>' + title, h)
    h = re.sub(r'<meta name="description" content="[^"]*">', DESC, h)
    h = h.replace('data-root=""', 'data-root="%s"' % R, 1)
    h = h.replace('<body class="template-index">', '<body class="%s">' % body_cls)
    t = TAIL
    # footer newsletter (inner pages have no newsletter section)
    t = re.sub(r'(<p class="footer__about">.*?</p>)', lambda m: m.group(1) + NEWS, t, count=1, flags=re.S)
    t = re.sub(r'<ul class="settings__templates">.*?</ul>', TPL_LIST, t)
    # home-section anchors in the chrome go back to the home page
    for a in ('bundle',):
        h = h.replace('href="#%s"' % a, 'href="./#%s"' % a); t = t.replace('href="#%s"' % a, 'href="./#%s"' % a)
    return prefix(h, R), prefix(t, R)

pages = sorted(p for p in glob.glob(V1 + '**/index.html', recursive=True) if '/_build/' not in p and p != V1 + 'index.html')
for src in pages:
    rel = src[len(V1):]
    key = rel[:-len('index.html')].rstrip('/')
    s = open(src).read()
    R = re.search(r'data-root="([^"]*)"', s).group(1)
    if '<main' in s:
        body_cls = re.search(r'<body class="([^"]*)"', s).group(1)
        title = re.search(r'<title>(.*?)</title>', s).group(1)
        main = s[s.index('<main'):s.index('</main>') + 7]
        # page-specific inline scripts/styles that sit after </main> in v1 (none expected) are ignored
        h, t = chrome(R, title, body_cls, s)
        out = h + main + t
    else:
        out = s  # standalone (password, gift card): own markup, same Lagoon brand
        out = out.replace('<link rel="stylesheet" href="%srefresh.css">' % R, '<link rel="stylesheet" href="%srefresh.css">\n  <link rel="stylesheet" href="%sclothing.css">' % (R, R)) if 'clothing.css' not in out else out
    for a, b in GLOBAL:
        out = out.replace(a, b)
    if '<main' not in s:
        out = re.sub(r'<meta name="description" content="[^"]*">', DESC, out)
        out = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + re.search(r'content="([^"]*)"', DESC).group(1), out)
    for a, b in COPY.get(key, []):
        if a not in out: sys.exit('MISSING [%s]: %r' % (key, a[:90]))
        out = out.replace(a, b)
    os.makedirs(os.path.dirname(V2 + rel), exist_ok=True)
    open(V2 + rel, 'w').write(out)
    print('wrote', rel)
