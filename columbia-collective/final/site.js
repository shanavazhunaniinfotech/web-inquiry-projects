const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dock=$('.dock'),hero=$('main .btn'),end=$('#start'),rows=$$('.serv li'),views=$$('.view img');
if(!calm)document.documentElement.classList.add('js');let wait=$$('.rise');
// homepage services: the photo follows the service being read or hovered
let q=0,near=0;
const show=i=>{rows.forEach((x,k)=>x.classList.toggle('on',k===i));views.forEach((x,k)=>x.classList.toggle('on',k===i))};
rows.forEach((x,i)=>x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){near=i;show(i)}}));
function frame(){q=0;
  wait=wait.filter(x=>x.getBoundingClientRect().top>innerHeight*1.08||x.classList.add('in'));let best=0,m=1e9;
  rows.forEach((x,i)=>{const r=x.getBoundingClientRect(),v=Math.abs((r.top+r.bottom)/2-innerHeight*.5);if(v<m){m=v;best=i}});const over=rows.findIndex(x=>x.matches(':hover'));if(over>-1&&matchMedia('(hover:hover)').matches)best=over;if(best!==near){near=best;show(best)}
  const on=hero.getBoundingClientRect().bottom<0&&end.getBoundingClientRect().top>innerHeight*.7;dock.classList.toggle('on',on);dock.inert=!on}
addEventListener('scroll',()=>{q||(q=requestAnimationFrame(frame))},{passive:true});addEventListener('resize',frame);frame();
// specialties filter
const items=$$('.list details');
$$('.pick button').forEach(b=>b.addEventListener('click',()=>{$$('.pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));const g=b.dataset.g;let first=true;items.forEach(d=>{d.hidden=!!g&&!d.dataset.g.split(' ').includes(g);d.open=!d.hidden&&first;if(!d.hidden)first=false})}));
let t;const toast=$('.toast');
$$('[data-to]').forEach(b=>b.addEventListener('click',()=>{toast.textContent=`Preview only: this opens your ${b.dataset.to}.`;toast.classList.add('on');clearTimeout(t);t=setTimeout(()=>toast.classList.remove('on'),3200)}));
// consultation side panel
const d=$('dialog'),form=$('dialog form'),done=$('.done'),asks=$('.asks');
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>{form.hidden=false;done.hidden=true;asks.hidden=!b.dataset.book;asks.lastElementChild.textContent=b.dataset.book;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.shut'))d.close()});
form.addEventListener('submit',e=>{e.preventDefault();form.hidden=true;done.hidden=false;done.focus()});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>$('.menu').open=false));
