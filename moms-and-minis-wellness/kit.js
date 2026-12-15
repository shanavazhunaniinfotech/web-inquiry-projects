/* Shared script for the planning pages */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function money(v) { return '$' + Math.round(v).toLocaleString('en-US'); }

  /* Pricing builder */
  var items = $('#items');
  if (items) {
    var disc = $('#disc');
    var calc = function () {
      var val = $$('input', items).reduce(function (s, i) { return s + (i.checked ? +i.dataset.v : 0); }, 0);
      var d = +disc.value, price = Math.round(val * (1 - d / 100) / 5) * 5;
      $('#rDisc').textContent = d + '%';
      $('#rPrice').textContent = money(price);
      $('#rDay').textContent = 'about $' + (price / 365).toFixed(2) + ' a day';
      $('#rVal').textContent = money(val);
      $('#rSave').textContent = money(val - price);
      $('#rMo').textContent = money(Math.ceil(price / 12)) + '/mo';
    };
    items.addEventListener('change', calc);
    disc.addEventListener('input', calc);
    calc();
  }

  /* Copy buttons */
  var toastEl, tId;
  function toast(m) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tId);
    tId = setTimeout(function () { toastEl.classList.remove('on'); }, 1800);
  }
  function plain(el) {
    var out = [];
    $$('h4,p,li', el).forEach(function (n) {
      out.push((n.tagName === 'LI' ? '• ' : '') + n.textContent.trim());
      if (n.tagName === 'H4') out.push('');
    });
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = plain(document.getElementById(b.dataset.copy));
      function done() {
        b.textContent = 'Copied ✓'; b.classList.add('ok');
        toast('Copied, ready to paste into Squarespace');
        setTimeout(function () { b.textContent = 'Copy'; b.classList.remove('ok'); }, 1800);
      }
      function fallback() {
        var t = document.createElement('textarea');
        t.value = txt; t.style.position = 'fixed'; t.style.opacity = 0;
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (e) { toast('Select the text and copy it manually'); }
        document.body.removeChild(t);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback);
      else fallback();
    });
  });
})();
