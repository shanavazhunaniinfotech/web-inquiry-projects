/* IMAX Fashions — homepage concept engine
   Product data is a snapshot of the live Shopify catalogue (imaxfashions.com/products.json).
   Variant IDs are real, so "Checkout" hands the bag to the store's own Shopify checkout. */
(function () {
  'use strict';

  var STORE = 'https://imaxfashions.com';
  var CDN = 'https://cdn.shopify.com/s/files/1/2251/1887/';
  var FREE_SHIP = 50;
  var CART_KEY = 'imx_bag_' + (document.body.getAttribute('data-version') || 'v');

  var P = {"trZip":{"n":"Buddha Logo Zip Hoodie","b":"True Religion","h":"true-religion-mens-buddha-logo-zip-hoodie","cat":"men","imgs":["files/MA0B129MF3-NVY-L.jpg","files/MA0B129MF3-OATH-2XL.jpg"],"v":[{"id":67803384512748,"c":"True Navy","s":"L","p":79.99,"a":1},{"id":67803384545516,"c":"True Navy","s":"M","p":79.99,"a":1},{"id":67803384578284,"c":"True Navy","s":"S","p":79.99,"a":1},{"id":67803384611052,"c":"True Navy","s":"XL","p":79.99,"a":0},{"id":67803384643820,"c":"Oatmeal","s":"XXL","p":79.99,"a":0},{"id":67803384676588,"c":"Oatmeal","s":"L","p":79.99,"a":1},{"id":67803384709356,"c":"Oatmeal","s":"M","p":79.99,"a":0},{"id":67803384742124,"c":"Oatmeal","s":"S","p":79.99,"a":1},{"id":67803384774892,"c":"Oatmeal","s":"XL","p":79.99,"a":1},{"id":67803384807660,"c":"Ruby Red & Black","s":"XXL","p":79.99,"a":0},{"id":67803384840428,"c":"Ruby Red & Black","s":"L","p":79.99,"a":1},{"id":67803384873196,"c":"Ruby Red & Black","s":"M","p":79.99,"a":1},{"id":67803384905964,"c":"Ruby Red & Black","s":"S","p":79.99,"a":1}],"sizes":["S","M","L","XL","XXL"],"new":1},"trJog":{"n":"Classic Logo Jogger","b":"True Religion","h":"true-religion-mens-classic-logo-jogger-sweatpants-soft-mens-joggers-with-pockets-comfortable-sweat-pants","cat":"men","imgs":["files/MA0H023MF4-NVY-L.jpg","files/MA0H023MF4-OATH-2XL.jpg"],"v":[{"id":67803387232492,"c":"True Navy","s":"L","p":69.99,"a":1},{"id":67803387265260,"c":"True Navy","s":"M","p":69.99,"a":1},{"id":67803387298028,"c":"True Navy","s":"S","p":69.99,"a":0},{"id":67803387330796,"c":"True Navy","s":"XL","p":69.99,"a":1},{"id":67803387363564,"c":"Oatmeal Heather","s":"XXL","p":69.99,"a":1},{"id":67803387396332,"c":"Oatmeal Heather","s":"L","p":69.99,"a":0},{"id":67803387429100,"c":"Oatmeal Heather","s":"S","p":69.99,"a":0},{"id":67803387461868,"c":"Ruby Red W Black","s":"XXL","p":69.99,"a":1},{"id":67803387494636,"c":"Ruby Red W Black","s":"L","p":69.99,"a":1},{"id":67803387527404,"c":"Ruby Red W Black","s":"M","p":69.99,"a":1},{"id":67803387560172,"c":"Ruby Red W Black","s":"S","p":69.99,"a":1},{"id":67803387592940,"c":"Ruby Red W Black","s":"XL","p":69.99,"a":0}],"sizes":["S","M","L","XL","XXL"],"new":1},"chMontana":{"n":"Montana Insulated Jacket","b":"Carhartt","h":"carhartt-mens-montana-loose-fit-insulated-jacket-107082","cat":"men","imgs":["files/107082-N04-2XL.jpg","files/107082-RDK-2XL.jpg"],"v":[{"id":68037245305068,"c":"Black","s":"XXL","p":159.99,"a":1},{"id":68037245337836,"c":"Black","s":"L","p":159.99,"a":1},{"id":68037245370604,"c":"Black","s":"M","p":159.99,"a":1},{"id":68037245403372,"c":"Black","s":"S","p":159.99,"a":1},{"id":68037245436140,"c":"Black","s":"XL","p":159.99,"a":1},{"id":68037245468908,"c":"Red Duck","s":"XXL","p":159.99,"a":1},{"id":68037245501676,"c":"Red Duck","s":"L","p":159.99,"a":0},{"id":68037245534444,"c":"Red Duck","s":"M","p":159.99,"a":1},{"id":68037245567212,"c":"Red Duck","s":"S","p":159.99,"a":1},{"id":68037245599980,"c":"Red Duck","s":"XL","p":159.99,"a":1}],"sizes":["S","M","L","XL","XXL"],"new":1},"chBartlett":{"n":"Washed Duck Bartlett Jacket","b":"Carhartt","h":"carhartt-mens-washed-duck-bartlett-active-jacket","cat":"men","imgs":["files/106980-MOS-2XL.jpg","files/106980-N04-2XL.jpg"],"v":[{"id":68037233279212,"c":"Moss","s":"XXL","p":159.99,"a":1},{"id":68037233311980,"c":"Moss","s":"L","p":159.99,"a":0},{"id":68037233344748,"c":"Moss","s":"M","p":159.99,"a":0},{"id":68037233377516,"c":"Moss","s":"S","p":159.99,"a":1},{"id":68037233410284,"c":"Moss","s":"XL","p":159.99,"a":1},{"id":68037233443052,"c":"Black","s":"S","p":159.99,"a":0},{"id":68468585529580,"c":"Black","s":"XXL","p":159.99,"a":1},{"id":68468585562348,"c":"Black","s":"L","p":159.99,"a":0},{"id":68468585595116,"c":"Black","s":"M","p":159.99,"a":0},{"id":68468585627884,"c":"Black","s":"XL","p":159.99,"a":1}],"sizes":["S","M","L","XL","XXL"],"new":1},"bbcHood":{"n":"Curve Pullover Hoodie","b":"Billionaire Boys Club","h":"billionaire-boys-club-curve-mens-pullover-graphic-hoodie","cat":"men","imgs":["files/861-7300-BLK-2XL.jpg","files/861-7300-BURG-2XL.jpg"],"v":[{"id":48393160196332,"c":"Black","s":"XXL","p":148.0,"a":0},{"id":48393160229100,"c":"Black","s":"L","p":148.0,"a":1},{"id":48393160261868,"c":"Black","s":"M","p":148.0,"a":0},{"id":48393160294636,"c":"Black","s":"S","p":148.0,"a":0},{"id":48393160327404,"c":"Black","s":"XL","p":148.0,"a":0},{"id":48393160360172,"c":"Pomegranate","s":"XXL","p":148.0,"a":1},{"id":48393160392940,"c":"Pomegranate","s":"L","p":148.0,"a":0},{"id":48393160425708,"c":"Pomegranate","s":"M","p":148.0,"a":1},{"id":48393160458476,"c":"Pomegranate","s":"S","p":148.0,"a":0},{"id":48393160491244,"c":"Pomegranate","s":"XL","p":148.0,"a":1}],"sizes":["S","M","L","XL","XXL"],"new":0},"lacPolo":{"n":"L.12.12 Classic Fit Polo","b":"Lacoste","h":"lacoste-mens-l-12-12-classic-fit-short-sleeve-pique-polo-shirt","cat":"men","imgs":["files/l1212-107-1.jpg","files/l1212-107-2xl-1.jpg"],"v":[{"id":46054957383916,"c":"Light Yellow","s":"XXL","p":59.99,"a":0,"w":110.0},{"id":46054957416684,"c":"Light Yellow","s":"3XL","p":59.99,"a":1,"w":110.0},{"id":47271619887340,"c":"Light Yellow","s":"S","p":59.99,"a":1,"w":110.0},{"id":46054957449452,"c":"Light Yellow","s":"M","p":59.99,"a":0,"w":110.0},{"id":46054957482220,"c":"Light Yellow","s":"XL","p":59.99,"a":0,"w":110.0},{"id":46054957514988,"c":"Rill Light Blue","s":"XXL","p":59.99,"a":1,"w":110.0},{"id":46054957547756,"c":"Rill Light Blue","s":"3XL","p":59.99,"a":1,"w":110.0},{"id":46054957580524,"c":"Rill Light Blue","s":"4XL","p":59.99,"a":1,"w":110.0},{"id":46054957613292,"c":"Rill Light Blue","s":"M","p":59.99,"a":0,"w":110.0},{"id":46054957646060,"c":"Rill Light Blue","s":"XL","p":59.99,"a":0,"w":110.0}],"sizes":["S","M","XL","XXL","3XL","4XL"],"new":0},"levi501":{"n":"501 Original Fit Jeans","b":"Levi's","h":"levis-mens-501-original-fit-jeans-lookin-good-medium-wash","cat":"men","imgs":["files/61ZjS-YDNuL._AC_SX679.jpg","files/61FhxFnmFsL._AC_SX679.jpg"],"v":[{"id":46458358825196,"c":"Lookin Good - Medium Wash","s":"32x32","p":79.5,"a":0},{"id":46458358857964,"c":"Lookin Good - Medium Wash","s":"32x34","p":79.5,"a":0},{"id":46458358890732,"c":"Lookin Good - Medium Wash","s":"34x32","p":79.5,"a":1},{"id":46458358923500,"c":"Lookin Good - Medium Wash","s":"34x34","p":79.5,"a":0},{"id":46458358956268,"c":"Lookin Good - Medium Wash","s":"36x32","p":79.5,"a":0},{"id":46458358989036,"c":"Lookin Good - Medium Wash","s":"36x34","p":79.5,"a":0},{"id":46458359021804,"c":"Lookin Good - Medium Wash","s":"38x32","p":79.5,"a":0},{"id":46458359054572,"c":"Lookin Good - Medium Wash","s":"38x34","p":79.5,"a":0},{"id":46458359087340,"c":"Lookin Good - Medium Wash","s":"40x32","p":79.5,"a":1},{"id":46458359120108,"c":"Lookin Good - Medium Wash","s":"42x32","p":79.5,"a":1}],"sizes":["32x32","32x34","34x32","34x34","36x32","36x34","38x32","38x34","40x32","42x32"],"new":0},"tnfHoodM":{"n":"Men's Half Dome Hoodie","b":"The North Face","h":"the-north-face-mens-evolution-half-dome-hoodie","cat":"men","imgs":["files/NF0A8CWR-8K2-2XL_be2a0117-7522-496a-9b36-db1d518d845a.jpg","files/NF0A8CWR-CQO-2XL.jpg"],"v":[{"id":47026962366700,"c":"Summit Navy","s":"XXL","p":65.0,"a":1},{"id":47026962399468,"c":"Summit Navy","s":"L","p":65.0,"a":1},{"id":47026962432236,"c":"Summit Navy","s":"M","p":65.0,"a":0},{"id":47026962465004,"c":"Summit Navy","s":"S","p":65.0,"a":1},{"id":47026962497772,"c":"Summit Navy","s":"XL","p":65.0,"a":0},{"id":67748195172588,"c":"TNF Black","s":"XXL","p":65.0,"a":0},{"id":67748195205356,"c":"TNF Black","s":"L","p":65.0,"a":1},{"id":67748195238124,"c":"TNF Black","s":"S","p":65.0,"a":1},{"id":67748195270892,"c":"TNF Black","s":"XL","p":65.0,"a":0},{"id":67748195303660,"c":"TNF Black","s":"M","p":65.0,"a":0}],"sizes":["S","M","L","XL","XXL"],"new":0},"srHood":{"n":"Unbreakable Cropped Hoodie","b":"Smoke Rise","h":"smoke-rise-mens-unbreakable-cropped-hoodie-sweatshirt","cat":"men","imgs":["files/FO25617-GRAP-M_f270d399-e4ce-4131-9059-f0765811ebbc.jpg","files/FO25617-GRAP-M_1_a905e54b-b0fb-4f48-90c4-2c649f67edc9.jpg"],"v":[{"id":47130868089068,"c":"Graphite","s":"M","p":59.99,"a":1},{"id":47130868121836,"c":"Graphite","s":"L","p":59.99,"a":1},{"id":47130868154604,"c":"Graphite","s":"XL","p":59.99,"a":1},{"id":47130868187372,"c":"Graphite","s":"XXL","p":59.99,"a":0},{"id":47130868220140,"c":"Graphite","s":"3XL","p":59.99,"a":0}],"sizes":["M","L","XL","XXL","3XL"],"new":0},"pcZip":{"n":"Heavyweight Full Zip Hoodie","b":"Pro Club","h":"pro-club-mens-heavyweight-full-zip-fleece-hoodie","cat":"men","imgs":["files/143-brn-m.jpg","files/143-marn-2xl.jpg"],"v":[{"id":45043651576044,"c":"White","s":"S","p":58.0,"a":0},{"id":45043651608812,"c":"White","s":"M","p":58.0,"a":1},{"id":45043651641580,"c":"White","s":"L","p":58.0,"a":0},{"id":45043651674348,"c":"White","s":"XL","p":58.0,"a":0},{"id":45043651707116,"c":"White","s":"XXL","p":58.0,"a":0},{"id":47424131399916,"c":"Red","s":"S","p":49.99,"a":1},{"id":47424131432684,"c":"Red","s":"M","p":49.99,"a":1},{"id":47424131465452,"c":"Red","s":"L","p":49.99,"a":0},{"id":68261621793004,"c":"Red","s":"XL","p":49.99,"a":0},{"id":47703550886124,"c":"Charcoal","s":"M","p":49.99,"a":1},{"id":47703550918892,"c":"Brown","s":"M","p":49.99,"a":1},{"id":47721738764524,"c":"Brown","s":"L","p":49.99,"a":0},{"id":47721738797292,"c":"Brown","s":"XXL","p":49.99,"a":0},{"id":68261621825772,"c":"Brown","s":"S","p":49.99,"a":0},{"id":68261621858540,"c":"Brown","s":"XL","p":49.99,"a":0},{"id":47721738830060,"c":"Red","s":"XXL","p":49.99,"a":0}],"sizes":["S","M","L","XL","XXL"],"new":0},"lacTee":{"n":"Pima Cotton Crew Tee","b":"Lacoste","h":"lacoste-mens-short-sleeve-crew-neck-pima-cotton-jersey-t-shirt","cat":"men","imgs":["products/TH6709_HBP_20-PhotoRoom.png-PhotoRoom.jpg","products/TH6709_HBP_21-PhotoRoom.png-PhotoRoom.jpg"],"v":[{"id":44129651458284,"c":"Pastel Blue","s":"M","p":39.99,"a":0,"w":60.0},{"id":44129651491052,"c":"Pastel Blue","s":"XL","p":39.99,"a":0,"w":60.0},{"id":44129651523820,"c":"Pastel Blue","s":"XXL","p":39.99,"a":0,"w":60.0},{"id":44129651556588,"c":"Pastel Blue","s":"3XL","p":39.99,"a":1,"w":60.0},{"id":44129651589356,"c":"Pastel Blue","s":"4XL","p":39.99,"a":1,"w":60.0},{"id":44129651622124,"c":"Black","s":"M","p":39.99,"a":0},{"id":44129651654892,"c":"Black","s":"L","p":39.99,"a":0},{"id":44129651687660,"c":"Black","s":"XL","p":39.99,"a":0},{"id":44129651720428,"c":"Black","s":"XXL","p":39.99,"a":0,"w":60.0},{"id":44129651753196,"c":"Black","s":"3XL","p":39.99,"a":0},{"id":44129651785964,"c":"Black","s":"4XL","p":39.99,"a":1},{"id":44129651818732,"c":"Red","s":"M","p":39.99,"a":1,"w":60.0},{"id":44129651851500,"c":"Red","s":"L","p":39.99,"a":0},{"id":44129651884268,"c":"Red","s":"XL","p":39.99,"a":0,"w":60.0},{"id":44129651917036,"c":"Red","s":"XXL","p":39.99,"a":0},{"id":44129651949804,"c":"Red","s":"3XL","p":39.99,"a":0},{"id":44129651982572,"c":"Red","s":"4XL","p":39.99,"a":1,"w":60.0},{"id":44129652015340,"c":"White","s":"M","p":39.99,"a":0,"w":60.0},{"id":44129652048108,"c":"White","s":"L","p":39.99,"a":0,"w":60.0},{"id":44129652080876,"c":"White","s":"XL","p":39.99,"a":0,"w":60.0},{"id":44129652113644,"c":"White","s":"XXL","p":39.99,"a":1,"w":60.0},{"id":44129652146412,"c":"White","s":"3XL","p":39.99,"a":1,"w":60.0},{"id":44129652179180,"c":"White","s":"4XL","p":39.99,"a":1,"w":60.0},{"id":44129652211948,"c":"Navy Blue","s":"M","p":39.99,"a":0,"w":60.0},{"id":44129652244716,"c":"Navy Blue","s":"L","p":39.99,"a":0},{"id":44129652277484,"c":"Navy Blue","s":"XL","p":39.99,"a":0,"w":60.0},{"id":44129652310252,"c":"Navy Blue","s":"XXL","p":39.99,"a":1},{"id":44129652343020,"c":"Navy Blue","s":"3XL","p":39.99,"a":1,"w":60.0},{"id":44129652375788,"c":"Navy Blue","s":"4XL","p":39.99,"a":1,"w":60.0},{"id":44129652408556,"c":"Brown","s":"M","p":39.99,"a":0},{"id":44129652441324,"c":"Brown","s":"L","p":39.99,"a":0,"w":60.0},{"id":44129652474092,"c":"Brown","s":"XL","p":39.99,"a":0,"w":60.0},{"id":44129652506860,"c":"Brown","s":"XXL","p":39.99,"a":0},{"id":44129652539628,"c":"Brown","s":"3XL","p":39.99,"a":1,"w":60.0},{"id":44129652572396,"c":"Brown","s":"4XL","p":39.99,"a":1,"w":60.0},{"id":45171800473836,"c":"White","s":"S","p":39.99,"a":0},{"id":45171800506604,"c":"Black","s":"S","p":39.99,"a":0},{"id":45171800539372,"c":"Navy Blue","s":"S","p":39.99,"a":0},{"id":45511466254572,"c":"Green","s":"4XL","p":39.99,"a":0},{"id":45511466320108,"c":"Silver Heathered","s":"S","p":39.99,"a":1},{"id":45511466352876,"c":"Silver Heathered","s":"M","p":39.99,"a":0},{"id":45511466385644,"c":"Silver Heathered","s":"L","p":39.99,"a":0,"w":60.0},{"id":45511466418412,"c":"Silver Heathered","s":"XL","p":39.99,"a":0,"w":60.0},{"id":45511466451180,"c":"Silver Heathered","s":"XXL","p":39.99,"a":1,"w":60.0},{"id":45511466483948,"c":"Silver Heathered","s":"3XL","p":39.99,"a":1,"w":60.0},{"id":45511466516716,"c":"Silver Heathered","s":"4XL","p":39.99,"a":1},{"id":47487619301612,"c":"Mauveglow","s":"3XL","p":39.99,"a":0},{"id":47487619334380,"c":"Mauveglow","s":"4XL","p":39.99,"a":1},{"id":45511466680556,"c":"Peppermint","s":"S","p":39.99,"a":0},{"id":45511466713324,"c":"Peppermint","s":"M","p":39.99,"a":0},{"id":45511466746092,"c":"Peppermint","s":"L","p":39.99,"a":0},{"id":45511466778860,"c":"Peppermint","s":"XL","p":39.99,"a":0},{"id":45511466811628,"c":"Peppermint","s":"XXL","p":39.99,"a":0},{"id":45511466844396,"c":"Peppermint","s":"3XL","p":39.99,"a":1},{"id":45511466877164,"c":"Peppermint","s":"4XL","p":39.99,"a":1},{"id":46057454043372,"c":"Green","s":"S","p":39.99,"a":1,"w":60.0},{"id":46057454076140,"c":"Green","s":"XL","p":39.99,"a":0,"w":60.0}],"sizes":["S","M","L","XL","XXL","3XL","4XL"],"new":0},"trWHood":{"n":"Stitch Buddha Big T Hoodie","b":"True Religion","h":"true-religion-womens-stitch-buddha-big-t-pullover-hoodie","cat":"women","imgs":["files/210538-ROY-S.jpg","files/210538-ROY-S_1.jpg"],"v":[{"id":67931612741868,"c":"Royal","s":"S","p":99.99,"a":1},{"id":67931612774636,"c":"Royal","s":"M","p":99.99,"a":1},{"id":67931612807404,"c":"Royal","s":"L","p":99.99,"a":1},{"id":67931612840172,"c":"Royal","s":"XL","p":99.99,"a":1}],"sizes":["S","M","L","XL"],"new":1},"trWPant":{"n":"Becca Big T Cargo Bootcut","b":"True Religion","h":"true-religion-womens-becca-big-t-cargo-bootcut-sweatpants","cat":"women","imgs":["files/210539-ROY-S.jpg","files/210539-ROY-S_1.jpg"],"v":[{"id":67931616706796,"c":"Nautical Blue","s":"S","p":89.99,"a":1},{"id":67931616739564,"c":"Nautical Blue","s":"M","p":89.99,"a":1},{"id":67931616772332,"c":"Nautical Blue","s":"L","p":89.99,"a":1},{"id":67931616805100,"c":"Nautical Blue","s":"XL","p":89.99,"a":1}],"sizes":["S","M","L","XL"],"new":1},"tnfBomber":{"n":"Arctic Bomber Jacket","b":"The North Face","h":"the-north-face-womens-arctic-bomber-jacket","cat":"women","imgs":["files/NF0A84IY4H0-in-TNF-Black_7bb649f2-40cb-4ef6-b9ca-b2f8bf0a9b2d.jpg","files/NF0A84IY-NMF-L.jpg"],"v":[{"id":45895623475436,"c":"TNF Black-NPF","s":"S","p":350.0,"a":0},{"id":45895623508204,"c":"TNF Black-NPF","s":"M","p":350.0,"a":1},{"id":45895623540972,"c":"TNF Black-NPF","s":"L","p":350.0,"a":1},{"id":45895623573740,"c":"TNF Black-NPF","s":"XL","p":350.0,"a":1},{"id":45895623606508,"c":"TNF Black-NPF","s":"XXL","p":350.0,"a":0},{"id":45895623639276,"c":"Midnight Petrol","s":"S","p":300.0,"a":0},{"id":45895623672044,"c":"Midnight Petrol","s":"M","p":300.0,"a":0},{"id":45895623704812,"c":"Midnight Petrol","s":"L","p":300.0,"a":1},{"id":45895623737580,"c":"Midnight Petrol","s":"XL","p":300.0,"a":0},{"id":45895623770348,"c":"Midnight Petrol","s":"XXL","p":300.0,"a":0},{"id":45895623803116,"c":"Forest Olive","s":"S","p":300.0,"a":1},{"id":45895623835884,"c":"Forest Olive","s":"M","p":300.0,"a":0},{"id":45895623868652,"c":"Forest Olive","s":"L","p":300.0,"a":1},{"id":45895623901420,"c":"Forest Olive","s":"XL","p":300.0,"a":0},{"id":45895623934188,"c":"Forest Olive","s":"XXL","p":300.0,"a":0}],"sizes":["S","M","L","XL","XXL"],"new":0},"tnfDown":{"n":"Hydrenalite City Down Jacket","b":"The North Face","h":"the-north-face-womens-hydrenalite-city-down-hooded-jacket","cat":"women","imgs":["files/NF0A8D3J-0UZ-L_d7892e5d-5844-44d0-9960-df8b5e1326f4.jpg","files/NF0A8D3J-JK3-L_2a4ca273-0b3d-45f9-9b10-88836d5335ea.jpg"],"v":[{"id":47026964758764,"c":"Smoked Pearl","s":"L","p":270.0,"a":0},{"id":47026964791532,"c":"Smoked Pearl","s":"M","p":270.0,"a":1},{"id":47026964824300,"c":"Smoked Pearl","s":"XL","p":270.0,"a":1},{"id":47026964857068,"c":"Black","s":"L","p":270.0,"a":0},{"id":47026964889836,"c":"Black","s":"M","p":270.0,"a":1},{"id":47026964922604,"c":"Black","s":"S","p":270.0,"a":0},{"id":47026964955372,"c":"Black","s":"XL","p":270.0,"a":0}],"sizes":["S","M","L","XL"],"new":0},"levi724":{"n":"724 High Rise Straight Jeans","b":"Levi's","h":"levis-womens-724-high-rise-straight-jeans","cat":"women","imgs":["files/18883-0016-BLK-27-1.jpg","files/18883-0016-BLK-27-2.jpg"],"v":[{"id":45186333278444,"c":"Soft Black","s":"27","p":69.5,"a":0},{"id":45186333311212,"c":"Soft Black","s":"28","p":69.5,"a":1},{"id":45186333343980,"c":"Soft Black","s":"29","p":69.5,"a":1},{"id":45186333376748,"c":"Soft Black","s":"30","p":69.5,"a":1},{"id":45186333409516,"c":"Soft Black","s":"31","p":69.5,"a":0},{"id":45186333442284,"c":"Soft Black","s":"32","p":69.5,"a":1},{"id":45186333475052,"c":"Soft Black","s":"33","p":69.5,"a":1},{"id":45186333507820,"c":"Soft Black","s":"34","p":69.5,"a":0},{"id":45186333540588,"c":"Carbon Glow","s":"27","p":69.5,"a":0},{"id":45186333573356,"c":"Carbon Glow","s":"28","p":69.5,"a":0},{"id":45186333606124,"c":"Carbon Glow","s":"29","p":69.5,"a":1},{"id":45186333638892,"c":"Carbon Glow","s":"30","p":69.5,"a":0},{"id":45186333671660,"c":"Carbon Glow","s":"31","p":69.5,"a":0},{"id":45186333704428,"c":"Carbon Glow","s":"32","p":69.5,"a":0},{"id":45186333737196,"c":"Carbon Glow","s":"33","p":69.5,"a":0},{"id":45186333769964,"c":"Carbon Glow","s":"34","p":69.5,"a":0}],"sizes":["27","28","29","30","31","32","33","34"],"new":0},"waxJean":{"n":"Antique Straight Leg Jeans","b":"Wax Jeans","h":"wax-jeans-womens-antique-straight-leg-jeans","cat":"women","imgs":["files/90433-MED.jpg","files/90433-LIGHT.jpg"],"v":[{"id":48244846657772,"c":"Medium Wash","s":"0","p":32.0,"a":0},{"id":48244846690540,"c":"Medium Wash","s":"1","p":32.0,"a":0},{"id":48244846723308,"c":"Medium Wash","s":"11","p":32.0,"a":1},{"id":48244846756076,"c":"Medium Wash","s":"13","p":32.0,"a":0},{"id":48244846788844,"c":"Medium Wash","s":"3","p":32.0,"a":0},{"id":48244846821612,"c":"Medium Wash","s":"5","p":32.0,"a":0},{"id":48244846854380,"c":"Medium Wash","s":"7","p":32.0,"a":0},{"id":48244846887148,"c":"Medium Wash","s":"9","p":32.0,"a":0},{"id":48244846919916,"c":"Light","s":"0","p":32.0,"a":0},{"id":48244846952684,"c":"Light","s":"1","p":32.0,"a":0},{"id":48244846985452,"c":"Light","s":"11","p":32.0,"a":1},{"id":48244847018220,"c":"Light","s":"13","p":32.0,"a":1},{"id":48244847050988,"c":"Light","s":"3","p":32.0,"a":0},{"id":48244847083756,"c":"Light","s":"5","p":32.0,"a":1},{"id":48244847116524,"c":"Light","s":"7","p":32.0,"a":0},{"id":48244847149292,"c":"Light","s":"9","p":32.0,"a":1},{"id":48244847182060,"c":"Washed Black","s":"0","p":32.0,"a":0},{"id":48244847214828,"c":"Washed Black","s":"1","p":32.0,"a":1},{"id":48244847247596,"c":"Washed Black","s":"11","p":32.0,"a":0},{"id":48244847280364,"c":"Washed Black","s":"13","p":32.0,"a":0},{"id":48244847313132,"c":"Washed Black","s":"3","p":32.0,"a":0},{"id":48244847345900,"c":"Washed Black","s":"5","p":32.0,"a":0},{"id":48244847378668,"c":"Washed Black","s":"7","p":32.0,"a":0},{"id":48244847411436,"c":"Washed Black","s":"9","p":32.0,"a":1}],"sizes":["0","1","3","5","7","9","11","13"],"new":0},"tnfHoodW":{"n":"Women's Half Dome Hoodie","b":"The North Face","h":"the-north-face-womens-evolution-half-dome-hoodie","cat":"women","imgs":["files/NF0A8CWS-BOU-L_f2c8a90a-6721-459f-80e7-527da1091728.jpg","files/NF0A8CWS-JK3-L_14bf4702-55af-4179-8628-b1b947f5b494.jpg"],"v":[{"id":47026962989292,"c":"Black","s":"L","p":65.0,"a":1},{"id":47026963022060,"c":"Black","s":"M","p":65.0,"a":0},{"id":47026963054828,"c":"Black","s":"S","p":65.0,"a":1},{"id":47026963087596,"c":"Black","s":"XL","p":65.0,"a":1},{"id":47026963120364,"c":"White Dune","s":"L","p":65.0,"a":1},{"id":47026963153132,"c":"White Dune","s":"M","p":65.0,"a":1},{"id":47026963185900,"c":"White Dune","s":"S","p":65.0,"a":1},{"id":47026963218668,"c":"White Dune","s":"XL","p":65.0,"a":1}],"sizes":["S","M","L","XL"],"new":0},"trWZip":{"n":"Big T Crystal Zip Hoodie","b":"True Religion","h":"true-religion-womens-big-t-crystal-girlfriend-zip-hoodie","cat":"women","imgs":["files/211481-BLK-S.jpg","files/211481-RED-S.jpg"],"v":[{"id":67931621490924,"c":"Black","s":"S","p":99.99,"a":1},{"id":67931621523692,"c":"Black","s":"M","p":99.99,"a":0},{"id":67931621556460,"c":"Black","s":"L","p":99.99,"a":0},{"id":67931621589228,"c":"Black","s":"XL","p":99.99,"a":0},{"id":67931621621996,"c":"Red","s":"S","p":99.99,"a":0},{"id":67931621654764,"c":"Red","s":"M","p":99.99,"a":0},{"id":67931621687532,"c":"Red","s":"L","p":99.99,"a":1},{"id":67931621720300,"c":"Red","s":"XL","p":99.99,"a":0}],"sizes":["S","M","L","XL"],"new":1},"huntTall":{"n":"Original Tall Gloss Rain Boot","b":"Hunter","h":"hunter-womens-original-tall-gloss-rain-boots-w-t1000rgl","cat":"shoes","imgs":["files/W-T1000RGL-DBR01-6.jpg","files/W-T1000RGL-DGN-6.jpg"],"v":[{"id":68634398359788,"c":"Dark Green Gloss","s":"6","p":190.0,"a":1},{"id":68634398392556,"c":"Dark Green Gloss","s":"7","p":190.0,"a":1},{"id":68634398425324,"c":"Dark Green Gloss","s":"8","p":190.0,"a":0},{"id":68634398458092,"c":"Dark Green Gloss","s":"9","p":190.0,"a":0},{"id":68634398490860,"c":"Dark Green Gloss","s":"10","p":190.0,"a":1},{"id":68634398523628,"c":"Dark Brown Gloss","s":"6","p":190.0,"a":1},{"id":68634398556396,"c":"Dark Brown Gloss","s":"7","p":190.0,"a":1},{"id":68634398589164,"c":"Dark Brown Gloss","s":"8","p":190.0,"a":1},{"id":68634398621932,"c":"Dark Brown Gloss","s":"9","p":190.0,"a":1},{"id":68634398654700,"c":"Dark Brown Gloss","s":"10","p":190.0,"a":1}],"sizes":["6","7","8","9","10"],"new":1},"huntPuff":{"n":"Puffer Slip-On Mule","b":"Hunter","h":"hunter-womens-puffer-slip-on-mules-with-adjustable-bungee-closure-and-chunky-platform-sole","cat":"shoes","imgs":["files/W-MADI-BLK-6.jpg","files/W-MADI-WHI-6.jpg"],"v":[{"id":68724865040620,"c":"Black","s":"6","p":190.0,"a":1},{"id":68724865073388,"c":"Black","s":"7","p":190.0,"a":1},{"id":68724865106156,"c":"Black","s":"8","p":190.0,"a":1},{"id":68724865138924,"c":"Black","s":"9","p":110.0,"a":1},{"id":68724865171692,"c":"Black","s":"10","p":110.0,"a":1},{"id":68724865204460,"c":"Black","s":"11","p":110.0,"a":0},{"id":68724865237228,"c":"White","s":"6","p":110.0,"a":0},{"id":68724865269996,"c":"White","s":"7","p":110.0,"a":0},{"id":68724865302764,"c":"White","s":"8","p":110.0,"a":0},{"id":68724865335532,"c":"White","s":"9","p":110.0,"a":0},{"id":68724865368300,"c":"White","s":"10","p":110.0,"a":0},{"id":68724865401068,"c":"White","s":"11","p":110.0,"a":1},{"id":68724865433836,"c":"Red","s":"6","p":110.0,"a":1},{"id":68724865466604,"c":"Red","s":"7","p":110.0,"a":1},{"id":68724865499372,"c":"Red","s":"8","p":110.0,"a":1},{"id":68724865532140,"c":"Red","s":"9","p":110.0,"a":0},{"id":68724865564908,"c":"Red","s":"10","p":110.0,"a":1},{"id":68724865597676,"c":"Red","s":"11","p":110.0,"a":0}],"sizes":["6","7","8","9","10","11"],"new":1},"smRocky":{"n":"Rocky Knee High Boot","b":"Steve Madden","h":"steve-madden-womens-rocky-knee-high-boot","cat":"shoes","imgs":["files/ROCKY-336-6.jpg","files/ROCKY-336-6_1.jpg"],"v":[{"id":68057354469612,"c":"Brown Distressed","s":"6","p":159.95,"a":0},{"id":68057354502380,"c":"Brown Distressed","s":"6.5","p":159.95,"a":0},{"id":68057354535148,"c":"Brown Distressed","s":"7","p":159.95,"a":1},{"id":68057354567916,"c":"Brown Distressed","s":"7.5","p":159.95,"a":1},{"id":68057354600684,"c":"Brown Distressed","s":"8","p":159.95,"a":1},{"id":68057354633452,"c":"Brown Distressed","s":"8.5","p":159.95,"a":1},{"id":68057354666220,"c":"Brown Distressed","s":"9","p":159.95,"a":0},{"id":68057354698988,"c":"Brown Distressed","s":"9.5","p":159.95,"a":1},{"id":68057354731756,"c":"Brown Distressed","s":"10","p":159.95,"a":0}],"sizes":["6","6.5","7","7.5","8","8.5","9","9.5","10"],"new":1},"merMoab":{"n":"Moab 3 Waterproof","b":"Merrell","h":"merrell-mens-moab-3-waterproof-boots-leather-hiking-shoes","cat":"shoes","imgs":["files/J036553Z-310-10.jpg","files/J036553Z-310-10_1.jpg"],"v":[{"id":68343601430764,"c":"Olive/Gum","s":"10","p":165.0,"a":0},{"id":68343601463532,"c":"Olive/Gum","s":"10.5","p":165.0,"a":1},{"id":68343601496300,"c":"Olive/Gum","s":"11","p":165.0,"a":0},{"id":68343601529068,"c":"Olive/Gum","s":"11.5","p":165.0,"a":0},{"id":68343601561836,"c":"Olive/Gum","s":"12","p":165.0,"a":0},{"id":68343601594604,"c":"Olive/Gum","s":"13","p":165.0,"a":1},{"id":68343601627372,"c":"Olive/Gum","s":"7","p":165.0,"a":1},{"id":68343601660140,"c":"Olive/Gum","s":"7.5","p":165.0,"a":1},{"id":68343601692908,"c":"Olive/Gum","s":"8","p":165.0,"a":1},{"id":68343601725676,"c":"Olive/Gum","s":"8.5","p":165.0,"a":1},{"id":68343601758444,"c":"Olive/Gum","s":"9","p":165.0,"a":1},{"id":68343601791212,"c":"Olive/Gum","s":"9.5","p":165.0,"a":1}],"sizes":["7","7.5","8","8.5","9","9.5","10","10.5","11","11.5","12","13"],"new":1},"rbC85":{"n":"Club C 85 Vintage","b":"Reebok","h":"reebok-club-womens-c-85-vintage-tennis-sneakers-casual-white-shoes-size-5-to-11","cat":"shoes","imgs":["files/100012-101-6.jpg","files/100012-170-6.jpg"],"v":[{"id":47834484244716,"c":"Footwear White/Batik Blue/Chalk","s":"6","p":85.0,"a":1},{"id":47834484277484,"c":"Footwear White/Batik Blue/Chalk","s":"6.5","p":85.0,"a":0},{"id":47834484310252,"c":"Footwear White/Batik Blue/Chalk","s":"7","p":85.0,"a":1},{"id":47834484343020,"c":"Footwear White/Batik Blue/Chalk","s":"7.5","p":85.0,"a":0},{"id":47834484375788,"c":"Footwear White/Batik Blue/Chalk","s":"8.5","p":85.0,"a":1},{"id":47834484408556,"c":"Footwear White/Batik Blue/Chalk","s":"9","p":85.0,"a":0},{"id":47834484441324,"c":"Footwear White/Batik Blue/Chalk","s":"9.5","p":85.0,"a":0},{"id":47834484474092,"c":"Footwear White/Batik Blue/Chalk","s":"10","p":85.0,"a":1},{"id":47834484506860,"c":"Footwear White/Batik Blue/Chalk","s":"11","p":85.0,"a":1},{"id":47834484539628,"c":"Chalk/Alabaster/Glen Green","s":"6","p":85.0,"a":0},{"id":47834484572396,"c":"Chalk/Alabaster/Glen Green","s":"6.5","p":85.0,"a":1},{"id":47834484605164,"c":"Chalk/Alabaster/Glen Green","s":"7","p":85.0,"a":0},{"id":47834484637932,"c":"Chalk/Alabaster/Glen Green","s":"7.5","p":85.0,"a":1},{"id":47834484670700,"c":"Chalk/Alabaster/Glen Green","s":"10","p":85.0,"a":0},{"id":47834484703468,"c":"Chalk/Alabaster/Glen Green","s":"11","p":85.0,"a":0}],"sizes":["6","6.5","7","7.5","8.5","9","9.5","10","11"],"new":0},"kedsCh":{"n":"Champion Originals","b":"Keds","h":"keds-womens-champion-originals-lace-up-sneakers","cat":"shoes","imgs":["files/KW-CHAMP2-WF34000-100-WHITE-SIDE.jpg","files/KW-CHAMP3-WH45750-100-WHITE-PAIROVER.jpg"],"v":[{"id":46938848690412,"c":"White","s":"10","p":54.95,"a":1},{"id":46938848723180,"c":"White","s":"11","p":54.95,"a":1},{"id":46938848755948,"c":"White","s":"6","p":54.95,"a":1},{"id":46938848788716,"c":"White","s":"6.5","p":54.95,"a":1},{"id":46938848821484,"c":"White","s":"7","p":54.95,"a":1},{"id":46938848854252,"c":"White","s":"7.5","p":54.95,"a":1},{"id":46938848887020,"c":"White","s":"8","p":54.95,"a":0},{"id":46938848919788,"c":"White","s":"8.5","p":54.95,"a":0},{"id":46938848952556,"c":"White","s":"9","p":54.95,"a":1},{"id":46938848985324,"c":"White","s":"9.5","p":54.95,"a":1},{"id":46938849018092,"c":"Blue","s":"10","p":54.95,"a":0},{"id":46938849050860,"c":"Blue","s":"11","p":54.95,"a":1},{"id":46938849083628,"c":"Blue","s":"6","p":54.95,"a":1},{"id":46938849116396,"c":"Blue","s":"6.5","p":54.95,"a":1},{"id":46938849149164,"c":"Blue","s":"7","p":54.95,"a":1},{"id":46938849181932,"c":"Blue","s":"7.5","p":54.95,"a":1},{"id":46938849214700,"c":"Blue","s":"8","p":54.95,"a":0},{"id":46938849247468,"c":"Blue","s":"8.5","p":54.95,"a":0},{"id":46938849280236,"c":"Blue","s":"9","p":54.95,"a":0},{"id":46938849313004,"c":"Blue","s":"9.5","p":54.95,"a":1},{"id":46938849345772,"c":"Red","s":"10","p":54.95,"a":0},{"id":46938849378540,"c":"Red","s":"11","p":54.95,"a":1},{"id":46938849411308,"c":"Red","s":"6","p":54.95,"a":1},{"id":46938849444076,"c":"Red","s":"6.5","p":54.95,"a":1},{"id":46938849476844,"c":"Red","s":"7","p":54.95,"a":1},{"id":46938849509612,"c":"Red","s":"7.5","p":54.95,"a":1},{"id":46938849542380,"c":"Red","s":"8","p":54.95,"a":1},{"id":46938849575148,"c":"Red","s":"8.5","p":54.95,"a":0},{"id":46938849607916,"c":"Red","s":"9","p":54.95,"a":0},{"id":46938849640684,"c":"Red","s":"9.5","p":54.95,"a":1},{"id":46938849673452,"c":"Black","s":"10","p":54.95,"a":1},{"id":46938849706220,"c":"Black","s":"11","p":54.95,"a":1},{"id":46938849738988,"c":"Black","s":"6","p":54.95,"a":1},{"id":46938849771756,"c":"Black","s":"6.5","p":54.95,"a":0},{"id":46938849804524,"c":"Black","s":"7","p":54.95,"a":1},{"id":46938849837292,"c":"Black","s":"7.5","p":54.95,"a":0},{"id":46938849870060,"c":"Black","s":"8","p":54.95,"a":1},{"id":46938849902828,"c":"Black","s":"8.5","p":54.95,"a":1},{"id":46938849935596,"c":"Black","s":"9","p":54.95,"a":1},{"id":46938849968364,"c":"Black","s":"9.5","p":54.95,"a":1}],"sizes":["6","6.5","7","7.5","8","8.5","9","9.5","10","11"],"new":0},"sup2750":{"n":"2750 Cotu Classic","b":"Superga","h":"superga-unisex-2750-cotu-classic-sneaker","cat":"shoes","imgs":["files/2750-ACH-4.5_1a7c80df-2640-445e-bcc5-d8ea0cddbf11.jpg","files/2750-997-3.5-1-Photoroom.png-Photoroom.jpg"],"v":[{"id":46384740237548,"c":"Beige Natural-Favorio","s":"4.5","p":49.0,"a":0,"w":70.0},{"id":46384740270316,"c":"Beige Natural-Favorio","s":"5","p":49.0,"a":0,"w":70.0},{"id":46384740303084,"c":"Beige Natural-Favorio","s":"5.5","p":49.99,"a":1,"w":70.0},{"id":46384740335852,"c":"Beige Natural-Favorio","s":"6","p":49.0,"a":0,"w":70.0},{"id":46384740368620,"c":"Beige Natural-Favorio","s":"6.5","p":49.0,"a":0,"w":70.0},{"id":46384740401388,"c":"Beige Natural-Favorio","s":"7","p":49.0,"a":1,"w":70.0},{"id":46384740434156,"c":"Beige Natural-Favorio","s":"7.5","p":49.0,"a":0,"w":70.0},{"id":46384740466924,"c":"Beige Natural-Favorio","s":"8","p":49.0,"a":0,"w":70.0},{"id":46384740499692,"c":"Beige Natural-Favorio","s":"8.5","p":49.0,"a":0,"w":70.0},{"id":46384740532460,"c":"Beige Natural-Favorio","s":"9","p":49.0,"a":0,"w":70.0},{"id":46384740565228,"c":"Beige Natural-Favorio","s":"9.5","p":49.0,"a":0,"w":70.0},{"id":46384741318892,"c":"Total White","s":"4.5","p":49.99,"a":1,"w":70.0},{"id":46384741351660,"c":"Total White","s":"5","p":49.0,"a":0,"w":70.0},{"id":46384741384428,"c":"Total White","s":"5.5","p":49.0,"a":1,"w":70.0},{"id":46384741417196,"c":"Total White","s":"6","p":49.0,"a":0,"w":70.0},{"id":46384741449964,"c":"Total White","s":"6.5","p":49.0,"a":0,"w":70.0},{"id":46384741482732,"c":"Total White","s":"7","p":49.0,"a":0,"w":70.0},{"id":46384741515500,"c":"Total White","s":"7.5","p":49.99,"a":0,"w":70.0},{"id":46384741548268,"c":"Total White","s":"8","p":49.0,"a":0,"w":70.0},{"id":46384741581036,"c":"Total White","s":"8.5","p":49.0,"a":0,"w":70.0},{"id":46384741613804,"c":"Total White","s":"9","p":49.0,"a":0,"w":70.0},{"id":46384741646572,"c":"Total White","s":"9.5","p":49.0,"a":0,"w":70.0},{"id":46384741679340,"c":"Red/White","s":"4.5","p":49.99,"a":1,"w":70.0},{"id":46384741712108,"c":"Red/White","s":"5","p":49.99,"a":1,"w":70.0},{"id":46384741744876,"c":"Red/White","s":"5.5","p":49.0,"a":1,"w":70.0},{"id":46384741777644,"c":"Red/White","s":"6","p":49.0,"a":0,"w":70.0},{"id":46384741810412,"c":"Red/White","s":"6.5","p":49.0,"a":0,"w":70.0},{"id":46384741843180,"c":"Red/White","s":"7","p":49.0,"a":0,"w":70.0},{"id":46384741875948,"c":"Red/White","s":"7.5","p":49.0,"a":0,"w":70.0},{"id":46384741908716,"c":"Red/White","s":"8","p":49.0,"a":0,"w":70.0},{"id":46384741941484,"c":"Red/White","s":"8.5","p":49.0,"a":0,"w":70.0},{"id":46384741974252,"c":"Red/White","s":"9","p":49.0,"a":0,"w":70.0},{"id":46384742007020,"c":"Red/White","s":"9.5","p":49.0,"a":0,"w":70.0},{"id":47695721136364,"c":"Total Black","s":"6","p":49.0,"a":0,"w":70.0},{"id":47695721169132,"c":"Total Black","s":"6.5","p":49.0,"a":1,"w":70.0},{"id":47695721201900,"c":"Total Black","s":"7","p":49.0,"a":0,"w":70.0},{"id":47695721234668,"c":"Total Black","s":"8","p":49.0,"a":0,"w":70.0},{"id":47695721267436,"c":"Total Black","s":"4.5","p":49.99,"a":0},{"id":47695721300204,"c":"Total Black","s":"5","p":49.99,"a":1},{"id":47695721332972,"c":"Total Black","s":"5.5","p":49.99,"a":0},{"id":47695721365740,"c":"Total Black","s":"7.5","p":49.99,"a":1},{"id":47695721398508,"c":"Total Black","s":"8.5","p":49.99,"a":0},{"id":47695721693420,"c":"Beige Lt Eggshell/F Avorio","s":"4.5","p":49.0,"a":0,"w":70.0},{"id":47695721726188,"c":"Beige Lt Eggshell/F Avorio","s":"5","p":49.99,"a":1,"w":70.0},{"id":47695721758956,"c":"Beige Lt Eggshell/F Avorio","s":"5.5","p":49.99,"a":1,"w":70.0},{"id":47695721791724,"c":"Beige Lt Eggshell/F Avorio","s":"6","p":49.0,"a":0,"w":70.0},{"id":47695721824492,"c":"Beige Lt Eggshell/F Avorio","s":"7","p":49.0,"a":0,"w":70.0},{"id":47695721857260,"c":"Beige Lt Eggshell/F Avorio","s":"7.5","p":49.0,"a":0,"w":70.0},{"id":47695721890028,"c":"Beige Lt Eggshell/F Avorio","s":"8","p":49.0,"a":0,"w":70.0},{"id":47695721922796,"c":"Navy/White","s":"4.5","p":49.99,"a":0,"w":70.0},{"id":47695721955564,"c":"Navy/White","s":"5.5","p":49.99,"a":1,"w":70.0},{"id":47695721988332,"c":"Navy/White","s":"6","p":49.99,"a":0,"w":70.0},{"id":47695722021100,"c":"Navy/White","s":"7","p":49.99,"a":0,"w":70.0},{"id":47695722053868,"c":"Navy/White","s":"7.5","p":49.99,"a":0,"w":70.0},{"id":47695722086636,"c":"Navy/White","s":"9.5","p":49.99,"a":0,"w":70.0},{"id":47695722119404,"c":"Black","s":"4.5","p":49.99,"a":1,"w":70.0},{"id":47695722152172,"c":"Black","s":"5","p":49.99,"a":1,"w":70.0},{"id":47695722184940,"c":"Black","s":"6","p":49.0,"a":0,"w":70.0},{"id":47695722217708,"c":"Black","s":"7","p":49.0,"a":0,"w":70.0},{"id":47695722250476,"c":"Black","s":"7.5","p":49.0,"a":0,"w":70.0},{"id":47695722283244,"c":"Black","s":"8.5","p":49.0,"a":0,"w":70.0},{"id":47695722316012,"c":"Black","s":"9","p":49.0,"a":1,"w":70.0}],"sizes":["4.5","5","5.5","6","6.5","7","7.5","8","8.5","9","9.5"],"new":0},"smTracie":{"n":"Tracie Heeled Sandal","b":"Steve Madden","h":"steve-madden-womens-tracie-heeled-sandal","cat":"shoes","imgs":["files/TRACIE-J-494-10.jpg","files/TRACIE-J-003-10.jpg"],"v":[{"id":47954202034412,"c":"Chesnut Suede","s":"10","p":99.95,"a":1},{"id":47954202067180,"c":"Chesnut Suede","s":"6","p":99.95,"a":0},{"id":47954202099948,"c":"Chesnut Suede","s":"6.5","p":99.95,"a":0},{"id":47954202132716,"c":"Chesnut Suede","s":"7","p":99.95,"a":0},{"id":47954202165484,"c":"Chesnut Suede","s":"7.5","p":99.95,"a":1},{"id":47954202198252,"c":"Chesnut Suede","s":"8","p":99.95,"a":1},{"id":47954202231020,"c":"Chesnut Suede","s":"8.5","p":99.95,"a":1},{"id":47954202263788,"c":"Chesnut Suede","s":"9","p":99.95,"a":0},{"id":47954202296556,"c":"Chesnut Suede","s":"9.5","p":99.95,"a":1},{"id":47954202329324,"c":"Brown Jelly","s":"10","p":59.95,"a":1},{"id":47954202362092,"c":"Brown Jelly","s":"6","p":59.95,"a":1},{"id":47954202394860,"c":"Brown Jelly","s":"7","p":59.95,"a":1},{"id":47954202427628,"c":"Brown Jelly","s":"8","p":59.95,"a":1},{"id":47954202460396,"c":"Brown Jelly","s":"9","p":59.95,"a":1},{"id":47954202493164,"c":"Clear","s":"10","p":59.95,"a":0},{"id":47954202525932,"c":"Clear","s":"6","p":59.95,"a":1},{"id":47954202558700,"c":"Clear","s":"7","p":59.95,"a":1},{"id":47954202591468,"c":"Clear","s":"8","p":59.95,"a":1},{"id":47954202624236,"c":"Clear","s":"9","p":59.95,"a":1},{"id":47954202657004,"c":"Tortoise Jelly","s":"10","p":59.95,"a":1},{"id":47954202689772,"c":"Tortoise Jelly","s":"6","p":59.95,"a":1},{"id":47954202722540,"c":"Tortoise Jelly","s":"7","p":59.95,"a":1},{"id":47954202755308,"c":"Tortoise Jelly","s":"8","p":59.95,"a":1},{"id":47954202788076,"c":"Tortoise Jelly","s":"9","p":59.95,"a":1}],"sizes":["6","6.5","7","7.5","8","8.5","9","9.5","10"],"new":0},"ksVN":{"n":"Classic VN Leather","b":"K-Swiss","h":"k-swiss-womens-classic-vn-leather-sneaker","cat":"shoes","imgs":["files/97321-001-10_844e0239-72fc-4420-936e-c4d24188c3e8.jpg","files/97321-320-10.jpg"],"v":[{"id":47105551335660,"c":"Black/White","s":"10","p":70.0,"a":0},{"id":47105551368428,"c":"Black/White","s":"6","p":70.0,"a":1},{"id":47105551401196,"c":"Black/White","s":"6.5","p":70.0,"a":1},{"id":47105551433964,"c":"Black/White","s":"7","p":70.0,"a":0},{"id":47105551466732,"c":"Black/White","s":"7.5","p":70.0,"a":1},{"id":47105551499500,"c":"Black/White","s":"8","p":70.0,"a":0},{"id":47105551532268,"c":"Black/White","s":"8.5","p":70.0,"a":0},{"id":47105551565036,"c":"Black/White","s":"9","p":70.0,"a":0},{"id":47105551597804,"c":"Black/White","s":"9.5","p":70.0,"a":0},{"id":47105551630572,"c":"White/White","s":"10","p":70.0,"a":0},{"id":47105551663340,"c":"White/White","s":"6","p":70.0,"a":0},{"id":47105551696108,"c":"White/White","s":"6.5","p":70.0,"a":0},{"id":47105551728876,"c":"White/White","s":"7","p":70.0,"a":1},{"id":47105551761644,"c":"White/White","s":"7.5","p":70.0,"a":0},{"id":47105551794412,"c":"White/White","s":"8","p":70.0,"a":1},{"id":47105551827180,"c":"White/White","s":"8.5","p":70.0,"a":0},{"id":47105551859948,"c":"White/White","s":"9","p":70.0,"a":0},{"id":47105551892716,"c":"White/White","s":"9.5","p":70.0,"a":0},{"id":47712648331500,"c":"Alfalfa/Snow White/Egret","s":"10","p":75.0,"a":0},{"id":47712648364268,"c":"Alfalfa/Snow White/Egret","s":"11","p":75.0,"a":0},{"id":47712648397036,"c":"Alfalfa/Snow White/Egret","s":"6","p":75.0,"a":1},{"id":47712648429804,"c":"Alfalfa/Snow White/Egret","s":"6.5","p":75.0,"a":1},{"id":47712648462572,"c":"Alfalfa/Snow White/Egret","s":"7","p":75.0,"a":1},{"id":47712648495340,"c":"Alfalfa/Snow White/Egret","s":"7.5","p":75.0,"a":0},{"id":47712648528108,"c":"Alfalfa/Snow White/Egret","s":"8","p":75.0,"a":0},{"id":47712648560876,"c":"Alfalfa/Snow White/Egret","s":"8.5","p":75.0,"a":0},{"id":47712648593644,"c":"Alfalfa/Snow White/Egret","s":"9","p":75.0,"a":0},{"id":47712648626412,"c":"Alfalfa/Snow White/Egret","s":"9.5","p":75.0,"a":0}],"sizes":["6","6.5","7","7.5","8","8.5","9","9.5","10","11"],"new":0},"lacBack":{"n":"Backcourt Sneaker","b":"Lacoste","h":"lacoste-mens-backcourt-124-1-cma-sneaker","cat":"shoes","imgs":["files/47CMA0005-01U-10-1.jpg","files/47CMA0005-01U-10-2.jpg"],"v":[{"id":45631940002028,"c":"White/Off White","s":"10","p":105.0,"a":0},{"id":45631940034796,"c":"White/Off White","s":"10.5","p":105.0,"a":0},{"id":45631940133100,"c":"White/Off White","s":"11","p":105.0,"a":0},{"id":45631940198636,"c":"White/Off White","s":"11.5","p":105.0,"a":1},{"id":45631940231404,"c":"White/Off White","s":"12","p":105.0,"a":1},{"id":45631940296940,"c":"White/Off White","s":"13","p":105.0,"a":0},{"id":45631940395244,"c":"White/Off White","s":"7","p":105.0,"a":0},{"id":45631940428012,"c":"White/Off White","s":"7.5","p":105.0,"a":0},{"id":45631940460780,"c":"White/Off White","s":"8","p":105.0,"a":0},{"id":45631940559084,"c":"White/Off White","s":"8.5","p":105.0,"a":0},{"id":45631940624620,"c":"White/Off White","s":"9","p":105.0,"a":0},{"id":45631940657388,"c":"White/Off White","s":"9.5","p":105.0,"a":0},{"id":45631940690156,"c":"Black/Off White","s":"10","p":105.0,"a":0},{"id":45631940722924,"c":"Black/Off White","s":"10.5","p":105.0,"a":0},{"id":45631940755692,"c":"Black/Off White","s":"11","p":105.0,"a":1},{"id":45631940788460,"c":"Black/Off White","s":"11.5","p":105.0,"a":1},{"id":45631940821228,"c":"Black/Off White","s":"12","p":105.0,"a":0},{"id":45631940853996,"c":"Black/Off White","s":"13","p":105.0,"a":0},{"id":45631940886764,"c":"Black/Off White","s":"7","p":105.0,"a":0},{"id":45631940919532,"c":"Black/Off White","s":"7.5","p":105.0,"a":0},{"id":45631940952300,"c":"Black/Off White","s":"8","p":105.0,"a":0},{"id":45631940985068,"c":"Black/Off White","s":"8.5","p":105.0,"a":0},{"id":45631941017836,"c":"Black/Off White","s":"9","p":105.0,"a":0},{"id":45631941050604,"c":"Black/Off White","s":"9.5","p":105.0,"a":0},{"id":45631941443820,"c":"Navy/Off White","s":"10","p":105.0,"a":0},{"id":45631941476588,"c":"Navy/Off White","s":"10.5","p":105.0,"a":1},{"id":45631941509356,"c":"Navy/Off White","s":"11","p":105.0,"a":0},{"id":45631941542124,"c":"Navy/Off White","s":"11.5","p":105.0,"a":1},{"id":45631941574892,"c":"Navy/Off White","s":"12","p":105.0,"a":0},{"id":45631941607660,"c":"Navy/Off White","s":"13","p":105.0,"a":0},{"id":45631941640428,"c":"Navy/Off White","s":"7","p":105.0,"a":0},{"id":45631941673196,"c":"Navy/Off White","s":"7.5","p":105.0,"a":1},{"id":45631941705964,"c":"Navy/Off White","s":"8","p":105.0,"a":0},{"id":45631941738732,"c":"Navy/Off White","s":"8.5","p":105.0,"a":0},{"id":45631941771500,"c":"Navy/Off White","s":"9","p":105.0,"a":0},{"id":45631941804268,"c":"Navy/Off White","s":"9.5","p":105.0,"a":0}],"sizes":["7","7.5","8","8.5","9","9.5","10","10.5","11","11.5","12","13"],"new":0},"rbRoad":{"n":"Road Prime","b":"Reebok","h":"reebok-unisex-road-prime-sneaker-retro-y2k-style-running-walking-shoes","cat":"shoes","imgs":["files/120551-102-10.jpg","files/120551-663-10.jpg"],"v":[{"id":47571582058732,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"10","p":80.0,"a":0},{"id":47571582091500,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"10.5","p":80.0,"a":1},{"id":47571582124268,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"11","p":80.0,"a":1},{"id":47571582157036,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"11.5","p":80.0,"a":1},{"id":47571582189804,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"12","p":80.0,"a":0},{"id":47571582222572,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"4.5","p":80.0,"a":0},{"id":47571582255340,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"5","p":80.0,"a":0},{"id":47571582288108,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"5.5","p":80.0,"a":1},{"id":47571582320876,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"9","p":80.0,"a":1},{"id":47571582353644,"c":"Chalk/Vintage Chalk/Hybrid Green","s":"9.5","p":80.0,"a":0},{"id":47571582386412,"c":"Frosted Berry/Dusty Rose/White","s":"10","p":80.0,"a":0},{"id":47571582419180,"c":"Frosted Berry/Dusty Rose/White","s":"10.5","p":80.0,"a":1},{"id":47571582451948,"c":"Frosted Berry/Dusty Rose/White","s":"11","p":80.0,"a":1},{"id":47571582484716,"c":"Frosted Berry/Dusty Rose/White","s":"11.5","p":80.0,"a":1},{"id":47571582517484,"c":"Frosted Berry/Dusty Rose/White","s":"12","p":80.0,"a":1},{"id":47571582550252,"c":"Frosted Berry/Dusty Rose/White","s":"13","p":80.0,"a":0},{"id":47571582583020,"c":"Frosted Berry/Dusty Rose/White","s":"4.5","p":80.0,"a":0},{"id":47571582615788,"c":"Frosted Berry/Dusty Rose/White","s":"5","p":80.0,"a":1},{"id":47571582648556,"c":"Frosted Berry/Dusty Rose/White","s":"5.5","p":80.0,"a":1},{"id":47571582681324,"c":"Frosted Berry/Dusty Rose/White","s":"6","p":80.0,"a":0},{"id":47571582714092,"c":"Frosted Berry/Dusty Rose/White","s":"6.5","p":80.0,"a":0},{"id":47571582746860,"c":"Frosted Berry/Dusty Rose/White","s":"7.5","p":80.0,"a":0},{"id":47571582779628,"c":"Frosted Berry/Dusty Rose/White","s":"8","p":80.0,"a":0},{"id":47571582812396,"c":"Frosted Berry/Dusty Rose/White","s":"8.5","p":80.0,"a":1},{"id":47571582845164,"c":"Frosted Berry/Dusty Rose/White","s":"9","p":80.0,"a":1},{"id":47571582877932,"c":"Frosted Berry/Dusty Rose/White","s":"9.5","p":80.0,"a":0}],"sizes":["4.5","5","5.5","6","6.5","7.5","8","8.5","9","9.5","10","10.5","11","11.5","12","13"],"new":0},"sgShark":{"n":"Shark Central Tonal Backpack","b":"Sprayground","h":"sprayground-shark-central-tonal-gray-nylon-backpack-b9638","cat":"acc","imgs":["files/serve_fcbcf372-d3e0-4837-a735-a49cd45dda93.jpg","files/serve_9cdf48dd-6f3e-4ede-b1ae-b39dff28c317.jpg"],"v":[{"id":48155103133932,"c":"Grey","s":"One Size","p":92.0,"a":1}],"sizes":["One Size"],"new":0},"ppCord":{"n":"A-Frame Corduroy Snapback","b":"Paper Planes","h":"paper-planes-a-frame-corduroy-snapback-hat-with-embroidered-logo","cat":"acc","imgs":["files/120063-TBCC.jpg","files/120063-BLK.jpg"],"v":[{"id":68037454692588,"c":"Tobacco","s":"One Size","p":60.0,"a":1},{"id":68037454725356,"c":"Black","s":"One Size","p":60.0,"a":1}],"sizes":["One Size"],"new":1},"trBelt":{"n":"Studded Horseshoe Belt","b":"True Religion","h":"true-religion-mens-studded-horseshoe-logo-buckle","cat":"acc","imgs":["files/TNFS0193-271-S.jpg","files/TNFS0193-001-S.webp"],"v":[{"id":67931626340588,"c":"Tan","s":"S","p":29.99,"a":1},{"id":67931626373356,"c":"Tan","s":"M","p":29.99,"a":1},{"id":67931626406124,"c":"Tan","s":"L","p":29.99,"a":1},{"id":67931626438892,"c":"Black","s":"S","p":29.99,"a":1},{"id":67931626471660,"c":"Black","s":"M","p":29.99,"a":1},{"id":67931626504428,"c":"Black","s":"L","p":29.99,"a":0}],"sizes":["S","M","L"],"new":1},"fsDodgers":{"n":"Dodgers Clean Up Cap","b":"'47","h":"47-mlb-los-angeles-dodgers-clean-up-adjustable-cap-bk","cat":"acc","imgs":["files/f11b-nlrgw12gws-bk_blk_1_d9ce0737-1b08-4ba7-a72b-8007a1fc439d.jpg","files/f11b-nlrgw12gws-bk_blk_1_d9ce0737-1b08-4ba7-a72b-8007a1fc439d.jpg"],"v":[{"id":46382198161644,"c":"Black","s":"One Size","p":32.0,"a":1}],"sizes":["One Size"],"new":0},"tnfBeanie":{"n":"Logo Box Cuffed Beanie","b":"The North Face","h":"the-north-face-unisex-adult-tnf-logo-box-cuffed-beanie","cat":"acc","imgs":["files/NF0A8CHE-0VO_ac56a3f3-3333-4282-9c47-c34fdb237e2f.jpg","files/NF0A8CHE-682_0775d3d7-ae9c-4abf-819b-ae88edeb9d7c.jpg"],"v":[{"id":47026962006252,"c":"Sumac","s":"One Size","p":35.0,"a":1},{"id":47026962039020,"c":"Red","s":"One Size","p":35.0,"a":1},{"id":47026962104556,"c":"Medium Grey Heather","s":"One Size","p":35.0,"a":1},{"id":47026962137324,"c":"Black","s":"One Size","p":35.0,"a":1}],"sizes":["One Size"],"new":0},"mnBulls":{"n":"Bulls Flat Peak Cap","b":"Mitchell & Ness","h":"mitchell-ness-chicago-bulls-flat-peak-cap","cat":"acc","imgs":["files/HP12127-CBU-BKGD.jpg","files/HP12127-CBU-BKGD_1.jpg"],"v":[{"id":47864856445164,"c":"Black/Gold","s":"One Size","p":38.0,"a":1}],"sizes":["One Size"],"new":0},"gsVault":{"n":"Vault Sneaker Cleaner Kit","b":"Gold Standard","h":"gold-standard-premium-vault-sneaker-cleaner-kit","cat":"care","imgs":["files/main_a2771819-2364-4c78-bdc4-80f3e75d3ea2.jpg","files/4_e56363be-11ce-4ceb-b0c2-389af2e295e1.jpg"],"v":[{"id":46270603198700,"c":"","s":"","p":39.95,"a":1}],"sizes":[""],"new":0},"gsProt":{"n":"Sneaker Protector Spray","b":"Gold Standard","h":"gold-standard-premium-sneaker-protector-spray","cat":"care","imgs":["files/1_10.jpg","files/5.2_version_2_a1f3c1db-f611-4d79-b77d-55d31176e022.jpg"],"v":[{"id":46270603133164,"c":"","s":"","p":16.0,"a":1}],"sizes":[""],"new":0},"gsWipes":{"n":"Shoe Cleaning Wipes 30-Pack","b":"Gold Standard","h":"gold-standard-premium-shoe-cleaning-wipes-30-pack","cat":"care","imgs":["files/1_e6743f7c-4e5d-425e-80b4-d5643a122792.jpg","files/3_35b8eb9e-a625-46d8-83bb-3efaad522a0b.jpg"],"v":[{"id":46270601494764,"c":"","s":"","p":24.95,"a":1}],"sizes":[""],"new":0}};
  Object.keys(P).forEach(function (k) { P[k].key = k; });

  function img(path, w) { return CDN + path + '?width=' + (w || 700); }

  var SETS = {
    new: ['trZip', 'tnfBomber', 'huntPuff', 'chMontana', 'trWHood', 'smRocky', 'bbcHood', 'ppCord'],
    men: ['chMontana', 'trZip', 'trJog', 'bbcHood', 'lacPolo', 'levi501', 'tnfHoodM', 'srHood'],
    women: ['tnfBomber', 'trWHood', 'trWPant', 'tnfDown', 'levi724', 'waxJean', 'tnfHoodW', 'trWZip'],
    shoes: ['huntTall', 'smRocky', 'merMoab', 'rbC85', 'huntPuff', 'lacBack', 'sup2750', 'ksVN'],
    acc: ['sgShark', 'ppCord', 'trBelt', 'fsDodgers', 'tnfBeanie', 'mnBulls', 'gsVault', 'gsProt'],
    outer: ['chMontana', 'tnfBomber', 'chBartlett', 'tnfDown', 'trZip', 'trWZip', 'pcZip'],
    sweats: ['trZip', 'bbcHood', 'trWHood', 'tnfHoodM', 'srHood', 'trJog', 'tnfHoodW', 'trWPant'],
    footwear: ['huntPuff', 'smRocky', 'merMoab', 'rbC85', 'lacBack', 'ksVN', 'huntTall', 'kedsCh'],
    care: ['gsVault', 'gsProt', 'gsWipes'],
    sale: ['lacPolo', 'lacTee', 'sup2750']
  };
  var PRICE = { u50: [0, 50], u100: [50, 100], u150: [100, 160], prem: [160, 9999] };
  var UPSELL = {
    shoes: ['gsProt', 'gsWipes', 'gsVault', 'kedsCh'],
    outer: ['tnfBeanie', 'fsDodgers', 'trBelt'],
    men: ['trBelt', 'ppCord', 'tnfBeanie', 'lacTee'],
    women: ['tnfBeanie', 'trBelt', 'kedsCh'],
    acc: ['tnfBeanie', 'lacTee', 'gsProt'],
    care: ['gsWipes', 'gsProt', 'tnfBeanie'],
    _: ['tnfBeanie', 'fsDodgers', 'trBelt', 'gsProt', 'lacTee']
  };
  var OUTER = ['chMontana', 'chBartlett', 'tnfBomber', 'tnfDown'];

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function colours(p) { var o = []; p.v.forEach(function (v) { if (o.indexOf(v.c) < 0) o.push(v.c); }); return o; }
  function inColour(p, c) { return p.v.filter(function (v) { return v.c === c; }); }
  function firstAvail(p, c) { var l = c == null ? p.v : inColour(p, c); return l.filter(function (v) { return v.a; })[0] || l[0]; }
  function colourImg(p, c) { var hit = inColour(p, c).filter(function (v) { return v.i; })[0]; return hit ? hit.i : null; }
  function minPrice(p) { return Math.min.apply(null, p.v.filter(function (v) { return v.a; }).map(function (v) { return v.p; })); }
  function findVariant(id) {
    for (var k in P) { for (var i = 0; i < P[k].v.length; i++) { if (P[k].v[i].id === id) return { p: P[k], v: P[k].v[i] }; } }
    return null;
  }
  function url(p) { return STORE + '/products/' + p.h; }
  function pct(v) { return v.w > v.p ? Math.round((1 - v.p / v.w) * 100) : 0; }
  function oneSize(p) { return p.sizes.length === 1 && (p.sizes[0] === 'One Size' || p.sizes[0] === ''); }
  function catOf(p) { return OUTER.indexOf(p.key) > -1 ? 'outer' : p.cat; }

  var SW = [['black', '#111'], ['white', '#f4f4f2'], ['chalk', '#efece4'], ['natural', '#e6dccb'], ['beige', '#dccfb8'], ['oatmeal', '#d9cfbf'], ['dune', '#d8cdb8'], ['pearl', '#d9d4ca'],
    ['navy', '#1f2a44'], ['royal', '#2747a8'], ['blue', '#3b6fb6'], ['petrol', '#1e4652'], ['red', '#b3261e'], ['pomegranate', '#7d1f2b'], ['sumac', '#8a3b24'], ['berry', '#a5506d'], ['mauve', '#b08aa0'],
    ['yellow', '#f0dc7a'], ['green', '#2f5d3a'], ['olive', '#5f6b3a'], ['moss', '#5e6340'], ['peppermint', '#bfe3d2'], ['brown', '#6b4630'], ['tobacco', '#8a5a2b'], ['tan', '#b48455'], ['chesnut', '#7b4a2a'], ['chestnut', '#7b4a2a'],
    ['tortoise', '#6d4a2c'], ['grey', '#8d8f93'], ['gray', '#8d8f93'], ['charcoal', '#3d3f43'], ['graphite', '#45474b'], ['silver', '#b9bcc0'], ['carbon', '#2e3034'], ['wash', '#6f8fb3'], ['light', '#a9c1db'], ['clear', '#e9eef1'], ['duck', '#8c2f25'], ['jelly', '#9a6a3c']];
  function swatch(name) {
    var n = String(name).toLowerCase(), hit = [];
    SW.forEach(function (s) { if (n.indexOf(s[0]) > -1 && hit.length < 2) hit.push(s[1]); });
    if (!hit.length) return '#c9c6bf';
    return hit.length > 1 ? 'linear-gradient(135deg,' + hit[0] + ' 50%,' + hit[1] + ' 50%)' : hit[0];
  }

  /* ---------- product card ---------- */
  function sizesHtml(p, c) {
    if (oneSize(p) || p.sizes[0] === '') {
      var v = firstAvail(p, c);
      return '<button type="button" class="pc-size pc-size--wide" data-size-add="' + v.id + '"' + (v.a ? '' : ' disabled') + '>' + (v.a ? 'Add to bag · ' + money(v.p) : 'Sold out') + '</button>';
    }
    return p.sizes.map(function (s) {
      var v = inColour(p, c).filter(function (x) { return x.s === s; })[0];
      var ok = v && v.a;
      return '<button type="button" class="pc-size" ' + (ok ? 'data-size-add="' + v.id + '"' : 'disabled') + ' aria-label="Add size ' + esc(s) + ' to bag">' + esc(s) + '</button>';
    }).join('');
  }

  function card(key, o) {
    var p = P[key]; if (!p) return '';
    o = o || {};
    var cols = colours(p);
    if (o.cheap) { var mp = minPrice(p); cols.sort(function (a, b) { var x = inColour(p, a).some(function (v) { return v.a && v.p === mp; }), y = inColour(p, b).some(function (v) { return v.a && v.p === mp; }); return (y ? 1 : 0) - (x ? 1 : 0); }); }
    var c = cols[0], v = firstAvail(p, c), save = pct(v);
    var main = colourImg(p, c) || p.imgs[0], hover = p.imgs[1] !== main ? p.imgs[1] : p.imgs[0];
    var availSizes = inColour(p, c).filter(function (x) { return x.a; }).length;
    var badge = save >= 10 ? '<span class="pc-badge pc-badge--sale">−' + save + '%</span>' :
      (p.new ? '<span class="pc-badge">New in</span>' : (!oneSize(p) && availSizes <= 2 && p.sizes.length > 3 ? '<span class="pc-badge pc-badge--low">Few sizes left</span>' : ''));
    var sw = '';
    if (cols.length > 1 || (cols[0] && !oneSize(p))) {
      var shown = cols.slice(0, 5);
      sw = '<div class="pc-sw" role="group" aria-label="Colour">' + shown.map(function (cc, i) {
        return '<button type="button" class="pc-dot' + (i === 0 ? ' is-on' : '') + '" data-colour="' + esc(cc) + '" style="background:' + swatch(cc) + '" title="' + esc(cc) + '" aria-label="' + esc(cc) + '" aria-pressed="' + (i === 0) + '"></button>';
      }).join('') + (cols.length > 5 ? '<a class="pc-more" href="' + url(p) + '" target="_blank" rel="noopener">+' + (cols.length - 5) + '</a>' : '') +
        '<span class="pc-cname" data-cname>' + esc(c) + '</span></div>';
    }
    return '<article class="pc" data-key="' + key + '" data-colour="' + esc(c) + '">' +
      '<div class="pc-media">' + badge +
      '<a class="pc-link" href="' + url(p) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' +
      '<img class="pc-img" src="' + img(main, 600) + '" srcset="' + img(main, 400) + ' 400w, ' + img(main, 800) + ' 800w" sizes="(max-width:700px) 50vw, 25vw" alt="' + esc(p.b + ' ' + p.n) + '" loading="lazy" width="600" height="750">' +
      '<img class="pc-img pc-img--hover" src="' + img(hover, 600) + '" alt="" loading="lazy" width="600" height="750"></a>' +
      '<div class="pc-quick" data-quick><p class="pc-quick__t">' + (oneSize(p) || p.sizes[0] === '' ? 'Quick add' : 'Quick add · select size') + '</p><div class="pc-sizes" data-sizes>' + sizesHtml(p, c) + '</div></div>' +
      '<button type="button" class="pc-plus" data-quick-toggle aria-expanded="false" aria-label="Quick add ' + esc(p.n) + '"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></button>' +
      '</div><div class="pc-body"><p class="pc-brand">' + esc(p.b) + '</p>' +
      '<h3 class="pc-title"><a href="' + url(p) + '" target="_blank" rel="noopener">' + esc(p.n) + '</a></h3>' +
      '<p class="pc-price"><span data-price>' + money(v.p) + '</span>' + (v.w > v.p ? ' <s data-was>' + money(v.w) + '</s>' : ' <s data-was hidden></s>') + '</p>' + sw +
      '</div></article>';
  }

  function setColour(el, c) {
    var p = P[el.getAttribute('data-key')];
    el.setAttribute('data-colour', c);
    $$('.pc-dot', el).forEach(function (d) { var on = d.getAttribute('data-colour') === c; d.classList.toggle('is-on', on); d.setAttribute('aria-pressed', on); });
    var cn = $('[data-cname]', el); if (cn) cn.textContent = c;
    var v = firstAvail(p, c);
    $('[data-price]', el).textContent = money(v.p);
    var w = $('[data-was]', el); if (v.w > v.p) { w.textContent = money(v.w); w.hidden = false; } else { w.hidden = true; }
    var ci = colourImg(p, c); if (ci) { var im = $('.pc-img', el); im.src = img(ci, 600); im.srcset = img(ci, 400) + ' 400w, ' + img(ci, 800) + ' 800w'; }
    $('[data-sizes]', el).innerHTML = sizesHtml(p, c);
  }

  function renderInto(el, keys, o) { el.innerHTML = keys.map(function (k) { return card(k, o); }).join(''); }
  function setKeys(set) {
    if (PRICE[set]) {
      var r = PRICE[set];
      return Object.keys(P).filter(function (k) { var m = minPrice(P[k]); return P[k].cat !== 'care' && m >= r[0] && m < r[1]; })
        .sort(function (a, b) { return minPrice(P[b]) - minPrice(P[a]); }).slice(0, 8);
    }
    return SETS[set] || SETS.new;
  }

  /* ---------- bag ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return findVariant(l.id); });
  function save() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function subtotal() { return cart.reduce(function (s, l) { return s + findVariant(l.id).v.p * l.q; }, 0); }
  function savings() { return cart.reduce(function (s, l) { var v = findVariant(l.id).v; return s + (v.w > v.p ? (v.w - v.p) * l.q : 0); }, 0); }
  function count() { return cart.reduce(function (s, l) { return s + l.q; }, 0); }
  function add(id, q) {
    var hit = cart.filter(function (l) { return l.id === id; })[0];
    if (hit) hit.q += q || 1; else cart.push({ id: id, q: q || 1 });
    save(); renderCart(); openCart();
  }
  function setQty(id, q) { cart = cart.map(function (l) { if (l.id === id) l.q = q; return l; }).filter(function (l) { return l.q > 0; }); save(); renderCart(); }
  function vLabel(v) { return [v.c, v.s].filter(function (x) { return x && x !== 'One Size'; }).join(' / '); }

  function buildDrawer() {
    var d = document.createElement('div');
    d.innerHTML =
      '<div class="cd-scrim" data-close-cart hidden></div>' +
      '<aside class="cd" id="cart" role="dialog" aria-modal="true" aria-labelledby="cd-title" aria-hidden="true" tabindex="-1">' +
      '<header class="cd-head"><h2 id="cd-title">Your bag <span data-cd-count></span></h2><button type="button" class="cd-x" data-close-cart aria-label="Close bag">&times;</button></header>' +
      '<div class="cd-ship" data-cd-ship></div>' +
      '<div class="cd-scroll"><ul class="cd-lines" data-cd-lines></ul>' +
      '<div class="cd-empty" data-cd-empty><p>Your bag is empty.</p><p class="cd-empty__sub">New season pieces from top brands are waiting.</p><a class="cd-empty__cta" href="#shop" data-close-cart>Shop new arrivals</a></div>' +
      '<section class="cd-ups" data-cd-ups-wrap><h3 data-cd-ups-t>Complete the look</h3><div class="cd-ups__row" data-cd-ups></div></section></div>' +
      '<footer class="cd-foot"><div class="cd-row"><span>Subtotal</span><strong data-cd-sub></strong></div>' +
      '<div class="cd-row cd-row--save" data-cd-save-row><span>You save</span><span data-cd-save></span></div>' +
      '<p class="cd-note">Taxes and shipping calculated at checkout</p>' +
      '<a class="cd-checkout" data-cd-checkout href="#"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span>Secure checkout</span></a>' +
      '<ul class="cd-trust"><li>Free shipping over $50</li><li>Free 30-day returns</li><li>PayPal &amp; all major cards</li></ul></footer></aside>';
    while (d.firstChild) document.body.appendChild(d.firstChild);
  }

  function upsellCard(k) {
    var p = P[k], v = firstAvail(p), one = oneSize(p) || p.sizes[0] === '';
    var pic = colourImg(p, v.c) || p.imgs[0];
    return '<div class="cd-up"><img src="' + img(pic, 240) + '" alt="" width="120" height="150" loading="lazy">' +
      '<div class="cd-up__info"><span class="cd-up__brand">' + esc(p.b) + '</span><span class="cd-up__name">' + esc(p.n) + '</span><span class="cd-up__price">' + money(v.p) + (v.w > v.p ? ' <s>' + money(v.w) + '</s>' : '') + '</span>' +
      (one ? '' : '<label class="sr-only" for="ups-' + k + '">Size</label><select class="cd-up__sel" id="ups-' + k + '" data-up-sel>' +
        inColour(p, v.c).filter(function (x) { return x.a; }).map(function (x) { return '<option value="' + x.id + '">' + esc(x.s) + '</option>'; }).join('') + '</select>') +
      '</div><button type="button" class="cd-up__add" ' + (one ? 'data-add-id="' + v.id + '"' : 'data-up-add') + ' aria-label="Add ' + esc(p.n) + '">Add</button></div>';
  }

  function renderCart() {
    var lines = $('[data-cd-lines]'), sub = subtotal(), n = count();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; el.classList.toggle('is-zero', n === 0); });
    $('[data-cd-count]').textContent = n ? '(' + n + ')' : '';
    lines.innerHTML = cart.map(function (l) {
      var f = findVariant(l.id), p = f.p, v = f.v, pic = v.i || colourImg(p, v.c) || p.imgs[0];
      return '<li class="cd-line"><img src="' + img(pic, 200) + '" alt="" width="84" height="105">' +
        '<div class="cd-line__info"><span class="cd-line__brand">' + esc(p.b) + '</span><a href="' + url(p) + '" target="_blank" rel="noopener">' + esc(p.n) + '</a>' +
        (vLabel(v) ? '<span class="cd-line__var">' + esc(vLabel(v)) + '</span>' : '') +
        '<div class="cd-qty"><button type="button" data-qty="' + l.id + '" data-d="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">' + l.q + '</span><button type="button" data-qty="' + l.id + '" data-d="1" aria-label="Increase quantity">+</button></div></div>' +
        '<div class="cd-line__price"><strong>' + money(v.p * l.q) + '</strong>' + (v.w > v.p ? '<s>' + money(v.w * l.q) + '</s>' : '') +
        '<button type="button" class="cd-rm" data-rm="' + l.id + '">Remove</button></div></li>';
    }).join('');
    $('[data-cd-empty]').hidden = n > 0;
    var left = FREE_SHIP - sub, done = Math.min(100, sub / FREE_SHIP * 100);
    $('[data-cd-ship]').innerHTML = (n === 0 ? '<p>Free U.S. shipping on orders over <strong>$50</strong></p>' :
      left > 0 ? '<p>You\'re <strong>' + money(left) + '</strong> away from <strong>free shipping</strong></p>' : '<p><strong>Free shipping unlocked.</strong> Nice.</p>') +
      '<div class="cd-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(done) + '" aria-label="Progress to free shipping"><span style="width:' + done + '%"></span></div>';
    // upsells: based on what's in the bag; floats the item that closes the shipping gap
    var inBag = cart.map(function (l) { return findVariant(l.id).p.key; });
    var cats = cart.map(function (l) { return catOf(findVariant(l.id).p); });
    var pool = [];
    (cats.length ? cats : ['_']).forEach(function (c) { (UPSELL[c] || UPSELL._).forEach(function (u) { if (pool.indexOf(u) < 0) pool.push(u); }); });
    UPSELL._.forEach(function (u) { if (pool.indexOf(u) < 0) pool.push(u); });
    pool = pool.filter(function (k) { return inBag.indexOf(k) < 0 && P[k].v.some(function (v) { return v.a; }); });
    if (left > 0 && n) pool.sort(function (a, b) { return (minPrice(P[a]) >= left ? 0 : 1) - (minPrice(P[b]) >= left ? 0 : 1); });
    pool = pool.slice(0, 3);
    var shoeIn = cats.indexOf('shoes') > -1;
    $('[data-cd-ups-t]').textContent = !n ? 'Popular right now' : shoeIn ? 'Keep them fresh' : left > 0 ? 'Add ' + money(left) + ' for free shipping' : 'Complete the look';
    $('[data-cd-ups-wrap]').hidden = !pool.length;
    $('[data-cd-ups]').innerHTML = pool.map(upsellCard).join('');
    $('[data-cd-sub]').textContent = money(sub);
    var sv = savings();
    $('[data-cd-save-row]').hidden = sv <= 0;
    $('[data-cd-save]').textContent = '−' + money(sv);
    var co = $('[data-cd-checkout]');
    co.href = n ? STORE + '/cart/' + cart.map(function (l) { return l.id + ':' + l.q; }).join(',') : '#';
    co.classList.toggle('is-disabled', !n);
    $('span', co).textContent = n ? 'Secure checkout · ' + money(sub) : 'Secure checkout';
  }

  var lastFocus = null;
  function openCart() {
    var c = $('#cart'); lastFocus = document.activeElement;
    $('.cd-scrim').hidden = false;
    requestAnimationFrame(function () { document.documentElement.classList.add('cart-open'); c.setAttribute('aria-hidden', 'false'); c.focus(); });
  }
  function closeCart() {
    document.documentElement.classList.remove('cart-open');
    $('#cart').setAttribute('aria-hidden', 'true');
    setTimeout(function () { $('.cd-scrim').hidden = true; }, 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- page modules ---------- */
  function initGrids() {
    $$('[data-tabs]').forEach(function (wrap) {
      var grid = $(wrap.getAttribute('data-tabs')); if (!grid) return;
      var tabs = $$('[data-tab]', wrap), more = $('[data-tab-more]', wrap.closest('section') || document);
      function show(t) {
        tabs.forEach(function (x) { var on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
        renderInto(grid, setKeys(t.getAttribute('data-tab')), { cheap: !!PRICE[t.getAttribute('data-tab')] });
        if (more && t.getAttribute('data-href')) { more.href = STORE + t.getAttribute('data-href'); var l = t.getAttribute('data-more'); if (l) $('span', more) ? ($('span', more).textContent = l) : (more.textContent = l); }
      }
      tabs.forEach(function (t) { t.addEventListener('click', function () { show(t); }); });
      show(tabs.filter(function (t) { return t.classList.contains('is-on'); })[0] || tabs[0]);
    });
    $$('[data-cards]').forEach(function (g) { renderInto(g, g.getAttribute('data-cards').split(',').map(function (k) { return k.trim(); })); });
    $$('[data-set]').forEach(function (g) { if (!g.innerHTML.trim()) renderInto(g, setKeys(g.getAttribute('data-set')), { cheap: !!PRICE[g.getAttribute('data-set')] }); });
  }

  function initRails() {
    $$('[data-rail]').forEach(function (r) {
      var track = $('[data-track]', r), prev = $('[data-prev]', r), next = $('[data-next]', r);
      if (!track) return;
      function step(d) { var f = track.firstElementChild; if (!f) return; track.scrollBy({ left: d * (f.getBoundingClientRect().width + 16) * 2, behavior: 'smooth' }); }
      function upd() { if (prev) prev.disabled = track.scrollLeft < 4; if (next) next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4; }
      prev && prev.addEventListener('click', function () { step(-1); });
      next && next.addEventListener('click', function () { step(1); });
      track.addEventListener('scroll', upd, { passive: true }); setTimeout(upd, 200);
    });
  }

  function initAnnounce() {
    $$('[data-rotate]').forEach(function (el) {
      var items = $$('span', el), i = 0; if (items.length < 2) return;
      items[0].classList.add('is-on');
      setInterval(function () { items[i].classList.remove('is-on'); i = (i + 1) % items.length; items[i].classList.add('is-on'); }, 4000);
    });
  }

  function initHeader() {
    var h = $('[data-header]'); if (!h) return;
    var on = function () { h.classList.toggle('is-scrolled', window.scrollY > 10); };
    on(); window.addEventListener('scroll', on, { passive: true });
    var t = $('[data-menu-toggle]'), m = $('[data-menu]');
    function close() { if (!m) return; m.classList.remove('is-open'); document.documentElement.classList.remove('menu-open'); t && t.setAttribute('aria-expanded', 'false'); }
    if (t && m) t.addEventListener('click', function () { var o = m.classList.toggle('is-open'); t.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('menu-open', o); });
    $$('[data-menu] a').forEach(function (a) { a.addEventListener('click', close); });
    var sb = $('[data-search-toggle]'), sp = $('[data-search]');
    if (sb && sp) sb.addEventListener('click', function () { var o = sp.classList.toggle('is-open'); sb.setAttribute('aria-expanded', o); if (o) { var i = $('input', sp); i && i.focus(); } });
  }

  function initForms() {
    $$('[data-signup]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var m = $('[data-signup-msg]', f.parentNode);
        f.classList.add('is-done');
        if (m) { m.hidden = false; m.textContent = 'You\'re on the list. New drops and restocks will land in your inbox first.'; }
      });
    });
  }

  function initReveal() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal]').forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.nodeType === 1 ? e.target : e.target.parentNode, el;
    if ((el = t.closest('.pc-dot'))) { setColour(el.closest('.pc'), el.getAttribute('data-colour')); return; }
    if ((el = t.closest('[data-size-add]'))) {
      add(+el.getAttribute('data-size-add'), 1);
      var pc = el.closest('.pc'); if (pc) { pc.classList.remove('is-quick'); var tg = $('[data-quick-toggle]', pc); tg && tg.setAttribute('aria-expanded', 'false'); }
      return;
    }
    if ((el = t.closest('[data-quick-toggle]'))) {
      var card = el.closest('.pc'), open = !card.classList.contains('is-quick');
      $$('.pc.is-quick').forEach(function (x) { x.classList.remove('is-quick'); var b = $('[data-quick-toggle]', x); b && b.setAttribute('aria-expanded', 'false'); });
      card.classList.toggle('is-quick', open); el.setAttribute('aria-expanded', open); return;
    }
    if ((el = t.closest('[data-up-add]'))) { var s = $('[data-up-sel]', el.closest('.cd-up')); if (s) add(+s.value, 1); return; }
    if ((el = t.closest('[data-add-id]'))) { add(+el.getAttribute('data-add-id'), 1); return; }
    if ((el = t.closest('[data-qty]'))) {
      var id = +el.getAttribute('data-qty'), line = cart.filter(function (l) { return l.id === id; })[0];
      if (line) setQty(id, line.q + +el.getAttribute('data-d')); return;
    }
    if ((el = t.closest('[data-rm]'))) { setQty(+el.getAttribute('data-rm'), 0); return; }
    if ((el = t.closest('[data-open-cart]'))) { e.preventDefault(); openCart(); return; }
    if ((el = t.closest('[data-close-cart]'))) { closeCart(); return; }
    if ((el = t.closest('[data-cd-checkout]')) && !cart.length) { e.preventDefault(); return; }
    if ((el = t.closest('[data-goto-tab]'))) {
      var tab = $('[data-tab="' + el.getAttribute('data-goto-tab') + '"]');
      if (tab) { e.preventDefault(); tab.click(); var sec = tab.closest('section'); sec && sec.scrollIntoView({ behavior: 'smooth' }); }
      return;
    }
    if (!t.closest('.pc')) $$('.pc.is-quick').forEach(function (x) { x.classList.remove('is-quick'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (document.documentElement.classList.contains('cart-open')) closeCart();
      $$('.pc.is-quick').forEach(function (x) { x.classList.remove('is-quick'); });
    }
    if (e.key === 'Tab' && document.documentElement.classList.contains('cart-open')) {
      var f = $$('#cart a[href], #cart button:not([disabled]), #cart select').filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* exposed for the product page module */
  window.SHOP = { add: add, P: P, money: money, open: openCart, count: count, subtotal: subtotal };
  buildDrawer();
  initGrids(); initRails(); initAnnounce(); initHeader(); initForms(); initReveal();
  renderCart();
  var yr = $('[data-year]'); if (yr) yr.textContent = new Date().getFullYear();
})();



/* ---------- Product detail page module (runs after the store engine) ----------
   Reads #pdp-data (real Shopify variant IDs) and drives: gallery + lightbox, option pickers,
   price/savings, add to cart / buy now, free-shipping nudge, sticky add-to-cart bar,
   frequently-bought-together builder, size guide and share. */
(function () {
  'use strict';
  var S = window.SHOP, node = document.getElementById('pdp-data');
  if (!S || !node) return;
  var D = JSON.parse(node.textContent);
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var money = S.money, ADD = D.addLabel || 'Add to cart';
  var V = D.variants, nOpt = D.options.length;
  var sel = D.options.map(function (o, i) {
    if (o.require) return null;
    var first = V.filter(function (v) { return v.a; })[0] || V[0];
    return first.o[i];
  });
  var qty = 1;

  /* ---------- gallery ---------- */
  var track = $('[data-g-track]'), thumbs = $('[data-g-thumbs]'), counter = $('[data-g-count]'), current = [];
  function galleryFor() {
    if (D.galleryBy == null) return D.gallery._;
    return D.gallery[sel[D.galleryBy]] || D.gallery._ || D.gallery[Object.keys(D.gallery)[0]];
  }
  function drawGallery(force) {
    var list = galleryFor();
    if (!force && list === current) return;
    current = list;
    track.innerHTML = list.map(function (g, i) {
      return '<figure class="g-slide"><img src="' + g.src + '&width=1100" srcset="' + g.src + '&width=600 600w, ' + g.src + '&width=1100 1100w, ' + g.src + '&width=1600 1600w" sizes="(max-width: 900px) 100vw, 56vw" alt="' + g.alt + '" width="1100" height="1100"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' data-zoom="' + i + '"></figure>';
    }).join('');
    thumbs.innerHTML = list.map(function (g, i) {
      return '<button type="button" class="g-th' + (i ? '' : ' is-on') + '" data-g-go="' + i + '" aria-label="View image ' + (i + 1) + '"><img src="' + g.src + '&width=160" alt="" width="80" height="80" loading="lazy"></button>';
    }).join('');
    track.scrollLeft = 0; updCount(0);
  }
  function go(i) { var s = track.children[i]; if (s) track.scrollTo({ left: s.offsetLeft, behavior: 'smooth' }); }
  function idx() { return Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); }
  function updCount(i) {
    if (counter) counter.textContent = (i + 1) + ' / ' + current.length;
    $$('.g-th', thumbs).forEach(function (t, k) { t.classList.toggle('is-on', k === i); if (k === i && thumbs.scrollWidth > thumbs.clientWidth + 2) t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
  }
  var st; track.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(function () { updCount(idx()); }, 60); }, { passive: true });
  $('[data-g-prev]').addEventListener('click', function () { go(Math.max(0, idx() - 1)); });
  $('[data-g-next]').addEventListener('click', function () { go(Math.min(current.length - 1, idx() + 1)); });

  /* lightbox */
  var lb = $('[data-lb]'), lbImg = $('[data-lb-img]'), lbI = 0;
  function lbShow(i) { lbI = (i + current.length) % current.length; lbImg.src = current[lbI].src + '&width=2000'; lbImg.alt = current[lbI].alt; $('[data-lb-count]').textContent = (lbI + 1) + ' / ' + current.length; }
  function lbOpen(i) { lbShow(i); lb.hidden = false; document.documentElement.classList.add('lb-open'); $('[data-lb-close]').focus(); }
  function lbClose() { lb.hidden = true; document.documentElement.classList.remove('lb-open'); lbImg.classList.remove('is-zoom'); }
  lbImg.addEventListener('click', function (e) {
    var on = lbImg.classList.toggle('is-zoom');
    if (on) { var r = lbImg.getBoundingClientRect(); lbImg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; }
  });

  /* ---------- options ---------- */
  function match(o) { return V.filter(function (v) { return o.every(function (x, i) { return x == null || v.o[i] === x; }); }); }
  function current_v() { return sel.indexOf(null) > -1 ? null : match(sel)[0] || null; }
  function drawOptions() {
    D.options.forEach(function (o, i) {
      var box = $('[data-po="' + i + '"]'); if (!box) return;
      var label = $('[data-po-val="' + i + '"]'); if (label) label.textContent = sel[i] || (o.require ? 'Select ' + o.name.toLowerCase() : '');
      $$('[data-pv]', box).forEach(function (b) {
        var val = b.getAttribute('data-pv');
        var probe = sel.slice(); probe[i] = val;
        // available if any variant with the other chosen options + this value is in stock
        var ok = match(probe).some(function (v) { return v.a; });
        var on = sel[i] === val;
        b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on);
        b.classList.toggle('is-out', !ok);
        var sr = $('.sr-only', b); if (sr) sr.textContent = ok ? '' : ' (sold out)';
      });
    });
  }
  function altHint() {
    for (var i = 0; i < nOpt; i++) {
      var vals = []; V.forEach(function (v) { var p = sel.slice(); p[i] = v.o[i]; var m = match(p)[0]; if (m && m.a && vals.indexOf(v.o[i]) < 0 && v.o[i] !== sel[i]) vals.push(v.o[i]); });
      if (vals.length) return 'available in ' + vals.slice(0, 2).join(' or ');
    }
    return '';
  }
  function draw() {
    drawOptions(); drawGallery();
    var v = current_v(), any = v || match(sel)[0] || V[0];
    var price = any.p, was = any.c > any.p ? any.c : 0;
    $$('[data-p-price]').forEach(function (e) { e.textContent = money(price); });
    $$('[data-p-was]').forEach(function (e) { e.textContent = was ? money(was) : ''; e.hidden = !was; });
    $$('[data-p-save]').forEach(function (e) { e.textContent = was ? 'Save ' + Math.round((1 - price / was) * 100) + '%' : ''; e.hidden = !was; });
    var atc = $('[data-atc]'), sAtc = $('[data-s-atc]'), now = $('[data-buy-now]');
    var need = D.options.map(function (o, i) { return sel[i] == null ? o.name.toLowerCase() : null; }).filter(Boolean);
    var label;
    if (need.length) { label = 'Select ' + need.join(' & '); }
    else if (!v || !v.a) { label = 'Sold out'; }
    else { label = ADD + ' · ' + money(v.p * qty); }
    atc.querySelector('span').textContent = label;
    atc.classList.toggle('is-out', !!v && !v.a);
    if (sAtc) sAtc.textContent = need.length ? 'Select ' + need[0] : (!v || !v.a ? 'Sold out' : ADD + ' · ' + money(v.p * qty));
    now.href = v && v.a ? D.store + '/cart/' + v.id + ':' + qty : '#';
    now.classList.toggle('is-disabled', !(v && v.a));
    var stock = $('[data-stock]');
    if (stock) {
      if (need.length) { stock.innerHTML = '<i class="dot"></i>In stock: pick your ' + need.join(' & '); stock.className = 'stock'; }
      else if (v && v.a) { stock.innerHTML = '<i class="dot"></i>In stock, ready to ship'; stock.className = 'stock is-ok'; }
      else { var alt = altHint(); stock.innerHTML = '<i class="dot"></i>Sold out in this option' + (alt ? ' · ' + alt : ''); stock.className = 'stock is-out'; }
    }
    $$('[data-s-price]').forEach(function (e) { e.textContent = money(price); });
    $$('[data-s-var]').forEach(function (e) { e.textContent = sel.filter(Boolean).join(' · '); });
    var si = $('[data-s-img]'); if (si) si.src = galleryFor()[0].src + '&width=120';
    ship();
  }
  function ship() {
    var box = $('[data-ship-nudge]'); if (!box) return;
    // count the item on screen even before a size is picked, so the message matches the price shown
    var v = current_v() || match(sel)[0] || V[0];
    var total = S.subtotal() + v.p * qty, left = D.freeShip - total;
    var pc = Math.min(100, total / D.freeShip * 100);
    box.innerHTML = '<p>' + (left > 0 ? 'Add <strong>' + money(left) + '</strong> more for <strong>free U.S. shipping</strong>' : '<strong>This order ships free</strong> (U.S. orders over $' + D.freeShip + ')') + '</p><div class="nudge-bar"><span style="width:' + pc + '%"></span></div>';
  }

  /* ---------- add to cart ---------- */
  function addMain(from) {
    var v = current_v();
    if (!v) {
      var i = sel.indexOf(null), box = $('[data-po="' + i + '"]');
      if (from === 'sticky') { $('[data-buybox]').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      box.classList.remove('is-shake'); void box.offsetWidth; box.classList.add('is-shake');
      var hint = $('[data-po-hint="' + i + '"]'); if (hint) hint.hidden = false;
      return;
    }
    if (!v.a) { if (from === 'sticky') $('[data-buybox]').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    S.add(v.id, qty);
    var b = $('[data-atc]'); b.classList.add('is-added'); setTimeout(function () { b.classList.remove('is-added'); }, 1200);
    setTimeout(draw, 50);
  }

  /* ---------- frequently bought together ---------- */
  function fbt() {
    var w = $('[data-fbt]'); if (!w) return;
    var items = $$('[data-fbt-item]', w), tot = 0, was = 0, n = 0;
    items.forEach(function (it) {
      var on = $('input[type=checkbox]', it).checked, s = $('select', it);
      var id = it.getAttribute('data-main') ? (current_v() || match(sel)[0] || V[0]).id : +(s ? s.value : it.getAttribute('data-id'));
      var p = +(s ? s.selectedOptions[0].getAttribute('data-p') : it.getAttribute('data-p'));
      var c = +(s ? s.selectedOptions[0].getAttribute('data-c') : it.getAttribute('data-c')) || 0;
      if (it.getAttribute('data-main')) { var mv = current_v() || match(sel)[0] || V[0]; p = mv.p; c = mv.c; }
      it.classList.toggle('is-off', !on);
      if (on) { tot += p; was += Math.max(c, p); n++; }
    });
    $('[data-fbt-total]', w).textContent = money(tot);
    var ws = $('[data-fbt-was]', w); ws.textContent = was > tot ? money(was) : ''; ws.hidden = !(was > tot);
    $('[data-fbt-add]', w).textContent = n > 1 ? 'Add all ' + n + ' to cart' : n ? 'Add to cart' : 'Select an item';
    $('[data-fbt-add]', w).disabled = !n;
  }
  function fbtAdd() {
    var w = $('[data-fbt]'), its = $$('[data-fbt-item]', w).filter(function (it) { return $('input[type=checkbox]', it).checked; });
    // the main item needs its options first: send the shopper back to the picker before adding anything
    if (its.some(function (it) { return it.getAttribute('data-main'); }) && !(current_v() && current_v().a)) { addMain('sticky'); return; }
    its.forEach(function (it) {
      if (it.getAttribute('data-main')) { S.add(current_v().id, 1); return; }
      var s = $('select', it); S.add(+(s ? s.value : it.getAttribute('data-id')), 1);
    });
    setTimeout(draw, 50);
  }

  /* ---------- sticky bar ---------- */
  function sticky() {
    var bar = $('[data-sbar]'), anchor = $('[data-atc]'); if (!bar || !('IntersectionObserver' in window)) return;
    var foot = document.querySelector('footer');
    var seen = false, footIn = false;
    function upd() { bar.classList.toggle('is-on', seen && !footIn); }
    new IntersectionObserver(function (e) { seen = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; upd(); }).observe(anchor);
    if (foot) new IntersectionObserver(function (e) { footIn = e[0].isIntersecting; upd(); }).observe(foot);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.nodeType === 1 ? e.target : e.target.parentNode, el;
    if ((el = t.closest('[data-pv]'))) {
      var i = +el.closest('[data-po]').getAttribute('data-po'); sel[i] = el.getAttribute('data-pv');
      var h = $('[data-po-hint="' + i + '"]'); if (h) h.hidden = true;
      draw(); fbt(); return;
    }
    if ((el = t.closest('[data-g-go]'))) { go(+el.getAttribute('data-g-go')); return; }
    if ((el = t.closest('[data-zoom]'))) { lbOpen(+el.getAttribute('data-zoom')); return; }
    if ((el = t.closest('[data-lb-prev]'))) { lbShow(lbI - 1); return; }
    if ((el = t.closest('[data-lb-next]'))) { lbShow(lbI + 1); return; }
    if ((el = t.closest('[data-lb-close]')) || t === lb) { lbClose(); return; }
    if ((el = t.closest('[data-q]'))) { qty = Math.max(1, Math.min(10, qty + +el.getAttribute('data-q'))); $('[data-q-val]').textContent = qty; draw(); return; }
    if ((el = t.closest('[data-atc]'))) { addMain('main'); return; }
    if ((el = t.closest('[data-s-atc]'))) { addMain('sticky'); return; }
    if ((el = t.closest('[data-buy-now]')) && el.classList.contains('is-disabled')) { e.preventDefault(); addMain('main'); return; }
    if ((el = t.closest('[data-fbt-add]'))) { fbtAdd(); return; }
    if ((el = t.closest('[data-open-sg]'))) { e.preventDefault(); var dlg = $('[data-sg]'); if (dlg && dlg.showModal) dlg.showModal(); return; }
    if ((el = t.closest('[data-close-sg]'))) { $('[data-sg]').close(); return; }
    if ((el = t.closest('[data-share]'))) {
      var data = { title: document.title, url: location.href };
      if (navigator.share) navigator.share(data).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { el.querySelector('span').textContent = 'Link copied'; setTimeout(function () { el.querySelector('span').textContent = 'Share'; }, 1800); });
      return;
    }
    if ((el = t.closest('[data-jump]'))) { e.preventDefault(); var d = $(el.getAttribute('data-jump')); if (d) { if (d.tagName === 'DETAILS') d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    // cart interactions change the subtotal -> refresh the nudge
    if (t.closest('#cart') || t.closest('[data-add-id]') || t.closest('[data-card-add]') || t.closest('[data-size-add]')) setTimeout(ship, 60);
  });
  document.addEventListener('change', function (e) { if (e.target.closest('[data-fbt]')) fbt(); });
  document.addEventListener('keydown', function (e) {
    if (lb && !lb.hidden) { if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowLeft') lbShow(lbI - 1); if (e.key === 'ArrowRight') lbShow(lbI + 1); }
  });

  drawGallery(true); draw(); fbt(); sticky();
})();
