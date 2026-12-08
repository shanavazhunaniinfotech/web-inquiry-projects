"""Builds v4 inner pages: v4 chrome (header/footer/drawers from the v4 home) + built v3 page bodies,
then electronics copy from copy_pages.py."""
import re, os, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from copy_pages import COPY, GLOBAL
V3 = '/home/user/web-inquiry-projects/ocean-theme/v3/'
V4 = '/home/user/web-inquiry-projects/ocean-theme/v4/'
home = open(V4 + 'index.html').read()
if '<script src="pages.js">' not in home:
    home = home.replace('<script src="script.js"></script>', '<script src="script.js"></script>\n<script src="pages.js"></script>', 1)
    open(V4 + 'index.html', 'w').write(home)
HEAD, TAIL = home[:home.index('<main')], home[home.index('</main>') + 7:]
v3prod = open(V3 + 'product/index.html').read()
NEWS = re.search(r'\n\s*<form class="footer__news".*?</form>', v3prod, re.S).group(0)
SKIP = ('http', '#', 'data:', 'mailto:', 'tel:', 'javascript:')
HOME_ANCHORS = ('bundle', 'categories', 'compare', 'deal', 'product', 'reviews', 'technology')

def prefix(html, R):
    def f(m):
        v = m.group(2)
        if v.startswith(SKIP) or not R: return m.group(0)
        if v.startswith('./'): v = v[2:]
        return '%s="%s%s"' % (m.group(1), R, v)
    return re.sub(r'\b(href|src|action)="([^"]*)"', f, html)

def chrome(R, title, body_cls):
    h = HEAD
    h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + title, h)
    h = h.replace('data-root=""', 'data-root="%s"' % R, 1)
    h = re.sub(r'<body class="template-index([^"]*)">', lambda m: '<body class="%s">' % body_cls, h)
    t = TAIL
    if 'footer__news' not in t:
        t = re.sub(r'(<p class="footer__about">.*?</p>)', lambda m: m.group(1) + NEWS, t, count=1, flags=re.S)
    for a in HOME_ANCHORS:
        h = h.replace('href="#%s"' % a, 'href="./#%s"' % a); t = t.replace('href="#%s"' % a, 'href="./#%s"' % a)
    return prefix(h, R), prefix(t, R)

pages = sorted(p for p in glob.glob(V3 + '**/index.html', recursive=True) if '/_build/' not in p and p != V3 + 'index.html')
for src in pages:
    rel = src[len(V3):]
    key = rel[:-len('index.html')].rstrip('/')
    s = open(src).read()
    R = re.search(r'data-root="([^"]*)"', s).group(1)
    body_cls = re.search(r'<body class="([^"]*)"', s).group(1).replace('theme-supplement', 'theme-electronics')
    title = re.search(r'<title>(.*?)</title>', s).group(1)
    main = s[s.index('<main'):s.index('</main>') + 7]
    h, t = chrome(R, title, body_cls)
    out = h + main + t
    for a, b in GLOBAL:
        out = out.replace(a, b)
    for a, b in COPY.get(key, []):
        if a not in out: sys.exit('MISSING [%s]: %r' % (key, a[:90]))
        out = out.replace(a, b)
    os.makedirs(os.path.dirname(V4 + rel), exist_ok=True)
    open(V4 + rel, 'w').write(out)
    print('wrote', rel)
