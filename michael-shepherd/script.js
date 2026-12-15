// Top bar background on scroll
const topbar = document.getElementById('topbar');
const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll (also triggers measurable bars)
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// Season tabs
document.querySelectorAll('.tabs button').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
  });
});

// Modals
function openModal(m) { m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
function closeModal(m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
document.querySelectorAll('.modal').forEach((m) => {
  m.addEventListener('click', (e) => { if (e.target === m || e.target.classList.contains('modal-close')) closeModal(m); });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(closeModal);
});

// Video triggers: embed Hudl / Instagram in the modal, with an "open" fallback link
const videoModal = document.getElementById('videoModal');
const modalFrame = document.getElementById('modalFrame');
const modalLink = document.getElementById('modalLink');
document.querySelectorAll('.video-trigger').forEach((t) => {
  t.addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = t.dataset.title || 'Highlight Film';
    const ig = (t.dataset.source || '') === 'Instagram';
    modalFrame.classList.toggle('is-vertical', ig);
    modalFrame.innerHTML = '<iframe src="' + t.dataset.embed + '" title="' + (t.dataset.title || 'Video') + '" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    modalLink.href = t.dataset.link;
    modalLink.textContent = 'Open on ' + (t.dataset.source || 'Hudl');
    openModal(videoModal);
  });
});
videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal || e.target.classList.contains('modal-close')) modalFrame.innerHTML = '';
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modalFrame.innerHTML = ''; });

// News lightbox
const lightbox = document.getElementById('lightbox');
const lbContent = document.getElementById('lbContent');
document.querySelectorAll('.news-item').forEach((item) => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    lbContent.innerHTML = '';
    if (img) {
      const big = document.createElement('img');
      big.src = img.src; big.alt = img.alt;
      lbContent.appendChild(big);
    } else {
      const card = item.cloneNode(true);
      card.classList.add('lb-card');
      card.style.cssText = 'aspect-ratio:4/5;pointer-events:none;transform:none;width:100%;display:flex';
      lbContent.appendChild(card);
    }
    const cap = document.createElement('p');
    cap.className = 'lb-caption';
    cap.textContent = item.dataset.cap || '';
    lbContent.appendChild(cap);
    openModal(lightbox);
  });
});

