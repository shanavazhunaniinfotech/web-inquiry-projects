(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap, motion = G && !calm;
const money = n => '$' + Math.round(n).toLocaleString('en-US');

/* sheets: native dialogs, so focus is trapped and Escape closes */
$$('[data-open]').forEach(b => b.addEventListener('click', () => $('#' + b.dataset.open).showModal()));
$$('dialog').forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('[data-close]') || e.target.closest('.menu a')) d.close();
}));

/* numbers count up to the value already in the page */
function count(el, delay = 0) {
  const end = +el.dataset.count, pre = el.dataset.pre || '', o = { v: 0 };
  G.to(o, { v: end, duration: 1.2, delay, ease: 'power3.out',
    onUpdate: () => { el.textContent = pre + Math.round(o.v).toLocaleString('en-US'); },
    onComplete: () => { if (el.hasAttribute('data-unpaid') && el.dataset.live) el.textContent = el.dataset.live; } });
}
function playDash(root, delay = 0) {
  $$('[data-count]', root).forEach(n => count(n, delay));
  G.from($$('.bar', root), { scaleY: 0, duration: .9, stagger: .06, delay, ease: 'power3.out' });
  G.from($$('.bar b, .goal', root), { opacity: 0, duration: .4, delay: delay + .8 });
  G.from($$('.spark i', root), { scaleY: 0, transformOrigin: 'bottom', duration: .7, stagger: .04, delay });
  G.from($$('.pips i, .split i', root), { scaleX: 0, transformOrigin: 'left', duration: .5, stagger: .04, delay: delay + .1 });
}

document.body.classList.contains('board') ? board() : home();

function board() {
  if (motion) {
    playDash(document, .1);
    G.from('.main > .card, .kpi', { y: 16, opacity: 0, duration: .5, stagger: .04, ease: 'power2.out', clearProps: 'transform,opacity' });
  }
  const toast = $('.toast'); let timer;
  const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('on'), 3200); };

  $$('[data-act]').forEach(b => {
    const label = b.textContent, li = b.closest('li'), who = $('b', li).textContent;
    b.addEventListener('click', () => {
      const on = li.classList.toggle('handled');
      b.textContent = on ? 'Undo' : label;
      b.setAttribute('aria-label', (on ? 'Undo: ' : '') + label + ', ' + who);
      $('[data-left]').textContent = $$('.attention li:not(.handled)').length;
      say(on ? `${b.dataset.act}: ${who}` : `Put back on your list: ${who}`);
    });
    b.setAttribute('aria-label', `${label}, ${who}`);
  });

  $$('[data-step]').forEach(b => b.addEventListener('click', () => {
    const li = b.closest('li'); li.classList.add('done'); b.remove();
    const n = $$('.setup .done').length;
    $('[data-done]').textContent = n; $('.setup .meter i').style.width = n * 20 + '%';
    say(n === 5 ? 'All set. Bizora is fully set up.' : 'Done: ' + $('b', li).textContent.toLowerCase());
  }));

  const filter = $$('[data-f]');
  const apply = () => {
    const f = filter.find(b => b.getAttribute('aria-pressed') === 'true').dataset.f;
    $$('tbody tr').forEach(r => { r.hidden = !(f === 'all' || r.dataset.s === f || (f === 'unpaid' && r.dataset.s !== 'clear')); });
  };
  filter.forEach(b => b.addEventListener('click', () => { filter.forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); }));

  let unpaid = 18450, open = 5;
  $('.inv').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target), amt = Math.round(+d.get('a')), who = d.get('c');
    unpaid += amt; open++;
    const u = $('[data-unpaid]'); u.dataset.live = u.textContent = money(unpaid);
    $('[data-invcount]').textContent = open; $('[data-notdue]').style.flex = unpaid - 7250;
    const row = $$('tbody tr').find(r => r.dataset.c === who), cell = $('.owe b', row), note = $('.owe small', row);
    cell.textContent = money(+cell.textContent.replace(/\D/g, '') + amt);
    if (row.dataset.s === 'clear') { row.dataset.s = 'due'; note.textContent = d.get('d'); }
    apply(); e.target.reset(); $('#invoice').close(); say(`Invoice for ${money(amt)} created for ${who}`);
  });

  const links = $$('.side nav a');
  const mark = () => { const h = location.hash || '#top'; links.forEach(a => a.getAttribute('href') === h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); };
  addEventListener('hashchange', mark); if (location.hash) mark();
}

function home() {
  const nav = $('.nav'), hero = $('.hero');
  const paint = () => nav.classList.toggle('white', hero.getBoundingClientRect().bottom < 280);
  addEventListener('scroll', paint, { passive: true }); paint();

  /* three strands meet at the dashboard */
  const NS = 'http://www.w3.org/2000/svg', svg = $('.strands'), svg2 = $('.strands2');
  const path = (s, cls) => { const p = document.createElementNS(NS, 'path'); if (cls) p.setAttribute('class', cls); s.append(p); return p; };
  const a = [0, 1, 2].map(() => path(svg)), pulses = [0, 1, 2].map(() => path(svg, 'pulse'));
  const scraps = $$('.scrap'), b = scraps.map(() => path(svg2));
  function draw() {
    const box = svg.getBoundingClientRect(), top = $('.peek').offsetTop - 6;
    $$('.pills span').forEach((p, i) => {
      const r = p.getBoundingClientRect(), x = r.left + r.width / 2 - box.left, y = r.height, m = box.width / 2, h = top - y;
      const d = i === 1 ? `M${x} ${y}C${x} ${y + h / 2} ${m} ${y + h / 2} ${m} ${top}` : `M${x} ${y}C${x} ${y + h * .7} ${m} ${y + h * .2} ${m} ${top}`;
      a[i].setAttribute('d', d); pulses[i].setAttribute('d', d);
    });
    const m = $('.merge'), rec = $('.record'), wide = rec.offsetLeft > 100;
    scraps.forEach((s, i) => {
      const sx = s.offsetLeft + s.parentNode.offsetLeft, sy = s.offsetTop + s.parentNode.offsetTop, k = (i - 2) * 6;
      let d;
      if (wide) { const x = sx + s.offsetWidth - 8, y = sy + s.offsetHeight / 2, X = rec.offsetLeft, Y = rec.offsetTop + rec.offsetHeight / 2 + k, c = X - 90; d = `M${x} ${y}H${Math.max(x, m.offsetWidth - rec.offsetWidth - 170)}C${c} ${y} ${c} ${Y} ${X} ${Y}`; }
      else { const x = 24 + i * (m.offsetWidth - 48) / 4, y = s.parentNode.offsetHeight - 8, X = m.offsetWidth / 2 + k, Y = rec.offsetTop; d = `M${x} ${y + 8}C${x} ${y + 48} ${X} ${y + 24} ${X} ${Y}`; }
      b[i].setAttribute('d', d);
    });
  }
  draw(); addEventListener('resize', draw); document.fonts?.ready.then(draw);
  if (!motion) pulses.forEach(p => p.remove());

  /* pricing and plan sheet */
  let year = false, plan = 'Studio', seats = 0;
  const base = { Solo: [20, '1 seat included'], Studio: [50, '5 seats included'], Agency: [100, '15 seats included'] };
  const p = n => Math.round(n * (year ? .8 : 1) * 100) / 100, show = n => '$' + (n % 1 ? n.toFixed(2) : n);
  function total() {
    const cart = $('#cart');
    $$('[data-m]').forEach(e => { e.textContent = show(p(+e.dataset.m)); });
    $('[data-cn]', cart).textContent = $('[data-cn2]', cart).textContent = plan;
    $('[data-cs]', cart).textContent = base[plan][1] + (year ? ', billed yearly' : '');
    $('[data-cp]', cart).textContent = show(p(base[plan][0]));
    $('[data-seatprice]', cart).textContent = show(p(8)) + ' each per month';
    $('output', cart).textContent = seats; $('[data-seat="-1"]', cart).disabled = !seats;
    const add = $$('input:checked', cart).reduce((t, i) => t + +i.dataset.price, 0);
    $('[data-total]', cart).textContent = show(p(base[plan][0] + seats * 8 + add));
  }
  const bill = $$('[data-bill]');
  bill.forEach(x => x.addEventListener('click', () => { bill.forEach(y => y.setAttribute('aria-pressed', x === y)); year = x.dataset.bill === 'y'; total();
    if (motion) G.fromTo('.price b', { y: 8, opacity: .3 }, { y: 0, opacity: 1, duration: .35, stagger: .04 }); }));
  $$('[data-plan]').forEach(x => x.addEventListener('click', () => { plan = x.dataset.plan; $('[data-startnote]').textContent = 'Nothing to pay today.'; total(); $('#cart').showModal(); }));
  $$('[data-seat]').forEach(x => x.addEventListener('click', () => { seats = Math.max(0, Math.min(50, seats + +x.dataset.seat)); total(); }));
  $$('#cart input').forEach(i => i.addEventListener('change', total));
  $('[data-start]').addEventListener('click', () => { $('[data-startnote]').textContent = 'This is a design concept, so sign-up is not connected yet.'; });

  if (!motion || !window.ScrollTrigger) return;
  G.registerPlugin(ScrollTrigger);
  const line = (paths, vars) => paths.forEach((q, i) => { const l = q.getTotalLength(); G.fromTo(q, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, ease: 'power2.inOut', duration: 1, delay: i * .08, onComplete: () => q.removeAttribute('style'), ...vars }); });
  line(a); G.from('.peek', { y: 56, duration: 1, ease: 'power3.out' });
  playDash($('.frame'), .5);
  /* one light travels down each strand, only while the hero is on screen */
  const run = G.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1.4 });
  pulses.forEach((q, i) => { const o = { t: 0 }; q.style.strokeDasharray = '0 9999';
    run.to(o, { t: 1, duration: 1.3, ease: 'power1.inOut', onUpdate: () => { const l = q.getTotalLength(); q.style.strokeDasharray = `${o.t > 0 && o.t < 1 ? 18 : 0} 9999`; q.style.strokeDashoffset = -(l - 18) * o.t; q.style.opacity = o.t > 0 && o.t < 1 ? 1 : 0; } }, i * .35); });
  ScrollTrigger.create({ trigger: '.pills', start: 'top bottom', end: 'bottom top', onToggle: s => s.isActive ? run.play() : run.pause() });

  const see = (sel, vars, start = 'top 85%') => $$(sel).forEach(el => G.from(vars.kids ? $$(vars.kids, el) : el, { y: 32, opacity: 0, duration: .8, ease: 'power3.out', stagger: .08, clearProps: 'transform,opacity', ...vars, kids: undefined, scrollTrigger: { trigger: el, start, once: true } }));
  see('.head', { kids: 'h2, p, .seg' });
  $$('.scrap').forEach((s, i) => G.from(s, { x: (i % 2 ? 40 : -60), y: 24 * (i - 2), rotation: (i % 2 ? 14 : -16), opacity: 0, duration: .9, delay: i * .08, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.merge', start: 'top 80%', once: true } }));
  b.forEach((q, i) => { const l = q.getTotalLength(); G.fromTo(q, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: .9, delay: .6 + i * .08, ease: 'power2.inOut', onComplete: () => q.removeAttribute('style'), scrollTrigger: { trigger: '.merge', start: 'top 80%', once: true } }); });
  G.from('.record', { y: 40, opacity: 0, duration: .9, delay: .5, ease: 'power3.out', scrollTrigger: { trigger: '.merge', start: 'top 80%', once: true } });
  see('.answer', {}); see('.bento', { kids: '.f' }); see('.steps', { kids: 'li' }); see('.plans', { kids: '.plan' });
  G.from('.prog .meter i', { width: 0, duration: 1.1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.prog', start: 'top 90%', once: true } });
  G.from('.pay li', { opacity: .25, x: -12, stagger: .18, duration: .6, scrollTrigger: { trigger: '.pay', start: 'top 85%', once: true } });
  G.fromTo('.strands3', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: '.final', start: 'top 85%', end: 'top 30%', scrub: .6 } });
}
})();
