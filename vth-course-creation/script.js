/* Training Hub · Course Creation prototype (shared by Direction A and B) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  /* toast + saved indicator */
  const toastEl = $('#toast');
  let tt;
  const toast = (msg, icon = 'sparkle') => {
    if (!toastEl) return;
    toastEl.innerHTML = `<i class="ph-fill ph-${icon}"></i>${msg}`;
    toastEl.classList.add('show'); clearTimeout(tt);
    tt = setTimeout(() => toastEl.classList.remove('show'), 2600);
  };
  const savedEl = $('#saved');
  let st;
  const saving = () => {
    if (!savedEl) return;
    savedEl.classList.add('busy'); $('span', savedEl).textContent = 'Saving…';
    clearTimeout(st); st = setTimeout(() => { savedEl.classList.remove('busy'); $('span', savedEl).textContent = 'Saved'; }, 900);
  };
  $$('[data-save]').forEach(b => b.addEventListener('click', () => { saving(); toast('Draft saved. Pick up any time from your dashboard.', 'floppy-disk'); }));

  /* ---------- landing header ---------- */
  const hdr = $('#hdr');
  if (hdr) {
    const on = () => hdr.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', on, { passive: true }); on();
  }
  const burger = $('#burger'), mnav = $('#mnav');
  if (burger && mnav) {
    burger.addEventListener('click', () => { const o = mnav.hidden; mnav.hidden = !o; burger.setAttribute('aria-expanded', o); });
    mnav.addEventListener('click', e => { if (e.target.closest('a')) { mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); } });
  }

  /* ---------- hero live demo ---------- */
  const typed = $('#typed');
  if (typed) {
    const DEMOS = [
      { p: 'Medication refresher for night-shift senior carers in our Leeds care home. Level 3, CQC aligned, covering our new eMAR system.', t: 'Medication Administration Refresher', s: 'Adult Care', l: 'Senior carers, night shift', v: 'Level 3', a: 'CQC · NICE SC1' },
      { p: 'Fire safety induction for new starters across our 3 nurseries. Short and practical, suitable for apprentices.', t: 'Fire Safety Induction for Nurseries', s: 'Early Years', l: 'New starters & apprentices', v: 'Introduction', a: 'EYFS · Fire Safety Order' },
      { p: 'Help our foster carers in Kent recognise child criminal exploitation and county lines.', t: 'Recognising Child Criminal Exploitation', s: 'Foster Care', l: 'Foster carers, 1–3 yrs', v: 'Level 3', a: 'Working Together 2023' }
    ];
    const out = $('#demoOut'), stEl = $('#demoSt'), steps = $$('.demo-steps b');
    const set = (id, v) => { const n = $(id); if (n) n.textContent = v; };
    let k = 0;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const run = async () => {
      for (;;) {
        const d = DEMOS[k % DEMOS.length];
        steps.forEach((b, i) => b.classList.toggle('on', i === 0));
        out.classList.add('wait'); stEl.textContent = 'Waiting…'; stEl.classList.remove('ok');
        typed.textContent = '';
        if (reduced) typed.textContent = d.p;
        else for (const ch of d.p) { typed.textContent += ch; await wait(26); }
        await wait(400);
        steps[1].classList.add('on'); stEl.textContent = 'Writing…';
        set('#demoTitle', d.t); set('#dSector', d.s); set('#dLearners', d.l); set('#dLevel', d.v); set('#dAlign', d.a);
        out.classList.remove('wait');
        await wait(1100);
        stEl.textContent = 'Brief ready'; stEl.classList.add('ok');
        await wait(3600); k++;
      }
    };
    run();
  }

  /* ---------- Direction B hero prompt ---------- */
  const heroQ = $('#heroQ');
  if (heroQ) {
    const PH = ['Medication refresher for night-shift carers…', 'Fire safety induction for our nurseries…', 'Exploitation awareness for foster carers…', 'Lone working training for home care staff…'];
    let pi = 0;
    if (!reduced) setInterval(() => { if (!heroQ.value) heroQ.placeholder = PH[pi++ % PH.length]; }, 2600);
    $$('[data-q]').forEach(b => b.addEventListener('click', () => { heroQ.value = b.dataset.q; heroQ.focus(); }));
    heroQ.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#heroAsk').requestSubmit(); } });
  }

  /* ---------- how it works stages ---------- */
  const stages = $('#stages');
  if (stages) {
    const tabs = $$('[data-st]', $('.st-list', stages)), panels = $$('.st-p', stages), fill = $('#stFill');
    let cur = 0, auto = !reduced, timer;
    const show = i => {
      cur = i;
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.classList.toggle('past', j < i); });
      panels.forEach((p, j) => p.classList.toggle('on', j === i));
      if (fill) fill.style.width = (i / (tabs.length - 1)) * 100 + '%';
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => { auto = false; clearInterval(timer); show(i); }));
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting && auto) timer = setInterval(() => show((cur + 1) % tabs.length), 4200);
    }, { threshold: .4 });
    io.observe(stages); show(0);
  }

  /* =========================================================
     SCREEN 1 · DESCRIBE
     ========================================================= */
  const req = $('#req');
  if (req) {
    const KEYS = {
      sector: /sector:|care|nurser|early years|foster|children|social work|education|school|leaving care|childminder/i,
      location: /location:|\b(in|across) (our )?[A-Z][a-z]+|leeds|london|manchester|kent|birmingham|scotland|wales|england|bristol|region/,
      subject: /subject:|medication|fire|safeguard|exploitation|first aid|dementia|moving|infection|health|safety|county lines|behaviour|lone working/i,
      learners: /learners:|carers|staff|starters|apprentices|nurses|managers|workers|team|seniors?|practitioners/i,
      level: /level:|level \d|introduction|intro|advanced|refresher|beginner/i,
      reason: /reason:|because|inspection|cqc|ofsted|new (system|policy|building)|incident|audit|after|ahead of|so that/i
    };
    const go = $('#goBrief'), count = $('#count');
    const LABELS = ['Just started', 'Getting there', 'Getting there', 'Good', 'Good', 'Strong', 'Excellent'];
    let saveT;
    const update = () => {
      const v = req.value;
      let n = 0;
      Object.entries(KEYS).forEach(([k, re]) => {
        const has = re.test(v);
        if (has) n++;
        $$(`[data-k="${k}"]`).forEach(el => el.classList.toggle('has', has));
        const li = $(`#mtList [data-k="${k}"] i`); if (li) li.className = has ? 'ph-fill ph-check-circle' : 'ph-bold ph-circle';
      });
      const fill = $('#mtFill'); if (fill) fill.style.width = Math.max(4, n / 6 * 100) + '%';
      const lab = $('#mtLabel'); if (lab) lab.textContent = v.trim() ? LABELS[n] : 'Just started';
      if (count) count.textContent = `${v.length} / 2000`;
      if (go) go.setAttribute('aria-disabled', v.trim().length < 20);
      clearTimeout(saveT); saveT = setTimeout(() => { store.set('thReq', v); saving(); }, 500);
    };
    req.addEventListener('input', update);
    const q = new URLSearchParams(location.search).get('q');
    req.value = q || store.get('thReq', '');
    update();

    $$('[data-ex]').forEach(b => b.addEventListener('click', () => { req.value = b.dataset.ex; update(); req.focus(); }));
    $$('.tip').forEach(b => b.addEventListener('click', () => {
      if (b.classList.contains('has')) return req.focus();
      req.value = req.value.replace(/\s*$/, '') + (req.value.trim() ? '\n' : '') + b.dataset.add;
      update(); req.focus(); req.setSelectionRange(req.value.length, req.value.length);
    }));

    // fake upload
    const FILES = [['Medication Policy v4.pdf', 'file-pdf'], ['eMAR guide.docx', 'file-doc'], ['Staff handbook 2026.pdf', 'file-pdf']];
    let fi = 0;
    const filesEl = $('#files');
    $('#upBtn').addEventListener('click', () => {
      if (fi >= FILES.length) return toast('That’s all the sample files for this preview.', 'info');
      const [name, ic] = FILES[fi++];
      const chip = document.createElement('span');
      chip.className = 'cp-file';
      chip.innerHTML = `<i class="ph-fill ph-${ic}"></i>${name}<button type="button" aria-label="Remove ${name}"><i class="ph-bold ph-x"></i></button>`;
      $('button', chip).addEventListener('click', () => chip.remove());
      filesEl.appendChild(chip);
      toast(`${name} added. It will be used as a source.`, 'paperclip');
    });

    // fake voice input
    const mic = $('#micBtn'), composer = $('#composer');
    let talking = null;
    const SPEECH = ' I’d like lone working training for our home care team in Bristol, for new carers, at introduction level, because of a recent incident.';
    mic.addEventListener('click', () => {
      if (talking) { clearInterval(talking); talking = null; mic.setAttribute('aria-pressed', 'false'); composer.classList.remove('listen'); return; }
      mic.setAttribute('aria-pressed', 'true'); composer.classList.add('listen');
      const words = SPEECH.split(' '); let w = 0;
      talking = setInterval(() => {
        if (w >= words.length) { mic.click(); return; }
        req.value += (w ? ' ' : '') + words[w++]; update();
      }, 140);
    });

    go.addEventListener('click', e => { if (go.getAttribute('aria-disabled') === 'true') { e.preventDefault(); req.focus(); } else store.set('thReq', req.value); });
  }

  /* =========================================================
     SCREEN 2 · BRIEF
     ========================================================= */
  const doc = $('#doc');
  if (doc) {
    const echo = $('#reqEcho'), saved = store.get('thReq', '').trim();
    if (echo && saved) echo.textContent = saved;
    const outs = $('#outs'), initial = outs.innerHTML;
    const addOut = text => {
      const li = document.createElement('li');
      li.className = 'new';
      li.innerHTML = `<i class="ph-fill ph-sparkle"></i><span data-edit>${text.replace(/[<>&]/g, '')}</span><em class="src s-ai">AI suggestion</em>`;
      if (doc.classList.contains('editing')) $('[data-edit]', li).contentEditable = 'true';
      outs.appendChild(li); saving();
      li.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    };
    const think = (btnHost, cb) => { btnHost.classList.add('busy'); setTimeout(() => { btnHost.classList.remove('busy'); cb(); }, 900); };
    $$('#aiSug button').forEach(b => b.addEventListener('click', () => {
      b.classList.add('used');
      think($('#aiForm'), () => { addOut(b.dataset.add); toast('Added to your learning outcomes'); });
    }));
    $('#aiForm').addEventListener('submit', e => {
      e.preventDefault();
      const i = $('#aiQ'), v = i.value.trim();
      if (!v) return i.focus();
      i.value = '';
      think($('#aiForm'), () => { addOut(v.charAt(0).toUpperCase() + v.slice(1).replace(/^add (a |an )?(section on )?/i, m => '').replace(/^./, c => c.toUpperCase())); toast('Brief updated with your request'); });
    });
    const editBtn = $('#editBtn');
    editBtn.addEventListener('click', () => {
      const on = !doc.classList.contains('editing');
      doc.classList.toggle('editing', on);
      editBtn.setAttribute('aria-pressed', on);
      $('span', editBtn).textContent = on ? 'Done editing' : 'Edit manually';
      $$('[data-edit]', doc).forEach(n => { n.contentEditable = on ? 'true' : 'false'; });
      if (on) { $('[data-edit]', doc).focus(); toast('Click any highlighted text to edit it', 'pencil-simple'); }
      else { saving(); toast('Changes saved', 'check-circle'); }
    });
    doc.addEventListener('input', saving);
    $('#resetBtn').addEventListener('click', () => {
      outs.innerHTML = initial;
      $$('#aiSug button').forEach(b => b.classList.remove('used'));
      saving(); toast('Brief reset to the AI draft', 'arrow-counter-clockwise');
    });
  }

  /* =========================================================
     SCREEN 3 · CHOOSE
     ========================================================= */
  const sum = $('#sum');
  if (sum) {
    const val = n => $(`input[name="${n}"]:checked`);
    const flash = el => { el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 600); };
    const fmtDate = d => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const addWorkDays = (d, n) => { const r = new Date(d); while (n > 0) { r.setDate(r.getDate() + 1); if (r.getDay() % 6) n--; } return r; };
    const refresh = (first) => {
      const f = val('fmt'), p = val('pkg'), r = val('rev');
      const map = { sFmt: f.value, sPkg: p.value, sRev: r.value };
      Object.entries(map).forEach(([id, v]) => { const el = $('#' + id); if (el.textContent !== v) { el.textContent = v; if (!first) flash(el); } });
      $('#sCr').textContent = +p.dataset.cr + (r.value === 'Sector expert' ? 2 : 0);
      const date = $('#sDate'); date.textContent = fmtDate(addWorkDays(new Date(), +p.dataset.days + +r.dataset.days)); if (!first) flash(date);
      $('#matchCard').classList.toggle('off', r.value !== 'Sector expert');
      if (!first) saving();
    };
    $$('input[type="radio"]').forEach(i => i.addEventListener('change', () => refresh()));
    refresh(true);

    $$('.lib-use').forEach(b => b.addEventListener('click', () => {
      const on = !b.classList.contains('on');
      $$('.lib-use').forEach(x => { x.classList.remove('on'); x.textContent = 'Use & adapt'; });
      if (on) { b.classList.add('on'); b.textContent = 'Selected'; toast(`We’ll adapt “${$('b', b.closest('.lib-c')).textContent}” to your brief`, 'lightning'); }
      saving();
    }));

    // confirm & start
    const modal = $('#modal'), terms = $('#terms'), start = $('#startBtn');
    const close = () => { modal.hidden = true; document.body.style.overflow = ''; };
    $('#confirmBtn').addEventListener('click', () => {
      const pk = $('.lib-use.on');
      const rows = [['Training', $('.sum-t').textContent], ['Format', $('#sFmt').textContent], ['Package', $('#sPkg').textContent], ['Starting from', pk ? $('b', pk.closest('.lib-c')).textContent : 'Your brief'], ['Review', $('#sRev').textContent], ['Ready by', $('#sDate').textContent], ['Credits', $('#sCr').textContent]];
      $('#mList').innerHTML = rows.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('');
      $('#mConfirm').hidden = false; $('#mProgress').hidden = true;
      modal.hidden = false; document.body.style.overflow = 'hidden';
      terms.focus();
    });
    $$('[data-close]', modal).forEach(b => b.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });
    terms.addEventListener('change', () => { start.disabled = !terms.checked; });
    start.addEventListener('click', () => {
      $('#mConfirm').hidden = true; $('#mProgress').hidden = false;
      const lis = $$('#task li');
      if (val('rev').value !== 'Sector expert') lis[3].lastChild.textContent = val('rev').value === 'My team' ? 'Inviting your team to review' : 'Preparing your files to download';
      lis.forEach((li, i) => {
        setTimeout(() => { li.className = 'run'; $('i', li).className = 'ph-bold ph-circle-notch'; }, i * 1300);
        if (i < lis.length - 1) setTimeout(() => { li.className = 'ok'; $('i', li).className = 'ph-fill ph-check-circle'; }, i * 1300 + 1200);
      });
    });
  }
})();
