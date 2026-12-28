const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dock=$('.dock'),hero=$('.hero .btn'),end=$('#start'),bleeds=$$('.bleed');
if(!calm&&'IntersectionObserver'in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -8% 0px'});$$('.rise').forEach(x=>{io.observe(x)})}
let q=0;
function frame(){q=0;
  if(!calm&&innerWidth>820)bleeds.forEach(b=>{const r=b.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const p=(r.top+r.height/2-innerHeight/2)/(innerHeight+r.height);b.firstElementChild.style.setProperty('--y',(-p*r.height*.14).toFixed(1)+'px')}});
  const on=hero.getBoundingClientRect().bottom<0&&end.getBoundingClientRect().top>innerHeight*.7;dock.classList.toggle('on',on);dock.inert=!on}
addEventListener('scroll',()=>{q||(q=requestAnimationFrame(frame))},{passive:true});addEventListener('resize',frame);frame();
const panels=$$('.panels article');
const pick=x=>panels.forEach(p=>{p.classList.toggle('on',p===x);p.querySelector('button').setAttribute('aria-expanded',p===x)});
panels.forEach(x=>{x.addEventListener('click',()=>pick(x));x.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&pick(x))});
let t;const toast=$('.toast');
$$('[data-to]').forEach(b=>b.addEventListener('click',()=>{toast.textContent=`Preview only: this opens your ${b.dataset.to}.`;toast.classList.add('on');clearTimeout(t);t=setTimeout(()=>toast.classList.remove('on'),3200)}));
const d=$('dialog'),form=$('dialog form'),done=$('.done');
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>{form.hidden=false;done.hidden=true;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.shut'))d.close()});
form.addEventListener('submit',e=>{e.preventDefault();form.hidden=true;done.hidden=false;done.focus()});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>$('.menu').open=false));
