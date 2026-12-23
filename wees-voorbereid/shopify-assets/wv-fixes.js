/* Wees Voorbereid · small fixes on top of the V2 scripts (theme asset, loaded last). */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Product page: thumbnail strip slides along with the photos ---------- */
  const track = $('#track'), thumbs = $('#thumbs');
  if (track && thumbs) {
    const show = () => {
      const b = thumbs.querySelector('button.on');
      if (!b || thumbs.scrollWidth <= thumbs.clientWidth + 2) return;
      thumbs.scrollTo({ left: b.offsetLeft - (thumbs.clientWidth - b.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    let t; track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(show, 60); }, { passive: true });
    /* a new kit (PLUS / PREMIUM switch) builds a new strip: start at the left */
    new MutationObserver(() => { thumbs.scrollLeft = 0; edges(); }).observe(thumbs, { childList: true });
    /* fade on the side where more thumbnails are hidden */
    const edges = () => {
      const max = thumbs.scrollWidth - thumbs.clientWidth;
      thumbs.classList.toggle('more-r', thumbs.scrollLeft < max - 4);
      thumbs.classList.toggle('more-l', thumbs.scrollLeft > 4);
    };
    thumbs.addEventListener('scroll', edges, { passive: true }); addEventListener('resize', edges); edges();
    /* mouse wheel and mouse drag also move the strip */
    thumbs.addEventListener('wheel', e => {
      if (thumbs.scrollWidth <= thumbs.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault(); thumbs.scrollBy({ left: e.deltaY });
    }, { passive: false });
    let x0 = 0, s0 = 0, down = false, moved = false;
    thumbs.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = thumbs.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - x0; if (Math.abs(d) > 5) { moved = true; thumbs.classList.add('drag'); } if (moved) thumbs.scrollLeft = s0 - d; });
    addEventListener('pointerup', () => { down = false; thumbs.classList.remove('drag'); });
    thumbs.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }

  /* ---------- Product page: sticky buy bar steps aside when the footer comes in ---------- */
  const sticky = $('#pdSticky'), foot = $('.footer');
  if (sticky && foot) new IntersectionObserver(([e]) => sticky.classList.toggle('at-foot', e.isIntersecting)).observe(foot);
})();
