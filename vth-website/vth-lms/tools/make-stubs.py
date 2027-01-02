"""Creates a stub HTML file for every menu page that has no file yet (never overwrites).
Run from vth-lms/:  python tools/make-stubs.py
Reads the menus from lms-data.js through node."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
js = r"""global.window={};require('./lms-data.js');const L=window.LMS;const out={};
for(const k of L.ORDER){for(const x of L.ROLES[k].menu){for(const y of (x.items||[x])){const f=L.fileOf(y.u,k).split('?')[0];
 if(!out[f])out[f]={t:y.t,u:y.u.split('?')[0],roles:[]};if(!out[f].roles.includes(k))out[f].roles.push(k);}}}
console.log(JSON.stringify(out));"""
pages = json.loads(subprocess.check_output(['node', '-e', js], cwd=HERE, text=True))

TPL = """<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{title} · VTH Learning Platform (prototype)</title>
<link rel="icon" href="../img/mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Onest:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="lms.css">
<script src="../data.js"></script>
<script src="lms-data.js"></script>
<script src="lms-pops.js"></script>
<script src="lms-ui.js"></script>
<script src="lms.js" defer></script>
</head>
<body>
<script>
PAGE({{
  id: '{pid}', path: '{path}', title: '{title}', roles: {roles},{extra}
  stub: true
}});
</script>
</body>
</html>
"""
def write(fname, title, path, roles, pid='', extra=''):
    p = os.path.join(HERE, fname)
    if os.path.exists(p): return 0
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(TPL.format(title=title.replace("'", "\\'"), path=path, roles=json.dumps(roles).replace('"', "'"), pid=pid, extra=extra))
    return 1

n = 0
for f, v in pages.items(): n += write(f, v['t'], v['u'], v['roles'])
ALL = ['master', 'sub', 'company', 'individual']
for f, t, extra in [('popups.html', 'Shared pop-ups', "\n  special: 'popups', allRoles: true,"), ('errors.html', 'Error pages', "\n  special: 'errors', allRoles: true,"), ('sitemap.html', 'All pages', "\n  special: 'sitemap', allRoles: true,"),
                    ('403.html', 'Error 403', "\n  error: '403', allRoles: true,"), ('404.html', 'Error 404', "\n  error: '404', allRoles: true,"), ('500.html', 'Whoops', "\n  error: '500', allRoles: true,")]:
    n += write(f, t, '/' + f.replace('.html', ''), ALL, extra=extra)
print(n, 'stub files created;', len(pages), 'menu files in total')
