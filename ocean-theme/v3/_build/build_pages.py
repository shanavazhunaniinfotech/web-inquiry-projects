"""Builds v3 inner pages: v3 chrome (header/footer/drawers from the built v3 home) + v2 page bodies,
then supplement copy from copy_pages.py. Run build_index.py first."""
import re, os, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from copy_pages import COPY, GLOBAL
V2 = '/home/user/web-inquiry-projects/ocean-theme/v2/'
V3 = '/home/user/web-inquiry-projects/ocean-theme/v3/'
home = open(V3 + 'index.html').read()
HEAD, TAIL = home[:home.index('<main')], home[home.index('</main>') + 7:]
v2prod = open(V2 + 'product/index.html').read()
NEWS = re.search(r'\n        <form class="footer__news".*?</form>', v2prod, re.S).group(0)
DESC = re.search(r'<meta name="description" content="[^"]*">', home).group(0)
SKIP = ('http', '#', 'data:', 'mailto:', 'tel:', 'javascript:')
HOME_ANCHORS = ('bundle', 'ingredients', 'compare', 'goals', 'features', 'faq')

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
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\g<1>' + title, h)
    h = h.replace('data-root=""', 'data-root="%s"' % R, 1)
    h = re.sub(r'<body class="template-index([^"]*)">', lambda m: '<body class="%s%s">' % (body_cls, m.group(1)), h)
    t = TAIL
    t = re.sub(r'(<p class="footer__about">.*?</p>)', lambda m: m.group(1) + NEWS, t, count=1, flags=re.S)
    for a in HOME_ANCHORS:
        h = h.replace('href="#%s"' % a, 'href="./#%s"' % a); t = t.replace('href="#%s"' % a, 'href="./#%s"' % a)
    return prefix(h, R), prefix(t, R)

pages = sorted(p for p in glob.glob(V2 + '**/index.html', recursive=True) if '/_build/' not in p and p != V2 + 'index.html')
for src in pages:
    rel = src[len(V2):]
    key = rel[:-len('index.html')].rstrip('/')
    s = open(src).read()
    R = re.search(r'data-root="([^"]*)"', s).group(1)
    if '<main' in s:
        body_cls = re.search(r'<body class="([^"]*)"', s).group(1)
        title = re.search(r'<title>(.*?)</title>', s).group(1)
        main = s[s.index('<main'):s.index('</main>') + 7]
        h, t = chrome(R, title, body_cls)
        out = h + main + t
    else:
        out = s.replace('clothing.css', 'supplement.css')
        out = re.sub(r'<meta name="description" content="[^"]*">', DESC, out)
        # standalone pages (password, gift card) get the v3 fonts
        fonts = re.search(r'<link href="https://fonts.googleapis.com/css2[^>]*>', home)
        out = re.sub(r'<link href="https://fonts.googleapis.com/css2[^>]*>', lambda m: fonts.group(0), out)
    for a, b in GLOBAL:
        out = out.replace(a, b)
    for a, b in COPY.get(key, []):
        if a not in out: sys.exit('MISSING [%s]: %r' % (key, a[:90]))
        out = out.replace(a, b)
    os.makedirs(os.path.dirname(V3 + rel), exist_ok=True)
    open(V3 + rel, 'w').write(out)
    print('wrote', rel)
