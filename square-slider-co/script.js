{
/* ---------------- colours ---------------- */
const C={milk:"#fbf6ea",oil:"#f2cf55",vin:"#e9f0de",lemon:"#f6e77a",salt:"#ffffff",sugar:"#fffdf6",mustP:"#e6b22d",mayo:"#f7eed3",creamy:"#f3e4b8",water:"#d8ecf6",mpow:"#fbf7ee",garlic:"#efe2c0",onion:"#eadab6",wpep:"#e2d6c0",bpep:"#3b3330",kash:"#d2381f",hot:"#a81a12",tomato:"#c1271b",gpaste:"#f1e4c4",fire:"#c9361f",flakes:"#b11d14",corn:"#f7f5ef",chick:"#f0c3ae",thigh:"#e2a58f",crumbs:"#dcb373",maida:"#f6f1e6",rice:"#f3eee4",ginger:"#d6b578",bpow:"#f8f8f4",msg:"#ffffff",egg:"#f2d9b6",oregano:"#6c7a34",fries:"#f4d27a"};

/* ---------------- recipes ----------------
 add: n name, s short label, q qty, u unit, k kind (liquid|powder|paste|egg|chunks), c colour, d level delta
 do : a action, n title, txt text, plus effects */
const A=(n,s,q,u,k,c,d,txt,x={})=>Object.assign({t:"add",n,s,q,u,k,c,d,txt},x);
const D=(a,n,txt,x={})=>Object.assign({t:"do",a,n,txt},x);

const RECIPES=[
{id:"mayo",g:"Sauces",n:"Egg-free mayo",dot:C.mayo,v:"jug",steps:[
 A("Chilled milk","MILK",200,"ml","liquid",C.milk,.2,"Pour the cold full-cream milk into a tall, narrow jug."),
 A("Salt","SALT",6,"g","powder",C.salt,.004,"Add the salt."),
 A("Sugar","SUGAR",15,"g","powder",C.sugar,.01,"Add the sugar."),
 A("Mustard powder","MUSTARD",3,"g","powder",C.mustP,.003,"Add the mustard powder. It helps the mayo stay thick."),
 A("Sunflower oil","OIL",400,"ml","liquid",C.oil,.45,"Run the stick blender on the bottom of the jug and pour the oil in a thin, slow stream. It turns thick and white.",{blend:true,mc:C.mayo,tags:[["time","about 2 min"]]}),
 A("White vinegar","VINEGAR",25,"ml","liquid",C.vin,.03,"Add the vinegar."),
 A("Lemon juice","LEMON",10,"ml","liquid",C.lemon,.015,"Add the lemon juice."),
 D("blend","Blend once more","Blend for 10 seconds until smooth and glossy.",{c:C.mayo,tags:[["time","10 s"]]}),
 D("chill","Into the fridge","Put it in a clean box with a lid, write today's date on it and put it in the fridge.",{tags:[["temp","5°C or less"]]})]},

{id:"creamy",g:"Sauces",n:"Creamy sauce",dot:C.creamy,v:"bowl",steps:[
 A("Egg-free mayo","MAYO",350,"g","paste",C.mayo,.5,"Spoon in the egg-free mayo you just made."),
 A("Water","WATER",60,"g","liquid",C.water,.07,"Add the water to loosen it."),
 A("Sugar","SUGAR",20,"g","powder",C.sugar,.02,"Add the sugar for a mild sweetness."),
 A("White vinegar","VINEGAR",15,"g","liquid",C.vin,.02,"Add the vinegar for tang."),
 A("Milk powder","MILK PWD",15,"g","powder",C.mpow,.015,"Add the milk powder. It makes the sauce rich and creamy."),
 A("Mild mustard","MUSTARD",10,"g","paste",C.mustP,.01,"Add the mild prepared mustard."),
 A("Garlic powder","GARLIC",3,"g","powder",C.garlic,.003,"Add the garlic powder."),
 A("Onion powder","ONION",3,"g","powder",C.onion,.003,"Add the onion powder."),
 A("Salt","SALT",2,"g","powder",C.salt,.002,"Add the salt."),
 A("White pepper","PEPPER",1,"g","powder",C.wpep,.001,"Add the white pepper."),
 D("whisk","Whisk it smooth","Whisk until completely smooth, with no milk-powder lumps.",{c:C.creamy,tags:[["time","30 s"]]}),
 D("chill","Into the fridge","Put the lid on and refrigerate. Use within 3 days.",{tags:[["temp","5°C or less"],["time","use in 3 days"]]})]},

{id:"fire",g:"Sauces",n:"Fire Sauce",dot:C.fire,v:"pan",steps:[
 A("Sunflower oil","OIL",15,"ml","liquid",C.oil,.04,"Pour the oil into a small pan."),
 D("heat","Low heat","Put the pan on low heat and let the oil warm up.",{flame:1,heat:"warm"}),
 A("Garlic paste","GARLIC",10,"g","paste",C.gpaste,.02,"Add the garlic paste and stir for 1 minute. Don't let it brown.",{tags:[["time","1 min"]]}),
 A("Kashmiri chilli","KASHMIRI",10,"g","powder",C.kash,.01,"Add the Kashmiri chilli powder for the red colour."),
 A("Hot chilli powder","HOT CHILLI",5,"g","powder",C.hot,.005,"Add the hot chilli powder. This is the heat. Mild 2.5 g, medium 5 g, hot 9 g.",{mc:"#b8321c"}),
 D("stir","Stir 20 seconds","Stir the chilli in the oil for 20 seconds to wake up the flavour.",{tags:[["time","20 s"]]}),
 A("Water","WATER",100,"ml","liquid",C.water,.32,"Pour in the water.",{mc:"#d65a32"}),
 A("White vinegar","VINEGAR",40,"ml","liquid",C.vin,.12,"Pour in the vinegar.",{mc:"#d4532f"}),
 A("Sugar","SUGAR",30,"g","powder",C.sugar,.03,"Add the sugar to balance the heat."),
 A("Tomato paste","TOMATO",20,"g","paste",C.tomato,.03,"Add the tomato paste for body and colour."),
 A("Salt","SALT",6,"g","powder",C.salt,.004,"Add the salt."),
 D("boil","Boil 5 minutes","Bring it to the boil and let it bubble for 5 minutes.",{flame:2,c:C.fire,tags:[["time","5 min"]]}),
 A("Corn flour + 10 ml water","CORN FLOUR",5,"g","liquid",C.corn,.03,"Mix the corn flour with 10 ml of water and stir it in."),
 D("boil","Boil until glossy","Boil 1 more minute until thick and shiny.",{flame:2,c:"#c4301b",tags:[["time","1 min"]]}),
 D("chill","Cool, then fridge","Spread it in a flat dish to cool fast, then put it in the fridge. Use within 7 days.",{flame:0,tags:[["temp","5°C or less"],["time","use in 7 days"]]})]},

{id:"firemayo",g:"Sauces",n:"Fire Mayo",dot:"#ec7a45",v:"bowl",steps:[
 A("Creamy sauce","CREAMY",150,"g","paste",C.creamy,.5,"Spoon in the creamy sauce."),
 A("Fire Sauce, cold","FIRE",55,"g","paste",C.fire,.18,"Add the Fire Sauce. It must be fully cold or it will split the sauce."),
 A("Chilli flakes","FLAKES",2,"g","powder",C.flakes,.004,"Sprinkle in the red chilli flakes."),
 A("Lemon juice","LEMON",4,"ml","liquid",C.lemon,.01,"Add the lemon juice."),
 D("stir","Stir until even","Stir until it's one even orange-red colour.",{c:"#e9834c"}),
 D("chill","Into the fridge","Lid on, into the fridge. Use within 3 days.",{tags:[["temp","5°C or less"]]})]},

{id:"brine",g:"Chicken",n:"Brine",dot:C.water,v:"bowl",steps:[
 A("Cold water","WATER",500,"ml","liquid",C.water,.5,"Pour the cold water into a bowl."),
 A("Salt","SALT",25,"g","powder",C.salt,.01,"Add the salt."),
 A("Sugar","SUGAR",10,"g","powder",C.sugar,.006,"Add the sugar."),
 A("Garlic powder","GARLIC",2.5,"g","powder",C.garlic,.002,"Add the garlic powder."),
 A("White pepper","PEPPER",1,"g","powder",C.wpep,.001,"Add the white pepper."),
 D("stir","Stir until it dissolves","Stir until the salt and sugar disappear.",{c:"#dcecf3"}),
 A("Chicken to brine","CHICKEN",300,"g","chunks",C.chick,.12,"Put in the cut chicken (fillet squares, cubes, steaks or strips) so it's fully covered. This much brine is right for 300 g of chicken.",{obj:"chunks"}),
 D("chill","Brine in the fridge","Cover and leave in the fridge for 1½ hours.",{timer:"1½ h",tags:[["temp","5°C or less"],["time","1½ hours"]]}),
 D("drain","Drain and dry","Drain, pat dry with paper towel and throw the brine away. Never reuse it.",{lvl:0})]},

{id:"pattyA",g:"Chicken",n:"Patty A: pressed",dot:C.thigh,v:"bowl",steps:[
 A("Boneless thigh","THIGH",300,"g","chunks",C.thigh,.0,"Cut the thigh into 3 cm pieces and put them in the bowl.",{obj:"chunks"}),
 A("Boneless breast","BREAST",200,"g","chunks",C.chick,.0,"Add the breast, also in 3 cm pieces.",{obj:"chunks"}),
 D("freeze","Chill it hard","Put it in the freezer until very cold but not frozen.",{timer:"15 min",tags:[["time","15 min"]]}),
 D("blend","Pulse, don't purée","Pulse in a food processor 6–8 short times. You want it chopped, not a paste.",{obj:"mince",lvl:.32,c:"#e9b3a0"}),
 A("Salt","SALT",6,"g","powder",C.salt,.004,"Add the salt. It helps the meat stick together."),
 A("Ice-cold water","WATER",40,"g","liquid",C.water,.03,"Add the ice-cold water for juiciness."),
 A("Breadcrumbs","CRUMBS",20,"g","powder",C.crumbs,.02,"Add the fine breadcrumbs."),
 A("Garlic powder","GARLIC",2,"g","powder",C.garlic,.002,"Add the garlic powder."),
 A("Onion powder","ONION",2,"g","powder",C.onion,.002,"Add the onion powder."),
 A("White pepper","PEPPER",1.5,"g","powder",C.wpep,.001,"Add the white pepper."),
 A("Sugar","SUGAR",1.5,"g","powder",C.sugar,.001,"Add the sugar."),
 D("stir","Mix until sticky","Mix by hand for 1–2 minutes until it feels sticky.",{c:"#e7ad98",tags:[["time","1–2 min"]]}),
 D("press","Press into squares","Weigh 70 g, press it into the oiled 8 cm square mould 1 cm thick, and lay it on baking paper.",{v:"tray",obj:"squares",lvl:0,tags:[["time","70 g each"]]}),
 D("freeze","Freeze firm","Freeze for 2 hours so the square shape holds in the fryer.",{timer:"2 h",tags:[["time","2 hours"]]})]},

{id:"filletB",g:"Chicken",n:"Fillet B: square-cut",dot:C.chick,v:"board",steps:[
 A("Boneless breast","BREAST",300,"g","chunks",C.chick,0,"Lay the chicken breast on the raw-chicken board.",{obj:"fillet"}),
 D("roll","Open and flatten","Slice it open like a book, cover with cling film and flatten with a rolling pin to an even 1 cm.",{obj:"flat"}),
 D("cut","Cut squares","Cut 8 × 8 cm squares of about 70 g each. Keep the offcuts for popcorn chicken.",{obj:"cut"}),
 D("timer","Into the brine","Put the squares in the brine for 1½ hours in the fridge (see the Brine recipe).",{timer:"1½ h",tags:[["time","1½ hours"],["temp","5°C or less"]]})]},

{id:"flour",g:"Coat & fry",n:"Coating flour",dot:C.maida,v:"bowl",steps:[
 A("Maida","MAIDA",350,"g","powder",C.maida,.38,"Add the maida. It's the main body of the coating."),
 A("Corn flour","CORN FLOUR",100,"g","powder",C.corn,.11,"Add the corn flour for extra crispness."),
 A("Rice flour","RICE FLOUR",50,"g","powder",C.rice,.06,"Add the rice flour for a light, glassy crunch."),
 A("Salt","SALT",14,"g","powder",C.salt,.01,"Add the salt."),
 A("Black pepper","BLACK PEP",4,"g","powder",C.bpep,.004,"Add the black pepper."),
 A("White pepper","WHITE PEP",4,"g","powder",C.wpep,.004,"Add the white pepper."),
 A("Garlic powder","GARLIC",8,"g","powder",C.garlic,.008,"Add the garlic powder."),
 A("Onion powder","ONION",8,"g","powder",C.onion,.008,"Add the onion powder."),
 A("Kashmiri chilli","KASHMIRI",6,"g","powder",C.kash,.006,"Add the Kashmiri chilli for the golden-red colour."),
 A("Dry ginger","GINGER",2,"g","powder",C.ginger,.002,"Add the dry ginger powder."),
 A("Sugar","SUGAR",3,"g","powder",C.sugar,.003,"Add the sugar for browning."),
 A("Baking powder","BAKING PWD",5,"g","powder",C.bpow,.005,"Add the baking powder. It makes tiny crispy bubbles."),
 A("MSG (optional)","MSG",4,"g","powder",C.msg,.004,"Optional: add the MSG. Use only a halal-certified one."),
 D("whisk","Whisk it even","Whisk for 1 minute until the colour is the same all through.",{c:"#efdfc2",tags:[["time","1 min"]]}),
 D("scoop","Take some out","Scoop out 25 g. That goes into the wet dip.",{dl:-.02,tags:[["time","25 g"]]})]},

{id:"dip",g:"Coat & fry",n:"Wet dip",dot:"#f6e9c6",v:"bowl",steps:[
 A("Cold milk","MILK",250,"ml","liquid",C.milk,.45,"Pour the cold milk into a bowl."),
 A("Egg","EGG",1,"pc","egg",C.egg,.05,"Crack in the egg."),
 A("Coating flour","FLOUR",25,"g","powder","#efdfc2",.03,"Add the 25 g of coating flour you scooped out."),
 A("Salt","SALT",1.5,"g","powder",C.salt,.002,"Add the salt."),
 D("whisk","Whisk smooth","Whisk until smooth with no lumps.",{c:"#f6e9c6"}),
 D("chill","Keep it cold","Keep it cold while you coat. Throw away what's left at the end of the day.",{tags:[["temp","5°C or less"]]})]},

{id:"fry",g:"Coat & fry",n:"Coat and fry",dot:C.red||"#d0281c",v:"fryer",steps:[
 D("heat","Heat the oil","Heat the frying oil, about 8 cm deep, to 170–175°C. Use a thermometer and don't guess.",{flame:2,heat:"175°C",tags:[["temp","170–175°C"]]}),
 D("coat","Into the flour","Toss the chicken square in the coating flour.",{piece:"floured"}),
 D("dip","Into the wet dip","Dip it in the wet dip and let it drip for 3 seconds.",{piece:"wet",tags:[["time","drip 3 s"]]}),
 D("coat","Flour again, press hard","Press it into the flour again for 10 seconds, turning it over. This double layer is the crunch.",{piece:"floured",tags:[["time","10 s"]]}),
 D("timer","Let it rest","Rest it on a rack so the coating sets before frying.",{timer:"5–10 min",tags:[["time","5–10 min"]]}),
 D("fry","Fry it","Version A straight from frozen: 170°C for 5–6 min. Version B: 175°C for 4–5 min.",{flame:2,piece:"fried",tags:[["temp","170–175°C"],["time","4–6 min"]]}),
 D("probe","Check 74°C","Probe the centre. It must read 74°C or more. If not, fry again and check again.",{piece:"fried",tags:[["temp","74°C inside"]]}),
 D("drain","Drain on the rack","Lift it out and drain on the rack for 1 minute.",{piece:"rack",tags:[["time","1 min"]]})]},

{id:"season",g:"Fries",n:"Fries seasoning",dot:"#e07a3c",v:"bowl",steps:[
 A("Fine salt","SALT",17,"g","powder",C.salt,.06,"Add the fine salt."),
 A("Kashmiri chilli","KASHMIRI",10,"g","powder",C.kash,.04,"Add the Kashmiri chilli powder.",{mc:"#e46a4a"}),
 A("Garlic powder","GARLIC",6,"g","powder",C.garlic,.025,"Add the garlic powder."),
 A("Onion powder","ONION",6,"g","powder",C.onion,.025,"Add the onion powder."),
 A("Sugar","SUGAR",3,"g","powder",C.sugar,.012,"Add the sugar."),
 A("Black pepper","PEPPER",2,"g","powder",C.bpep,.008,"Add the black pepper."),
 A("Dried oregano","OREGANO",1.5,"g","powder",C.oregano,.006,"Crush the oregano fine and add it."),
 A("MSG (optional)","MSG",4,"g","powder",C.msg,.016,"Optional: add the MSG (halal-certified)."),
 D("stir","Mix well","Mix well and keep it in a dry jar. Use 1.5 g for every 100 g of cooked fries.",{c:"#da7a4a"})]},

{id:"fries",g:"Fries",n:"Fries",dot:C.fries,v:"fryer",steps:[
 D("heat","Heat the oil","Heat the oil to 175°C.",{flame:2,heat:"175°C",tags:[["temp","175°C"]]}),
 A("Frozen fries","FRIES",500,"g","chunks",C.fries,0,"Fry straight from frozen with the basket no more than half full. Don't thaw them.",{obj:"friesRaw"}),
 D("fry","Fry until golden","Fry until golden and crisp.",{flame:2,obj:"friesCooked",tags:[["time","3–3½ min"]]}),
 D("toss","Season straight away","Tip into a steel bowl and season while hot: 1.5 g of seasoning for every 100 g.",{v:"bowl",lvl:0,obj:"friesBowl",tags:[["time","1.5 g / 100 g"]]}),
 D("timer","Serve fast","Serve within 5 minutes, while they're still crisp.",{timer:"5 min",tags:[["time","within 5 min"]]})]},
];
const BUILD_FLAV=[
 {id:"classic",n:"Classic Slider",dot:C.creamy,sauce:"cream",cheese:0},
 {id:"fireS",n:"Fire Slider",dot:"#ec7a45",sauce:"fire",cheese:0},
 {id:"cheese",n:"Cheese Slider",dot:"#ffc93c",sauce:"cream",cheese:1},
 {id:"firecheese",n:"Fire Cheese Slider",dot:"#f39a2c",sauce:"fire",cheese:1}];
for(const f of BUILD_FLAV){
 const sauceStep=f.sauce==="fire"
  ?D("layer","Fire Mayo","Spread 8 g of Fire Mayo on the bottom bun.",{layer:"fire",q:8,u:"g"})
  :D("layer","Creamy sauce","Spread 8 g of creamy sauce on the bottom bun.",{layer:"cream",q:8,u:"g"});
 const s=[
  D("toast","Toast the bun","Toast the cut side of both bun halves on a hot tawa.",{flame:1,tags:[["time","30–40 s"]]}),
  D("layer","Square bun","Bottom half of the square bun goes down first, cut side up.",{layer:"bunB",q:1,u:"pc"}),
  sauceStep,
  D("layer","Chicken patty","Add the hot chicken, fresh from the rack.",{layer:"patty",q:1,u:"pc",tags:[["temp","74°C checked"]]})];
 if(f.cheese) s.push(D("layer","Cheese slice","Lay the cheese on the hot chicken and wait 30 seconds for it to melt.",{layer:"cheese",q:18,u:"g",tags:[["time","melt 30 s"]]}));
 s.push(D("layer","Pickle slice","One pickle slice on top.",{layer:"pickle",q:5,u:"g"}));
 s.push(D("layer","Top bun","Top bun on. Serve within 10 minutes.",{layer:"bunT",q:1,u:"pc",tags:[["time","serve in 10 min"]]}));
 RECIPES.push({id:f.id,g:"Build",n:f.n,dot:f.dot,v:"board",steps:s,build:1,serve:{u:"slider",us:"sliders"}});
}

/* ---------------- helpers ---------------- */
const $=id=>document.getElementById(id);
const NS="http://www.w3.org/2000/svg";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const sv=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,w)=>{const A=hex(a),B=hex(b);return"#"+A.map((x,i)=>Math.round(x+(B[i]-x)*w).toString(16).padStart(2,"0")).join("")};
let token=0;const STOP={stop:1};
addEventListener("unhandledrejection",e=>{if(e.reason===STOP)e.preventDefault()});
const guard=pr=>{const my=token;return pr.then(v=>{if(my!==token)throw STOP;return v})};
const sleep=ms=>guard(new Promise(r=>setTimeout(r,ms)));
const anim=(el,kf,o)=>guard(RM?Promise.resolve():el.animate(kf,Object.assign({fill:"forwards",easing:"ease-in-out"},o)).finished.catch(()=>{}));
function tween(ms,fn){if(RM){fn(1);return guard(Promise.resolve())}const t0=performance.now(),my=token;return guard(new Promise(r=>{const f=t=>{if(my!==token)return r();const p=Math.min(1,(t-t0)/ms);fn(p);p<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}))}
const fmtQ=(q,u,s)=>{let x=q*s;if(u==="pc")return [Math.ceil(x),Math.ceil(x)>1?"pcs":"pc"];x=x<10?Math.round(x*10)/10:Math.round(x);return [x,u]};

/* ---------------- vessels ---------------- */
const V={
 jug:{top:150,bot:470,path:"M230 140 L410 140 L400 462 Q398 478 382 478 L258 478 Q242 478 240 462 Z",
  back:g=>{sv("path",{d:"M230 140 L410 140 L400 462 Q398 478 382 478 L258 478 Q242 478 240 462 Z",fill:"#ffffff14"},g)},
  front:g=>{sv("path",{d:"M224 134 L416 134 L405 464 Q402 486 382 486 L258 486 Q238 486 235 464 Z",fill:"none",stroke:"#e9f1f4",["stroke-width"]:6,"stroke-linejoin":"round",opacity:.85},g);
   sv("path",{d:"M416 180 Q482 186 478 270 Q474 352 408 352",fill:"none",stroke:"#e9f1f4","stroke-width":14,opacity:.8,"stroke-linecap":"round"},g);
   sv("path",{d:"M252 170 L262 440",stroke:"#ffffff70","stroke-width":8,"stroke-linecap":"round"},g);
   for(let i=0;i<4;i++)sv("line",{x1:392-i*1.2,y1:420-i*70,x2:372-i*1.2,y2:420-i*70,stroke:"#ffffff80","stroke-width":3},g)}},
 bowl:{top:258,bot:298,path:"M120 270 H520 Q512 462 320 476 Q128 462 120 270Z",
  back:g=>{sv("ellipse",{cx:320,cy:270,rx:206,ry:34,fill:"#3a2b23"},g)},
  front:g=>{sv("path",{d:"M108 268 H532 Q524 478 320 492 Q116 478 108 268Z",fill:"none",stroke:"#fff",["stroke-width"]:0},g);
   sv("path",{d:"M108 270 Q116 478 320 492 Q524 478 532 270 Q520 300 320 304 Q120 300 108 270Z",fill:"#d0281c"},g);
   sv("path",{d:"M108 270 Q116 478 320 492 Q524 478 532 270",fill:"none",stroke:"#a81a12","stroke-width":6},g);
   sv("path",{d:"M150 330 Q170 420 240 450",fill:"none",stroke:"#ffffff40","stroke-width":10,"stroke-linecap":"round"},g);
   sv("ellipse",{cx:320,cy:270,rx:212,ry:36,fill:"none",stroke:"#f04a3c","stroke-width":8},g)},
  inside:true},
 pan:{top:318,bot:462,path:"M180 318 H460 V448 Q460 470 438 470 H202 Q180 470 180 448Z",
  back:g=>{sv("ellipse",{cx:320,cy:318,rx:142,ry:22,fill:"#2b2b2b"},g)},
  front:g=>{sv("path",{d:"M176 316 H464 V448 Q464 476 438 476 H202 Q176 476 176 448Z M184 330 V448 Q184 466 202 466 H438 Q456 466 456 448 V330 Q440 340 320 342 Q200 340 184 330Z",fill:"url(#steel)","fill-rule":"evenodd"},g);
   sv("rect",{x:462,y:330,width:130,height:22,rx:11,fill:"#2a201b"},g);
   sv("ellipse",{cx:320,cy:316,rx:146,ry:24,fill:"none",stroke:"#cfd6da","stroke-width":6},g)},
  burner:true},
 fryer:{top:250,bot:468,path:"M150 250 H490 V452 Q490 474 468 474 H172 Q150 474 150 452Z",
  back:g=>{sv("rect",{x:150,y:230,width:340,height:40,fill:"#2b2b2b"},g)},
  front:g=>{sv("path",{d:"M140 226 H500 V456 Q500 484 472 484 H168 Q140 484 140 456Z M152 240 V452 Q152 472 172 472 H468 Q488 472 488 452 V240Z",fill:"url(#steel)","fill-rule":"evenodd"},g);
   sv("rect",{x:132,y:220,width:376,height:14,rx:7,fill:"#cfd6da"},g);
   sv("rect",{x:300,y:440,width:40,height:10,rx:5,fill:"#d0281c"},g)},
  burner:true,startLvl:.75,startCol:"#e8b53c"},
 tray:{top:430,bot:452,path:"M110 430 H530 V452 H110Z",
  back:g=>{},
  front:g=>{sv("path",{d:"M100 438 H540 L528 462 H112Z",fill:"url(#steel)"},g);sv("rect",{x:120,y:430,width:400,height:10,fill:"#f3efe6"},g)}},
 board:{top:440,bot:470,path:"M0 0Z",
  front:g=>{},
  back:g=>{sv("rect",{x:90,y:446,width:460,height:30,rx:14,fill:"url(#wood)"},g);sv("rect",{x:90,y:446,width:460,height:8,rx:4,fill:"#e0a76c"},g);sv("circle",{cx:520,cy:461,r:7,fill:"#6d4321"},g)}}
};

/* ---------------- state ---------------- */
let R=RECIPES[0], idx=0, scale=1, autoOn=false;
const st=$("st"), content=$("content"), objs=$("objs"), fx=$("fx"), hud=$("hud"), inside=$("inside"), under=$("under");

function stateAt(rec,i){
 const vs=V[rec.v];
 const s={v:rec.v,lvl:vs.startLvl||0,col:vs.startCol||"#ffffff",obj:null,piece:null,flame:0,stack:[]};
 for(let k=0;k<i;k++){
  const p=rec.steps[k];
  if(p.v){s.v=p.v}
  if(p.t==="add"){const w=s.lvl<=0?1:p.d/(s.lvl+p.d);if(p.d>0)s.col=mix(s.col,p.c,Math.min(1,w*1.4));s.lvl=Math.min(.92,s.lvl+p.d)}
  if(p.t==="do"&&p.c)s.col=p.c;
  if(p.mc)s.col=p.mc;
  if(p.lvl!==undefined)s.lvl=p.lvl;
  if(p.dl)s.lvl=Math.max(0,s.lvl+p.dl);
  if(p.obj)s.obj=p.obj;
  if(p.piece)s.piece=p.piece;
  if(p.shape)s.shape=p.shape;
  if(p.flame!==undefined)s.flame=p.flame;
  if(p.layer)s.stack.push(p.layer);
 }
 return s;
}

let curV=null;
function surf(v,l){const x=V[v];return x.bot-l*(x.bot-x.top)}
function drawVessel(v){
 if(curV===v)return;curV=v;
 const vb=$("vBack"),vf=$("vFront");vb.innerHTML="";vf.innerHTML="";under.innerHTML="";
 V[v].back(vb);V[v].front(vf);
 $("clipPath").setAttribute("d",V[v].path);
 if(V[v].burner){
  sv("rect",{x:190,y:480,width:260,height:16,rx:8,fill:"#2a2a2a"},under);
  const f=sv("g",{id:"flames"},under);
  for(let i=0;i<7;i++){sv("path",{d:`M${226+i*30} 482 q-10 -16 0 -34 q10 18 0 34z`,fill:i%2?"#ffb02e":"#4aa3ff"},f)}
 }
}
function setFlame(n){const f=$("flames");if(!f)return;f.style.opacity=n?1:0;f.style.transform=`scaleY(${n===2?1.25:.75})`;f.style.transformOrigin="320px 482px"}
function setLevel(v,l,c){content.setAttribute("y",surf(v,l));content.setAttribute("fill",c);const e=$("surfE");if(v==="bowl"&&l>0.005){e.style.display="";e.setAttribute("cy",surf(v,l));e.setAttribute("fill",c)}else e.style.display="none"}

/* objects */
function drawObj(s){
 objs.innerHTML="";inside.innerHTML="";$("surfO").innerHTML="";
 const o=s.obj;
 if(o==="chunks"&&s.v==="bowl"){for(let i=0;i<11;i++){const x=180+((i*53)%280),y=surf("bowl",Math.max(s.lvl,.18))-30+((i*17)%24);sv("rect",{x,y,width:46,height:34,rx:12,fill:i%2?C.thigh:C.chick,stroke:"#00000022"},objs)}}
 if(o==="mince"&&s.v==="bowl"){for(let i=0;i<70;i++){const x=130+((i*37)%380),y=surf("bowl",s.lvl)-14+((i*23)%46);sv("circle",{cx:x,cy:y,r:3+(i%3),fill:i%3?"#d9917a":"#f4c8b6"},$("surfO"))}}
 if(o==="squares"){for(let i=0;i<4;i++){patty(140+i*95,372,80,"#eaa996",objs)}}
 if(o==="fillet"){sv("path",{d:"M170 440 Q150 380 230 360 Q330 330 430 370 Q500 400 470 440Z",fill:C.chick,stroke:"#d89c87","stroke-width":3},objs);sv("path",{d:"M210 410 Q300 380 420 400",stroke:"#ffffff66","stroke-width":5,fill:"none"},objs)}
 if(o==="flat"){sv("rect",{x:140,y:418,width:360,height:26,rx:13,fill:C.chick,stroke:"#d89c87","stroke-width":3},objs)}
 if(o==="cut"){for(let i=0;i<4;i++)sv("rect",{x:132+i*96,y:418,width:84,height:26,rx:6,fill:C.chick,stroke:"#d89c87","stroke-width":3},objs)}
 if(o==="friesRaw"||o==="friesCooked"){basket(o==="friesCooked"?260:150,o==="friesCooked"?"#e7a43a":"#f6e3a8")}
 if(o==="friesBowl"){for(let i=0;i<26;i++){const x=150+((i*41)%330),y=214+((i*29)%46);sv("rect",{x,y,width:12,height:60,rx:4,fill:"#eaa83c",transform:`rotate(${(i*37)%80-40} ${x} ${y})`},objs)}}
 if(o==="shreds"&&s.v==="bowl"){for(let i=0;i<60;i++){const x=150+((i*37)%340),y=surf("bowl",Math.max(s.lvl,.2))-12+((i*19)%30);sv("line",{x1:x,y1:y,x2:x+18+(i%4)*4,y2:y+((i%3)-1)*5,stroke:i%5===0?"#f08a2c":"#dfeec4","stroke-width":4,"stroke-linecap":"round"},$("surfO"))}}
 if(o==="cubes"){for(let i=0;i<14;i++)sv("rect",{x:150+(i%7)*48,y:i<7?400:424,width:36,height:20,rx:5,fill:C.chick,stroke:"#d89c87","stroke-width":2},objs)}
 if(o==="rounds"){for(let i=0;i<2;i++)sv("rect",{x:170+i*160,y:410,width:140,height:34,rx:17,fill:C.chick,stroke:"#d89c87","stroke-width":3},objs)}
 if(o==="steaks"){for(let i=0;i<3;i++)sv("rect",{x:128+i*132,y:424,width:116,height:20,rx:10,fill:C.chick,stroke:"#d89c87","stroke-width":3},objs)}
 if(o==="stripsRaw"){for(let i=0;i<7;i++)sv("rect",{x:140+i*52,y:400,width:34,height:46,rx:10,fill:C.chick,stroke:"#d89c87","stroke-width":2},objs)}
 if(o&&o.startsWith("plate:"))drawPlate(o.split(":"));
 if(s.piece)drawPiece(s.piece,s.shape);
 if(s.stack.length)drawStack(s.stack);
}
function patty(x,y,w,col,parent,crumb,h){h=h||w*0.5;const g=sv("g",{},parent);sv("path",{d:`M${x} ${y} l14 -10 h${w} l-14 10z`,fill:mix(col,"#ffffff",.35)},g);sv("rect",{x,y,width:w,height:h,rx:6,fill:col},g);sv("path",{d:`M${x+w} ${y} l14 -10 v${h} l-14 10z`,fill:mix(col,"#000000",.25)},g);if(crumb)for(let i=0;i<9;i++)sv("circle",{cx:x+8+((i*23)%(w-14)),cy:y+6+((i*13)%Math.max(4,h-10)),r:2.5,fill:mix(col,"#ffffff",.45)},g);return g}
function basket(y,col){const g=sv("g",{id:"basket"},objs);sv("rect",{x:230,y,width:180,height:110,rx:10,fill:"#00000000",stroke:"#cfd6da","stroke-width":5},g);for(let i=0;i<6;i++)sv("line",{x1:230+i*30,y1:y,x2:230+i*30,y2:y+110,stroke:"#cfd6da88","stroke-width":2},g);sv("path",{d:`M410 ${y+10} H560`,stroke:"#2a201b","stroke-width":14,"stroke-linecap":"round"},g);for(let i=0;i<16;i++)sv("rect",{x:240+((i*29)%160),y:y+40+((i*13)%55),width:10,height:58,rx:3,fill:col,transform:`rotate(${(i*31)%50-25} ${245+((i*29)%160)} ${y+60})`},g);return g}
const PIECE={raw:"#eaa996",floured:"#f3ead8",wet:"#f2e2bd",fried:"#c9802f",rack:"#c9802f"};
function drawPiece(p,shape){
 if(p==="floured"){sv("ellipse",{cx:320,cy:222,rx:110,ry:16,fill:"#efdfc2"},objs)}
 const y=p==="fried"?380:p==="rack"?150:190,col=PIECE[p],crumb=p==="fried"||p==="rack";
 let g;
 if(!shape)g=patty(260,y,120,col,objs,crumb);
 else{g=sv("g",{},objs);const dk=mix(col,"#000000",.22),lt=mix(col,"#ffffff",.3);const dots=[];
  if(shape==="wing"){for(let i=0;i<3;i++){sv("ellipse",{cx:262+i*58,cy:y+30,rx:27,ry:19,fill:col,stroke:dk,"stroke-width":3},g);dots.push([262+i*58,y+30,22])}}
  else if(shape==="piece"){sv("path",{d:`M250 ${y+8} q60 -22 100 10 q18 18 0 36 q-40 30 -100 8 q-24 -26 0 -54z`,fill:col,stroke:dk,"stroke-width":3},g);sv("rect",{x:348,y:y+22,width:44,height:12,rx:6,fill:"#f3ead8"},g);sv("circle",{cx:394,cy:y+22,r:9,fill:"#f3ead8"},g);sv("circle",{cx:394,cy:y+36,r:9,fill:"#f3ead8"},g);dots.push([300,y+30,40])}
  else if(shape==="bites"){for(let i=0;i<7;i++){const cx=262+(i%4)*40+(i>3?20:0),cy=y+18+(i>3?26:0);sv("circle",{cx,cy,r:17,fill:col,stroke:dk,"stroke-width":2},g);dots.push([cx,cy,12])}}
  else if(shape==="strip"){for(let i=0;i<3;i++){sv("rect",{x:250,y:y+i*20,width:140,height:16,rx:8,fill:col,stroke:dk,"stroke-width":2},g);dots.push([320,y+i*20+8,60])}}
  else if(shape==="round"){sv("rect",{x:250,y,width:150,height:50,rx:25,fill:col,stroke:dk,"stroke-width":3},g);sv("path",{d:`M266 ${y+10} q50 -8 110 0`,stroke:lt,"stroke-width":5,fill:"none","stroke-linecap":"round"},g);dots.push([325,y+25,60])}
  else if(shape==="steak"){sv("rect",{x:236,y:y+12,width:170,height:26,rx:12,fill:col,stroke:dk,"stroke-width":3},g);dots.push([320,y+25,70])}
  if(crumb)dots.forEach(([cx,cy,r],k)=>{for(let i=0;i<5;i++)sv("circle",{cx:cx-r*.6+((i*29+k*7)%(r*1.2)),cy:cy-6+((i*11)%12),r:2.4,fill:lt},g)});
 }
 g.id="piece";
 if(p==="rack"){for(let i=0;i<7;i++)sv("line",{x1:220+i*30,y1:y+62,x2:220+i*30,y2:y+76,stroke:"#cfd6da","stroke-width":3},objs);sv("rect",{x:210,y:y+74,width:220,height:6,rx:3,fill:"#cfd6da"},objs)}
}
const LAYER={bunB:{h:36,c:"#e3a25a"},cream:{h:8,c:C.creamy},fire:{h:8,c:"#e2552b"},patty:{h:40,c:"#c27a31"},cheese:{h:7,c:"#ffc93c"},pickle:{h:9,c:"#8cc063"},bunT:{h:58,c:"#d98f3f"},
 lettuce:{h:12,c:"#7cc24a"},tomato:{h:10,c:"#e0402f"},fillet:{h:44,c:"#c9802f"},steak:{h:24,c:"#c27a31"},tortilla:{h:8,c:"#f1dcae"},strips:{h:22,c:"#c9802f"},slaw:{h:16,c:"#f2efe2"},friesL:{h:26,c:"#f2c24e"},rollB:{h:34,c:"#eab06a"},rollT:{h:48,c:"#dc9a4e"},cone:{h:96,c:"#d9a35a"},swirl:{h:96,c:"#fbf1d6"}};
function drawPlate(a){
 const kind=a[1],n=+(a[2]||1),col=a[3]?"#"+a[3]:"#c9802f";
 if(kind==="cup"){sv("path",{d:"M250 230 L390 230 L374 450 Q372 462 360 462 L280 462 Q268 462 266 450Z",fill:col},objs);sv("path",{d:"M246 222 H394 V236 H246Z",fill:"#ffffff"},objs);sv("rect",{x:330,y:150,width:12,height:90,rx:4,fill:"#d7261c",transform:"rotate(12 336 200)"},objs);sv("path",{d:"M262 260 L272 440",stroke:"#ffffff55","stroke-width":8,"stroke-linecap":"round"},objs);return}
 if(kind==="tub"){sv("path",{d:"M220 360 H420 L404 450 Q402 462 390 462 H250 Q238 462 236 450Z",fill:"#ffffff"},objs);sv("ellipse",{cx:320,cy:360,rx:100,ry:18,fill:col},objs);for(let i=0;i<16;i++)sv("circle",{cx:240+(i*23)%160,cy:354+(i*7)%14,r:3,fill:mix(col,"#000000",.25)},objs);return}
 sv("path",{d:"M150 380 H490 L462 456 Q458 466 446 466 H194 Q182 466 178 456Z",fill:"#ffffff"},objs);
 for(let i=0;i<8;i++)sv("path",{d:`M${166+i*42} 384 l18 0 l-14 80 l-18 0z`,fill:"#d7261c"},objs);
 sv("rect",{x:146,y:374,width:348,height:12,rx:6,fill:"#f3efe6"},objs);
 for(let i=0;i<n;i++){const cx=200+((i*61)%240),cy=372-((i*23)%34);
  if(kind==="wings"){sv("ellipse",{cx,cy,rx:30,ry:19,fill:col,stroke:mix(col,"#000000",.25),"stroke-width":3},objs)}
  else if(kind==="pieces"){sv("path",{d:`M${cx-40} ${cy-10} q50 -22 84 8 q14 16 0 30 q-34 24 -84 6 q-20 -22 0 -44z`,fill:col,stroke:mix(col,"#000000",.25),"stroke-width":3},objs)}
  else if(kind==="bites"){sv("circle",{cx,cy,r:20,fill:col,stroke:mix(col,"#000000",.25),"stroke-width":2},objs)}
  else if(kind==="popcorn"){for(let k=0;k<5;k++)sv("circle",{cx:cx-20+k*10,cy:cy-((k*13)%18),r:11,fill:col,stroke:mix(col,"#000000",.2),"stroke-width":2},objs)}
  else if(kind==="fries"){for(let k=0;k<6;k++)sv("rect",{x:cx-24+k*9,y:cy-50+((k*11)%16),width:9,height:62,rx:3,fill:"#f2c24e",transform:`rotate(${(k*13)%24-12} ${cx} ${cy})`},objs)}
 }
 if(a[4]){const c=a[4];sv("path",{d:"M400 330 h70 l-6 40 h-58z",fill:"#ffffff"},objs);sv("ellipse",{cx:435,cy:330,rx:35,ry:8,fill:"#"+c},objs)}
}
function layerShape(type,y,parent){
 const L=LAYER[type],x=210,w=220,g=sv("g",{},parent);
 if(type==="bunT"){sv("path",{d:`M${x} ${y} q0 -${L.h} 60 -${L.h} h${w-120} q60 0 60 ${L.h}z`,fill:L.c},g);sv("path",{d:`M${x+w} ${y} l14 -10 q-2 -${L.h-10} -50 -${L.h-4} q40 ${L.h*.4} 36 ${L.h+6}z`,fill:"#a9661f"},g);sv("path",{d:`M${x+40} ${y-L.h+16} q40 -14 90 -10`,stroke:"#ffffff66","stroke-width":6,fill:"none","stroke-linecap":"round"},g)}
 else if(type==="pickle"){sv("ellipse",{cx:320,cy:y-4,rx:52,ry:9,fill:"#6fa246"},g);sv("ellipse",{cx:320,cy:y-6,rx:44,ry:6,fill:"#a9d27c"},g)}
 else if(type==="cream"||type==="fire"){sv("path",{d:`M${x+6} ${y} h${w-12} c-14 10 -30 0 -46 8 c-18 8 -34 -4 -52 4 c-18 6 -36 -4 -54 4 c-18 6 -30 -6 -40 -2z`,fill:mix(L.c,"#000000",.12)},g);sv("path",{d:`M${x+6} ${y} l12 -8 h${w-12} l-12 8z`,fill:L.c},g)}
 else if(type==="lettuce"){sv("path",{d:`M${x-14} ${y} q14 -16 30 -6 q16 -14 32 -4 q16 -14 32 -4 q16 -14 32 -4 q16 -14 32 -4 q16 -14 32 -4 q16 -14 32 -4 q14 -10 26 4 z`,fill:"#7cc24a"},g);sv("path",{d:`M${x-6} ${y-2} h${w+12}`,stroke:"#a8dd7a","stroke-width":3},g)}
 else if(type==="tomato"){for(let i=0;i<2;i++){sv("ellipse",{cx:x+60+i*100,cy:y-5,rx:56,ry:9,fill:"#e0402f"},g);sv("ellipse",{cx:x+60+i*100,cy:y-6,rx:44,ry:6,fill:"#f26b55"},g)}}
 else if(type==="fillet"){const gg=sv("g",{},g);sv("rect",{x:x-14,y:y-L.h,width:w+28,height:L.h,rx:20,fill:L.c},gg);sv("path",{d:`M${x+4} ${y-L.h+10} q${w/2} -10 ${w-8} 0`,stroke:"#e6a95c","stroke-width":5,fill:"none","stroke-linecap":"round"},gg);for(let i=0;i<14;i++)sv("circle",{cx:x+((i*37)%w),cy:y-L.h+12+((i*13)%(L.h-20)),r:2.6,fill:"#e6b36b"},gg)}
 else if(type==="steak"){sv("rect",{x:x-20,y:y-L.h,width:w+40,height:L.h,rx:12,fill:L.c},g);for(let i=0;i<12;i++)sv("circle",{cx:x-10+((i*41)%(w+20)),cy:y-L.h+6+((i*7)%(L.h-10)),r:2.4,fill:"#e6b36b"},g)}
 else if(type==="tortilla"){sv("ellipse",{cx:320,cy:y-4,rx:170,ry:12,fill:"#f1dcae"},g);for(let i=0;i<10;i++)sv("circle",{cx:180+i*30,cy:y-4+((i%3)-1)*3,r:4,fill:"#d8b77a"},g)}
 else if(type==="strips"){for(let i=0;i<2;i++){sv("rect",{x:x+10+i*104,y:y-L.h,width:96,height:L.h,rx:11,fill:L.c},g);for(let k=0;k<5;k++)sv("circle",{cx:x+22+i*104+k*16,cy:y-L.h/2,r:2.4,fill:"#e6b36b"},g)}}
 else if(type==="slaw"){sv("path",{d:`M${x} ${y} q${w/2} -${L.h*2} ${w} 0z`,fill:"#f2efe2"},g);for(let i=0;i<16;i++)sv("line",{x1:x+20+((i*29)%(w-40)),y1:y-4-((i*7)%(L.h)),x2:x+34+((i*29)%(w-40)),y2:y-6-((i*7)%(L.h)),stroke:i%3?"#bcd98d":"#f08a2c","stroke-width":3,"stroke-linecap":"round"},g)}
 else if(type==="friesL"){for(let i=0;i<14;i++)sv("rect",{x:x+10+i*14,y:y-L.h-6+((i*7)%10),width:10,height:L.h+4,rx:3,fill:"#f2c24e",transform:`rotate(${(i*17)%30-15} ${x+15+i*14} ${y-10})`},g)}
 else if(type==="rollB"){sv("rect",{x:x-6,y:y-L.h,width:w+12,height:L.h,rx:10,fill:L.c},g);sv("rect",{x:x-6,y:y-L.h,width:w+12,height:7,fill:"#f6d9a8"},g)}
 else if(type==="rollT"){sv("path",{d:`M${x-6} ${y} q0 -${L.h} ${(w+12)/2} -${L.h} q${(w+12)/2} 0 ${(w+12)/2} ${L.h}z`,fill:L.c},g);sv("path",{d:`M${x+40} ${y-L.h+14} q40 -10 80 -6`,stroke:"#ffffff66","stroke-width":6,fill:"none","stroke-linecap":"round"},g)}
 else if(type==="cone"){sv("path",{d:`M${x+50} ${y-L.h} h${w-100} l-${(w-100)/2} ${L.h}z`,fill:L.c},g);for(let i=0;i<5;i++)sv("line",{x1:x+60+i*24,y1:y-L.h,x2:x+110+i*8,y2:y-10,stroke:"#b5802f","stroke-width":2},g)}
 else if(type==="swirl"){for(let i=0;i<4;i++)sv("ellipse",{cx:320,cy:y-12-i*22,rx:62-i*13,ry:16,fill:i%2?"#fff8e6":"#fbf1d6",stroke:"#eadcb8","stroke-width":2},g);sv("path",{d:`M318 ${y-96} q6 -14 -4 -22`,stroke:"#eadcb8","stroke-width":6,fill:"none","stroke-linecap":"round"},g)}
 else if(type==="cheese"){sv("path",{d:`M${x-8} ${y} l14 -9 h${w+12} l-14 9z`,fill:"#ffd45a"},g);sv("path",{d:`M${x-8} ${y} h${w+12} v5 h-20 q-4 18 -9 0 h-120 q-5 22 -10 0 h-60 q-4 12 -9 0 h-12z`,fill:"#f5b82a"},g)}
 else{patty(x,y-L.h,w,L.c,g,type==="patty",L.h);if(type==="bunB")sv("rect",{x,y:y-L.h,width:w,height:7,fill:"#f2c98f"},g)}
 return g;
}
function drawStack(stack){let y=446;for(const t of stack){layerShape(t,y,objs);y-=LAYER[t].h+(t==="pickle"?0:2)}}

/* ---------------- real products & videos ---------------- */
const PACKS={milk:"Amul Gold full-cream milk",oil:"Fortune Sunlite sunflower oil",vinegar:"Nice synthetic white vinegar",salt:"Tata Salt",sugar:"Madhur sugar",mustard:"Veeba American mustard",garlic:"Keya garlic powder",onion:"Keya onion powder",kash:"Everest Kashmirilal chilli powder",hot:"Everest Tikhalal chilli powder",tomato:"Kissan tomato purée",maida:"Fortune maida",corn:"Weikfield corn flour",bpow:"Weikfield baking powder",oregano:"Keya oregano",cheese:"Amul cheese slices",bpep:"Keya black pepper powder",ginger:"Good Life dry ginger powder",flakes:"Keya red chilli flakes",garlicpaste:"Smith & Jones garlic paste",msg:"Ajinomoto MSG",fries:"McCain French Fries",wpep:"Keya white pepper powder",buns:"The Health Factory burger buns",rice:"Bhagirathi rice atta",mpow:"Amulya milk powder (Amul)",crumbs:"Abbie's bread crumbs",mustp:"Subhash mustard powder",pickle:"Tify gherkins"};
const PNAME={"Chilled milk":"milk","Cold milk":"milk","Sunflower oil":"oil","White vinegar":"vinegar","Salt":"salt","Fine salt":"salt","Sugar":"sugar","Mild mustard":"mustard","Garlic powder":"garlic","Onion powder":"onion","Kashmiri chilli":"kash","Hot chilli powder":"hot","Tomato paste":"tomato","Maida":"maida","Corn flour":"corn","Corn flour + 10 ml water":"corn","Baking powder":"bpow","Dried oregano":"oregano","Cheese slice":"cheese","Black pepper":"bpep","Dry ginger":"ginger","Chilli flakes":"flakes","Garlic paste":"garlicpaste","MSG (optional)":"msg","Frozen fries":"fries","White pepper":"wpep","Bottom bun":"buns","Top bun":"buns","Rice flour":"rice","Milk powder":"mpow","Breadcrumbs":"crumbs","Mustard powder":"mustp","Pickle slice":"pickle"};
const packOf=p=>PNAME[p.n]||null;
const VIDS={"mayo:Chilled milk":50533,"mayo:Sugar":12909,"mayo:Blend once more":3803,"creamy:Sugar":12909,"creamy:Whisk it smooth":50026,"fire:Sunflower oil":24825,"fire:Kashmiri chilli":28392,"fire:Hot chilli powder":28392,"fire:Sugar":12909,"fire:Boil 5 minutes":3804,"fire:Boil until glossy":3804,"firemayo:Stir until even":50026,"brine:Salt":22024,"brine:Sugar":12909,"filletB:Boneless breast":26634,"filletB:Open and flatten":26634,"flour:Maida":42464,"flour:Black pepper":52462,"flour:Sugar":12909,"flour:Whisk it even":1669,"dip:Cold milk":8425,"dip:Egg":43047,"dip:Whisk smooth":50026,"fry:Heat the oil":13935,"fry:Fry it":32507,"season:Kashmiri chilli":28392,"season:Sugar":12909,"season:Black pepper":52462,"fries:Heat the oil":13935,"fries:Fry until golden":9278,"fries:Serve fast":47159,"classic:Top bun":3537,"fireS:Top bun":3537,"cheese:Top bun":3537,"firecheese:Top bun":3537};
const vidOf=p=>VIDS[R.id+":"+p.n]||null;
let pcN=0;
function packCard(k,x,y,w,h){
 const g=sv("g",{},fx),id="pc"+(++pcN);
 const cp=sv("clipPath",{id},g);sv("rect",{x,y,width:w,height:h,rx:14},cp);
 sv("rect",{x:x-6,y:y-6,width:w+12,height:h+12,rx:19,fill:"#ffffff"},g);
 const im=sv("image",{x,y,width:w,height:h,preserveAspectRatio:"xMidYMid meet","clip-path":`url(#${id})`},g);im.setAttribute("href",pimg(k));
 g.style.transformOrigin=`${x+w/2}px ${y+h/2}px`;
 return g;
}

/* ---------------- source objects ---------------- */
function bottle(label,col){
 const g=sv("g",{},fx);
 sv("rect",{x:380,y:30,width:90,height:130,rx:16,fill:"#ffffff"},g);
 sv("rect",{x:384,y:60,width:82,height:96,rx:12,fill:col,opacity:.95},g);
 sv("rect",{x:408,y:6,width:34,height:30,rx:6,fill:"#ffffff"},g);
 sv("rect",{x:404,y:0,width:42,height:12,rx:5,fill:"#d0281c"},g);
 sv("rect",{x:384,y:86,width:82,height:38,fill:"#1b1411"},g);
 const t=sv("text",{x:425,y:111,"text-anchor":"middle",fill:"#ffc72e","font-size":label.length>7?11:14},g);t.textContent=label;
 g.style.transformOrigin="425px 90px";
 return g;
}
function spoon(col){
 const g=sv("g",{},fx);
 sv("rect",{x:400,y:94,width:150,height:14,rx:7,fill:"#cfd6da"},g);
 sv("ellipse",{cx:368,cy:101,rx:44,ry:24,fill:"#e6ebee"},g);
 sv("ellipse",{cx:368,cy:94,rx:36,ry:15,fill:col,stroke:"#00000022"},g);
 g.style.transformOrigin="470px 101px";
 return g;
}
function tag(text,x,y){
 const g=sv("g",{},hud);const w=Math.max(90,text.length*15+28);
 sv("rect",{x:x-w/2,y:y-26,width:w,height:46,rx:23,fill:"#ffc72e"},g);
 const t=sv("text",{x,y:y+6,"text-anchor":"middle",fill:"#1b1411","font-size":22},g);t.textContent=text;
 anim(g,[{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"translateY(0)"}],{duration:300});
 return g;
}

/* ---------------- step animations ---------------- */
async function playAdd(p,before,after,my){
 const v=after.v, sY=surf(v,Math.max(after.lvl,.04));
 const q=fmtQ(p.q,p.u,scale);
 tag(`${q[0]} ${q[1]}`,180,70);
 if(p.k==="liquid"){
  const pk=packOf(p);
  const b=pk?packCard(pk,372,10,110,150):bottle(p.s,p.c);
  if(pk){await anim(b,[{transform:"translate(60px,-30px) scale(1.25)",opacity:0},{transform:"translate(0,0) scale(1.25)",opacity:1,offset:.4},{transform:"translate(0,0) scale(1.25)",offset:.75},{transform:"translate(0,0) rotate(-72deg)"}],{duration:1500})}
  else await anim(b,[{transform:"translate(60px,-40px) rotate(0)"},{transform:"translate(0,0) rotate(-72deg)"}],{duration:650});
  if(my!==token)return;
  const sx=pk?344:356,sy0=pk?104:64;
  const stream=sv("path",{d:`M${sx} ${sy0} Q340 ${(sy0+sY)/2} 336 ${sY}`,stroke:p.c,"stroke-width":12,fill:"none","stroke-linecap":"round",opacity:.95},fx);
  const L=stream.getTotalLength?stream.getTotalLength():400;stream.style.strokeDasharray=L;stream.style.strokeDashoffset=L;
  await anim(stream,[{strokeDashoffset:L},{strokeDashoffset:0}],{duration:350,easing:"ease-in"});
  if(p.blend)blender(after,1800);
  await tween(p.blend?1800:1100,t=>{setLevel(v,before.lvl+(after.lvl-before.lvl)*t,mix(before.col,after.col,t))});
  if(my!==token)return;
  await anim(stream,[{strokeDashoffset:0},{strokeDashoffset:-L}],{duration:300});
  await anim(b,[{transform:"translate(0,0) rotate(-72deg)"},{transform:"translate(80px,-60px) rotate(0)",opacity:0}],{duration:450});
 }else if(p.k==="powder"){
  const pk=packOf(p);
  if(pk){const c=packCard(pk,486,22,104,136);await anim(c,[{transform:"translateY(-40px) scale(.8)",opacity:0},{transform:"translateY(0) scale(1)",opacity:1}],{duration:600})}
  const sp=spoon(p.c);
  await anim(sp,[{transform:"translate(60px,-30px) rotate(0)"},{transform:"translate(0,0) rotate(0)"}],{duration:450});
  await anim(sp,[{transform:"rotate(0)"},{transform:"rotate(-32deg)"}],{duration:350});
  const n=Math.min(46,10+p.q*scale/3|0);
  const parts=[];
  for(let i=0;i<n;i++){const c=sv("circle",{cx:340+(i%7)*4,cy:110,r:2+(i%3),fill:p.c,stroke:p.c==="#ffffff"||p.c==="#fffdf6"?"#d8c8b0":"none","stroke-width":.6},fx);parts.push(anim(c,[{transform:"translate(0,0)",opacity:1},{transform:`translate(${(i*37%90)-45}px,${sY-112}px)`,opacity:.9}],{duration:650+(i%5)*90,delay:i*22,easing:"cubic-bezier(.5,0,1,1)"}))}
  tween(900,t=>setLevel(v,before.lvl+(after.lvl-before.lvl)*t,mix(before.col,after.col,t)));
  await Promise.all(parts);
  await anim(sp,[{transform:"rotate(-32deg)"},{transform:"translate(80px,-40px) rotate(0)",opacity:0}],{duration:400});
 }else if(p.k==="paste"){
  const pk=packOf(p);
  if(pk){const c=packCard(pk,486,22,104,136);await anim(c,[{transform:"translateY(-40px) scale(.8)",opacity:0},{transform:"translateY(0) scale(1)",opacity:1}],{duration:600})}
  const g=sv("g",{},fx);
  sv("path",{d:"M290 70 q30 -36 60 0 q22 26 -6 44 q-24 14 -48 0 q-28 -18 -6 -44z",fill:p.c,stroke:"#00000022"},g);
  sv("path",{d:"M304 78 q14 -12 28 -2",stroke:"#ffffff88","stroke-width":5,fill:"none","stroke-linecap":"round"},g);
  g.style.transformOrigin="320px 110px";
  await anim(g,[{transform:"translateY(-80px)"},{transform:`translateY(${sY-110}px) scale(1.1,.6)`}],{duration:700,easing:"cubic-bezier(.5,0,1,1)"});
  await tween(700,t=>setLevel(v,before.lvl+(after.lvl-before.lvl)*t,mix(before.col,after.col,t)));
  await anim(g,[{opacity:1},{opacity:0}],{duration:250});
 }else if(p.k==="egg"){
  const e=sv("ellipse",{cx:320,cy:80,rx:30,ry:40,fill:"#f3e2c9",stroke:"#d9b98f","stroke-width":3},fx);
  await anim(e,[{transform:"translateY(-60px)"},{transform:"translateY(0)"}],{duration:450});
  const crack=sv("path",{d:"M292 80 l10 -8 l8 10 l10 -10 l8 10 l10 -8 l12 8",stroke:"#8a6a45","stroke-width":3,fill:"none"},fx);
  await sleep(RM?0:300);crack.remove();e.remove();
  const y=sv("g",{},fx);sv("ellipse",{cx:320,cy:100,rx:30,ry:16,fill:"#fffaf0"},y);sv("circle",{cx:320,cy:98,r:13,fill:"#f2a51c"},y);
  await anim(y,[{transform:"translateY(0)"},{transform:`translateY(${sY-104}px)`}],{duration:550,easing:"cubic-bezier(.5,0,1,1)"});
  await tween(500,t=>setLevel(v,before.lvl+(after.lvl-before.lvl)*t,mix(before.col,after.col,t)));
 }else if(p.k==="chunks"){
  const parts=[];const col=p.c;
  if(after.obj==="fillet"){const f=sv("path",{d:"M170 440 Q150 380 230 360 Q330 330 430 370 Q500 400 470 440Z",fill:col},fx);parts.push(anim(f,[{transform:"translateY(-340px)"},{transform:"translateY(0)"}],{duration:700,easing:"cubic-bezier(.4,0,.6,1.3)"}))}
  else if(after.obj==="friesRaw"){const g=sv("g",{},fx);for(let i=0;i<16;i++)sv("rect",{x:240+((i*29)%160),y:60+((i*13)%55),width:10,height:58,rx:3,fill:"#f6e3a8"},g);parts.push(anim(g,[{transform:"translateY(-60px)",opacity:0},{transform:"translateY(90px)",opacity:1}],{duration:700}))}
  else{for(let i=0;i<9;i++){const r=sv("rect",{x:290+(i%3)*24,y:60,width:42,height:30,rx:10,fill:i%2?C.thigh:col,stroke:"#00000022"},fx);parts.push(anim(r,[{transform:"translate(0,-40px) rotate(0)"},{transform:`translate(${(i*53%220)-110}px,${surf(v,Math.max(after.lvl,.18))-70}px) rotate(${i*40}deg)`}],{duration:700+i*40,delay:i*60,easing:"cubic-bezier(.5,0,1,1)"}))}}
  tween(800,t=>setLevel(v,before.lvl+(after.lvl-before.lvl)*t,mix(before.col,after.col,t)));
  await Promise.all(parts);
 }
}
function blender(s,ms){
 const g=sv("g",{},fx);const y=surf(s.v,Math.max(s.lvl,.2));
 sv("rect",{x:306,y:-20,width:28,height:y-30,rx:8,fill:"#e6ebee"},g);
 sv("rect",{x:296,y:-60,width:48,height:80,rx:14,fill:"#d0281c"},g);
 sv("path",{d:`M292 ${y-30} h56 l-8 24 h-40z`,fill:"#cfd6da"},g);
 anim(g,[{transform:"translateY(-260px)"},{transform:"translateY(60px)"}],{duration:350});
 const sw=sv("g",{},inside);for(let i=0;i<3;i++)sv("ellipse",{cx:320,cy:y+30+i*30,rx:120-i*25,ry:10,fill:"none",stroke:"#ffffff66","stroke-width":4,"stroke-dasharray":"30 20"},sw);
 sw.style.transformOrigin="320px 380px";
 anim(sw,[{transform:"scaleX(1)"},{transform:"scaleX(-1)"},{transform:"scaleX(1)"}],{duration:500,iterations:Math.ceil(ms/500)});
 const myb=token;setTimeout(()=>{if(myb!==token)return;anim(g,[{transform:"translateY(60px)"},{transform:"translateY(-300px)"}],{duration:350});sw.remove()},RM?0:ms);
}
function thermo(target,x=470,y=120){
 const g=sv("g",{},hud);
 sv("rect",{x,y,width:120,height:64,rx:16,fill:"#ffffff"},g);
 const t=sv("text",{x:x+60,y:y+43,"text-anchor":"middle","font-size":30,fill:"#d0281c"},g);
 sv("rect",{x:x+56,y:y+64,width:8,height:120,rx:4,fill:"#cfd6da"},g);
 return {g,t};
}
async function count(t,from,to,ms,suffix="°C"){await tween(ms,p=>{t.textContent=Math.round(from+(to-from)*p)+suffix})}
function timer(label){
 const g=sv("g",{},hud);
 sv("circle",{cx:520,cy:110,r:62,fill:"#1b1411",stroke:"#ffffff22","stroke-width":12},g);
 const ring=sv("circle",{cx:520,cy:110,r:62,fill:"none",stroke:"#ffc72e","stroke-width":12,"stroke-linecap":"round",transform:"rotate(-90 520 110)"},g);
 const L=2*Math.PI*62;ring.style.strokeDasharray=L;ring.style.strokeDashoffset=L;
 const t=sv("text",{x:520,y:120,"text-anchor":"middle","font-size":label.length>7?18:label.length>5?22:30,fill:"#fff"},g);t.textContent=label;
 return anim(ring,[{strokeDashoffset:L},{strokeDashoffset:0}],{duration:1800,easing:"linear"});
}
async function playDo(p,before,after,my){
 const v=after.v;
 if(p.a==="blend"){blender(before,1600);await tween(1600,t=>setLevel(v,before.lvl+(after.lvl-before.lvl)*t,mix(before.col,after.col,t)));await sleep(RM?0:400);drawObj(after)}
 else if(p.a==="whisk"||p.a==="stir"||p.a==="toss"){
  const g=sv("g",{},fx);const y=surf(v,Math.max(before.lvl,.25));
  if(p.a==="whisk"){sv("rect",{x:316,y:y-200,width:10,height:150,rx:5,fill:"#2a201b"},g);for(let i=0;i<4;i++)sv("ellipse",{cx:321,cy:y-20,rx:10+i*8,ry:40,fill:"none",stroke:"#e6ebee","stroke-width":3},g)}
  else{sv("rect",{x:314,y:y-210,width:14,height:200,rx:7,fill:"#c98b4f"},g);sv("ellipse",{cx:321,cy:y-6,rx:22,ry:12,fill:"#c98b4f"},g)}
  g.style.transformOrigin=`321px ${y-200}px`;
  const n=RM?0:4;
  if(p.a==="toss"){const items=[...objs.children];items.forEach((e,i)=>anim(e,[{transform:"translateY(0)"},{transform:`translateY(-${40+(i%4)*20}px)`},{transform:"translateY(0)"}],{duration:500,iterations:2,delay:i*15}));
   const parts=[];for(let i=0;i<40;i++){const c=sv("circle",{cx:250+(i*13)%140,cy:120,r:2.5,fill:"#e46a4a"},fx);parts.push(anim(c,[{transform:"translateY(0)"},{transform:`translateY(${200+(i%5)*10}px)`}],{duration:700,delay:i*20,easing:"cubic-bezier(.5,0,1,1)"}))}
   g.remove();await Promise.all(parts)}
  else{const a=anim(g,[{transform:"rotate(-14deg) translateX(-60px)"},{transform:"rotate(14deg) translateX(60px)"}],{duration:380,iterations:n,direction:"alternate"});
   await Promise.all([a,tween(1500,t=>setLevel(v,before.lvl+(after.lvl-before.lvl)*t,mix(before.col,after.col,t)))]);
   await anim(g,[{opacity:1},{opacity:0}],{duration:250})}
 }
 else if(p.a==="heat"){setFlame(after.flame);const th=thermo(0);await count(th.t,20,p.heat==="warm"?60:175,1700);if(p.heat==="warm")th.t.textContent="warm"}
 else if(p.a==="boil"){setFlame(2);
  const bub=[];const y=surf(v,before.lvl);
  for(let i=0;i<18;i++){const c=sv("circle",{cx:200+(i*31)%240,cy:V[v].bot-8,r:4+(i%4)*2,fill:"#ffffff55"},inside);bub.push(anim(c,[{transform:"translateY(0)",opacity:1},{transform:`translateY(${y-V[v].bot}px)`,opacity:0}],{duration:900,delay:(i%6)*140,iterations:2}))}
  for(let i=0;i<3;i++){const s=sv("path",{d:`M${270+i*50} ${y-20} q-14 -30 0 -60 q14 -30 0 -60`,stroke:"#ffffff55","stroke-width":6,fill:"none","stroke-linecap":"round"},fx);anim(s,[{transform:"translateY(0)",opacity:.8},{transform:"translateY(-40px)",opacity:0}],{duration:1200,iterations:2,delay:i*200})}
  await Promise.all([tween(1800,t=>setLevel(v,before.lvl,mix(before.col,after.col,t))),...bub]);
  if(p.timer)await timer(p.timer)}
 else if(p.a==="chill"||p.a==="freeze"){
  if(after.flame===0)setFlame(0);
  const g=sv("g",{},hud);
  sv("rect",{x:0,y:0,width:640,height:540,fill:p.a==="freeze"?"#9fd2ff":"#bfe3ff",opacity:.18},g);
  const fl=sv("g",{},g);for(let i=0;i<6;i++)sv("line",{x1:320,y1:110,x2:320+Math.cos(i*Math.PI/3)*44,y2:110+Math.sin(i*Math.PI/3)*44,stroke:"#ffffff","stroke-width":7,"stroke-linecap":"round"},fl);
  sv("circle",{cx:320,cy:110,r:10,fill:"#fff"},fl);fl.style.transformOrigin="320px 110px";
  const t=sv("text",{x:320,y:200,"text-anchor":"middle","font-size":30,fill:"#fff"},g);t.textContent=p.a==="freeze"?"Freezer":"Fridge · 5°C";
  anim(g,[{opacity:0},{opacity:1}],{duration:400});
  const a=anim(fl,[{transform:"rotate(0) scale(.6)"},{transform:"rotate(120deg) scale(1)"}],{duration:1400});
  if(p.timer){await sleep(RM?0:500);await timer(p.timer)}else await a}
 else if(p.a==="timer"){await timer(p.timer||"")}
 else if(p.a==="drain"){
  if(after.piece==="rack"){const pc=$("piece");if(pc)await anim(pc,[{transform:"translateY(0)"},{transform:"translateY(-230px)"}],{duration:900});drawObj(after);const d=[];for(let i=0;i<5;i++){const c=sv("ellipse",{cx:260+i*30,cy:236,rx:4,ry:7,fill:"#e8b53c"},fx);d.push(anim(c,[{transform:"translateY(0)",opacity:1},{transform:"translateY(80px)",opacity:0}],{duration:700,delay:i*120,iterations:2}))}await Promise.all(d)}
  else{await tween(1400,t=>setLevel(v,before.lvl*(1-t),before.col))}}
 else if(p.a==="press"){
  drawVessel("tray");setLevel("tray",0,before.col);objs.innerHTML="";
  for(let i=0;i<4;i++){
   const blob=sv("path",{d:`M${150+i*95} 420 q20 -40 50 -20 q30 -10 26 20 q4 20 -36 20 q-46 4 -40 -20z`,fill:"#eaa996"},fx);
   const m=sv("rect",{x:136+i*95,y:330,width:88,height:60,rx:4,fill:"none",stroke:"#e6ebee","stroke-width":6},fx);
   await anim(m,[{transform:"translateY(-120px)"},{transform:"translateY(40px)"}],{duration:RM?0:320});
   blob.remove();patty(140+i*95,372,80,"#eaa996",objs);
   await anim(m,[{transform:"translateY(40px)"},{transform:"translateY(-200px)",opacity:0}],{duration:RM?0:260});
  }}
 else if(p.a==="roll"){
  const pin=sv("g",{},fx);sv("rect",{x:150,y:330,width:300,height:36,rx:18,fill:"#d9a066"},pin);sv("rect",{x:100,y:340,width:56,height:16,rx:8,fill:"#a86d36"},pin);sv("rect",{x:444,y:340,width:56,height:16,rx:8,fill:"#a86d36"},pin);
  const f=objs.firstChild;
  await anim(pin,[{transform:"translateX(-60px)"},{transform:"translateX(80px)"},{transform:"translateX(-40px)"}],{duration:1400});
  drawObj(after);await anim(pin,[{opacity:1},{opacity:0}],{duration:300})}
 else if(p.a==="cut"){
  const k=sv("g",{},fx);sv("path",{d:"M0 0 h22 v150 l-22 30z",fill:"#e6ebee"},k);sv("rect",{x:0,y:-70,width:22,height:70,rx:6,fill:"#1b1411"},k);
  for(const x of [222,318,414]){k.setAttribute("transform",`translate(${x-11} 240)`);await anim(k,[{transform:"translateY(-60px)"},{transform:"translateY(20px)"}],{duration:RM?0:300});sv("line",{x1:x,y1:416,x2:x,y2:446,stroke:"#1b1411","stroke-width":4},objs)}
  k.remove();await sleep(RM?0:250);drawObj(after)}
 else if(p.a==="coat"||p.a==="dip"){
  const bowl=sv("g",{},under);sv("ellipse",{cx:320,cy:250,rx:150,ry:30,fill:p.a==="dip"?"#f6e9c6":"#efdfc2"},bowl);
  const pc=$("piece")||patty(260,190,120,"#eaa996",objs);
  await anim(pc,[{transform:"translateY(0)"},{transform:"translateY(50px)"},{transform:"translateY(0)"}],{duration:900});
  drawObj(after);
  const parts=[];for(let i=0;i<24;i++){const c=sv(p.a==="dip"?"ellipse":"circle",p.a==="dip"?{cx:270+(i*9)%110,cy:260,rx:3,ry:6,fill:"#f2e2bd"}:{cx:270+(i*9)%110,cy:240,r:3,fill:"#f6f1e6"},fx);parts.push(anim(c,p.a==="dip"?[{transform:"translateY(0)",opacity:1},{transform:"translateY(60px)",opacity:0}]:[{transform:"translate(0,0)",opacity:1},{transform:`translate(${(i%7)*8-24}px,-${30+(i%5)*10}px)`,opacity:0}],{duration:700,delay:i*25}))}
  await Promise.all(parts);bowl.remove()}
 else if(p.a==="fry"){
  setFlame(2);
  if(before.obj==="friesRaw"){const b=$("basket");if(b)await anim(b,[{transform:"translateY(0)"},{transform:"translateY(110px)"}],{duration:700})}
  else{const pc=$("piece");if(pc)await anim(pc,[{transform:"translateY(0)"},{transform:"translateY(190px)"}],{duration:700})}
  drawObj(after);
  const bub=[];for(let i=0;i<26;i++){const c=sv("circle",{cx:180+(i*23)%280,cy:450,r:3+(i%3)*2,fill:"#fff3c4aa"},fx);bub.push(anim(c,[{transform:"translateY(0)",opacity:1},{transform:`translateY(-${150+(i%4)*20}px)`,opacity:0}],{duration:600,delay:(i%9)*80,iterations:3}))}
  await Promise.all([timer(p.tags?.find(t=>t[0]==="time")?.[1]||""),...bub])}
 else if(p.a==="probe"){
  const pr=sv("g",{},fx);sv("rect",{x:316,y:120,width:8,height:200,rx:4,fill:"#cfd6da"},pr);sv("rect",{x:290,y:70,width:60,height:60,rx:14,fill:"#fff"},pr);
  const t=sv("text",{x:320,y:110,"text-anchor":"middle","font-size":22,fill:"#d0281c"},pr);
  await anim(pr,[{transform:"translateY(-120px)"},{transform:"translateY(40px)"}],{duration:600});
  await count(t,30,74,1400,"°");t.setAttribute("fill","#2f9d4a");
  const ok=tag("74°C ✓ SAFE",180,70);await sleep(RM?0:500)}
 else if(p.a==="scoop"){
  const sp=spoon("#efdfc2");await anim(sp,[{transform:"translate(-40px,160px) rotate(10deg)"},{transform:"translate(40px,-40px) rotate(0)"}],{duration:900});
  await tween(500,t=>setLevel(v,before.lvl+(after.lvl-before.lvl)*t,before.col));tag("25 g",180,70)}
 else if(p.a==="toast"){
  drawVessel("pan");setLevel("pan",0,"#000000");setFlame(1);
  const a=patty(220,280,90,"#e7b06a",fx),b=patty(330,280,90,"#e7b06a",fx);
  await tween(1600,t=>{const c=mix("#e7b06a","#c98236",t);[a,b].forEach(g=>g.children[1].setAttribute("fill",c))});
  await timer("30–40 s")}
 else if(p.a==="serve"){drawObj(after);const kids=[...objs.children];await Promise.all(kids.map((e,i)=>anim(e,[{transform:"translateY(-50px)",opacity:0},{transform:"translateY(0)",opacity:1}],{duration:420,delay:i*12})))}
 else if(p.a==="layer"){
  drawVessel("board");setFlame(0);setLevel("board",0,"#000000");
  drawObj(before);
  let y=446;for(const t of before.stack)y-=LAYER[t].h+(t==="pickle"?0:2);
  const g=layerShape(p.layer,y,fx);
  await anim(g,[{transform:"translateY(-380px)"},{transform:"translateY(6px)"},{transform:"translateY(0)"}],{duration:750,easing:"cubic-bezier(.3,0,.4,1)"});
 }
}


/* ---------------- whole menu: extra recipes ---------------- */
const BASE=document.body.dataset.base||"";
const PIMG={sqbun:"buns",fryoil:"oil"};
const pimg=k=>BASE+"p/"+(PIMG[k]||k)+".webp";
Object.assign(C,{cab:"#e3efcf",carrot:"#f08a2c",onionf:"#e9c9d6",tom:"#e0402f",chilliG:"#4f9a35",cori:"#5aa63c",achaar:"#d9822b",ice:"#fbf1d6",choc:"#4a2a1a",straw:"#e0485c",ketchup:"#c8231a"});

/* shared fry steps, so every fried item reads the same way */
const fryHeat=(t)=>D("heat","Heat the oil",`Heat the frying oil, about 8 cm deep, to ${t}. Use a thermometer and don't guess.`,{flame:2,heat:"175°C",tags:[["temp",t]]});
const fryProbe=D("probe","Check 74°C","Probe the thickest piece. It must read 74°C or more. If not, fry again and check again.",{piece:"fried",tags:[["temp","74°C inside"]]});
const fryDrain=D("drain","Drain on the rack","Lift it out and drain on the rack for 1 minute.",{piece:"rack",tags:[["time","1 min"]]});
const coat3=(shape,what)=>[
 D("coat","Into the flour",`Toss the ${what} in the coating flour.`,{piece:"floured",shape}),
 D("dip","Into the wet dip","Dip it in the wet dip and let it drip for 3 seconds.",{piece:"wet",tags:[["time","drip 3 s"]]}),
 D("coat","Flour again, press hard","Press it into the flour again, turning it over. This double layer is the crunch.",{piece:"floured",tags:[["time","10 s"]]})];
const brineStep=(t)=>D("timer","Into the brine",`Put it in the brine in the fridge for ${t} (see the Brine recipe).`,{timer:t,tags:[["time",t],["temp","5°C or less"]]});
const toastBun=D("toast","Toast the bun","Toast the cut side of both bun halves on a hot tawa.",{flame:1,tags:[["time","30–40 s"]]});
const ST=(n,txt,o)=>D("serve",n,txt,o);

RECIPES.push(
/* ---- Hot wings ---- */
{id:"wingsMar",g:"Chicken",n:"Wing marinade",dot:"#d9583c",v:"bowl",steps:[
 A("Chicken wings","WINGS",500,"g","chunks",C.chick,0,"Cut each wing at the joints into a drumette and a flat. Throw away the tips. You get about 12 pieces.",{obj:"chunks"}),
 A("Salt","SALT",8,"g","powder",C.salt,.004,"Add the salt."),
 A("Kashmiri chilli","KASHMIRI",8,"g","powder",C.kash,.006,"Add the Kashmiri chilli for the deep red colour."),
 A("Hot chilli powder","HOT CHILLI",4,"g","powder",C.hot,.004,"Add the hot chilli powder. Wings should be hot. Use 2 g for mild."),
 A("Garlic paste","GARLIC",10,"g","paste",C.gpaste,.008,"Add the garlic paste."),
 A("White pepper","PEPPER",1,"g","powder",C.wpep,.001,"Add the white pepper."),
 A("Lemon juice","LEMON",15,"ml","liquid",C.lemon,.01,"Add the lemon juice."),
 D("stir","Rub it in","Wear gloves and mix with your hands until every piece is red all over.",{c:"#d9583c"}),
 D("chill","Marinate in the fridge","Cover and leave in the fridge for at least 4 hours, or overnight.",{timer:"4 h",tags:[["temp","5°C or less"],["time","4 h to overnight"]]})]},
{id:"wingsFry",g:"Coat & fry",n:"Coat and fry wings",dot:"#c9802f",v:"fryer",steps:[
 fryHeat("170°C"),...coat3("wing","marinated wings"),
 D("fry","Fry it","Fry at 170°C for 8–9 minutes, turning once, until deep golden.",{flame:2,piece:"fried",tags:[["temp","170°C"],["time","8–9 min"]]}),
 fryProbe,fryDrain]},
{id:"serveWings",g:"Serve",n:"Serve hot wings",dot:"#c9802f",v:"board",serve:{u:"portion (6 wings)",us:"portions"},steps:[
 ST("Fried wings","Put 6 hot wings in the box, straight from the rack.",{q:6,u:"pc",obj:"plate:wings:6"}),
 D("timer","Serve fast","Serve within 10 minutes so they stay crisp.",{timer:"10 min",tags:[["time","within 10 min"]]})]},

/* ---- Chicken pieces ---- */
{id:"piecesBrine",g:"Chicken",n:"Pieces: cut and brine",dot:C.chick,v:"bowl",steps:[
 A("Cold water","WATER",1000,"ml","liquid",C.water,.5,"Pour the cold water into a big bowl."),
 A("Salt","SALT",50,"g","powder",C.salt,.01,"Add the salt."),
 A("Sugar","SUGAR",20,"g","powder",C.sugar,.006,"Add the sugar."),
 A("Garlic powder","GARLIC",5,"g","powder",C.garlic,.003,"Add the garlic powder."),
 A("White pepper","PEPPER",2,"g","powder",C.wpep,.001,"Add the white pepper."),
 D("stir","Stir until it dissolves","Stir until the salt and sugar disappear.",{c:"#dcecf3"}),
 A("Whole chicken","CHICKEN",1200,"g","chunks",C.chick,.14,"Cut a 1.2 kg chicken into 9 pieces: 2 drumsticks, 2 thighs, 2 wings and the breast in 3. Put them in.",{obj:"chunks"}),
 D("chill","Brine overnight","Cover and leave in the fridge overnight, at least 6 hours.",{timer:"6 h+",tags:[["temp","5°C or less"],["time","6 h to overnight"]]}),
 D("drain","Drain and dry","Drain, pat dry and throw the brine away. Never reuse it.",{lvl:0})]},
{id:"piecesFry",g:"Coat & fry",n:"Coat and fry pieces",dot:"#c9802f",v:"fryer",steps:[
 fryHeat("165°C"),...coat3("piece","chicken piece"),
 D("timer","Let it rest","Rest on a rack for 5 minutes so the coating sets.",{timer:"5 min",tags:[["time","5 min"]]}),
 D("fry","Fry it","Fry at 165°C. Breast and wings 10–11 min, thighs and drumsticks 13–14 min.",{flame:2,piece:"fried",tags:[["temp","165°C"],["time","10–14 min"]]}),
 fryProbe,fryDrain]},
{id:"servePiece",g:"Serve",n:"Serve a piece",dot:"#c9802f",v:"board",serve:{u:"piece",us:"pieces"},steps:[
 ST("Fried chicken piece","Put the hot piece in the box.",{q:1,u:"pc",obj:"plate:pieces:1"})]},
{id:"fireDip",g:"Serve",n:"Fire-dipped piece",dot:C.fire,v:"bowl",serve:{u:"piece",us:"pieces"},steps:[
 A("Fried chicken piece","PIECE",1,"pc","chunks","#c9802f",0,"Put the hot fried piece in a steel bowl.",{obj:"chunks"}),
 A("Fire Sauce","FIRE",15,"g","paste",C.fire,.05,"Spoon over 15 g of warm Fire Sauce."),
 D("toss","Toss to coat","Toss until it's glossy red all over. Serve straight away.",{c:C.fire})]},

/* ---- Popcorn chicken ---- */
{id:"popcornPrep",g:"Chicken",n:"Popcorn chicken: cut",dot:C.chick,v:"board",steps:[
 A("Boneless breast","BREAST",300,"g","chunks",C.chick,0,"Lay the breast, or the offcuts from fillets, on the raw-chicken board.",{obj:"fillet"}),
 D("cut","Cut 2 cm cubes","Cut it into 2 cm cubes so they all cook at the same speed.",{obj:"cubes"}),
 brineStep("1 h")]},
{id:"popcornFry",g:"Coat & fry",n:"Coat and fry popcorn",dot:"#c9802f",v:"fryer",steps:[
 fryHeat("175°C"),
 D("coat","Flour, dip, flour","Toss a handful of cubes in flour, then the wet dip, then flour again. Shake off the extra in a sieve.",{piece:"floured",shape:"bites"}),
 D("fry","Fry in the basket","Fry at 175°C for 3–4 minutes.",{flame:2,piece:"fried",tags:[["temp","175°C"],["time","3–4 min"]]}),
 fryProbe,fryDrain]},
{id:"servePopcorn",g:"Serve",n:"Serve popcorn chicken",dot:"#c9802f",v:"board",serve:{u:"portion (100 g)",us:"portions"},steps:[
 ST("Popcorn chicken","Fill a cup with one portion.",{q:1,u:"portion",obj:"plate:popcorn:6"}),
 ST("Ketchup","Add one 15 g pot of ketchup on the side.",{q:15,u:"g",obj:"plate:popcorn:6:c9802f:c8231a"})]},

/* ---- Boneless bites ---- */
{id:"bitesMar",g:"Chicken",n:"Bites marinade",dot:C.thigh,v:"bowl",steps:[
 A("Boneless thigh","THIGH",400,"g","chunks",C.thigh,0,"Cut the thigh into 3 cm pieces of about 25 g. You get about 16.",{obj:"chunks"}),
 A("Salt","SALT",5,"g","powder",C.salt,.004,"Add the salt."),
 A("Garlic paste","GARLIC",6,"g","paste",C.gpaste,.006,"Add the garlic paste."),
 A("Kashmiri chilli","KASHMIRI",3,"g","powder",C.kash,.004,"Add the Kashmiri chilli."),
 A("White pepper","PEPPER",1,"g","powder",C.wpep,.001,"Add the white pepper."),
 A("Lemon juice","LEMON",10,"ml","liquid",C.lemon,.008,"Add the lemon juice."),
 D("stir","Mix well","Mix until every piece is coated.",{c:"#e7a088"}),
 D("chill","Marinate","Cover and leave in the fridge for 2 hours.",{timer:"2 h",tags:[["temp","5°C or less"],["time","2 hours"]]})]},
{id:"bitesFry",g:"Coat & fry",n:"Coat and fry bites",dot:"#c9802f",v:"fryer",steps:[
 fryHeat("170°C"),...coat3("bites","bites"),
 D("fry","Fry it","Fry at 170°C for 5 minutes.",{flame:2,piece:"fried",tags:[["temp","170°C"],["time","5 min"]]}),
 fryProbe,fryDrain]},
{id:"serveBites",g:"Serve",n:"Serve boneless bites",dot:"#c9802f",v:"board",serve:{u:"portion (6 bites)",us:"portions"},steps:[
 ST("Fried bites","Put 6 hot bites in the box.",{q:6,u:"pc",obj:"plate:bites:6"}),
 ST("Fire Mayo","Add one 15 g pot of Fire Mayo for dipping.",{q:15,u:"g",obj:"plate:bites:6:c9802f:ec7a45"})]},

/* ---- Fillet burger ---- */
{id:"filletPrep",g:"Chicken",n:"Burger fillet: cut",dot:C.chick,v:"board",steps:[
 A("Boneless breast","BREAST",260,"g","chunks",C.chick,0,"Lay one large chicken breast on the raw-chicken board.",{obj:"fillet"}),
 D("roll","Open and flatten","Slice it open like a book, cover with cling film and flatten to an even 1.5 cm.",{obj:"flat"}),
 D("cut","Trim two fillets","Trim it into 2 round fillets of about 110 g. Keep the offcuts for popcorn chicken.",{obj:"rounds"}),
 brineStep("1½ h")]},
{id:"filletFry",g:"Coat & fry",n:"Coat and fry fillet",dot:"#c9802f",v:"fryer",steps:[
 fryHeat("170°C"),...coat3("round","fillet"),
 D("fry","Fry it","Fry at 170°C for 6–7 minutes, turning once.",{flame:2,piece:"fried",tags:[["temp","170°C"],["time","6–7 min"]]}),
 fryProbe,fryDrain]},

/* ---- Steak burgers ---- */
{id:"steakPrep",g:"Chicken",n:"Chicken steak: cut",dot:C.chick,v:"board",steps:[
 A("Boneless breast","BREAST",270,"g","chunks",C.chick,0,"Lay the chicken breast on the raw-chicken board.",{obj:"fillet"}),
 D("roll","Slice and flatten","Slice it into 3 thin steaks and flatten each to 7 mm.",{obj:"flat"}),
 D("cut","Trim to size","Trim each steak to about 90 g, a little wider than the bun.",{obj:"steaks"}),
 brineStep("1 h")]},
{id:"steakFry",g:"Coat & fry",n:"Coat and fry steaks",dot:"#c9802f",v:"fryer",steps:[
 fryHeat("175°C"),...coat3("steak","steak"),
 D("fry","Fry it","Fry at 175°C for 4 minutes. Thin steaks cook fast.",{flame:2,piece:"fried",tags:[["temp","175°C"],["time","4 min"]]}),
 fryProbe,fryDrain]},

/* ---- Strips for wraps ---- */
{id:"stripsPrep",g:"Chicken",n:"Chicken strips: cut",dot:C.chick,v:"board",steps:[
 A("Boneless breast","BREAST",280,"g","chunks",C.chick,0,"Lay the breast on the raw-chicken board.",{obj:"fillet"}),
 D("cut","Cut 7 strips","Cut it along the grain into 7 strips of about 40 g.",{obj:"stripsRaw"}),
 brineStep("1 h")]},
{id:"stripsFry",g:"Coat & fry",n:"Coat and fry strips",dot:"#c9802f",v:"fryer",steps:[
 fryHeat("175°C"),...coat3("strip","strips"),
 D("fry","Fry it","Fry at 175°C for 4 minutes.",{flame:2,piece:"fried",tags:[["temp","175°C"],["time","4 min"]]}),
 fryProbe,fryDrain]},

/* ---- Sides ---- */
{id:"slaw",g:"Sides",n:"Coleslaw",dot:C.cab,v:"bowl",steps:[
 A("Cabbage","CABBAGE",250,"g","chunks",C.cab,.2,"Shred the cabbage very fine, about 2 mm, and put it in the bowl.",{obj:"shreds"}),
 A("Carrot","CARROT",50,"g","chunks",C.carrot,.04,"Grate the carrot and add it."),
 A("Egg-free mayo","MAYO",90,"g","paste",C.mayo,.07,"Add the egg-free mayo you made."),
 A("Sugar","SUGAR",12,"g","powder",C.sugar,.01,"Add the sugar. Good slaw is a little sweet."),
 A("White vinegar","VINEGAR",10,"ml","liquid",C.vin,.01,"Add the vinegar."),
 A("Mild mustard","MUSTARD",5,"g","paste",C.mustP,.005,"Add the mild mustard."),
 A("Salt","SALT",2,"g","powder",C.salt,.002,"Add the salt."),
 A("White pepper","PEPPER",0.5,"g","powder",C.wpep,.001,"Add the white pepper."),
 D("stir","Mix well","Mix until every shred is coated.",{c:"#eef0dc"}),
 D("chill","Rest in the fridge","Rest it for 1 hour so it softens a little. Use within 2 days.",{timer:"1 h",tags:[["temp","5°C or less"],["time","use in 2 days"]]})]},
{id:"serveSlaw",g:"Serve",n:"Serve coleslaw",dot:C.cab,v:"board",serve:{u:"regular tub (100 g)",us:"tubs"},steps:[
 ST("Coleslaw","Fill a regular tub with 100 g of cold coleslaw.",{q:100,u:"g",obj:"plate:tub:1:eef0dc"})]},
{id:"salsa",g:"Sides",n:"Tomato salsa",dot:C.tom,v:"bowl",steps:[
 A("Tomato","TOMATO",300,"g","chunks",C.tom,.22,"Take out the watery seeds, cut the tomatoes into 5 mm dice and put them in the bowl."),
 A("Onion","ONION",60,"g","chunks",C.onionf,.05,"Chop the onion very fine and add it."),
 A("Green chilli","CHILLI",6,"g","chunks",C.chilliG,.005,"Chop the green chilli fine and add it."),
 A("Coriander","CORIANDER",10,"g","chunks",C.cori,.008,"Chop the coriander leaves and add them."),
 A("Lemon juice","LEMON",15,"ml","liquid",C.lemon,.012,"Add the lemon juice."),
 A("Salt","SALT",4,"g","powder",C.salt,.003,"Add the salt."),
 A("Sugar","SUGAR",4,"g","powder",C.sugar,.003,"Add the sugar."),
 A("Black pepper","PEPPER",0.5,"g","powder",C.bpep,.001,"Add the black pepper."),
 D("stir","Mix gently","Mix gently so the tomato doesn't turn to mush.",{c:"#d9483a"}),
 D("chill","Rest 30 minutes","Rest in the fridge for 30 minutes. Use the same day.",{timer:"30 min",tags:[["temp","5°C or less"],["time","same day"]]})]},
{id:"serveSalsa",g:"Serve",n:"Serve tomato salsa",dot:C.tom,v:"board",serve:{u:"regular tub (80 g)",us:"tubs"},steps:[
 ST("Tomato salsa","Fill a regular tub with 80 g of salsa.",{q:80,u:"g",obj:"plate:tub:1:d9483a"})]},
{id:"serveAchaar",g:"Serve",n:"Serve mango achaar",dot:C.achaar,v:"bowl",serve:{u:"regular tub (40 g)",us:"tubs"},steps:[
 A("Mango achaar","ACHAAR",40,"g","paste",C.achaar,.08,"Spoon 40 g of ready mango achaar into a small tub. Always use a clean, dry spoon."),
 D("serve","Lid on","Close the tub. Keep the big jar closed and out of the sun.",{})]},
{id:"serveRoll",g:"Serve",n:"Toasted soft roll",dot:"#e9b36e",v:"board",serve:{u:"roll",us:"rolls"},steps:[
 D("toast","Toast the roll","Cut a soft roll open and toast the cut sides on the tawa.",{flame:1,tags:[["time","30 s"]]}),
 D("layer","Soft roll","Put the toasted roll in the box, warm.",{layer:"rollB",q:1,u:"pc"}),
 D("layer","Roll top","Top half on.",{layer:"rollT"})]},
{id:"serveFries",g:"Serve",n:"Serve regular fries",dot:C.fries,v:"board",serve:{u:"regular portion",us:"portions"},steps:[
 ST("Fries, cooked","Fill a regular box with about 110 g of hot seasoned fries.",{q:1,u:"portion",obj:"plate:fries:5"})]},

/* ---- Sauces as dips ---- */
{id:"dipFire",g:"Serve",n:"Fire Sauce dip pot",dot:C.fire,v:"bowl",serve:{u:"dip pot (15 g)",us:"pots"},steps:[A("Fire Sauce","FIRE",15,"g","paste",C.fire,.05,"Spoon 15 g of cold Fire Sauce into a dip pot and close the lid.")]},
{id:"dipFireMayo",g:"Serve",n:"Fire Mayo dip pot",dot:"#ec7a45",v:"bowl",serve:{u:"dip pot (15 g)",us:"pots"},steps:[A("Fire Mayo","FIRE MAYO",15,"g","paste","#ec7a45",.05,"Spoon 15 g of Fire Mayo into a dip pot and close the lid.")]},
{id:"dipCreamy",g:"Serve",n:"Creamy sauce dip pot",dot:C.creamy,v:"bowl",serve:{u:"dip pot (15 g)",us:"pots"},steps:[A("Creamy sauce","CREAMY",15,"g","paste",C.creamy,.05,"Spoon 15 g of creamy sauce into a dip pot and close the lid.")]},
{id:"dipKetchup",g:"Serve",n:"Ketchup dip pot",dot:C.ketchup,v:"bowl",serve:{u:"dip pot (15 g)",us:"pots"},steps:[A("Ketchup","KETCHUP",15,"g","paste",C.ketchup,.05,"Squeeze 15 g of ketchup into a dip pot and close the lid.")]},

/* ---- Sweet ---- */
{id:"shakeChoc",g:"Sweet",n:"Chocolate thick shake",dot:C.choc,v:"jug",serve:{u:"shake (300 ml)",us:"shakes"},steps:[
 A("Cold milk","MILK",150,"ml","liquid",C.milk,.22,"Pour the cold milk into the blender jug."),
 A("Vanilla ice cream","ICE CREAM",150,"g","paste",C.ice,.26,"Add 3 big scoops of vanilla ice cream."),
 A("Chocolate syrup","CHOC",30,"g","liquid",C.choc,.04,"Add the chocolate syrup.",{mc:"#9a6b4f"}),
 D("blend","Blend thick","Blend for 20 seconds, just until smooth. Over-blending makes it thin.",{c:"#a47456",tags:[["time","20 s"]]}),
 ST("Pour and serve","Pour into a 400 ml cup, add a lid and a thick straw.",{v:"board",lvl:0,obj:"plate:cup:1:a47456"})]},
{id:"shakeStraw",g:"Sweet",n:"Strawberry thick shake",dot:C.straw,v:"jug",serve:{u:"shake (300 ml)",us:"shakes"},steps:[
 A("Cold milk","MILK",150,"ml","liquid",C.milk,.22,"Pour the cold milk into the blender jug."),
 A("Vanilla ice cream","ICE CREAM",150,"g","paste",C.ice,.26,"Add 3 big scoops of vanilla ice cream."),
 A("Strawberry crush","STRAWBERRY",35,"g","liquid",C.straw,.05,"Add the strawberry crush.",{mc:"#f0a3b0"}),
 D("blend","Blend thick","Blend for 20 seconds, just until smooth.",{c:"#f2a9b5",tags:[["time","20 s"]]}),
 ST("Pour and serve","Pour into a 400 ml cup, add a lid and a thick straw.",{v:"board",lvl:0,obj:"plate:cup:1:f2a9b5"})]},
{id:"sundae",g:"Sweet",n:"Chocolate sundae",dot:C.choc,v:"bowl",serve:{u:"sundae",us:"sundaes"},steps:[
 A("Vanilla ice cream","ICE CREAM",100,"g","paste",C.ice,.2,"Put 2 scoops of vanilla ice cream in the cup."),
 A("Chocolate syrup","CHOC",25,"g","liquid",C.choc,.03,"Pour the chocolate syrup over the top.",{mc:"#7b4a32"}),
 D("serve","Serve straight away","Add a spoon and serve before it melts.",{})]},
{id:"cone",g:"Sweet",n:"Ice cream cone",dot:C.ice,v:"board",serve:{u:"cone",us:"cones"},steps:[
 D("layer","Wafer cone","Hold a wafer cone upright in the stand.",{layer:"cone",q:1,u:"pc"}),
 D("layer","Vanilla ice cream","Add one round scoop, about 80 g, on top.",{layer:"swirl",q:80,u:"g"})]}
);

/* burgers and wraps */
const burger=(id,n,sauce,cheese,dot)=>({id,g:"Build",n,dot,v:"board",build:1,serve:{u:"burger",us:"burgers"},steps:[
 toastBun,
 D("layer","Sesame bun","Bottom half of the sesame bun, cut side up.",{layer:"bunB",q:1,u:"pc"}),
 sauce==="fire"?D("layer","Fire Mayo","Spread 12 g of Fire Mayo.",{layer:"fire",q:12,u:"g"}):D("layer","Creamy sauce","Spread 12 g of creamy sauce.",{layer:"cream",q:12,u:"g"}),
 D("layer","Lettuce","Add a handful of shredded lettuce, about 10 g.",{layer:"lettuce",q:10,u:"g"}),
 D("layer","Tomato slices","Two thin slices of tomato.",{layer:"tomato",q:25,u:"g"}),
 D("layer","Crispy fillet","The hot fillet, fresh from the rack.",{layer:"fillet",q:1,u:"pc",tags:[["temp","74°C checked"]]}),
 ...(cheese?[D("layer","Cheese slice","Cheese on the hot fillet. Wait 30 seconds for it to melt.",{layer:"cheese",q:18,u:"g",tags:[["time","melt 30 s"]]})]:[]),
 D("layer","Bun top","Top bun on. Serve within 10 minutes.",{layer:"bunT",tags:[["time","serve in 10 min"]]})]});
RECIPES.push(
 burger("fbClassic","Crispy Fillet Burger","cream",0,C.creamy),
 burger("fbHot","Hot Fillet Burger","fire",0,"#ec7a45"),
 burger("fbCheese","Cheese Fillet Burger","cream",1,"#ffc93c"),
 burger("fbHotCheese","Hot Cheese Fillet Burger","fire",1,"#f39a2c"),
 {id:"steakBurger",g:"Build",n:"Chicken Steak Burger",dot:"#c27a31",v:"board",build:1,serve:{u:"burger",us:"burgers"},steps:[
  toastBun,
  D("layer","Sesame bun","Bottom half of the sesame bun, cut side up.",{layer:"bunB",q:1,u:"pc"}),
  D("layer","Creamy sauce","Spread 10 g of creamy sauce.",{layer:"cream",q:10,u:"g"}),
  D("layer","Chicken steak","The hot steak, fresh from the rack.",{layer:"steak",q:1,u:"pc",tags:[["temp","74°C checked"]]}),
  D("layer","Tomato slices","Two thin slices of tomato.",{layer:"tomato",q:20,u:"g"}),
  D("layer","Bun top","Top bun on. Serve within 10 minutes.",{layer:"bunT"})]},
 {id:"doubleSteak",g:"Build",n:"Double Steak Burger",dot:"#a8611f",v:"board",build:1,serve:{u:"burger",us:"burgers"},steps:[
  toastBun,
  D("layer","Sesame bun","Bottom half of the sesame bun, cut side up.",{layer:"bunB",q:1,u:"pc"}),
  D("layer","Creamy sauce","Spread 12 g of creamy sauce.",{layer:"cream",q:12,u:"g"}),
  D("layer","Lettuce","Add shredded lettuce, about 10 g.",{layer:"lettuce",q:10,u:"g"}),
  D("layer","Chicken steak","First hot steak.",{layer:"steak",q:1,u:"pc"}),
  D("layer","Cheese slice","Cheese on the hot steak.",{layer:"cheese",q:18,u:"g"}),
  D("layer","Second steak","Second hot steak on the cheese.",{layer:"steak",q:1,u:"pc"}),
  D("layer","Pickle slices","3 pickle slices.",{layer:"pickle",q:15,u:"g"}),
  D("layer","Bun top","Top bun on. Serve within 10 minutes.",{layer:"bunT"})]},
 {id:"wrap",g:"Build",n:"Chicken Strip Wrap",dot:"#f1dcae",v:"board",build:1,serve:{u:"wrap",us:"wraps"},steps:[
  D("toast","Warm the wrap","Warm the tortilla on a hot tawa for 10 seconds each side so it bends without cracking.",{flame:1,tags:[["time","10 s each side"]]}),
  D("layer","Tortilla wrap","Lay the warm wrap flat.",{layer:"tortilla",q:1,u:"pc"}),
  D("layer","Creamy sauce","Spread 15 g of creamy sauce down the middle.",{layer:"cream",q:15,u:"g"}),
  D("layer","Lettuce","Add shredded lettuce, about 10 g.",{layer:"lettuce",q:10,u:"g"}),
  D("layer","Tomato slices","Add the tomato, about 20 g.",{layer:"tomato",q:20,u:"g"}),
  D("layer","Fried strips","Two hot strips on top.",{layer:"strips",q:2,u:"pc",tags:[["temp","74°C checked"]]}),
  D("fold","Roll and toast","Fold the bottom up, roll it tight and toast it seam side down for 30 seconds so it stays shut.",{tags:[["time","30 s"]]})]},
 {id:"slawWrap",g:"Build",n:"Slaw Strip Wrap",dot:C.cab,v:"board",build:1,serve:{u:"wrap",us:"wraps"},steps:[
  D("toast","Warm the wrap","Warm the tortilla on a hot tawa for 10 seconds each side.",{flame:1,tags:[["time","10 s each side"]]}),
  D("layer","Tortilla wrap","Lay the warm wrap flat.",{layer:"tortilla",q:1,u:"pc"}),
  D("layer","Coleslaw","Spread 60 g of cold coleslaw down the middle.",{layer:"slaw",q:60,u:"g"}),
  D("layer","Fried strips","Two hot strips on top.",{layer:"strips",q:2,u:"pc",tags:[["temp","74°C checked"]]}),
  D("fold","Roll and toast","Roll it tight and toast it seam side down for 30 seconds.",{tags:[["time","30 s"]]})]},
 {id:"friesRoll",g:"Build",n:"Cheesy Fries Roll",dot:"#f2c24e",v:"board",build:1,serve:{u:"roll",us:"rolls"},steps:[
  D("toast","Toast the roll","Cut a soft roll open and toast the cut sides.",{flame:1,tags:[["time","30 s"]]}),
  D("layer","Soft roll","Bottom half of the roll.",{layer:"rollB",q:1,u:"pc"}),
  D("layer","Fries, cooked","Pile on half a regular portion of hot seasoned fries.",{layer:"friesL",q:0.5,u:"portion"}),
  D("layer","Cheese slice","Cheese on the hot fries.",{layer:"cheese",q:18,u:"g"}),
  D("layer","Creamy sauce","Zig-zag 10 g of creamy sauce on top.",{layer:"cream",q:10,u:"g"}),
  D("layer","Roll top","Top half on. Serve hot.",{layer:"rollT"})]}
);

/* products */
Object.assign(PACKS,{sqbun:"Square slider buns (order from a bakery)",ketchup:"Kissan tomato ketchup",icecream:"Kwality Wall's vanilla ice cream",chocsyrup:"Hershey's chocolate syrup",strawcrush:"Mapro strawberry crush",pav:"The Health Factory Bombay pav",achaar:"Mother's Recipe mango pickle",wrap:"Salsalito wrap tortilla",lettuce:"Fresh iceberg lettuce",tomatof:"Fresh tomatoes",cabbage:"Fresh cabbage",carrot:"Fresh carrots",onionf:"Fresh red onion",gchilli:"Fresh green chillies",coriander:"Fresh coriander"});
Object.assign(PNAME,{"Square bun":"sqbun","Sesame bun":"buns","Soft roll":"pav","Tortilla wrap":"wrap","Ketchup":"ketchup","Vanilla ice cream":"icecream","Chocolate syrup":"chocsyrup","Strawberry crush":"strawcrush","Mango achaar":"achaar","Lettuce":"lettuce","Tomato":"tomatof","Tomato slices":"tomatof","Cabbage":"cabbage","Carrot":"carrot","Onion":"onionf","Green chilli":"gchilli","Coriander":"coriander","Pickle slices":"pickle"});
delete PNAME["Bottom bun"];delete PNAME["Top bun"];
Object.assign(VIDS,{"wingsFry:Heat the oil":13935,"wingsFry:Fry it":32507,"piecesFry:Heat the oil":13935,"piecesFry:Fry it":32507,"popcornFry:Heat the oil":13935,"popcornFry:Fry in the basket":32507,"bitesFry:Heat the oil":13935,"bitesFry:Fry it":32507,"filletFry:Heat the oil":13935,"filletFry:Fry it":32507,"steakFry:Heat the oil":13935,"steakFry:Fry it":32507,"stripsFry:Heat the oil":13935,"stripsFry:Fry it":32507,"wingsMar:Salt":22024,"piecesBrine:Salt":22024,"piecesBrine:Sugar":12909,"bitesMar:Kashmiri chilli":28392,"wingsMar:Kashmiri chilli":28392,"slaw:Sugar":12909,"salsa:Sugar":12909,"shakeChoc:Cold milk":8425,"shakeStraw:Cold milk":8425,"serveFries:Fries, cooked":47159,"fbClassic:Bun top":3537,"fbHot:Bun top":3537,"fbCheese:Bun top":3537,"fbHotCheese:Bun top":3537,"steakBurger:Bun top":3537,"doubleSteak:Bun top":3537});

/* ---------------- pages ---------------- */
const FOODS=[
 {id:"sliders",n:"Square Sliders",grp:"Sliders, burgers & wraps",blurb:"The square chicken slider in 4 flavours: Classic, Fire, Cheese and Fire Cheese.",recipes:["mayo","creamy","fire","firemayo","brine","pattyA","filletB","flour","dip","fry","classic","fireS","cheese","firecheese"],plan:1,vid:3537},
 {id:"fillet-burger",n:"Crispy Fillet Burgers",grp:"Sliders, burgers & wraps",blurb:"A thick, juicy breast fillet with lettuce and tomato on a sesame bun. Creamy or hot, with or without cheese.",recipes:["mayo","creamy","fire","firemayo","brine","filletPrep","flour","dip","filletFry","fbClassic","fbHot","fbCheese","fbHotCheese"]},
 {id:"steak-burger",n:"Chicken Steak Burger",grp:"Sliders, burgers & wraps",blurb:"A thin, crunchy chicken steak with tomato and creamy sauce. Light and cheap to make.",recipes:["mayo","creamy","brine","steakPrep","flour","dip","steakFry","steakBurger"]},
 {id:"double-steak-burger",n:"Double Steak Burger",grp:"Sliders, burgers & wraps",blurb:"Two chicken steaks, cheese, lettuce, pickles and creamy sauce. The big one.",recipes:["mayo","creamy","brine","steakPrep","flour","dip","steakFry","doubleSteak"]},
 {id:"wraps",n:"Chicken Strip Wraps",grp:"Sliders, burgers & wraps",blurb:"Crispy strips rolled in a warm wrap, with salad and creamy sauce, or with coleslaw.",recipes:["mayo","creamy","slaw","brine","stripsPrep","flour","dip","stripsFry","wrap","slawWrap"]},
 {id:"fries-roll",n:"Cheesy Fries Roll",grp:"Sliders, burgers & wraps",blurb:"Hot seasoned fries, melted cheese and creamy sauce in a toasted soft roll.",recipes:["mayo","creamy","season","fries","friesRoll"]},
 {id:"hot-wings",n:"Hot Wings",grp:"Chicken",blurb:"Spicy red wings, marinated for hours, double-coated and fried crisp.",recipes:["wingsMar","flour","dip","wingsFry","serveWings"]},
 {id:"chicken-pieces",n:"Crispy Chicken Pieces",grp:"Chicken",blurb:"Bone-in pieces brined overnight and fried golden. Toss them in Fire Sauce for the hot version.",recipes:["piecesBrine","flour","dip","piecesFry","servePiece","fire","fireDip"]},
 {id:"popcorn-chicken",n:"Popcorn Chicken",grp:"Chicken",blurb:"Small crunchy cubes of breast, great for using up fillet offcuts.",recipes:["brine","popcornPrep","flour","dip","popcornFry","servePopcorn"]},
 {id:"boneless-bites",n:"Boneless Bites",grp:"Chicken",blurb:"Juicy thigh bites with a Fire Mayo dip.",recipes:["bitesMar","flour","dip","bitesFry","mayo","creamy","fire","firemayo","serveBites"],vid:32507},
 {id:"fries",n:"Seasoned Fries",grp:"Sides & dips",blurb:"Crisp fries with our red seasoning, served within 5 minutes.",recipes:["season","fries","serveFries"],vid:9278},
 {id:"coleslaw",n:"Coleslaw",grp:"Sides & dips",blurb:"Fine, sweet and creamy slaw made with our egg-free mayo.",recipes:["mayo","slaw","serveSlaw"]},
 {id:"tomato-salsa",n:"Tomato Salsa",grp:"Sides & dips",blurb:"Fresh chopped tomato, onion, chilli and coriander.",recipes:["salsa","serveSalsa"]},
 {id:"achaar",n:"Mango Achaar",grp:"Sides & dips",blurb:"Ready-made mango achaar, served in small tubs.",recipes:["serveAchaar"]},
 {id:"soft-roll",n:"Toasted Soft Roll",grp:"Sides & dips",blurb:"A warm toasted roll to go with chicken pieces and wings.",recipes:["serveRoll"]},
 {id:"sauces",n:"Sauces & Dips",grp:"Sides & dips",blurb:"Every sauce in one place, plus dip pots for the counter.",recipes:["mayo","creamy","fire","firemayo","dipFire","dipFireMayo","dipCreamy","dipKetchup"]},
 {id:"shakes",n:"Thick Shakes",grp:"Sweet",blurb:"Chocolate or strawberry, thick enough for a fat straw.",recipes:["shakeChoc","shakeStraw"]},
 {id:"sundae-cone",n:"Sundae & Cone",grp:"Sweet",blurb:"Vanilla ice cream in a cup with chocolate sauce, or in a cone.",recipes:["sundae","cone"]}
];
const FGRP=["Sliders, burgers & wraps","Chicken","Sides & dips","Sweet"];

/* ---------------- shopping-list maths ----------------
 every recipe has a yield; its ingredients are taken from its steps unless BOM gives them */
const MADEMAP={"Egg-free mayo":"mayo","Creamy sauce":"creamy","Fire Sauce, cold":"fire","Fire Sauce":"fire","Fire Mayo":"firemayo","Coating flour":"flour","Chicken patty":"fry","Fried wings":"wingsFry","Fried chicken piece":"piecesFry","Popcorn chicken":"popcornFry","Fried bites":"bitesFry","Crispy fillet":"filletFry","Chicken steak":"steakFry","Second steak":"steakFry","Fried strips":"stripsFry","Coleslaw":"slaw","Tomato salsa":"salsa","Fries, cooked":"fries"};
const FRESHKEY={"Boneless thigh":"thigh","Boneless breast":"breast","Chicken wings":"wings","Whole chicken":"wholechk","Egg":"egg","Lemon juice":"lemon","Wafer cone":"cone"};
const SKIP=new Set(["Water","Cold water","Ice-cold water","Chicken to brine"]);
const YIELD={mayo:[650,"g"],creamy:[470,"g"],fire:[200,"g"],firemayo:[210,"g"],brine:[300,"g"],pattyA:[8,"pc"],filletB:[4,"pc"],flour:[560,"g"],dip:[300,"ml"],fry:[1,"pc"],season:[50,"g"],fries:[4,"portion"],
 wingsMar:[12,"pc"],wingsFry:[1,"pc"],piecesBrine:[9,"pc"],piecesFry:[1,"pc"],popcornPrep:[300,"g"],popcornFry:[1,"portion"],bitesMar:[16,"pc"],bitesFry:[1,"pc"],filletPrep:[2,"pc"],filletFry:[1,"pc"],steakPrep:[3,"pc"],steakFry:[1,"pc"],stripsPrep:[7,"pc"],stripsFry:[1,"pc"],slaw:[420,"g"],salsa:[390,"g"]};
const fryBom=(src,fl,dp,oil,q=1,u="pc")=>[["@"+src,q,u],["@flour",fl,"g"],["@dip",dp,"ml"],["fryoil",oil,"ml"]];
const BOM={
 brine:[["salt",25,"g"],["sugar",10,"g"],["garlic",2.5,"g"],["wpep",1,"g"]],
 filletB:[["breast",300,"g"],["@brine",300,"g"]],
 fry:fryBom("pattyA",30,20,8),
 fries:[["fries",500,"g"],["@season",7.5,"g"],["fryoil",30,"ml"]],
 wingsFry:fryBom("wingsMar",12,8,4),piecesFry:fryBom("piecesBrine",35,25,12),
 popcornPrep:[["breast",300,"g"],["@brine",300,"g"]],popcornFry:fryBom("popcornPrep",35,25,10,100,"g"),
 bitesFry:fryBom("bitesMar",9,6,3),
 filletPrep:[["breast",260,"g"],["@brine",260,"g"]],filletFry:fryBom("filletPrep",40,25,10),
 steakPrep:[["breast",270,"g"],["@brine",270,"g"]],steakFry:fryBom("steakPrep",30,20,8),
 stripsPrep:[["breast",280,"g"],["@brine",280,"g"]],stripsFry:fryBom("stripsPrep",15,10,5)
};
const RID=Object.fromEntries(RECIPES.map(r=>[r.id,r]));
function keyOf(p){if(SKIP.has(p.n))return null;if(MADEMAP[p.n])return "@"+MADEMAP[p.n];return PNAME[p.n]||FRESHKEY[p.n]||("?"+p.n)}
function bomOf(id){
 if(BOM[id])return BOM[id];
 return RID[id].steps.filter(p=>p.q!=null&&p.layer!=="bunT").map(p=>[keyOf(p),p.q,p.u]).filter(x=>x[0]);
}
/* works out raw ingredients (acc) and kitchen-made amounts (made) for a set of servings */
const ORDER=["wingsFry","piecesFry","popcornFry","bitesFry","filletFry","steakFry","stripsFry","fry","fries","wingsMar","piecesBrine","popcornPrep","bitesMar","filletPrep","steakPrep","stripsPrep","pattyA","filletB","slaw","salsa","firemayo","creamy","fire","mayo","season","dip","flour","brine"];
const BATCH=new Set(["mayo","creamy","fire","firemayo","flour","dip","season","slaw","salsa"]);
function plan(counts,full){
 const acc={},unit={},demand={},made={};
 const expand=(id,n)=>{const y=YIELD[id]?YIELD[id][0]:1;for(const [k,q,u] of bomOf(id)){const amt=q*n/y;if(k[0]==="@"){const sub=k.slice(1);demand[sub]=(demand[sub]||0)+amt;unit[sub]=YIELD[sub]?YIELD[sub][1]:u}else{acc[k]=(acc[k]||0)+amt;unit[k]=u}}};
 for(const id in counts){const n=+counts[id]||0;if(n>0&&RID[id])expand(id,n)}
 for(const id of ORDER){let n=demand[id];if(!n)continue;if(full&&BATCH.has(id)){const y=YIELD[id][0];n=Math.ceil(n/y-1e-9)*y}made[id]=n;expand(id,n)}
 return {acc,made,unit};
}
const ING={thigh:"Boneless chicken thigh",breast:"Boneless chicken breast",wings:"Chicken wings",wholechk:"Whole chicken (cut in 9)",egg:"Eggs",lemon:"Lemon juice (fresh lemons)",cone:"Wafer cones",
 milk:"Full-cream milk",oil:"Sunflower oil (in sauces)",fryoil:"Sunflower oil for frying (soaks in)",vinegar:"White vinegar",salt:"Salt",sugar:"Sugar",mustard:"Mild American mustard",garlic:"Garlic powder",onion:"Onion powder",kash:"Kashmiri chilli powder",hot:"Hot chilli powder",tomato:"Tomato purée",maida:"Maida",corn:"Corn flour",bpow:"Baking powder",oregano:"Dried oregano",cheese:"Cheese slices",bpep:"Black pepper",ginger:"Dry ginger powder",flakes:"Red chilli flakes",garlicpaste:"Garlic paste",msg:"MSG (optional, halal)",fries:"Frozen fries",wpep:"White pepper",buns:"Sesame burger buns",sqbun:"Square slider buns",rice:"Rice flour",mpow:"Milk powder",crumbs:"Breadcrumbs",mustp:"Mustard powder",pickle:"Gherkins (pickle slices)",ketchup:"Tomato ketchup",icecream:"Vanilla ice cream",chocsyrup:"Chocolate syrup",strawcrush:"Strawberry crush",pav:"Soft rolls (pav)",achaar:"Mango achaar",wrap:"Tortilla wraps",lettuce:"Iceberg lettuce",tomatof:"Tomatoes",cabbage:"Cabbage",carrot:"Carrots",onionf:"Onions",gchilli:"Green chillies",coriander:"Coriander leaves"};
const CATS=[["Chicken",["thigh","breast","wings","wholechk"]],["Fresh vegetables",["lettuce","tomatof","cabbage","carrot","onionf","gchilli","coriander","lemon"]],["Dairy and eggs",["milk","cheese","mpow","egg"]],["Frozen",["fries","icecream"]],["Bread and wraps",["sqbun","buns","pav","wrap","cone"]],["Oil and vinegar",["oil","fryoil","vinegar"]],["Flour and coating",["maida","corn","rice","bpow","crumbs"]],["Spices and salt",["salt","sugar","garlic","onion","kash","hot","wpep","bpep","ginger","oregano","flakes","mustp","msg"]],["Sauces and jars",["mustard","tomato","garlicpaste","ketchup","pickle","achaar","chocsyrup","strawcrush"]]];
/* rough pack sizes, only to say how many packs to buy */
const PACKSIZE={milk:[500,"ml"],oil:[5000,"ml"],vinegar:[610,"ml"],salt:[1000,"g"],sugar:[1000,"g"],mustard:[260,"g"],garlic:[50,"g"],onion:[50,"g"],kash:[100,"g"],hot:[100,"g"],tomato:[200,"g"],maida:[1000,"g"],corn:[100,"g"],bpow:[100,"g"],oregano:[10,"g"],cheese:[200,"g"],bpep:[100,"g"],ginger:[100,"g"],flakes:[40,"g"],garlicpaste:[200,"g"],msg:[100,"g"],fries:[420,"g"],wpep:[50,"g"],buns:[4,"pc"],rice:[500,"g"],mpow:[500,"g"],crumbs:[200,"g"],mustp:[100,"g"],pickle:[450,"g"],ketchup:[1000,"g"],icecream:[400,"g"],chocsyrup:[600,"g"],strawcrush:[700,"g"],pav:[6,"pc"],achaar:[500,"g"],wrap:[6,"pc"]};
/* fresh items: how many of something that weighs this much */
const EACH={lettuce:[300,"head","heads"],cabbage:[500,"head","heads"],tomatof:[100,"tomato","tomatoes"],onionf:[120,"onion","onions"],carrot:[80,"carrot","carrots"],gchilli:[5,"chilli","chillies"],coriander:[50,"bunch","bunches"],lemon:[30,"lemon","lemons"],cheese:[20,"slice","slices"]};

/* ---------------- language + voice ---------------- */
const LKEY="ssc-lang";
let LANG="en";try{LANG=localStorage.getItem(LKEY)||"en"}catch(e){}
if(!["en","hi","gu"].includes(LANG))LANG="en";
const DICT={};
const LCODE={en:"en-IN",hi:"hi-IN",gu:"gu-IN"};
function loadDict(l){
 if(l==="en"||DICT[l])return Promise.resolve(DICT[l]);
 return fetch(BASE+"lang/"+l+".json").then(r=>r.json()).then(d=>{DICT[l]=d;return d}).catch(()=>{DICT[l]={};return DICT[l]});
}
function TL(l,s,v){let r=s==null?"":String(s);const d=DICT[l];if(l!=="en"&&d&&d[r]!=null)r=d[r];if(v)for(const k in v)r=r.split("{"+k+"}").join(v[k]);return r}
const T=(s,v)=>TL(LANG,s,v);
const U=u=>u==="pc"||u==="pcs"||u==="portion"||u==="portions"?T(u):u;
const TIMEX=s=>s?LANG==="en"?s:s.replace(/overnight/g,T("overnight")).replace(/(\d[\d½]*) min/g,"$1 "+T("min")).replace(/(\d[\d½]*) h\b/g,"$1 "+T("h")):"";
function fontFor(l){
 if(l==="en"||document.getElementById("font-"+l))return;
 const f=l==="hi"?"Noto+Sans+Devanagari:wght@500;700;900":"Noto+Sans+Gujarati:wght@500;700;900";
 const k=document.createElement("link");k.id="font-"+l;k.rel="stylesheet";k.href="https://fonts.googleapis.com/css2?family="+f+"&display=swap";document.head.appendChild(k);
}
/* static text on the page: translated text node by text node */
const ORIG=new WeakMap();
const SKIPID=new Set(["groups","menu","planRows","g-taste","ttabs","picks","buy","make","vReady","scard","vDone","bar","cTitle","cCount","heroSub","ovTxt","mSum","gotN","sumN","sumR","nPacks","nRec","vovName","vovQty","vovLbl","next","auto","spk","lang","toast"]);
function walkStatic(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){let e=n.parentElement;while(e&&e!==root){if(e.id&&SKIPID.has(e.id))return NodeFilter.FILTER_REJECT;if(e.tagName==="SCRIPT"||e.tagName==="STYLE"||e.tagName==="svg")return NodeFilter.FILTER_REJECT;e=e.parentElement}return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const ns=[];while(w.nextNode())ns.push(w.currentNode);
 for(const n of ns){if(!ORIG.has(n))ORIG.set(n,n.nodeValue);const o=ORIG.get(n),t=o.trim();const tr=T(t);n.nodeValue=tr===t?o:o.replace(t,tr)}
 document.querySelectorAll("[placeholder]").forEach(e=>{if(!e.dataset.ph)e.dataset.ph=e.placeholder;e.placeholder=T(e.dataset.ph)});
 document.querySelectorAll("[data-al]").forEach(e=>e.setAttribute("aria-label",T(e.dataset.al)));
}
function applyLangAttr(){document.documentElement.lang=LANG==="en"?"en":LANG;document.body.dataset.lang=LANG;const s=$("lang");if(s)s.value=LANG}

/* voice */
const SY=window.speechSynthesis||null;
let VOICE=false,voices=[],spkDone=Promise.resolve(),voiceNote={};
function loadVoices(){if(SY)voices=SY.getVoices()||[]}
if(SY){loadVoices();SY.addEventListener?.("voiceschanged",loadVoices)}
const pickVoice=l=>{const c=LCODE[l].toLowerCase();return voices.find(v=>v.lang.toLowerCase().replace("_","-")===c)||voices.find(v=>v.lang.toLowerCase().startsWith(l))};
function toast(msg){const t=$("toast");if(!t)return;t.textContent=msg;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>{t.hidden=true},6000)}
async function say(build){
 if(!SY||!VOICE)return;
 SY.cancel();loadVoices();
 let l=LANG,v=pickVoice(l);
 if(!v&&l==="gu"){await loadDict("hi");if(pickVoice("hi")){l="hi";v=pickVoice("hi");if(!voiceNote.gu){voiceNote.gu=1;toast(T("This phone has no Gujarati voice, so steps are read in Hindi. You can add a Gujarati voice in your phone's text-to-speech settings."))}}}
 if(!v&&l==="hi"&&!pickVoice("hi")){if(!voiceNote.hi){voiceNote.hi=1;toast(T("This phone has no Hindi voice, so steps are read in English. You can add a Hindi voice in your phone's text-to-speech settings."))}l="en";v=pickVoice("en")}
 const text=build((s,vv)=>TL(l,s,vv));
 const u=new SpeechSynthesisUtterance(text);u.lang=LCODE[l];if(v)u.voice=v;u.rate=l==="en"?1:.92;
 spkDone=new Promise(r=>{u.onend=r;u.onerror=r;setTimeout(r,Math.max(4000,text.length*120))});
 SY.speak(u);
}
function hush(){if(SY)SY.cancel();spkDone=Promise.resolve()}
const SPU={g:"grams",ml:"millilitres",kg:"kilos",L:"litres",pc:"piece",pcs:"pieces",portion:"portion"};

/* ---------------- UI ---------------- */
const PAGE=document.body.dataset.page||"home";
const FOOD=FOODS.find(f=>f.id===PAGE)||null;
const LIST=FOOD?FOOD.recipes.map(id=>RID[id]).filter(Boolean):[];
const FRESH={"Boneless thigh":"chicken","Boneless breast":"chicken","Chicken wings":"chicken","Whole chicken":"chicken","Chicken to brine":"chicken","Chicken patty":"patty","Egg":"egg","Lemon juice":"lemon","Water":"water","Cold water":"water","Ice-cold water":"water"};
const FRESHN={chicken:"Fresh halal chicken",patty:"From your fry step",egg:"Fresh egg",lemon:"Fresh lemon",water:"From the tap or fridge"};
const TIME={mayo:"10 min",creamy:"5 min",fire:"15 min",firemayo:"3 min",brine:"5 min + 1½ h",pattyA:"20 min + 2 h",filletB:"15 min",flour:"5 min",dip:"3 min",fry:"15 min",season:"3 min",fries:"6 min",classic:"2 min",fireS:"2 min",cheese:"2 min",firecheese:"2 min",
 wingsMar:"10 min + 4 h",wingsFry:"15 min",serveWings:"1 min",piecesBrine:"20 min + overnight",piecesFry:"25 min",servePiece:"1 min",fireDip:"1 min",popcornPrep:"10 min + 1 h",popcornFry:"10 min",servePopcorn:"1 min",bitesMar:"10 min + 2 h",bitesFry:"12 min",serveBites:"1 min",
 filletPrep:"10 min + 1½ h",filletFry:"12 min",steakPrep:"10 min + 1 h",steakFry:"10 min",stripsPrep:"10 min + 1 h",stripsFry:"10 min",slaw:"15 min + 1 h",serveSlaw:"1 min",salsa:"15 min + 30 min",serveSalsa:"1 min",serveAchaar:"1 min",serveRoll:"2 min",serveFries:"1 min",
 dipFire:"1 min",dipFireMayo:"1 min",dipCreamy:"1 min",dipKetchup:"1 min",shakeChoc:"3 min",shakeStraw:"3 min",sundae:"2 min",cone:"1 min",fbClassic:"2 min",fbHot:"2 min",fbCheese:"2 min",fbHotCheese:"2 min",steakBurger:"2 min",doubleSteak:"3 min",wrap:"3 min",slawWrap:"3 min",friesRoll:"2 min"};
const GROUPN={Sauces:"Sauces",Chicken:"Prepare the chicken","Coat & fry":"Coat and fry",Fries:"Fries",Sides:"Make the side",Build:"Build it",Serve:"Serve it",Sweet:"Make it"};
const GCOL={Sauces:"#ffc12e",Chicken:"#f0a58c","Coat & fry":"#d7261c",Fries:"#f4b93a",Sides:"#7cc24a",Build:"#1d1410",Serve:"#1d1410",Sweet:"#e0485c"};
let phase="ready", F={}, PROG={}, TICK={}, TAB="cook", TT="classic", SH={}, wl=null;
const stage=$("stage"), vid=$("vid");
const on=(id,ev,fn)=>{const e=$(id);if(e)e.addEventListener(ev,fn)};
const fimg=k=>BASE+"f/"+k+".webp", vimg=k=>BASE+"v/"+k;

function renderStatic(s){drawVessel(s.v);setLevel(s.v,s.lvl,s.col);setFlame(s.flame);drawObj(s)}
const showName=p=>T(p.n);
const FQ=(q,u,sc)=>{const a=fmtQ(q,u,sc);return [a[0],U(a[1])]};
const isMade=p=>!!MADEMAP[p.n]||p.layer==="cream"||p.layer==="fire"||p.layer==="patty";
function photo(p){
 const pk=packOf(p),fr=FRESH[p.n];
 if(pk)return `<img src="${pimg(pk)}" alt="${esc(PACKS[pk])}">`;
 if(fr)return `<img class="cover" src="${fimg(fr)}" alt="">`;
 const col=p.c||(p.layer&&LAYER[p.layer]?LAYER[p.layer].c:"#e7b06a");
 return `<span class="sw" style="background:${col}"></span>`;
}
const qtxt=p=>p.q!=null?FQ(p.q,p.u,scale).join(" "):"";
function miseOf(r){
 const out=[],seen={};
 r.steps.forEach((p,i)=>{
  if(p.q==null||p.layer==="bunT")return;
  const key=(packOf(p)||p.n)+"|"+p.u;
  if(seen[key]!=null){out[seen[key]].q+=p.q;return}
  seen[key]=out.length;out.push(Object.assign({},p,{i}));
 });
 return out;
}

/* ---------- recipe cards ---------- */
const vidOf2=r=>p=>VIDS[r.id+":"+p.n]||null;
function rimg(r){
 const v=r.steps.map(vidOf2(r)).find(Boolean);
 if(v)return `<img src="${vimg(v)}.jpg" alt="" loading="lazy">`;
 const ph=r.steps.filter(p=>packOf(p)||FRESH[p.n]).slice(0,3);
 return `<div class="coll">${ph.map(p=>{const pk=packOf(p);return pk?`<img src="${pimg(pk)}" alt="">`:`<img src="${fimg(FRESH[p.n])}" alt="" style="object-fit:cover">`}).join("")||`<span class="sw" style="background:${r.dot}"></span>`}</div>`;
}
const stepOf=(a,b)=>T("Step {a} of {b}",{a,b});
const nRec=n=>T(n===1?"{n} recipe":"{n} recipes",{n});
const nSteps=n=>T("{n} steps",{n});
function status(r){const g=PROG[r.id];if(g==="done")return `<span class="pill done">${T("Done ✓")}</span>`;if(g!=null&&g>=0)return `<span class="pill">${stepOf(g+1,r.steps.length)}</span>`;return ""}
function rst(r){const g=PROG[r.id];if(g==="done")return `<em class="rst done">${T("Done ✓")}</em>`;if(g!=null&&g>=0)return `<em class="rst">${stepOf(g+1,r.steps.length)}</em>`;return ""}
function home(){
 if($("nPacks"))$("nPacks").textContent=Object.keys(PACKS).length;
 if($("nRec"))$("nRec").textContent=RECIPES.length;
 if($("groups")){
  const groups=[...new Set(LIST.map(r=>r.g))];
  $("groups").innerHTML=groups.map(g=>{const rs=LIST.filter(r=>r.g===g);return `<div class="group"><h3><i style="background:${GCOL[g]||"#d7261c"}"></i>${esc(T(GROUPN[g]||g))} <small>${nRec(rs.length)}</small></h3><div class="cards">${rs.map(r=>`<button class="rcard" data-id="${r.id}" id="card-${r.id}"><div class="rimg">${rimg(r)}${status(r)}</div><div class="rbody"><b>${esc(T(r.n))}</b><span>${nSteps(r.steps.length)} · ${esc(TIMEX(TIME[r.id]))}</span>${rst(r)}</div></button>`).join("")}</div></div>`}).join("");
  const done=LIST.filter(r=>PROG[r.id]==="done").length;
  $("ovTxt").textContent=T("{a} of {b} done",{a:done,b:LIST.length});$("ovBar").style.width=(done/LIST.length*100)+"%";
  const nx=LIST.find(r=>PROG[r.id]!=="done")||LIST[0];
  $("heroSub").textContent=(PROG[nx.id]!=null&&PROG[nx.id]!=="done"?T("Continue:")+" ":"")+T(nx.n);$("heroGo").dataset.id=nx.id;
 }
 if($("menu"))menuGrid();
}
function foodDone(f){const rs=f.recipes;return rs.filter(id=>PROG[id]==="done").length}
function menuGrid(){
 $("menu").innerHTML=FGRP.map(g=>{const fs=FOODS.filter(f=>f.grp===g);return `<div class="group"><h3><i style="background:${g==="Chicken"?"#f0a58c":g==="Sweet"?"#e0485c":g==="Sides & dips"?"#7cc24a":"#d7261c"}"></i>${esc(T(g))} <small>${fs.length}</small></h3><div class="fcards">${fs.map(f=>{const d=foodDone(f);return `<a class="fcard" href="${f.id}/index.html"><div class="fimg"><img src="m/${f.id}.webp" alt="" loading="lazy">${d?`<span class="pill${d===f.recipes.length?" done":""}">${d===f.recipes.length?T("Done ✓"):T("{a} of {b} done",{a:d,b:f.recipes.length})}</span>`:""}</div><div class="fbody"><b>${esc(T(f.n))}</b><span>${esc(T(f.blurb))}</span><em>${nRec(f.recipes.length)} →</em></div></a>`}).join("")}</div></div>`}).join("");
}

/* ---------- cook mode ---------- */
function openCook(id,resume){
 R=RID[id]||LIST[0];curV=null;
 const g=PROG[R.id];
 if(resume&&g!=null&&g!=="done"&&g>=0){phase="step";idx=g}else{phase="ready";idx=0}
 $("cook").classList.add("open");document.body.style.overflow="hidden";
 $("cTitle").textContent=T(R.n);
 show();save();keepOn();
}
async function keepOn(){try{if(navigator.wakeLock&&!wl&&document.visibilityState==="visible"){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}}catch(e){}}
function letOff(){try{wl&&wl.release()}catch(e){}wl=null}
function closeCook(){setAuto(false);hush();letOff();token++;vid.pause();$("cook").classList.remove("open");document.body.style.overflow="";home();save();
 const c=$("card-"+R.id);if(c)c.focus({preventScroll:false})}
function bar(){
 $("bar").innerHTML=R.steps.map((_,i)=>`<button class="${phase==="done"||(phase==="step"&&i<idx)?"d":phase==="step"&&i===idx?"n":""}" data-i="${i}" aria-label="${T("Step")} ${i+1}"></button>`).join("");
}
function show(){
 $("vReady").hidden=phase!=="ready";$("vStep").hidden=phase!=="step";$("vDone").hidden=phase!=="done";
 $("vStep").style.display=phase==="step"?"":"none";
 $("auto").style.visibility=phase==="step"?"visible":"hidden";
 bar();$("cmain").scrollTop=0;
 $("cCount").textContent=phase==="ready"?T("Get ready"):phase==="done"?T("Done"):stepOf(idx+1,R.steps.length);
 if(phase==="ready"){token++;vid.pause();ready();sayReady()}
 else if(phase==="step"){if(PROG[R.id]!=="done")PROG[R.id]=idx;play();sayStep()}
 else{token++;vid.pause();finish();say(t=>t("{x} is done",{x:t(R.n)})+". "+t("Nice work. Taste it now and write down anything you'd change."))}
 $("back").disabled=phase==="ready";
 $("next").innerHTML=T(phase==="ready"?"Start cooking →":phase==="done"?"Next recipe →":idx===R.steps.length-1?"Finish ✓":"Next step →");
}
function ready(){
 const m=miseOf(R),t=TICK[R.id]||[];
 const nOn=m.filter(p=>t.includes(p.i)).length;
 $("vReady").innerHTML=`<h2>${T("Get these ready")}</h2><p>${m.length?T("{n} things for {x}. Tap each one as you put it on the counter.",{n:m.length,x:esc(T(R.n))}):T("Nothing to measure for {x}. Just follow the steps.",{x:esc(T(R.n))})}</p>
 ${m.length?`<div class="rtop"><button class="all" id="tickAll">${T(nOn===m.length?"Clear all":"I have everything ✓")}</button><span class="rcount" id="rcount">${T("{a} of {b} ready",{a:nOn,b:m.length})}</span></div>`:""}
 <div class="mise">${m.map(p=>{const pk=packOf(p),on=t.includes(p.i);return `<button class="mi${on?" on":""}" data-i="${p.i}" aria-pressed="${on}"><span class="ck">✓</span><span class="ph">${photo(p)}</span><span class="mt"><b>${esc(showName(p))}</b><small>${esc(pk?T(PACKS[pk]):T(isMade(p)?"You made this earlier":FRESHN[FRESH[p.n]]||"Any good brand"))}</small></span><em>${esc(qtxt(p))}</em></button>`}).join("")}</div>`;
}
function stepCard(){
 const p=R.steps[idx],pk=packOf(p),q=p.q!=null?FQ(p.q,p.u,scale):null,hasPh=pk||FRESH[p.n]||p.t==="add"||p.layer;
 $("scard").innerHTML=`<div class="snum">${stepOf(`<b>${idx+1}</b>`,R.steps.length)}</div>
 <div class="pq"><div class="prod">${hasPh?`<span class="ph">${photo(p)}</span>`:""}<div><small>${T(p.t==="add"?"Add":"Now")}</small><h2>${esc(showName(p))}</h2>${pk?`<span class="brand">${esc(T(PACKS[pk]))}</span>`:""}</div></div>
 ${q?`<div class="qty">${esc(q[0])}<small>${esc(q[1])}</small></div>`:""}</div>
 <p class="txt">${esc(T(p.txt))}</p>
 ${p.tags?`<div class="tags">${p.tags.map(t=>`<span class="tag ${t[0]}">${esc(T(t[1]))}</span>`).join("")}</div>`:""}`;
}
const nextOf=r=>{const k=LIST.indexOf(r);return LIST[(k+1)%LIST.length]};
function finish(){
 PROG[R.id]="done";
 const nx=nextOf(R);
 $("vDone").innerHTML=`<div class="big">✓</div><h2>${T("{x} is done",{x:esc(T(R.n))})}</h2><p>${T("Nice work. Taste it now and write down anything you'd change.")}</p>
 <button class="nextr" id="nextCard" data-id="${nx.id}"><div class="rimg">${rimg(nx)}</div><div><small>${T("Up next")}</small><b>${esc(T(nx.n))}</b><small>${nSteps(nx.steps.length)} · ${esc(TIMEX(TIME[nx.id]))}</small></div></button>`;
 save();
}
async function play(){
 const my=++token;
 document.getAnimations().forEach(a=>{if(st.contains(a.effect?.target))a.cancel()});
 fx.innerHTML="";hud.innerHTML="";
 const before=stateAt(R,idx),after=stateAt(R,idx+1);
 renderStatic(before);
 stepCard();save();
 const p=R.steps[idx],vi=vidOf(p);
 if(vi){
  const pk=packOf(p),q=p.q!=null?FQ(p.q,p.u,scale):null;
  $("vov").classList.toggle("nopack",!pk);
  if(pk)$("vovImg").src=pimg(pk);
  $("vovLbl").textContent=T(pk?"Use this":"Watch");
  $("vovName").textContent=pk?T(PACKS[pk]):T(p.n);
  $("vovQty").textContent=q?q.join(" "):"";
  if(!vid.src.endsWith("v/"+vi+".mp4")){vid.src=vimg(vi)+".mp4";vid.poster=vimg(vi)+".jpg"}
  stage.classList.add("vid");
  try{vid.currentTime=0}catch(e){}
  if(!RM)vid.play().catch(()=>{});
  renderStatic(after);
  await new Promise(r=>setTimeout(r,RM?0:4500));
  if(my!==token)return;
  if(autoOn){await spkDone;if(my===token&&autoOn)advance()}
  return;
 }
 stage.classList.remove("vid");vid.pause();
 try{if(p.t==="add")await playAdd(p,before,after,my);else await playDo(p,before,after,my)}catch(e){}
 if(my!==token)return;
 await new Promise(r=>setTimeout(r,RM?0:250));
 if(my!==token)return;
 fx.innerHTML="";renderStatic(after);
 if(autoOn){await new Promise(r=>setTimeout(r,1400));await spkDone;if(my===token&&autoOn)advance()}
}
function advance(){
 if(phase==="ready"){phase="step";idx=0}
 else if(phase==="step"){if(idx<R.steps.length-1)idx++;else{phase="done";setAuto(false)}}
 else{openCook(nextOf(R).id);return}
 show();
}
function retreat(){
 if(phase==="step"){if(idx>0)idx--;else phase="ready"}
 else if(phase==="done"){phase="step";idx=R.steps.length-1}
 show();
}
function setAuto(on){autoOn=on;$("auto").setAttribute("aria-pressed",String(on));$("auto").textContent=T(on?"Pause":"Auto play")}
/* voice: what to read */
const spQ=(t,p)=>{if(p.q==null)return "";const a=fmtQ(p.q,p.u,scale);return a[0]+" "+t(SPU[a[1]]||a[1])};
function sayStep(){if(!VOICE||phase!=="step")return;const p=R.steps[idx];
 say(t=>{const q=spQ(t,p);return t("Step")+" "+(idx+1)+". "+(p.t==="add"?(t("Add")==="Add"?"Add ":"")+t(p.n)+(q?", "+q:"")+". ":t(p.n)+". ")+t(p.txt)})}
function sayReady(){if(!VOICE||phase!=="ready")return;const m=miseOf(R);
 say(t=>t(R.n)+". "+t("Get these ready")+": "+m.map(p=>t(p.n)+" "+spQ(t,p)).join(", ")+".")}
function setVoice(on){VOICE=on&&!!SY;const b=$("spk");if(b){b.setAttribute("aria-pressed",String(VOICE));b.classList.toggle("on",VOICE)}
 if(!VOICE)hush();try{localStorage.setItem("ssc-voice",VOICE?"1":"")}catch(e){}}

/* plan (sliders page) */
const PLAN=[["Egg-free mayo + creamy sauce",[[0,25]]],["Fire Sauce, cool, Fire Mayo",[[25,60]]],["Patty A: mix, shape, freeze",[[60,85],[85,205,"freezing 2 h"]]],["Fillet B: cut, then brine",[[85,100],[100,190,"brining 1½ h"]]],["Coating flour + wet dip",[[190,205]]],["Coat, fry, check 74°C",[[205,245]]],["Fries",[[245,260]]],["Build and taste",[[260,290]]]];
const hm=m=>Math.floor(m/60)+":"+String(m%60).padStart(2,"0");
function renderPlan(){if($("planRows"))$("planRows").innerHTML=PLAN.map((p,k)=>`<div class="prow"><span class="pn">${k+1}</span><b>${esc(T(p[0]))}</b><span class="when">${hm(p[1][0][0])} – ${hm(p[1][0][1])} · ${p[1][0][1]-p[1][0][0]} ${T("min")}${p[1][1]?`<br><i>${T("then {x}",{x:esc(T(p[1][1][2]))})}</i>`:""}</span><div class="track">${p[1].map(s=>`<div class="seg${s[2]?" wait":""}" style="left:${s[0]/300*100}%;width:${(s[1]-s[0])/300*100}%">${s[2]?esc(T(s[2])):""}</div>`).join("")}</div></div>`).join("")}

/* taste (home page) */
const TASTE=[{id:"classic",n:"Classic Slider"},{id:"fire",n:"Fire Slider"},{id:"cheese",n:"Cheese Slider"},{id:"firecheese",n:"Fire Cheese Slider"},{id:"fillet",n:"Fillet Burger"},{id:"steak",n:"Steak Burger"},{id:"wings",n:"Hot Wings"},{id:"pieces",n:"Chicken Pieces"},{id:"popcorn",n:"Popcorn Chicken"},{id:"bites",n:"Boneless Bites"},{id:"wrap",n:"Strip Wrap"},{id:"fries",n:"Fries"},{id:"slaw",n:"Coleslaw"},{id:"salsa",n:"Tomato Salsa"},{id:"shake",n:"Thick Shake"}];
const NOCHICK=new Set(["fries","slaw","salsa","shake"]);
const SC=[["crunch","Crunch",5],["juicy","Juiciness",5],["salt","Saltiness balance",5],["sauce","Sauce taste",5],["like","Overall liking",5],["close","Closeness to Chicken Licken",10]];
const scFor=t=>SC.filter(s=>!(NOCHICK.has(t.id)&&(s[0]==="sauce"||s[0]==="juicy"))&&!(t.id==="shake"&&s[0]==="crunch"));
function renderTaste(){if($("g-taste"))$("g-taste").innerHTML=TASTE.map(t=>`<div class="tcard" id="tc-${t.id}" role="tabpanel"><h3>${esc(T(t.n))}</h3>${scFor(t).map(s=>{const id=`f-${t.id}-${s[0]}`;return `<div class="sc"><span class="lab" id="${id}-l">${esc(T(s[1]))} <span class="note">1–${s[2]}</span></span><div class="chips" role="radiogroup" aria-labelledby="${id}-l" data-f="${id}">${Array.from({length:s[2]},(_,n)=>`<button role="radio" aria-checked="false" data-v="${n+1}">${n+1}</button>`).join("")}</div></div>`}).join("")}<label for="f-${t.id}-note" class="note">${T("Notes")}</label><textarea id="f-${t.id}-note" placeholder="${esc(T("What would you change?"))}"></textarea></div>`).join("");
 document.querySelectorAll("#g-taste textarea").forEach(e=>{if(F[e.id]!=null)e.value=F[e.id]})}
function paintTaste(){
 if(!$("g-taste"))return;
 document.querySelectorAll("#g-taste .chips").forEach(c=>{const v=F[c.dataset.f];c.querySelectorAll("button").forEach(b=>b.setAttribute("aria-checked",String(b.dataset.v===String(v))))});
 $("ttabs").innerHTML=TASTE.map(t=>`<button role="tab" data-t="${t.id}" aria-selected="${t.id===TT}" class="${Object.keys(F).some(k=>k.startsWith("f-"+t.id+"-")&&F[k])?"has":""}">${esc(T(t.n.replace(" Slider","")))}</button>`).join("");
 if(!TASTE.some(t=>t.id===TT))TT="classic";
 TASTE.forEach(t=>$("tc-"+t.id).classList.toggle("on",t.id===TT));
}
function setTab(t,noScroll){
 if(!document.querySelector(`#tabbar [data-tab="${t}"]`))t="cook";
 TAB=t;document.body.dataset.tab=t;document.querySelectorAll("#tabbar [data-tab]").forEach(x=>{if(x.dataset.tab===t)x.setAttribute("aria-current","page");else x.removeAttribute("aria-current")});if(!noScroll)scrollTo(0,0);save()}

/* ---------- shopping list ---------- */
const SERVE=RECIPES.filter(r=>r.serve);
const fmtAmt=(x,u)=>{
 if(u==="g"&&x>=1000)return [+(x/1000).toFixed(x>=10000?1:2),"kg"];
 if(u==="ml"&&x>=1000)return [+(x/1000).toFixed(x>=10000?1:2),"L"];
 if(u==="pc")return [Math.ceil(x-1e-9),U(Math.ceil(x-1e-9)===1?"pc":"pcs")];
 return [x<10?Math.round(x*10)/10:Math.round(x),u];
};
const amtTxt=(x,u)=>fmtAmt(x,u).join(" ");
let FULL=false;
const calc=(counts,full)=>plan(counts,full);
const SHOPN={serveWings:"Hot wings, box of 6",servePiece:"Chicken piece",fireDip:"Fire-dipped piece",servePopcorn:"Popcorn chicken",serveBites:"Boneless bites, box of 6",serveSlaw:"Coleslaw",serveSalsa:"Tomato salsa",serveAchaar:"Mango achaar",serveRoll:"Toasted soft roll",serveFries:"Regular fries",dipFire:"Fire Sauce pot",dipFireMayo:"Fire Mayo pot",dipCreamy:"Creamy sauce pot",dipKetchup:"Ketchup pot"};
const sn=r=>T(SHOPN[r.id]||r.n);
function packHint(k,x,u){
 if(EACH[k]){const e=EACH[k],n=Math.max(1,Math.ceil(x/e[0]-0.05));return T("about {n} {u}",{n,u:T(n===1?e[1]:e[2])})}
 const ps=PACKSIZE[k];if(!ps)return "";
 const n=Math.max(1,Math.ceil(x/ps[0]-1e-9));return T(n>1?"{n} packs of {a}":"{n} pack of {a}",{n,a:amtTxt(ps[0],ps[1])});
}
function perOne(id){
 const {acc,unit}=calc({[id]:1});
 const order=CATS.flatMap(c=>c[1]);
 const one=(x,u)=>x<0.15&&u!=="pc"?"a pinch":amtTxt(x,u);
 return Object.keys(acc).sort((a,b)=>order.indexOf(a)-order.indexOf(b)).map(k=>{const nm=T((ING[k]||k).replace(/ \(.*\)/,"")).toLowerCase().replace(/\bmsg\b/,"MSG");
  if(unit[k]==="pc"&&acc[k]<0.95)return T("{x}: 1 for every {n}",{x:nm,n:Math.round(1/acc[k])});
  if(unit[k]==="pc")return `${Math.round(acc[k]*10)/10} ${nm}`;
  const t=one(acc[k],unit[k]);return t==="a pinch"?T("a pinch of {x}",{x:nm}):`${t} ${nm}`}).join("|");
}
const PHONE=()=>matchMedia("(max-width:760px)").matches;
let BT={};
function shopUI(){
 const groups=FOODS.map(f=>({f,rs:f.recipes.map(id=>RID[id]).filter(r=>r&&r.serve)})).filter(g=>g.rs.length);
 const seen=new Set();
 $("picks").innerHTML=groups.map(({f,rs})=>{rs=rs.filter(r=>!seen.has(r.id));rs.forEach(r=>seen.add(r.id));if(!rs.length)return "";
  const open=!PHONE()||rs.some(r=>+SH[r.id]>0)||location.hash.includes("f="+f.id);
  return `<details class="sgroup" id="sg-${f.id}"${open?" open":""}><summary class="sghead"><img src="${BASE}m/${f.id}.webp" alt=""><div><b>${esc(T(f.n))}</b><span class="gcount" data-g="${f.id}"></span></div><i class="chev" aria-hidden="true"></i></summary>
  ${rs.map(r=>`<div class="srow" data-id="${r.id}"><div class="sname"><b>${esc(sn(r))}</b><small>${T("per {u}",{u:esc(T(r.serve.u.replace(/ \(.*\)/,"")))})}</small></div>
   <details class="one"><summary>${T("What 1 {u} uses",{u:esc(T(r.serve.u.replace(/ \(.*\)/,"")))})}</summary><ul>${perOne(r.id).split("|").map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>
   <div class="stepper"><button class="minus" aria-label="One less ${esc(sn(r))}">−</button><input type="number" inputmode="numeric" min="0" max="999" value="${SH[r.id]||0}" aria-label="How many ${esc(r.serve.us)} of ${esc(sn(r))}"><button class="plus" aria-label="One more ${esc(sn(r))}">+</button></div></div>`).join("")}<a class="howto" href="${BASE}${f.id}/index.html">${T("How to make {x} →",{x:esc(T(f.n))})}</a></details>`}).join("");
 shopCalc();
}
function shopCalc(){
 const {acc,made,unit}=calc(SH,FULL);
 const items=Object.values(SH).reduce((a,b)=>a+(+b||0),0);
 document.querySelectorAll(".srow").forEach(r=>r.classList.toggle("on",(+SH[r.dataset.id]||0)>0));
 const fried=(acc.fryoil||0)>0;
 let rows=0,html="";
 for(const [cat,keys] of CATS){
  const ks=keys.filter(k=>acc[k]>0.0001);
  if(cat==="Oil and vinegar"&&fried&&!ks.includes("fryfill"))ks.push("fryfill");
  if(!ks.length)continue;
  html+=`<div class="bcat"><h4>${esc(T(cat))}</h4>${ks.map(k=>{rows++;
   if(k==="fryfill")return `<button class="brow${BT[k]?" got":""}" data-k="${k}" aria-pressed="${!!BT[k]}"><span class="bph"><img src="${pimg("oil")}" alt=""></span><span class="bn"><b>${T("Oil to fill the fryer")}</b><small>${T("One time, about 8 cm deep. Change it every 2–3 days.")}</small><em>${esc(packHint("oil",3000,"ml"))}</em></span><span class="ba"><b>3 L</b></span><span class="tick" aria-hidden="true">✓</span></button>`;
   const pk=PACKS[k]&&!["lettuce","tomatof","cabbage","carrot","onionf","gchilli","coriander"].includes(k)?T(PACKS[k]):"";
   const ph=PACKS[k]||PIMG[k]?`<img src="${pimg(k)}" alt="">`:FRESHIMG[k]?`<img class="cover" src="${fimg(FRESHIMG[k])}" alt="">`:`<span class="sw" style="background:#e7b06a"></span>`;
   const hint=packHint(k,acc[k],unit[k]);
   return `<button class="brow${BT[k]?" got":""}" data-k="${k}" aria-pressed="${!!BT[k]}"><span class="bph">${ph}</span><span class="bn"><b>${esc(T(ING[k]||k))}</b>${pk?`<small>${esc(pk)}</small>`:""}${hint?`<em>${esc(hint)}</em>`:""}</span><span class="ba"><b>${esc(amtTxt(acc[k],unit[k]))}</b></span><span class="tick" aria-hidden="true">✓</span></button>`}).join("")}</div>`;
 }
 $("buy").innerHTML=items?html:`<div class="empty"><b>${T("Nothing yet.")}</b> ${T("Press + next to what you want to make, and everything you need to buy shows up here.")}</div>`;
 const mk=Object.keys(made).filter(k=>made[k]>0.0001&&!/Fry$|^fry$/.test(k)||k==="fries");
 const MADEN={mayo:"Egg-free mayo",creamy:"Creamy sauce",fire:"Fire Sauce",firemayo:"Fire Mayo",flour:"Coating flour",dip:"Wet dip",brine:"Brine (for this much chicken)",pattyA:"Chicken patties",filletB:"Fillet squares",season:"Fries seasoning",fries:"Fries",wingsMar:"Marinated wing pieces",piecesBrine:"Brined chicken pieces",popcornPrep:"Popcorn chicken cubes",bitesMar:"Marinated bites",filletPrep:"Burger fillets",steakPrep:"Chicken steaks",stripsPrep:"Chicken strips",slaw:"Coleslaw",salsa:"Tomato salsa"};
 $("make").innerHTML=items&&mk.length?mk.filter(k=>MADEN[k]).map(k=>`<li><b>${esc(T(MADEN[k]))}</b><span>${esc(unit[k]==="portion"?(Math.round(made[k]*10)/10)+" "+U(made[k]>1?"portions":"portion"):amtTxt(made[k],unit[k]))}</span></li>`).join(""):`<li class="note">${T("Shows up when you add something.")}</li>`;
 $("sumN").textContent=items;$("sumR").textContent=rows;
 document.querySelectorAll(".gcount").forEach(g=>{const f=FOODS.find(x=>x.id===g.dataset.g);const n=f.recipes.reduce((a,id)=>a+(RID[id]&&RID[id].serve?(+SH[id]||0):0),0);g.textContent=n?T("{n} picked",{n}):"";});
 const got=[...document.querySelectorAll(".brow.got")].length;
 $("gotN").textContent=items&&rows?(got?T("{a} of {b} bought · tap to tick",{a:got,b:rows}):T("Tap a row to tick it off in the shop")):"";
 $("gotClr").hidden=!got;
 $("mSum").innerHTML=items?T(items>1?"{a} items · {b} things to buy":"{a} item · {b} things to buy",{a:`<b>${items}</b>`,b:`<b>${rows}</b>`}):T("Add what you want to make");
 save();
}
const FRESHIMG={thigh:"chicken",breast:"chicken",wings:"chicken",wholechk:"chicken",egg:"egg",lemon:"lemon"};
function shopText(){
 const {acc,unit}=calc(SH,FULL);
 const L=["The Square Slider Co. — "+T("Shopping list"),""];
 L.push(T("Making:"));for(const r of SERVE){const n=+SH[r.id]||0;if(n)L.push(`  ${n} × ${sn(r)}`)}
 if(FULL)L.push("  ("+T("sauces made in full batches")+")");
 for(const [cat,keys] of CATS){const ks=keys.filter(k=>acc[k]>0.0001);if(!ks.length)continue;L.push("",T(cat).toUpperCase()+":");for(const k of ks){const h=packHint(k,acc[k],unit[k]);L.push(`  • ${T(ING[k]||k)}: ${amtTxt(acc[k],unit[k])}${h?" ("+h+")":""}`)}}
 if(acc.fryoil)L.push("  • "+T("Oil to fill the fryer")+": 3 L ("+T("one time")+")");
 return L.join("\n");
}
const PRESETS={test:{classic:4,fireS:4,cheese:4,firecheese:4,serveFries:4},day1:{classic:20,fireS:15,cheese:15,firecheese:10,fbClassic:10,fbHot:5,serveWings:8,servePiece:20,servePopcorn:8,serveBites:6,wrap:8,serveFries:30,serveSlaw:10,dipFire:10,dipKetchup:20,shakeChoc:5,shakeStraw:5,cone:10}};

/* ---------- persistence ---------- */
const KEY="ssc-kitchen-v3";
function snapshot(){return {FULL,BT,r:R.id,i:idx,phase,open:$("cook").classList.contains("open"),page:PAGE,scale,F,PROG,TICK,TAB,TT,SH,tabs:Object.assign(window.__tabs||{},{[PAGE]:TAB})}}
function save(){try{const old=JSON.parse(localStorage.getItem(KEY)||"{}");const s=snapshot();if(!s.open&&old.open&&old.page!==PAGE){s.open=true;s.r=old.r;s.i=old.i;s.phase=old.phase;s.page=old.page}localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
async function start(data){
 await loadDict(LANG);fontFor(LANG);applyLangAttr();walkStatic(document.body);renderPlan();renderTaste();
 try{VOICE=localStorage.getItem("ssc-voice")==="1"&&!!SY}catch(e){}setVoice(VOICE);if(!SY&&$("spk"))$("spk").hidden=true;
 setAuto(false);
 let s=data&&data.r?data:null;
 if(!s){try{s=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}}
 if(s){F=s.F||{};scale=s.scale||1;PROG=s.PROG||{};TICK=s.TICK||{};TT=s.TT||"classic";SH=s.SH||{};FULL=!!s.FULL;BT=s.BT||{};window.__tabs=s.tabs||{};TAB=(s.tabs&&s.tabs[PAGE])||"cook"}
 document.querySelectorAll("#g-taste textarea").forEach(e=>{if(F[e.id]!=null)e.value=F[e.id]});paintTaste();setTab(TAB,true);
 document.querySelectorAll(".batch button").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.s===scale)));
 if(PAGE==="shop"){
  const m=location.hash.match(/f=([a-z-]+)/);
  if(m){const f=FOODS.find(x=>x.id===m[1]);if(f){const rs=f.recipes.filter(id=>RID[id]&&RID[id].serve);if(!rs.some(id=>+SH[id]>0))rs.forEach(id=>SH[id]=f.id==="sliders"?4:1);}}
  if($("fullB"))$("fullB").checked=FULL;
  shopUI();
  if(m)requestAnimationFrame(()=>{const g=$("sg-"+m[1]);if(g){g.classList.add("hl");g.scrollIntoView({block:"start"})}});
 }
 home();
 if(s&&s.open&&s.r&&(s.page||"sliders")===PAGE&&LIST.some(r=>r.id===s.r)){R=RID[s.r];phase=s.phase||"ready";idx=Math.min(s.i||0,R.steps.length-1);curV=null;$("cook").classList.add("open");document.body.style.overflow="hidden";$("cTitle").textContent=T(R.n);show()}
 const hv=$("heroVid");if(hv&&!RM&&matchMedia("(min-width:761px)").matches)hv.play().catch(()=>{});
 window.claude?.hot?.snapshot?.(snapshot);
}

/* ---------- events ---------- */
on("groups","click",e=>{const c=e.target.closest(".rcard");if(c)openCook(c.dataset.id,true)});
on("heroGo","click",()=>openCook($("heroGo").dataset.id,true));
on("close","click",closeCook);
on("next","click",()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}advance()});
on("back","click",retreat);
on("again","click",()=>{play();sayStep()});
on("auto","click",()=>{setAuto(!autoOn);if(autoOn)play()});
on("bar","click",e=>{const b=e.target.closest("[data-i]");if(b){phase="step";idx=+b.dataset.i;show()}});
on("vReady","click",e=>{
 if(e.target.closest("#tickAll")){const m=miseOf(R),t=TICK[R.id]||[];TICK[R.id]=m.every(p=>t.includes(p.i))?[]:m.map(p=>p.i);ready();save();return}
 const m=e.target.closest(".mi");if(!m)return;const i=+m.dataset.i,t=TICK[R.id]=TICK[R.id]||[];const k=t.indexOf(i);k<0?t.push(i):t.splice(k,1);m.classList.toggle("on",k<0);m.setAttribute("aria-pressed",String(k<0));
 const all=miseOf(R),n=all.filter(p=>t.includes(p.i)).length;$("rcount").textContent=T("{a} of {b} ready",{a:n,b:all.length});$("tickAll").textContent=T(n===all.length?"Clear all":"I have everything ✓");save()});
on("vDone","click",e=>{const c=e.target.closest("#nextCard");if(c)openCook(c.dataset.id)});
document.querySelectorAll(".batch button").forEach(b=>b.addEventListener("click",()=>{scale=+b.dataset.s;document.querySelectorAll(".batch button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if($("cook").classList.contains("open")){if(phase==="ready")ready();else if(phase==="step")stepCard()}save()}));
addEventListener("keydown",e=>{if(!$("cook").classList.contains("open")||e.target.matches("input,textarea"))return;
 if(e.key==="ArrowRight"){e.preventDefault();advance()}else if(e.key==="ArrowLeft"){e.preventDefault();if(phase!=="ready")retreat()}else if(e.key==="Escape")closeCook()});
let tx=null,ty=null;
on("cmain","touchstart",e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY});
on("cmain","touchend",e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0)advance();else if(phase!=="ready")retreat()}});
on("g-taste","input",e=>{F[e.target.id]=e.target.value;save()});
on("g-taste","click",e=>{const c=e.target.closest(".chips button");if(!c)return;const f=c.parentNode.dataset.f;F[f]=F[f]===c.dataset.v?"":c.dataset.v;paintTaste();save()});
on("ttabs","click",e=>{const b=e.target.closest("[data-t]");if(!b)return;TT=b.dataset.t;paintTaste();save()});
on("tabbar","click",e=>{const b=e.target.closest("[data-tab]");if(b)setTab(b.dataset.tab)});
document.addEventListener("visibilitychange",()=>{if($("cook").classList.contains("open"))keepOn()});
on("copyBtn","click",async()=>{
 const L=["The Square Slider Co. — tasting notes"];
 for(const t of TASTE){const rows=[];for(const s of scFor(t)){const v=F[`f-${t.id}-${s[0]}`];if(v)rows.push(`  ${T(s[1])}: ${v}/${s[2]}`)}const n=F[`f-${t.id}-note`];if(n)rows.push("  "+T("Notes")+": "+n);if(rows.length)L.push("",T(t.n)+":",...rows)}
 try{await navigator.clipboard.writeText(L.join("\n"));$("copyMsg").textContent=T("Copied. Paste it into the chat.")}catch(e){$("copyMsg").textContent=T("Copy was blocked here. Select the text and copy it by hand.")}
});
/* shop events */
on("picks","click",e=>{const b=e.target.closest(".minus,.plus");if(!b)return;const row=b.closest(".srow"),id=row.dataset.id,inp=row.querySelector("input");
 const n=Math.max(0,Math.min(999,(+SH[id]||0)+(b.classList.contains("plus")?1:-1)));SH[id]=n;inp.value=n;shopCalc()});
on("picks","input",e=>{const row=e.target.closest(".srow");if(!row)return;const n=Math.max(0,Math.min(999,Math.floor(+e.target.value||0)));SH[row.dataset.id]=n;shopCalc()});
on("presets","click",e=>{const b=e.target.closest("[data-p]");if(!b)return;SH=b.dataset.p==="clear"?{}:Object.assign({},PRESETS[b.dataset.p]);shopUI()});
on("shopCopy","click",async()=>{try{await navigator.clipboard.writeText(shopText());$("shopMsg").textContent=T("Copied.")}catch(e){$("shopMsg").textContent=T("Copy was blocked here.")}});
on("shopWa","click",()=>{open("https://wa.me/?text="+encodeURIComponent(shopText()),"_blank","noopener")});
on("shopPrint","click",()=>print());
on("buy","click",e=>{const r=e.target.closest(".brow");if(!r)return;const k=r.dataset.k;BT[k]=!BT[k];if(!BT[k])delete BT[k];r.classList.toggle("got",!!BT[k]);r.setAttribute("aria-pressed",String(!!BT[k]));try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}shopCalc()});
on("gotClr","click",()=>{BT={};shopCalc()});
on("fullB","change",e=>{FULL=e.target.checked;shopCalc()});
on("lang","change",async e=>{LANG=e.target.value;try{localStorage.setItem(LKEY,LANG)}catch(x){}await loadDict(LANG);fontFor(LANG);applyLangAttr();walkStatic(document.body);
 renderPlan();renderTaste();paintTaste();home();if(PAGE==="shop")shopUI();setAuto(autoOn);
 if($("cook").classList.contains("open")){$("cTitle").textContent=T(R.n);show()}});
on("spk","click",()=>{setVoice(!VOICE);if(VOICE){if(phase==="step")sayStep();else if(phase==="ready")sayReady()}});
on("mSumGo","click",()=>{$("results").scrollIntoView({behavior:RM?"auto":"smooth",block:"start"})});
addEventListener("claude:export",e=>{const rows=[];for(const r of LIST)for(const p of r.steps){const pk=packOf(p);rows.push({Recipe:r.n,Step:p.n,Product:pk?PACKS[pk]:"",Amount:qtxt(p),Instruction:p.txt})}e.detail?.setRows?.("#groups",rows)});

window.SSC={T,get LANG(){return LANG},walkStatic,SERVE,calc,perOne,ING,CATS,shopText,openCook,advance,closeCook,RECIPES,LIST,get R(){return R}};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
