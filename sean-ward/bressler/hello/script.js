(function () {
  'use strict';

  /* Paste the Loom / YouTube embed link here once the 60-second video is recorded.
     Example: 'https://www.loom.com/embed/xxxxxxxx'. Leave empty to hide the section. */
  var VIDEO_URL = '';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Reveal on scroll */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('[data-rise]').forEach(function (el, i) {
    el.style.transitionDelay = (i < 5 ? i * 90 : 0) + 'ms';
    io ? io.observe(el) : el.classList.add('is-in');
  });

  /* 30-second bar follows page progress */
  var timer = $('.timer span');
  var floatBtn = $('[data-float]');
  var pick = $('#pick');
  var photo = $('.hi__photo img');
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? Math.min(1, scrollY / max) : 0;
    if (timer) timer.style.setProperty('--p', p.toFixed(3));
    var r = pick.getBoundingClientRect();
    floatBtn.classList.toggle('is-on', scrollY > innerHeight * 0.6 && (r.top > innerHeight || r.bottom < 0) && !chosen);
    if (photo) { var b = photo.parentNode.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) photo.style.transform = 'translateY(' + ((b.top / innerHeight) * -6).toFixed(2) + '%)'; }
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* Phones: auto-scroll the screenshot only while visible; hold to pause on touch */
  $$('[data-phone]').forEach(function (ph) {
    var img = $('img', ph), scr = $('.phone__screen', ph);
    function size() { ph.style.setProperty('--h', scr.clientHeight + 'px'); img.style.setProperty('--h', scr.clientHeight + 'px'); }
    img.complete ? size() : img.addEventListener('load', size);
    addEventListener('resize', size);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { ph.classList.toggle('is-live', e.isIntersecting); }); }, { threshold: 0.35 }).observe(ph);
    } else ph.classList.add('is-live');
    ph.addEventListener('touchstart', function () { ph.classList.add('is-held'); }, { passive: true });
    ph.addEventListener('touchend', function () { ph.classList.remove('is-held'); });
  });

  /* Pick 1 / 2 / 3 */
  var chosen = '';
  var answer = $('[data-answer]');
  var opts = $$('[data-pick]');
  function choose(btn) {
    chosen = btn.dataset.pick;
    opts.forEach(function (o) { o.setAttribute('aria-checked', o === btn ? 'true' : 'false'); });
    $('[data-answer-n]').textContent = chosen;
    $('[data-answer-label]').textContent = btn.dataset.label;
    answer.hidden = false;
    try { localStorage.setItem('bw-pick', chosen); } catch (e) {}
    floatBtn.classList.remove('is-on');
    if (answer.getBoundingClientRect().bottom > innerHeight) answer.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  opts.forEach(function (o) { o.addEventListener('click', function () { choose(o); }); });
  try { var prev = localStorage.getItem('bw-pick'); if (prev) { var b = $('[data-pick="' + prev + '"]'); if (b) choose(b); } } catch (e) {}

  /* Copy reply */
  var toast = $('[data-toast]'), tt;
  function say(msg) { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('is-on'); }, 2200); }
  $('[data-copy]').addEventListener('click', function () {
    var txt = chosen;
    var done = function () { say('Copied "' + txt + '". Paste it in Upwork.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { say('Just type ' + txt + ' in Upwork'); });
    else say('Just type ' + txt + ' in Upwork');
  });

  /* Optional video */
  if (VIDEO_URL) {
    var sec = $('[data-video-sec]'), fr = $('[data-video-frame]');
    fr.innerHTML = /\.(mp4|webm)(\?|$)/.test(VIDEO_URL)
      ? '<video src="' + VIDEO_URL + '" controls playsinline preload="metadata"></video>'
      : '<iframe src="' + VIDEO_URL + '" title="60-second walkthrough" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    sec.hidden = false;
  }

  onScroll();
})();
