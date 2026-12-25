/* Version B: builds the service deck, the live wall, the ticker and the FAQ from shared data. */
(function (CV) {
  function build() {
    var deck = document.getElementById('deck');
    if (deck) deck.innerHTML = CV.modules.map(function (m, i) {
      return '<button type="button" class="b-dc" data-go="' + m.id + '" style="--c1:' + m.c1 + ';--c2:' + m.c2 + '"><span class="b-dn">0' + (i + 1) + '</span>' +
        '<span class="b-dp"><img src="' + CV.img(m.photo[0], m.photo[1], 500) + '" alt="" loading="lazy" width="500" height="380"></span>' +
        '<span class="b-di' + (m.dark ? ' dk' : '') + '">' + CV.icon(m.icon) + '</span><b>' + m.title + '</b><small>' + m.sub.replace(/&/g, '&amp;') + '</small>' +
        (m.id === 'competitions' ? '<em>Free entry route available</em>' : '') + (m.id === 'shared-ownership' ? '<em>Concept preview</em>' : '') + '</button>';
    }).join('');

    var t = document.getElementById('ticker');
    if (t) { var one = CV.comps.slice(0, 10).map(function (c) { return '<span>' + c.title + ' ' + c.grade + ' <b>£' + c.last.toLocaleString('en-GB') + '</b> <i class="' + (c.change >= 0 ? 'up' : 'dn') + '">' + (c.change >= 0 ? '▲ +' : '▼ ') + c.change + '%</i></span>'; }).join('') + '<span class="eg">Example data</span>'; t.innerHTML = one + one; }

    var live = CV.shows.filter(function (s) { return s.live; });
    var top = live.reduce(function (a, b) { return b.viewers > a.viewers ? b : a; }, live[0]);
    var rest = live.filter(function (s) { return s !== top; });
    var feat = document.getElementById('feat');
    if (feat) feat.innerHTML = '<button type="button" class="b-feat" data-open="watch:' + top.id + '"><img src="' + CV.img(top.img[0], top.img[1], 1000) + '" alt="" width="1000" height="640"><span class="cv-live">LIVE</span><span class="cv-view">' + CV.icon('eye') + ' ' + top.viewers + '</span><span class="b-feat-t"><small>' + top.kind + ' · ' + top.host + '</small><b>' + top.title + '</b><span class="b-joinbtn">Join Live ' + CV.icon('arrow') + '</span></span></button>';
    var per = 3, pg = 1, list = document.getElementById('side'), cnt = document.getElementById('side-c'), pv = document.getElementById('side-p'), nx = document.getElementById('side-n');
    function paint() {
      var pages = Math.ceil(rest.length / per); pg = Math.max(1, Math.min(pg, pages)); var a = (pg - 1) * per;
      list.innerHTML = rest.slice(a, a + per).map(function (s) {
        return '<li><button type="button" class="b-row" data-open="watch:' + s.id + '"><span class="b-rt"><img src="' + CV.img(s.img[0], s.img[1], 240) + '" alt="" loading="lazy" width="240" height="160"><span class="cv-live">LIVE</span></span><span class="b-rb"><b>' + s.title + '</b><small>' + s.kind + ' · ' + s.host + '</small><em>' + CV.icon('eye') + ' ' + s.viewers + ' watching</em></span><span class="b-rj">Join Live</span></button></li>';
      }).join('');
      cnt.textContent = 'Showing ' + (a + 1) + '–' + Math.min(rest.length, a + per) + ' of ' + rest.length; pv.disabled = pg <= 1; nx.disabled = pg >= pages;
    }
    if (list) { pv.addEventListener('click', function () { pg--; paint(); }); nx.addEventListener('click', function () { pg++; paint(); }); paint(); }

    ask();
    // hero slider: repeat each column once so the loop has no gap
    [].forEach.call(document.querySelectorAll('.b-col'), function (col) {
      [].slice.call(col.children).forEach(function (x) { var y = x.cloneNode(true), im = y.querySelector('img'), k = im.getAttribute('data-img').split(','); im.src = CV.img(k[0], +k[1], +k[2]); y.classList.add('dup'); y.tabIndex = -1; y.setAttribute('aria-hidden', 'true'); col.appendChild(y); });
    });
    reviews();
    // protection case: pointing at or tapping a protection lights its screw and updates the card
    var ps = document.getElementById('pStage');
    if (ps) { var its = [].slice.call(ps.querySelectorAll('.p-it')), pick = function (n) {
      if (ps.getAttribute('data-on') === String(n + 1)) return; var x = its[n];
      ps.setAttribute('data-on', n + 1); its.forEach(function (y, k) { y.setAttribute('aria-pressed', k === n); });
      document.getElementById('pIc').innerHTML = x.querySelector('.p-ic').innerHTML; document.getElementById('pT').textContent = x.getAttribute('data-t'); document.getElementById('pS').textContent = x.getAttribute('data-s');
    };
      its.forEach(function (x, n) { ['click', 'focus', 'mouseenter'].forEach(function (e) { x.addEventListener(e, function () { pick(n); }); }); }); }
    window.dispatchEvent(new Event('resize'));
  }

  /* Questions: the host answers on screen (wide), or right under the question (narrow) */
  function ask() {
    var box = document.getElementById('faq'), talk = document.getElementById('hTalk'); if (!box) return;
    // icon, button action and text for each question, in the order of CV.faq
    var X = [
      ['user', 'data-open="signup"', 'Join free'], ['shield', 'data-go="marketplace"', 'Browse protected listings'], ['trophy', 'data-go="competitions"', 'See competitions'],
      ['layers', 'data-open="shared"', 'See the concept'], ['play', 'data-open="watch:1"', 'Watch a live show'], ['tag', 'data-go="comps"', 'See prices in £']
    ];
    var FQ = CV.faq, OWN = window.CV_ASK; // other pages bring their own questions
    if (OWN) { FQ = OWN; X = OWN.map(function (q) { return [q[2], q[3], q[4]]; }); }
    var wide = window.matchMedia('(min-width:901px)');
    var act = function (i) { var x = X[i % X.length]; if (OWN && x[1].charAt(0) !== '@') return '<a class="cv-btn" href="' + x[1] + '">' + x[2] + '</a>'; if (OWN) return '<button type="button" class="cv-btn" ' + x[1].slice(1) + '>' + x[2] + '</button>'; return '<button type="button" class="cv-btn" ' + x[1] + '>' + x[2] + '</button>'; };
    box.innerHTML = FQ.map(function (q, i) {
      return '<div class="h-q"><button type="button" class="h-b" aria-controls="ha' + i + '"><span class="h-ic">' + CV.icon(X[i % X.length][0]) + '</span><b>' + q[0] + '</b><i></i></button><div class="h-a" id="ha' + i + '"><div><p>' + q[1] + '</p>' + act(i) + '</div></div></div>';
    }).join('');
    var rows = [].slice.call(box.children);
    function open(n) {
      rows.forEach(function (r, i) { r.classList.toggle('on', i === n); r.firstChild.setAttribute('aria-expanded', i === n); });
      if (n >= 0) talk.innerHTML = '<p class="h-you">' + FQ[n][0] + '</p><div class="h-say"><p>' + FQ[n][1] + '</p>' + act(n) + '</div>';
    }
    rows.forEach(function (r, i) { r.firstChild.addEventListener('click', function () { if (r.classList.contains('on')) { if (!wide.matches) open(-1); return; } open(i); }); });
    wide.addEventListener('change', function () { if (wide.matches && !box.querySelector('.on')) open(0); });
    document.getElementById('hAsk').addEventListener('submit', function (e) {
      e.preventDefault(); var f = document.getElementById('hIn'), v = f.value.trim(); CV.chat.open(); if (!v) return;
      f.value = ''; var m = document.getElementById('cvmsg'); m.value = v; m.form.requestSubmit();
    });
    open(0);
  }

  /* Reviews: each reviewer is a collector card, matched to the service they talk about */
  function reviews() {
    var $ = function (id) { return document.getElementById(id); }; if (!$('rStage')) return;
    // service shown, icon, colours, phrase to highlight, button action, button text
    var M = [
      ['Comps', 'bars', '#1ddcc7', '#1467a8', 'Comps saved me from underpricing', 'data-go', 'comps', 'Check a card’s value'],
      ['Protected selling', 'shield', '#40d18d', '#0f7a5c', 'I post with confidence', 'data-open', 'signup', 'Start selling free'],
      ['Live shows', 'play', '#ff4fa8', '#7c2bd6', 'like being in a card shop with a hundred mates', 'data-open', 'watch:1', 'Watch a live show'],
      ['Getting started', 'sparkles', '#9b6bff', '#4a35d8', 'Joining took a minute', 'data-open', 'signup', 'Join free'],
      ['Rip & Ship', 'box', '#fba424', '#d6452f', 'built for UK collectors', 'data-go', 'rip-and-ship', 'See Rip & Ship'],
      ['Price alerts', 'bell', '#5f8bff', '#3a2fb8', 'the moment a card I wanted dropped', 'data-open', 'alert', 'Set a price alert']
    ];
    var esc = function (s) { return s.replace(/&/g, '&amp;'); }, R = CV.testimonials, n = 0, hand = $('rHand'), go = $('rGo');
    hand.innerHTML = R.map(function (r, i) {
      var m = M[i];
      return '<button type="button" class="r-pick" data-r="' + i + '" style="--c1:' + m[2] + ';--c2:' + m[3] + '"><i>' + CV.icon(m[1]) + '</i><span><b>' + r[0] + '</b><small>' + esc(m[0]) + '</small></span></button>';
    }).join('');
    function show(i, moved) {
      n = (i + R.length) % R.length; var r = R[n], m = M[n], st = $('rStage'), c = $('rCard');
      st.style.setProperty('--c1', m[2]); st.style.setProperty('--c2', m[3]);
      c.innerHTML = '<div class="r-in"><div class="r-top"><b>' + r[0] + '</b><span>5<small>/5</small></span></div><div class="r-art">' + CV.icon(m[1]) + '<em>' + r[0].charAt(0) + '</em></div><div class="r-info"><b>' + r[1] + '</b><span>' + esc(r[2]) + '</span></div></div>';
      $('rSay').innerHTML = '<p class="r-used">On ' + esc(m[0]) + '</p><blockquote>“' + r[3].replace(m[4], '<mark>' + m[4] + '</mark>') + '”</blockquote><figcaption><span class="r-stars" role="img" aria-label="5 out of 5 stars"></span><b>' + r[0] + '</b> ' + r[1] + '</figcaption>';
      go.removeAttribute('data-go'); go.removeAttribute('data-open'); go.setAttribute(m[5], m[6]); go.textContent = m[7];
      $('rCount').textContent = (n + 1) + ' of ' + R.length;
      [].forEach.call(hand.children, function (b, k) { b.setAttribute('aria-pressed', k === n); });
      if (!moved) return;
      var p = hand.children[n]; hand.scrollTo({ left: p.offsetLeft - hand.offsetLeft - 20, behavior: 'smooth' });
      st.classList.remove('deal'); void st.offsetWidth; st.classList.add('deal');
    }
    hand.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) show(+b.getAttribute('data-r'), true); });
    $('rPrev').addEventListener('click', function () { show(n - 1, true); }); $('rNext').addEventListener('click', function () { show(n + 1, true); });
    show(0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})(window.CV);
