(() => {
  /* ---------- SVG artwork (no external images needed) ---------- */
  let uid = 0;
  const patterns = {
    zig: (c) => `<path d="M0 10 L10 0 L20 10 L30 0 L40 10" fill="none" stroke="${c}" stroke-width="3"/><path d="M0 30 L10 20 L20 30 L30 20 L40 30" fill="none" stroke="${c}" stroke-width="3"/>`,
    diamond: (c) => `<path d="M20 2 L38 20 L20 38 L2 20Z" fill="none" stroke="${c}" stroke-width="2.5"/><circle cx="20" cy="20" r="3" fill="${c}"/>`,
    dots: (c) => `<circle cx="10" cy="10" r="3" fill="${c}"/><circle cx="30" cy="30" r="3" fill="${c}"/>`,
    stripe: (c) => `<rect width="40" height="8" fill="${c}"/><rect y="20" width="40" height="3" fill="${c}"/>`,
    mud: (c) => `<path d="M8 8h8M12 4v8M28 28h8M32 24v8" stroke="${c}" stroke-width="2.5"/><circle cx="32" cy="10" r="2.5" fill="${c}"/><circle cx="10" cy="30" r="2.5" fill="${c}"/>`,
    sun: (c) => `<circle cx="20" cy="20" r="6" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M20 4v6M20 30v6M4 20h6M30 20h6" stroke="${c}" stroke-width="2.5"/>`
  };
  const objects = {
    basket: (a, b) => `<ellipse cx="200" cy="300" rx="120" ry="18" fill="rgba(0,0,0,.18)"/><path d="M95 170 Q200 120 305 170 L280 290 Q200 312 120 290Z" fill="${a}"/><path d="M100 195 Q200 160 300 195M108 225 Q200 195 292 225M114 255 Q200 228 286 255" stroke="${b}" stroke-width="10" fill="none"/><path d="M130 170 Q200 50 270 170" stroke="${a}" stroke-width="12" fill="none"/>`,
    bag: (a, b) => `<ellipse cx="200" cy="315" rx="90" ry="14" fill="rgba(0,0,0,.18)"/><path d="M130 110 h140 l14 200 h-168z" fill="${a}"/><path d="M130 110 l10-24 h120 l10 24" fill="${b}"/><rect x="150" y="170" width="100" height="70" rx="8" fill="${b}"/><circle cx="200" cy="205" r="18" fill="${a}"/>`,
    jar: (a, b) => `<ellipse cx="200" cy="300" rx="90" ry="14" fill="rgba(0,0,0,.18)"/><rect x="125" y="150" width="150" height="150" rx="26" fill="${a}"/><rect x="135" y="120" width="130" height="40" rx="10" fill="${b}"/><rect x="145" y="195" width="110" height="60" rx="8" fill="${b}" opacity=".9"/>`,
    cloth: (a, b) => `<ellipse cx="200" cy="300" rx="130" ry="16" fill="rgba(0,0,0,.18)"/><rect x="80" y="210" width="240" height="80" rx="10" fill="${a}"/><rect x="95" y="150" width="210" height="70" rx="10" fill="${b}"/><rect x="110" y="100" width="180" height="60" rx="10" fill="${a}"/><path d="M110 130h180M95 185h210M80 250h240" stroke="${b}" stroke-width="5" stroke-dasharray="10 8"/>`,
    bottle: (a, b) => `<ellipse cx="200" cy="315" rx="70" ry="12" fill="rgba(0,0,0,.18)"/><path d="M180 80h40v50q40 20 40 60v115q0 10-10 10h-100q-10 0-10-10v-115q0-40 40-60z" fill="${a}"/><rect x="176" y="64" width="48" height="24" rx="6" fill="${b}"/><rect x="152" y="200" width="96" height="70" rx="8" fill="${b}"/>`,
    frame: (a, b) => `<rect x="95" y="70" width="210" height="260" rx="6" fill="${b}"/><rect x="112" y="87" width="176" height="226" fill="${a}"/><circle cx="240" cy="140" r="24" fill="${b}"/><path d="M112 313 v-60 h24 v-40 h22 v60 h18 v-90 h26 v70 h20 v-50 h24 v30 h20 v80z" fill="${b}" opacity=".85"/>`,
    cup: (a, b) => `<ellipse cx="200" cy="300" rx="100" ry="14" fill="rgba(0,0,0,.18)"/><ellipse cx="200" cy="292" rx="110" ry="18" fill="${b}"/><path d="M130 170h140v80q0 40-40 40h-60q-40 0-40-40z" fill="${a}"/><path d="M270 190q40 0 40 30t-40 30" stroke="${a}" stroke-width="12" fill="none"/><path d="M175 140q10-20 0-40M205 140q10-20 0-40M235 140q10-20 0-40" stroke="${b}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    bar: (a, b) => `<ellipse cx="200" cy="290" rx="110" ry="14" fill="rgba(0,0,0,.18)"/><rect x="100" y="170" width="200" height="110" rx="30" fill="${a}"/><rect x="120" y="190" width="160" height="70" rx="20" fill="${b}" opacity=".35"/>`,
    coaster: (a, b) => `<ellipse cx="200" cy="300" rx="120" ry="16" fill="rgba(0,0,0,.18)"/><circle cx="170" cy="210" r="80" fill="${a}"/><circle cx="170" cy="210" r="56" fill="none" stroke="${b}" stroke-width="8" stroke-dasharray="6 8"/><circle cx="250" cy="250" r="60" fill="${b}"/><circle cx="250" cy="250" r="38" fill="none" stroke="${a}" stroke-width="6" stroke-dasharray="5 7"/>`,
    tin: (a, b) => `<ellipse cx="200" cy="305" rx="80" ry="12" fill="rgba(0,0,0,.18)"/><rect x="140" y="130" width="120" height="175" rx="12" fill="${a}"/><rect x="134" y="120" width="132" height="26" rx="8" fill="${b}"/><rect x="152" y="185" width="96" height="70" rx="6" fill="${b}"/>`,
    person: (a, b) => `<circle cx="200" cy="150" r="58" fill="${a}"/><path d="M150 120 q50-70 100 0" fill="${b}"/><path d="M90 400 q0-150 110-150 q110 0 110 150z" fill="${a}"/><path d="M110 330 q90-40 180 0" stroke="${b}" stroke-width="10" fill="none"/>`,
    none: () => ''
  };

  function art({ bg, pat = 'dots', pc = 'rgba(255,255,255,.18)', obj = 'none', a = '#fff', b = '#1a1410', w = 400, h = 400 }) {
    const id = 'p' + (++uid);
    const scale = h / 400;
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse">${patterns[pat](pc)}</pattern></defs>
      <rect width="${w}" height="${h}" fill="${bg}"/><rect width="${w}" height="${h}" fill="url(#${id})"/>
      <g transform="translate(${(w - 400 * scale) / 2} 0) scale(${scale})">${objects[obj](a, b)}</g></svg>`;
  }

  /* ---------- Data ---------- */
  const products = [
    { id: 'basket', name: 'Bolga Market Basket', origin: 'Ghana', price: 64, cat: 'home', tag: 'New', rating: '4.9 (212)', art: { bg: '#e0a63a', pat: 'zig', obj: 'basket', a: '#c4572e', b: '#1f4d3a' } },
    { id: 'coffee', name: 'Yirgacheffe Coffee, 250g', origin: 'Ethiopia', price: 16, cat: 'pantry', tag: 'Bestseller', rating: '5.0 (488)', art: { bg: '#1f4d3a', pat: 'dots', obj: 'bag', a: '#f4ece0', b: '#c4572e' } },
    { id: 'shea', name: 'Raw Shea Butter, 200ml', origin: 'Burkina Faso', price: 19, cat: 'beauty', rating: '4.8 (301)', art: { bg: '#f4ece0', pat: 'sun', pc: 'rgba(196,87,46,.18)', obj: 'jar', a: '#e0a63a', b: '#1a1410' } },
    { id: 'mud', name: 'Mudcloth Throw', origin: 'Mali', price: 89, cat: 'home', tag: 'Handmade', rating: '4.9 (96)', art: { bg: '#3b2a20', pat: 'mud', pc: 'rgba(244,236,224,.35)', obj: 'cloth', a: '#f4ece0', b: '#1a1410' } },
    { id: 'rooibos', name: 'Rooibos Loose Leaf', origin: 'South Africa', price: 12, cat: 'pantry', rating: '4.8 (174)', art: { bg: '#c4572e', pat: 'diamond', obj: 'tin', a: '#e0a63a', b: '#1a1410' } },
    { id: 'argan', name: 'Pure Argan Oil, 50ml', origin: 'Morocco', price: 24, cat: 'beauty', tag: 'Organic', rating: '4.9 (233)', art: { bg: '#e7c9a0', pat: 'diamond', pc: 'rgba(31,77,58,.18)', obj: 'bottle', a: '#1f4d3a', b: '#e0a63a' } },
    { id: 'kitenge', name: 'Kitenge Cushion Cover', origin: 'Tanzania', price: 34, cat: 'home', rating: '4.7 (88)', art: { bg: '#2b5d8a', pat: 'stripe', pc: 'rgba(224,166,58,.35)', obj: 'cloth', a: '#e0a63a', b: '#c4572e' } },
    { id: 'print', name: 'Lagos Skyline Print, A3', origin: 'Nigeria', price: 42, cat: 'art', tag: 'Limited', rating: '5.0 (57)', art: { bg: '#f4ece0', pat: 'dots', pc: 'rgba(26,20,16,.12)', obj: 'frame', a: '#e0a63a', b: '#1a1410' } }
  ];
  const upsells = [
    { id: 'bissap', name: 'Hibiscus (Bissap) Tea', origin: 'Senegal', price: 9, why: 'Loved with coffee orders', art: { bg: '#8c1c3a', pat: 'dots', obj: 'tin', a: '#e0a63a', b: '#f4ece0' } },
    { id: 'soap', name: 'African Black Soap', origin: 'Ghana', price: 8, why: 'Pairs with shea butter', art: { bg: '#e0a63a', pat: 'zig', obj: 'bar', a: '#2a211b', b: '#f4ece0' } },
    { id: 'coasters', name: 'Woven Coasters, set of 4', origin: 'Kenya', price: 18, why: 'Completes the table', art: { bg: '#1f4d3a', pat: 'sun', obj: 'coaster', a: '#e0a63a', b: '#c4572e' } },
    { id: 'berbere', name: 'Berbere Spice Blend', origin: 'Ethiopia', price: 7, why: 'Under €10 add-on', art: { bg: '#c4572e', pat: 'diamond', obj: 'jar', a: '#8c1c3a', b: '#f4ece0' } },
    { id: 'cup', name: 'Clay Coffee Cup (Sini)', origin: 'Ethiopia', price: 14, why: 'For the coffee ceremony', art: { bg: '#f4ece0', pat: 'mud', pc: 'rgba(196,87,46,.25)', obj: 'cup', a: '#c4572e', b: '#1a1410' } }
  ];
  const all = [...products, ...upsells];
  const byId = Object.fromEntries(all.map(p => [p.id, p]));

  const regions = [
    { name: 'West Africa', n: 'Ghana · Nigeria · Senegal', art: { bg: '#c4572e', pat: 'zig', pc: 'rgba(224,166,58,.5)' } },
    { name: 'East Africa', n: 'Ethiopia · Kenya · Tanzania', art: { bg: '#1f4d3a', pat: 'diamond', pc: 'rgba(224,166,58,.45)' } },
    { name: 'North Africa', n: 'Morocco · Egypt · Tunisia', art: { bg: '#2b5d8a', pat: 'sun', pc: 'rgba(244,236,224,.35)' } },
    { name: 'Southern Africa', n: 'South Africa · Namibia', art: { bg: '#8c1c3a', pat: 'stripe', pc: 'rgba(224,166,58,.4)' } },
    { name: 'Central Africa', n: 'Cameroon · DR Congo', art: { bg: '#3b2a20', pat: 'mud', pc: 'rgba(244,236,224,.4)' } }
  ];
  const stories = [
    { tag: 'Ritual', title: 'The Ethiopian coffee ceremony, explained in 5 minutes', p: 'Why three rounds, why frankincense, and how to host one at home in Rotterdam.', art: { bg: '#1f4d3a', pat: 'dots', obj: 'cup', a: '#e0a63a', b: '#f4ece0', w: 560, h: 385 } },
    { tag: 'Makers', title: 'Inside a Bamako mudcloth studio', p: 'Fermented mud, river leaves and six weeks of patience.', art: { bg: '#3b2a20', pat: 'mud', pc: 'rgba(244,236,224,.35)', obj: 'cloth', a: '#f4ece0', b: '#1a1410', w: 560, h: 385 } },
    { tag: 'Recipe', title: 'Jollof for twelve (no arguments)', p: 'A party-sized recipe with a smoky finish.', art: { bg: '#c4572e', pat: 'sun', obj: 'jar', a: '#e0a63a', b: '#1a1410', w: 560, h: 385 } }
  ];

  /* ---------- i18n ---------- */
  const dict = {
    nl: {
      announce: 'Gratis bezorging in heel Nederland vanaf €60', nav_shop: 'Shop', nav_regions: 'Regio\'s', nav_makers: 'Onze makers', nav_stories: 'Verhalen', nav_visit: 'Bezoek ons',
      hero_kicker: 'Rotterdam · 54 landen · één thuis', hero_title: 'Het hele continent, <em>één deur</em> verderop.', hero_sub: 'Zorgvuldig gekozen producten, smaken en verhalen van makers uit heel Afrika, met zorg verstuurd vanuit onze studio in Rotterdam.',
      hero_cta1: 'Bekijk de collectie', hero_cta2: 'Ontmoet de makers', stat1: 'landen waar we inkopen', stat2: 'onafhankelijke makers', stat3: 'van onze community', hero_badge: 'Nieuw: Bolga-manden uit Ghana',
      regions_kicker: 'Ontdek', regions_title: 'Shop per regio', shop_kicker: 'Meest geliefd', shop_title: 'Bestsellers', f_all: 'Alles', f_home: 'Wonen', f_pantry: 'Voorraadkast', f_beauty: 'Verzorging', f_art: 'Kunst',
      maker_kicker: 'Maker in de spotlight', maker_title: 'Akosua\'s manden kosten drie dagen. Dat is precies het punt.', maker_p: 'In Bolgatanga, Noord-Ghana, verven en vlechten Akosua en haar weefgroep olifantsgras met de hand. Elke mand betaalt hen vooraf een eerlijke prijs, en 5% gaat naar de weefschool in het dorp.',
      fact1: 'om één mand te weven', fact2: 'vrouwen in de groep', fact3: 'terug naar de school', maker_cta: 'Shop Akosua\'s manden',
      t1_h: 'Eerlijk vanaf stap één', t1_p: 'We betalen makers vooraf en vermelden wie elk stuk maakte.', t2_h: 'Snel vanuit Rotterdam', t2_p: 'Voor 15:00 besteld, dezelfde dag verzonden in NL en de EU.', t3_h: '30 dagen retour', t3_p: 'Niet helemaal goed? Gratis terugsturen, zonder vragen.', t4_h: 'Klaar als cadeau', t4_p: 'Voeg kente-lint inpak en een handgeschreven kaartje toe.',
      stories_kicker: 'Het journaal', stories_title: 'Verhalen van het continent', visit_kicker: 'Kom langs', visit_title: 'Onze studio in Rotterdam & maandelijkse markt', visit_p: 'Proef Ethiopische koffie, ontmoet makers en bekijk de hele collectie. Elke eerste zaterdag houden we een buurtmarkt met eten, muziek en workshops.',
      ev1: 'Nieuwjaarsmarkt', ev2: 'Workshop koffieceremonie', ev3: 'Avond van textielverhalen', hours: 'Wo–za · 11:00–18:00',
      news_title: 'Krijg 10% korting op je eerste bestelling', news_p: 'Eén brief per maand: nieuwe makers, marktdata en recepten van thuis.', news_btn: 'Doe mee', foot_note: 'Producten, smaken en verhalen van het hele continent. Trots gevestigd in Rotterdam.', foot_help: 'Hulp', foot_follow: 'Volg ons',
      cart_title: 'Je mand', empty: 'Je mand wacht op iets moois.', upsell_title: 'Past perfect bij', gift_h: 'Inpakken met kente-lint', gift_p: 'Met de hand ingepakt met kaartje · €4', subtotal: 'Subtotaal', delivery: 'Bezorging', checkout: 'Veilig afrekenen', gift_tier: '€30 · gratis sample', ship_tier: '€60 · gratis bezorging',
      items: 'artikelen', item: 'artikel', add: 'In mand', added: 'toegevoegd aan je mand', free: 'Gratis',
      ship_left: (x) => `Nog <b>${x}</b> tot gratis bezorging`, ship_gift: (x) => `Nog <b>${x}</b> tot een gratis sample`, ship_done: '🎉 Je hebt <b>gratis bezorging</b> en een gratis sample!', eta: (d) => `Bestel binnen ${d} en het wordt vandaag verzonden`
    },
    fr: {
      announce: 'Livraison offerte aux Pays-Bas dès 60 €', nav_shop: 'Boutique', nav_regions: 'Régions', nav_makers: 'Nos artisans', nav_stories: 'Récits', nav_visit: 'Nous rendre visite',
      hero_kicker: 'Rotterdam · 54 pays · une maison', hero_title: 'Tout le continent, <em>à votre porte</em>.', hero_sub: 'Des objets, saveurs et histoires choisis auprès d\'artisans de toute l\'Afrique, expédiés avec soin depuis notre studio de Rotterdam.',
      hero_cta1: 'Découvrir la collection', hero_cta2: 'Rencontrer les artisans', stat1: 'pays d\'origine', stat2: 'artisans indépendants', stat3: 'de notre communauté', hero_badge: 'Nouveau : paniers Bolga du Ghana',
      regions_kicker: 'Explorer', regions_title: 'Acheter par région', shop_kicker: 'Les plus aimés', shop_title: 'Meilleures ventes', f_all: 'Tout', f_home: 'Maison', f_pantry: 'Épicerie', f_beauty: 'Beauté', f_art: 'Art',
      maker_kicker: 'Artisane à l\'honneur', maker_title: 'Les paniers d\'Akosua prennent trois jours. C\'est tout l\'intérêt.', maker_p: 'À Bolgatanga, au nord du Ghana, Akosua et son groupe teignent et tressent l\'herbe à éléphant à la main. Chaque panier leur assure un prix juste payé d\'avance, et 5 % reviennent à l\'école de tissage du village.',
      fact1: 'pour tisser un panier', fact2: 'femmes dans le groupe', fact3: 'reversés à l\'école', maker_cta: 'Voir les paniers d\'Akosua',
      t1_h: 'Équitable dès le départ', t1_p: 'Nous payons les artisans d\'avance et nommons l\'auteur de chaque pièce.', t2_h: 'Rapide depuis Rotterdam', t2_p: 'Commandé avant 15h, expédié le jour même aux Pays-Bas et dans l\'UE.', t3_h: 'Retours sous 30 jours', t3_p: 'Pas tout à fait ça ? Retour gratuit, sans question.', t4_h: 'Prêt à offrir', t4_p: 'Ajoutez un emballage ruban kente et un mot manuscrit.',
      stories_kicker: 'Le journal', stories_title: 'Récits du continent', visit_kicker: 'Passez nous voir', visit_title: 'Notre studio de Rotterdam & marché mensuel', visit_p: 'Goûtez le café éthiopien, rencontrez des artisans et parcourez toute la collection. Chaque premier samedi, marché communautaire avec cuisine, musique et ateliers.',
      ev1: 'Marché du Nouvel An', ev2: 'Atelier cérémonie du café', ev3: 'Soirée récits textiles', hours: 'Mer–sam · 11h–18h',
      news_title: '10 % offerts sur votre première commande', news_p: 'Une lettre par mois : nouveaux artisans, dates de marché et recettes de chez nous.', news_btn: 'Rejoindre le cercle', foot_note: 'Objets, saveurs et récits de tout le continent. Fièrement basés à Rotterdam.', foot_help: 'Aide', foot_follow: 'Suivre',
      cart_title: 'Votre panier', empty: 'Votre panier attend quelque chose de beau.', upsell_title: 'Se marie parfaitement avec', gift_h: 'Emballage ruban kente', gift_p: 'Emballé à la main avec une carte · 4 €', subtotal: 'Sous-total', delivery: 'Livraison', checkout: 'Paiement sécurisé', gift_tier: '30 € · échantillon offert', ship_tier: '60 € · livraison offerte',
      items: 'articles', item: 'article', add: 'Ajouter', added: 'ajouté au panier', free: 'Offerte',
      ship_left: (x) => `Plus que <b>${x}</b> pour la livraison offerte`, ship_gift: (x) => `Plus que <b>${x}</b> pour un échantillon offert`, ship_done: '🎉 <b>Livraison offerte</b> et échantillon débloqués !', eta: (d) => `Commandez dans ${d} pour une expédition aujourd'hui`
    }
  };
  const en = {
    items: 'items', item: 'item', add: 'Add to basket', added: 'added to your basket', free: 'Free',
    ship_left: (x) => `You're <b>${x}</b> away from free delivery`, ship_gift: (x) => `<b>${x}</b> more for a free tasting sample`, ship_done: '🎉 You\'ve unlocked <b>free delivery</b> and a free sample!', eta: (d) => `Order within ${d} and it ships today`
  };
  // capture English defaults from the page
  document.querySelectorAll('[data-i18n]').forEach(el => { en[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { en[el.dataset.i18nHtml] = el.innerHTML; });
  dict.en = en;
  let lang = 'en';
  const t = (k) => (dict[lang][k] ?? en[k]);

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('.lang__btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === l));
    document.querySelectorAll('.js-add-label').forEach(el => { el.textContent = t('add'); });
    render();
  }
  document.querySelectorAll('.lang__btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------- Render static grids ---------- */
  const $ = (s) => document.querySelector(s);
  const euro = (n) => '€' + n.toFixed(2);

  $('#heroA').innerHTML = art({ bg: '#e0a63a', pat: 'zig', pc: 'rgba(196,87,46,.35)', obj: 'basket', a: '#c4572e', b: '#1f4d3a', w: 400, h: 520 });
  $('#heroB').innerHTML = art({ bg: '#1f4d3a', pat: 'dots', pc: 'rgba(224,166,58,.35)', obj: 'cup', a: '#e0a63a', b: '#f4ece0' });
  $('#heroC').innerHTML = art({ bg: '#3b2a20', pat: 'mud', pc: 'rgba(244,236,224,.35)', obj: 'cloth', a: '#f4ece0', b: '#c4572e' });
  $('#makerArt').innerHTML = art({ bg: '#c4572e', pat: 'zig', pc: 'rgba(224,166,58,.45)', obj: 'person', a: '#3b2a20', b: '#e0a63a', w: 400, h: 500 });

  $('#regionsGrid').innerHTML = regions.map(r => `
    <a href="#shop" class="region reveal">${art({ ...r.art, w: 300, h: 400 })}
      <div class="region__label"><strong>${r.name}</strong><small>${r.n}</small></div></a>`).join('');

  $('#products').innerHTML = products.map(p => `
    <article class="product reveal" data-cat="${p.cat}">
      <div class="product__media">${art(p.art)}
        ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ''}
        <button class="btn btn--primary btn--block product__quick" data-add="${p.id}"><span class="js-add-label">Add to basket</span></button>
      </div>
      <div class="product__body">
        <span class="product__origin">${p.origin}</span>
        <h3 class="product__name">${p.name}</h3>
        <div class="product__row">
          <div><div class="product__price">${euro(p.price)}</div><div class="product__rating">★ ${p.rating}</div></div>
          <button class="add-mini" data-add="${p.id}" aria-label="Add ${p.name}">+</button>
        </div>
      </div>
    </article>`).join('');

  $('#storiesGrid').innerHTML = stories.map(s => `
    <a href="#stories" class="story reveal"><div class="story__media">${art(s.art)}</div>
      <div class="story__body"><small>${s.tag}</small><h3>${s.title}</h3><p>${s.p}</p></div></a>`).join('');

  /* Filters */
  document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.toggle('is-active', b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll('.product').forEach(card => card.classList.toggle('is-hidden', f !== 'all' && card.dataset.cat !== f));
  }));

  /* ---------- Cart ---------- */
  const GIFT_AT = 30, FREE_AT = 60, SHIP = 4.95, WRAP = 4;
  let cart = JSON.parse(localStorage.getItem('aa_cart') || '[]');
  const giftWrap = $('#giftWrap');
  giftWrap.checked = localStorage.getItem('aa_wrap') === '1';

  const drawer = $('#drawer'), overlay = $('#overlay');
  function openCart() { drawer.classList.add('is-open'); overlay.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); }
  function closeCart() { drawer.classList.remove('is-open'); overlay.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  $('#emptyShop').addEventListener('click', () => { closeCart(); location.hash = 'shop'; });

  function add(id) {
    const line = cart.find(l => l.id === id);
    line ? line.qty++ : cart.push({ id, qty: 1 });
    save(); render();
    const btn = $('#cartOpen'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    toast(`${byId[id].name} ${t('added')}`);
  }
  function setQty(id, d) {
    const line = cart.find(l => l.id === id); if (!line) return;
    line.qty += d; if (line.qty <= 0) cart = cart.filter(l => l.id !== id);
    save(); render();
  }
  function save() { localStorage.setItem('aa_cart', JSON.stringify(cart)); localStorage.setItem('aa_wrap', giftWrap.checked ? '1' : '0'); }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]');
    if (a) { add(a.dataset.add); if (a.dataset.open !== 'no' && !drawer.classList.contains('is-open')) openCart(); }
    const q = e.target.closest('[data-qty]');
    if (q) setQty(q.dataset.id, +q.dataset.qty);
  });
  giftWrap.addEventListener('change', () => { save(); render(); });

  function render() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    const sub = cart.reduce((s, l) => s + byId[l.id].price * l.qty, 0);
    const wrap = giftWrap.checked && count ? WRAP : 0;
    const ship = count === 0 ? 0 : (sub >= FREE_AT ? 0 : SHIP);

    $('#cartCount').textContent = count;
    $('#drawerCount').textContent = `${count} ${count === 1 ? t('item') : t('items')}`;
    $('#subtotal').textContent = euro(sub + wrap);
    $('#delivery').textContent = count === 0 ? '—' : (ship === 0 ? t('free') : euro(ship));
    $('#total').textContent = euro(sub + wrap + ship);

    // progress
    const pct = Math.min(100, sub / FREE_AT * 100);
    $('#shipFill').style.width = pct + '%';
    document.querySelector('.ship__mark').classList.toggle('is-hit', sub >= GIFT_AT);
    $('#shipText').innerHTML = sub >= FREE_AT ? t('ship_done') : sub >= GIFT_AT ? t('ship_left')(euro(FREE_AT - sub)) : sub === 0 ? t('ship_left')(euro(FREE_AT)) : t('ship_gift')(euro(GIFT_AT - sub));

    // lines
    $('#lines').innerHTML = cart.map(l => {
      const p = byId[l.id];
      return `<li class="line"><div class="line__img">${art(p.art)}</div>
        <div><div class="line__name">${p.name}</div><div class="line__meta">${p.origin} · ${euro(p.price)}</div>
          <div class="qty"><button data-qty="-1" data-id="${p.id}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-qty="1" data-id="${p.id}" aria-label="Increase">+</button></div></div>
        <div class="line__right"><span class="line__price">${euro(p.price * l.qty)}</span><button class="line__remove" data-qty="-${l.qty}" data-id="${p.id}">Remove</button></div></li>`;
    }).join('');
    $('#empty').classList.toggle('is-show', count === 0);

    // smart upsells: hide what's in cart, put the most relevant first
    const inCart = new Set(cart.map(l => l.id));
    const pairs = { coffee: ['cup', 'bissap'], shea: ['soap'], argan: ['soap'], basket: ['coasters'], mud: ['coasters'], kitenge: ['coasters'], rooibos: ['bissap'] };
    const boosted = new Set([...inCart].flatMap(id => pairs[id] || []));
    const list = [...upsells, ...products.filter(p => p.price < 25)]
      .filter(p => !inCart.has(p.id))
      .sort((a, b) => boosted.has(b.id) - boosted.has(a.id))
      .slice(0, 6);
    $('#upsellTrack').innerHTML = list.map(p => `
      <div class="up"><div class="up__img">${art(p.art)}</div><div class="up__body">
        <div class="up__name">${p.name}</div><div class="up__why">${boosted.has(p.id) ? '★ ' : ''}${p.why || p.origin}</div>
        <div class="up__row"><strong>${euro(p.price)}</strong><button class="up__add" data-add="${p.id}" data-open="no">+ ${lang === 'en' ? 'Add' : t('add')}</button></div></div></div>`).join('');
    $('#upsell').style.display = list.length ? '' : 'none';
    tickEta();
  }
  $('#upPrev').addEventListener('click', () => $('#upsellTrack').scrollBy({ left: -162, behavior: 'smooth' }));
  $('#upNext').addEventListener('click', () => $('#upsellTrack').scrollBy({ left: 162, behavior: 'smooth' }));

  function tickEta() {
    const now = new Date(), cut = new Date(); cut.setHours(15, 0, 0, 0);
    const el = $('#eta');
    if (now >= cut || now.getDay() === 0) { el.textContent = ''; return; }
    const m = Math.floor((cut - now) / 60000);
    el.textContent = '🚚 ' + t('eta')(`${Math.floor(m / 60)}h ${m % 60}m`);
  }
  setInterval(tickEta, 30000);

  $('#checkout').addEventListener('click', () => toast(cart.length ? 'Checkout runs on WooCommerce with iDEAL, cards & Klarna' : t('empty')));

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('is-show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-show'), 2400); }

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); toast('Welcome to the circle! Your 10% code is on its way.'); });

  /* ---------- Header + menu ---------- */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
  $('#burger').addEventListener('click', () => $('#nav').classList.toggle('is-open'));
  document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('is-open')));

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in'); io.unobserve(en.target);
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count, start = performance.now();
    const step = (now) => { const k = Math.min(1, (now - start) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + (k === 1 && end > 100 ? '+' : ''); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });

  render();
})();
