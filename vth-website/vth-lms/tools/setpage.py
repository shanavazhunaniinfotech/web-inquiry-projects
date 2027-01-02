"""Writes page definitions into page files.  python tools/setpage.py <pages.py>
<pages.py> defines PAGES = { 'file.html': '''PAGE({...});''' , ... }.
Creates the file from the stub template when it does not exist; otherwise replaces only the inline PAGE(...) script."""
import os, re, sys, runpy
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TPL = open(os.path.join(HERE, 'dashboard.html'), encoding='utf-8').read()
pages = runpy.run_path(sys.argv[1])['PAGES']
pat = re.compile(r'<body>\n<script>\n.*?\n</script>\n</body>', re.S)
for f, js in pages.items():
    p = os.path.join(HERE, f)
    src = open(p, encoding='utf-8').read() if os.path.exists(p) else TPL
    title = re.search(r"title:\s*'((?:[^'\\]|\\.)*)'", js)
    out = pat.sub(lambda m: '<body>\n<script>\n' + js.strip() + '\n</script>\n</body>', src, count=1)
    if title: out = re.sub(r'<title>.*?</title>', '<title>' + title.group(1).replace("\\'", "'") + ' · VTH Learning Platform (prototype)</title>', out, count=1)
    if ('SHOP.sectorPicker' in js or 'SHOP.logTable' in js or 'SHOP.manageTable' in js) and 'prices.js' not in out:
        # Neil's sector price lists: one source with the website pricing page (LMS2)
        out = out.replace('<script src="lms-data.js"></script>', '<script src="lms-data.js"></script>\n<script src="../version-1/prices.js"></script>', 1)
    if 'SHOP.' in js and 'lms-shop.js' not in out:
        out = out.replace('<script src="lms.js" defer></script>', '<script src="lms-shop.js"></script>\n<script src="lms.js" defer></script>', 1)
    open(p, 'w', encoding='utf-8', newline='\n').write(out)
    print('wrote', f)
