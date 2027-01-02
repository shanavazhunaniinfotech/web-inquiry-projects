"""Builder self-check for built (non-stub) pages.
python tools/selfcheck.py [file-glob] [widths]   e.g.  python tools/selfcheck.py "*.html" 1440,768,390
For each built page and each account allowed on it: JS errors, sideways scroll, h1, stub?,
lists without a pager, and every [data-pop] trigger opened (fails if the pop-up is missing)."""
import fnmatch, os, re, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.environ.get('BASE', 'http://127.0.0.1:8732/vth-website/vth-lms/')
pat = sys.argv[1] if len(sys.argv) > 1 else '*.html'
widths = [int(w) for w in (sys.argv[2] if len(sys.argv) > 2 else '1440,390').split(',')]
files = []
for f in sorted(os.listdir(HERE)):
    if not f.endswith('.html') or not fnmatch.fnmatch(f, pat) or f == 'index.html': continue
    s = open(os.path.join(HERE, f), encoding='utf-8').read()
    if 'stub: true' in s: continue
    roles = re.search(r"roles:\s*\[([^\]]*)\]", s)
    roles = re.findall(r"'(\w+)'", roles.group(1)) if roles else ['master']
    files.append((f, roles))
fails, checked = [], 0
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for W in widths:
        for f, roles in files:
            for r in roles:
                pg = b.new_page(viewport={'width': W, 'height': 900}); errs = []
                pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
                pg.goto(BASE + f + ('&' if '?' in f else '?') + 'as=' + r); pg.wait_for_timeout(250)
                info = pg.evaluate("""() => ({h1: (document.querySelector('#view h1')||{}).textContent, err: document.body.classList.contains('is-error'),
                  sw: document.documentElement.scrollWidth - innerWidth,
                  nopager: [...document.querySelectorAll('#view [data-table]')].filter(t => !t.querySelector('.pager') && !t.closest('.pop')).length,
                  pops: [...new Set([...document.querySelectorAll('#view [data-pop]')].map(e => e.dataset.pop))]})""")
                key = f'{W} {f} as {r}'
                if errs: fails.append(f'{key}: JS {errs}')
                if info['sw'] > 0: fails.append(f'{key}: sideways {info["sw"]}px')
                if info['err'] or not info['h1']: fails.append(f'{key}: no page (h1={info["h1"]!r})')
                if info['nopager']: fails.append(f'{key}: {info["nopager"]} list(s) without pager')
                if W == widths[0]:
                    for pid in info['pops']:
                        ok = pg.evaluate("id => { LMSAPP.openPop(id); const t = document.querySelector('#popT'); const sw = document.querySelector('#popBox').scrollWidth - document.querySelector('#popBox').clientWidth; return t ? [t.textContent, sw] : ['', 0]; }", pid)
                        pg.wait_for_timeout(30)
                        missing = pg.evaluate("() => [...document.querySelectorAll('.toast, #toast')].some(t => /is missing/.test(t.textContent))")
                        if not ok[0] or missing: fails.append(f'{key}: pop-up {pid} missing')
                        pg.evaluate("() => LMSAPP.closePop && LMSAPP.closePop()")
                    if errs: fails.append(f'{key}: JS after pop-ups {errs}')
                checked += 1; pg.close()
    b.close()
print(f'SELF-CHECK {checked} page views ({len(files)} built pages) at {widths}: {len(fails)} problems')
for x in fails: print('  -', x)
