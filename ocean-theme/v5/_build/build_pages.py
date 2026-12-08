"""Builds v5 inner pages: v5 chrome (header/footer/drawers from the built v5 home) + built v2 page
bodies, then furniture copy from copy_pages.py. Run build_index.py and patch_pages.py first."""
import re, os, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from copy_pages import COPY, GLOBAL
V2 = '/home/user/web-inquiry-projects/ocean-theme/v2/'
V5 = '/home/user/web-inquiry-projects/ocean-theme/v5/'
home = open(V5 + 'index.html').read()
HEAD, TAIL = home[:home.index('<main')], home[home.index('</main>') + 7:]
NEWS = re.search(r'\n\s*<form class="footer__news".*?</form>', open(V2 + 'product/index.html').read(), re.S).group(0)
SKIP = ('http', '#', 'data:', 'mailto:', 'tel:', 'javascript:')
HOME_ANCHORS = ('bundle', 'look', 'reviews', 'categories', 'featured', 'faq', 'features', 'story', 'journal', 'by-room', 'product')

def prefix(html, R):
    def f(m):
        v = m.group(2)
        if v.startswith(SKIP) or not R: return m.group(0)
        if v == './' or v.startswith('./'): v = v[2:]
        return '%s="%s%s"' % (m.group(1), R, v)
    return re.sub(r'\b(href|src|action)="([^"]*)"', f, html)

def chrome(R, title, body_cls):
    h = HEAD
    h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + title, h)
    h = h.replace('data-root=""', 'data-root="%s"' % R, 1)
    h = h.replace('<body class="template-index theme-furniture">', '<body class="%s theme-furniture">' % body_cls)
    t = re.sub(r'(<p class="footer__about">.*?</p>)', lambda m: m.group(1) + NEWS, TAIL, count=1, flags=re.S)
    t = t.replace('<script src="furniture.js"></script>\n', '')
    for a in HOME_ANCHORS:
        h = h.replace('href="#%s"' % a, 'href="./#%s"' % a); t = t.replace('href="#%s"' % a, 'href="./#%s"' % a)
    return prefix(h, R), prefix(t, R)

pages = sorted(p for p in glob.glob(V2 + '**/index.html', recursive=True) if '/_build/' not in p and p != V2 + 'index.html')
for src in pages:
    rel = src[len(V2):]
    key = rel[:-len('index.html')].rstrip('/')
    s = open(src).read()
    R = re.search(r'data-root="([^"]*)"', s).group(1)
    body_cls = re.search(r'<body class="([^"]*)"', s).group(1)
    title = re.search(r'<title>(.*?)</title>', s).group(1)
    main = s[s.index('<main'):s.index('</main>') + 7]
    h, t = chrome(R, title, body_cls)
    out = h + main + t
    for a, b in GLOBAL:
        out = out.replace(a, b)
    for a, b in COPY.get(key, []):
        if a not in out: sys.exit('MISSING [%s]: %r' % (key, a[:90]))
        out = out.replace(a, b)
    os.makedirs(os.path.dirname(V5 + rel), exist_ok=True)
    open(V5 + rel, 'w').write(out)
    print('wrote', rel)
