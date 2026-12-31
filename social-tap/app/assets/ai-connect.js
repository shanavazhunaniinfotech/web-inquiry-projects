/* Social Tap · "Connect your AI" (Neil, 15 Dec 8:41 PM)
   Brands and creators can connect their own AI accounts (mocked). Connected: Social Tap uses theirs.
   Nothing connected: Social Tap AI is used, charged per creation (Creator Studio asks first).
   Renders into any [data-ai-connect="brand|creator"]. API: window.stAI.list(role), .has(role, id), .set(role, ids), .PROVIDERS, .PRICE */
(function () {
  var PROVIDERS = [
    { id: 'chatgpt', n: 'ChatGPT', by: 'OpenAI', ic: '<img src="' + new URL('../../img/logos/openai.svg', document.currentScript.src).href + '" alt="">', good: 'Captions, scripts and ideas' },
    { id: 'claude', n: 'Claude', by: 'Anthropic', ic: '<i class="ph-bold ph-asterisk" style="color:#D9773F"></i>', bg: '#FBEDE6', good: 'Briefs, scripts and long captions' },
    { id: 'gemini', n: 'Gemini', by: 'Google', ic: '<i class="ph-fill ph-sparkle" style="color:#4A7BFF"></i>', bg: '#EAF0FF', good: 'Images and quick edits' },
    { id: 'copilot', n: 'Copilot', by: 'Microsoft', ic: '<i class="ph-fill ph-windows-logo" style="color:#0F6CBD"></i>', bg: '#E8F1FB', good: 'Copy and ideas' },
    { id: 'heygen', n: 'HeyGen', by: 'HeyGen', ic: '<i class="ph-fill ph-play" style="color:#6B4BFF"></i>', bg: '#F1ECFF', good: 'Talking-head and avatar videos' },
    { id: 'runway', n: 'Runway', by: 'Runway', ic: '<b style="font-family:var(--f-display);font-weight:900">R</b>', bg: '#0E0E12', fg: '#fff', good: 'Video clips and edits' },
    { id: 'elevenlabs', n: 'ElevenLabs', by: 'ElevenLabs', ic: '<i class="ph-fill ph-waveform"></i>', good: 'Voiceovers and audio' },
    { id: 'canva', n: 'Canva AI', by: 'Canva', ic: '<img src="' + new URL('../../img/logos/canva.svg', document.currentScript.src).href + '" alt="">', bg: '#E6F7FB', good: 'Designs, posts and thumbnails' }
  ];
  var PRICE = 0.4; // Social Tap AI, per creation (mock)
  var key = function (role) { return 'st-ai-conn-' + role; };
  // the demo creator already connected some tools in Creator Studio; a new sign-up starts with none
  var SEED = { creator: ['chatgpt', 'claude', 'gemini', 'heygen', 'canva'], brand: [] };
  function list(role) { try { var v = JSON.parse(localStorage.getItem(key(role))); return Array.isArray(v) ? v : (SEED[role] || []).slice(); } catch (e) { return (SEED[role] || []).slice(); } }
  function set(role, ids) { try { localStorage.setItem(key(role), JSON.stringify(ids)); } catch (e) { /* private mode */ } document.dispatchEvent(new CustomEvent('st-ai-change', { detail: role })); }
  function has(role, id) { return list(role).indexOf(id) > -1; }
  var byId = function (id) { return PROVIDERS.filter(function (p) { return p.id === id; })[0]; };
  window.stAI = { PROVIDERS: PROVIDERS, PRICE: PRICE, list: list, set: set, has: has, byId: byId };

  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var toast = function (t) { if (window.stToast) window.stToast(t); };
  function logo(p) { return '<span class="aic-logo" style="' + (p.bg ? 'background:' + p.bg + ';' : '') + (p.fg ? 'color:' + p.fg : '') + '">' + p.ic + '</span>'; }
  function paint(box) {
    var role = box.dataset.aiConnect, on = list(role);
    box.innerHTML = '<div class="aic-head"><div><h2 class="aic-title"><i class="ph-duotone ph-plugs-connected"></i>' + (box.dataset.aicTitle ? esc(box.dataset.aicTitle) : 'Connect your AI <small>optional</small>') + '</h2>'
      + '<p class="small muted">Already pay for ChatGPT, Claude, Gemini or another AI tool? Connect it and Social Tap uses <b>your</b> account for AI work. Skip this and Social Tap\'s own AI is used instead.</p></div></div>'
      + '<div class="aic-grid">' + PROVIDERS.map(function (p) {
        var c = on.indexOf(p.id) > -1;
        return '<div class="aic-item' + (c ? ' is-on' : '') + '">' + logo(p) + '<div class="aic-t"><b>' + p.n + '</b><small>' + p.good + '</small></div>'
          + '<button type="button" class="btn btn-xs ' + (c ? 'btn-ghost' : 'btn-soft') + '" data-aic="' + p.id + '" aria-label="' + (c ? 'Disconnect ' : 'Connect ') + p.n + '">' + (c ? '<i class="ph-bold ph-check"></i>Connected' : '<i class="ph-bold ph-plug"></i>Connect') + '</button></div>';
      }).join('') + '</div>'
      + '<p class="aic-now small"><i class="ph-duotone ph-info"></i>' + (on.length ? 'Social Tap will use your ' + on.map(function (id) { return byId(id).n; }).join(', ') + '. You can change this any time in Settings.' : 'Nothing connected: Social Tap AI is used. ' + (role === 'creator' ? 'In Creator Studio it costs £' + PRICE.toFixed(2) + ' per creation, and we always ask first.' : 'It\'s included in your plan.')) + '</p>';
  }
  function connect(role, id, done) {
    var p = byId(id), old = document.getElementById('m-aic'); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'modal'; m.id = 'm-aic'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'aic-h');
    m.innerHTML = '<div class="modal-box" style="width:min(460px,100%)"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>'
      + '<div class="row" style="gap:12px">' + logo(p) + '<div><h2 id="aic-h" style="font-size:20px;font-weight:900">Connect ' + p.n + '</h2><p class="small muted">' + p.by + ' opens in a new window so you can sign in there. Social Tap never sees your password.</p></div></div>'
      + '<ul class="aic-perm mt-16"><li><i class="ph-bold ph-check"></i>Use ' + p.n + ' to create content you ask for</li><li><i class="ph-bold ph-check"></i>Any ' + p.by + ' charges go to your own ' + p.n + ' plan</li><li><i class="ph-bold ph-x"></i>We can\'t see your other chats or files</li></ul>'
      + '<p class="xs muted mt-12">Prototype: this skips the real ' + p.by + ' sign-in.</p>'
      + '<div class="row mt-16" style="justify-content:flex-end;gap:10px"><button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-aic-ok><i class="ph-bold ph-plug"></i>Allow and connect</button></div></div>';
    document.body.appendChild(m); m.classList.add('is-on'); m.querySelector('[data-aic-ok]').focus();
    m.querySelector('[data-aic-ok]').addEventListener('click', function () {
      var l = list(role); if (l.indexOf(id) < 0) l.push(id); set(role, l); m.classList.remove('is-on'); toast(p.n + ' connected. Social Tap will use your account'); if (done) done();
    });
  }
  // disconnecting asks first (C-271)
  function disconnect(role, id) {
    var p = byId(id), old = document.getElementById('m-aic'); if (old) old.remove();
    var rest = list(role).filter(function (x) { return x !== id; });
    var m = document.createElement('div'); m.className = 'modal'; m.id = 'm-aic'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'aic-h');
    m.innerHTML = '<div class="modal-box" style="width:min(460px,100%)"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>'
      + '<div class="row" style="gap:12px">' + logo(p) + '<div><h2 id="aic-h" style="font-size:20px;font-weight:900">Disconnect ' + p.n + '?</h2><p class="small muted">Social Tap stops using your ' + p.n + ' account. Nothing you have made is deleted.' + (rest.length ? '' : ' Social Tap\'s own AI is used instead.') + ' You can connect it again at any time.</p></div></div>'
      + '<div class="row mt-16" style="justify-content:flex-end;gap:10px"><button class="btn btn-ghost" data-close>Keep connected</button><button class="btn btn-primary" data-aic-off><i class="ph-bold ph-plugs"></i>Disconnect</button></div></div>';
    document.body.appendChild(m); void m.offsetWidth; m.classList.add('is-on'); m.querySelector('[data-aic-off]').focus();
    m.querySelector('[data-aic-off]').addEventListener('click', function () {
      set(role, list(role).filter(function (x) { return x !== id; })); m.classList.remove('is-on'); toast(p.n + ' disconnected');
      var b = document.querySelector('[data-ai-connect] [data-aic="' + id + '"]'); if (b) b.focus({ preventScroll: true });
    });
  }
  window.stAI.connect = connect;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aic]'); if (!b) return;
    var box = b.closest('[data-ai-connect]'), role = box ? box.dataset.aiConnect : (document.body.dataset.role || 'creator'), id = b.dataset.aic;
    if (has(role, id)) disconnect(role, id);
    else connect(role, id);
  });
  document.addEventListener('st-ai-change', function () { document.querySelectorAll('[data-ai-connect]').forEach(paint); });
  document.querySelectorAll('[data-ai-connect]').forEach(paint);
})();
