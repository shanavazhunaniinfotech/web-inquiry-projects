const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');

/* header, sticky phone bar, and text that lights up as you read */
const lit=$$('[data-lit]').map(el=>{
  const w=el.textContent.trim().split(/\s+/);el.setAttribute('aria-label',el.textContent.trim());
  el.innerHTML=w.map(x=>`<span aria-hidden="true">${x}</span>`).join(' ');return {el,s:$$('span',el)}});
const bar=$('.dock'),head=$('header.site'),hero=$('.stage'),book=$('#book');
function onScroll(){
  const y=scrollY;head.classList.toggle('solid',y>120);
  if(bar){const past=hero.getBoundingClientRect().bottom<120,end=book.getBoundingClientRect().top<innerHeight*.8;const s=past&&!end;bar.classList.toggle('on',s);bar.inert=!s}
  for(const {el,s} of lit){const r=el.getBoundingClientRect();
    const p=calm?1:Math.min(1,Math.max(0,(innerHeight*.86-r.top)/(r.height+innerHeight*.34)));
    const n=Math.round(p*s.length);s.forEach((x,i)=>x.classList.toggle('on',i<n))}
  if(!calm)$$('[data-rise]').forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.translate=`0 ${((r.top+r.height/2-innerHeight/2)*-.06).toFixed(1)}px`});
}
let q=0;addEventListener('scroll',()=>{q||(q=requestAnimationFrame(()=>{q=0;onScroll()}))},{passive:true});addEventListener('resize',onScroll);onScroll();

/* services: one view through a five-pane window */
const panes=$$('.pane'),win=$('.window');
function openPane(p){panes.forEach(x=>{const o=x===p;x.classList.toggle('open',o);$('button',x).setAttribute('aria-expanded',o)});win.style.setProperty('--sun',panes.indexOf(p))}
panes.forEach(p=>{$('button',p).addEventListener('click',()=>openPane(p));if(matchMedia('(hover:hover) and (min-width:821px)').matches)p.addEventListener('pointerenter',()=>openPane(p))});

/* find a clinician: every line below comes from the clinicians' own pages */
const form=$('#match');
if(form){
  const root=form.dataset.root,out=$('#result');
  const WHO={me:'Individual Therapy',child:'Child & Adolescent Therapy',couple:'Couples & Relationship Therapy',family:'Family Therapy'};
  const TOPIC={
    mood:{y:'Anxiety and depression are among Yvonne’s treatment areas.',k:'Anxiety and depression are among Kelly’s treatment areas.'},
    trauma:{y:'Yvonne works with trauma and PTSD, and offers Accelerated Resolution Therapy (ART).',k:'Kelly works with PTSD, and offers EMDR and Trauma Informed CBT.'},
    focus:{y:'ADHD is among Yvonne’s treatment areas.',k:'ADHD and behavior management are among Kelly’s treatment areas.'},
    change:{y:'Grief is among Yvonne’s treatment areas.',k:'Life transitions and family conflict are among Kelly’s treatment areas.'},
    unsure:{y:'You don’t need a name for it yet. A first conversation is enough.',k:'You don’t need a name for it yet. A first conversation is enough.'}};
  const card=(k,name,role,sees,why)=>`<article class="found"><img src="${root}assets/${k}-1.jpg" alt=""><div><h3>${name.replace(/(\S+-\S+)$/,'<i class="nb">$1</i>')}</h3><p>${role}. ${sees}</p><p>${why}</p><div class="acts"><button class="btn" type="button" data-book="${k}">Talk to ${name.split(' ')[0]}</button><a class="more" href="${root}${k}/">Read ${name.split(' ')[0]}’s page</a></div></div></article>`;
  const update=()=>{
    const {who,topic,kind}=Object.fromEntries(new FormData(form)),t=TOPIC[topic];
    const Y=card('yvonne','Yvonne Swann, PMHNP-BC','Psychiatric nurse practitioner','Works with preteens, teens and adults.',t.y);
    const K=card('kelly','Kelly McCabe, LCSW-C','Therapist',who==='me'?'Works with young adults ages 18–30.':who==='child'?'Works with children and adolescents ages 4–18.':who==='couple'?'Works with couples.':'Works with families and parents.',t.k);
    const med=who==='me'||who==='child';
    let list=kind==='talk'?[K]:kind==='med'?(med?[Y]:[]):(med?[Y,K]:[K]);
    let svc=kind==='med'?'Psychiatric Care & Medication Management':WHO[who];
    const other=who==='me'&&kind==='talk'?'Over 30, or looking for someone else?':'Not sure this is the right person?';
    out.innerHTML=`<p class="svc">A good place to start: <b>${svc}</b></p>${list.join('')}<p class="care">${list.length?other+' ':''}Our client care team will help you choose. <button class="more" type="button" data-book="any">Ask the care team</button></p>`;
  };
  form.addEventListener('change',update);form.addEventListener('submit',e=>e.preventDefault());update();
}

/* consultation drawer */
const d=$('#drawer');
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-book]');if(!b)return;
  const r=$(`input[name=with][value=${b.dataset.book||'any'}]`,d);r.checked=true;pair();
  $('.done',d).hidden=true;$('form',d).hidden=false;d.showModal();
});
const pair=()=>{const v=$('input[name=with]:checked',d).value;$('#pairText',d).textContent=v==='yvonne'?'Therapy alongside medication, with one of our therapists':v==='kelly'?'A medication consultation with our psychiatric nurse practitioner':'Therapy and medication management together'};
d.addEventListener('change',pair);
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.shut'))d.close()});
$('form',d).addEventListener('submit',e=>{e.preventDefault();e.target.hidden=true;const n=$('.done',d);n.hidden=false;n.focus()});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>$('.menu').open=false));
