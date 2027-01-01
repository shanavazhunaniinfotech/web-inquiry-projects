/* Brand look: cover, logo, brand assets, colours and fonts, shared by Brand profile, Settings and sign up (QA B-302, B-303).
   Kept in this browser as st-br-look. app.js shows the saved logo on every page. */
(function () {
  'use strict';
  var KEY = 'st-br-look', IMG = '../../../img/', $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var COLS = ['#4A2C1D', '#6DBE45', '#FBF1DE', '#F7C6DF'], FONTS = ['Inter', 'Archivo', 'Bebas Neue', 'Poppins'], MAXM = 12, MAXC = 8;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var toast = function (m, w) { window.stToast(esc(m), w); };
  function get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function set(o) { var v = get(); Object.keys(o).forEach(function (k) { if (o[k] == null) delete v[k]; else v[k] = o[k]; }); try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch (e) { toast('That could not be saved. This browser is out of space, so remove an older upload first.', 'warn'); return false; } }
  var cols = function () { return get().cols || COLS.slice(); }, fonts = function () { return get().fonts || ['Inter', 'Archivo']; }, media = function () { return get().media || []; };

  // ---------- choosing a picture: the real file window, and a small copy that fits in this browser
  function pick(cb) {
    var i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.hidden = true; i.dataset.pick = ''; document.body.appendChild(i);
    i.addEventListener('change', function () { var f = i.files[0]; i.remove(); if (f) cb(f); }); i.addEventListener('cancel', function () { i.remove(); }); i.click();
  }
  // mode: 'fill' crops to W x H, 'fit' shows the whole picture on white, 'keep' only makes it smaller
  function picture(f, W, H, mode, cb) {
    if (!/^image\/(jpe?g|png|webp|gif|avif)$/.test(f.type)) return toast('That file is not a picture. Choose a JPG, PNG or WebP.', 'warn');
    if (f.size > 15e6) return toast('That file is too big. Choose a picture under 15 MB.', 'warn');
    var u = URL.createObjectURL(f), i = new Image();
    i.onload = function () {
      var w = i.naturalWidth, h = i.naturalHeight, k = mode === 'fill' ? Math.max(W / w, H / h) : Math.min(W / w, H / h), c = document.createElement('canvas'), x;
      if (mode === 'keep') { k = Math.min(1, k); W = Math.max(1, Math.round(w * k)); H = Math.max(1, Math.round(h * k)); }
      c.width = W; c.height = H; x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(i, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k); URL.revokeObjectURL(u); cb(c.toDataURL('image/jpeg', .84));
    };
    i.onerror = function () { URL.revokeObjectURL(u); toast('That file could not be opened. Try another picture.', 'warn'); }; i.src = u;
  }

  // ---------- one pop-up, filled for each job
  function modal(title, html) {
    var from = document.activeElement, m = $('#m-look');
    if (!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'm-look'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'm-look-t'); document.body.appendChild(m); }
    m.innerHTML = '<div class="modal-box" style="width:min(480px,100%)"><button type="button" class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><h2 id="m-look-t" style="font-size:22px;font-weight:900;padding-right:44px;overflow-wrap:anywhere">' + esc(title) + '</h2>' + html + '</div>';
    requestAnimationFrame(function () { m.classList.add('is-on'); setTimeout(function () { var f = $('[data-first]', m) || $('.modal-x', m); if (f) f.focus({ preventScroll: true }); }, 40); });
    var seen = 0, o = new MutationObserver(function () { if (m.classList.contains('is-on')) { seen = 1; return; } if (!seen) return; o.disconnect(); if (from && from.isConnected) from.focus({ preventScroll: true }); }); o.observe(m, { attributes: true, attributeFilter: ['class'] });
    return m;
  }
  var hide = function () { $('#m-look').classList.remove('is-on'); };
  var foot = function (l, r) { return '<div class="row wrap mt-16" style="justify-content:space-between;gap:10px"><div class="row wrap" style="gap:8px">' + l + '</div><div class="row wrap" style="gap:8px;margin-left:auto">' + r + '</div></div>'; };
  var on = function (m, s, fn) { var b = $(s, m); if (b) b.addEventListener('click', fn); };

  // ---------- cover and logo
  var WHAT = { cover: { n: 'Cover', w: 1600, h: 400, mode: 'fill' }, logo: { n: 'Logo', w: 320, h: 320, mode: 'fit' } };
  function choose(k) { var w = WHAT[k]; pick(function (f) { picture(f, w.w, w.h, w.mode, function (d) { var o = {}; o[k] = d; if (!set(o)) return; draw(); toast(w.n + ' updated'); }); }); }
  function change(k) {
    var w = WHAT[k], now = get()[k]; if (!now) return choose(k);
    var m = modal('Edit ' + w.n.toLowerCase(), '<img src="' + esc(now) + '" alt="Your ' + w.n.toLowerCase() + ' now" style="display:block;margin:16px auto 0;border:1px solid var(--line);' + (k === 'logo' ? 'width:140px;height:140px;border-radius:50%' : 'width:100%;border-radius:14px') + '">' + foot('<button type="button" class="btn btn-ghost" data-orig><i class="ph-bold ph-arrow-counter-clockwise"></i>Use the original</button>', '<button type="button" class="btn btn-primary" data-new data-first><i class="ph-bold ph-upload-simple"></i>Choose a picture</button>'));
    on(m, '[data-new]', function () { hide(); choose(k); });
    on(m, '[data-orig]', function () { var o = {}; o[k] = null; set(o); hide(); draw(); toast('Original ' + w.n.toLowerCase() + ' is back'); });
  }
  function drawLook() {
    var v = get();
    $$('img[data-look-cover]').forEach(function (i) { if (!i.dataset.orig) i.dataset.orig = i.getAttribute('src'); i.src = v.cover || i.dataset.orig; i.style.objectPosition = v.cover ? '50% 50%' : ''; });
    if (window.stBrandLogo) window.stBrandLogo();
  }

  // ---------- brand assets: open any picture, add your own
  function drawMedia() {
    var box = $('[data-look-media]'); if (!box) return; $$('[data-mine]', box).forEach(function (x) { x.remove(); });
    var add = $('.bp-add', box);
    media().forEach(function (a, n) { var b = document.createElement('button'); b.type = 'button'; b.className = 'thumb'; b.dataset.asset = a.name; b.dataset.mine = n; b.setAttribute('aria-label', 'Open ' + a.name); b.innerHTML = '<img src="' + esc(a.src) + '" alt="">'; box.insertBefore(b, add); });
  }
  // the picture on the whole screen; a click or Esc goes back to the pop-up
  function fullScreen(src, name) {
    var from = document.activeElement, o = document.createElement('button'); o.type = 'button'; o.id = 'lk-full'; o.setAttribute('aria-label', 'Close full-size picture'); o.innerHTML = '<img src="' + esc(src) + '" alt="' + esc(name) + '"><span class="lk-x" aria-hidden="true"><i class="ph-bold ph-x"></i></span>';
    var shut = function () { document.removeEventListener('keydown', key, true); o.remove(); if (from && from.isConnected) from.focus({ preventScroll: true }); };
    var key = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); shut(); } else if (e.key === 'Tab') { e.preventDefault(); e.stopImmediatePropagation(); } };
    o.addEventListener('click', function (e) { e.stopPropagation(); shut(); }); document.addEventListener('keydown', key, true); document.body.appendChild(o); o.focus({ preventScroll: true });
  }
  function openAsset(b) {
    var im = $('img', b), mine = b.dataset.mine, name = b.dataset.asset, logo = b.classList.contains('logo-mark');
    var m = modal(name, (im ? '<button type="button" class="lk-pic" data-full aria-label="Open ' + esc(name) + ' full screen"><img src="' + esc(im.src) + '" alt="' + esc(name) + '"></button>' : '<span class="logo-mark" style="width:180px;height:180px;font-size:42px;margin:20px auto 0">' + b.innerHTML + '</span>')
      + '<p class="muted small mt-12">' + (logo ? 'Your logo. It shows on your profile, campaigns and messages.' : mine != null ? 'Added by you.' : 'From your content library.') + '</p>'
      + foot(mine != null ? '<button type="button" class="btn btn-ghost" data-del><i class="ph-bold ph-trash"></i>Remove</button>' : logo ? '<button type="button" class="btn btn-ghost" data-logo><i class="ph-bold ph-pencil-simple"></i>Edit logo</button>' : '<a class="btn btn-ghost" href="../library/"><i class="ph-bold ph-folder-open"></i>Open library</a>', im ? '<a class="btn btn-primary" download="' + esc(mine != null ? name.replace(/\.[^.]+$/, '') + '.jpg' : name + '.jpg') + '" href="' + esc(im.src) + '"><i class="ph-bold ph-download-simple"></i>Download</a>' : '<button type="button" class="btn btn-primary" data-close>Close</button>'));
    if (im) { // the pop-up takes the shape of the picture, as large as the screen allows, with no empty sides (QA B-303)
      var w = im.naturalWidth || 1, h = im.naturalHeight || 1; m.firstChild.style.cssText = '--r:' + (w / h).toFixed(4) + ';--w:min(calc((100dvh - 290px) * var(--r)),' + Math.round(Math.max(w * 1.4, 300)) + 'px,900px);width:min(100%,max(380px,calc(var(--w) + 56px)))';
      on(m, '[data-full]', function () { fullScreen(im.src, name); });
    }
    on(m, '[data-logo]', function () { hide(); change('logo'); });
    on(m, '[data-del]', function () { var a = media(); a.splice(+mine, 1); set({ media: a }); hide(); drawMedia(); toast(name + ' removed'); });
  }
  function addAsset() {
    if (media().length >= MAXM) return toast('You can add up to ' + MAXM + ' pictures here. Remove one first, or use your library.', 'warn');
    pick(function (f) { picture(f, 900, 900, 'keep', function (d) { var a = media(), had = a.some(function (x) { return x.name === f.name; }); a = a.filter(function (x) { return x.name !== f.name; }); a.push({ name: f.name, src: d }); if (!set({ media: a })) return; drawMedia(); toast(f.name + (had ? ' replaced with the new file' : ' added to your brand assets')); }); });
  }

  // ---------- colours
  function drawCols() {
    $$('[data-look-cols]').forEach(function (box) {
      var c = cols();
      box.innerHTML = c.map(function (x, i) { return '<button type="button" data-col="' + i + '" style="--c:' + esc(x) + '" aria-label="Edit colour ' + esc(x) + '" title="' + esc(x) + '">' + (box.dataset.lookCols === 'codes' ? esc(x) : '') + '</button>'; }).join('') + (c.length < MAXC ? '<button type="button" class="is-add" data-col="new" aria-label="Add colour"><i class="ph-bold ph-plus"></i>' + (box.dataset.lookCols === 'codes' ? 'Add' : '') + '</button>' : '');
    });
  }
  function editCol(i) {
    var c = cols(), isNew = i === 'new', was = isNew ? '#E6197F' : c[+i];
    var m = modal(isNew ? 'Add a brand colour' : 'Edit brand colour', '<div class="row mt-16" style="gap:14px;align-items:flex-end;flex-wrap:nowrap"><input type="color" value="' + esc(was) + '" aria-label="Pick a colour" style="flex:none;width:64px;height:52px;padding:4px;border:1px solid var(--line);border-radius:14px;background:#fff;cursor:pointer"><div class="field" style="flex:1;min-width:0"><label for="lk-hex">Colour code</label><input class="input" id="lk-hex" maxlength="7" autocomplete="off" spellcheck="false" value="' + esc(was) + '" data-first></div></div><p class="field-err" id="lk-err" role="alert" hidden></p>'
      + foot(isNew ? '' : '<button type="button" class="btn btn-ghost" data-copy><i class="ph-bold ph-copy"></i>Copy code</button>' + (c.length > 1 ? '<button type="button" class="btn btn-ghost" data-del><i class="ph-bold ph-trash"></i>Remove</button>' : ''), '<button type="button" class="btn btn-primary" data-ok><i class="ph-bold ph-check"></i>' + (isNew ? 'Add colour' : 'Save colour') + '</button>'));
    var hex = $('#lk-hex', m), pk = $('input[type=color]', m), er = $('#lk-err', m);
    var val = function () { var v = hex.value.trim().replace(/^#?/, '#').toUpperCase(); return /^#[0-9A-F]{3}$/.test(v) ? '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3] : /^#[0-9A-F]{6}$/.test(v) ? v : null; };
    var bad = function (t) { er.textContent = t || ''; er.hidden = !t; hex.toggleAttribute('aria-invalid', !!t); if (t) { hex.setAttribute('aria-invalid', 'true'); hex.setAttribute('aria-describedby', 'lk-err'); hex.focus(); } else hex.removeAttribute('aria-describedby'); };
    pk.addEventListener('input', function () { hex.value = pk.value.toUpperCase(); bad(); }); hex.addEventListener('input', function () { var v = val(); if (v) { pk.value = v; bad(); } });
    var ok = function () {
      var v = val(); if (!v) return bad('Enter a colour code like #4A2C1D.'); if (c.some(function (x, n) { return x === v && String(n) !== String(i); })) return bad('You already have this colour.');
      if (isNew) c.push(v); else c[+i] = v; if (!set({ cols: c })) return; hide(); drawCols(); toast(isNew ? v + ' added to your brand colours' : 'Colour saved');
    };
    on(m, '[data-ok]', ok); hex.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok(); });
    on(m, '[data-copy]', function () { var v = val() || was, done = function () { toast(v + ' copied'); }; if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, function () { hex.select(); toast('Press Ctrl and C to copy', 'warn'); }); else { hex.select(); document.execCommand('copy'); done(); } });
    on(m, '[data-del]', function () { c.splice(+i, 1); set({ cols: c }); hide(); drawCols(); toast(was + ' removed'); });
  }

  // ---------- fonts
  var ROLE = [['Primary', 'body text'], ['Accent', 'headlines']];
  function loadFont(n) { if (n !== 'Poppins' || $('#lk-pop')) return; var l = document.createElement('link'); l.id = 'lk-pop'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap'; document.head.appendChild(l); }
  var fam = function (n, i) { return "font-family:'" + n + "',Inter,sans-serif" + (i ? ';font-style:italic' : ''); };
  function drawFonts() {
    var f = fonts(); f.forEach(loadFont);
    $$('[data-look-font]').forEach(function (b) { var i = +b.dataset.lookFont; b.innerHTML = '<b style="' + fam(f[i], i) + '">Aa</b><div><span class="strong small">' + esc(f[i]) + '</span><small>' + ROLE[i][0] + ' · ' + ROLE[i][1] + '</small></div><i class="ph-bold ph-pencil-simple" aria-hidden="true"></i>'; b.setAttribute('aria-label', 'Change ' + ROLE[i][0].toLowerCase() + ' font, now ' + f[i]); });
    var s = $('#a-font'); if (s) s.value = f[0];
  }
  function saveFont(i, n) { var f = fonts(); f[i] = n; if (!set({ fonts: f })) return; drawFonts(); toast(ROLE[i][0] + ' font is now ' + n); }
  function editFont(i) {
    var f = fonts(); FONTS.forEach(loadFont);
    var m = modal('Choose your ' + ROLE[i][0].toLowerCase() + ' font', '<p class="muted small mt-8">Used for ' + ROLE[i][1] + ' in your campaigns and posts.</p><div class="stack mt-16" style="gap:8px">' + FONTS.map(function (n) { var me = n === f[i]; return '<button type="button" class="bp-font' + (me ? ' is-on' : '') + '" data-f="' + n + '" aria-pressed="' + me + '"' + (me ? ' data-first' : '') + '><b style="' + fam(n, i) + '">Aa</b><div><span class="strong small">' + n + '</span><small style="' + fam(n, i) + '">Great coffee, made local</small></div>' + (me ? '<i class="ph-fill ph-check-circle" aria-hidden="true"></i>' : '') + '</button>'; }).join('') + '</div>');
    m.firstChild.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (!b) return; hide(); saveFont(i, b.dataset.f); });
  }

  function draw() { drawLook(); drawMedia(); drawCols(); drawFonts(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-look], [data-asset], [data-col], [data-look-font]'); if (!b) return;
    if (b.dataset.look === 'add') addAsset(); else if (b.dataset.look) change(b.dataset.look); else if (b.dataset.asset) openAsset(b); else if (b.dataset.col) editCol(b.dataset.col); else editFont(+b.dataset.lookFont);
  });
  var sel = $('#a-font'); if (sel) sel.addEventListener('change', function () { saveFont(0, sel.value); });
  draw(); if (sel) setTimeout(drawFonts, 0);
})();
