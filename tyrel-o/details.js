/* Sample content for the listing and detail pages. In WordPress these are extra fields on each "Property" entry. */
const MORE={
marsa:{d:'Marina apartments with a terrace in every home. The living room and all the bedrooms face outside, so nobody gets the dark room.',g:['r-living','r-kitchen','r-bed','r-bath','r-terrace'],u:[[1,689,1450000],[2,1006,2250000],[3,1405,3400000]]},
saffa:{d:'A row of family houses next to the park, with a garden at the back and a pool shared only by the homes around it.',g:['r-terrace','r-living','r-kitchen','r-bed','r-bath']},
canal:{d:'Stone-fronted homes on the quieter side of the canal. A sensible first purchase if you work in Business Bay or want to rent it out.',g:['p-bright','r-kitchen','r-bed2','r-bath']},
fern:{d:'The lowest first payment on this site. Compact homes with trees outside, a short walk from the shops and the park.',g:['r-kitchen','r-living','r-bed','r-bath']},
crescent:{d:'Nine villas, each with its own pool and a path down to the sand. The living and dining rooms open straight onto the terrace.',g:['r-terrace','r-living','r-bed2','r-kitchen','r-bath']},
opera:{d:'Two towers a few minutes’ walk from the opera and the mall. Handover is close, so you wait less time for the keys.',g:['r-living','r-bed','r-kitchen','r-bath']},
saadgate:{d:'Deep balconies on every floor and a park at the end of the street. A calmer pace than Dubai, with the city still close.',g:['p-bright','r-bed','r-kitchen','r-bath']},
gulf:{d:'The sea in front, and an easy drive back to Dubai. It suits buyers who want a holiday home they can also rent out.',g:['r-terrace','r-bed2','r-kitchen','r-bath']},
lantern:{d:'A small collection of penthouses with a tall, glass-fronted living room and a pool terrace. The lift opens straight into each home.',g:['r-living','r-bed2','r-kitchen','r-bath']},
grove:{d:'A finished family villa, ready to live in. Five bedrooms, a long pool and covered space to sit outside for most of the year.',g:['r-living','r-kitchen','r-bed','r-bath']},
marina41:{d:'A bright two bedroom home on the 41st floor, with an open living room and a fireplace wall. It is empty and ready to view.',g:['r-kitchen','r-bed','r-bath']},
palmhome:{d:'A four bedroom home on the Palm with a garden that ends at the beach. It is finished and ready to view.',g:['r-terrace','r-living','r-bed2','r-bath']},
rent1:{d:'An open living room with full-height glass, a separate kitchen and two bedrooms. Downtown is right outside the door.',g:['r-bed','r-kitchen','r-bath']},
rent2:{d:'One bedroom with a big kitchen island and plenty of storage. The canal is a short evening walk away.',g:['r-bed2','r-bath']},
com1:{d:'A full floor with glass on two sides, a meeting area already built and parking downstairs. You can move in without a fit-out.',g:[]},
com2:{d:'A shop on the walk, with storage at the back and room for a sign above the door.',g:[]}
};
const CAP={'r-living':'Living room','r-kitchen':'Kitchen','r-bed':'Main bedroom','r-bed2':'Second bedroom','r-bath':'Bathroom','r-terrace':'Terrace','p-bright':'Living room','p-office':'Inside','p-retail':'Inside'};
const PLACE={'Dubai Marina':'place-marina','Downtown Dubai':'place-downtown','Palm Jumeirah':'place-palm','Business Bay':'place-bay','Dubai Hills Estate':'place-hills','Al Reem Island':'place-abudhabi'};
/* minutes are approximate: w = on foot, d = by car */
const NEAR={
'Dubai Marina':[['Marina tram stop',5,'w'],['Dubai Marina Mall',8,'w'],['The beach at JBR',10,'w'],['Dubai International Airport',30,'d']],
'Dubai Hills Estate':[['Dubai Hills Park',10,'w'],['Dubai Hills Mall',6,'d'],['The golf club',5,'d'],['Dubai International Airport',25,'d']],
'Business Bay':[['The canal walk',5,'w'],['Business Bay metro',12,'w'],['The Dubai Mall',8,'d'],['Dubai International Airport',18,'d']],
'Jumeirah Village Circle':[['The nearest park',4,'w'],['Circle Mall',8,'w'],['Dubai Marina',15,'d'],['Dubai International Airport',30,'d']],
'Palm Jumeirah':[['The beach',3,'w'],['Palm monorail station',10,'w'],['Nakheel Mall',8,'d'],['Dubai International Airport',35,'d']],
'Downtown Dubai':[['Dubai Opera',6,'w'],['The Dubai Mall',10,'w'],['Burj Khalifa metro',12,'w'],['Dubai International Airport',15,'d']],
'Al Reem Island':[['The nearest park',10,'w'],['Reem Mall',8,'d'],['Abu Dhabi Corniche',12,'d'],['Zayed International Airport',25,'d']],
'Al Marjan Island':[['The beach',4,'w'],['Al Hamra Mall',10,'d'],['Ras Al Khaimah city',25,'d'],['Dubai International Airport',55,'d']]};
const HAS={
tower:['Swimming pool','Gym','Children’s play area','Covered parking','Concierge, day and night','Residents’ lounge','Co-working room','Bike storage'],
house:['Private garden','Swimming pool','Two parking spaces','Gated entrance','Room for a helper','Jogging track','Children’s play area','Storage room'],
Office:['Meeting rooms','Fitted kitchen','Fibre internet','Six parking spaces','Open day and night','Reception desk'],
Retail:['Street frontage','Storage room','Loading access','Space for a sign','Water and drainage','Customer parking']};
const RENTFAQ=[
['How do I pay the rent?','Rent in Dubai is usually paid in one, two or four cheques across the year. Fewer cheques can help you agree a better price.'],
['What do I need to rent a home?','Your passport, your visa or Emirates ID, and the first cheque. We tell you if the owner asks for anything else before you view.'],
['Which costs come on top?','Plan for a security deposit, normally 5% of the yearly rent, plus the agency fee and the contract registration.']];
const PNOTES={
'1list':[
['.filters','The search stays with them','The filters follow the visitor down the page, so they can change their mind at any point without scrolling back up. The count updates as they choose, so they never land on an empty page.'],
['#cards','Rows, because this page is for comparing','The homepage sells with photos. On this page people compare, so price, first payment, size and handover sit in the same place in every row. The eye can run straight down the list.'],
['.map-col','The map never leaves','Point at a row and its price lights up on the map. On a phone the map is one tap away, at the bottom of the screen.'],
['.ask-row','A question in the middle of the list','People who scroll past four homes haven’t found it yet. That’s the best moment to offer help, not at the bottom of the page.'],
['.f-visa','Golden Visa filter','Many foreign buyers start with the visa, not the home. One tap shows only the homes over the AED 2 million minimum.'],
['','Links that can be shared','Every filter is saved in the page address. Your team can send a buyer a link to “apartments in Dubai Marina under AED 2 million”, and Google can index the useful ones.']],
'1home':[
['.mosaic','Five photos before a word','One large photo and four rooms. People decide if they like a place in a few seconds, so nothing is hidden behind a slider.'],
['.side','The next step is always in view','Price, first payment and a two-field form stay beside the page while people read. On a phone this becomes a bar at the bottom of the screen.'],
['.sub','Tabs for a long page','Buyers come back to a page like this several times. The tabs take them straight to the part they came back for.'],
['#units','Choose a size, and everything follows','Pick one, two or three bedrooms and the payment dates, the floor plan and the form all change to match. When the lead arrives, your team knows exactly which home it is about.'],
['#pay','Every payment, with a date','The full schedule is the question advisers get asked most. Here the buyer has the answer before the first call.'],
['#same','Similar homes at the end','If this one isn’t right, the visitor stays on your site. We suggest homes in the same area and price range.']],
'2list':[
['.l-sky','The same sky, a shorter welcome','The page feels like part of the homepage, but it’s kept short so the first homes are already visible.'],
['#search','One line of filters','Everything sits in one bar that follows the visitor down the page. The count updates with every choice.'],
['#cards','Look inside without leaving the page','Move across a photo and it shows the rooms inside. On a phone you swipe. People see four times more photos, and they only open the homes they really like.'],
['.ask-tile','Help, in the middle of the list','Someone who has seen four homes and still scrolls needs a hand. This is where we offer the quiz or an adviser.'],
['.else','A way out of a dead end','Someone who finds nothing here still wants a home. Six photos with the number of homes and the lowest price move them to another area instead of off the site.'],
['#view','List or map','The map gets the full width when somebody wants it. Everybody else gets a calm page.'],
['','Links that can be shared','Every filter is saved in the page address, so your team can send a buyer an exact list, and Google can index the useful ones.']],
'2home':[
['.p-sky','The home is the headline','A huge name and a wide strip of photos you can drag. It feels like the project’s own website, not like one more advert on a portal.'],
['.figs','The four numbers','Price, first payment, handover and size come straight after the photos. If the numbers don’t work, the buyer knows quickly and moves to a home that does.'],
['#units','Choose a size, and everything follows','Pick a size and the payments, the floor plan and the form all change to match. The lead tells your team exactly which home it is about.'],
['#pay','The payment plan you can see','One circle for each payment, sized by amount. It’s the same idea as the homepage, now with this home’s real dates.'],
['#place','The map is the section','Location gets the full width, with walking and driving times on top.'],
['.dock','One quiet bar','The price of the chosen size and the main button follow the visitor. It appears only after the photos, so it never covers them.']]};
