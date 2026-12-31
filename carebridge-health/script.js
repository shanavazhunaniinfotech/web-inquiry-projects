(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* menu */
  const menu = $('.menu'), nav = $('#nav');
  const setMenu = o => { menu.setAttribute('aria-expanded', o); nav.classList.toggle('open', o); };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });

  /* the arch: four steps from inquiry to appointment */
  const tabs = $$('[role=tab]'), panes = $$('.pane'), arc = $('.arc');
  const go = (i, focus) => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; t.classList.toggle('past', k < i); panes[k].classList.toggle('on', k === i); });
    arc.style.setProperty('--p', i === 3 ? '100%' : 12.5 + 25 * i + '%');
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.onclick = () => go(i);
    t.onkeydown = e => { const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: 3 }[e.key]; if (n !== undefined) { e.preventDefault(); go((n + 4) % 4, true); } };
  });
  go(0);

  /* booking: next five weekdays */
  const d = new Date(), box = $('#days');
  for (let n = 0; n < 5;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 === 0 || ['0/1', '11/25'].includes(d.getMonth() + '/' + d.getDate())) continue; // weekends, Jan 1, Dec 25
    const f = o => d.toLocaleDateString('en-US', o), l = document.createElement('label');
    l.innerHTML = `<input type="radio" name="d" value="${f({ weekday: 'long', month: 'long', day: 'numeric' })}"${n ? '' : ' checked'}><span aria-hidden="true">${f({ weekday: 'short' })}<b>${d.getDate()}</b>${f({ month: 'short' })}</span>`;
    l.firstChild.setAttribute('aria-label', l.firstChild.value);
    box.append(l); n++;
  }

  const form = $('#form'), done = $('#done'), dlg = $('#book');
  const edit = () => { done.hidden = true; form.hidden = false; $('.sub').hidden = false; };
  /* every booking link opens the same window, with its topic already chosen */
  $$('a[href="#book"]').forEach(a => {
    a.setAttribute('aria-haspopup', 'dialog');
    a.addEventListener('click', e => { e.preventDefault(); setMenu(false); edit(); $('#topic').value = a.dataset.pick || 'Not sure yet'; dlg.showModal(); dlg.scrollTop = 0; $('#topic').focus({ preventScroll: true }); });
  });
  $('.x').onclick = () => dlg.close();
  dlg.addEventListener('mousedown', e => { if (e.target === dlg) dlg.close(); });
  const say = (id, msg) => { $(`#${id}-e`).textContent = msg; const el = $('#' + id); if (el) msg ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid'); return !msg; };
  const rule = {
    n: () => say('n', $('#n').value.trim() ? '' : 'Please enter your name.'),
    o: () => say('o', $('#o').value.trim() ? '' : 'Please enter your practice name.'),
    e: () => say('e', /^\S+@\S+\.\S+$/.test($('#e').value.trim()) ? '' : 'Please enter a full email address, like name@practice.com.')
  };
  Object.keys(rule).forEach(k => $('#' + k).addEventListener('input', () => $(`#${k}-e`).textContent && rule[k]()));
  $('#slots').addEventListener('change', () => say('slot', ''));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const time = $('[name=t]:checked'), bad = [];
    if (!say('slot', time ? '' : 'Please choose a time.')) bad.push($('[name=t]'));
    Object.keys(rule).forEach(k => rule[k]() || bad.push($('#' + k)));
    if (bad.length) return bad[0].focus();
    $('#sum').textContent = `${$('[name=d]:checked').value} at ${time.value}. Topic: ${$('#topic').value}.`;
    form.hidden = $('.sub').hidden = true; done.hidden = false; dlg.scrollTop = 0; $('h3', done).focus({ preventScroll: true });
  });
  $('#again').onclick = () => { edit(); $('#topic').focus(); };

  /* talk to us: writes an email draft in the visitor's own email app */
  const need = {
    cn: () => say('cn', $('#cn').value.trim() ? '' : 'Please enter your name.'),
    co: () => say('co', $('#co').value.trim() ? '' : 'Please enter your practice name.'),
    ce: () => say('ce', /^\S+@\S+\.\S+$/.test($('#ce').value.trim()) ? '' : 'Please enter a full email address, like name@practice.com.')
  };
  Object.keys(need).forEach(k => $('#' + k).addEventListener('input', () => $(`#${k}-e`).textContent && need[k]()));
  $('#talk').addEventListener('submit', e => {
    e.preventDefault();
    const bad = Object.keys(need).filter(k => !need[k]());
    if (bad.length) return $('#' + bad[0]).focus();
    const to = $('.mail').textContent, v = id => $(id).value.trim();
    const body = `Name: ${v('#cn')}\nPractice: ${v('#co')}\nEmail: ${v('#ce')}\nInterested in: ${v('#ci')}${v('#cm') ? '\n\n' + v('#cm') : ''}`;
    location.href = `mailto:${to}?subject=${encodeURIComponent('CareBridge Health: ' + v('#ci'))}&body=${encodeURIComponent(body)}`;
    $('#c-s').textContent = `Your email app should open now. If it doesn't, write to us at ${to}.`;
  });

  /* newsletter: preview only */
  $('#news').addEventListener('submit', e => {
    e.preventDefault();
    const m = $('#m'), ok = /^\S+@\S+\.\S+$/.test(m.value.trim()), note = $('#m-e');
    note.textContent = ok ? 'This is where the sign-up would be confirmed. Nothing was sent, as this is a design preview.' : 'Please enter a full email address, like name@practice.com.';
    note.classList.toggle('bad', !ok);
    ok ? m.removeAttribute('aria-invalid') : (m.setAttribute('aria-invalid', 'true'), m.focus());
  });
})();
