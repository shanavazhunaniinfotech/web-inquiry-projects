(() => {
  const doc = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  /* ---------- Header and menu ---------- */
  const nav = $('#nav');
  const burger = $('.burger');
  const setNav = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.header')) setNav(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); burger.focus(); }
  });

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Live carpet (WebGL). The pile lies down the way it was last brushed. ---------- */
  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  // State: rg = direction of the pile, b = how clean it is
  const BRUSH = `precision highp float;uniform sampler2D s;uniform vec2 size,a,b,dir;uniform float rad;
    void main(){vec2 uv=gl_FragCoord.xy/size;vec4 o=texture2D(s,uv);
    vec2 k=vec2(size.x/size.y,1.),q=uv*k,A=a*k,B=b*k,d=B-A;
    float t=clamp(dot(q-A,d)/max(dot(d,d),1e-6),0.,1.),m=1.-smoothstep(rad*.84,rad,distance(q,A+d*t));
    gl_FragColor=vec4(mix(o.rg,dir*.5+.5,m),max(o.b,m),1.);}`;
  const SHOW = `precision highp float;uniform sampler2D s,pile;uniform vec2 size;uniform float dpr;uniform vec3 color;uniform float band,top,rad,bare;
    float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){return n(p)*.55+n(p*2.1)*.28+n(p*4.7)*.17;}
    void main(){vec2 px=gl_FragCoord.xy/dpr,uv=gl_FragCoord.xy/size;
    float y=size.y/dpr-px.y,k=(y-top)/rad,on=step(0.,rad),under=on*step(0.,k-1.),roll=on*step(abs(k),1.);
    float a=asin(clamp(k,-1.,1.));
    if(roll>.5)px.y=size.y/dpr-(top-rad*1.57+rad*a*1.6);   // wrap the pile around the roll
    vec2 w=vec2(fbm(px/38.),fbm(px/38.+9.))-.5;
    vec4 st=texture2D(s,uv+w*.006);vec2 nap=st.rg*2.-1.;float clean=max(st.b*(1.-bare*under),on*(1.-under));if(roll>.5)nap=vec2(0.,.35);
    vec2 t=px/400.+w*.03;
    float l=texture2D(pile,t).r*.5+texture2D(pile,t+nap*.011).r*.3+texture2D(pile,t+nap*.022).r*.2;
    float shade=1.+dot(nap,vec2(.16,.97))*band+(fbm(px/190.)-.5)*.16;
    float light=mix(.82,1.16,smoothstep(0.,1.1,uv.x*.55+uv.y*.6));
    vec3 c=color*(.34+1.34*l)*shade*light+vec3(1.,.86,1.)*pow(l,5.)*.2*shade;
    float spill=smoothstep(.56,.66,fbm(px/170.+3.));
    vec3 g=vec3(dot(color,vec3(.34,.5,.16)));
    vec3 dirt=mix(color*.5,g*.75+vec3(.13,.09,.06),.72)*(.42+1.15*l)*(.82+.4*fbm(px/90.))*(1.-.42*spill);
    vec3 o=mix(mix(dirt,vec3(.1,.043,.14)*(.9+.2*l),bare*under),c,clean);
    float round=sqrt(max(0.,1.-k*k));
    o*=mix(1.,.3+.95*round*(.75+.35*smoothstep(1.,-1.,k)),roll);
    o+=roll*color*pow(max(0.,1.-abs(k+.3)*1.7),2.)*.35;
    o*=1.-under*.72*exp(-(k-1.)*rad/70.);
    o*=1.-on*(1.-under)*(1.-roll)*.35*exp((y-top+rad)/40.);
    gl_FragColor=vec4(o,1.);}`;

  const carpet = canvas => {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, failIfMajorPerformanceCaveat: true });
    if (!gl) return null;                                   // no graphics card: the CSS carpet stays
    const program = src => {
      const p = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, src]].forEach(([type, code]) => {
        const sh = gl.createShader(type); gl.shaderSource(sh, code); gl.compileShader(sh); gl.attachShader(p, sh);
      });
      gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
      const at = {};
      return { p, u: n => at[n] ??= gl.getUniformLocation(p, n), ok: gl.getProgramParameter(p, gl.LINK_STATUS) };
    };
    const brush = program(BRUSH), view = program(SHOW);
    if (!brush.ok || !view.ok) return null;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const texture = (wrap, min) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap], [gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
      return t;
    };
    const rgb = canvas.dataset.color.match(/../g).map(x => parseInt(x, 16) / 255);
    const startClean = 'dirty' in canvas.dataset ? 0 : 1;
    let w, h, sw, sh, dpr, state, pile, asked = false, run = 0, rollTop = 0, rollRad = -1;
    const bare = 'roll' in canvas.dataset ? 1 : 0;

    const draw = () => {
      asked = false;
      if (!pile) return;
      gl.useProgram(view.p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, pile);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, state[0].t);
      gl.uniform1i(view.u('s'), 0); gl.uniform1i(view.u('pile'), 1);
      gl.uniform2f(view.u('size'), w, h); gl.uniform1f(view.u('dpr'), dpr); gl.uniform3fv(view.u('color'), rgb); gl.uniform1f(view.u('band'), canvas.dataset.band || .2);
      gl.uniform1f(view.u('top'), rollTop); gl.uniform1f(view.u('rad'), rollRad); gl.uniform1f(view.u('bare'), bare);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const ask = () => { if (!asked) { asked = true; requestAnimationFrame(draw); } };
    // Points are 0..1 from the top left. Radius is a share of the height.
    const stroke = (x0, y0, x1, y1, dx, dy, rad) => {
      gl.useProgram(brush.p); gl.bindFramebuffer(gl.FRAMEBUFFER, state[1].f); gl.viewport(0, 0, sw, sh);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, state[0].t); gl.uniform1i(brush.u('s'), 0);
      gl.uniform2f(brush.u('size'), sw, sh); gl.uniform2f(brush.u('a'), x0, 1 - y0); gl.uniform2f(brush.u('b'), x1, 1 - y1);
      gl.uniform2f(brush.u('dir'), dx, -dy); gl.uniform1f(brush.u('rad'), rad);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      state.reverse(); ask();
    };
    const size = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = canvas.width = Math.round(r.width * dpr); h = canvas.height = Math.round(r.height * dpr);
      sh = 400; sw = Math.round(sh * w / h);
      gl.activeTexture(gl.TEXTURE0);
      state = [0, 1].map(() => {
        const t = texture(gl.CLAMP_TO_EDGE, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
        gl.clearColor(.5, .5, startClean, 1); gl.clear(gl.COLOR_BUFFER_BIT);
        return { t, f };
      });
    };
    // Lay the roll at a height (0 top, 1 gone past the bottom). It gets thinner on the way.
    const roll = t => {
      const H = h / dpr;
      rollRad = t >= 1 ? -1 : H * (.17 - .11 * t);
      rollTop = -H * .2 + t * H * 1.32;
      ask();
      return clamp((rollTop - Math.max(0, rollRad)) / H);
    };
    const finish = () => {
      rollRad = -1;
      state.forEach(x => { gl.bindFramebuffer(gl.FRAMEBUFFER, x.f); gl.clearColor(.5, .6, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT); });
      ask();
    };
    // Vacuum the whole carpet, line by line
    const vacuum = ms => {
      const lanes = Math.max(3, Math.round(w / dpr / 165)), id = ++run, t0 = performance.now();
      const half = .5 / lanes * w / h * 1.16;
      const at = u => { const n = Math.min(lanes - 1, Math.floor(u * lanes)), f = u * lanes - n, up = n % 2; return [n, up ? 1.25 - f * 1.5 : -.25 + f * 1.5, up ? -1 : 1]; };
      let last = 0;
      const go = now => {
        if (id !== run) return;
        const u = ms ? clamp((now - t0) / ms) : 1, a = at(last), b = at(u);
        for (let n = a[0]; n <= b[0]; n++) {
          const d = n % 2 ? -1 : 1, x = (n + .5) / lanes;
          stroke(x, n === a[0] ? a[1] : .5 - d * .75, x, n === b[0] ? b[1] : .5 + d * .75, 0, d, half);
        }
        last = u;
        if (u < 1) requestAnimationFrame(go);
      };
      go(t0);
    };
    const img = new Image();
    const ready = new Promise(res => {
      img.onload = () => {
        size();
        gl.activeTexture(gl.TEXTURE1); pile = texture(gl.REPEAT, gl.LINEAR_MIPMAP_LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
        ask(); res();
      };
    });
    img.src = 'assets/img/pile.webp';
    let prev = null;
    canvas.parentElement.addEventListener('pointermove', e => {
      if (!pile || e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect(), p = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
      if (prev) {
        const dx = (p[0] - prev[0]) * r.width, dy = (p[1] - prev[1]) * r.height, len = Math.hypot(dx, dy);
        if (len < 5) return;
        stroke(...prev, ...p, dx / len, dy / len, 62 / r.height);
      }
      prev = p;
    }, { passive: true });
    canvas.parentElement.addEventListener('pointerleave', () => { prev = null; });
    let wide = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== wide && pile) { wide = innerWidth; size(); vacuum(0); } });
    return { ready, vacuum, roll, finish };
  };
  const rugs = $$('canvas.pile').map(carpet);
  rugs[1]?.ready.then(() => rugs[1].vacuum(0));           // the runner is brushed before it rolls out

  /* ---------- First screen: the carpet unrolls, then gets its vacuum lines ---------- */
  const letters = (el, each) => {
    const text = el.textContent;
    el.innerHTML = text.split(' ').map(w => `<span>${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ');
    $$('i', el).forEach((i, n) => i.style.setProperty('--n', n + (each || 0)));
  };
  const h1 = $('.hero h1');
  h1.setAttribute('aria-label', h1.textContent.trim());
  $$('.line', h1).forEach((l, n) => { letters(l, n * 9); l.setAttribute('aria-hidden', 'true'); });
  $$('[data-letters]').forEach(h => { h.setAttribute('aria-label', h.textContent); letters(h); $$('span', h).forEach(x => x.setAttribute('aria-hidden', 'true')); });
  $$('[data-words]').forEach(h => { h.innerHTML = h.textContent.split(' ').map((w, n) => `<span><i style="--n:${n}">${w}</i></span>`).join(' '); });
  rugs[0]?.ready.then(() => {
    if (calm) return rugs[0].vacuum(0);
    const t0 = performance.now(), ms = 1700;
    const go = now => {
      const t = clamp((now - t0) / ms);
      rugs[0].roll(t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
      if (t < 1) return requestAnimationFrame(go);
      rugs[0].finish(); rugs[0].vacuum(2600);
    };
    requestAnimationFrame(go);
  });

  /* ---------- Smooth scroll ---------- */
  const lenis = !calm && window.Lenis ? new Lenis({ lerp: .11, wheelMultiplier: 1.05, anchors: true }) : null;
  const scrollToY = top => lenis ? lenis.scrollTo(top) : scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });

  /* ---------- Everything that follows the scroll ---------- */
  const hero = $('.hero'), services = $('.services'), rail = $('.rail'), cards = $$('.card');
  const film = $('.film'), runner = $('.runner'), fan = $('.reviews'), happy = $('.happy'), final = $('.final');
  const stands = $$('.roll-out li'), arrive = [$('.ba'), $('.book'), $('.locs')], stage3d = $('.stage3d'), faqs = $('.faqs');
  const ticker = $('.ticker-in');
  const story = $('.story');
  const words = [];
  [...story.childNodes].forEach(node => {
    if (node.nodeType === 1) return words.push(node);
    const bits = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach(t => {
      if (!t.trim()) return bits.append(t);
      const w = Object.assign(document.createElement('span'), { className: 'w', textContent: t });
      words.push(w); bits.append(w);
    });
    node.replaceWith(bits);
  });
  const through = el => { const r = el.getBoundingClientRect(); return [clamp(-r.top / (r.height - innerHeight)), r]; };
  const near = r => r.bottom > -200 && r.top < innerHeight + 200;
  const ease = t => t * t * (3 - 2 * t);
  const set = (el, k, v) => el.style.setProperty(k, v.toFixed(4));
  let span = 0, ticking = false;
  const measure = () => {
    span = Math.max(0, rail.scrollWidth - innerWidth);
    services.style.height = span + innerHeight + 'px';     // one pixel down is one pixel sideways
  };
  measure();
  const onScroll = () => {
    ticking = false;
    doc.classList.toggle('scrolled', scrollY > 40);
    const vh = innerHeight;

    if (scrollY < vh * 1.3) set(hero, '--go', calm ? 0 : clamp(scrollY / vh));

    const [sp, sr] = through(services);
    if (near(sr)) {
      rail.style.transform = `translate3d(${-sp * span}px,0,0)`;
      if (!calm) cards.forEach(c => { const r = c.getBoundingClientRect(); set(c, '--px', clamp((r.left + r.width / 2) / innerWidth - .5, -1, 1)); });
    }
    if (!calm) arrive.forEach(el => { const r = el.getBoundingClientRect(); if (near(r)) set(el, '--in', 1 - (1 - clamp((vh - r.top) / (vh * .78))) ** 2); });
    const ur = stage3d.getBoundingClientRect();
    if (near(ur)) set(stage3d, '--up', calm ? 1 : ease(clamp((vh * 1.05 - ur.top) / (vh * .62))));

    const [fp, fr] = through(film);
    if (near(fr)) set(film, '--g', ease(clamp(fp / .82)));

    const rr = runner.getBoundingClientRect();
    if (near(rr)) {
      const k = calm ? 1 : clamp((vh * 1.3 - rr.top) / (vh * .8));
      set(runner, '--r', k);
      stands.forEach((li, n) => li.classList.toggle('up', k > (n + .62) / 3));
    }
    const [vp, vr] = through(fan);
    if (near(vr)) set(fan, '--go', calm ? 1 : ease(clamp(vp * 1.25 + .12)));
    const [hp, hr] = through(happy);
    if (near(hr)) set(happy, '--go', calm ? 1 : clamp(hp * 1.15 + clamp(1 - hr.top / vh) * .12));

    const qr = faqs.getBoundingClientRect();
    if (near(qr)) set(faqs, '--run', calm ? 0 : clamp((vh - qr.top) / (vh + qr.height)));
    const tr = story.getBoundingClientRect();
    if (near(tr)) { const k = calm ? 1 : clamp((vh * .88 - tr.top) / (vh * .42 + tr.height * .5)); words.forEach((el, n) => el.classList.toggle('lit', n < k * words.length)); }

    const [lp, lr] = through(final);
    if (near(lr) && rugs[2]) rugs[2].ready.then(() => {
      const t = calm ? 1 : clamp(clamp(1 - lr.top / vh) * .25 + lp * .95);
      set(final, '--seen', t >= 1 ? 1 : rugs[2].roll(t));
      if (t >= 1 && !final.done) { final.done = true; rugs[2].roll(1); rugs[2].vacuum(calm ? 0 : 1800); }
    });
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { measure(); queue(); });
  document.fonts?.ready.then(() => { measure(); queue(); });
  onScroll();

  // One loop for the smooth scroll and for the ticker, which speeds up and turns with the page
  if (!calm) {
    let x = 0, pace = 1, old = scrollY, before = performance.now();
    const loop = now => {
      const dt = Math.min(50, now - before); before = now;
      lenis?.raf(now);
      const v = scrollY - old; old = scrollY;
      pace += ((v ? Math.sign(v) * (1 + Math.min(9, Math.abs(v) * .22)) : Math.sign(pace) || 1) - pace) * .08;
      if (scrollY < innerHeight * 2.2) {
        const w = ticker.scrollWidth / 3;
        x = ((x - pace * dt * .07) % w - w) % w;
        ticker.style.transform = `translate3d(${x}px,0,0)`;
      }
      if (near(services.getBoundingClientRect())) rail.style.setProperty('--lean', clamp(v * .05, -2.5, 2.5).toFixed(2) + 'deg');
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // Service cards: arrows, and the keyboard brings the focused card into view
  const showCard = n => {
    const c = cards[clamp(n, 0, cards.length - 1)], top = services.getBoundingClientRect().top + scrollY;
    scrollToY(top + clamp(c.offsetLeft - (innerWidth - c.offsetWidth) / 2, 0, span));
  };
  const current = () => cards.findIndex(c => c.getBoundingClientRect().right > innerWidth * .5);
  $$('[data-rail]').forEach(b => b.addEventListener('click', () => {
    const inHead = $('.rail-head').getBoundingClientRect().right > innerWidth * .3;
    showCard(inHead ? (b.dataset.rail > 0 ? 0 : 0) : current() + Number(b.dataset.rail));
  }));
  cards.forEach((c, n) => c.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { $('.services .pin').scrollLeft = 0; showCard(n); } }));

  /* ---------- Pointer: photos and the map lean, buttons pull a little ---------- */
  if (!calm && matchMedia('(hover: hover)').matches) {
    [hero, $('.locs')].forEach(el => el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      set(el, '--mx', (e.clientX - r.left) / r.width * 2 - 1); set(el, '--my', (e.clientY - r.top) / r.height * 2 - 1);
    }, { passive: true }));
    $$('.btn, .rail-nav button').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .12}px ${(e.clientY - r.top - r.height / 2) * .2}px`; });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }

  /* ---------- Before and after slider ---------- */
  const compare = document.querySelector('.compare');
  const grip = compare.querySelector('.grip');
  const split = { p: 50 };
  const paint = () => {
    const v = Math.round(split.p);
    compare.style.setProperty('--p', split.p + '%');
    grip.setAttribute('aria-valuenow', v);
    grip.setAttribute('aria-valuetext', `${v}% before, ${100 - v}% after`);
  };
  const setSplit = v => {
split.p = Math.min(97, Math.max(3, v)); paint();
  };
  let sweepId = 0;
  const stopSplit = () => cancelAnimationFrame(sweepId);
  const fromX = x => { const r = compare.getBoundingClientRect(); setSplit((x - r.left) / r.width * 100); };
  let dragging = false, from = null;
  compare.addEventListener('pointerdown', e => {
    if (e.button) return;
    dragging = true; stopSplit(); compare.setPointerCapture(e.pointerId);
    // On touch, wait for a sideways move so a vertical scroll never moves the slider
    from = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY];
    if (!from) fromX(e.clientX);
  });
  compare.addEventListener('pointermove', e => {
    if (!dragging) return;
    if (from) {
      const dx = Math.abs(e.clientX - from[0]);
      if (dx < 6 || dx < Math.abs(e.clientY - from[1])) return;
      from = null;
    }
    fromX(e.clientX);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => compare.addEventListener(t, () => { dragging = false; }));
  grip.addEventListener('keydown', e => {
    const step = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4, PageDown: -15, PageUp: 15 }[e.key];
    if (step) setSplit(split.p + step);
    else if (e.key === 'Home') setSplit(0);
    else if (e.key === 'End') setSplit(100);
    else return;
    e.preventDefault(); stopSplit();
  });
  // One slow wipe from dirty to half clean, as a hint that the handle moves
  const sweep = () => {
    stopSplit();
    if (calm) return setSplit(50);
    const t0 = performance.now(), ms = 1400;
    const tick = now => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms)), k = 1 - (1 - t) ** 4;
      setSplit(97 - 47 * k);
      if (t < 1) sweepId = requestAnimationFrame(tick);
    };
    sweepId = requestAnimationFrame(tick);
  };

  const alts = {
    carpet: ['a carpet with dark stains and dull patches', 'the same carpet looking clean and even'],
    stairs: ['red stair carpet that looks grey and stained', 'the same red stair carpet looking bright and clean'],
    rug: ['a patterned rug that looks brown and faded', 'the same rug with its colors bright again']
  };
  const tabs = $$('[role=tab]');
  const pick = async tab => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    document.getElementById('ba-panel').setAttribute('aria-labelledby', tab.id);
    const set = tab.dataset.set;
    const imgs = ['before', 'after'].map(s => { const i = new Image(); i.src = `assets/img/${set}-${s}.webp`; return i; });
    await Promise.all(imgs.map(i => i.decode().catch(() => {})));
    if (tab.getAttribute('aria-selected') !== 'true') return;
    ['before', 'after'].forEach((s, n) => {
      const el = compare.querySelector('.c-' + s);
      el.src = imgs[n].src;
      el.alt = `Sample image, ${s}: ${alts[set][n]}`;
    });
    sweep();
  };
  tabs.forEach((t, n) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const to = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      next.focus(); pick(next);
    });
  });

  /* ---------- One-time moments when something arrives on screen ---------- */
  const once = (el, run, amount = .2) => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: amount });
    io.observe(el);
  };
  once(compare, sweep, .45);
  $$('.roads path').forEach(p => p.setAttribute('pathLength', 1));
  const map = $('.map');
  once(map, () => map.classList.add('in'), .3);
  $$('[data-words],[data-letters]').forEach(h => calm ? h.classList.add('in') : once(h, () => h.classList.add('in'), .25));
  if (!calm) $$('.qa').forEach((q, n) => {
    if (q.getBoundingClientRect().top < innerHeight) return;
    q.classList.add('far');
    q.style.transitionDelay = n * .06 + 's';
    new IntersectionObserver(([e], io) => { if (e.boundingClientRect.top < innerHeight * 1.02) { io.disconnect(); q.classList.remove('far'); setTimeout(() => { q.style.transitionDelay = ''; }, 900); } }, { threshold: [0, .01], rootMargin: '0px 100% 0px 100%' }).observe(q);
  });

  /* ---------- Menu shows where you are ---------- */
  const links = $$('.nav a');
  const spy = new IntersectionObserver(list => list.forEach(e => {
    const a = links.find(l => l.hash === '#' + e.target.id);
    a.classList.toggle('here', e.isIntersecting);
  }), { rootMargin: '-50% 0px -50%' });
  links.forEach(l => spy.observe($(l.hash)));

  /* ---------- Film: plays quietly in view, button starts it over with controls ---------- */
  const screen = $('.screen'), clip = $('video', screen);
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) clip.pause();
    else if (!calm && !screen.classList.contains('on')) clip.play().catch(() => {});
  }, { threshold: .2 }).observe(screen);
  $('.play').addEventListener('click', () => {
    screen.classList.add('on');
    clip.controls = true; clip.currentTime = 0;
    clip.play().catch(() => {}); clip.focus();
    const [, r] = through(film);
    scrollToY(scrollY + r.top + (r.height - innerHeight) * .9);
  });

  /* ---------- FAQs: one open at a time ---------- */
  const qas = $$('.qa');
  qas.forEach(q => $('button', q).addEventListener('click', () => {
    const open = !q.classList.contains('open');
    qas.forEach(o => {
      o.classList.toggle('open', o === q && open);
      $('button', o).setAttribute('aria-expanded', o === q && open);
    });
  }));

  /* ---------- Booking ---------- */
  const form = $('#booker');
  const panes = $$('fieldset.pane', form), done = $('.done', form), dots = $$('.dots li', form);
  const next = $('[data-next]', form), back = $('[data-back]', form);
  const NAMES = { rooms: ['room', 'rooms'], halls: ['hallway', 'hallways'], stairs: ['set of stairs', 'sets of stairs'], rugs: ['area rug', 'area rugs'] };
  const counts = { rooms: 0, halls: 0, stairs: 0, rugs: 0 };
  let step = 0;

  // The next 14 days, in the visitor's own calendar
  const days = $('.days', form), today = new Date();
  for (let n = 1; n <= 14; n++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);
    const part = o => d.toLocaleDateString('en-US', o);
    const label = document.createElement('label');
    const input = Object.assign(document.createElement('input'), { type: 'radio', name: 'day', value: part({ weekday: 'long', month: 'long', day: 'numeric' }) });
    input.setAttribute('aria-label', input.value);
    const num = document.createElement('b');
    num.textContent = d.getDate();
    label.append(input, part({ weekday: 'short' }), num, part({ month: 'short' }));
    days.append(label);
  }

  const val = n => (form.elements[n].value || '').trim();
  const extras = () => $$('[name=extra]:checked', form).map(i => i.value);
  const put = (k, v, empty) => {
    const el = $(`[data-t=${k}]`), text = v || empty;
    if (el.textContent === text) return;
    el.textContent = text;
    el.classList.remove('new'); void el.offsetWidth; el.classList.add('new');
  };
  const draw = () => {
    Object.entries(counts).forEach(([k, n]) => {
      $$(`[data-out=${k}]`).forEach(out => {
        out.textContent = n;
        out.closest('.count')?.classList.toggle('has', n > 0);
      });
    });
    put('what', Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `${n} ${NAMES[k][n > 1 ? 1 : 0]}`).join(', '), 'Nothing added yet');
    put('extra', extras().join(', '), 'None');
    put('when', [val('day'), val('time')].filter(Boolean).join(', '), 'Not chosen yet');
    put('city', val('city'), 'Not chosen yet');
  };
  const add = (k, by) => {
    counts[k] = Math.max(0, Math.min(20, counts[k] + by));
    $('#e-what').hidden = true;
    draw();
  };
  $$('[data-inc]').forEach(b => b.addEventListener('click', () => add(b.dataset.inc, 1)));
  $$('[data-dec]').forEach(b => b.addEventListener('click', () => add(b.dataset.dec, -1)));

  const show = (n, focus = true) => {
    step = n;
    panes.forEach((p, i) => { p.hidden = i !== n; });
    done.hidden = n < panes.length;
    dots.forEach((d, i) => { d.classList.toggle('on', i <= n); if (i === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
    back.hidden = n === 0;
    next.parentElement.hidden = n >= panes.length;
    next.textContent = ['Choose a day', 'Your details', 'Send my booking'][n] || '';
    if (!focus) return;
    (n < panes.length ? $('legend', panes[n]) : done).focus({ preventScroll: true });
    if (form.getBoundingClientRect().top < 0) scrollToY(scrollY + form.getBoundingClientRect().top - 100);
  };

  const RULES = { name: v => v !== '', phone: v => /^1?\d{10}$/.test(v.replace(/\D/g, '')), city: v => v !== '' };
  const check = n => {
    const ok = RULES[n](val(n));
    form.elements[n].setAttribute('aria-invalid', !ok);
    $('#e-' + n).hidden = ok;
    return ok;
  };
  const ready = [
    () => { const ok = Object.values(counts).some(Boolean) || extras().length > 0; $('#e-what').hidden = ok; return ok; },
    () => { const ok = !!(val('day') && val('time')); $('#e-when').hidden = ok; return ok; },
    () => { const bad = Object.keys(RULES).filter(n => !check(n)); if (bad.length) form.elements[bad[0]].focus(); return !bad.length; }
  ];
  form.addEventListener('submit', e => {
    e.preventDefault();
    // Connect the real booking system here, before the last step is shown
    if (step < panes.length && ready[step]()) show(step + 1);
  });
  back.addEventListener('click', () => show(step - 1));
  form.addEventListener('input', e => {
    const n = e.target.name;
    if (RULES[n] && e.target.getAttribute('aria-invalid') === 'true') check(n);
    if (n === 'extra') $('#e-what').hidden = true;
    if (val('day') && val('time')) $('#e-when').hidden = true;
    if (n === 'city') quickCity.value = val('city');
    draw();
  });
  $('[data-again]').addEventListener('click', () => { form.reset(); Object.keys(counts).forEach(k => { counts[k] = 0; }); draw(); show(0); });

  // Service cards put their carpet straight into the booking
  $$('[data-add]').forEach(a => a.addEventListener('click', () => {
    const k = a.dataset.add;
    if (k in counts) { if (!counts[k]) counts[k] = 1; }
    else $(`[name=extra][value="${k === 'pets' ? 'Pet spots' : 'Stains'}"]`).checked = true;
    draw(); show(0, false);
    a.textContent = 'Added';
    setTimeout(() => { a.textContent = 'Add to my booking'; }, 2400);
  }));

  // Keep the sticky bar out of the way of the on-screen keyboard
  form.addEventListener('focusin', e => { if (e.target.matches('input:not([type=radio]):not([type=checkbox]),select')) doc.classList.add('typing'); });
  form.addEventListener('focusout', () => doc.classList.remove('typing'));
  draw();

  // The short form in the first screen is the same booking
  const quickCity = $('#h-city');
  const setCity = c => {
    form.elements.city.value = quickCity.value = c;
    if (form.elements.city.getAttribute('aria-invalid') === 'true') check('city');
    draw();
  };
  quickCity.addEventListener('change', () => setCity(quickCity.value));
  $('[data-quick]').addEventListener('click', () => show(ready[0]() ? 1 : 0, false));

  /* ---------- Locations: list and map work together ---------- */
  const cityButtons = $$('.cities button'), points = $$('.pt'), way = $('.way'), glow = $('.glow');
  const go = city => {
    cityButtons.forEach(b => b.setAttribute('aria-pressed', b.dataset.city === city));
    points.forEach(p => p.classList.toggle('on', p.dataset.city === city));
    $$('[data-spot]').forEach(s => { s.textContent = city; });
    const from = points[0].dataset, { x, y } = points.find(p => p.dataset.city === city).dataset;
    glow.style.setProperty('--x', x + 'px'); glow.style.setProperty('--y', y + 'px');
    const mx = (+from.x + +x) / 2 + (y - from.y) * .22, my = (+from.y + +y) / 2 - (x - from.x) * .22;
    way.setAttribute('d', city === from.city ? '' : `M${from.x} ${from.y}Q${mx} ${my} ${x} ${y}`);
    if (city === from.city || calm) return;
    const len = way.getTotalLength();
    way.animate([{ strokeDasharray: len, strokeDashoffset: len }, { strokeDasharray: len, strokeDashoffset: 0 }], { duration: 900, easing: 'cubic-bezier(.4,0,.2,1)' });
  };
  [...cityButtons, ...points].forEach(el => el.addEventListener('click', () => go(el.dataset.city)));
  $('[data-bookcity]').addEventListener('click', () => setCity($('[data-spot]').textContent));

  $('#year').textContent = new Date().getFullYear();
})();
