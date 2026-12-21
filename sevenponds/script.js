(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isDesk = () => innerWidth > 1060;
  const hasGsap = !!(window.gsap && window.ScrollTrigger) && !reduce;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('sp_' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('sp_' + k, JSON.stringify(v)); } catch {} }
  };
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Toast ---------- */
  const toastEl = $('.toast'); let toastT;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600); };

  /* ---------- Split headings into words ---------- */
  function splitWords(el, cls = 'w') {
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const o = document.createElement('span'); o.className = cls;
            const i = document.createElement('span'); i.textContent = part; o.appendChild(i); frag.appendChild(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
  }
  $$('.split').forEach(el => splitWords(el));

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const header = $('.header');
  function goTo(target) {
    const t = typeof target === 'string' ? $(target) : target; if (!t) return;
    const y = t.getBoundingClientRect().top + scrollY - 70;
    if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2 || !$(id)) return;
    e.preventDefault(); closeAll(); closeMenu(); goTo(id);
  });

  /* ---------- Loader ---------- */
  const loader = $('.loader');
  const seen = sessionStorage.getItem('sp_seen') || reduce;
  let introDone = false;
  function finishLoad() {
    if (introDone) return; introDone = true;
    document.body.classList.remove('is-loading');
    sessionStorage.setItem('sp_seen', '1');
    if (seen) loader.classList.add('is-skip'); else { loader.classList.add('is-done'); setTimeout(() => loader.classList.add('is-skip'), 1100); }
    heroIntro(!seen);
  }
  if (seen) finishLoad(); else { setTimeout(finishLoad, 1500); }

  function heroIntro(delayed) {
    if (!hasGsap) return;
    const d = delayed ? .55 : .1;
    gsap.from('.hero__title .ln>span', { yPercent: 110, duration: 1.4, ease: 'power4.out', stagger: .12, delay: d });
    gsap.from('.hero__kicker, .hero__lede, .hero__ctas', { y: 30, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: .1, delay: d + .3 });
    gsap.from('.router', { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', delay: d + .5 });
    gsap.from('.hero__media', { scale: 1.12, duration: 2.4, ease: 'power3.out', delay: d - .2 });
  }

  /* ---------- Header / bars ---------- */
  const announce = $('.announce'), mbar = $('.mbar'), hero = $('.hero');
  const setAnnounce = () => document.documentElement.style.setProperty('--announce-h', announce.offsetHeight + 'px');
  setAnnounce(); addEventListener('resize', setAnnounce);
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, heroH = hero.offsetHeight;
    header.classList.toggle('is-solid', y > announce.offsetHeight + 10);
    header.classList.toggle('is-hidden', y > heroH && y > lastY + 2 && !document.body.classList.contains('menu-open'));
    if (y < lastY - 2) header.classList.remove('is-hidden');
    mbar.classList.toggle('is-on', y > heroH * .7);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger'), mnav = $('.mnav');
  function closeMenu() { burger.setAttribute('aria-expanded', 'false'); mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); document.body.classList.remove('menu-open'); if (lenis) lenis.start(); }
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    if (!open) return closeMenu();
    burger.setAttribute('aria-expanded', 'true'); mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); document.body.classList.add('menu-open');
    if (lenis) lenis.stop();
    if (hasGsap) gsap.from('.mnav li', { y: 40, opacity: 0, duration: .8, ease: 'power3.out', stagger: .05, delay: .25 });
  });

  /* ---------- Hero water ripple (WebGL) ---------- */
  (function ripple() {
    const canvas = $('.hero__gl'), img = $('.hero__img');
    if (reduce || !canvas) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: false, antialias: false });
    if (!gl) return;
    const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}';
    const N = 14;
    const FS = `precision mediump float;varying vec2 v;uniform sampler2D tex;uniform vec2 res;uniform vec2 ires;uniform vec2 foc;uniform float time;uniform vec4 rip[${N}];
    void main(){vec2 p=v*res;vec2 disp=vec2(0.);float glint=0.;
      for(int i=0;i<${N};i++){vec4 r=rip[i];float t=time-r.z;
        if(t>0.&&t<3.5){vec2 d=p-r.xy;float dist=length(d);float w=dist-t*230.;
          float env=exp(-w*w/3200.);float wave=sin(w*.075)*env;float fade=pow(1.-t/3.5,2.);
          vec2 n=d/(dist+.001);disp+=n*wave*fade*r.w*16.;glint+=wave*fade*r.w;}}
      disp+=vec2(sin(p.y*.011+time*1.1),cos(p.x*.009+time*.8))*1.1;
      vec2 q=(p+disp)/res;float sr=res.x/res.y,ir=ires.x/ires.y;
      vec2 sc=sr>ir?vec2(1.,ir/sr):vec2(sr/ir,1.);vec2 uv=q*sc+(1.-sc)*foc;
      vec4 c=texture2D(tex,clamp(uv,0.,1.));c.rgb+=glint*.05;gl_FragColor=vec4(c.rgb,1.);}`;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return;
    const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n);
    const uRes = U('res'), uIres = U('ires'), uFoc = U('foc'), uTime = U('time'), uRip = U('rip');
    const rips = new Float32Array(N * 4).fill(-99); let ri = 0;
    const t0 = performance.now(); const now = () => (performance.now() - t0) / 1000;
    let w = 0, h = 0, running = false, visible = true, ready = false;

    const start = () => {
      const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { return; }
      gl.uniform2f(uIres, img.naturalWidth, img.naturalHeight);
      ready = true; resize(); canvas.classList.add('is-on'); loop();
      // a first gentle drop so people notice
      setTimeout(() => drop(w * .62, h * .42, 1.2), 1600);
    };
    function resize() {
      const r = canvas.getBoundingClientRect(); w = r.width; h = r.height;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, w, h);
      gl.uniform2f(uFoc, innerWidth <= 720 ? .74 : .72, .5);
    }
    function drop(x, y, s) { rips.set([x, y, now(), s], (ri++ % N) * 4); }
    function loop() {
      if (!visible || document.hidden) { running = false; return; }
      running = true;
      gl.uniform1f(uTime, now()); gl.uniform4fv(uRip, rips);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      requestAnimationFrame(loop);
    }
    if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
    addEventListener('resize', () => ready && resize());
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && ready && !running) loop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ready && !running) loop(); });

    let lx = -999, ly = -999, lt = 0;
    const media = $('.hero__media');
    hero.addEventListener('pointermove', e => {
      if (e.target.closest('.router')) return;
      const r = media.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
      if (y > r.height) return;
      const d = Math.hypot(x - lx, y - ly), t = performance.now();
      if (d > 46 && t - lt > 70) { drop(x, y, Math.min(1, .35 + d / 260)); lx = x; ly = y; lt = t; }
    });
    hero.addEventListener('pointerdown', e => {
      if (e.target.closest('a,button,.router')) return;
      const r = media.getBoundingClientRect(); drop(e.clientX - r.left, e.clientY - r.top, 1.8);
    });
    setInterval(() => { if (visible && ready && performance.now() - lt > 2600) drop(w * (.15 + Math.random() * .7), h * (.15 + Math.random() * .55), .55); }, 2600);
  })();

  /* ---------- Content data ---------- */
  const CATALOG = {
    'when-dies':   { t: 'What to Do When Someone Dies', s: 'Guide + first-days checklist', img: 'images/p-plan.jpg' },
    'funeral':     { t: 'Funeral Arrangements & Final Disposition', s: 'Guide + comparison checklist', img: 'images/waves.jpg' },
    'estate':      { t: 'How to Settle an Estate', s: 'Guide + paperwork checklist', img: 'images/p-learn.jpg' },
    'celebration': { t: 'Planning a Celebration of Life', s: 'Guide + event checklist', img: 'images/flowers.jpg' },
    'grief':       { t: 'How to Cope With Grief', s: 'Guide + self-care plan', img: 'images/peony-hands.jpg' },
    'ebook':       { t: '7 Ways to Create an Amazing Celebration of Life', s: 'Free ebook (PDF)', img: 'images/hero.jpg' },
    'eulogy':      { t: 'Poems & Readings for a Eulogy', s: 'Healing Library collection', img: 'images/p-heal.jpg' },
    'directives':  { t: 'Advance Directives, Explained', s: 'Learn article + form links', img: 'images/lake.jpg' }
  };
  const PAIRS = {
    'when-dies': ['funeral', 'estate', 'grief'], 'funeral': ['celebration', 'when-dies', 'eulogy'],
    'estate': ['when-dies', 'directives', 'grief'], 'celebration': ['ebook', 'eulogy', 'funeral'],
    'grief': ['eulogy', 'celebration', 'ebook'], 'ebook': ['celebration', 'eulogy', 'funeral'],
    'eulogy': ['celebration', 'ebook', 'grief'], 'directives': ['estate', 'funeral', 'grief']
  };

  /* ---------- Intent router ---------- */
  const PATHS = {
    died:      { steps: ['Get a legal pronouncement of death', 'Tell close family', 'Choose a funeral provider'], cta: 'See the first steps', href: '#urgent' },
    celebrate: { steps: ['Get our free memorial ebook', 'Follow the planning guide', 'Find a celebrant or venue'], cta: 'Get the free ebook', href: '#ebook' },
    grief:     { steps: ['Read: coping with grief', 'Join a support group', 'Find comfort in the library'], cta: 'Find grief support', href: '#events' },
    ahead:     { steps: ['Learn about advance directives', 'Write down your wishes', 'Talk to your family'], cta: 'Start planning ahead', href: '#guides' },
    ill:       { steps: ['Understand hospice care', 'Know what to expect', 'Find caregiver support'], cta: 'Explore the topics', href: '#ponds' }
  };
  const steps = $('.router__steps'), rcta = $('.router__cta');
  const setPath = (key, anim) => {
    const p = PATHS[key];
    steps.innerHTML = p.steps.map(s => `<li>${s}</li>`).join('');
    rcta.innerHTML = `${p.cta} <span class="arr">→</span>`;
    rcta.setAttribute('href', p.href);
    if (anim) { steps.classList.remove('swap'); void steps.offsetWidth; steps.classList.add('swap'); }
  };
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => x.classList.toggle('is-active', x === c)); setPath(c.dataset.path, true);
  }));
  setPath('died');

  /* ---------- Urgent checklist + breathing ---------- */
  const boxes = $$('.checklist input'), bar = $('.ring__bar'), cnt = $('[data-urgent-count]');
  const saved = store.get('urgent', []);
  boxes.forEach((b, i) => { b.checked = !!saved[i]; b.addEventListener('change', updUrgent); });
  function updUrgent() {
    const done = boxes.filter(b => b.checked).length;
    cnt.textContent = `${done}/${boxes.length}`;
    bar.style.strokeDashoffset = 119.4 * (1 - done / boxes.length);
    store.set('urgent', boxes.map(b => b.checked));
  }
  updUrgent();
  const bw = $('.breathe__word'); let inhale = true;
  if (!reduce) setInterval(() => { inhale = !inhale; bw.style.opacity = 0; setTimeout(() => { bw.textContent = inhale ? 'Breathe in' : 'Breathe out'; bw.style.opacity = 1; }, 400); }, 5000);

  /* ---------- Guides (stacking cards) ---------- */
  const GUIDES = [
    { id: 'when-dies', title: 'What to Do When Someone Dies', time: '10 min read', n: 8, img: 'images/p-plan.jpg', tag: 'Most read this week',
      desc: 'A calm, practical walk-through of the first days after a death, from the legal steps to telling people and caring for yourself.',
      list: ['Pronouncement of death', 'Notify family & friends', 'Find the will & wishes', 'Choose a funeral provider', 'Order death certificates', 'Notify employer & agencies', 'Secure home & accounts', 'Ask for help, and rest'],
      href: 'https://sevenponds.com/planning-guides/when-someone-dies' },
    { id: 'funeral', title: 'Funeral Arrangements & Final Disposition', time: '12 min read', n: 8, img: 'images/waves.jpg', tag: 'Includes cost tips',
      desc: 'Compare burial, cremation, green burial and newer options side by side, with questions to ask and how to keep costs fair.',
      list: ['Know your options', 'Check pre-arrangements', 'Compare providers & prices', 'Choose burial or cremation', 'Plan the service', 'Select casket, urn or shroud', 'Write the obituary', 'Arrange the reception'],
      href: 'https://sevenponds.com/planning-guides/funeral-arrangements-disposition' },
    { id: 'estate', title: 'How to Settle an Estate', time: '15 min read', n: 8, img: 'images/p-learn.jpg', tag: 'Printable paperwork list',
      desc: 'Settling an estate can feel huge. This guide splits it into clear steps, from finding documents to closing accounts.',
      list: ['Locate the will', 'Understand probate', 'Inventory assets & debts', 'Notify banks & creditors', 'Close or transfer accounts', 'File final taxes', 'Handle digital assets', 'Distribute the estate'],
      href: 'https://sevenponds.com/planning-guides/settling-an-estate' },
    { id: 'celebration', title: 'Planning a Celebration of Life', time: '11 min read', n: 8, img: 'images/flowers.jpg', tag: 'Hundreds of ideas',
      desc: 'Create a gathering that truly reflects the person you love, with ideas for venues, music, readings, rituals and keepsakes.',
      list: ['Set the tone & theme', 'Pick a date & venue', 'Invite guests', 'Choose music & readings', 'Add a meaningful ritual', 'Write the eulogy', 'Plan food & flowers', 'Keepsakes for guests'],
      href: 'https://sevenponds.com/planning-guides/celebration-of-life-remembrance-event' },
    { id: 'grief', title: 'How to Cope With Grief', time: '9 min read', n: 6, img: 'images/peony-hands.jpg', tag: 'Gentle & practical',
      desc: 'There is no right way to grieve. Learn what to expect, how to care for yourself, and where to find support when you need it.',
      list: ['Know grief is not linear', 'Care for your body', 'Lean on your people', 'Find a support group', 'Honor anniversaries', 'Know when to get help'],
      href: 'https://sevenponds.com/planning-guides/grieving-process' }
  ];
  const stack = $('[data-stack]');
  stack.innerHTML = GUIDES.map((g, i) => `
    <article class="gcard" style="--i:${i}">
      <div class="gcard__b">
        <div class="gcard__top"><span class="gcard__n">0${i + 1}</span><div class="gcard__meta"><span>${g.time}</span><span>${g.n} clear steps</span><span class="free">Free checklist</span></div></div>
        <h3>${g.title}</h3>
        <p class="gcard__desc">${g.desc}</p>
        <ol class="gcard__list">${g.list.map(s => `<li>${s}</li>`).join('')}</ol>
        <div class="gcard__ctas">
          <a class="btn ${i === 4 ? 'btn--peach' : 'btn--plum'}" href="${g.href}">Read the full guide <span class="arr">→</span></a>
          <button class="btn btn--outline" data-add="${g.id}">+ Add checklist to my kit</button>
        </div>
      </div>
      <div class="gcard__img"><img src="${g.img}" alt="" loading="lazy"><span class="gcard__tag">${g.tag}</span></div>
    </article>`).join('');

  /* ---------- Planning kit drawer ---------- */
  let kit = store.get('kit', []).filter(id => CATALOG[id]);
  const drawer = $('.drawer'), scrim = $('.scrim');
  const kitList = $('[data-kit-list]'), kitEmpty = $('[data-kit-empty]'), upRow = $('[data-upsell]');
  function syncAddBtn(btn) {
    const on = kit.includes(btn.dataset.add);
    btn.classList.toggle('is-saved', on);
    if (btn.closest('.gcard')) btn.textContent = on ? '✓ Saved to my kit' : '+ Add checklist to my kit';
    else if (btn.closest('.urgent')) btn.textContent = on ? '✓ Saved to my kit' : '+ Save to my kit';
  }
  function renderKit() {
    store.set('kit', kit);
    $$('[data-kit-count]').forEach(b => { b.textContent = kit.length; b.classList.toggle('has', kit.length > 0); });
    kitList.innerHTML = kit.map(id => { const c = CATALOG[id]; return `<li class="kit-item"><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small></div><button data-remove="${id}" aria-label="Remove ${c.t}">×</button></li>`; }).join('');
    kitEmpty.hidden = kit.length > 0;
    const n = Math.min(kit.length, 5);
    $('[data-kit-n]').textContent = n;
    $('[data-kit-bar]').style.width = (n / 5 * 100) + '%';
    $('[data-kit-gift]').classList.toggle('is-on', n >= 3);
    $('[data-kit-msg]').textContent = n >= 5 ? 'All 5 saved. Your family share link is unlocked.' : n >= 3 ? `Binder cover unlocked! Save ${5 - n} more for a family share link.` : `Save ${3 - n} more to unlock the printable binder cover.`;
    const seed = kit[kit.length - 1] || 'when-dies';
    const pool = [...(PAIRS[seed] || []), ...Object.keys(CATALOG)].filter((id, i, a) => !kit.includes(id) && a.indexOf(id) === i).slice(0, 3);
    upRow.innerHTML = pool.map(id => { const c = CATALOG[id]; return `<div class="up"><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small><button data-add="${id}">+ Add to kit</button></div></div>`; }).join('');
    $('.upsell').hidden = pool.length === 0;
    $$('button[data-add]').forEach(b => { if (!b.closest('.upsell')) syncAddBtn(b); });
  }
  function bumpCount() { $$('[data-kit-count]').forEach(b => { b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 350); }); }
  function addToKit(id, open = true) {
    if (!CATALOG[id]) return;
    if (!kit.includes(id)) { kit.push(id); renderKit(); bumpCount(); toast('Saved to your Planning Kit'); }
    if (open) openDrawer();
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); addToKit(a.dataset.add, true); }
    const r = e.target.closest('[data-remove]'); if (r) { kit = kit.filter(x => x !== r.dataset.remove); renderKit(); }
  });

  let lastFocus = null;
  const lock = on => { document.documentElement.style.overflow = on ? 'hidden' : ''; if (lenis) on ? lenis.stop() : lenis.start(); };
  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on'); lock(true);
    setTimeout(() => $('.icon-btn', drawer).focus({ preventScroll: true }), 60);
  }
  const modal = $('.modal'), search = $('.search');
  function openModal(kind) {
    lastFocus = document.activeElement;
    $('.eyebrow', modal).textContent = kind === 'exit' ? 'Before you go' : 'Free ebook';
    $('#modal-t').textContent = kind === 'exit' ? 'Take our free guide with you.' : 'Your free celebration of life guide.';
    modal.classList.add('is-on'); modal.setAttribute('aria-hidden', 'false'); lock(true);
    setTimeout(() => $('input', modal).focus({ preventScroll: true }), 120);
    sessionStorage.setItem('sp_modal', '1');
  }
  function closeAll() {
    const wasOpen = drawer.classList.contains('is-open') || modal.classList.contains('is-on') || search.classList.contains('is-on');
    if (!wasOpen) return;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); scrim.classList.remove('is-on');
    modal.classList.remove('is-on'); modal.setAttribute('aria-hidden', 'true');
    search.classList.remove('is-on'); search.setAttribute('aria-hidden', 'true');
    lock(false);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.open; closeMenu();
    if (k === 'kit') openDrawer();
    if (k === 'ebook') openModal('ebook');
    if (k === 'search') { lastFocus = b; search.classList.add('is-on'); search.setAttribute('aria-hidden', 'false'); setTimeout(() => $('input', search).focus(), 100); }
  }));
  $$('[data-close]').forEach(b => b.addEventListener('click', closeAll));
  modal.addEventListener('click', e => { if (e.target === modal) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); closeMenu(); closeNotes(); } });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const box = drawer.classList.contains('is-open') ? drawer : modal.classList.contains('is-on') ? $('.modal__card') : null;
    if (!box) return;
    const f = $$('a[href],button:not([disabled]),input', box).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  renderKit();

  /* ---------- Exit intent ---------- */
  const canExit = () => !sessionStorage.getItem('sp_modal') && !store.get('subscribed', false);
  setTimeout(() => {
    document.addEventListener('mouseout', e => {
      if (!e.relatedTarget && e.clientY < 8 && canExit() && innerWidth > 900 && !drawer.classList.contains('is-open')) openModal('exit');
    });
  }, 9000);
  if (params.get('popup') === '1') setTimeout(() => openModal('exit'), seen ? 700 : 2000);

  /* ---------- Forms ---------- */
  $$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('input[type=email]', f);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())) {
      f.classList.add('err'); inp.focus(); toast('Please enter a valid email address');
      if (hasGsap) gsap.fromTo(f, { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' });
      return;
    }
    f.classList.remove('err'); f.classList.add('is-done'); $('.capture__ok', f).hidden = false;
    store.set('subscribed', true);
    if (f.dataset.form === 'ebook' || f.dataset.form === 'modal') addToKit('ebook', false);
    if (f.dataset.form === 'modal') setTimeout(closeAll, 1800);
  }));
  $$('form[data-form] input').forEach(i => i.addEventListener('input', () => i.closest('form').classList.remove('err')));

  /* ---------- Demo links ---------- */
  $('.finder').addEventListener('submit', () => {
    const what = $('#f-what').value, where = $('#f-where').value.trim();
    toast(`Showing ${what.toLowerCase()}${where ? ' near ' + where : ''} (demo)`);
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#"]'); if (!a) return;
    e.preventDefault(); toast(a.closest('.ev') ? 'Opens the event page on the live site' : 'Opens the full page on the live site');
  });

  /* ---------- Events: filter + floating preview ---------- */
  $$('.seg').forEach(s => s.addEventListener('click', () => {
    $$('.seg').forEach(x => x.classList.toggle('is-active', x === s));
    $$('.ev').forEach(ev => ev.classList.toggle('is-hidden', s.dataset.ev !== 'all' && ev.dataset.type !== s.dataset.ev));
    if (hasGsap) ScrollTrigger.refresh();
  }));
  if (finePointer) {
    const fl = $('.ev-float'), fimg = $('img', fl), list = $('.ev-list');
    let fx = 0, fy = 0, tx = 0, ty = 0, on = false;
    list.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
    $$('.ev').forEach(ev => ev.addEventListener('mouseenter', e => { fimg.src = ev.dataset.img; if (!on) { fx = e.clientX; fy = e.clientY; } on = true; fl.classList.add('is-on'); }));
    list.addEventListener('mouseleave', () => { on = false; fl.classList.remove('is-on'); });
    (function f() { fx += (tx - fx) * .14; fy += (ty - fy) * .14; fl.style.left = fx + 'px'; fl.style.top = fy + 'px'; requestAnimationFrame(f); })();
  }

  /* ---------- Stories slider ---------- */
  const stories = $$('.story'); let si = 0, st;
  const showStory = i => { si = (i + stories.length) % stories.length; stories.forEach((s, j) => s.classList.toggle('is-on', j === si)); $('.story-count b').textContent = '0' + (si + 1); };
  const autoStory = () => { clearInterval(st); if (!reduce) st = setInterval(() => showStory(si + 1), 7000); };
  $$('[data-story]').forEach(b => b.addEventListener('click', () => { showStory(si + +b.dataset.story); autoStory(); }));
  autoStory();

  /* ---------- Book tilt ---------- */
  const stage = $('[data-tilt]'), book = $('.book');
  if (finePointer && !reduce) {
    stage.addEventListener('mousemove', e => {
      const r = stage.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      book.style.transform = `rotateY(${-18 + x * 26}deg) rotateX(${4 - y * 14}deg)`;
    });
    stage.addEventListener('mouseleave', () => { book.style.transform = ''; });
  }

  /* ---------- Custom cursor + magnetic ---------- */
  if (finePointer && !reduce) {
    document.documentElement.classList.add('has-cursor');
    const c = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), txt = $('.cursor__txt');
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
    (function f() { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(f); })();
    document.addEventListener('mouseover', e => {
      const big = e.target.closest('[data-cursor]');
      const link = e.target.closest('a,button,label,select,input,summary');
      c.classList.toggle('is-big', !!big); c.classList.toggle('is-link', !big && !!link);
      if (big) txt.textContent = big.dataset.cursor;
    });
    document.addEventListener('mouseleave', () => { mx = my = -100; });
    $$('.magnetic').forEach(m => {
      m.addEventListener('mousemove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      m.addEventListener('mouseleave', () => { m.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)'; m.style.transform = ''; setTimeout(() => m.style.transition = '', 600); });
    });
  }

  /* ---------- Quote words ---------- */
  const qp = $('[data-words]');
  if (qp) { splitWords(qp, 'wd'); }

  /* ---------- Scroll animations ---------- */
  if (hasGsap) {
    // headings
    $$('.split').forEach(el => {
      gsap.from($$('.w>span', el), { yPercent: 115, duration: 1.2, ease: 'power4.out', stagger: .045, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    // generic reveals
    const groups = ['.sec-head--split .lede', '.urgent__left .lede', '.breathe', '.urgent__card', '.ebook__copy .lede', '.ticks li', '.ebook .capture', '.book-stage', '.finder', '.pro', '.pro-join', '.ev', '.mag__lead', '.mag__side > *', '.lib li', '.story-stage', '.partners__visual', '.partners__copy .lede', '.steps3 li', '.acc details', '.final .lede', '.final .capture', '.footer__grid > *', '.sections'];
    groups.forEach(sel => {
      $$(sel).forEach(el => el.classList.add('rv'));
      ScrollTrigger.batch(sel, { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .08, overwrite: true }) });
    });
    // hero parallax
    gsap.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__content', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    // image parallax
    [['.library__bg img', -16], ['.final__bg img', -18], ['.partners__img img', -12]].forEach(([s, y]) => {
      const el = $(s); if (el) gsap.to(el, { yPercent: y, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    // quote fill
    if (qp) gsap.to($$('.wd', qp), { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: qp, start: 'top 80%', end: 'bottom 45%', scrub: true } });

    // stacking guide cards
    const cards = $$('.gcard');
    cards.forEach((card, i) => {
      if (i === cards.length - 1 || getComputedStyle(card).position !== 'sticky') return;
      gsap.to(card, { scale: .93 + i * .012, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 30%', scrub: true } });
    });

    // horizontal ponds (desktop only)
    ScrollTrigger.matchMedia({
      '(min-width: 1061px)': () => {
        const track = $('.ponds__track'), barEl = $('.ponds__bar');
        const dist = () => track.scrollWidth - innerWidth;
        const tw = gsap.to(track, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: '.ponds', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: s => { barEl.style.width = (s.progress * 100) + '%'; } } });
        $$('.pond:not(.pond--intro)').forEach(p => {
          gsap.from(p, { y: 60, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: p, containerAnimation: tw, start: 'left 95%', toggleActions: 'play none none reverse' } });
        });
      }
    });
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    $$('.wd').forEach(w => w.style.opacity = 1);
  }

  /* ---------- Design notes (?notes=1) ---------- */
  const NOTES = [
    ['Announcement bar: free ebook', 'The site\'s best lead magnet is shown on every visit. People who are not ready to act today can still leave as an email subscriber we can gently follow up with.'],
    ['Cinematic hero + "Where are you in your journey?"', 'Their own petals-in-the-sky photo becomes a living "pond": move the mouse or tap and the image ripples like still water, a memorable brand moment tied to the SevenPonds name. Underneath, one question routes each visitor (a death today vs. planning ahead) to their exact next step in a single click, right above the fold.'],
    ['"First, take a breath." checklist', 'The most urgent visitors get help immediately. A slow breathing animation calms them, then a 6-step tick-off checklist (it remembers progress) gives control back. The phone number is there for anyone who needs a person.'],
    ['Seven ponds, one gentle place', 'A pinned horizontal scroll turns the brand name into the navigation: seven "ponds" (Learn, Plan, Gather, Find, Read, Heal, Connect) explain the whole offer in one memorable story instead of a crowded menu.'],
    ['Stacking planning guides', 'Guides are the core value. Each card shows the real steps before asking for a click (proof of usefulness). Cards stack as you scroll, which feels premium and keeps attention. "Add checklist to my kit" is a soft micro-conversion.'],
    ['Ebook lead capture', 'A 3D book that follows the mouse plus a rotating "Free download" seal makes the offer feel valuable. One field only, and the lock line removes fear of spam. Placed after visitors have seen value.'],
    ['Venues & Services finder', 'The directory is where partners get value (and how SevenPonds earns). A big search bar, a moving strip of categories and editorial listing cards make it easy and inviting. The strip below recruits new providers.'],
    ['Upcoming events', 'Dark, calm section with large type. Hovering an event shows a floating photo. It shows the site is active and that people are not alone. Filter, price and date are clear at a glance.'],
    ['Magazine highlights', 'Real articles show depth and authority. The newsletter box sits right next to the content people enjoy, where sign-up rates are highest.'],
    ['Healing Library', 'An emotional pause: the quote fills in word by word as you scroll, over a night sky. Then six simple doors into books, films, music and poetry.'],
    ['Reader stories', 'Social proof from people in the same situation reduces doubt. Sample quotes for layout, to be replaced with real ones from the client.'],
    ['Partner Network', 'Speaks to professionals (the B2B audience) with three simple steps and one button. Kept low on the page so it never distracts grieving families.'],
    ['FAQ', 'Answers the last questions before someone commits (is it free? is it vetted?) and supports SEO with question-style content.'],
    ['Final call to action', 'Ends on the client\'s own line, "We care. And we know you do too.", over moving water, with one last easy way to stay connected.']
  ];
  const notesEl = $('.notes'), notesBtn = $('.notes-btn');
  function closeNotes() { notesEl.classList.remove('is-open'); notesEl.setAttribute('aria-hidden', 'true'); }
  if (params.get('notes') === '1') {
    notesBtn.hidden = false;
    $('.notes__list').innerHTML = NOTES.map((n, i) => `<li id="note-${i + 1}"><b><i>${i + 1}</i>${n[0]}</b>${n[1]}</li>`).join('') +
      `<li><b><i>+</i>Planning Kit side drawer</b>"My Kit" works like a premium side cart for free resources. Visitors save guides and checklists, see a progress bar (3 = printable binder cover, 5 = family share link) and "Families often add these too" suggestions, then one email field sends the whole kit. Readers become subscribers.</li>` +
      `<li><b><i>+</i>Other conversion helpers</b>Exit-intent ebook popup on desktop (try ?popup=1), floating mobile action bar, header that hides on scroll down and returns on scroll up, site search, custom cursor and magnetic buttons on desktop. All motion respects reduced-motion settings.</li>`;
    $$('[data-note]').forEach(sec => {
      const pin = document.createElement('button'); pin.className = 'note-pin'; pin.textContent = sec.dataset.note;
      pin.setAttribute('aria-label', 'Design note ' + sec.dataset.note);
      pin.addEventListener('click', () => {
        notesEl.classList.add('is-open'); notesEl.setAttribute('aria-hidden', 'false');
        const li = $('#note-' + sec.dataset.note); li.scrollIntoView({ block: 'center' }); li.classList.add('flash'); setTimeout(() => li.classList.remove('flash'), 1600);
      });
      sec.appendChild(pin);
    });
    notesBtn.addEventListener('click', () => { notesEl.classList.toggle('is-open'); notesEl.setAttribute('aria-hidden', !notesEl.classList.contains('is-open')); });
    $('[data-notes-close]').addEventListener('click', closeNotes);
  }
})();
