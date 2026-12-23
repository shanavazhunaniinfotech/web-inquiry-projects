/* one light for the whole page: every piece throws its own colored shadow, and the shadows follow the light */
import { $, $$, calm, IMG, drawer } from './cart.js';

const SIZE = { coral: [600, 1500], sun: [500, 1400], posy: [1000, 1150] };
export const pc = (img, alt = '', eager) => { const [w, h] = SIZE[img] || (img.startsWith('dot') ? [1000, 1000] : [1000, 1500]), l = eager ? '' : ' loading="lazy"'; return `<span class="pc" style="aspect-ratio:${w}/${h}"><img class="sh" src="${IMG}${img}-s.webp" alt="" width="${w}" height="${h}"${l}><img class="ob" src="${IMG}${img}.webp" alt="${alt}" width="${w}" height="${h}"${l}></span>`; };
export function swatches(el, items, first, pick) { items.forEach(([key, name, hex]) => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', hex); b.setAttribute('aria-label', name); b.title = name; b.dataset.k = key; b.setAttribute('aria-pressed', key === first); b.onclick = () => { $$('button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); pick(key, hex, name); }; el.append(b); }); }
$$('[data-pc]').forEach(e => e.innerHTML = pc(e.dataset.pc, e.dataset.alt || '', 'eager' in e.dataset));

/* light: the pointer moves it, scrolling moves it a little */
const lit = new Set(), io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? lit.add(e.target) : lit.delete(e.target); kick(); }));
$$('.lit').forEach(s => io.observe(s));
let tx = 0, x = 0, px = 0, py = 0, run = 0; const H = [];
const set = () => lit.forEach(s => s.style.setProperty('--lx', x.toFixed(3)));
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return; const vx = e.clientX - px; px = e.clientX; py = e.clientY; tx = 1 - px / innerWidth * 2;
  H.forEach(h => { const b = h.el.getBoundingClientRect(); if (px > b.left + b.width * .2 && px < b.right - b.width * .2 && py > b.top && py < b.bottom) h.v -= Math.max(-30, Math.min(30, vx)) * .006 * (.3 + (py - b.top) / b.height); }); kick();
}, { passive: true });
let ly = scrollY; addEventListener('scroll', () => { const d = scrollY - ly; ly = scrollY; H.forEach((h, i) => h.v += Math.max(-60, Math.min(60, d)) * .0011 * (i % 2 ? 1 : -1)); if (matchMedia('(hover:none)').matches) tx = Math.sin(scrollY / 520); kick(); }, { passive: true });
export function hang() { H.length = 0; if (!calm) $$('.hang').forEach((el, i) => H.push({ el, a: 0, v: i % 2 ? .12 : -.12 })); }
function kick() { if (!run && !calm) { run = 1; requestAnimationFrame(step); } }
function step() {
  x += (tx - x) * .06; set(); let busy = Math.abs(tx - x) > .003;
  H.forEach(h => { h.v += -h.a * .012; h.v *= .975; h.a += h.v; if (Math.abs(h.a) + Math.abs(h.v) > .01) { busy = true; h.el.style.rotate = h.a.toFixed(3) + 'deg'; } });
  if (busy) requestAnimationFrame(step); else run = 0;
}
hang(); kick();

/* header and menu */
const burger = $('#burger'), nav = $('#nav'); function menu(o) { nav.classList.toggle('on', o); $('#top').classList.toggle('open', o); burger.setAttribute('aria-expanded', o); if (!drawer.classList.contains('on')) document.body.classList.toggle('lock', o); }
burger.onclick = () => menu(!nav.classList.contains('on')); nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); }); addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const head = () => $('#top').classList.toggle('stuck', scrollY > 30); addEventListener('scroll', head, { passive: true }); head();

/* design notes for the client call: ?notes=1 */
export function notes(W) { if (new URLSearchParams(location.search).has('notes')) $$('[data-why]').forEach(s => { const w = W[s.dataset.why] || ['', ''], d = document.createElement('div'); d.className = 'why'; d.innerHTML = `<b>${w[0]}</b>${w[1]}`; s.prepend(d); }); }
