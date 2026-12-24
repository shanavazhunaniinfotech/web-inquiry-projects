/* Version A: service cards, the protected-trade walkthrough, the listing builder and the question deck. */
(function (CV) {
  function build() {
    var mods = document.getElementById('mods');
    if (mods) mods.innerHTML = CV.modules.map(function (m, i) {
      return '<li><button type="button" class="a-mod" data-go="' + m.id + '" style="--c1:' + m.c1 + ';--c2:' + m.c2 + '">' +
        '<img src="' + CV.img(m.photo[0], m.photo[1], 640) + '" alt="" loading="lazy" width="640" height="480">' +
        '<span class="a-mod-ov"></span><span class="a-mod-ic' + (m.dark ? ' dk' : '') + '">' + CV.icon(m.icon) + '</span>' +
        '<span class="a-mod-t"><b>' + m.title + '</b><small>' + m.sub.replace(/&/g, '&amp;') + '</small>' + (m.id === 'competitions' ? '<em>Free entry route available</em>' : '') + (m.id === 'shared-ownership' ? '<em>Concept preview</em>' : '') + '</span></button></li>';
    }).join('');
    trade(); builder(); deck();
  }
  var $ = function (id) { return document.getElementById(id); };
  var each = function (l, f) { Array.prototype.forEach.call(l, f); };
  var gbp = function (n) { return '£' + n.toLocaleString('en-GB'); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Protected trade: plays through once when seen, then the visitor drives it */
  function trade() {
    var box = $('trade'); if (!box) return;
    var SAY = [
      ['Payment held', 'You buy the card and your £48 is held safely. The seller can see it is there, but cannot take it yet.'],
      ['On its way', 'The seller posts your card with tracked UK postage, so you both know where it is. Your £48 is still held.'],
      ['In your hands', 'Check the card against the photos and grade. Something wrong? Raise a dispute and our team steps in.'],
      ['All done', 'You confirm the card is right, and only then does the £48 go to the seller.']
    ];
    var btns = box.querySelectorAll('[data-t]'), timer;
    function go(n) {
      box.setAttribute('data-step', n); $('tStamp').textContent = SAY[n][0]; $('tSay').textContent = SAY[n][1];
      each(btns, function (b, i) { b.setAttribute('aria-pressed', i === n); });
    }
    function stop() { clearInterval(timer); timer = null; }
    each(btns, function (b, i) { b.addEventListener('click', function () { stop(); go(i); }); });
    go(0);
    if (calm || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      io.disconnect(); var n = 0;
      timer = setInterval(function () { go(++n); if (n === 3) stop(); }, 3800);
    }, { threshold: 0.6 });
    io.observe(box); box.addEventListener('focusin', stop); box.addEventListener('pointerdown', stop);
  }

  /* Listing builder: example sale ranges per card type and condition */
  function builder() {
    var r = $('lPrice'); if (!r) return;
    var D = {
      holo: ['Neon Drake', 'Holo Rare', [[12, 18], [20, 28], [30, 42], [44, 60]]],
      rookie: ['Midnight Pitcher', 'Rookie Card', [[18, 28], [46, 64], [105, 145], [240, 320]]],
      vintage: ['Skyline Slugger', 'Vintage', [[60, 90], [140, 190], [320, 430], [880, 1160]]]
    };
    var HOW = { fixed: ['Buy now', 'Your price', 'Price'], auction: ['Auction', 'Starting bid', 'Starting bid'], live: ['In a live show', 'Opening price', 'Opening price'] };
    var st = { kind: 'holo', grade: 2, how: 'fixed' }, t;
    function rng() { return D[st.kind][2][st.grade]; }
    function paint() {
      var d = D[st.kind], g = rng(), h = HOW[st.how], v = +r.value, min = +r.min, max = +r.max;
      // keep marks aligned with the centre of the 30px thumb
      var pos = function (x) { var p = (x - min) / (max - min); return 'calc(' + (p * 100) + '% + ' + (15 - p * 30) + 'px)'; };
      $('lOut').textContent = $('lAsk').textContent = gbp(v); r.setAttribute('aria-valuetext', gbp(v));
      $('lPriceL').textContent = h[1]; $('lWhat').textContent = h[2]; $('lFlag').textContent = h[0];
      $('lName').innerHTML = d[0] + '<small>' + d[1] + '</small>'; $('lGrade').textContent = ['Raw', '8', '9', '10'][st.grade];
      var a = (g[0] - min) / (max - min), b = (g[1] - min) / (max - min), z = $('lZone');
      z.style.left = pos(g[0]); z.style.width = 'calc(' + ((b - a) * 100) + '% - ' + ((b - a) * 30) + 'px)';
      $('lDots').innerHTML = [.06, .24, .4, .52, .7, .94].map(function (p) { return '<i style="left:' + pos(g[0] + (g[1] - g[0]) * p) + '"></i>'; }).join('');
      var sold = 'Similar cards sold for ' + gbp(g[0]) + ' to ' + gbp(g[1]) + '.', say, hi = v > g[1];
      if (hi) say = ['Above recent sales.', ' It may take longer to sell.'];
      else if (v < g[0]) say = st.how === 'fixed' ? ['Below recent sales.', ' You could ask for more.'] : ['A low start.', ' Good for drawing in early bids.'];
      else say = ['Right in the range.', ' Buyers can see it is a fair price.'];
      $('lVerdict').className = 'l-verdict' + (hi ? ' hi' : ''); $('lVerdict').innerHTML = sold + ' <b>' + say[0] + '</b>' + say[1];
    }
    function reset() {
      var g = rng(); r.min = Math.round(g[0] * .5); r.max = Math.round(g[1] * 1.4);
      r.value = st.how === 'fixed' ? Math.round((g[0] + g[1]) / 2) : Math.round(g[0] * .7); paint();
      var c = $('lCard'); c.classList.add('pop'); clearTimeout(t); t = setTimeout(function () { c.classList.remove('pop'); }, 500);
    }
    each(document.querySelectorAll('[data-l]'), function (w) {
      w.addEventListener('click', function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return; var k = w.getAttribute('data-l'), v = b.getAttribute('data-v');
        st[k] = k === 'grade' ? +v : v; each(w.children, function (x) { x.setAttribute('aria-pressed', x === b); }); reset();
      });
    });
    r.addEventListener('input', paint); reset();
  }

  /* Question deck: each answer carries the next useful step */
  function deck() {
    var ul = $('faq'); if (!ul) return;
    var X = [
      ['user', '#d92d8a', '#8b3df0', '#fff', 'data-open="signup"', 'Join free'],
      ['shield', '#40d18d', '#1a8f6a', '#06201a', 'data-go="marketplace"', 'Browse protected listings'],
      ['trophy', '#fca927', '#e0701a', '#2a1405', 'data-go="competitions"', 'See competitions'],
      ['layers', '#7f8bff', '#4a45c9', '#fff', 'data-open="shared"', 'See the concept'],
      ['play', '#f0455f', '#a81f63', '#fff', 'data-open="watch:1"', 'Watch a live show'],
      ['tag', '#1ddcc7', '#1579a8', '#06201f', 'data-go="comps"', 'See prices in £']
    ];
    ul.innerHTML = CV.faq.map(function (q, i) {
      var x = X[i % X.length], ic = CV.icon(x[0]);
      return '<li style="--c1:' + x[1] + ';--c2:' + x[2] + ';--ci:' + x[3] + '"><div class="q-in"><button type="button" class="q-t" aria-controls="qa' + i + '"><span class="q-ic">' + ic + '</span><b>' + q[0] + '</b></button>' +
        '<div class="q-a" id="qa' + i + '" role="region" aria-label="' + q[0] + '" tabindex="-1"><span class="q-big" aria-hidden="true">' + ic + '</span><span class="q-ic">' + ic + '</span><h3>' + q[0] + '</h3><p>' + q[1] + '</p><button type="button" class="cv-btn" ' + x[4] + '>' + x[5] + '</button></div></div></li>';
    }).join('');
    var li = ul.children, wide = window.matchMedia('(min-width:1101px)');
    function open(n) { each(li, function (l, i) { l.classList.toggle('on', i === n); l.querySelector('.q-t').setAttribute('aria-expanded', i === n); }); }
    // answers are laid out at their final width so text does not reflow while a card opens
    function size() { var gap = 12 * (li.length - 1), w = (ul.clientWidth - gap) * 3 / (3 + li.length - 1) - 12; ul.style.setProperty('--open', Math.floor(w) + 'px'); }
    each(li, function (l, i) {
      l.querySelector('.q-t').addEventListener('click', function () {
        if (!wide.matches && l.classList.contains('on')) return open(-1);
        open(i); if (wide.matches) l.querySelector('.q-a').focus({ preventScroll: true });
      });
    });
    window.addEventListener('resize', size); size(); open(0);
    $('qAsk').addEventListener('submit', function (e) {
      e.preventDefault(); var v = $('qIn').value.trim(); CV.chat.open(); if (!v) return;
      $('qIn').value = ''; var m = $('cvmsg'); m.value = v; m.form.requestSubmit();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})(window.CV);
