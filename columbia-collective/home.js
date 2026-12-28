const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const stage=$('.stage'),dock=$('.dock'),hero=$('.hero .acts'),end=$('#start'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let q=0;
function frame(){q=0;
  if(!calm){const t=stage.getBoundingClientRect().top;stage.style.setProperty('--g',Math.min(1,Math.max(0,1-(t-76)/(innerHeight*.42))).toFixed(3))}
  const on=hero.getBoundingClientRect().bottom<0&&end.getBoundingClientRect().top>innerHeight*.7;dock.classList.toggle('on',on);dock.inert=!on}
addEventListener('scroll',()=>{q||(q=requestAnimationFrame(frame))},{passive:true});addEventListener('resize',frame);frame();
const items=$$('.item'),views=$$('.views img');
const pick=i=>{items.forEach((x,k)=>{x.classList.toggle('on',k===i);x.querySelector('button').setAttribute('aria-expanded',k===i)});views.forEach((x,k)=>x.classList.toggle('on',k===i))};
items.forEach((x,i)=>x.querySelector('button').addEventListener('click',()=>pick(i)));
let t;const toast=$('.toast');
$$('[data-to]').forEach(b=>b.addEventListener('click',()=>{toast.textContent=`Preview only: this opens your ${b.dataset.to}.`;toast.classList.add('on');clearTimeout(t);t=setTimeout(()=>toast.classList.remove('on'),3200)}));
const d=$('dialog'),form=$('dialog form'),done=$('.done');
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>{form.hidden=false;done.hidden=true;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.shut'))d.close()});
form.addEventListener('submit',e=>{e.preventDefault();form.hidden=true;done.hidden=false;done.focus()});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>$('.menu').open=false));
