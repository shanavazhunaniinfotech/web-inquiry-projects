(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Data ---------- */
  const JOBS = [
    { id: 1, t: 'Senior Staff Nurse', co: 'Meridian Health', loc: 'London', sec: 'Healthcare', type: 'Permanent', pay: '£42k', per: '/yr', c: '#F26B21', hot: true },
    { id: 2, t: 'Mechanical Design Engineer', co: 'Northwind', loc: 'Manchester', sec: 'Engineering', type: 'Permanent', pay: '£55k', per: '/yr', c: '#0E0F1C' },
    { id: 3, t: 'Financial Analyst', co: 'Atlas Finance', loc: 'Hybrid', sec: 'Finance', type: 'Permanent', pay: '£48k', per: '/yr', c: '#2F6FDE', hot: true },
    { id: 4, t: 'Full-Stack Developer', co: 'Vertex Labs', loc: 'Remote', sec: 'Tech', type: 'Contract', pay: '£450', per: '/day', c: '#7C4DFF' },
    { id: 5, t: 'Healthcare Assistant', co: 'Kinetic Care', loc: 'Leeds', sec: 'Healthcare', type: 'Temporary', pay: '£15', per: '/hr', c: '#119A4C' },
    { id: 6, t: 'Site Engineer', co: 'Bluepeak', loc: 'Birmingham', sec: 'Engineering', type: 'Temporary', pay: '£28', per: '/hr', c: '#E0A100', hot: true },
    { id: 7, t: 'Payroll Specialist', co: 'Harbor & Co', loc: 'Bristol', sec: 'Finance', type: 'Temporary', pay: '£22', per: '/hr', c: '#D14E8B' },
    { id: 8, t: 'Data Engineer', co: 'Elevate Group', loc: 'Hybrid', sec: 'Tech', type: 'Permanent', pay: '£70k', per: '/yr', c: '#0E0F1C' },
    { id: 9, t: 'Theatre Practitioner', co: 'Meridian Health', loc: 'London', sec: 'Healthcare', type: 'Permanent', pay: '£39k', per: '/yr', c: '#F26B21' }
  ];
  const byId = id => JOBS.find(j => j.id === id);
  const initials = s => s.split(/\s|&/).filter(Boolean).slice(0, 2).map(w => w[0]).join('');

  let saved = JSON.parse(localStorage.getItem('rp_saved') || '[]').filter(byId);
  const persist = () => localStorage.setItem('rp_saved', JSON.stringify(saved));

  /* ---------- Nav ---------- */
  const nav = $('#nav');
  addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', scrollY > 20);
    $('.mobile-cta').classList.toggle('show', scrollY > 600);
  }, { passive: true });
  $('#burger').addEventListener('click', e => {
    e.currentTarget.classList.toggle('is-open');
    $('#mobileMenu').classList.toggle('is-open');
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => {
    $('#burger').classList.remove('is-open'); $('#mobileMenu').classList.remove('is-open');
  }));

  /* ---------- Rotating word ---------- */
  const words = ['engineers', 'nurses', 'analysts', 'developers', 'talent'];
  let wi = 0; const rot = $('#rotator');
  setInterval(() => {
    rot.classList.add('out');
    setTimeout(() => {
      wi = (wi + 1) % words.length; rot.textContent = words[wi];
      rot.classList.remove('out'); rot.classList.add('in');
      void rot.offsetWidth; rot.classList.remove('in');
    }, 450);
  }, 2400);

  /* ---------- Switches ---------- */
  function bindSwitch(sw, onChange) {
    $$('.switch__btn', sw).forEach((b, i) => b.addEventListener('click', () => {
      $$('.switch__btn', sw).forEach(x => x.classList.remove('is-active'));
      b.classList.add('is-active');
      sw.classList.toggle('to-right', i === 1);
      onChange(b);
    }));
  }
  bindSwitch($('.hero .switch'), b => {
    const hire = b.dataset.aud === 'hire';
    $('#formSeek').classList.toggle('is-hidden', hire);
    $('#formHire').classList.toggle('is-hidden', !hire);
    $('.hero__popular').style.visibility = hire ? 'hidden' : 'visible';
  });
  bindSwitch($('#procSwitch'), b => {
    const p = b.dataset.p;
    $$('.steps').forEach(s => s.classList.toggle('is-hidden', s.dataset.set !== p));
    const cta = $('#procCta');
    cta.innerHTML = p === 'hire' ? 'Get my shortlist in 48h <span class="arr">→</span>' : 'Create my free profile <span class="arr">→</span>';
    cta.dataset.prefill = p === 'hire' ? 'hire' : '';
  });

  /* ---------- Jobs ---------- */
  const grid = $('#jobGrid');
  let filter = 'all';
  const bm = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
  function renderJobs(kw = '') {
    const k = kw.trim().toLowerCase();
    const list = JOBS.filter(j => (filter === 'all' || j.sec === filter) && (!k || (j.t + j.sec).toLowerCase().includes(k))).slice(0, 6);
    grid.innerHTML = (list.length ? list : JOBS.slice(0, 6)).map((j, i) => `
      <article class="job" style="animation-delay:${i * 60}ms">
        <div class="job__top">
          <div class="job__logo" style="background:${j.c}">${initials(j.co)}</div>
          <button class="job__save ${saved.includes(j.id) ? 'is-saved' : ''}" data-id="${j.id}" aria-label="Save ${j.t}">${bm}</button>
        </div>
        <h3>${j.t}</h3>
        <p class="job__co">${j.co} · ${j.loc}</p>
        <div class="job__tags">${j.hot ? '<span class="hot">🔥 Urgent</span>' : ''}<span>${j.type}</span><span>${j.sec}</span></div>
        <div class="job__foot"><span class="job__pay">${j.pay}<small>${j.per}</small></span><a href="#contact" class="job__apply" data-apply="${j.t}">Quick apply →</a></div>
      </article>`).join('');
  }
  renderJobs();
  $$('#chips .chip').forEach(c => c.addEventListener('click', () => setFilter(c.dataset.f)));
  function setFilter(f) {
    filter = f;
    $$('#chips .chip').forEach(x => x.classList.toggle('is-active', x.dataset.f === f));
    renderJobs();
  }
  $$('[data-jump]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.jump)));
  $$('.hero__popular button').forEach(b => b.addEventListener('click', () => { $('#kw').value = b.dataset.kw; }));
  $('#searchBtn').addEventListener('click', () => { filter = 'all'; setFilter('all'); renderJobs($('#kw').value); });
  $('#kw').addEventListener('keydown', e => { if (e.key === 'Enter') { renderJobs(e.target.value); location.hash = 'jobs'; } });

  grid.addEventListener('click', e => {
    const s = e.target.closest('.job__save');
    if (s) { toggleSave(+s.dataset.id); return; }
    const a = e.target.closest('[data-apply]');
    if (a) prefill('seek', `I'd like to apply for: ${a.dataset.apply}`);
  });

  /* ---------- Saved / drawer ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  function openDrawer() { drawer.classList.add('is-open'); scrim.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); }
  function closeDrawer() { drawer.classList.remove('is-open'); scrim.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); }
  $('#openDrawer').addEventListener('click', openDrawer);
  $('#closeDrawer').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  addEventListener('keydown', e => e.key === 'Escape' && closeDrawer());

  function toggleSave(id) {
    const was = saved.includes(id);
    saved = was ? saved.filter(x => x !== id) : [...saved, id];
    persist(); renderJobs($('#kw').value); renderDrawer();
    const b = $('#savedCount'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!was) toast(`Saved “${byId(id).t}”`, 'View shortlist', openDrawer);
  }

  function renderDrawer() {
    const n = saved.length;
    $('#savedCount').textContent = n;
    $('#drawerSub').textContent = `${n} saved role${n === 1 ? '' : 's'}`;
    $('#drawerEmpty').style.display = n ? 'none' : 'block';
    $('#savedList').innerHTML = saved.map(id => {
      const j = byId(id);
      return `<li><div class="job__logo" style="background:${j.c}">${initials(j.co)}</div>
        <div class="saved__info"><b>${j.t}</b><small>${j.co} · ${j.pay}${j.per}</small></div>
        <button class="saved__rm" data-rm="${id}" aria-label="Remove">✕</button></li>`;
    }).join('');
    // goal
    const goal = 3, pct = Math.min(n / goal, 1) * 100;
    $('#goalBar').style.width = pct + '%';
    $('#goalText').innerHTML = n >= goal
      ? '🎉 <b>Priority review unlocked</b> — a consultant will look at your profile first'
      : `Save <b>${goal - n} more</b> role${goal - n === 1 ? '' : 's'} to unlock <b>priority review</b> by a consultant`;
    // upsells: same sectors as saved first, else hot roles
    const secs = saved.map(id => byId(id).sec);
    const recs = JOBS.filter(j => !saved.includes(j.id))
      .sort((a, b) => (secs.includes(b.sec) - secs.includes(a.sec)) || (!!b.hot - !!a.hot))
      .slice(0, 3);
    $('#upsellList').innerHTML = recs.map(j => `
      <div class="up"><div class="job__logo" style="background:${j.c}">${initials(j.co)}</div>
      <div><b>${j.t}</b><small>${j.loc} · ${j.pay}${j.per}${secs.includes(j.sec) ? ' · Similar' : ''}</small></div>
      <button data-add="${j.id}">+ Save</button></div>`).join('');
    $('#applyAll').innerHTML = n
      ? `Apply to ${n === 1 ? 'this role' : 'all ' + n + ' roles'} with one profile <span class="arr">→</span>`
      : 'Create my free profile <span class="arr">→</span>';
  }
  $('#savedList').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) toggleSave(+b.dataset.rm); });
  $('#upsellList').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) toggleSave(+b.dataset.add); });
  $('#applyAll').addEventListener('click', () => {
    const roles = saved.map(id => byId(id).t).join(', ');
    closeDrawer();
    prefill('seek', roles ? `I'd like to apply for: ${roles}${$('#cvAddon').checked ? ' (+ free CV review)' : ''}` : '');
    $('#contact').scrollIntoView({ behavior: 'smooth' });
  });
  renderDrawer();

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg, action, fn) {
    const t = $('#toast');
    t.innerHTML = msg + (action ? ` <button>${action}</button>` : '');
    if (action) $('button', t).onclick = () => { fn(); t.classList.remove('show'); };
    t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------- Why list ---------- */
  const whyImg = $('#whyImg');
  $$('#whyList li').forEach(li => {
    const act = () => {
      if (li.classList.contains('is-active')) return;
      $$('#whyList li').forEach(x => x.classList.remove('is-active'));
      li.classList.add('is-active');
      whyImg.classList.add('swap');
      setTimeout(() => { whyImg.src = li.dataset.img; whyImg.onload = () => whyImg.classList.remove('swap'); }, 250);
    };
    li.addEventListener('mouseenter', act); li.addEventListener('click', act);
  });
  $$('#whyList li').forEach(li => { const i = new Image(); i.src = li.dataset.img; });

  /* ---------- Reviews slider ---------- */
  const track = $('#reviewTrack');
  const step = () => track.firstElementChild.getBoundingClientRect().width + 20;
  $('#next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });
  $('#prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });

  /* ---------- FAQ: one open at a time ---------- */
  $$('.faq__list details').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) $$('.faq__list details').forEach(o => o !== d && (o.open = false));
  }));

  /* ---------- Lead form ---------- */
  const form = $('#leadForm');
  function go(n) {
    $$('.lead__step', form).forEach(s => s.classList.toggle('is-active', +s.dataset.step === n));
    $('#leadBar').style.width = (n / 3 * 100) + '%';
    if (n === 2) {
      const hire = $('input[name=aud]:checked', form).value === 'hire';
      $('#leadTitle').textContent = hire ? 'Tell us who you’re hiring' : 'Let’s find your next role';
      $('#leadMsg').placeholder = hire ? 'Role, headcount and ideal start date' : 'The kind of role you’re after';
    }
  }
  function prefill(aud, msg) {
    const r = $(`input[name=aud][value=${aud === 'hire' ? 'hire' : 'seek'}]`, form);
    if (r) r.checked = true;
    go(2);
    if (msg) $('#leadMsg').value = msg;
  }
  $('[data-next]', form).onclick = () => go(2);
  $('[data-back]', form).onclick = () => go(1);
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', $('[data-step="2"]', form)).forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle('err', bad); if (bad) ok = false;
    });
    if (ok) go(3);
  });
  $$('[data-prefill]').forEach(a => a.addEventListener('click', () => {
    const v = a.dataset.prefill;
    if (!v) return;
    prefill('hire', v === 'hire' ? '' : `Interested in: ${v}`);
  }));

  /* ---------- Count up ---------- */
  const counters = $$('[data-count]');
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    const tick = now => { const p = Math.min((now - t0) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }), { threshold: .5 });
  counters.forEach(c => cio.observe(c));

  /* ---------- Reveal ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  setTimeout(() => $$('.reveal').forEach(el => el.getBoundingClientRect().top < innerHeight && el.classList.add('in')), 100);
  $$('.head, .why, .service, .sector, .review, .faq__list details, .lead, .contact__copy, .cta-band__inner, .process__cta').forEach(el => { el.classList.add('reveal'); rio.observe(el); });
})();
