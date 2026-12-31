(() => {
const { $, $$, calm, pic } = window.ES;
document.documentElement.classList.add('js');

/* ---- The three photos at the top move a little faster than the page ---- */
const hangs = $('.hangs'); let tick = 0;
const move = () => { tick = 0; if (scrollY < innerHeight * 1.200) hangs.style.setProperty('--y', (scrollY / innerHeight).toFixed(3)); };
if (!calm) { addEventListener('scroll', () => { tick = tick || requestAnimationFrame(move); }, { passive: true }); move(); }

/* ---- Three words: point at a word or press it to change the photo. On phones all three are open ---- */
const vals = $$('.v'), small = matchMedia('(max-width:900px)');
const label = () => vals.forEach(v => $('button', v).setAttribute('aria-expanded', small.matches || v.classList.contains('on')));
function choose(v) {
  if (v.classList.contains('on')) return;
  vals.forEach(o => o.classList.toggle('on', o === v)); label();
}
vals.forEach(v => { const open = () => choose(v); $('button', v).onclick = open; const ph = $('.vi', v); ph.onclick = open; ph.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(); }); });
small.addEventListener('change', label); label();

/* ---- Sample table: pick a material and its room opens beside it ---- */
const room = $('#room'), chip = $('#chip'), sws = $$('.sw1'); let turn = 0;
const again = el => { el.classList.remove('new'); void el.offsetWidth; el.classList.add('new'); };
sws.forEach(s => {
  const load = () => { const i = new Image(); i.src = pic(s.dataset.room, innerWidth > 900 ? '' : '-s'); i.alt = s.dataset.alt; return i; };
  s.addEventListener('pointerenter', load);
  s.onclick = async () => {
    if (s.getAttribute('aria-pressed') === 'true') return;
    sws.forEach(o => o.setAttribute('aria-pressed', o === s)); const me = ++turn, d = s.dataset, next = load();
    chip.src = $('img', s).src; again(chip);
    $('#pick').innerHTML = `<b>${d.name}</b><a class="lk" href="${d.href}">${d.from}</a>`;
    await next.decode().catch(() => {}); if (me !== turn) return;
    const old = $$('img', room); next.className = 'new'; room.append(next); setTimeout(() => old.forEach(o => o.remove()), calm ? 0 : 900);
  };
});

/* ---- Frames swing a little when they come into view ---- */
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { $('.wall').classList.add('go'); o.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' }).observe($('.wall ul'));

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Opening', 'A few words on the left and three of your rooms on the right, hung like the gallery on the home page.'],
    2: ['About', 'One photo and a few words about how you work. The text is based on the About page of your old site.'],
    3: ['Three words', 'Your old site says simple, powerful and timeless. Point at a photo and it opens with a short text.'],
    4: ['Sample table', 'You choose real materials with your clients, so visitors can try it here. Every sample is cut from your own photos, and one click shows the room.'],
    5: ['The person', 'People choose a designer they feel they know. Please send one portrait and one sentence. Visitors do not see this part until it is ready.'],
    6: ['Framed places', 'Three frames show where you have worked. The last one is empty and waits for the visitor. Please check that the places are correct.']
  };
  $('.who').hidden = false;
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.wrap', x).prepend(d); });
}
})();
