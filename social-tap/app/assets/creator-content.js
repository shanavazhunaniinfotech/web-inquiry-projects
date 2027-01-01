/* Social Tap: a community member's "Content" gallery (their public posts), 6 per page.
   Neil, 16 Dec 4:31 PM: every creator profile pop-out and page shows the content they have posted.
   Usage: stContent.render(element, 'Sarah M.', { exclude: ['post12', ...] })  — the same name always gives the same posts.
   exclude: photos already shown elsewhere in the same pop-out or page (e.g. Recent work), so none appears twice (PM, 16 Dec). */
(function () {
  var me = document.currentScript, IMG = me ? new URL('../../img/', me.src).href : '../../../img/';
  var PER = 6;
  // Pexels photos already in img/ (food, places and products, so no stranger's face sits under a creator's name)
  var POOL = [
    ['post12', 'Reel', 'Behind the counter at 6am, the bakers are on batch two already 🥐'],
    ['post2', 'Reel', 'The burger everyone in Manchester is talking about. Worth the queue?'],
    ['feed6', 'Photo', 'Two lattes and a rainy Tuesday. Perfect.'],
    ['post9', 'Photo', 'Friday pizza night, sorted 🍕'],
    ['post11', 'TikTok', '3 ways to make this salad at home'],
    ['post6', 'Photo', 'Flat white or oat latte? Tell me below'],
    ['post3', 'Carousel', 'My top 5 street cafés for a sunny morning'],
    ['post4', 'Photo', 'Wrapped up the cutest local gifts this year 🎁'],
    ['post7', 'Carousel', 'Honest review: are these headphones worth it?'],
    ['post8', 'Photo', 'The serum that fixed my winter skin'],
    ['post10', 'Carousel', 'Charity shop finds under £20'],
    ['feed1', 'Reel', 'Front row at the best gig of the year'],
    ['feed5', 'Photo', 'First impressions: new hand cream'],
    ['goal-event', 'Reel', 'What a night at the launch party 🎉'],
    ['goal-content', 'YouTube', 'What\'s in my filming kit (and what I\'d skip)'],
    ['feed8', 'TikTok', 'POV: you found the cosiest shop in town'],
    ['goal-launch', 'Carousel', 'Rating every Christmas gift box on my street'],
    ['goal-aware', 'Photo', 'Sunday with the best people 🌅'],
    ['studio', 'YouTube', 'How I edit a Reel in 10 minutes']
  ];
  // clothes, skincare, headphones and gigs only show for people who cover them (QA B-216)
  var ONLY = { post10: 'style', post7: 'tech', post8: 'beauty', feed5: 'beauty', feed1: 'music', 'goal-launch': 'gifts' };
  var TOPIC = { 'Chloe B.': 'beauty', 'Priya N.': 'gifts', 'Lily P.': 'gifts' };
  var ICON = { Reel: 'instagram-logo', Photo: 'instagram-logo', Carousel: 'instagram-logo', TikTok: 'tiktok-logo', YouTube: 'youtube-logo' };
  // followers per platform (thousands), the same as in Find my people. Posts only come from platforms the person has (QA B-108)
  var NETS = {
    'Sarah M.': { ig: 12.4, tt: 8.2, yt: 2.9 }, 'James R.': { ig: 6.8, yt: 3.1, fb: 1.2 }, 'Aisha K.': { ig: 4.5, tt: 3.6, fb: 2 }, 'Matt T.': { ig: 2.1, tt: 1.4 }, 'Chloe B.': { ig: 28.7, tt: 18.1, yt: 6.4 },
    'Daniel F.': { ig: 6.3, fb: 4.9, tt: 3.2 }, 'Amy L.': { ig: 9.6, fb: 5.1 }, 'James T.': { ig: 5.1, yt: 3.9 }, 'Lily P.': { ig: 5.2, fb: 1.8 }, 'Ravi S.': { tt: 4.2, ig: 2.6 }, 'Tom H.': { ig: 31.5, tt: 12.4 },
    'Priya N.': { ig: 7.9, tt: 6.1 }, 'Marcus D.': { ig: 15.3, tt: 9.7, yt: 2.2 }, 'Ella W.': { ig: 3.7, fb: 2.4 }, 'Ben C.': { tt: 2.8, ig: 2.3 }, 'Amy R.': { ig: 11.3 }, 'Marcus O.': { ig: 4, fb: 2.1 },
    'Tom G.': { ig: 8.6, tt: 4.2 }, 'Matt H.': { tt: 14, yt: 8 }, 'Maya R.': { ig: 12.2, tt: 6.4 }, 'Ben K.': { ig: 6.1, tt: 3.6 }
  };
  var ON = { TikTok: 'tt', YouTube: 'yt' };
  var VIDEO = { Reel: 1, TikTok: 1, YouTube: 1 };
  var WHEN = ['2 days ago', '5 days ago', '1 week ago', '1 week ago', '2 weeks ago', '2 weeks ago', '3 weeks ago', '1 month ago', '1 month ago', '5 weeks ago', '6 weeks ago', '2 months ago'];
  function seed(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(h) { return function () { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function k(n) { return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'K' : String(n); }
  function num(t) { return /k/i.test(t) ? parseFloat(t) * 1000 : parseFloat(t) || 0; }
  // o.views, o.fans, o.eng: the profile's own averages, so the posts agree with them (QA B-109)
  function posts(name, exclude, o) {
    var ex = exclude || [], r = rnd(seed(name || 'creator')), list = POOL.filter(function (p) { return ex.indexOf(p[0]) < 0 && (!ONLY[p[0]] || ONLY[p[0]] === TOPIC[name]) && (!NETS[name] || NETS[name][ON[p[1]] || 'ig']); });
    for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t; }
    var n = Math.min(list.length, 9 + Math.floor(r() * 4));
    return list.slice(0, n).map(function (p, i) { var v = !!VIDEO[p[1]]; return { img: p[0], type: p[1], cap: p[2], when: WHEN[i], stat: o && o.views ? k(Math.round((v ? num(o.views) : num(o.fans) * parseFloat(o.eng) / 100) * (0.75 + r() * 0.5))) : v ? k(Math.round(2000 + r() * 90000)) : k(Math.round(150 + r() * 4800)), video: v }; });
  }
  function nums(pages, page) { if (pages > 5 && innerWidth <= 680) return page <= 2 ? [1, 2, 3, '…', pages] : page >= pages - 1 ? [1, '…', pages - 2, pages - 1, pages] : [1, '…', page, '…', pages]; var a = []; for (var i = 1; i <= pages; i++) if (pages <= 6 || i === 1 || i === pages || Math.abs(i - page) <= 1) a.push(i); else if (a[a.length - 1] !== '…') a.push('…'); return a; }
  function draw(el) {
    var all = el._stc, pages = Math.ceil(all.length / PER), page = Math.min(el._pg || 1, pages), from = (page - 1) * PER;
    el.innerHTML = '<div class="stc-grid">' + all.slice(from, from + PER).map(function (p) {
      return '<figure class="stc-post"><div class="stc-media"><img src="' + IMG + p.img + '.jpg" alt="' + esc(p.cap) + '" loading="lazy"><span class="stc-type"><i class="ph-fill ph-' + ICON[p.type] + '"></i>' + p.type + '</span>' +
        (p.video ? '<button type="button" class="stc-play" aria-label="Play video: ' + esc(p.cap) + '"><i class="ph-fill ph-play"></i></button>' : '') +
        '<span class="stc-stat"><i class="ph-bold ph-' + (p.video ? 'eye' : 'heart') + '"></i>' + p.stat + '<span class="sr-only">' + (p.video ? ' views' : ' likes') + '</span></span></div>' +
        '<figcaption><span class="stc-cap">' + esc(p.cap) + '</span><small>' + p.when + '</small></figcaption></figure>';
    }).join('') + '</div>' +
      '<div class="pager stc-pager"><p class="pager-info">Showing <b>' + (from + 1) + '–' + Math.min(all.length, from + PER) + '</b> of <b>' + all.length + '</b> posts</p>' + (pages > 1 ?
        '<nav class="pager-nav" aria-label="Content pages"><button type="button" class="pg-btn pg-prev" ' + (page === 1 ? 'disabled' : '') + ' aria-label="Previous page"><i class="ph-bold ph-caret-left"></i><span>Previous</span></button><span class="pg-nums">' +
        nums(pages, page).map(function (n) { return n === '…' ? '<span class="pg-gap">…</span>' : '<button type="button" class="pg-num' + (n === page ? ' is-on' : '') + '" ' + (n === page ? 'aria-current="page"' : '') + ' data-stp="' + n + '" aria-label="Page ' + n + '">' + n + '</button>'; }).join('') +
        '</span><button type="button" class="pg-btn pg-next" ' + (page === pages ? 'disabled' : '') + ' aria-label="Next page"><span>Next</span><i class="ph-bold ph-caret-right"></i></button></nav>' : '') + '</div>';
    el._pg = page;
  }
  function render(el, name, opts) {
    if (!el) return;
    el.classList.add('stc'); el._stc = posts(name, (opts || {}).exclude, opts); el._pg = 1; draw(el);
    if (!el._stcBound) {
      el._stcBound = true;
      el.addEventListener('click', function (e) {
        var b = e.target.closest('.stc-pager button'); if (!b || b.disabled) return;
        e.stopPropagation();
        el._pg = b.dataset.stp ? +b.dataset.stp : el._pg + (b.classList.contains('pg-next') ? 1 : -1); draw(el);
        var f = el.querySelector('.pg-num.is-on') || el.querySelector('.pg-btn:not(:disabled)'); if (f) f.focus({ preventScroll: true });
        var top = el.getBoundingClientRect().top; if (top < 0) el.scrollIntoView({ block: 'start' });
      });
    }
  }
  var css = document.createElement('style');
  css.textContent = '.stc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}' +
    '.stc-post{margin:0;min-width:0}' +
    '.stc-media{position:relative;aspect-ratio:4/5;border-radius:14px;overflow:hidden;background:#eee}' +
    '.stc-media img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.stc-media::after{content:"";position:absolute;inset:auto 0 0;height:45%;background:linear-gradient(transparent,rgba(14,14,18,.55));pointer-events:none}' +
    '.stc-type{position:absolute;left:8px;top:8px;z-index:1;display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.95);color:var(--ink,#111);font-size:11.5px;font-weight:700}' +
    '.stc-media:has(.stc-play){cursor:pointer}' +
    '.stc-play{position:absolute;inset:0;margin:auto;padding:0;border:0;cursor:pointer;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.9);color:var(--pink,#e6007e);display:grid;place-items:center;font-size:17px;z-index:1}' +
    '.stc-stat{position:absolute;left:8px;bottom:8px;z-index:1;display:inline-flex;align-items:center;gap:4px;color:#fff;font-size:12.5px;font-weight:700}' +
    '.stc-post figcaption{margin-top:6px;display:grid;gap:1px}' +
    '.stc-cap{font-size:13px;font-weight:600;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.stc-post small{color:var(--muted,#666);font-size:12px}' +
    '.stc .stc-pager{margin-top:14px}' +
    '@media (max-width:560px){.stc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.stc .pg-btn span{display:none}.stc .pg-btn{padding:0 12px}}';
  document.head.appendChild(css);
  window.stContent = { render: render, posts: posts, nets: NETS };
})();
