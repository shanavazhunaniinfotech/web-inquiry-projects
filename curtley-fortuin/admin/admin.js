(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var IMG = function (id, w) { return 'https://images.unsplash.com/' + id + '?w=' + (w || 80) + '&h=' + (w || 80) + '&fit=crop&q=70'; };

  // ---------- views ----------
  function show(view, label) {
    $$('.view').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== view; });
    $$('.side-item').forEach(function (b) {
      var match = b.getAttribute('data-view') === view && (view !== 'other' || b.getAttribute('data-label') === label);
      b.classList.toggle('active', match);
    });
    if (view === 'other') $('#other-title').textContent = label;
    $('#content').scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('.side-item').forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-view'), b.getAttribute('data-label')); });
  });
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (g) { closeModal(); show(g.getAttribute('data-go')); }
  });

  // ---------- songs list ----------
  var songs = [
    { t: 'A Story To Remember', img: 'photo-1460723237483-7a6dc9d0b212', p: '0:52 – 1:22', s: 38 },
    { t: 'Midnight Letters', img: 'photo-1498038432885-c6f3f1b912ee', p: '1:05 – 1:35', s: 31 },
    { t: 'Coastline Hymn', img: 'photo-1506157786151-b8491531f063', p: '0:40 – 1:10', s: 27 },
    { t: 'Paper Lanterns', img: 'photo-1510915361894-db8b60106cb1', p: '1:12 – 1:42', s: 22 },
    { t: 'Where The River Bends', img: 'photo-1511671782779-c97d3d27a1d4', p: '0:30 – 1:00', s: 19 },
    { t: 'Sunday Kitchen', img: 'photo-1516280440614-37939bbacd81', p: '0:58 – 1:28', s: 15 }
  ];
  var total = 60;
  function row(s, fresh) {
    var tr = document.createElement('tr');
    if (fresh) tr.className = 'fresh';
    tr.innerHTML = '<td><img class="thumb" alt="" src="' + IMG(s.img) + '"></td>' +
      '<td><span class="row-title"></span>' + (s.isNew ? '<span class="badge-new">New</span>' : '') + '</td>' +
      '<td>$1.29</td><td class="mono">' + s.p + '</td><td class="yes">' + (s.bundle === false ? '—' : '✓ 5 &amp; 10') + '</td><td>' + s.s + '</td>';
    tr.querySelector('.row-title').textContent = s.t;
    return tr;
  }
  var tbody = $('#song-rows');
  songs.forEach(function (s) { tbody.appendChild(row(s)); });
  var more = document.createElement('tr');
  more.innerHTML = '<td></td><td colspan="5" class="hint">+ 54 more songs…</td>';
  tbody.appendChild(more);

  // ---------- tour ----------
  function tour(step, text) {
    $$('.tour-steps span').forEach(function (s) {
      var n = +s.getAttribute('data-step');
      s.classList.toggle('on', n === step);
      s.classList.toggle('done', n < step || step === 4);
    });
    if (text) $('#tour-text').innerHTML = text;
  }
  function focusBox(id) {
    $$('.box').forEach(function (b) { b.classList.remove('focus'); });
    if (id) $(id).classList.add('focus');
  }
  focusBox('#box-upload');

  // ---------- step 1: upload ----------
  var uploaded = false;
  function startUpload(name) {
    if (uploaded) return;
    uploaded = true;
    $('#drop').hidden = true;
    var prog = $('#upload-progress'); prog.hidden = false;
    $('#up-name').textContent = name || 'new-song-master.mp3';
    if (!$('#f-title').value.trim()) $('#f-title').value = 'Golden Hour Prayer';
    var pct = 0;
    var t = setInterval(function () {
      pct = Math.min(100, pct + 4 + Math.random() * 9);
      $('#up-fill').style.width = pct + '%';
      $('#up-pct').textContent = Math.round(pct) + '%';
      if (pct >= 100) {
        clearInterval(t);
        prog.classList.add('complete');
        $('#up-pct').textContent = '✓ Uploaded · 4:12 · 9.8 MB';
        $('#box-upload').classList.add('done');
        $('#box-preview').classList.remove('locked');
        buildWave();
        focusBox('#box-preview');
        tour(2, 'Nice. Now <b>drag the coral window</b> to the best part of the song, then press play.');
        $('#publish-btn').disabled = false;
        $('#publish-hint').textContent = 'Ready when you are.';
        $('#box-preview').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);
  }
  $('#upload-btn').addEventListener('click', function () { startUpload(); });
  var drop = $('#drop');
  ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('drag'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('drag'); }); });
  drop.addEventListener('drop', function (e) {
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    startUpload(f ? f.name : null);
  });

  // ---------- step 2: preview window ----------
  var SONG_LEN = 252, WIN = 30; // seconds
  var range = $('#window-range'), win = $('#window'), wrap = $('#wave-wrap');
  range.max = SONG_LEN - WIN;
  function buildWave() {
    var w = $('#wave'); w.innerHTML = '';
    for (var i = 0; i < 90; i++) {
      var env = Math.sin(i / 90 * Math.PI) * .6 + .3;
      var h = Math.max(6, Math.round((env * (0.55 + Math.random() * 0.45)) * 100));
      var bar = document.createElement('i'); bar.style.height = h + '%'; w.appendChild(bar);
    }
  }
  buildWave();
  var mmss = function (s) { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  var touched = false;
  function placeWindow() {
    var start = +range.value;
    win.style.left = (start / SONG_LEN * 100) + '%';
    win.style.width = (WIN / SONG_LEN * 100) + '%';
    $('#window-time').textContent = mmss(start) + ' – ' + mmss(start + WIN);
  }
  range.addEventListener('input', function () { placeWindow(); markTouched(); });
  placeWindow();
  function markTouched() {
    if (touched || !uploaded) return;
    touched = true;
    tour(2, 'Perfect spot. <b>Press "Play preview"</b> to hear what fans will hear, or go straight to Publish.');
  }
  // drag the window
  var dragging = false, offset = 0;
  win.addEventListener('pointerdown', function (e) {
    dragging = true; win.setPointerCapture(e.pointerId);
    var r = wrap.getBoundingClientRect();
    offset = e.clientX - (r.left + (+range.value / SONG_LEN) * r.width);
  });
  win.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var r = wrap.getBoundingClientRect();
    var sec = ((e.clientX - offset - r.left) / r.width) * SONG_LEN;
    range.value = Math.max(0, Math.min(SONG_LEN - WIN, Math.round(sec)));
    placeWindow(); markTouched();
  });
  win.addEventListener('pointerup', function () { dragging = false; });
  wrap.addEventListener('click', function (e) {
    if (e.target.closest('.window')) return;
    var r = wrap.getBoundingClientRect();
    range.value = Math.max(0, Math.min(SONG_LEN - WIN, Math.round(((e.clientX - r.left) / r.width) * SONG_LEN - WIN / 2)));
    placeWindow(); markTouched();
  });

  // play: a short gentle synthesized phrase + moving playhead
  var playing = false, ctx = null;
  $('#play-btn').addEventListener('click', function () {
    if (playing) return;
    playing = true;
    var btn = this; btn.textContent = '❚❚ Playing…';
    var head = $('#playhead'), start = +range.value, dur = 6000, t0 = performance.now();
    head.style.opacity = 1;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var notes = [261.6, 329.6, 392, 523.3, 392, 329.6, 349.2, 440, 523.3, 440, 392, 329.6];
      notes.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + i * 0.48;
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.07, at + 0.04); g.gain.exponentialRampToValueAtTime(0.001, at + 0.9);
        o.connect(g).connect(ctx.destination); o.start(at); o.stop(at + 1);
      });
    } catch (e) { /* audio is optional */ }
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur);
      head.style.left = ((start + k * WIN) / SONG_LEN * 100) + '%';
      if (k < 1) requestAnimationFrame(step);
      else {
        head.style.opacity = 0; playing = false; btn.textContent = '▶ Play preview';
        $('#box-preview').classList.add('done');
        focusBox('#box-publish');
        tour(3, 'Sounds good. Last step: <b>press Publish</b>. Price and bundles are already set.');
      }
    })(t0);
  });

  // artwork
  var art = 'photo-1493225457124-a3eb161ffa5f';
  $$('.art').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.art').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); art = b.getAttribute('data-img');
    });
  });

  // ---------- step 3: publish ----------
  var published = 0;
  $('#publish-btn').addEventListener('click', function () {
    var title = $('#f-title').value.trim() || 'Untitled Song';
    var inBundle = $('#f-bundle').checked, isNew = $('#f-new').checked;
    var btn = this; btn.disabled = true; btn.textContent = 'Publishing…';
    setTimeout(function () {
      btn.textContent = 'Update'; btn.disabled = false;
      $('#status-txt').textContent = 'Published';
      $('#box-publish').classList.add('done');
      focusBox(null);
      tour(4, '<b>That\'s it. Song added in under two minutes.</b> Every other part of the site works the same way.');
      published++;
      total++;
      var s = { t: title, img: art, p: $('#window-time').textContent, s: 0, isNew: isNew, bundle: inBundle };
      tbody.insertBefore(row(s, true), tbody.firstChild);
      ['#song-total', '#song-pub', '#song-count-stat'].forEach(function (id) { $(id).textContent = total; });
      $('#song-bun').textContent = 60 + (inBundle ? published : 0);
      // modal
      $('#fan-img').src = IMG(art, 300); $('#fan-img').alt = title + ' artwork';
      $('#fan-title').textContent = title;
      $('#fan-time').textContent = $('#window-time').textContent;
      $('#fan-new').hidden = !isNew;
      $('#fan-bundle').hidden = !inBundle;
      openModal();
    }, 900);
  });

  var modal = $('#modal'), lastFocus = null;
  function openModal() { lastFocus = document.activeElement; modal.hidden = false; $('#modal-x').focus(); }
  function closeModal() { if (!modal.hidden) { modal.hidden = true; if (lastFocus) lastFocus.focus(); } }
  $('#modal-x').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // ---------- bundles ----------
  function savings() {
    var p1 = +$('[data-price="1"]').value || 0, p5 = +$('[data-price="5"]').value || 0, p10 = +$('[data-price="10"]').value || 0;
    $('#save5').textContent = '$' + Math.max(0, p1 * 5 - p5).toFixed(2);
    $('#save10').textContent = '$' + Math.max(0, p1 * 10 - p10).toFixed(2);
  }
  $$('[data-price]').forEach(function (i) { i.addEventListener('input', savings); });
  savings();
  var toastEl = $('#toast'), tt;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('show'); }, 2600); }
  $('#save-prices').addEventListener('click', function () { toast('Prices saved. The shop and bundle builder are updated.'); });
})();
