/* Sample content. Every home here is invented for the design concept. In WordPress each object is one "Property" entry. */
const HOMES=[
{id:'marsa',name:'Marsa Row',dev:'Sample Developer A',city:'Dubai',area:'Dubai Marina',ll:[25.0772,55.1372],type:'Apartment',mode:'off',beds:[1,3],size:[689,1405],price:1450000,plan:[20,40,40],q:'Q4 2028',img:'p-marina',tag:'New launch',n:12},
{id:'saffa',name:'Saffa Terraces',dev:'Sample Developer B',city:'Dubai',area:'Dubai Hills Estate',ll:[25.1105,55.2478],type:'Townhouse',mode:'off',beds:[3,4],size:[2010,2640],price:2850000,plan:[10,50,40],q:'Q2 2029',img:'p-villa3',tag:'New launch',n:11},
{id:'canal',name:'Canal House',dev:'Sample Developer C',city:'Dubai',area:'Business Bay',ll:[25.1838,55.2700],type:'Apartment',mode:'off',beds:[0,2],size:[430,1180],price:920000,plan:[20,50,30],q:'Q1 2028',img:'p-stone',tag:'',n:10},
{id:'fern',name:'Fern Court',dev:'Sample Developer D',city:'Dubai',area:'Jumeirah Village Circle',ll:[25.0602,55.2094],type:'Apartment',mode:'off',beds:[0,2],size:[395,1090],price:640000,plan:[10,60,30],q:'Q3 2028',img:'p-terrace',tag:'Lowest first payment',n:9},
{id:'crescent',name:'Crescent Nine',dev:'Sample Developer A',city:'Dubai',area:'Palm Jumeirah',ll:[25.1205,55.1210],type:'Villa',mode:'off',beds:[4,6],size:[5200,8100],price:14500000,plan:[20,30,50],q:'Q4 2029',img:'p-villa',tag:'',n:8},
{id:'opera',name:'Opera Twin',dev:'Sample Developer E',city:'Dubai',area:'Downtown Dubai',ll:[25.1925,55.2720],type:'Apartment',mode:'off',beds:[1,3],size:[760,1920],price:2300000,plan:[20,40,40],q:'Q4 2027',img:'p-twin',tag:'Handover soon',n:7},
{id:'saadgate',name:'Reem Gate',dev:'Sample Developer F',city:'Abu Dhabi',area:'Al Reem Island',ll:[24.4965,54.4050],type:'Apartment',mode:'off',beds:[1,3],size:[710,1650],price:1180000,plan:[10,50,40],q:'Q2 2028',img:'p-orange',tag:'',n:6},
{id:'gulf',name:'Gulf Line Residences',dev:'Sample Developer C',city:'Ras Al Khaimah',area:'Al Marjan Island',ll:[25.6702,55.7420],type:'Apartment',mode:'off',beds:[0,2],size:[450,1240],price:1050000,plan:[20,40,40],q:'Q1 2029',img:'p-gulf',tag:'',n:5},
{id:'lantern',name:'Lantern Penthouses',dev:'Sample Developer E',city:'Dubai',area:'Dubai Marina',ll:[25.0838,55.1440],type:'Penthouse',mode:'off',beds:[3,4],size:[3100,4600],price:7900000,plan:[20,40,40],q:'Q3 2028',img:'r-terrace',tag:'',n:4},
{id:'grove',name:'The Grove, Villa 14',dev:'Sample Developer B',city:'Dubai',area:'Dubai Hills Estate',ll:[25.1035,55.2560],type:'Villa',mode:'ready',beds:[5,5],size:[6100,6100],price:9800000,plan:[20,0,80],q:'Ready',img:'p-villa2',tag:'Ready to move',n:3},
{id:'marina41',name:'Marina View, floor 41',dev:'Resale',city:'Dubai',area:'Dubai Marina',ll:[25.0800,55.1385],type:'Apartment',mode:'ready',beds:[2,2],size:[1240,1240],price:2650000,plan:[20,0,80],q:'Ready',img:'p-bright',tag:'Ready to move',n:2},
{id:'palmhome',name:'Frond Garden Home',dev:'Resale',city:'Dubai',area:'Palm Jumeirah',ll:[25.1160,55.1330],type:'Villa',mode:'ready',beds:[4,4],size:[5000,5000],price:18200000,plan:[20,0,80],q:'Ready',img:'p-palm',tag:'Ready to move',n:1},
{id:'rent1',name:'Burj View, two bedroom',dev:'Rental',city:'Dubai',area:'Downtown Dubai',ll:[25.1965,55.2760],type:'Apartment',mode:'rent',beds:[2,2],size:[1310,1310],price:210000,q:'Now',img:'r-living',tag:'Available now',n:2},
{id:'rent2',name:'Bay Loft, one bedroom',dev:'Rental',city:'Dubai',area:'Business Bay',ll:[25.1868,55.2610],type:'Apartment',mode:'rent',beds:[1,1],size:[820,820],price:115000,q:'Now',img:'r-kitchen',tag:'Available now',n:1},
{id:'com1',name:'Bay Square office floor',dev:'Resale',city:'Dubai',area:'Business Bay',ll:[25.1855,55.2800],type:'Office',mode:'com',beds:null,size:[3400,3400],price:6200000,plan:[20,0,80],q:'Ready',img:'p-office',tag:'Fitted',n:2},
{id:'com2',name:'Marina Walk shop',dev:'Sample Developer A',city:'Dubai',area:'Dubai Marina',ll:[25.0745,55.1325],type:'Retail',mode:'com',beds:null,size:[1150,1150],price:3900000,plan:[20,40,40],q:'Q2 2028',img:'p-retail',tag:'Off-plan',n:1}
];
const AREAS=[
{a:'Dubai Marina',img:'marina',p:'50% 60%',t:'Towers around the water. Walk to the beach, the tram and dinner.'},
{a:'Downtown Dubai',img:'downtown',p:'30% 42%',t:'The Burj Khalifa, the opera and the mall, all on foot.'},
{a:'Palm Jumeirah',img:'palm',p:'50% 22%',t:'Villas and apartments with sand at the end of the garden.'},
{a:'Business Bay',img:'bay',p:'62% 60%',t:'Canal views and short commutes, next door to Downtown.'},
{a:'Dubai Hills Estate',img:'hills',p:'45% 60%',t:'Houses, parks and schools around a golf course.'},
{a:'city:Abu Dhabi',n:'Abu Dhabi',img:'abudhabi',p:'72% 60%',t:'The capital. Island living, long waterfront walks and a calmer pace.'}
];
const DEVS=['Emaar','Nakheel','DAMAC','Sobha Realty','Meraas','Aldar','Ellington','Binghatti','Select Group','Danube'];
/* line, photo, crop: photos are stand-ins until each developer sends theirs */
const DEVINFO={'Emaar':['Built Downtown Dubai around Burj Khalifa','place-downtown','60% 50%'],
'Nakheel':['The company behind Palm Jumeirah','place-palm','50% 60%'],
'DAMAC':['Villas and towers, many around golf','place-hills','60% 50%'],
'Sobha Realty':['Builds with its own teams, start to finish','h-stone','35% 50%'],
'Meraas':['Beach and city places like Bluewaters','h-marina','60% 60%'],
'Aldar':['The big name in Abu Dhabi','place-abudhabi','72% 50%'],
'Ellington':['Smaller buildings, design comes first','h-terrace','70% 50%'],
'Binghatti':['Bold towers you notice from the road','place-bay','62% 50%'],
'Select Group':['Waterfront towers in Dubai Marina','place-marina','50% 50%'],
'Danube':['Known for small monthly payments','h-orange','50% 50%']};
const PLANS={
1:{w:80,h:80,rooms:[['Terrace','terrace',0,0,80,14],['Living room','living',0,14,46,38],['Bedroom','bed',46,14,34,38],['Kitchen','kitchen',0,52,34,28],['Hall','',34,52,46,10],['Entrance','',34,62,18,18],['Bathroom','bath',52,62,28,18]],doors:[[50,52,'u'],[53,62,'d']],open:[[36,52,10],[36,62,14]],win:[[6,14,34],[52,14,22]]},
2:{w:110,h:85,rooms:[['Terrace','terrace',0,0,110,14],['Living room','living',0,14,50,38],['Main bedroom','bed',50,14,32,38],['Second bedroom','bed2',82,14,28,38],['Kitchen','kitchen',0,52,38,33],['Hall','',38,52,72,11],['Entrance','',38,63,24,22],['Bathroom','bath',62,63,24,22],['Bathroom','bath',86,63,24,22]],doors:[[56,52,'u'],[88,52,'u'],[63,63,'d'],[87,63,'d']],open:[[40,52,9],[42,63,16]],win:[[6,14,38],[56,14,20],[88,14,16]]},
3:{w:145,h:90,rooms:[['Terrace','terrace',0,0,145,14],['Living room','living',0,14,52,42],['Main bedroom','bed',52,14,34,42],['Second bedroom','bed2',86,14,30,42],['Third bedroom','bed2',116,14,29,42],['Kitchen','kitchen',0,56,40,34],['Hall','',40,56,105,11],['Entrance','',40,67,30,23],['Bathroom','bath',70,67,25,23],['Bathroom','bath',95,67,25,23],['Laundry','',120,67,25,23]],doors:[[58,56,'u'],[92,56,'u'],[122,56,'u'],[71,67,'d'],[96,67,'d'],[121,67,'d']],open:[[42,56,9],[46,67,18]],win:[[6,14,40],[58,14,22],[92,14,18],[122,14,17]]}
};
const FAQ=[
['Can I buy in Dubai if I live in another country?','Yes. Foreign buyers can own homes outright in the city’s freehold areas, and most of the paperwork can be done remotely with a passport.'],
['What does it cost on top of the price?','Plan for the 4% Dubai Land Department fee, plus smaller admin charges that depend on the project. We list all of them in writing before you reserve.'],
['What if the building is finished late?','The contract sets an expected handover date and what happens if it moves. We go through that clause with you before you sign.'],
['Can I sell before the home is finished?','Often, yes. Most developers allow it once you’ve paid a set share of the price. The share is written in your contract.'],
['Does buying a home get me a UAE residence visa?','Property worth AED 2 million or more can qualify you for the 10-year Golden Visa. The authorities make the final decision, so we check your case first.'],
['Can I get a mortgage on an off-plan home?','Some banks lend on approved projects, usually for the payment at handover. We can introduce you to a mortgage adviser early, so the last payment is no surprise.']
];
const NOTES=[
['hero','The drawing that becomes a city','The visitor is being asked to pay for something that isn’t built yet. This picture explains that in one second. The left side is the drawing, the right side is what they get. They can drag the line themselves. The reference site uses a dark night photo, so we look clearly different from it.'],
['search','Search is the first thing to touch','Most people arrive knowing an area or a budget, so the search sits in the first screen. The button always shows how many homes match, so nobody clicks into an empty page. Off-plan, ready, rent and commercial are all here, as you asked in the job post.'],
['search','Search by first payment','This is the biggest difference from other portals. Off-plan buyers often have a first payment in mind, not a full price. “I have AED 200,000 now” is a real question, and here it gets a real answer.'],
['homes','Homes come straight after search','No long introduction. Each card shows price, size, handover date and how the payments are split. People can compare without opening ten tabs. Your team only fills in the fields and the card builds itself.'],
['map','The map stays beside the list','Location decides a lot of property purchases. Point at a card and its price lights up on the map. On a phone the map opens with one tap, so it doesn’t slow down scrolling.'],
['plan','The payment calculator','“Can I afford this?” is the question that stops most people. We answer it on the page. Then the button turns that answer into matching homes, and “Send me this plan” turns it into a lead with the budget already known.'],
['areas','Pick the place first','Many buyers choose the area before the building, so each place gets a large, clear photo. The one you point at opens wider and says in one line who it suits. The lowest price is always visible, so nobody clicks into an area they can’t afford. One click opens the homes in that area, and each area will also be its own page for Google.'],
['feature','Tap a room','This shows how one property page can work: layouts, room sizes and photos together. Asking for a floor plan is an easy first step, and it’s the most natural moment to ask for a phone number.'],
['quiz','A quiz that doesn’t block the page','The reference site opens a 9-question popup over the whole page. We ask 4 questions, inside the page, and show the results before asking for any details. People give a number more easily after they have received something.'],
['safe','Fear comes after interest','By now the visitor likes a home, and the next thought is “is my money safe?” So the escrow and registration steps sit here, not at the top where nobody is worried yet.'],
['devs','Developers','Some buyers only want one developer. Names stay as text until you confirm who you work with and whose logos you may show. The line under each name helps buyers who only half remember it. Photos are stand-ins until each developer sends theirs.'],
['guides','Guides','These are for Google and for people who aren’t ready today. The topics are the worries buyers search for: cost, delays and which city.'],
['faq','Questions before the form','The last doubts are answered just before we ask for contact details. The answers are also marked up so search engines can read them.'],
['contact','One short form, or WhatsApp','Only name and phone are required. Buyers choose their language and how they want to be contacted. The form is ready to connect to your CRM.'],
['','Shortlist drawer','The heart on each card saves homes to one side panel. It compares first payment, handover and price per sq ft side by side, suggests similar homes, and sends the whole list to WhatsApp in one message. Your adviser starts the chat knowing exactly what the buyer likes.'],
['','English and Arabic from day one','Press العربية at the top. The full layout turns right to left, not only the words. One font family covers both languages, so the brand feels the same.'],
['','What we need from you','Your logo and company name, broker licence number, real projects and photos, WhatsApp number, and client reviews. We left reviews out on purpose, because invented ones would hurt trust.']
];
