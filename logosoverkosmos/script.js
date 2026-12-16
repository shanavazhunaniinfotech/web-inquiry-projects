/* LogosOverKosmos proposal kit — shared behaviour */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.rv, .hub-hero figure').forEach((el) => io.observe(el));

  /* Toast + copy */
  let toastEl;
  window.toast = (msg) => {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };
  window.copyText = async (text, msg = 'Copied') => {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    toast(msg);
  };
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => {
    const src = $(b.dataset.copy);
    copyText(src.value !== undefined ? src.value : src.innerText, b.dataset.msg || 'Copied');
  }));
  $$('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

  /* ---------- Share preview: before / after ---------- */
  const sw = $('.switch');
  if (sw) {
    const pill = $(".pill", sw), stage = $("section[data-state]");
    const set = (state) => {
      stage.dataset.state = state;
      $$('button', sw).forEach((b) => {
        const on = b.dataset.set === state; b.classList.toggle('on', on);
        if (on) { pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 5}px)`; }
      });
    };
    $$('button', sw).forEach((b) => b.addEventListener("click", () => set(b.dataset.set)));
    requestAnimationFrame(() => set(stage.dataset.state));
    window.addEventListener('resize', () => set(stage.dataset.state));
  }
  $$('.cb textarea').forEach((t) => {
    const c = t.closest('.cb').querySelector('.count'); const max = +t.dataset.max;
    const upd = () => { c.textContent = `${t.value.length} / ${max} characters`; c.style.color = t.value.length > max ? '#a12' : ''; };
    t.addEventListener('input', upd); upd();
  });

  /* ---------- Launch plan ---------- */
  const planEl = $('#plan');
  if (planEl) {
    const input = $('#launchDate');
    const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const wk = (d) => d.toLocaleDateString('en-US', { weekday: 'short' });
    const range = (a, b) => +a === +b ? fmt(a) : (a.getMonth() === b.getMonth() ? fmt(a) + '–' + b.getDate() : fmt(a) + '–' + fmt(b));
    const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const VDAY = new Date(2027, 1, 14);
    const CUTOFF = add(VDAY, -7);
    const KEY = 'lok-plan-checks';
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');

    const steps = [
      { id: 'access', s: -35, e: -34, t: 'Staff access + duplicate theme', me: 'Create a duplicate of your unpublished theme so the original stays untouched. Start the audit.', you: 'Add me as a staff member with limited permissions (no owner login).', tag: 'Start' },
      { id: 'audit', s: -33, e: -32, t: 'Written audit report', me: 'Send the report: what is done, what needs attention, hours and cost for each item.', you: 'Read it and approve the scope and ceiling in writing.', tag: 'Approval', key: true },
      { id: 'content', s: -30, e: -21, t: 'Products, images, pricing and pages', me: 'HIS and HERS product setup, full-resolution images, pricing, navigation, supporting pages, share image and SEO text.', you: 'Send final prices and any high-resolution photos you have.' },
      { id: 'checkout', s: -20, e: -14, t: 'Payments, shipping, taxes and emails', me: 'Shipping zones and rates, payment methods, tax settings, branded order confirmation and shipping emails.', you: 'Confirm where you ship and how you want to charge for it.' },
      { id: 'test', s: -13, e: -8, t: 'End-to-end testing', me: 'Test orders on desktop and mobile, a refund test, every email checked, every link clicked. Fix anything found.', you: 'Place one real order yourself on your phone.', key: true },
      { id: 'review', s: -7, e: -3, t: 'Your final review', me: 'Share the preview link with a written list of every change made.', you: 'Review the store and give final written approval to publish.', tag: 'Approval', key: true },
      { id: 'early', s: -1, e: -1, t: 'Waitlist early access (optional)', me: 'Open the store 24 hours early for everyone who signed up for launch notifications.', you: 'Approve the early-access email.' },
      { id: 'launch', s: 0, e: 0, t: 'LOVE SUITE launch day', me: 'Publish the approved theme, watch the first orders and stay online all day for support.', you: 'Share the link. Your share card is ready.', launch: true },
      { id: 'after', s: 1, e: 7, t: 'First week after launch', me: 'Check orders, emails and mobile speed daily and fix anything small straight away.', you: 'Forward any customer questions you are unsure about.' },
    ];

    const render = () => {
      const L = new Date(input.value + 'T00:00:00');
      if (isNaN(L)) return;
      const rows = steps.map((st) => ({ ...st, sd: add(L, st.s), ed: add(L, st.e) }));
      rows.push({ id: 'vday', sd: CUTOFF, ed: CUTOFF, t: 'Last day to order for Valentine’s delivery', me: 'A banner on the store counts down to this date so couples order in time.', you: 'Decide on gift wrapping or a gift note option.', vday: true, tag: 'Suggested' });
      rows.push({ id: 'capsule', sd: add(L, 21), ed: add(L, 21), t: 'Early 2027 capsule prep begins', me: 'Reuse the same product templates and checks, so the next launch takes far less time.', you: 'Share the capsule line-up when ready.' });
      rows.sort((a, b) => a.sd - b.sd);
      planEl.innerHTML = rows.map((r) => `
        <div class="step rv in ${r.key ? 'key' : ''} ${r.launch ? 'launch' : ''} ${r.vday ? 'vday' : ''} ${saved[r.id] ? 'done' : ''}" data-id="${r.id}">
          <div class="when"><b>${range(r.sd, r.ed)}</b><span>${wk(r.sd)}${+r.ed !== +r.sd ? ' to ' + wk(r.ed) : ''}</span></div>
          <div class="node"></div>
          <div class="body">
            <div class="top"><h3>${r.t}</h3>
              <label class="chk"><input type="checkbox" ${saved[r.id] ? 'checked' : ''}> Done</label></div>
            ${r.tag ? `<span class="tag ${r.tag === 'Approval' ? 'fix' : 'good'}" style="margin-top:8px">${r.tag === 'Approval' ? 'Your written approval' : r.tag}</span>` : ''}
            <div class="who"><div><small>I do</small>${r.me}</div><div class="you"><small>You</small>${r.you}</div></div>
          </div>
        </div>`).join('');

      const start = add(L, -35);
      const days = Math.round((L - today) / 864e5);
      $('#dLaunch').textContent = days >= 0 ? days : '—';
      $('#dStart').textContent = fmt(start);
      $('#dVday').textContent = Math.max(0, Math.round((VDAY - today) / 864e5));
      const alertEl = $('#planAlert');
      const msgs = [];
      if (start < today) msgs.push(`To keep this comfortable, work would ideally have started by ${fmt(start)}. The steps can still be compressed, but a later launch date gives more room.`);
      if (L > CUTOFF) msgs.push(`This date is after the Valentine’s order cutoff (${fmt(CUTOFF)}), so LOVE SUITE would miss the Valentine’s moment.`);
      alertEl.innerHTML = msgs.join('<br>'); alertEl.classList.toggle('show', msgs.length > 0);
      $$('.picker .quick button').forEach((b) => b.classList.toggle('on', b.dataset.date === input.value));
      progress();
    };
    const progress = () => {
      const all = $$('.step', planEl), done = all.filter((s) => s.classList.contains('done')).length;
      $('#progTxt').textContent = `${done} of ${all.length} steps done`;
      $('#progBar').style.width = (done / all.length * 100) + '%';
    };
    planEl.addEventListener('change', (e) => {
      const st = e.target.closest('.step'); st.classList.toggle('done', e.target.checked);
      saved[st.dataset.id] = e.target.checked; localStorage.setItem(KEY, JSON.stringify(saved)); progress();
    });
    input.addEventListener('change', render);
    $$('.picker .quick button').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.date; render(); }));
    $('#copyPlan').addEventListener('click', () => {
      const txt = 'LOVE SUITE launch plan (launch ' + new Date(input.value + 'T00:00:00').toDateString() + ')\n\n' +
        $$('.step', planEl).map((s) => `${s.querySelector('.when b').textContent}: ${s.querySelector('h3').textContent}\n  I do: ${s.querySelectorAll('.who div')[0].lastChild.textContent}\n  You: ${s.querySelectorAll('.who div')[1].lastChild.textContent}`).join('\n\n');
      copyText(txt, 'Plan copied');
    });
    render();
  }
})();
