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

// Video triggers
const videoModal = document.getElementById('videoModal');
document.querySelectorAll('.video-trigger').forEach((t) => {
  t.addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = t.dataset.title || 'Highlight Film';
    openModal(videoModal);
  });
});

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

// Contact form (demo)
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formMsg').textContent = 'Thank you, Coach! Your message has been sent. We will be in touch shortly.';
  e.target.reset();
});
