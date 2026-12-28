const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dock=$('.dock'),hero=$('.hero .btn'),end=$('#start'),grow=$('.grow'),cards=$$('.stack article');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));let q=0;
function frame(){q=0;const h=innerHeight;
  if(calm)grow.style.setProperty('--g',1);
  else{
    grow.style.setProperty('--g',clamp(1-(grow.getBoundingClientRect().top-h*.25)/(h*.6)).toFixed(3));
    cards.forEach((c,i)=>{const n=cards[i+1];if(!n)return;const gap=n.getBoundingClientRect().top-c.getBoundingClientRect().top,H=c.offsetHeight;c.style.transform=`scale(${(1-.045*clamp(1-gap/H)).toFixed(4)})`});
  }
  const on=hero.getBoundingClientRect().bottom<0&&end.getBoundingClientRect().top>h*.7;dock.classList.toggle('on',on);dock.inert=!on}
addEventListener('scroll',()=>{q||(q=requestAnimationFrame(frame))},{passive:true});addEventListener('resize',frame);frame();
let t;const toast=$('.toast');
$$('[data-to]').forEach(b=>b.addEventListener('click',()=>{toast.textContent=`Preview only: this opens your ${b.dataset.to}.`;toast.classList.add('on');clearTimeout(t);t=setTimeout(()=>toast.classList.remove('on'),3200)}));
const d=$('dialog'),form=$('dialog form'),done=$('.done');
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>{form.hidden=false;done.hidden=true;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.shut'))d.close()});
form.addEventListener('submit',e=>{e.preventDefault();form.hidden=true;done.hidden=false;done.focus()});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>$('.menu').open=false));
