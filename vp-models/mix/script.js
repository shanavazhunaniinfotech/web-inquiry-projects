/* VPmodels — homepage builder (pick a version per section) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const V1 = '../', V2 = '../../vp-models-v2/';

  const ROWS = [
    { k: 'hero', n: 'Hero', d: 'The first screen: headline, booking buttons and featured faces.',
      o: { v1: ['Moving photo columns behind a big serif headline.', V1 + '#top'], v2: ['Clean headline with a swipeable deck of model cards.', V2 + '#top'] } },
    { k: 'proof', n: 'Story & proof', d: 'Who VPmodels is, plus the numbers that build trust.',
      o: { v1: ['Story that lights up as you scroll, then big numbers and logos.', V1], v2: ['A grid of tiles: video, numbers, rating, coverage and logos.', V2] } },
    { k: 'models', n: 'Model board', d: 'Where brands browse faces, filter and shortlist.',
      o: { v1: ['Large photo grid, with a fashion-style name list view.', V1 + '#board'], v2: ['Swipeable cards with a comp card pop-up.', V2 + '#talent'] } },
    { k: 'services', n: 'Services', d: 'Photo shoots, events and livestreams, each with its own quote button.',
      o: { v1: ['Cards that slide sideways as you scroll.', V1 + '#services'], v2: ['Expanding list with a large changing photo.', V2 + '#services'] } },
    { k: 'process', n: 'How booking works', d: 'Three simple steps that remove the fear of booking.',
      o: { v1: ['Elegant numbered list beside a sticky title.', V1], v2: ['Three cards in a row.', V2] } },
    { k: 'reviews', n: 'Reviews', d: 'What brands say about working with VPmodels.',
      o: { v1: ['One big quote at a time, like a magazine.', V1], v2: ['Two moving rows of review cards.', V2] } },
    { k: 'about', n: 'About', d: 'The agency story and four reasons to choose you.',
      o: { v1: ['Photo collage with a spinning badge.', V1 + '#about'], v2: ['One bold statement with photo pills and icon cards.', V2 + '#about'] } },
    { k: 'join', n: 'Únete (model sign-up)', d: 'The Spanish application form for new models.',
      o: { v1: ['Dark split layout with a gold form.', V1 + '#join'], v2: ['Dark rounded block with a white form card.', V2 + '#join'] } },
    { k: 'quote', n: 'Quote form', d: 'Where brands request a quote, with their shortlist.',
      o: { v1: ['Everything on one page, plus WhatsApp.', V1 + '#book'], v2: ['3 quick steps, one question at a time.', V2 + '#book'] } },
    { k: 'faq', n: 'FAQ', d: 'Answers for brands and for models.',
      o: { v1: ['Serif title with a single list of questions.', V1 + '#faq'], v2: ['Two columns of rounded question cards.', V2 + '#faq'] } },
    { k: 'close', n: 'Closing & footer', d: 'The last call to action before the footer.',
      o: { v1: ['Huge "VPmodels" wordmark footer.', V1], v2: ['Dark rounded call-to-action box.', V2] } },
    { k: 'reel', n: 'Full-screen video', d: 'Only in Version 1: a behind-the-scenes video that grows to full screen as you scroll.', type: 'yesno',
      o: { yes: ['Include it', 'Great if you have a good campaign video.'], no: ['Skip it', 'Keep the page shorter.'] } },
    { k: 'colour', n: 'Overall look', d: 'With a mix, which colour mood should the whole site follow?', type: 'pills',
      o: { dark: ['Dark & gold', 'Like Version 1', ['#0a0908', '#b4875a', '#f2ede4']], light: ['Light & bronze', 'Like Version 2', ['#f5f3ef', '#a8763e', '#121110']], mix: ['Mix of both', 'Light page with dark sections', ['#f5f3ef', '#121110', '#b4875a']] } },
    { k: 'lang', n: 'Language', d: 'Both versions already have an EN / ES switch in the header.', type: 'pills',
      o: { en: ['English', 'One language', ['#fff']], es: ['Spanish', 'One language', ['#fff']], both: ['English + Spanish', 'Switch in the header', ['#fff']] } }
  ];
  const LABEL = { v1: 'Version 1', v2: 'Version 2' };
  const FLAG = { en: '🇬🇧', es: '🇸🇻', both: '🇬🇧 🇸🇻' };

  let pick = {};
  try { pick = JSON.parse(localStorage.getItem('vp_mix')) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem('vp_mix', JSON.stringify(pick)); } catch (e) {} };

  /* ---------- Render rows ---------- */
  const rowsEl = $('#rows');
  rowsEl.innerHTML = ROWS.map((r, i) => {
    let opts;
    if (!r.type) {
      opts = ['v1', 'v2'].map(v => `
        <button class="opt opt--${v}" data-k="${r.k}" data-v="${v}" aria-pressed="false">
          <span class="opt__img"><img loading="lazy" src="img/${r.k}-${v}.jpg" alt="${r.n}, ${LABEL[v]}"><i class="opt__zoom" data-zoom="img/${r.k}-${v}.jpg" role="button" aria-label="Zoom">⤢</i></span>
          <span class="opt__meta"><span class="opt__tag">${LABEL[v]}</span><span class="opt__d">${r.o[v][0]}</span></span>
          <span class="opt__check" aria-hidden="true">✓</span>
        </button>`).join('');
      opts = `<div class="opts">${opts}</div><div class="live"><a href="${r.o.v1[1]}" target="_blank" rel="noopener">See Version 1 live ↗</a><a href="${r.o.v2[1]}" target="_blank" rel="noopener">See Version 2 live ↗</a></div>`;
    } else if (r.type === 'yesno') {
      opts = `<div class="opts opts--reel">
        <span class="reelimg"><img loading="lazy" src="img/reel-v1.jpg" alt="Full-screen video section"><i class="opt__zoom" data-zoom="img/reel-v1.jpg" role="button" aria-label="Zoom">⤢</i></span>
        <div class="pills">${Object.entries(r.o).map(([v, [t, s]]) => `<button class="pill" data-k="${r.k}" data-v="${v}" aria-pressed="false"><b>${t}</b><small>${s}</small><span class="opt__check" aria-hidden="true">✓</span></button>`).join('')}</div></div>`;
    } else {
      opts = `<div class="pills pills--row">${Object.entries(r.o).map(([v, [t, s, sw]]) => `<button class="pill" data-k="${r.k}" data-v="${v}" aria-pressed="false">
        <span class="sw">${r.k === 'lang' ? `<em>${FLAG[v]}</em>` : sw.map(c => `<i style="background:${c}"></i>`).join('')}</span><b>${t}</b><small>${s}</small><span class="opt__check" aria-hidden="true">✓</span></button>`).join('')}</div>`;
    }
    return `<article class="row rv" id="row-${r.k}">
      <div class="row__head"><span class="row__n">${String(i + 1).padStart(2, '0')}</span><div><h2>${r.n}</h2><p>${r.d}</p></div></div>
      <div class="row__body">${opts}</div>
    </article>`;
  }).join('');
  $('#totalN').textContent = ROWS.length;

  /* ---------- State ---------- */
  const nameOf = (r, v) => r.type ? r.o[v][0] : LABEL[v];
  const sync = () => {
    $$('[data-k][data-v]').forEach(b => { const on = pick[b.dataset.k] === b.dataset.v; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    ROWS.forEach(r => $('#row-' + r.k).classList.toggle('is-done', !!pick[r.k]));
    const n = ROWS.filter(r => pick[r.k]).length;
    $('#doneN').textContent = n;
    $('#ring').style.strokeDasharray = `${n / ROWS.length * 100} 100`;
    $('#bar').classList.toggle('is-full', n === ROWS.length);
    $('#chips').innerHTML = ROWS.filter(r => !r.type).map(r => `<a href="#row-${r.k}" class="chip ${pick[r.k] || ''}" title="${r.n}${pick[r.k] ? ': ' + LABEL[pick[r.k]] : ''}">${r.n.split(' ')[0].replace(/[()]/g, '')}<b>${pick[r.k] ? pick[r.k].toUpperCase() : '–'}</b></a>`).join('');
  };
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (z) { e.preventDefault(); e.stopPropagation(); $('#zoomImg').src = z.dataset.zoom; $('#zoom').classList.add('is-on'); return; }
    const b = e.target.closest('[data-k][data-v]');
    if (b) {
      const k = b.dataset.k;
      pick[k] = pick[k] === b.dataset.v ? undefined : b.dataset.v;
      if (!pick[k]) delete pick[k];
      save(); sync();
      // glide to the next unanswered section
      if (pick[k]) {
        const next = ROWS.find((r, i) => i > ROWS.findIndex(x => x.k === k) && !pick[r.k]);
        if (next) setTimeout(() => { const el = $('#row-' + next.k); scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); }, 450);
      }
    }
    const f = e.target.closest('[data-fill]');
    if (f) {
      const v = f.dataset.fill;
      if (v === 'reset') { pick = {}; $('#notes').value = ''; }
      else ROWS.filter(r => !r.type).forEach(r => { pick[r.k] = v; });
      save(); sync();
      toast(v === 'reset' ? 'Cleared — start fresh' : `Every section set to ${LABEL[v]}. Now swap any you like.`);
    }
  });
  $('#zoom').addEventListener('click', () => $('#zoom').classList.remove('is-on'));
  addEventListener('keydown', e => { if (e.key === 'Escape') { $('#zoom').classList.remove('is-on'); closeSheet(); } });

  const notes = $('#notes');
  try { notes.value = localStorage.getItem('vp_mix_notes') || ''; } catch (e) {}
  notes.addEventListener('input', () => { try { localStorage.setItem('vp_mix_notes', notes.value); } catch (e) {} });

  /* ---------- Copy ---------- */
  const build = () => {
    const lines = ['My VPmodels homepage mix:', ''];
    ROWS.forEach((r, i) => lines.push(`${i + 1}. ${r.n}: ${pick[r.k] ? nameOf(r, pick[r.k]) : 'no preference'}`));
    if (notes.value.trim()) lines.push('', 'Notes: ' + notes.value.trim());
    return lines.join('\n');
  };
  const sheet = $('#sheet');
  const closeSheet = () => { sheet.classList.remove('is-on'); sheet.setAttribute('aria-hidden', 'true'); };
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) { const o = $('#out'); o.focus(); o.select(); try { return document.execCommand('copy'); } catch (er) { return false; } }
  };
  const doCopy = async () => {
    const text = build(); $('#out').value = text;
    sheet.classList.add('is-on'); sheet.setAttribute('aria-hidden', 'false');
    const ok = await copy(text);
    const left = ROWS.length - ROWS.filter(r => pick[r.k]).length;
    $('#sheetTitle').textContent = ok ? 'Copied!' : 'Almost there';
    $('#sheetSub').textContent = ok
      ? `Now paste it into our Upwork chat and I'll take it from there.${left ? ` (${left} section${left > 1 ? 's' : ''} left as "no preference" — that's fine.)` : ''}`
      : 'Select the text below, copy it, and paste it into our Upwork chat.';
  };
  $('#copyBtn').addEventListener('click', doCopy);
  $('#copyAgain').addEventListener('click', async () => { const ok = await copy($('#out').value); toast(ok ? 'Copied again ✓' : 'Select the text and copy it'); });
  sheet.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheet(); });

  /* ---------- Toast ---------- */
  let tt;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); };

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .08 });
  $$('.rv').forEach(el => io.observe(el));

  sync();
})();
