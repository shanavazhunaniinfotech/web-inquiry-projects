/* Social Tap · calendar pop-out for date and date-and-time boxes (QA A-035).
   Loaded by app.js and shop.js. The box keeps its own value; only the browser's plain calendar is replaced.
   Touch phones keep their own built-in date picker. */
(function () {
  if (window.stDate) return; window.stDate = true;
  if (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) return;
  const css = document.createElement('style');
  css.textContent = `
  .st-cal { position: absolute; z-index: 400; background: #fff; border: 1px solid #ECE7EC; border-radius: 18px; padding: 14px; width: 304px; max-width: calc(100vw - 16px); box-shadow: 0 4px 12px rgba(14,14,18,.08), 0 24px 56px -12px rgba(14,14,18,.38); font-family: "Inter", system-ui, sans-serif; color: #2B2B33; }
  .st-cal button { font: inherit; cursor: pointer; border: 0; background: none; color: inherit; }
  .st-cal-h { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
  .st-cal-h b { flex: 1; font: 800 15px "Archivo", "Inter", sans-serif; color: #0E0E12; }
  .st-cal-h button { width: 34px; height: 34px; border-radius: 10px; border: 1px solid #ECE7EC; display: grid; place-items: center; color: #0E0E12; }
  .st-cal-h button:hover { border-color: #E31276; color: #E31276; }
  .st-cal-g { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; text-align: center; }
  .st-cal-g span { font-size: 11.5px; font-weight: 700; color: #6B6B78; padding: 6px 0; }
  .st-cal-g button { height: 36px; border-radius: 10px; font-size: 13.5px; font-weight: 600; }
  .st-cal-g button:hover:not(:disabled) { background: #FFE3F0; }
  .st-cal-g button.is-out { color: #A29CA5; }
  .st-cal-g button.is-now { box-shadow: inset 0 0 0 1.5px #FF9ED3; }
  .st-cal-g button.is-on { background: #E31276; color: #fff; }
  .st-cal-g button:disabled { opacity: .35; cursor: default; }
  .st-cal-t { display: flex; align-items: center; gap: 8px; margin-top: 10px; padding-top: 12px; border-top: 1px solid #ECE7EC; font-size: 13.5px; font-weight: 600; }
  .st-cal-t label { margin-right: auto; }
  .st-cal-t select { font: inherit; height: 38px; border-radius: 10px; border: 1px solid #DEDAE0; background: #fff; padding: 0 8px; color: #0E0E12; }
  .st-cal-f { display: flex; align-items: center; gap: 8px; margin-top: 12px; }
  .st-cal-f button { height: 36px; padding: 0 12px; border-radius: 10px; font-size: 13.5px; font-weight: 700; color: #E31276; }
  .st-cal-f button:hover { background: #FFF3F9; }
  .st-cal-f .ok { margin-left: auto; background: #E31276; color: #fff; padding: 0 18px; }
  .st-cal-f .ok:hover { background: #C20A62; }
  .st-cal :focus-visible { outline: 2px solid #E31276; outline-offset: 2px; }`;
  document.head.appendChild(css);
  const p2 = n => String(n).padStart(2, '0'), ymd = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const shop = document.body && document.body.classList.contains('shop');   // the shop demo has its own "today" (20 Mar 2026), so no Today button there
  const isBox = el => el && el.matches && el.matches('input[type="date"], input[type="datetime-local"]') && !el.disabled && !el.readOnly;
  let box = null, inp = null, view = null, day = '', time = '';
  const timed = () => inp.type === 'datetime-local';
  function put(v) { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); }
  function store() { if (day) put(timed() ? day + 'T' + time : day); }
  function close(back) { if (!box) return; const i = inp; box.remove(); box = inp = null; if (back) i.focus(); }
  function place() {
    if (!box) return;
    const r = inp.getBoundingClientRect(), h = box.offsetHeight, w = box.offsetWidth;
    if (!r.width) { close(); return; }
    const up = r.bottom + 8 + h > innerHeight && r.top - 8 - h > 0;
    box.style.top = (scrollY + (up ? r.top - 8 - h : r.bottom + 8)) + 'px';
    box.style.left = (scrollX + Math.max(8, Math.min(r.left, document.documentElement.clientWidth - w - 8))) + 'px';
  }
  function draw(focus) {
    const min = (inp.min || '').slice(0, 10), max = (inp.max || '').slice(0, 10), today = shop ? '' : ymd(new Date());
    const y = view.getFullYear(), m = view.getMonth(), from = new Date(y, m, 1 - (new Date(y, m, 1).getDay() + 6) % 7);
    let g = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => '<span>' + d + '</span>').join('');
    for (let i = 0; i < 42; i++) {
      const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i), k = ymd(d);
      g += '<button type="button" data-d="' + k + '" aria-label="' + d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '"' + (k === day ? ' aria-pressed="true"' : '') + ' class="' + (d.getMonth() !== m ? 'is-out ' : '') + (k === today ? 'is-now ' : '') + (k === day ? 'is-on' : '') + '"' + ((min && k < min) || (max && k > max) ? ' disabled' : '') + '>' + d.getDate() + '</button>';
    }
    const opts = (n, step, on) => { let o = '', seen = false; for (let i = 0; i < n; i += step) { const v = p2(i); if (v === on) seen = true; o += '<option' + (v === on ? ' selected' : '') + '>' + v + '</option>'; } return (seen ? '' : '<option selected>' + on + '</option>') + o; };
    box.innerHTML = '<div class="st-cal-h"><b aria-live="polite">' + view.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) + '</b><button type="button" data-m="-1" aria-label="Previous month"><i class="ph-bold ph-caret-left"></i></button><button type="button" data-m="1" aria-label="Next month"><i class="ph-bold ph-caret-right"></i></button></div>'
      + '<div class="st-cal-g">' + g + '</div>'
      + (timed() ? '<div class="st-cal-t"><label for="st-cal-hh">Time</label><select id="st-cal-hh" aria-label="Hour">' + opts(24, 1, time.slice(0, 2)) + '</select>:<select id="st-cal-mm" aria-label="Minutes">' + opts(60, 5, time.slice(3, 5)) + '</select></div>' : '')
      + '<div class="st-cal-f"><button type="button" data-c="clear">Clear</button><button type="button" data-c="today"' + (shop || (min && today < min) || (max && today > max) ? ' hidden' : '') + '>Today</button><button type="button" class="ok" data-c="ok">Done</button></div>';
    place();
    if (focus) { const f = box.querySelector(focus) || box.querySelector('[data-d].is-on, [data-d].is-now, [data-d]:not(:disabled)'); if (f) f.focus({ preventScroll: true }); }
  }
  function open(i) {
    close(); inp = i;
    day = (i.value || '').slice(0, 10); time = (i.value || '').slice(11, 16) || '09:00';
    const at = day || (i.min || '').slice(0, 10) || ymd(new Date()); view = new Date(+at.slice(0, 4), +at.slice(5, 7) - 1, 1);
    box = document.createElement('div'); box.className = 'st-cal'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Choose a date');
    document.body.appendChild(box); draw();
    box.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.m) { view = new Date(view.getFullYear(), view.getMonth() + +b.dataset.m, 1); draw('[data-m="' + b.dataset.m + '"]'); return; }
      if (b.dataset.d) { day = b.dataset.d; store(); if (!timed()) { close(true); return; } view = new Date(+day.slice(0, 4), +day.slice(5, 7) - 1, 1); draw('[data-d="' + day + '"]'); return; }
      if (b.dataset.c === 'clear') { put(''); close(true); return; }
      if (b.dataset.c === 'today') { day = ymd(new Date()); store(); if (!timed()) { close(true); return; } view = new Date(); draw('[data-d="' + day + '"]'); return; }
      if (b.dataset.c === 'ok') close(true);
    });
    box.addEventListener('change', e => { e.stopPropagation(); time = box.querySelector('#st-cal-hh').value + ':' + box.querySelector('#st-cal-mm').value; store(); });
  }
  document.addEventListener('click', e => {
    if (isBox(e.target)) { e.preventDefault(); if (inp === e.target) close(); else open(e.target); }   // stops the browser's own calendar
  }, true);
  document.addEventListener('pointerdown', e => { if (box && !box.contains(e.target) && e.target !== inp) close(); }, true);
  // the keyboard: Space, F4 or Alt + Down opens it; arrows move by day; Esc closes only the calendar
  window.addEventListener('keydown', e => {
    if (isBox(e.target) && (e.key === ' ' || e.key === 'F4' || (e.altKey && e.key === 'ArrowDown'))) { e.preventDefault(); if (inp !== e.target) open(e.target); draw('[data-d].is-on'); return; }
    if (!box) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(true); return; }
    if (!box.contains(e.target)) { if (e.key === 'Tab') close(); return; }
    if (e.key === 'Tab') {
      e.stopImmediatePropagation();
      const f = Array.from(box.querySelectorAll('button, select')).filter(x => !x.disabled && !x.hidden), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && e.target === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && e.target === z) { e.preventDefault(); a.focus(); }
      return;
    }
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], from = e.target.dataset && e.target.dataset.d;
    if (step && from) { e.preventDefault(); const d = new Date(+from.slice(0, 4), +from.slice(5, 7) - 1, +from.slice(8) + step), k = ymd(d); if (d.getMonth() !== view.getMonth()) { view = new Date(d.getFullYear(), d.getMonth(), 1); draw(); } const n = box.querySelector('[data-d="' + k + '"]:not(:disabled)'); if (n) n.focus({ preventScroll: true }); }
  }, true);
  window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
})();
