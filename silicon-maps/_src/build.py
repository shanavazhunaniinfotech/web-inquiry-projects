"""Builds the Silicon Maps region pages from one template.
Run:  python3 silicon-maps/_src/build.py   (needs jinja2)"""
import json, os, re
from jinja2 import Environment, FileSystemLoader
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
P = json.load(open(os.path.join(HERE, 'participants.json')))

PACKAGES = [
  dict(key='basic', name='Basic Profile', price=1995, lead='Get on the map', items=['Logo, URL & optional facility photo on the map', 'On every printed poster for the year', 'Interactive logo linking to your website']),
  dict(key='silver', name='Silver', price=2495, lead='Everything in Basic, plus', items=['50 large custom-imprinted poster calendars', 'Social media promotion (LinkedIn)']),
  dict(key='gold', name='Gold', price=3495, hero=True, lead='Everything in Silver, plus', items=['50 mini custom-imprinted poster calendars', 'Expanded Online Profile: story, photos, video, careers']),
  dict(key='platinum', name='Platinum', price=3995, lead='Everything in Gold, plus', items=['50 custom mouse pads', 'Multiple LinkedIn promotions', 'Promoted on our website & in email marketing']),
]
EVENTS = [('semicon_west.png', 'SEMICON West'), ('ipc_apex.jpg', 'IPC APEX EXPO'), ('ces.png', 'CES'), ('SXSW.png', 'SXSW'), ('mdmwest.png', 'MD&M West'), ('spie.png', 'SPIE'), ('electronica.jpg', 'electronica'), ('productronica-19.png', 'productronica')]

def spots(key):
    s = json.load(open(os.path.join(HERE, f'{key}-spots.json')))
    s = [x for x in s if x.get('name') != 'Douglas Engelbart']   # bio on the live site belongs to Chuck Thacker
    for x in s:
        if x.get('name') == 'David Packard': x['born'] = 'September 7, 1912, Pueblo, Colorado'
        if x.get('kind') == 'person': x['role'] = re.split(r'\s*Born:', x.get('role', ''))[0].strip()
    return s

REGIONS = {
 'silicon-desert': dict(
    key='sd', name='Silicon Desert', state='Arizona', state_possessive="Arizona's",
    coords='33.4484° N · 112.0740° W',
    h1="Put your company on <em>Arizona's</em> high-tech map.",
    hero_sub="The Silicon Desert Map &amp; Calendar is Arizona's who's who of technology, from start-ups to Fortune 100s. Your logo, your location and your company name, on office walls across the state for a whole year.",
    marquee=['Intel', 'Qualcomm', 'Microchip', 'ASML', 'Honeywell', 'Boeing', 'Lockheed Martin', 'Arizona State University', 'Avnet', 'Amkor', 'Accenture', 'IBM', 'FUJIFILM', 'RTX', 'Arizona Commerce Authority', 'The University of Arizona', 'Entegris', 'Materion'],
    why_title="Arizona's technology story, <em>on one wall.</em>",
    why_lead="The map showcases Arizona's semiconductor, hardware, software, AI, manufacturing and R&D companies, plus healthcare, med-tech and life sciences. It is the state's tech community on a single poster.",
    why_img='r/ipc-apex-expo-2019-tradeshow.jpg', why_img_alt='Silicon Maps posters handed out at IPC APEX Expo',
    why_print="Printed on thousands of posters and promotional pieces every year and handed out at major industry events, by direct mail and by the companies on the map. Proudly displayed in executive offices, conference rooms and reception areas.",
    poster_small='r/sd27-900.jpg', poster_full='r/sd27.jpg', map_small='r/sd-interactive-900.jpg', map_full='r/sd-interactive.jpg',
    imprint_box='top:77.7%;height:7.2%;left:12.2%;width:75.6%',
    imprints=[('imp-sd-wacom.jpg', 'Wacom Quartz'), ('imp-sd-lintec.jpg', 'LINTEC of America')],
    quotes=[
      dict(q='The Arizona Chamber of Commerce believes the Silicon Desert Map is <mark>an excellent marketing tool</mark> for companies doing business in the high tech industry, and helps all Arizona business by promoting our high tech region as an international hub of technology.', who='President & CEO', org='Arizona Chamber of Commerce'),
      dict(q='On the prospect side, we have repeatedly heard the comment that they <mark>“aspire” to be on the map.</mark> We are looking forward to next year’s Silicon Desert map!', who='Vice President, Southwest Region', org='Silicon Valley Bank'),
      dict(q='The content, color, and quality are unmatched. <mark>We enthusiastically reserve our order</mark> for next year.', who='Accounting Manager', org='Chemwest Systems, Inc.')],
    participants=P['sd_participants'], sponsors=[],
    pulse_title='Arizona tech pulse',
    news=[('Semiconductors · Chandler', 'Latest Arizona semiconductor headline appears here'), ('Aerospace · Tucson', 'Latest aerospace and defense headline appears here'), ('Life sciences · Phoenix', 'Latest Arizona bioscience headline appears here')],
    jobs=[('Intel', 'intel.com', 'Chandler'), ('Microchip Technology', 'microchip.com', 'Chandler'), ('Honeywell Aerospace', 'honeywell.com', 'Phoenix'), ('Arizona State University', 'asu.edu', 'Tempe')],
    photos=[('r/ipc-apex-expo-2019-tradeshow.jpg', 'IPC APEX Expo'), ('r/bio-international-convention.jpg', 'BIO International Convention')],
    buy_img='r/sd27-900.jpg', buy_price=25, poster_size='20″ × 29″', buy_text='The 20″ × 29″ poster with the 2027 year-at-a-glance calendar: a favorite for Arizona offices, lobbies and classrooms.',
    faq_who='Thousands of posters go out every year at major industry events, by direct mail and through the companies on the map: executives, engineers, researchers, universities, economic development leaders and government. Sponsors also hand them to their own customers and staff.',
    final_title="Your neighbors are on Arizona's map. <em>Is your company?</em>",
    others=[('Silicon Valley', '../silicon-valley/'), ('Silicon Hills', None), ('Lone Star Tech', None)],
    theme=dict(region='#c2662d', region2='#e9a64c', soft='#f7e4d0', ink='#1c110b', ink2='#2d1b11', paper='#f8f2ea', paper2='#efe4d4', glow='rgba(236,138,58,.5)'),
    ridge='M0 320 L0 210 L90 206 L110 170 L210 168 L230 206 L330 214 L380 196 L430 150 L470 148 L500 120 L540 122 L560 150 L600 152 L640 196 L760 208 L820 186 L860 140 L930 136 L950 172 L1030 176 L1080 204 L1180 210 L1220 182 L1260 180 L1290 150 L1350 146 L1370 186 L1440 196 L1440 320 Z',
    demo_name='Silicon Maps', demo_photos=['sd-silver.jpg', 'sd-plat.jpg', 'sd-ad.jpg'], has_people=False,
 ),
 'silicon-valley': dict(
    key='sv', name='Silicon Valley', state='Northern California', state_possessive="Silicon Valley's",
    coords='37.3875° N · 122.0575° W',
    h1="Put your company on <em>Silicon Valley's</em> map.",
    hero_sub="Since 1989 the Silicon Valley Map &amp; Calendar has been the industry's who's who: 200+ innovators, from first-product start-ups to Fortune 100s, on office walls around the world for the whole year.",
    marquee=['Apple', 'Google', 'Intel', 'NVIDIA', 'AMD', 'Cisco', 'Applied Materials', 'Adobe', 'Oracle', 'Tesla', 'Stanford University', 'Sanmina', 'Supermicro', 'Lam Research', 'KLA', 'Meta', 'Microsoft', 'Salesforce'],
    why_title="Silicon Valley's story, <em>on one wall.</em>",
    why_lead="The map supports Northern California's high-tech industry while promoting regional, national and global brands, from companies developing their first product to Fortune 100 multinationals.",
    why_img='d-sjc-airport.jpg', why_img_alt='The Silicon Valley map on display at San José International Airport',
    why_print='Thousands of prints are published every year and distributed worldwide through trade shows, direct mail and participating companies, plus large backlit displays at SFO and San José airports.',
    poster_small='sv27-900.jpg', poster_full='sv27-preview.jpg', map_small='r/sv-interactive-900.jpg', map_full='r/sv-interactive.jpg',
    imprint_box='top:78.3%;height:7%;left:11.4%;width:77.2%',
    imprints=[('imp-sv-amkor.jpg', 'Amkor Technology'), ('imp-sv-molex.jpg', 'Molex'), ('imp-sv-nxp.jpg', 'NXP'), ('imp-sv-nasa.jpg', 'NASA Research Park'), ('imp-sv-guzik.jpg', 'Guzik'), ('imp-sv-tokyoelectron.jpg', 'Tokyo Electron')],
    quotes=[
      dict(q='Of all the other advertising options available, we find your Technology Map to be <mark>a most cost effective way to gain visibility</mark> as a High Tech leader in the Silicon Valley.', who='Project Director', org='CIENA Corporation'),
      dict(q='We enjoy the high quality, distribution, longevity, and the very valuable <mark>“cost per impression”</mark> the Map gives our company.', who='Marketing Communications Specialist', org='Spectra-Physics Distribution'),
      dict(q='We have been sending these maps to our customers worldwide <mark>for the last 8 years.</mark> We have received many compliments about the quality and the unique design.', who='Purchasing Manager', org='JEM America Corp.')],
    participants=P['sv_participants'], sponsors=P['sv_sponsors'],
    pulse_title='Silicon Valley tech pulse',
    news=[('AI · San Francisco', 'Latest Bay Area AI headline appears here'), ('Semiconductors · Santa Clara', 'Latest chip industry headline appears here'), ('Start-ups · Palo Alto', 'Latest funding and launch headline appears here')],
    jobs=[('NVIDIA', 'nvidia.com', 'Santa Clara'), ('Apple', 'apple.com', 'Cupertino'), ('Applied Materials', 'appliedmaterials.com', 'Santa Clara'), ('Stanford University', 'stanford.edu', 'Stanford')],
    photos=[('d-times-square.jpg', 'Times Square, New York'), ('d-smithsonian.jpg', 'Smithsonian Institution')],
    buy_img='sv27-900.jpg', buy_price=25, poster_size='24″ × 36″', buy_text='The 24″ × 36″ poster with the 2027 calendar. Also available: the 150-piece Silicon Valley puzzle ($29) and mouse pad ($16).',
    faq_who='Thousands of prints go out every year through trade shows, direct mail and participating companies: CEOs, VCs, engineers, researchers, universities and government. Sponsors also hand them to their own customers and staff, and the map appears on backlit displays at SFO and San José airports.',
    final_title="Your competitors are on Silicon Valley's map. <em>Is your company?</em>",
    others=[('Silicon Desert', '../silicon-desert/'), ('Silicon Forest', None), ('Tech Coast', None)],
    theme=dict(region='#2c7cc0', region2='#5bb4dc', soft='#dcebf7', ink='#09192a', ink2='#0f2539', paper='#f4f6f8', paper2='#e6ecf2', glow='rgba(72,152,222,.5)'),
    ridge='M0 320 L0 214 C120 190 200 170 300 178 C420 188 470 150 560 140 C660 130 720 176 820 184 C900 190 960 150 1060 138 C1160 126 1220 170 1300 176 C1370 182 1410 170 1440 164 L1440 320 Z',
    demo_name='Zollner', demo_photos=None, has_people=True,
 ),
}

# ---------- v2 additions (Mike's Dec 4 feedback) ----------
# Dec 6: no unconfirmed numbers until Mike sends real stats
REACH = [('Thousands', 'of maps distributed annually'), ('Millions', 'of potential views every year, in print and online'), ('365', 'days on the wall with a full-year calendar'), ('Worldwide', 'through trade shows, direct mail and the companies on the map')]
import sys
sys.path.insert(0, HERE)
from directory import T, ALIASES, EXTRA, INDUSTRIES
LOGOS = json.load(open(os.path.join(HERE, 'logos.json')))
MARQUEE = {
  'sd': ['Intel', 'Qualcomm', 'Honeywell', 'Arizona State University', 'Microchip Technology', 'ASML', 'Avnet', 'Lockheed Martin', 'Accenture',
         'General Dynamics', 'Amazon', 'RTX', 'Entegris', 'Materion', 'Wacom Quartz', 'LINTEC of America', 'Arrow Electronics', 'Air Liquide',
         'IBM', 'FUJIFILM', 'Isola', 'HonorHealth', 'Arizona Commerce Authority', 'ASM', 'Benchmark Electronics', 'Prototron Circuits', 'UA Tech Park', 'Axway'],
  'sv': ['Google', 'Apple', 'NVIDIA', 'Intel', 'AMD', 'Microsoft', 'Meta', 'Cisco', 'Applied Materials', 'KLA', 'Adobe', 'Cadence', 'Workday',
         'Seagate', 'Netflix', 'eBay', 'ASUS', 'Avnet', 'FUJIFILM', 'Fujitsu', 'Dropbox', 'Yahoo', 'Coherent', 'Amkor Technology', 'SMTC', 'Denka',
         'Guzik', 'ISE Labs', 'Alpha & Omega Semiconductor', 'ITOCHU Techno-Solutions America'],
}
LINKEDIN = {'company': 'https://www.linkedin.com/company/silicon-maps-inc-',
            'sd': 'https://www.linkedin.com/showcase/silicon-desert-map/', 'sv': 'https://www.linkedin.com/showcase/silicon-valley-map/'}
SKIP_DIR = {'LinkedIn', 'Silicon Desert on LinkedIn', 'Silicon Valley on LinkedIn'}

def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())

def directory(key, sp, participants):
    comp = {}
    for i, s in enumerate(sp):
        n = s.get('name')
        if not n or s.get('kind') == 'person' or n in SKIP_DIR: continue
        c = comp.setdefault(n, dict(name=n, url=s.get('url', ''), domain=s.get('domain', ''), logo=LOGOS.get(key, {}).get(n), spot=i, profile=False))
        if s.get('kind') == 'expanded': c['profile'] = True; c['spot'] = i
    names = {norm(n): n for n in comp}
    for p in participants:
        n = ALIASES.get(p, p)
        k = norm(n)
        hit = names.get(k) or next((names[x] for x in names if len(k) > 3 and len(x) > 3 and (k.startswith(x) or x.startswith(k))), None)
        if hit or n in SKIP_DIR: continue
        comp[n] = dict(name=n, url='', domain='', logo=None, spot=None, profile=False); names[k] = n
    out = []
    for c in comp.values():
        ind, kw = T.get(c['name']) or EXTRA.get(c['name']) or ('', '')
        c['ind'] = ind; c['tags'] = [t.strip() for t in kw.split(',') if t.strip()][:4]
        out.append(c)
    out.sort(key=lambda c: (not c['profile'], c['logo'] is None, c['name'].lower()))
    used = [i for i in INDUSTRIES if any(c['ind'] == i for c in out)]
    return out, used

REGIONS['silicon-desert'].update(
    title_sub="Arizona's technology community, on one map. The 2027 edition is hanging in offices, lobbies and boardrooms across the state and beyond, seen every day for a full year.",
    reach=REACH,
    pulse_h2="Learn About Arizona's Growing Technology Sector",
    about_short="The Silicon Desert Map &amp; Calendar is an illustrated map of Arizona's technology community. It shows where the state's technology companies are, from start-ups to Fortune 100 multinationals, universities, trade groups and non-profits, on one poster with a 12-month calendar.",
    about_industries="Semiconductors, hardware, software, emerging technologies, IT, IoT, AI, manufacturing, research and development, and their supply chains. The map also covers healthcare, med tech, life sciences and pharmaceuticals.",
    about_dist="The map is printed on thousands of posters and promotional pieces (mouse pads, greeting cards and postcards) every year. It is handed out to industry professionals at major industry events, sent by direct mail, and shared by the companies on the map with their customers and staff.",
    about_use="It hangs in executive offices, conference rooms, reception areas and work areas for the whole year. Companies use it as a corporate gift, at trade events, in recruiting and to show they are part of Arizona's technology story.",
    reach_lead="A Silicon Desert poster isn't seen once and thrown away. It hangs in executive offices, reception areas, conference rooms and work areas for a whole year. Every day, everyone who walks past sees every company on it.",
    learn=[('Explainer', "Who's who in Arizona's semiconductor supply chain", 'From fabs to materials, equipment and packaging: how the companies on the map work together.'),
           ('Guide', 'Reading the Silicon Desert map', 'How companies are placed, what the regions show, and how to find suppliers near you.'),
           ('Careers', 'Arizona tech careers and training', 'Programs at Arizona State University, the University of Arizona and community colleges.')],
    news_from=['Intel', 'Microchip Technology', 'ASML', 'Honeywell'],
    dir_examples='“lithography”, “PCB”, “aerospace”, “healthcare”',
)
REGIONS['silicon-valley'].update(
    title_sub="The industry's who's who since 1989. The 2027 edition is hanging in offices, lobbies and boardrooms around the world, seen every day for a full year.",
    reach=REACH,
    pulse_h2="Learn About Silicon Valley's Technology Industry",
    about_short="The Silicon Valley Map &amp; Calendar has been the industry's who's who since 1989. It is an illustrated map of Northern California's high-tech companies, from companies building their first product to Fortune 100 multinationals, on one poster with a 12-month calendar.",
    about_industries="Semiconductors, hardware, software, AI, cloud, networking, equipment and materials, plus the universities, research parks and organizations that support them. Most of the world's top 20 technology companies are on the map, alongside emerging and midsize firms.",
    about_dist="Prints are published every year and sent to industry professionals worldwide through trade shows, direct mail and participating companies. Large backlit signs featuring the map have been displayed at San Francisco (SFO) and San José (SJC) international airports.",
    about_use="It hangs in executive offices, lobbies, boardrooms, labs and work areas all year. Sales, marketing, communications and HR teams use it as a gift for customers and staff, at trade shows and in recruiting.",
    reach_lead="A Silicon Valley poster isn't seen once and thrown away. It hangs in executive offices, lobbies, boardrooms and labs for a whole year, and on backlit displays at SFO and San José airports. Every day, everyone who walks past sees every company on it.",
    learn=[('Explainer', 'How a chip goes from design to wafer to product', 'Follow the path through companies on the map: design software, equipment, fabs and packaging.'),
           ('History', 'The pioneers on the map', 'Hewlett, Packard, Shockley, Jobs and more: the people behind the valley, with bios and videos on the interactive map.'),
           ('Guide', 'Finding partners in Silicon Valley', 'Use the directory to search suppliers and partners by industry, product or capability.')],
    news_from=['NVIDIA', 'Applied Materials', 'Sanmina', 'Supermicro'],
    dir_examples='“GPUs”, “EDA”, “PCB”, “cloud”, “lasers”',
)

env = Environment(loader=FileSystemLoader(HERE), autoescape=False)
tpl = env.get_template('region.html.j2')
for folder, r in REGIONS.items():
    sp = spots(r['key'])
    key = r['key']
    r['linkedin'] = LINKEDIN[key]; r['linkedin_co'] = LINKEDIN['company']
    dirl, inds = directory(key, sp, r['participants'])
    urls = {c['name']: c['url'] for c in dirl}
    r['marquee_logos'] = [(n, LOGOS[key][n], urls.get(n, '')) for n in MARQUEE[key] if n in LOGOS[key]]
    r['dir_count'] = len(dirl); r['industries'] = inds
    r['news_logos'] = [(n, LOGOS[key].get(n), next((c['url'] for c in dirl if c['name'] == n), '')) for n in r['news_from']]
    di = next(i for i, x in enumerate(sp) if x.get('name') == r['demo_name'] and x.get('kind') == 'expanded')
    if r['demo_photos']: sp[di]['photos'] = r['demo_photos']
    demo = dict(sp[di]); demo['key'] = di
    r['demo'] = demo
    js = dict(key=r['key'], name=r['name'], spots=sp, mapFull='../images/' + r['map_full'], posterFull='../images/' + r['poster_full'],
              imprints=[i[1] for i in r['imprints']], hasPeople=r['has_people'], dir=dirl, logos=LOGOS[key])
    os.makedirs(os.path.join(ROOT, folder), exist_ok=True)
    html = tpl.render(r=r, packages=PACKAGES, events=EVENTS, js=json.dumps(js, ensure_ascii=False).replace('</', '<\\/'))
    open(os.path.join(ROOT, folder, 'index.html'), 'w').write(html)
    print('built', folder, len(sp), 'spots, demo', r['demo']['name'], r['demo']['adspace'])

# ---------- Home page ----------
ALL = {}
for folder, r in REGIONS.items():
    for c in directory(r['key'], spots(r['key']), r['participants'])[0]:
        ALL.setdefault(c['name'], dict(n=c['name'], i=c['ind'], t=c['tags'], l=c['logo'], r=[]))['r'].append([r['name'], '../' + folder + '/'])
HOME_EVENTS = [('semicon_west.png', 'SEMICON West'), ('semicon-europe.png', 'SEMICON Europa'), ('ipc_apex.png', 'IPC APEX EXPO'), ('ces.png', 'CES'), ('SXSW.png', 'SXSW'), ('mdmwest.png', 'MD&M West'), ('spie.png', 'SPIE'), ('electronica.png', 'electronica')]
HOME_REGIONS = [
  # name, category, area, poster image, page url
  ('Silicon Valley', 'tech', 'Northern California', 'sv27-900.jpg', '../silicon-valley/'),
  ('Silicon Desert', 'tech', 'Arizona', 'r/sd27-900.jpg', '../silicon-desert/'),
  ('Silicon Hills', 'tech', 'Austin, Texas', 'p27/sh.jpg', None),
  ('Silicon Forest', 'tech', 'Oregon', 'p27/sf.jpg', None),
  ('DFW Technoplex', 'tech', 'Dallas–Fort Worth', 'p27/dfw.jpg', None),
  ('Tech Coast', 'tech', 'Southern California', 'p27/tc.jpg', None),
  ('East Coast Tech', 'tech', 'U.S. East Coast', 'p27/ect.jpg', None),
  ('Tech Triangle', 'tech', 'North Carolina', 'p27/tt.jpg', None),
  ('Lone Star Tech', 'tech', 'Texas', 'poster-soon.svg', None),
  ('New York Photonics', 'tech', 'New York', 'poster-soon.svg', None),
  ('South Florida Tech Gateway', 'tech', 'South Florida', 'poster-soon.svg', None),
  ('Silicon Europe', 'tech', 'Europe', 'p27/se.jpg', None),
  ('Techno Tokyo', 'tech', 'Japan', 'p27/ttkyo.jpg', None),
  ('Málaga', 'tech', 'Spain', 'poster-soon.svg', None),
  ('Silicon World', 'tech', 'Global', 'p27/sw.jpg', None),
  ('Bioscience West', 'bio', 'Western U.S.', 'p27/bw.jpg', None),
  ('Bioscience East', 'bio', 'Eastern U.S.', 'p27/be.jpg', None),
  ('Bioscience Midwest', 'bio', 'Midwest', 'p27/bmw.jpg', None),
  ('BIO Triangle', 'bio', 'North Carolina', 'p27/bt.jpg', None),
  ('BIO Europe', 'bio', 'Europe', 'p27/bioe.jpg', None),
  ('Global BIO', 'bio', 'Global', 'p27/gb.jpg', None),
]
ICON = lambda d: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'
PROMO = [
  dict(name='Apparel', short='apparel', text='T-shirts, polos, jackets and caps with your logo, for events and teams.', icon=ICON('<path d="M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 01-8 0z"/>')),
  dict(name='Drinkware', short='drinkware', text='Mugs, tumblers and bottles that stay on desks and in labs.', icon=ICON('<path d="M6 3h12l-1.5 17a1 1 0 01-1 1h-7a1 1 0 01-1-1z"/><path d="M6.5 8h11"/>')),
  dict(name='Tech accessories', short='tech accessories', text='Mouse pads, chargers, USB drives and desk gadgets.', icon=ICON('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>')),
  dict(name='Trade show giveaways', short='giveaways', text='Pens, bags, lanyards and more to hand out at your booth.', icon=ICON('<path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7S10.5 3 8 3a2 2 0 000 4h4zm0 0s1.5-4 4-4a2 2 0 010 4h-4z"/>')),
  dict(name='Office & desk', short='office items', text='Notebooks, calendars and desk items for onboarding kits.', icon=ICON('<path d="M4 4h12a4 4 0 014 4v12H8a4 4 0 01-4-4z"/><path d="M8 8h8M8 12h8M8 16h5"/>')),
  dict(name='Custom maps & posters', short='custom maps', text='Custom-imprinted posters and maps made for your company.', icon=ICON('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>')),
]
sv, sd = REGIONS['silicon-valley'], REGIONS['silicon-desert']
strip = []
for a, b in zip(sv['marquee_logos'], sd['marquee_logos']): strip += [a, b]
home = dict(
  regions=[dict(name=n, cat=c, area=a, img=i, url=u) for n, c, a, i, u in HOME_REGIONS],
  strip=strip[:36], reach=REACH, events=HOME_EVENTS, linkedin=LINKEDIN['company'],
  quotes=[sv['quotes'][0], sd['quotes'][0], sv['quotes'][2]],
  dir_try=['Semiconductors', 'Aerospace', 'Lasers', 'PCB', 'Software', 'Healthcare'],
  learn=[sv['learn'][0] + ('../silicon-valley/#learn', 'Silicon Valley'), sd['learn'][0] + ('../silicon-desert/#learn', 'Silicon Desert'), sv['learn'][1] + ('../silicon-valley/#learn', 'Silicon Valley')],
  products=[dict(name='Silicon Valley Map & Calendar 2027', k='24″ × 36″ poster', price=25, img='sv27-900.jpg', url='../silicon-valley/#buy'),
            dict(name='Silicon Desert Map & Calendar 2027', k='20″ × 29″ poster', price=25, img='r/sd27-900.jpg', url='../silicon-desert/#buy'),
            dict(name='Silicon Valley 150-piece puzzle', k='Gift · 11″ × 17″', price=29, img='p-puzzle.jpg', url='../silicon-valley/#buy'),
            dict(name='Silicon Valley mouse pad', k='Gift', price=16, img='p-silicon-valley.jpg', url='../silicon-valley/#buy')],
  promo=PROMO, wide=['p-silicon-world.jpg', 'p-global-bio.jpg'],
)
SIZES = {'Silicon Valley': '24″ × 36″', 'Tech Triangle': '29″ × 20″', 'Silicon World': '29″ × 20″'}  # all other 2027 posters: 20″ × 29″ (store, Dec 2026)
HAS27 = {'Lone Star Tech', 'New York Photonics', 'South Florida Tech Gateway', 'Málaga'}  # no 2027 poster in the store
home['js'] = json.dumps(dict(dir=sorted(ALL.values(), key=lambda c: (c['l'] is None, c['n'].lower())),
    maps=[dict(n=m['name'], c=m['cat'], a=m['area'], img=m['img'], u=m['url'], size='' if m['name'] in HAS27 else SIZES.get(m['name'], '20″ × 29″')) for m in home['regions']]), ensure_ascii=False).replace('</', '<\\/')
os.makedirs(os.path.join(ROOT, 'home'), exist_ok=True)
open(os.path.join(ROOT, 'home', 'index.html'), 'w').write(env.get_template('home.html.j2').render(**home))
os.makedirs(os.path.join(ROOT, 'promotional-products'), exist_ok=True)
open(os.path.join(ROOT, 'promotional-products', 'index.html'), 'w').write(env.get_template('promo.html.j2').render(**home))
print('built home + promotional-products,', len(ALL), 'companies in search')
