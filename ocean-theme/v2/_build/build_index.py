"""Builds ocean-theme/v2/index.html (clothing demo home page).
Reuses Demo 1's markup structure and class names so the shared CSS/JS work unchanged.
Long repeated blocks (country/language dropdowns, social icons, payment icons) are copied from v1."""
import re
V1 = open('/home/user/web-inquiry-projects/ocean-theme/v1/index.html').read().split('\n')
TPL = open(''+__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/index.tpl.html').read()

def line_with(s):
    for l in V1:
        if s in l:
            return l
    raise SystemExit('not found: ' + s)

top = line_with('<div class="announcement__right">')
dd_top = [l.strip() for l in V1 if l.strip().startswith('<div class="dropdown" data-dropdown>')][0]
dd_up = re.search(r'<div class="footer__loc">(.*)</div>$', line_with('<div class="footer__loc">').strip()).group(1)
socials = re.search(r'(<ul class="socials socials--v2".*</ul>)', line_with('socials socials--v2')).group(1)
payments = line_with('payments payments--icons').strip()

def U(pid, w, h=None, fp=None):
    u = 'https://images.unsplash.com/photo-%s?auto=format&amp;fit=crop&amp;w=%d' % (pid, w)
    if h: u += '&amp;h=%d' % h
    u += '&amp;q=78'
    if fp: u += '&amp;crop=focalpoint&amp;fp-x=%s&amp;fp-y=%s&amp;fp-z=%s' % fp
    return u

out = TPL.replace('{{DROPDOWNS}}', dd_top).replace('{{DROPDOWNS_UP}}', dd_up).replace('{{SOCIALS}}', socials).replace('{{PAYMENTS}}', payments)
out = re.sub(r'\{\{img:([\w-]+):(\d+)(?::(\d+))?(?::([\d.]+),([\d.]+),([\d.]+))?\}\}',
             lambda m: U(m.group(1), int(m.group(2)), int(m.group(3)) if m.group(3) else None, (m.group(4), m.group(5), m.group(6)) if m.group(4) else None), out)
assert '{{' not in out, out[out.index('{{') - 80: out.index('{{') + 80]
open('/home/user/web-inquiry-projects/ocean-theme/v2/index.html', 'w').write(out)
print('written', len(out))
