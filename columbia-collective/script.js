// Text is from the current Kelly and Yvonne pages. Group names are suggestions.
const PEOPLE={
yvonne:{name:'Yvonne Swann',creds:'PMHNP-BC, Board-Certified Psychiatric Mental Health Nurse Practitioner',with:'I work with preteens, teens and adults.',
 feelH:'You’re here because your symptoms feel like they’re taking over.',feelL:'Well, you’re in the right spot.',
 feel:['Anxiety, mood shifts, or persistent distress may be leaving you without the clarity or emotional space to do the deeper work you know you need. You’re looking for stability — not as a solution on its own, but as a foundation.','You want care that’s thoughtful and collaborative. Support that considers medication alongside evidence-based therapy, helping reduce symptom intensity so you can engage more fully in your life and values.','You’re ready for meaningful change — grounded in integrated, whole-person care.'],
 appH:'Compassionate, integrative psychiatric care',
 app:['I provide evidence-based psychiatric care focused on the whole person. As a Board-Certified Psychiatric Mental Health Nurse Practitioner, I offer comprehensive evaluation and medication management, with collaborative psychotherapy support when appropriate.','My integrative approach considers physical health, resilience, and personal goals to support meaningful, lasting improvement.'],
 areas:{'Mood and anxiety':['Anxiety','Depression','Bipolar Disorder','OCD','Grief'],'Trauma and service':['Trauma','PTSD','Veterans, Military, First Responders, Nurses'],'Focus and behavior':['ADHD','Anger Management','Impulse Control or Irritability associated with Autism','Eating Disorders']},
 types:{'Trauma-focused':['Accelerated Resolution Therapy (ART)'],'Talk-based':['Cognitive Behavioral Therapy (CBT)','Acceptance and Commitment Therapy (ACT)','Psychodynamic Therapy']},
 edu:['Integrative Psychiatry Institute, Fellowship, Certified Integrative Psychiatric Provider, December 2022','Walden University, MSN, Psychiatric Mental Health Nurse Practitioner, November 2019','Loyola College in Maryland, BA in History, September 2003'],
 out:['Outside of sessions, I’m curious, grounded, and drawn to adventure. Raised in a military family, I learned early how to adapt to change and build meaningful connections. Along with my background as a merchant mariner and private pilot, these experiences shaped my appreciation for perspective and uncertainty.','I enjoy history, gardening, cooking, music, tinkering around the house, fishing, and time on the water, as well as laughing with my dogs, family, and friends.','This life experience is balanced by a strong foundation in nursing and psychiatry — bringing together compassion, clinical skill, and a thoughtful, collaborative approach to your wellness journey.']},
kelly:{name:'Kelly McCabe',creds:'LCSW-C, Licensed Certified Social Worker – Clinical',with:'I work with children and adolescents ages 4–18, young adults ages 18–30, couples, families and parents.',
 feelH:'You’ve spent years pushing yourself.',feelL:'Well, you’re in the right spot.',
 feel:['Overworking, striving to meet expectations, and putting others first, only to find anxiety or depression creeping in. You may feel disconnected from your emotions, unsure how to name what you’re feeling or how to care for yourself.','Maybe you’ve learned to hide parts of who you are to fit in.','You’re craving support that helps you reconnect, through creativity, emotional awareness, and healing relationships, so you can live with more balance, authenticity, and meaning.'],
 appH:'Relational, trauma-informed care for children, teens, and families',
 app:['I create a warm, non-judgmental space for children, adolescents, and families to heal and grow. I support young people navigating anxiety, depression, trauma, school or behavioral challenges, family conflict, and life transitions.','Using trauma-informed approaches including CBT, play therapy, expressive arts, and mind-body practices, I help clients build resilience and meaningful connection.'],
 areas:{'Feelings and mood':['Anxiety','Depression','PTSD','Emotional Regulation','Emotional Awareness skills','Self esteem and Perfectionism','Self injurious behavior','Suicidality'],'School and behavior':['ADHD','Behavior Management','School refusal','Screen addiction'],'Family and life changes':['Parenting','Family conflict','Life transitions','Delayed transition to adulthood']},
 types:{'Creative and play':['Expressive Arts Therapy','Play Therapy and Sandtray'],'Mind and body':['Body-centered Somatic Therapy','Nature based Therapy','Informed by Yoga Practice and Philosophy','Ketamine-Assisted Psychotherapy (KAP)'],'Trauma-focused':['EMDR','Trauma Informed CBT'],'Talk-based':['Cognitive Behavioral Therapy (CBT)','Mindfulness-Based Cognitive Behavioral Therapy','Attachment-based Therapy','Internal Family Systems','Interpersonal Therapy','Insight oriented therapy']},
 edu:['Master of Social Work, New York University, 2017','Bachelor of Fine Arts, Minor in Sociology, Boston University, 2015','Maryland Board of Social Work, LCSW - Clinical Certified (LCSW-C)'],
 out:['Kelly was born and raised in Howard County, Maryland and attended a Montessori School and high school at Garrison Forest school in Owings Mills, Maryland. Kelly has always had a love for learning, an interest in people and an enthusiasm for the creative arts and nature.','In her adult years, her adventurous spirit led her to Boston, MA to pursue a bachelor’s degree in the fine arts (Painting) with a minor in Sociology and in preparation for her mission to combine the creative arts and psychotherapy to support the wellbeing of individuals, families and communities as a licensed mental health professional.','Kelly has the mindset that life is a creative act and that each of us has innate potential and wisdom to tap into in order to live our best lives. She values living with authenticity and intention and is inspired daily by the simplicity of nature, along with her art, yoga and meditation practices.','On the weekends she enjoys gardening, working on DIY projects, family dinners and watching movies with her partner and her “fur babies”, her German Shepherd, Lucie and miniature dachshund, Charlie Brown.'],
 book:'Click the button below to schedule a free consultation. I’ll answer your questions, and we can discuss next steps in how to move forward. I look forward to speaking with you!'}
};
const $=id=>document.getElementById(id);
const paras=a=>a.map(t=>`<p>${t}</p>`).join('');
const groups=o=>Object.entries(o).map(([k,v])=>`<div><dt>${k}</dt><dd><ul>${v.map(x=>`<li>${x}</li>`).join('')}</ul></dd></div>`).join('');
function show(key){
  const p=PEOPLE[key];
  for(const k of ['name','creds','with','feelH','feelL','appH'])$(k).textContent=p[k];
  for(const k of ['feel','app','out'])$(k).innerHTML=paras(p[k]);
  $('areas').innerHTML=groups(p.areas);$('types').innerHTML=groups(p.types);
  $('edu').innerHTML=p.edu.map(x=>`<li>${x}</li>`).join('');
  for(const n of [1,2,3]){$('p'+n).src=`assets/${key}-${n}.jpg`;$('p'+n).alt=p.name}
  $('bookText').textContent=p.book||'';$('bookText').hidden=!p.book;$('note').textContent='';
  document.title=`${p.name} | Columbia Collective Mental Health`;
  document.querySelectorAll('[data-p]').forEach(a=>a.dataset.p===key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}
if($('name')){
  let now=location.hash==='#kelly'?'kelly':'yvonne';show(now);
  addEventListener('hashchange',()=>{
    const k=location.hash.slice(1);if(!PEOPLE[k])return;
    const go=()=>{show(k);scrollTo({top:0,behavior:'instant'})};
    document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(go):go();
  });
}
$('bookBtn')?.addEventListener('click',()=>{$('note').textContent='Preview only: on the real site this opens your booking page.'});
let timer;
document.querySelectorAll('[data-to]').forEach(b=>b.addEventListener('click',()=>{
  const t=$('toast');t.textContent=`Preview only: on the real site this opens your ${b.dataset.to} page.`;t.classList.add('on');
  clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('on'),3500);
}));
