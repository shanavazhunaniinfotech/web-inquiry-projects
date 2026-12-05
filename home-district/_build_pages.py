#!/usr/bin/env python3
"""Builds the inner pages for both design versions from one set of content.
Version 1 -> /home-district/<page>/index.html   Version 2 -> /home-district/b/<page>/index.html
Run: python3 home-district/_build_pages.py"""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
SPRITE = re.search(r'<svg width="0" height="0".*?</defs>\s*</svg>', open(os.path.join(HERE, 'index.html')).read(), re.S).group(0)

FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23fff'/%3E%3Cpath d='M18 14v36M18 34c0-6 4-10 10-10s10 4 10 10v16' stroke='%23777' stroke-width='5' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='46' cy='42' r='6' fill='none' stroke='%230A0A0A' stroke-width='5'/%3E%3C/svg%3E"
STARS = '<span class="stars">' + '<svg><use href="#i-star"/></svg>' * 5 + '</span>'

FAB = [('Oat linen', '#E3DCCF', 'Performance linen', 0), ('Mist bouclé', '#C9C3B8', 'Soft bouclé', 350), ('Stone weave', '#8F8A82', 'Easy-clean weave', 0), ('Olive velvet', '#5E6256', 'Performance velvet', 450),
       ('Forest velvet', '#2F4A42', 'Performance velvet', 450), ('Cognac leather', '#8A5A3C', 'Full-grain leather', 1800), ('Charcoal weave', '#3A3936', 'Easy-clean weave', 0), ('Sky bouclé', '#86A6C9', 'Soft bouclé', 350)]

def head_block(kicker, title, text='', extra=''):
    return f'<header class="pg-head" data-rv><p class="kicker">{kicker}</p><h1 class="ttl ttl--xl">{title}</h1>' + (f'<p class="lede">{text}</p>' if text else '') + extra + '</header>'

def faq(items, cls='acc'):
    return f'<div class="{cls}">' + ''.join(f'<details{" open" if i == 0 else ""} data-cat="{c}"><summary>{q}<i></i></summary><p>{a}</p></details>' for i, (c, q, a) in enumerate(items)) + '</div>'

VISIT_FORM = '''<form class="steps" data-visit-form novalidate>
  <ol class="steps__tabs" aria-label="Booking progress"><li class="is-active" data-tab="1">Rooms</li><li data-tab="2">Date</li><li data-tab="3">Details</li></ol>
  <div class="steps__bar" aria-hidden="true"><span data-step-bar></span></div>
  <p class="visit-design" data-visit-design hidden>Your design: <b></b></p>
  <div class="steps__panel is-active" data-panel-step="1"><p class="steps__q">What are you furnishing?</p><div class="tiles">
    <label><input type="checkbox" name="room" value="Living room"><span><svg><use href="#i-living"/></svg>Living room</span></label>
    <label><input type="checkbox" name="room" value="Dining"><span><svg><use href="#i-dining"/></svg>Dining</span></label>
    <label><input type="checkbox" name="room" value="Bedroom"><span><svg><use href="#i-bed"/></svg>Bedroom</span></label>
    <label><input type="checkbox" name="room" value="Whole home"><span><svg><use href="#i-wholehome"/></svg>Whole home</span></label></div></div>
  <div class="steps__panel" data-panel-step="2"><p class="steps__q">Where and when?</p>
    <div class="chips" role="radiogroup" aria-label="Emirate"><label><input type="radio" name="emirate" value="Dubai" checked><span>Dubai</span></label><label><input type="radio" name="emirate" value="Abu Dhabi"><span>Abu Dhabi</span></label><label><input type="radio" name="emirate" value="Sharjah"><span>Sharjah</span></label><label><input type="radio" name="emirate" value="Other Emirate"><span>Other</span></label></div>
    <div class="dates" data-dates role="radiogroup" aria-label="Preferred date"></div>
    <div class="chips chips--sm" role="radiogroup" aria-label="Time of day"><label><input type="radio" name="slot" value="Morning" checked><span>Morning</span></label><label><input type="radio" name="slot" value="Afternoon"><span>Afternoon</span></label><label><input type="radio" name="slot" value="Evening"><span>Evening</span></label></div></div>
  <div class="steps__panel" data-panel-step="3"><p class="steps__q">Who should we ask for?</p>
    <div class="field"><label for="v-name">Your name</label><input id="v-name" name="name" autocomplete="name" placeholder="Full name"></div>
    <div class="field"><label for="v-phone">Mobile (WhatsApp)</label><div class="phone"><span>+971</span><input id="v-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="50 123 4567"></div></div></div>
  <div class="steps__panel steps__done" data-panel-step="4"><svg><use href="#i-check"/></svg><p class="steps__q">Your visit is requested.</p><p class="muted" data-visit-msg></p></div>
  <div class="steps__foot" data-steps-foot><button class="link-btn" type="button" data-step-back hidden>Back</button><button class="btn btn--dark" type="button" data-step-next>Continue</button></div>
</form>'''

SOFA_SVG = '''<div class="sofa-stage" aria-hidden="true"><svg class="sofa" viewBox="0 0 640 330" data-sofa>
  <defs><linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
  <radialGradient id="floor" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="320" cy="292" rx="290" ry="14" fill="url(#floor)" data-s="floor"/>
  <g class="sofa__legs"><path data-s="leg0"/><path data-s="leg1"/><path data-s="leg2"/><path data-s="leg3"/></g>
  <g class="sofa__fab"><rect data-s="back"/><rect data-s="bc0"/><rect data-s="bc1"/><rect data-s="bc2"/><rect data-s="bc3"/><rect data-s="base"/><rect data-s="sc0"/><rect data-s="sc1"/><rect data-s="sc2"/><rect data-s="sc3"/><rect data-s="armL"/><rect data-s="armR"/></g>
  <g class="sofa__shade"><rect data-s="backS"/><rect data-s="armLS"/><rect data-s="armRS"/></g>
  <g class="sofa__dim"><line data-s="dimL" y1="318" y2="318"/><line data-s="tickL" y1="312" y2="324"/><line data-s="tickR" y1="312" y2="324"/></g>
</svg><span class="sofa-stage__dim" data-dim-label>220 cm</span></div>'''

CONFIG = '''<form class="config pg-config" data-builder>
  <fieldset><legend>Design</legend><div class="seg"><label><input type="radio" name="model" value="Coast" data-base="4290" checked><span>Coast<small>Rounded arms</small></span></label><label><input type="radio" name="model" value="Mara" data-base="5490"><span>Mara<small>Low &amp; modular</small></span></label></div></fieldset>
  <fieldset><legend>Width</legend><div class="seg seg--4"><label><input type="radio" name="size" value="180 cm" data-mult="0.9" data-w="330" data-n="2"><span>180</span></label><label><input type="radio" name="size" value="220 cm" data-mult="1" data-w="430" data-n="3" checked><span>220</span></label><label><input type="radio" name="size" value="260 cm" data-mult="1.18" data-w="510" data-n="3"><span>260</span></label><label><input type="radio" name="size" value="300 cm" data-mult="1.34" data-w="580" data-n="4"><span>300</span></label></div></fieldset>
  <fieldset><legend>Fabric <em data-fabric-name>Oat linen</em></legend><div class="fabrics">''' + ''.join(f'<label style="--c:{c}"><input type="radio" name="fabric" value="{n}" data-add="{a}"{" checked" if i == 0 else ""}><span class="sr">{n}</span></label>' for i, (n, c, t, a) in enumerate(FAB[:7])) + '''</div></fieldset>
  <fieldset><legend>Legs</legend><div class="seg"><label><input type="radio" name="legs" value="Natural oak" data-leg="#B8916A" data-add="0" checked><span>Natural oak</span></label><label><input type="radio" name="legs" value="Black ash" data-leg="#1a1a1a" data-add="150"><span>Black ash</span></label></div></fieldset>
  <div class="config__out"><div><span class="config__label">Your price</span><strong class="config__price" data-build-price>AED 4,290</strong><span class="config__sum" data-build-sum></span></div>
  <div class="config__btns"><button class="btn btn--dark" type="button" data-build-add>Add to cart</button></div></div>
  <a class="link-btn" href="{R}home-visit/" data-build-visit>Prefer to talk it through? Book a free home visit with this design</a>
</form>'''

PROMISE = '''<section class="pg-sec pg-sec--tight"><div class="wrap"><ul class="pg-promise" data-rv>
  <li><svg><use href="#i-truck"/></svg><strong>Free delivery &amp; assembly</strong><span>To any room, in all 7 Emirates</span></li>
  <li><svg><use href="#i-card"/></svg><strong>Pay in 4, interest-free</strong><span>With tabby or tamara</span></li>
  <li><svg><use href="#i-return"/></svg><strong>30-day home trial</strong><span>Not right? We collect it</span></li>
  <li><svg><use href="#i-shield"/></svg><strong>5-year guarantee</strong><span>On every frame</span></li></ul></div></section>'''

CTA_VISIT = '''<section class="pg-sec"><div class="wrap"><div class="pg-cta" data-rv><img src="{I}v2-beige.jpg" alt="" loading="lazy"><div class="pg-cta__body">
  <p class="kicker kicker--light">Free home visit</p><h2 class="ttl ttl--light"><span class="g">Not sure what fits?</span> We&rsquo;ll come to you.</h2>
  <p>A stylist measures your space and brings real fabrics. Free, with no obligation.</p><a class="btn btn--light" href="{R}home-visit/">Book a free home visit</a></div></div></div></section>'''

PAGES = {}

# ---------------------------------------------------------------- SHOP
PAGES['collection'] = dict(page='collection', title='Shop all furniture', desc='Shop modern sofas, chairs, tables and lighting from Home District.', body=f'''
<section class="pg-hero pg-hero--img"><img src="{{I}}v2-living.jpg" alt="A calm living room with a grey sofa" fetchpriority="high"><div class="wrap pg-hero__body" data-rv>
  <p class="kicker kicker--light">Shop</p><h1 class="ttl ttl--xl ttl--light"><span class="g">Everything you need</span> for a calm home.</h1></div></section>
<section class="pg-sec pg-sec--first"><div class="wrap">
  <div class="coll-bar">
    <div class="coll-cats" role="group" aria-label="Category"><button type="button" data-cat="all">All</button><button type="button" data-cat="sofas">Sofas</button><button type="button" data-cat="chairs">Chairs</button><button type="button" data-cat="tables">Tables &amp; storage</button><button type="button" data-cat="lighting">Lighting</button></div>
    <div class="coll-right"><span class="muted small" data-coll-count></span><label class="sr" for="sort">Sort</label><select id="sort" class="coll-sort" data-coll-sort><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rated">Top rated</option></select></div>
  </div>
  <h2 class="coll-title" data-coll-title>All furniture</h2>
  <div class="coll-grid" data-coll-grid></div>
</div></section>
{PROMISE}''')

# ---------------------------------------------------------------- TAILOR-MADE
PAGES['tailor-made'] = dict(page='tailor', title='Tailor-made sofas', desc='Design your own sofa: choose the shape, width, fabric and legs and see the price instantly.', body=f'''
<section class="pg-split"><div class="wrap pg-split__grid">
  <div class="pg-split__text" data-rv><p class="kicker">Tailor-made</p><h1 class="ttl ttl--xl"><span class="g">Made to your measure,</span> not ours.</h1>
  <p class="lede">Every sofa can be made in your width, fabric and finish. Design it below and see the price straight away.</p>
  <a class="btn btn--dark" href="#build">Design your sofa</a></div>
  <figure class="pg-split__img" data-rv><img src="{{I}}texture.jpg" alt="A soft grey upholstered chair with cushions" fetchpriority="high"></figure></div></section>
<section class="pg-sec"><div class="wrap"><ul class="pg-steps" data-rv>
  <li><svg><use href="#i-living"/></svg><h3>Pick your design</h3><p>Rounded Coast or low, modular Mara.</p></li>
  <li><svg><use href="#i-swatch"/></svg><h3>Choose size &amp; fabric</h3><p>Any width, 24 fabrics, oak or black legs.</p></li>
  <li><svg><use href="#i-truck"/></svg><h3>Made in 6–8 weeks</h3><p>Delivered and assembled free, anywhere in the UAE.</p></li></ul></div></section>
<section class="pg-sec pg-band" id="build"><div class="wrap"><div class="pg-builder" data-rv>
  <div class="pg-builder__stage"><p class="kicker">Design your sofa</p><h2 class="ttl"><span class="g">Watch it change</span> as you choose.</h2>{SOFA_SVG}</div>
  {CONFIG}</div></div></section>
<section class="pg-sec"><div class="wrap"><header class="pg-row" data-rv><div><p class="kicker">Fabric library</p><h2 class="ttl"><span class="g">Feel it</span> before you buy.</h2></div><button class="btn btn--line" type="button" data-open="swatches">Order free swatches</button></header>
  <div class="fab-lib">''' + ''.join(f'<button class="fab-lib__i" type="button" data-fab-tile="{n}" data-rv><i style="--c:{c}"></i><strong>{n}</strong><span>{t}{" · +AED " + str(a) if a else ""}</span></button>' for n, c, t, a in FAB) + f'''</div></div></section>
<section class="pg-sec"><div class="wrap pg-two"><div data-rv><p class="kicker">Good to know</p><h2 class="ttl"><span class="g">Tailor-made,</span> answered.</h2></div>
''' + faq([('t', 'How long does a tailor-made sofa take?', 'Six to eight weeks from order. We keep you updated on WhatsApp, then deliver and assemble it free.'), ('t', 'Can I return a tailor-made piece?', 'Because it is made just for you, tailor-made pieces cannot be returned. That is why swatches and home visits are free.'), ('t', 'Can you make a size that isn’t listed?', 'Yes. Choose the closest width and book a free home visit. We measure your space and confirm the exact size.')]) + f'''</div></section>
{CTA_VISIT}''')

# ---------------------------------------------------------------- HOME VISIT
PAGES['home-visit'] = dict(page='visit', title='Book a free home visit', desc='A Home District stylist measures your space and brings real fabrics. Free across the UAE.', body=f'''
<section class="pg-split pg-split--visit"><div class="wrap pg-split__grid">
  <div class="pg-split__text" data-rv><p class="kicker">Free home visit</p><h1 class="ttl ttl--xl"><span class="g">Not sure what fits?</span> We&rsquo;ll come to you.</h1>
  <p class="lede">A stylist visits your home, measures your space and brings real fabrics and finishes. Free across Dubai, Abu Dhabi and Sharjah.</p>
  <ul class="pg-perks"><li><b>45 min</b><span>at your home</span></li><li><b>48 hrs</b><span>room plan &amp; quote</span></li><li><b>AED 0</b><span>no obligation</span></li></ul>
  <div class="pg-stylist"><img src="{{I}}founder2.jpg" alt=""><div><strong>Sara M. · Senior stylist</strong><span>300+ homes styled across the UAE</span></div>{STARS}</div></div>
  <div class="pg-book" id="book" data-rv>{VISIT_FORM}</div></div></section>
<section class="pg-sec pg-band"><div class="wrap"><header class="pg-head pg-head--center" data-rv><p class="kicker">How it works</p><h2 class="ttl"><span class="g">Three easy steps,</span> zero pressure.</h2></header>
<ul class="pg-steps" data-rv>
  <li><svg><use href="#i-cal"/></svg><h3>Pick a time</h3><p>Choose a day and time that suits you. We confirm on WhatsApp.</p></li>
  <li><svg><use href="#i-ruler"/></svg><h3>We measure &amp; style</h3><p>We measure, bring samples and suggest pieces that fit your room.</p></li>
  <li><svg><use href="#i-home"/></svg><h3>Get your plan</h3><p>A room plan and quote within 48 hours. Order only if you love it.</p></li></ul></div></section>
<section class="pg-sec"><div class="wrap pg-two">
  <figure class="pg-img" data-rv><img src="{{I}}v2-detail.jpg" alt="Fabric samples on a grey sofa" loading="lazy"></figure>
  <div data-rv><p class="kicker">What we bring</p><h2 class="ttl"><span class="g">Real fabrics,</span> in your own light.</h2>
  <ul class="pg-list"><li>Fabric and leather swatches in all 24 colours</li><li>Oak and black-ash finish samples</li><li>A laser measure, so everything fits first time</li><li>Ideas for layout, lighting and storage</li></ul>
  <blockquote class="pg-quote">&ldquo;The home visit sold me. Sara measured our majlis and suggested the 260 cm. It fits perfectly.&rdquo;<cite>Omar K. · Abu Dhabi</cite></blockquote></div></div></section>''')

# ---------------------------------------------------------------- ABOUT
PAGES['about'] = dict(page='about', title='About us', desc='Home District: modern furniture with a calm, confident presence, at a fair price.', body=f'''
<section class="pg-hero pg-hero--img pg-hero--tall"><img src="{{I}}v2-hero.jpg" alt="A dark sofa seen through a white arched doorway" fetchpriority="high"><div class="wrap pg-hero__body" data-rv>
  <p class="kicker kicker--light">About Home District</p><h1 class="ttl ttl--xl ttl--light"><span class="g">Modern living.</span> A considered home.</h1></div></section>
<section class="pg-sec"><div class="wrap"><p class="pg-statement" data-rv>We kept finding beautiful furniture that cost a month&rsquo;s rent, or affordable pieces that didn&rsquo;t last a year. <span class="g">So we built the middle we couldn&rsquo;t find.</span></p></div></section>
<section class="pg-sec pg-band"><div class="wrap"><header class="pg-head pg-head--center" data-rv><p class="kicker">What we stand for</p><h2 class="ttl"><span class="g">Calm, confident,</span> easy to live with.</h2></header>
<ul class="pg-values" data-rv>
  <li><h3>Modern</h3><p>Clean lines, generous proportions and nothing that shouts. Pieces that still look right in ten years.</p></li>
  <li><h3>Comfortable</h3><p>Deep seats, soft forms and fabrics made for real life, children, guests and coffee included.</p></li>
  <li><h3>Considered</h3><p>Useful details and honest information: what it&rsquo;s made of, how big it is, and how to care for it.</p></li></ul></div></section>
<section class="pg-sec"><div class="wrap pg-two">
  <div data-rv><p class="kicker">Why it costs less</p><h2 class="ttl"><span class="g">We removed the showroom mark-up.</span> Not the quality.</h2>
  <p class="lede">We work directly with three makers we trust and sell online, with one studio. No importer, no distributor, no high-street rent.</p>
  <div class="pg-cmp"><div><span>Typical showroom</span><s>AED 9,800</s></div><div><span>Home District</span><strong>AED 4,290</strong></div></div>
  <p class="muted small">A comparable 3-seater sofa. Illustrative, to be confirmed with final costings.</p></div>
  <figure class="pg-img" data-rv><img src="{{I}}pd-tan.jpg" alt="The Coast sofa in cognac leather" loading="lazy"></figure></div></section>
<section class="pg-sec pg-band"><div class="wrap pg-two">
  <figure class="pg-img" data-rv><img src="{{I}}v2-studio.jpg" alt="The Home District studio in Al Quoz" loading="lazy"></figure>
  <div data-rv><p class="kicker">The people behind it</p><h2 class="ttl"><span class="g">Real people,</span> right here in Dubai.</h2>
  <p class="lede">We&rsquo;re a small team of founders and stylists who care about how your home feels. Visit our Al Quoz studio, or let us come to you.</p>
  <div class="pg-founders"><img src="{{I}}founder.jpg" alt=""><img src="{{I}}founder2.jpg" alt=""><span><strong>The founders</strong><em>Home District · Dubai</em></span></div>
  <ul class="pg-nums"><li><b>3</b><span>makers we work with directly</span></li><li><b>7</b><span>Emirates, delivered free</span></li><li><b>24</b><span>fabrics tested for UAE homes</span></li></ul>
  <a class="btn btn--dark" href="{{R}}contact/">Visit the studio</a></div></div></section>
{PROMISE}''')

# ---------------------------------------------------------------- CONTACT
PAGES['contact'] = dict(page='contact', title='Contact us', desc='Talk to Home District on WhatsApp, by phone or email, or visit our studio in Al Quoz, Dubai.', body=f'''
<section class="pg-sec pg-sec--first"><div class="wrap">{head_block('Contact', '<span class="g">We&rsquo;re here</span> to help.', 'A real person replies, every day from 9am to 9pm. The quickest way is WhatsApp.')}
<div class="pg-contact">
  <div class="pg-ways" data-rv>
    <a class="pg-way" href="https://wa.me/971500000000" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg><span><strong>WhatsApp</strong><em>Usually replies in minutes</em></span><svg class="go"><use href="#i-arrow-ne"/></svg></a>
    <a class="pg-way" href="tel:+971500000000"><svg><use href="#i-phone"/></svg><span><strong>+971 50 000 0000</strong><em>9am – 9pm, every day</em></span><svg class="go"><use href="#i-arrow-ne"/></svg></a>
    <a class="pg-way" href="mailto:hello@homedistrict.ae"><svg><use href="#i-mail"/></svg><span><strong>hello@homedistrict.ae</strong><em>We reply within one working day</em></span><svg class="go"><use href="#i-arrow-ne"/></svg></a>
    <div class="pg-way pg-way--studio"><svg><use href="#i-pin"/></svg><span><strong>Studio · Warehouse 12, Al Quoz 3, Dubai</strong><em>Sat – Thu · 10am – 8pm, by appointment</em></span></div>
  </div>
  <div class="pg-form" data-rv>
    <form data-contact-form novalidate>
      <p class="steps__q">Send us a message</p>
      <div class="field"><label for="c-name">Your name</label><input id="c-name" required autocomplete="name"></div>
      <div class="field"><label for="c-email">Email</label><input id="c-email" type="email" required autocomplete="email"></div>
      <div class="field"><label for="c-topic">Topic</label><select id="c-topic"><option>A product question</option><option>My order or delivery</option><option>Tailor-made</option><option>Trade &amp; designers</option><option>Something else</option></select></div>
      <div class="field"><label for="c-msg">Message</label><textarea id="c-msg" rows="4" required></textarea></div>
      <button class="btn btn--dark btn--block" type="submit">Send message</button>
    </form>
    <div class="pg-done" data-contact-done hidden><svg><use href="#i-check"/></svg><p class="steps__q">Thanks, message received.</p><p class="muted">We&rsquo;ll reply within one working day. For anything urgent, WhatsApp is fastest.</p></div>
  </div>
</div></div></section>
<section class="pg-sec"><div class="wrap"><div class="pg-map" data-rv><img src="{{I}}v2-studio.jpg" alt="" loading="lazy"><div class="pg-map__card"><p class="kicker">Our studio</p><h2 class="ttl"><span class="g">Come and</span> sit on it.</h2><p>Warehouse 12, Al Quoz 3, Dubai. See the fabrics, try the sofas and meet the team.</p><a class="btn btn--dark" href="https://maps.google.com/?q=Al+Quoz+3+Dubai" target="_blank" rel="noopener">Get directions</a></div></div></div></section>
<section class="pg-sec pg-sec--tight"><div class="wrap pg-links" data-rv><a href="{{R}}faq/">Delivery, returns &amp; payments<svg><use href="#i-arrow"/></svg></a><a href="{{R}}home-visit/">Book a free home visit<svg><use href="#i-arrow"/></svg></a><a href="{{R}}tailor-made/">Design a tailor-made sofa<svg><use href="#i-arrow"/></svg></a></div></section>''')

# ---------------------------------------------------------------- FAQ
FAQS = [
 ('delivery', 'How long does delivery take?', 'In-stock pieces arrive in 3–10 days anywhere in the UAE. Tailor-made pieces take 6–8 weeks. We confirm a 2-hour window on WhatsApp the day before.'),
 ('delivery', 'Is delivery and assembly really free?', 'Yes. Our own team carries everything to the room you choose, assembles it and takes all the packaging away, in every Emirate.'),
 ('delivery', 'Will it fit through my door or lift?', 'Every product page has a doorway checker. Most sofas pass a 66 cm opening with the legs off, and our modular sofas arrive in pieces. Not sure? We measure for free.'),
 ('returns', 'What if it doesn’t suit my room?', 'Live with in-stock furniture for 30 days. If it’s not right, we collect it and refund you within 7 days.'),
 ('returns', 'Can I return a tailor-made piece?', 'Tailor-made pieces are made just for you, so they can’t be returned. That’s why swatches and home visits are free.'),
 ('payments', 'How do tabby and tamara work?', 'Choose tabby or tamara at checkout and split your order into 4 interest-free payments. The first is taken at checkout, then one a month. No fees when you pay on time.'),
 ('payments', 'Which payment methods do you accept?', 'Visa, Mastercard, Apple Pay, tabby and tamara. All prices are in AED and include VAT.'),
 ('care', 'What does the 5-year guarantee cover?', 'Every frame, spring and joint for 5 years. If anything fails under normal use, we repair or replace it free.'),
 ('care', 'How do I clean the covers?', 'Our sofa covers zip off and machine-wash at 30° on a gentle cycle. Line dry and zip back on.'),
 ('tailor', 'Can I get a different size or fabric?', 'Yes. Every sofa can be made in your width and any of our 24 fabrics. Design yours on the tailor-made page.'),
 ('tailor', 'Can I see fabrics before I order?', 'Order up to 6 free swatches, delivered in 2–3 days, or book a free home visit and we bring them all.')]
PAGES['faq'] = dict(page='faq', title='Help & FAQ', desc='Delivery, returns, payments, care and tailor-made questions, answered.', body=f'''
<section class="pg-sec pg-sec--first"><div class="wrap pg-narrow">{head_block('Help &amp; FAQ', '<span class="g">Questions,</span> answered.', '', '<label class="pg-search"><svg><use href="#i-search"/></svg><span class="sr">Search questions</span><input type="search" placeholder="Search, e.g. delivery" data-faq-search></label>')}
  <div class="coll-cats faq-cats" role="group" aria-label="Topic" data-rv><button type="button" aria-pressed="true" data-faq-cat="all">All</button><button type="button" aria-pressed="false" data-faq-cat="delivery">Delivery</button><button type="button" aria-pressed="false" data-faq-cat="returns">Returns</button><button type="button" aria-pressed="false" data-faq-cat="payments">Payments</button><button type="button" aria-pressed="false" data-faq-cat="care">Guarantee &amp; care</button><button type="button" aria-pressed="false" data-faq-cat="tailor">Tailor-made</button></div>
  <div data-faq-list>{faq(FAQS)}</div>
  <p class="muted" data-faq-empty hidden>No answers match that search. Ask us on WhatsApp and a real person will help.</p>
  <div class="pg-help" data-rv><div><strong>Still have a question?</strong><span>A real person replies on WhatsApp, 9am–9pm.</span></div><a class="btn btn--dark" href="https://wa.me/971500000000" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Chat with us</a></div>
</div></section>''')

# ---------------------------------------------------------------- CART
PAGES['cart'] = dict(page='cart', title='Your cart', desc='Your Home District cart.', body='''
<section class="pg-sec pg-sec--first"><div class="wrap">
  <header class="pg-row cp-head"><h1 class="ttl">Your cart</h1><span class="muted" data-cp-count></span></header>
  <div class="cp">
    <div class="cp-items" data-cartpage></div>
    <aside class="cp-sum" data-cp-sum>
      <div class="cart__row"><span>Subtotal</span><strong data-cp-sub></strong></div>
      <div class="cart__row muted"><span>Delivery &amp; assembly</span><span>Free</span></div>
      <div class="cart__row cp-total"><span>Total</span><strong data-cp-total></strong></div>
      <p class="cart__tabby"><span class="pill-tabby">tabby</span><span class="pill-tamara">tamara</span>or 4 payments of <b data-cp-q4></b></p>
      <button class="btn btn--dark btn--block" type="button" data-checkout>Checkout securely</button>
      <ul class="cp-trust"><li><svg><use href="#i-truck"/></svg>Delivered &amp; assembled by <b data-cp-eta></b></li><li><svg><use href="#i-return"/></svg>30-day home trial</li><li><svg><use href="#i-shield"/></svg>5-year frame guarantee</li></ul>
      <p class="small muted">Visa · Mastercard · Apple Pay · tabby · tamara</p>
    </aside>
  </div>
</div></section>
<section class="pg-sec"><div class="wrap"><header class="pg-row"><div><p class="kicker">Complete the room</p><h2 class="ttl"><span class="g">Pieces that pair</span> beautifully.</h2></div></header><div class="coll-grid" data-cp-upsell></div></div></section>''')

# ================================================================ SHELLS
EXTRA_ICONS = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-swatch" viewBox="0 0 24 24"><rect x="4" y="4" width="10" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="10" y="10" width="10" height="10" rx="1" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.4"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="14.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="i-ruler" viewBox="0 0 24 24"><rect x="2.5" y="8" width="19" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M6.5 8v3M10 8v4M13.5 8v3M17 8v4" stroke="currentColor" stroke-width="1.4"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.5a10 10 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></symbol>
</defs></svg>'''

NAV = [('collection/', 'Shop'), ('tailor-made/', 'Tailor-made'), ('about/', 'About'), ('contact/', 'Contact')]

def header(v, cur):
    links = ''.join(f'<a class="{"nav-link" if v == "a" else ""}{" is-current" if p.startswith(cur) else ""}" href="{{R}}{p}">{t}</a>' for p, t in NAV)
    cart = '<a class="icon-btn" href="{R}cart/" aria-label="Cart" data-open="cart"><svg><use href="#i-bag"/></svg><span class="count" data-cart-count hidden>0</span></a>'
    burger = '<button class="icon-btn header__burger" type="button" aria-label="Open menu" data-open="menu"><svg><use href="#i-menu"/></svg></button>'
    if v == 'a':
        return f'''<header class="header" data-header><div class="header__inner">
  <nav class="header__left" aria-label="Main">{burger}{links}</nav>
  <a class="logo" href="{{R}}" aria-label="Home District — home"><img src="{{I}}logo.png" alt="home district" width="840" height="121"></a>
  <div class="header__right"><a class="icon-btn" href="{{R}}collection/" aria-label="Shop"><svg><use href="#i-search"/></svg></a>{cart}</div></div></header>'''
    return f'''<header class="header bh" data-header><div class="header__inner bh__inner">
  <a class="logo" href="{{R}}" aria-label="Home District — home"><img src="{{I}}logo.png" alt="home district" width="840" height="121"></a>
  <nav class="bh__nav" aria-label="Main">{links}</nav>
  <div class="header__right"><a class="icon-btn" href="{{R}}collection/" aria-label="Shop"><svg><use href="#i-search"/></svg></a>{cart}{burger}</div></div></header>'''

FOOTER = '''<footer class="footer pg-footer"><div class="wrap footer__grid">
  <div class="footer__intro"><img src="{I}logo.png" alt="home district" class="pg-footer__logo" loading="lazy"><p class="muted small" style="max-width:30ch;margin-top:14px">Modern furniture with a calm, confident presence. Designed for everyday living in the UAE.</p><div class="social"><a href="#" aria-label="Instagram"><svg><use href="#i-ig"/></svg></a><a href="#" aria-label="Pinterest"><svg><use href="#i-pinterest"/></svg></a><a href="#" aria-label="TikTok"><svg><use href="#i-tiktok"/></svg></a></div></div>
  <nav aria-label="Shop"><p class="eyebrow">Shop</p><a href="{R}collection/">All furniture</a><a href="{R}collection/?cat=sofas">Sofas</a><a href="{R}collection/?cat=chairs">Chairs</a><a href="{R}collection/?cat=tables">Tables &amp; storage</a><a href="{R}collection/?cat=lighting">Lighting</a></nav>
  <nav aria-label="Help"><p class="eyebrow">Help</p><a href="{R}faq/">Delivery &amp; returns</a><a href="{R}faq/">Pay in 4</a><a href="{R}home-visit/">Free home visit</a><a href="{R}contact/">Contact us</a></nav>
  <nav aria-label="Company"><p class="eyebrow">Home District</p><a href="{R}about/">About us</a><a href="{R}tailor-made/">Tailor-made</a><a href="{R}cart/">Your cart</a></nav>
  <div class="footer__contact"><p class="eyebrow">Studio</p><p>Warehouse 12, Al Quoz 3<br>Dubai, UAE</p><p><a href="mailto:hello@homedistrict.ae">hello@homedistrict.ae</a></p></div></div>
  <div class="wrap footer__bottom"><p class="small muted">© 2026 Home District · Prices in AED, VAT included</p><ul class="pay" aria-label="Accepted payments"><li>Visa</li><li>Mastercard</li><li>Apple&nbsp;Pay</li><li class="pill-tabby">tabby</li><li class="pill-tamara">tamara</li></ul></div></footer>'''

COMMON_END = '''<a class="wa-float" href="https://wa.me/971500000000?text=Hi%20Home%20District%2C%20I%20have%20a%20question" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><svg aria-hidden="true"><use href="#i-wa"/></svg></a>
<div class="drawer drawer--left" data-panel="menu" aria-hidden="true" role="dialog" aria-label="Menu">
  <div class="drawer__head"><img src="{I}logo.png" alt="home district" class="drawer__logo"><button class="icon-btn" data-close aria-label="Close menu"><svg><use href="#i-close"/></svg></button></div>
  <div class="m-links"><a href="{R}">Home</a><a href="{R}collection/">Shop all</a><a href="{R}tailor-made/">Tailor-made</a><a href="{R}home-visit/">Free home visit</a><a href="{R}about/">About us</a><a href="{R}contact/">Contact</a><a href="{R}faq/">Help &amp; FAQ</a></div>
</div>
<div class="drawer drawer--right cart" data-panel="cart" aria-hidden="true" role="dialog" aria-label="Your cart">
  <div class="drawer__head"><p class="drawer__title">Your cart <span class="muted" data-cart-label></span></p><button class="icon-btn" data-close aria-label="Close cart"><svg><use href="#i-close"/></svg></button></div>
  <div class="cart__perk"><svg><use href="#i-truck"/></svg><span>Free delivery &amp; assembly · arrives <b data-cart-eta></b></span></div>
  <div class="cart__items" data-cart-items></div>
  <div class="cart__foot" data-cart-foot>
    <div class="cart__row"><span>Subtotal</span><strong data-cart-subtotal>AED 0</strong></div>
    <p class="cart__tabby"><span class="pill-tabby">tabby</span><span class="pill-tamara">tamara</span>or 4 payments of <b data-cart-tabby>AED 0</b></p>
    <button class="btn btn--dark btn--block" type="button" data-checkout>Checkout</button>
    <a class="btn btn--line btn--block" href="{R}cart/">View cart</a>
  </div>
</div>
<div class="modal" data-panel="swatches" aria-hidden="true" role="dialog" aria-label="Order free swatches"><div class="modal__box modal__box--sm">
  <button class="icon-btn modal__close" data-close aria-label="Close"><svg><use href="#i-close"/></svg></button>
  <p class="eyebrow">Free fabric swatches</p><h3 class="h3">Pick up to 6. We&rsquo;ll post them free.</h3>
  <div class="swatch-pick" data-swatch-pick></div>
  <form class="swatch-form" data-swatch-form><input type="email" required placeholder="Email for delivery updates" aria-label="Email" autocomplete="email"><button class="btn btn--dark btn--block" type="submit" data-swatch-submit>Send my swatches (0/6)</button></form></div></div>
<div class="scrim" data-scrim></div>
<div class="toast" data-toast role="status" aria-live="polite"></div>'''

def shell(v, slug, d):
    if v == 'a':
        base, cls, css, fonts, bcls = '../', "'js','seen','lite','pg-a'", '<link rel="stylesheet" href="../style.css">\n  <link rel="stylesheet" href="../pages.css">', 'family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600', 'pg pg-a'
        js = '../site.js'
    else:
        base, cls, css, fonts, bcls = '../../', "'js','seen','vb','vc','pg-b'", '<link rel="stylesheet" href="../../style.css">\n  <link rel="stylesheet" href="../b.css">\n  <link rel="stylesheet" href="../c.css">\n  <link rel="stylesheet" href="../../pages.css">\n  <link rel="stylesheet" href="../pages-b.css">', 'family=Inter:wght@300;400;500;600', 'pg pg-b'
        js = '../../site.js'
    html = f'''<!doctype html>
<html lang="en" data-base="{base}" data-root="../">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow">
  <title>{d["title"]} — Home District</title>
  <meta name="description" content="{d["desc"]}">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="{FAVICON}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet">
  {css}
  <script>document.documentElement.classList.add({cls});</script>
</head>
<body class="{bcls}" data-page="{d["page"]}">
{SPRITE}
{EXTRA_ICONS}
<a class="skip" href="#main">Skip to content</a>
<div class="announce" role="region" aria-label="Store benefits"><div class="announce__track" data-announce><p class="is-active">Free delivery &amp; assembly across the UAE</p></div></div>
{header(v, slug)}
<main id="main">
{d["body"]}
</main>
{FOOTER}
{COMMON_END}
<script src="{js}" defer></script>
</body>
</html>
'''
    return html.replace('{I}', base + 'images/').replace('{R}', '../')

for slug, d in PAGES.items():
    for v, root in (('a', HERE), ('b', os.path.join(HERE, 'b'))):
        out = os.path.join(root, slug)
        os.makedirs(out, exist_ok=True)
        open(os.path.join(out, 'index.html'), 'w').write(shell(v, slug, d))
print('built', len(PAGES) * 2, 'pages')
