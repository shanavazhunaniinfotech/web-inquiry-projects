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
  function nums(pages, page) { var a = []; for (var i = 1; i <= pages; i++) a.push(i); return a; }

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

    var hero = '';
    if (cur != null) {
      var h = C[cur], nx = Math.min(h.done, h.l.length - 1);
      hero = '<div class="card tr-cont ld-hero"><span class="tr-ic" style="background:' + h.bg + ';color:' + h.fg + '"><i class="ph-duotone ph-' + h.ic + '"></i></span><div>'
        + '<span class="label-tag pink">Continue learning</span><h2>' + esc(h.t) + '</h2><p>' + esc(h.d) + '</p>'
        + '<div class="bar"><span style="--w:' + pct(h) + '%"></span></div>'
        + '<div class="meta mt-8"><span><i class="ph-bold ph-list-numbers"></i>' + h.done + ' of ' + h.l.length + ' lessons done</span><span><i class="ph-bold ph-clock"></i>About ' + left(h) + ' min left</span></div>'
        + '<div class="tr-next"><button class="btn btn-primary" data-course="' + cur + '"><i class="ph-bold ph-play"></i>Continue lesson ' + (nx + 1) + '</button><small>Next up: ' + esc(h.l[nx]) + '</small></div></div></div>';
    } else {
      hero = '<div class="card tr-cont ld-hero"><span class="tr-ic" style="background:var(--pink-50);color:var(--pink)"><i class="ph-duotone ph-graduation-cap"></i></span><div><span class="label-tag pink">Start learning</span><h2>Pick your first course</h2><p>Choose a course from the library below. Your progress shows here.</p><div class="tr-next"><a class="btn btn-primary" href="#courses"><i class="ph-bold ph-books"></i>Browse courses</a></div></div></div>';
    }

    var prog = '<div class="card ld-prog"><div class="card-head"><h2><i class="ph-duotone ph-chart-donut"></i>Your progress</h2></div>'
      + '<div class="ld-ring-row"><div class="ld-ring" style="--a1:' + a1 + '%;--a2:' + a2 + '%" role="img" aria-label="' + done.length + ' completed, ' + doing.length + ' in progress and ' + todo + ' not started, out of ' + tot + ' courses"><div><b>' + tot + '</b><small>courses</small></div></div>'
      + '<ul class="ld-legend">'
      + '<li><span class="ld-dot" style="background:var(--green)"></span>Completed<b>' + done.length + '</b></li>'
      + '<li><span class="ld-dot" style="background:var(--pink)"></span>In progress<b>' + doing.length + '</b></li>'
      + '<li><span class="ld-dot" style="background:#E7E1E7"></span>Not started<b>' + todo + '</b></li>'
      + '</ul></div><p class="small muted mt-12"><i class="ph-bold ph-check-circle"></i> ' + lessonsDone + ' of ' + lessons + ' lessons done in total</p></div>';

    el.innerHTML = '<div class="ld-head"><h2 class="ld-h">My learning</h2><p class="muted small mt-8">Pick up where you left off. These are the same courses you see with <b>View my courses</b> in the library below.</p></div>'
      + '<div class="ld-top">' + hero + prog + '</div>'
      + '<div class="card ld-list"><div class="card-head"><div><h2><i class="ph-duotone ph-books"></i>Courses in progress</h2><p>' + (list.length ? 'Pick up any course where you left it.' : 'Nothing in progress yet.') + '</p></div><span class="badge b-pink no-dot">' + list.length + ' in progress</span></div>'
      + '<ul class="ld-rows"></ul><div class="ld-pager"></div></div>';
    el._list = list; el._C = C; el._pg = 1; draw(el);
    // the page's own "Continue learning" button opens the same course
    if (cur != null) document.querySelectorAll('[data-ld-continue]').forEach(function (b) { b.dataset.course = cur; });
    document.querySelectorAll('[data-ld-stat]').forEach(function (s) {
      var k = s.dataset.ldStat; s.textContent = k === 'lessons' ? lessonsDone + ' of ' + lessons : k === 'doing' ? doing.length + ' in progress' : k === 'done' ? done.length : '';
    });
  }

  function draw(el) {
    var C = el._C, all = el._list, pages = Math.max(1, Math.ceil(all.length / PER)), page = el._pg = Math.min(Math.max(1, el._pg), pages), from = (page - 1) * PER;
    el.querySelector('.ld-rows').innerHTML = all.slice(from, from + PER).map(function (i) {
      var c = C[i], p = pct(c), nx = Math.min(c.done, c.l.length - 1);
      return '<li class="ld-row"><span class="ld-ic" style="background:' + c.bg + ';color:' + c.fg + '"><i class="ph-duotone ph-' + c.ic + '"></i></span>'
        + '<div class="ld-main"><b>' + esc(c.t) + '</b><small>' + c.done + ' of ' + c.l.length + ' lessons · Next: ' + esc(c.l[nx]) + '</small></div>'
        + '<div class="ld-pct"><span>' + p + '%</span><div class="bar thin"><span style="--w:' + p + '%"></span></div></div>'
        + '<button class="btn btn-sm btn-soft" type="button" data-course="' + i + '" aria-label="Continue ' + esc(c.t) + '">Continue</button></li>';
    }).join('') || '<li class="ld-empty small muted">Start a course from the library below and it shows here.</li>';
    el.querySelector('.ld-pager').innerHTML = all.length ? '<div class="pager"><p class="pager-info">Showing <b>' + (from + 1) + '–' + Math.min(all.length, from + PER) + '</b> of <b>' + all.length + '</b> courses</p>' + (pages > 1 ?
      '<nav class="pager-nav" aria-label="Courses in progress pages"><button type="button" class="pg-btn pg-prev" ' + (page === 1 ? 'disabled' : '') + ' aria-label="Previous page"><i class="ph-bold ph-caret-left"></i><span>Previous</span></button><span class="pg-nums">' +
      nums(pages, page).map(function (n) { return '<button type="button" class="pg-num' + (n === page ? ' is-on' : '') + '" ' + (n === page ? 'aria-current="page"' : '') + ' data-ldp="' + n + '" aria-label="Page ' + n + '">' + n + '</button>'; }).join('') +
      '</span><button type="button" class="pg-btn pg-next" ' + (page === pages ? 'disabled' : '') + ' aria-label="Next page"><span>Next</span><i class="ph-bold ph-caret-right"></i></button></nav>' : '') + '</div>' : '';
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
    '.ld{display:flex;flex-direction:column;gap:16px}' +
    '.ld-h{font-size:22px;font-weight:900;font-style:italic;text-transform:uppercase;font-stretch:112%}' +
    '.ld-top{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:20px;align-items:stretch}' +
    '.ld-top .tr-cont{margin:0}' +
    '.ld-prog .ld-ring-row{display:flex;align-items:center;gap:22px;flex-wrap:wrap}' +
    '.ld-ring{--a1:0%;--a2:0%;width:132px;height:132px;flex:none;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--green) 0 var(--a1),var(--pink) var(--a1) var(--a2),#E7E1E7 var(--a2) 100%)}' +
    '.ld-ring>div{width:92px;height:92px;border-radius:50%;background:#fff;display:grid;place-content:center;text-align:center}' +
    '.ld-ring b{font-family:var(--f-display);font-size:30px;font-weight:900;line-height:1;color:var(--ink)}' +
    '.ld-ring small{font-size:12px;color:var(--muted)}' +
    '.ld-legend{list-style:none;margin:0;padding:0;display:grid;gap:10px;flex:1;min-width:150px}' +
    '.ld-legend li{display:flex;align-items:center;gap:8px;font-size:14px}' +
    '.ld-legend b{margin-left:auto;font-size:16px;color:var(--ink)}' +
    '.ld-dot{width:12px;height:12px;border-radius:4px;flex:none}' +
    '.ld-rows{list-style:none;margin:0;padding:0}' +
    '.ld-row{display:grid;grid-template-columns:44px minmax(0,1fr) 150px auto;gap:14px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}' +
    '.ld-row:first-child{border-top:0}' +
    '.ld-ic{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:22px}' +
    '.ld-main{min-width:0}.ld-main b{display:block;color:var(--ink);font-size:15px}.ld-main small{display:block;color:var(--muted);font-size:13px;margin-top:2px}' +
    '.ld-pct{display:grid;gap:6px}.ld-pct>span{font-weight:800;font-size:14px;color:var(--ink)}' +
    '.ld-pager .pager{margin-top:12px}' +
    '@media (max-width:1100px){.ld-top{grid-template-columns:minmax(0,1fr)}}' +
    '@media (max-width:640px){.ld-row{grid-template-columns:40px minmax(0,1fr) auto;row-gap:8px}.ld-ic{width:40px;height:40px;font-size:20px}.ld-pct{grid-column:2/-1;grid-row:2;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:10px}.ld-row .btn{grid-column:3;grid-row:1}.ld-pager .pg-btn span{display:none}.ld-pager .pg-btn{padding:0 12px}}';
  document.head.appendChild(css);
  window.stLearn = stLearn;
})();
