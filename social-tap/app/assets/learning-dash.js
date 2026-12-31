/* Social Tap · "My learning" block at the top of Training (Neil, 16 Dec 8:07 PM)
   Continue learning card, Your progress and Courses in progress (5 per page).
   Built from the page's own course list, the same data the library's "View my courses" reads, so the numbers always match.
   stLearn(el, courses, { current: index of the course they were last on })
   A course: { t, d, ic, bg, fg, m (minutes), l (lesson titles), done (lessons done) } */
(function () {
  var PER = 5;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function pct(c) { return Math.round(c.done / c.l.length * 100); }
  function left(c) { var per = Math.round(c.m / c.l.length); return (c.l.length - c.done) * per; }
  function nums(pages, page) { if (pages > 5 && innerWidth <= 680) return page <= 2 ? [1, 2, 3, '…', pages] : page >= pages - 1 ? [1, '…', pages - 2, pages - 1, pages] : [1, '…', page, '…', pages]; var a = []; for (var i = 1; i <= pages; i++) a.push(i); return a; }

  function stLearn(el, C, opts) {
    opts = opts || {};
    var idx = C.map(function (c, i) { return i; });
    var doing = idx.filter(function (i) { return C[i].done > 0 && C[i].done < C[i].l.length; });
    var done = idx.filter(function (i) { return C[i].done >= C[i].l.length; });
    var todo = C.length - doing.length - done.length;
    var cur = doing.indexOf(opts.current) > -1 ? opts.current : doing.slice().sort(function (a, b) { return pct(C[b]) - pct(C[a]); })[0];
    // the course they were last on first, then the rest by how far along they are
    var list = doing.filter(function (i) { return i !== cur; }).sort(function (a, b) { return pct(C[b]) - pct(C[a]); });
    if (cur != null) list.unshift(cur);
    var lessons = C.reduce(function (s, c) { return s + c.l.length; }, 0), lessonsDone = C.reduce(function (s, c) { return s + Math.min(c.done, c.l.length); }, 0);
    var tot = C.length, a1 = done.length / tot * 100, a2 = a1 + doing.length / tot * 100;

    var img = opts.img || '../../../img/cm-main.jpg', pos = opts.pos || 'center 0%', hero;
    if (cur != null) {
      var h = C[cur], nx = Math.min(h.done, h.l.length - 1);
      hero = '<div class="ld-card ld-hero">'
        + '<button type="button" class="ld-media" data-course="' + cur + '" aria-label="Play lesson ' + (nx + 1) + ' of ' + esc(h.t) + '"><img src="' + img + '" alt="" loading="lazy" style="object-position:' + pos + '"><span class="ld-play"><i class="ph-fill ph-play"></i></span></button>'
        + '<span class="label-tag pink">Continue learning</span><h3 class="ld-ht">' + esc(h.t) + '</h3>'
        + '<div class="bar"><span style="--w:' + pct(h) + '%"></span></div>'
        + '<div class="ld-meta"><span><i class="ph-bold ph-list-numbers"></i>' + h.done + ' of ' + h.l.length + ' lessons done</span><span><i class="ph-bold ph-clock"></i>' + left(h) + ' min left</span></div>'
        + '<button class="btn btn-primary ld-go" data-course="' + cur + '"><i class="ph-bold ph-play"></i>Continue lesson ' + (nx + 1) + '</button></div>';
    } else {
      hero = '<div class="ld-card ld-hero"><div class="ld-media"><img src="' + img + '" alt="" loading="lazy" style="object-position:' + pos + '"></div><span class="label-tag pink">Start learning</span><h3 class="ld-ht">Pick your first course</h3><p class="ld-sub">Choose a course from the library below. Your progress shows here.</p><a class="btn btn-primary ld-go" href="#courses"><i class="ph-bold ph-books"></i>Browse courses</a></div>';
    }
    var listCard = '<div class="ld-card ld-list"><div class="ld-ch"><i class="ph-duotone ph-books"></i><h3>Courses in progress</h3><span class="ld-count">' + list.length + '</span></div><ul class="ld-rows"></ul><div class="ld-pager"></div></div>';
    var prog = '<div class="ld-card ld-prog"><div class="ld-ch"><i class="ph-duotone ph-chart-donut"></i><h3>Your progress</h3></div>'
      + '<div class="ld-ring" style="--a1:' + a1 + '%;--a2:' + a2 + '%" role="img" aria-label="' + done.length + ' completed, ' + doing.length + ' in progress and ' + todo + ' not started, out of ' + tot + ' courses"><div><b>' + tot + '</b><small>courses</small></div></div>'
      + '<ul class="ld-legend">'
      + '<li><span class="ld-dot" style="background:var(--green)"></span>Completed<b>' + done.length + '</b></li>'
      + '<li><span class="ld-dot" style="background:var(--pink)"></span>In progress<b>' + doing.length + '</b></li>'
      + '<li><span class="ld-dot" style="background:#E7E1E7"></span>Not started<b>' + todo + '</b></li>'
      + '</ul><p class="ld-total"><i class="ph-bold ph-check-circle"></i>' + lessonsDone + ' of ' + lessons + ' lessons completed</p></div>';

    el.innerHTML = '<div class="ld-head"><h2 class="ld-h">My learning</h2><p class="muted">Pick up where you left off.</p></div>'
      + '<div class="ld-grid">' + hero + listCard + prog + '</div>';
    el._list = list; el._C = C; el._pg = 1; el._wired = false; draw(el);   // drawn again after every finished lesson (C-277)
    // the page's own "Continue learning" button opens the same course
    if (cur != null) document.querySelectorAll('[data-ld-continue]').forEach(function (b) { b.dataset.course = cur; });
    document.querySelectorAll('[data-ld-stat]').forEach(function (s) {
      var k = s.dataset.ldStat; s.textContent = k === 'lessons' ? lessonsDone + ' of ' + lessons : k === 'doing' ? doing.length + ' in progress' : k === 'done' ? done.length : '';
    });
  }

  function draw(el) {
    var C = el._C, all = el._list, pages = Math.max(1, Math.ceil(all.length / PER)), page = el._pg = Math.min(Math.max(1, el._pg), pages), from = (page - 1) * PER;
    el.querySelector('.ld-rows').innerHTML = all.slice(from, from + PER).map(function (i) {
      var c = C[i], p = pct(c);
      return '<li><button type="button" class="ld-row" data-course="' + i + '" aria-label="Continue ' + esc(c.t) + ', ' + p + '% done"><span class="ld-ic" style="background:' + c.bg + ';color:' + c.fg + '"><i class="ph-duotone ph-' + c.ic + '"></i></span>'
        + '<span class="ld-main"><b>' + esc(c.t) + '</b><small>' + c.done + ' of ' + c.l.length + ' lessons</small></span>'
        + '<span class="ld-pct"><span>' + p + '%</span><span class="bar thin"><span style="--w:' + p + '%"></span></span></span>'
        + '<i class="ph-bold ph-caret-right ld-chev"></i></button></li>';
    }).join('') || '<li class="ld-empty small muted">Start a course from the library below and it shows here.</li>';
    el.querySelector('.ld-pager').innerHTML = all.length ? '<div class="ld-foot"><p class="pager-info"><b>' + (Math.min(all.length, from + PER) === from + 1 ? from + 1 : (from + 1) + '–' + Math.min(all.length, from + PER)) + '</b> of <b>' + all.length + '</b> courses</p>' + (pages > 1 ?
      '<nav class="pager-nav" aria-label="Courses in progress pages"><button type="button" class="pg-btn pg-prev" ' + (page === 1 ? 'disabled' : '') + ' aria-label="Previous page"><i class="ph-bold ph-caret-left"></i></button>' +
      nums(pages, page).map(function (n) { return n === '…' ? '<span class="pg-gap">…</span>' : '<button type="button" class="pg-num' + (n === page ? ' is-on' : '') + '" ' + (n === page ? 'aria-current="page"' : '') + ' data-ldp="' + n + '" aria-label="Page ' + n + '">' + n + '</button>'; }).join('') +
      '<button type="button" class="pg-btn pg-next" ' + (page === pages ? 'disabled' : '') + ' aria-label="Next page"><i class="ph-bold ph-caret-right"></i></button></nav>' : '') + '</div>' : '';
    if (!el._wired) {
      el._wired = true;
      el.querySelector('.ld-pager').addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || b.disabled) return;
        el._pg = b.dataset.ldp ? +b.dataset.ldp : el._pg + (b.classList.contains('pg-next') ? 1 : -1); draw(el);
        var f = el.querySelector('.ld-pager .pg-num.is-on') || el.querySelector('.ld-pager .pg-btn:not(:disabled)'); if (f) f.focus({ preventScroll: true });
      });
    }
  }

  var css = document.createElement('style');
  css.textContent =
    '.ld{display:flex;flex-direction:column;gap:18px}' +
    '.ld-h{font-size:clamp(26px,2.6vw,34px);font-weight:900;font-style:italic;text-transform:uppercase;font-stretch:112%;line-height:1}' +
    '.ld-head p{margin-top:6px;font-size:16px}@media(max-width:680px){.ld-head p{margin-top:10px}.ld-h{line-height:1.1}}' +
    '.ld-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.25fr) minmax(0,.8fr);gap:20px;align-items:stretch}' +
    '.ld-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius,20px);padding:20px;display:flex;flex-direction:column;min-width:0}' +
    '.ld-hero{position:relative;overflow:hidden;background:var(--ink);border-color:var(--ink);color:#fff;gap:14px}' +
    '.ld-hero::after{content:"";position:absolute;right:-60px;bottom:-60px;width:170px;height:170px;background:var(--pink);opacity:.35;transform:rotate(35deg);border-radius:30px;pointer-events:none}' +
    '.ld-hero>*{position:relative;z-index:1}' +
    '.ld-media{display:block;position:relative;width:100%;aspect-ratio:16/9;border:0;padding:0;border-radius:14px;overflow:hidden;background:#222;cursor:pointer}' +
    '.ld-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}' +
    '.ld-media:hover img{transform:scale(1.03)}' +
    '.ld-play{position:absolute;right:14px;bottom:14px;width:48px;height:48px;border-radius:50%;border:3px solid #fff;display:grid;place-items:center;color:#fff;font-size:22px;background:rgba(14,14,18,.5);box-shadow:0 4px 18px rgba(14,14,18,.35)}' +
    '.ld-hero .label-tag{align-self:flex-start;margin-top:4px}' +
    '.ld-ht{color:#fff;font-size:clamp(20px,1.9vw,26px);font-weight:900;font-style:italic;text-transform:uppercase;font-stretch:112%;line-height:1.08}' +
    '.ld-sub{color:rgba(255,255,255,.72);font-size:14px}' +
    '.ld-hero .bar{background:rgba(255,255,255,.16)}' +
    '.ld-meta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;color:rgba(255,255,255,.8)}.ld-meta i{margin-right:6px;color:rgba(255,255,255,.6)}' +
    '.ld-go{align-self:flex-start;margin-top:auto}' +
    '.ld-ch{display:flex;align-items:center;gap:10px;margin-bottom:8px}.ld-ch>i{font-size:26px;color:var(--pink)}.ld-ch h3{font-size:19px;font-weight:800;color:var(--ink)}' +
    '.ld-count{min-width:30px;height:30px;padding:0 8px;border-radius:99px;background:var(--pink-50);color:var(--pink);font-weight:800;font-size:14px;display:grid;place-items:center}' +
    '.ld-rows{list-style:none;margin:0;padding:0;flex:1}' +
    '.ld-rows li+li{border-top:1px solid var(--line)}' +
    '.ld-row{width:100%;display:grid;grid-template-columns:40px minmax(0,1fr) 72px 14px;gap:12px;align-items:center;padding:11px 0;border:0;background:none;text-align:left;cursor:pointer;font:inherit;color:inherit;border-radius:10px}' +
    '.ld-row:hover .ld-main b{color:var(--pink)}' +
    '.ld-ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:20px}' +
    '.ld-main{min-width:0}.ld-main b{display:block;color:var(--ink);font-size:14px;line-height:1.3}.ld-main small{display:block;color:var(--muted);font-size:12.5px;margin-top:2px}' +
    '.ld-pct{display:grid;gap:5px}.ld-pct>span:first-child{font-weight:800;font-size:13px;color:var(--ink)}' +
    '.ld-chev{color:var(--pink);font-size:14px}' +
    '.ld-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--line)}' +
    '.ld-foot .pager-info{margin:0;font-size:13.5px}' +
    '.ld-foot .pager-nav{display:flex;gap:6px}' +
    '.ld-foot .pg-btn,.ld-foot .pg-num{width:36px;height:36px;min-width:36px;padding:0;border-radius:50%;display:grid;place-items:center}' +
    '.ld-prog{align-items:stretch}' +
    '.ld-ring{--a1:0%;--a2:0%;width:min(180px,78%);aspect-ratio:1;margin:12px auto 18px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--green) 0 var(--a1),var(--pink) var(--a1) var(--a2),#E7E1E7 var(--a2) 100%)}' +
    '.ld-ring>div{width:70%;aspect-ratio:1;border-radius:50%;background:#fff;display:grid;place-content:center;text-align:center}' +
    '.ld-ring b{font-family:var(--f-display);font-size:42px;font-weight:900;line-height:1;color:var(--ink)}' +
    '.ld-ring small{font-size:14px;color:var(--muted)}' +
    '.ld-legend{list-style:none;margin:0;padding:0;display:grid;gap:12px}' +
    '.ld-legend li{display:flex;align-items:center;gap:10px;font-size:15px}' +
    '.ld-legend b{margin-left:auto;font-size:17px;color:var(--ink)}' +
    '.ld-dot{width:14px;height:14px;border-radius:5px;flex:none}' +
    '.ld-total{margin-top:auto;padding-top:14px;border-top:1px solid var(--line);font-size:14px;color:var(--muted);display:flex;gap:8px;align-items:center}' +
    '.ld-legend{margin-bottom:18px}' +
    '@media (max-width:1240px){.ld-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ld-grid>:nth-child(3){grid-column:1/-1}.ld-ring{width:180px}}' +
    '@media (min-width:761px) and (max-width:1240px){.ld-grid>:nth-child(3){display:grid;grid-template-columns:220px minmax(0,1fr);gap:0 32px;align-items:center}.ld-grid>:nth-child(3)>.ld-ch{grid-column:1/-1}}' +
    '@media (max-width:760px){.ld-grid{grid-template-columns:minmax(0,1fr)}}' +
    '@media (max-width:480px){.ld-row{grid-template-columns:38px minmax(0,1fr) 60px 12px;gap:10px}}';
  document.head.appendChild(css);
  window.stLearn = stLearn;
})();
