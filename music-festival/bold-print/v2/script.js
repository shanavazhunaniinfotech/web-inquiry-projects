LH.init({ id: 'bold-print', v: 2, table: 'agenda' });
(() => {
  const { $, $$, calm } = LH, box = $('.tiles');
  // the print: stage shapes on a grid, quarter turns only
  const C = { r: '#ff4326', b: '#2340ff', y: '#ffcf24', g: '#00b67a', p: '#ffa3cb', k: '#111', w: '#fff' };
  const S = { q: 'ellipse(100% 100% at 0 0)', t: 'polygon(0 0,100% 100%,0 100%)', h: 'inset(0 round 50% 50% 0 0)', c: 'circle(38%)', s: 'inset(0 50% 0 0)' };
  const P = 'rpq0 ywt1 bpc0 kyh2 gwh0 bys1 pbt3 wrq2 yrq1 kwc0 rbh0 gys2 wkt0 pgq3 byq0 rwt2'.split(' ');
  box.innerHTML = `<div class="tl im"><img src="../../img/fans-s.webp" alt="" width="800" height="534"></div>` + [...P, ...P, ...P].map(p => `<div class="tl" style="--b:${C[p[0]]};--f:${C[p[1]]};--c:${S[p[2]]};--q:${p[3] * 90}deg"><i></i></div>`).join('');
  const T = $$('.tl:not(.im)', box), turn = (t, n = 1) => t.style.setProperty('--q', parseInt(t.style.getPropertyValue('--q')) + 90 * n + 'deg');
  T.forEach(t => t.addEventListener('pointerenter', () => turn(t)));
  if (calm) return;
  let seen = true, i = 0;
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(box);
  setInterval(() => { if (seen && !document.hidden) { turn(T[(i * 7) % T.length]); turn(T[(i * 5 + 3) % T.length], -1); i++; } }, 1300);
})();
