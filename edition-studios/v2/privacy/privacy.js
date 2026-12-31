(() => {
const { $, $$, byId, saved, care, changed, render } = window.ES;
document.documentElement.classList.add('js');

/* ---- Show what this browser remembers, and let the visitor delete it ---- */
const mine = $('#mine'), wipe = $('#wipe'); let wiped = false;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
changed.push(() => {
  const bits = [...saved.map(id => byId[id].name), ...[...care].map(c => c.toLowerCase())]; wipe.hidden = !bits.length; if (bits.length) wiped = false;
  mine.textContent = bits.length ? `Saved on this device now: ${list(bits)}.` : wiped ? 'Deleted. Nothing is saved on this device.' : 'Nothing is saved on this device right now.';
});
wipe.onclick = () => {
  try { localStorage.removeItem('edition-studios'); } catch (e) {}
  saved.length = 0; care.clear(); $$('#ad input').forEach(i => { i.checked = false; }); wiped = true; render(); mine.tabIndex = -1; mine.focus({ preventScroll: true });
};
render();

/* ---- The list on the left marks the part you are reading ---- */
const parts = $$('.txt section'), links = $$('#toc a'); let tick = 0;
function mark() {
  tick = 0; let at = 0; parts.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) at = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) at = parts.length - 1;
  links.forEach((a, i) => { a.classList.toggle('on', i === at); if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
}
addEventListener('scroll', () => { tick = tick || requestAnimationFrame(mark); }, { passive: true }); addEventListener('resize', mark); mark();

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Privacy policy', 'Simple words, so people really read it. It is a draft, so please ask a legal adviser to check it before the final website opens.'],
    2: ['The short version', 'Three lines that answer the main question. They are true for the website as it is today.'],
    3: ['The full text', 'Please send the legal company name, the address and a privacy email, and tell us how long you keep enquiries. If you add Google Analytics or a newsletter later, this text must change.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; (x.querySelector('.ptx,.wrap') || x).prepend(d); });
}
})();
