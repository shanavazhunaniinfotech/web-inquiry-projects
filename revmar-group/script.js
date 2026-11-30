(function () {
  var hdr = document.getElementById('hdr');
  var burger = document.getElementById('burger');
  var hero = document.querySelector('.hero');

  // Header: transparent over the dark hero, Bone once scrolled past it
  function onScroll() {
    var limit = hero ? hero.offsetHeight - 80 : 80;
    hdr.classList.toggle('is-scrolled', window.scrollY > limit);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  burger.addEventListener('click', function () {
    var open = hdr.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('#mnav a').forEach(function (a) {
    a.addEventListener('click', function () {
      hdr.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // Reveal on scroll (Wix equivalent: Entrance animation "Fade in / Slide up")
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target;
          var sibs = Array.prototype.slice.call(el.parentNode.children).filter(function (c) { return c.classList.contains('rv'); });
          el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 70 + 'ms';
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Build notes panel
  var notes = document.getElementById('notes');
  var nb = document.getElementById('notesBtn');
  function toggleNotes(force) {
    var open = typeof force === 'boolean' ? force : !notes.classList.contains('open');
    notes.classList.toggle('open', open);
    nb.setAttribute('aria-expanded', open);
  }
  nb.addEventListener('click', function () { toggleNotes(); });
  document.getElementById('notesClose').addEventListener('click', function () { toggleNotes(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleNotes(false); });
})();
