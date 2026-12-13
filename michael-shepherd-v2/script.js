// Fade sections in as they scroll into view
const revealTargets = document.querySelectorAll('.profile-card, .metrics, .col-right, .ann, .years > *, .acc-box, .x-card, .transcript, .offer, .film');
revealTargets.forEach((el) => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('in'));
}

// Back-to-top button
const totop = document.querySelector('.totop');
window.addEventListener('scroll', () => totop.classList.toggle('show', window.scrollY > 600), { passive: true });

// Year tabs
document.querySelectorAll('.tabs button').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
  });
});

// Modals
const openModal = (m) => { m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
const closeModal = (m) => { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
document.querySelectorAll('.modal').forEach((m) => m.addEventListener('click', (e) => {
  if (e.target === m || e.target.classList.contains('modal-close')) closeModal(m);
}));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(closeModal); });

// Highlight videos
const videoModal = document.getElementById('videoModal');
document.querySelectorAll('.video-trigger').forEach((t) => t.addEventListener('click', () => {
  document.getElementById('modalTitle').textContent = t.dataset.title || 'Highlight Film';
  openModal(videoModal);
}));

// Announcements lightbox
const lightbox = document.getElementById('lightbox');
const lbContent = document.getElementById('lbContent');
document.querySelectorAll('.ann').forEach((item) => item.addEventListener('click', () => {
  lbContent.innerHTML = '';
  const img = item.querySelector('img');
  if (img) {
    const big = document.createElement('img'); big.src = img.src; big.alt = img.alt; lbContent.appendChild(big);
  } else {
    const card = item.cloneNode(true);
    card.classList.remove('reveal'); card.style.pointerEvents = 'none'; card.style.transform = 'none';
    lbContent.appendChild(card);
  }
  const cap = document.createElement('p'); cap.className = 'lb-cap'; cap.textContent = item.dataset.cap || ''; lbContent.appendChild(cap);
  openModal(lightbox);
}));
