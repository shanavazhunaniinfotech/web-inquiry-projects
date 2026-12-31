(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* menu */
  const menu = $('.menu'), nav = $('#nav');
  const setMenu = o => { menu.setAttribute('aria-expanded', o); nav.classList.toggle('open', o); };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });

  /* two paths through the same four steps */
  const tabs = $$('[role=tab]');
  const walk = (id, focus) => tabs.forEach(t => {
    const on = t.id === 'tab-' + id;
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    $('#' + t.getAttribute('aria-controls')).classList.toggle('on', on);
    if (on && focus) t.focus();
  });
  tabs.forEach((t, i) => {
    t.onclick = () => walk(t.id.slice(4));
    t.onkeydown = e => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) { e.preventDefault(); walk(tabs[e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - i].id.slice(4), true); } };
  });
  walk('care');
  $$('[data-way]').forEach(a => a.addEventListener('click', () => walk(a.dataset.way)));

  /* every start button opens the same window with its path already chosen */
  const form = $('#form'), done = $('#done'), dlg = $('#begin');
  const edit = () => { done.hidden = true; form.hidden = false; $('.sub').hidden = false; };
  $$('a[href="#begin"]').forEach(a => {
    a.setAttribute('aria-haspopup', 'dialog');
    a.addEventListener('click', e => {
      e.preventDefault(); setMenu(false); edit(); say('p', '');
      $$('[name=p]').forEach(r => r.checked = r.value === a.dataset.pick);
      dlg.showModal(); dlg.scrollTop = 0; ($('[name=p]:checked') || $('[name=p]')).focus({ preventScroll: true });
    });
  });
  $('.x').onclick = () => dlg.close();
  dlg.addEventListener('mousedown', e => { if (e.target === dlg) dlg.close(); });
  const mail = v => /^\S+@\S+\.\S+$/.test(v.trim());
  function say(id, msg) { $(`#${id}-e`).textContent = msg; const el = $('#' + id); if (el) msg ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid'); return !msg; }
  const rule = {
    p: () => say('p', $('[name=p]:checked') ? '' : 'Please choose one. “I’m not sure yet” is fine too.'),
    n: () => say('n', $('#n').value.trim() ? '' : 'Please enter your first name.'),
    e: () => say('e', mail($('#e').value) ? '' : 'Please enter a full email address, like name@example.com.')
  };
  ['n', 'e'].forEach(k => $('#' + k).addEventListener('input', () => $(`#${k}-e`).textContent && rule[k]()));
  $('.pick').addEventListener('change', () => say('p', ''));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = Object.keys(rule).filter(k => !rule[k]());
    if (bad.length) return (bad[0] === 'p' ? $('[name=p]') : $('#' + bad[0])).focus();
    $('#sum').textContent = `Thank you, ${$('#n').value.trim()}. You chose “${$('[name=p]:checked + span').textContent}”. Best time to talk: ${$('[name=t]:checked').value.toLowerCase()}.`;
    form.hidden = $('.sub').hidden = true; done.hidden = false; dlg.scrollTop = 0; $('h3', done).focus({ preventScroll: true });
  });
  $('#again').onclick = () => { edit(); ($('[name=p]:checked') || $('[name=p]')).focus(); };

  /* talk to us: writes an email draft in the visitor's own email app */
  const talk = $('#talk'), need = {
    cn: () => say('cn', $('#cn').value.trim() ? '' : 'Please enter your name.'),
    ce: () => say('ce', mail($('#ce').value) ? '' : 'Please enter a full email address, like name@example.com.')
  };
  Object.keys(need).forEach(k => $('#' + k).addEventListener('input', () => $(`#${k}-e`).textContent && need[k]()));
  talk.addEventListener('submit', e => {
    e.preventDefault();
    const bad = Object.keys(need).filter(k => !need[k]());
    if (bad.length) return $('#' + bad[0]).focus();
    const to = $('.mail').textContent, v = id => $(id).value.trim();
    const body = `Name: ${v('#cn')}\nEmail: ${v('#ce')}\nInterested in: ${v('#ci')}${v('#cm') ? '\n\n' + v('#cm') : ''}`;
    location.href = `mailto:${to}?subject=${encodeURIComponent('Fertility Pathways: ' + v('#ci'))}&body=${encodeURIComponent(body)}`;
    $('#c-s').textContent = `Your email app should open now. If it doesn’t, write to us at ${to}.`;
  });

  /* newsletter: preview only */
  $('#news').addEventListener('submit', e => {
    e.preventDefault();
    const m = $('#m'), ok = mail(m.value), note = $('#m-e');
    note.textContent = ok ? 'This is where the sign-up would be confirmed. Nothing was sent, as this is a design preview.' : 'Please enter a full email address, like name@example.com.';
    note.classList.toggle('bad', !ok);
    ok ? m.removeAttribute('aria-invalid') : (m.setAttribute('aria-invalid', 'true'), m.focus());
  });
})();
