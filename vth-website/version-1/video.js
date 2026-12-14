/* "Watch Video" buttons: open a video pop-up (placeholder until VTH's video link is added) */
(function () {
  'use strict';
  var VIDEO_URL = ''; // e.g. https://www.youtube.com/embed/XXXX — add VTH's video here
  var btns = document.querySelectorAll('[data-video]');
  if (!btns.length) return;
  var img = (document.querySelector('script[src$="video.js"]').getAttribute('src').replace('video.js', '')) + '../img/why-choose-2.jpg';
  var m = document.createElement('div');
  m.className = 'vmodal'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'VTH video');
  m.innerHTML = '<div class="vmodal__box"><button type="button" class="vmodal__x" aria-label="Close video">&times;</button>' +
    '<div class="vmodal__screen" style="background-image:url(\'' + img + '\')">' +
    (VIDEO_URL ? '<iframe src="' + VIDEO_URL + '" title="VTH video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;z-index:2"></iframe>' : '<span class="vmodal__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>') +
    '</div><p class="vmodal__cap">See how Vocational Training Hub works, in under 2 minutes.</p></div>';
  document.body.appendChild(m);
  var last = null, x = m.querySelector('.vmodal__x');
  function open(e) { last = e.currentTarget; m.hidden = false; x.focus(); }
  function close() { m.hidden = true; if (last) last.focus(); }
  btns.forEach(function (b) { b.addEventListener('click', open); });
  x.addEventListener('click', close);
  m.addEventListener('click', function (e) { if (e.target === m) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
})();
