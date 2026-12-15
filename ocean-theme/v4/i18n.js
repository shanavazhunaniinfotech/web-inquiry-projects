/* =========================================================
   LAGOON — language switcher (demo)
   Translates the store's interface text into French or German.
   Each line is [English, French, German]. Product names stay in English.
   The choice is saved, so it stays when the visitor moves between pages.
   ========================================================= */
(function () {
  'use strict';
  var T = [
    /* announcement + header */
    ['Skip to content', 'Aller au contenu', 'Zum Inhalt springen'],
    ['Solid 14k gold · Hallmarked', 'Or massif 14k · Poinçonné', 'Massives 14-Karat-Gold · Punziert'],
    ['Free express shipping on orders over', 'Livraison express offerte dès', 'Kostenloser Expressversand ab'],
    ['Free engraving on every ring and pendant', 'Gravure offerte sur chaque bague et pendentif', 'Gratis-Gravur auf jedem Ring und Anhänger'],
    ['Free resizing within 60 days', 'Mise à taille offerte sous 60 jours', 'Kostenlose Größenänderung innerhalb von 60 Tagen'],
    ['Free express shipping on orders over $100.00', 'Livraison express offerte dès 100,00 $', 'Kostenloser Expressversand ab 100,00 $'],
    ['Track order', 'Suivre ma commande', 'Bestellung verfolgen'],
    ['Help', 'Aide', 'Hilfe'],
    ['Shop', 'Boutique', 'Shop'],
    ['Rings', 'Bagues', 'Ringe'],
    ['All rings', 'Toutes les bagues', 'Alle Ringe'],
    ['Engagement rings', 'Bagues de fiançailles', 'Verlobungsringe'],
    ['Stacking rings', 'Bagues à empiler', 'Stapelringe'],
    ['New', 'Nouveau', 'Neu'],
    ['Wedding bands', 'Alliances', 'Eheringe'],
    ['Ring size guide', 'Guide des tailles de bague', 'Ringgrößen-Ratgeber'],
    ['Necklaces & more', 'Colliers et plus', 'Ketten und mehr'],
    ['Necklaces', 'Colliers', 'Ketten'],
    ['Earrings', 'Boucles d’oreilles', 'Ohrringe'],
    ['Bracelets', 'Bracelets', 'Armbänder'],
    ['Bridal', 'Mariage', 'Hochzeit'],
    ['Featured', 'À la une', 'Empfohlen'],
    ['New arrivals', 'Nouveautés', 'Neuheiten'],
    ['Gifts under', 'Cadeaux à moins de', 'Geschenke unter'],
    ['Build a stack', 'Composer un ensemble', 'Set zusammenstellen'],
    ['Gift cards', 'Cartes cadeaux', 'Geschenkkarten'],
    ['Shop all collections', 'Voir toutes les collections', 'Alle Kollektionen ansehen'],
    ['Three steps', 'Trois étapes', 'Drei Schritte'],
    ['Collections', 'Collections', 'Kollektionen'],
    ['About', 'À propos', 'Über uns'],
    ['Journal', 'Journal', 'Journal'],
    ['Search', 'Rechercher', 'Suche'],
    ['Bag', 'Panier', 'Tasche'],
    ['Account', 'Compte', 'Konto'],
    /* hero */
    ['New season · The Gold Edit', 'Nouvelle saison · L’édition Or', 'Neue Saison · Die Gold-Edition'],
    ['Gold that', 'L’or qui', 'Gold, das sich'],
    ['moves', 'bouge', 'mit dir'],
    ['with you.', 'avec vous.', 'bewegt.'],
    ['Chains, pendants and hoops in recycled 14k gold, made to be layered and worn every single day.', 'Chaînes, pendentifs et créoles en or recyclé 14k, faits pour être superposés et portés chaque jour.', 'Ketten, Anhänger und Creolen aus recyceltem 14-Karat-Gold, gemacht zum Kombinieren und für jeden Tag.'],
    ['Shop necklaces', 'Voir les colliers', 'Ketten ansehen'],
    ['Best seller', 'Meilleure vente', 'Bestseller'],
    ['Pearls,', 'Des perles,', 'Perlen,'],
    ['quietly', 'discrètement', 'leise'],
    ['modern.', 'modernes.', 'modern.'],
    ['Baroque freshwater pearls on fine gold chains. No two are the same, so yours is one of a kind.', 'Perles baroques d’eau douce sur de fines chaînes en or. Aucune n’est identique : la vôtre est unique.', 'Barocke Süßwasserperlen an feinen Goldketten. Keine gleicht der anderen, deine ist ein Unikat.'],
    ['Shop pearls', 'Voir les perles', 'Perlen ansehen'],
    ['Bridal · Free engraving', 'Mariage · Gravure offerte', 'Hochzeit · Gratis-Gravur'],
    ['Rings for', 'Des bagues pour', 'Ringe für'],
    ['every', 'chaque', 'jedes'],
    ['chapter.', 'chapitre.', 'Kapitel.'],
    ['Solitaires, stacking bands and wedding rings, with free engraving and resizing within 60 days.', 'Solitaires, bagues à empiler et alliances, avec gravure offerte et mise à taille sous 60 jours.', 'Solitäre, Stapelringe und Eheringe, mit Gratis-Gravur und Größenänderung innerhalb von 60 Tagen.'],
    ['Shop bridal', 'Voir le mariage', 'Hochzeit ansehen'],
    ['Featured piece', 'Pièce à la une', 'Ausgewähltes Stück'],
    /* marquee */
    ['Recycled 14k & 18k gold', 'Or recyclé 14k et 18k', 'Recyceltes 14- und 18-Karat-Gold'],
    ['Conflict-free stones', 'Pierres sans conflit', 'Konfliktfreie Steine'],
    ['Lifetime polishing', 'Polissage à vie', 'Lebenslange Politur'],
    ['Hallmarked', 'Poinçonné', 'Punziert'],
    ['Gift-boxed as standard', 'Écrin cadeau inclus', 'Geschenkbox inklusive'],
    /* categories */
    ['Shop by category', 'Par catégorie', 'Nach Kategorie'],
    ['Find your', 'Trouvez votre', 'Finde dein'],
    ['next favourite.', 'prochain coup de cœur.', 'nächstes Lieblingsstück.'],
    ['Six collections, all in recycled gold. Start anywhere: everything is designed to be worn together.', 'Six collections, toutes en or recyclé. Commencez où vous voulez : tout se porte ensemble.', 'Sechs Kollektionen, alle aus recyceltem Gold. Fang irgendwo an: alles passt zusammen.'],
    ['5 pieces', '5 pièces', '5 Stücke'], ['7 pieces', '7 pièces', '7 Stücke'], ['3 pieces', '3 pièces', '3 Stücke'], ['2 pieces', '2 pièces', '2 Stücke'], ['8 pieces', '8 pièces', '8 Stücke'],
    ['Gifts under $250', 'Cadeaux à moins de 250 $', 'Geschenke unter 250 $'],
    /* best sellers + cards */
    ['Best sellers', 'Meilleures ventes', 'Bestseller'],
    ['Pieces you’ll never take off.', 'Des pièces que vous ne quitterez plus.', 'Stücke, die du nie mehr ablegst.'],
    ['All', 'Tout', 'Alle'],
    ['Video', 'Vidéo', 'Video'],
    ['Length', 'Longueur', 'Länge'],
    ['Size', 'Taille', 'Größe'],
    ['Carat', 'Carat', 'Karat'],
    ['Add to bag', 'Ajouter au panier', 'In die Tasche'],
    ['Added', 'Ajouté', 'Hinzugefügt'],
    ['Sale', 'Promo', 'Sale'],
    ['Sold out', 'Épuisé', 'Ausverkauft'],
    ['Unavailable', 'Indisponible', 'Nicht verfügbar'],
    ['Small', 'Petit', 'Klein'],
    ['Medium', 'Moyen', 'Mittel'],
    ['Yellow Gold', 'Or jaune', 'Gelbgold'], ['White Gold', 'Or blanc', 'Weißgold'], ['Rose Gold', 'Or rose', 'Roségold'],
    ['yellow gold', 'or jaune', 'Gelbgold'], ['white gold', 'or blanc', 'Weißgold'], ['rose gold', 'or rose', 'Roségold'],
    ['14k yellow gold', 'or jaune 14k', '14-Karat-Gelbgold'], ['14k white gold', 'or blanc 14k', '14-Karat-Weißgold'], ['14k rose gold', 'or rose 14k', '14-Karat-Roségold'],
    ['View all jewellery', 'Voir tous les bijoux', 'Allen Schmuck ansehen'],
    ['· 16 pieces', '· 16 pièces', '· 16 Stücke'],
    /* story */
    ['Our story', 'Notre histoire', 'Unsere Geschichte'],
    ['Made to', 'Faits pour', 'Gemacht, um'],
    ['last.', 'durer.', 'zu bleiben.'],
    ['Fine jewellery made in small batches, from recycled gold and stones we can trace.', 'Des bijoux fins fabriqués en petites séries, avec de l’or recyclé et des pierres traçables.', 'Feinschmuck in kleinen Serien, aus recyceltem Gold und rückverfolgbaren Steinen.'],
    ['Recycled gold', 'Or recyclé', 'Recyceltes Gold'],
    ['14k and 18k, hallmarked.', '14k et 18k, poinçonné.', '14 und 18 Karat, punziert.'],
    ['Lab-grown or traceable.', 'De laboratoire ou traçables.', 'Laborgezüchtet oder rückverfolgbar.'],
    ['Lifetime care', 'Entretien à vie', 'Lebenslange Pflege'],
    ['Free polishing, forever.', 'Polissage offert, pour toujours.', 'Kostenlose Politur, für immer.'],
    ['Read our story', 'Lire notre histoire', 'Unsere Geschichte lesen'],
    ['Visit the journal', 'Voir le journal', 'Zum Journal'],
    ['recycled', 'recyclé', 'recycelt'],
    ['gold.', 'or.', 'Gold.'],
    ['hallmark on every piece', 'poinçon sur chaque pièce', 'Punze auf jedem Stück'],
    /* shop the look */
    ['3 pieces in this look', '3 pièces dans ce look', '3 Stücke in diesem Look'],
    ['Shop the look', 'Shopper le look', 'Den Look shoppen'],
    ['The three-', 'La superposition', 'Der Drei-'],
    ['length layer.', 'en trois longueurs.', 'Längen-Look.'],
    ['A short, a middle and a long chain. Tap a number on the photo to find each piece, or add the whole layer.', 'Une chaîne courte, une moyenne et une longue. Touchez un numéro sur la photo pour trouver chaque pièce, ou ajoutez tout le look.', 'Eine kurze, eine mittlere und eine lange Kette. Tippe auf eine Zahl im Foto, um jedes Stück zu finden, oder nimm den ganzen Look.'],
    ['14k Yellow gold · 40 cm', 'Or jaune 14k · 40 cm', '14-Karat-Gelbgold · 40 cm'],
    ['14k Yellow gold · 42 cm', 'Or jaune 14k · 42 cm', '14-Karat-Gelbgold · 42 cm'],
    ['14k Yellow gold · 50 cm', 'Or jaune 14k · 50 cm', '14-Karat-Gelbgold · 50 cm'],
    ['Complete look', 'Look complet', 'Kompletter Look'],
    ['Add all 3 to bag', 'Ajouter les 3 au panier', 'Alle 3 in die Tasche'],
    /* featured product + quick view */
    ['In stock, ready to ship', 'En stock, prêt à expédier', 'Auf Lager, versandbereit'],
    ['Metal:', 'Métal :', 'Metall:'],
    ['Length:', 'Longueur :', 'Länge:'],
    ['Ring size:', 'Taille de bague :', 'Ringgröße:'],
    ['Size guide', 'Guide des tailles', 'Größentabelle'],
    ['Add to bag ·', 'Ajouter au panier ·', 'In die Tasche ·'],
    ['Free shipping', 'Livraison offerte', 'Kostenloser Versand'],
    ['On orders over', 'Dès', 'Ab'],
    ['60-day returns', 'Retours sous 60 jours', '60 Tage Rückgabe'],
    ['Free resizing too', 'Mise à taille offerte', 'Größenänderung inklusive'],
    ['Recycled 14k gold', 'Or recyclé 14k', 'Recyceltes 14-Karat-Gold'],
    ['Hallmarked 585', 'Poinçon 585', 'Punze 585'],
    ['Order today, ships in 2 working days', 'Commandez aujourd’hui, expédié sous 2 jours ouvrés', 'Heute bestellen, Versand in 2 Werktagen'],
    ['View full details', 'Voir tous les détails', 'Alle Details ansehen'],
    ['Tax included. Shipping calculated at checkout.', 'Taxes incluses. Livraison calculée au paiement.', 'Inkl. MwSt. Versand wird an der Kasse berechnet.'],
    /* promise */
    ['The Lagoon promise', 'La promesse Lagoon', 'Das Lagoon-Versprechen'],
    ['Fine jewellery.', 'Bijoux fins.', 'Feinschmuck.'],
    ['Fair prices.', 'Prix justes.', 'Faire Preise.'],
    ['What comes with every piece, whether it’s a', 'Ce qui accompagne chaque pièce, qu’il s’agisse d’une chaîne à', 'Das gehört zu jedem Stück, ob Kette für'],
    ['chain or a diamond solitaire.', 'ou d’un solitaire en diamant.', 'oder Diamant-Solitär.'],
    ['% recycled gold', '% d’or recyclé', '% recyceltes Gold'],
    ['Gold with a smaller footprint', 'Un or à l’empreinte réduite', 'Gold mit kleinerem Fußabdruck'],
    ['Every piece is cast from recycled 14k or 18k gold and hallmarked by an independent assay office.', 'Chaque pièce est coulée en or recyclé 14k ou 18k et poinçonnée par un bureau de garantie indépendant.', 'Jedes Stück wird aus recyceltem 14- oder 18-Karat-Gold gegossen und von einem unabhängigen Prüfamt punziert.'],
    ['day returns', 'jours pour retourner', 'Tage Rückgabe'],
    ['Free resizing and returns', 'Mise à taille et retours offerts', 'Kostenlose Größenänderung und Rückgabe'],
    ['Wrong size or changed your mind? Resizing and returns are free for 60 days.', 'Mauvaise taille ou changement d’avis ? Mise à taille et retours offerts pendant 60 jours.', 'Falsche Größe oder umentschieden? Größenänderung und Rückgabe sind 60 Tage kostenlos.'],
    ['How returns work', 'Comment fonctionnent les retours', 'So funktioniert die Rückgabe'],
    ['year warranty', 'ans de garantie', 'Jahre Garantie'],
    ['Covered, then cared for', 'Protégé, puis entretenu', 'Abgesichert und gepflegt'],
    ['Plus free lifetime polishing.', 'Et un polissage offert à vie.', 'Plus kostenlose lebenslange Politur.'],
    ['plastic', 'plastique', 'Plastik'],
    ['Gift-ready packaging', 'Emballage prêt à offrir', 'Geschenkfertige Verpackung'],
    /* stack builder */
    ['Stack builder', 'Créateur d’ensemble', 'Set-Konfigurator'],
    ['Build your stack', 'Composez votre ensemble', 'Stell dein Set zusammen'],
    ['Choose one piece from each step and add all three in one go.', 'Choisissez une pièce à chaque étape et ajoutez les trois en une fois.', 'Wähle bei jedem Schritt ein Stück und lege alle drei auf einmal in die Tasche.'],
    ['Chain', 'Chaîne', 'Kette'],
    ['Step 1 · The base layer', 'Étape 1 · La base', 'Schritt 1 · Die Basis'],
    ['Pendant', 'Pendentif', 'Anhänger'],
    ['Step 2 · Add a focal point', 'Étape 2 · Un point focal', 'Schritt 2 · Ein Blickfang'],
    ['Step 3 · Finish the set', 'Étape 3 · Terminez l’ensemble', 'Schritt 3 · Das Set vollenden'],
    ['Your stack', 'Votre ensemble', 'Dein Set'],
    ['Choose 2 more pieces', 'Choisissez encore 2 pièces', 'Wähle noch 2 Stücke'],
    ['Choose 1 more piece', 'Choisissez encore 1 pièce', 'Wähle noch 1 Stück'],
    ['Choose 3 pieces', 'Choisissez 3 pièces', 'Wähle 3 Stücke'],
    ['Add stack to bag', 'Ajouter l’ensemble au panier', 'Set in die Tasche'],
    /* gifts */
    ['The gift edit', 'La sélection cadeaux', 'Die Geschenk-Auswahl'],
    ['Gifts they’ll', 'Des cadeaux', 'Geschenke, die sie'],
    ['actually wear.', 'qu’on porte vraiment.', 'wirklich tragen.'],
    ['Every order arrives in our signature box with a polishing cloth and a handwritten card. Add free engraving to make it theirs.', 'Chaque commande arrive dans notre écrin signature avec une chamoisine et une carte manuscrite. Ajoutez une gravure offerte pour la personnaliser.', 'Jede Bestellung kommt in unserer Signature-Box mit Poliertuch und handgeschriebener Karte. Mit Gratis-Gravur wird es ganz persönlich.'],
    ['Free engraving', 'Gravure offerte', 'Gratis-Gravur'],
    ['On rings and pendants, up to 12 characters', 'Sur bagues et pendentifs, jusqu’à 12 caractères', 'Auf Ringen und Anhängern, bis zu 12 Zeichen'],
    ['2-day express', 'Express en 2 jours', 'Express in 2 Tagen'],
    ['Tracked, order by 2pm', 'Suivi, commandez avant 14 h', 'Mit Tracking, bis 14 Uhr bestellen'],
    ['Signature gift box', 'Écrin cadeau signature', 'Signature-Geschenkbox'],
    ['With a handwritten card', 'Avec une carte manuscrite', 'Mit handgeschriebener Karte'],
    ['Plus free resizing', 'Et la mise à taille offerte', 'Plus kostenlose Größenänderung'],
    ['Shop gifts', 'Voir les cadeaux', 'Geschenke ansehen'],
    ['Send a gift card', 'Offrir une carte cadeau', 'Geschenkkarte senden'],
    ['Most gifts are under', 'La plupart des cadeaux coûtent moins de', 'Die meisten Geschenke kosten unter'],
    ['· Gift receipts on every order', '· Ticket cadeau avec chaque commande', '· Geschenkbeleg bei jeder Bestellung'],
    ['For her', 'Pour elle', 'Für sie'],
    ['Layering necklaces', 'Colliers à superposer', 'Ketten zum Kombinieren'],
    ['Personalised', 'Personnalisé', 'Personalisiert'],
    ['Engrave a pendant', 'Graver un pendentif', 'Anhänger gravieren'],
    ['Delivered in minutes', 'Livrée en quelques minutes', 'In Minuten zugestellt'],
    ['Digital gift card', 'Carte cadeau numérique', 'Digitale Geschenkkarte'],
    /* reviews + journal */
    ['Testimonials', 'Témoignages', 'Kundenstimmen'],
    ['Notes from customers', 'Le mot de nos clientes', 'Das sagen unsere Kundinnen'],
    ['The Journal', 'Le Journal', 'Das Journal'],
    ['Guides & stories.', 'Guides et histoires.', 'Ratgeber und Geschichten.'],
    ['View all articles', 'Voir tous les articles', 'Alle Artikel ansehen'],
    ['Editor’s pick', 'Coup de cœur', 'Redaktionstipp'],
    ['Read article', 'Lire l’article', 'Artikel lesen'],
    ['Latest articles', 'Derniers articles', 'Neueste Artikel'],
    /* FAQ */
    ['Help centre', 'Centre d’aide', 'Hilfe-Center'],
    ['Questions,', 'Vos questions,', 'Fragen,'],
    ['answered.', 'nos réponses.', 'beantwortet.'],
    ['Jewellery', 'Bijoux', 'Schmuck'],
    ['Orders & sizing', 'Commandes et tailles', 'Bestellung und Größen'],
    ['Still need help?', 'Besoin d’aide ?', 'Noch Fragen?'],
    ['Our team replies within one business day.', 'Notre équipe répond sous un jour ouvré.', 'Unser Team antwortet innerhalb eines Werktags.'],
    ['Send us a message', 'Nous écrire', 'Schreib uns'],
    ['Is your jewellery solid gold or plated?', 'Vos bijoux sont-ils en or massif ou plaqués ?', 'Ist dein Schmuck massives Gold oder vergoldet?'],
    ['Is it safe for sensitive skin?', 'Conviennent-ils aux peaux sensibles ?', 'Ist er für empfindliche Haut geeignet?'],
    ['Can I add engraving?', 'Puis-je ajouter une gravure ?', 'Kann ich eine Gravur hinzufügen?'],
    ['How long does delivery take?', 'Quel est le délai de livraison ?', 'Wie lange dauert die Lieferung?'],
    ['What if my ring doesn’t fit?', 'Et si ma bague ne me va pas ?', 'Was, wenn mein Ring nicht passt?'],
    ['Do you ship internationally?', 'Livrez-vous à l’international ?', 'Versendet ihr international?'],
    /* newsletter */
    ['The Lagoon List', 'La liste Lagoon', 'Die Lagoon-Liste'],
    ['10% off your first piece,', '-10 % sur votre première pièce,', '10 % Rabatt auf dein erstes Stück,'],
    ['and early access to new drops.', 'et un accès en avant-première aux nouveautés.', 'und frühen Zugang zu Neuheiten.'],
    ['Email address', 'Adresse e-mail', 'E-Mail-Adresse'],
    ['Subscribe', 'S’inscrire', 'Anmelden'],
    ['Unsubscribe any time. Read our', 'Désinscription à tout moment. Lisez notre', 'Abmeldung jederzeit möglich. Lies unsere'],
    ['privacy policy', 'politique de confidentialité', 'Datenschutzerklärung'],
    /* footer */
    ['Made to be', 'Faits pour être', 'Gemacht, um'],
    ['worn daily.', 'portés chaque jour.', 'täglich getragen zu werden.'],
    ['Answers in minutes', 'Réponses en quelques minutes', 'Antworten in Minuten'],
    ['Track an order', 'Suivre une commande', 'Bestellung verfolgen'],
    ['Live delivery updates', 'Suivi de livraison en direct', 'Live-Lieferstatus'],
    ['Measure at home', 'Mesurez chez vous', 'Zu Hause messen'],
    ['Fine jewellery in recycled gold and conflict-free stones, designed to be worn every day.', 'Bijoux fins en or recyclé et pierres sans conflit, pensés pour être portés chaque jour.', 'Feinschmuck aus recyceltem Gold und konfliktfreien Steinen, gemacht für jeden Tag.'],
    ['Follow on', 'Suivre sur', 'Folgen auf'],
    ['Contact us', 'Nous contacter', 'Kontakt'],
    ['Shipping & returns', 'Livraison et retours', 'Versand und Rückgabe'],
    ['Jewellery care', 'Entretien des bijoux', 'Schmuckpflege'],
    ['Your account', 'Votre compte', 'Dein Konto'],
    ['Company', 'Entreprise', 'Unternehmen'],
    ['Materials', 'Matériaux', 'Materialien'],
    ['Design states', 'États du design', 'Design-Zustände'],
    ['Privacy policy', 'Politique de confidentialité', 'Datenschutz'],
    ['Terms of service', 'Conditions d’utilisation', 'Nutzungsbedingungen'],
    ['· Powered by Shopify', '· Propulsé par Shopify', '· Betrieben mit Shopify'],
    ['Size guide', 'Guide des tailles', 'Größentabelle'],
    /* search */
    ['Search products', 'Rechercher des produits', 'Produkte suchen'],
    ['Popular searches', 'Recherches populaires', 'Beliebte Suchen'],
    ['Trending now', 'Tendances', 'Gerade gefragt'],
    /* cart */
    ['Your bag', 'Votre panier', 'Deine Tasche'],
    ['Your bag is empty', 'Votre panier est vide', 'Deine Tasche ist leer'],
    ['Not sure where to start? Our best seller is a good first piece.', 'Vous ne savez pas par où commencer ? Notre meilleure vente est une belle première pièce.', 'Du weißt nicht, wo du anfangen sollst? Unser Bestseller ist ein gutes erstes Stück.'],
    ['Shop best sellers', 'Voir les meilleures ventes', 'Bestseller ansehen'],
    ['You may also like', 'Vous aimerez aussi', 'Das könnte dir auch gefallen'],
    ['Add', 'Ajouter', 'Hinzufügen'],
    ['Add gift wrap', 'Ajouter un emballage cadeau', 'Geschenkverpackung hinzufügen'],
    ['Ribbon and a handwritten card ·', 'Ruban et carte manuscrite ·', 'Schleife und handgeschriebene Karte ·'],
    ['Subtotal', 'Sous-total', 'Zwischensumme'],
    ['Tax included. Discounts and shipping calculated at checkout.', 'Taxes incluses. Remises et livraison calculées au paiement.', 'Inkl. MwSt. Rabatte und Versand werden an der Kasse berechnet.'],
    ['Check out ·', 'Paiement ·', 'Zur Kasse ·'],
    ['Buy with', 'Acheter avec', 'Kaufen mit'],
    ['View bag and add a note', 'Voir le panier et ajouter une note', 'Tasche ansehen und Notiz hinzufügen'],
    ['Remove', 'Retirer', 'Entfernen'],
    ['Free shipping unlocked', 'Livraison offerte débloquée', 'Kostenloser Versand freigeschaltet'],
    /* collection page */
    ['All jewellery', 'Tous les bijoux', 'Aller Schmuck'],
    ['Every piece we make, in solid recycled 14k gold.', 'Chaque pièce que nous créons, en or recyclé 14k massif.', 'Jedes unserer Stücke, aus massivem recyceltem 14-Karat-Gold.'],
    ['Home', 'Accueil', 'Startseite'],
    ['pieces', 'pièces', 'Stücke'],
    ['From', 'Dès', 'Ab'],
    ['Free', 'Offerte', 'Kostenlose'],
    ['resizing', 'mise à taille', 'Größenänderung'],
    ['Ships in', 'Expédié en', 'Versand in'],
    ['2 days', '2 jours', '2 Tagen'],
    ['Gifts', 'Cadeaux', 'Geschenke'],
    ['Filter', 'Filtrer', 'Filtern'],
    ['Filters', 'Filtres', 'Filter'],
    ['Sort by', 'Trier par', 'Sortieren nach'],
    ['Best selling', 'Meilleures ventes', 'Bestseller'],
    ['Alphabetically, A–Z', 'Alphabétique, A–Z', 'Alphabetisch, A–Z'],
    ['Price, low to high', 'Prix croissant', 'Preis aufsteigend'],
    ['Price, high to low', 'Prix décroissant', 'Preis absteigend'],
    ['Date, new to old', 'Date, du plus récent', 'Datum, neueste zuerst'],
    ['Availability', 'Disponibilité', 'Verfügbarkeit'],
    ['Price', 'Prix', 'Preis'],
    ['Type', 'Type', 'Art'],
    ['Metal', 'Métal', 'Metall'],
    ['Stone', 'Pierre', 'Stein'],
    ['In stock', 'En stock', 'Auf Lager'],
    ['Out of stock', 'Rupture de stock', 'Nicht auf Lager'],
    ['products', 'produits', 'Produkte'],
    ['To', 'À', 'Bis'],
    ['Product type', 'Type de produit', 'Produktart'],
    ['One size', 'Taille unique', 'Einheitsgröße'],
    ['Diamond', 'Diamant', 'Diamant'],
    ['Pearl', 'Perle', 'Perle'],
    ['Sapphire', 'Saphir', 'Saphir'],
    ['Clear all', 'Tout effacer', 'Alle löschen'],
    ['Apply', 'Appliquer', 'Anwenden'],
    ['Show results', 'Voir les résultats', 'Ergebnisse anzeigen'],
    /* product page */
    ['Photos & video', 'Photos et vidéo', 'Fotos und Video'],
    ['True size', 'Taille réelle', 'Echte Größe'],
    ['Description', 'Description', 'Beschreibung'],
    ['Materials & care', 'Matériaux et entretien', 'Material und Pflege'],
    ['Shipping & returns', 'Livraison et retours', 'Versand und Rückgabe'],
    ['Worn with', 'Porté avec', 'Getragen mit'],
    ['Pairs well with', 'S’accorde avec', 'Passt gut zu'],
    ['Quantity', 'Quantité', 'Menge'],
    ['Reviews', 'Avis', 'Bewertungen'],
    ['Recently viewed', 'Vus récemment', 'Zuletzt angesehen'],
    ['Buy now', 'Acheter maintenant', 'Jetzt kaufen'],
    ['Products', 'Produits', 'Produkte'],
    ['No products match these filters', 'Aucun produit ne correspond à ces filtres', 'Keine Produkte passen zu diesen Filtern'],
    ['This collection is empty', 'Cette collection est vide', 'Diese Kollektion ist leer'],
    ['Clear filters', 'Effacer les filtres', 'Filter löschen']
  ];
  var CODES = { 'English': 'en', 'Français': 'fr', 'Deutsch': 'de' };
  var COL = { fr: 1, de: 2 };
  var KEY = 'ocean-lang';
  var map = {};
  T.forEach(function (r) { map[r[0]] = r; });
  var original = new WeakMap(); /* text node -> its English text */
  var written = new WeakMap();  /* text node -> the text this script last wrote */
  var lang = 'en';
  try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) {}
  var busy = false;

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function skip(el) { return !el || el.closest('script, style, noscript, .settings, [data-no-translate]'); }

  function doNode(n) {
    if (skip(n.parentElement)) return;
    /* if the theme changed the text since we last wrote it, the new text is the English source */
    var en = written.get(n) === n.nodeValue ? original.get(n) : n.nodeValue;
    var row = map[norm(en)];
    if (!row) return;
    original.set(n, en);
    var lead = en.match(/^\s*/)[0], tail = en.match(/\s*$/)[0];
    var next = lang === 'en' ? en : lead + row[COL[lang]] + tail;
    if (n.nodeValue !== next) n.nodeValue = next;
    written.set(n, next);
  }
  function doAttrs(root) {
    (root.querySelectorAll ? root.querySelectorAll('[placeholder]') : []).forEach(function (el) {
      if (skip(el)) return;
      if (!el.dataset.i18nPh) el.dataset.i18nPh = el.getAttribute('placeholder');
      var row = map[norm(el.dataset.i18nPh)];
      el.setAttribute('placeholder', row && lang !== 'en' ? row[COL[lang]] : el.dataset.i18nPh);
    });
  }
  function run(root) {
    busy = true;
    if (root.nodeType === 3) doNode(root);
    else {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) doNode(n);
      doAttrs(root);
    }
    busy = false;
  }
  function label() {
    var name = lang === 'fr' ? 'Français' : lang === 'de' ? 'Deutsch' : 'English';
    document.querySelectorAll('[data-current-lang]').forEach(function (s) { s.textContent = name; });
    document.querySelectorAll('[data-lang]').forEach(function (o) { o.setAttribute('aria-selected', String(o.dataset.lang === name)); });
  }
  function set(name) {
    var code = CODES[name] || name;
    if (!COL[code]) code = 'en';
    lang = code;
    try { localStorage.setItem(KEY, code); } catch (e) {}
    document.documentElement.lang = code;
    run(document.body);
    label();
  }
  /* new content the theme renders later (cards, cart, search) is translated as it appears */
  new MutationObserver(function (list) {
    if (busy || lang === 'en') return;
    list.forEach(function (m) {
      if (m.type === 'characterData') { if (!busy) run(m.target); return; }
      m.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) run(n); });
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  window.LagoonI18n = { set: set, get: function () { return lang; } };
  if (lang !== 'en') set(lang); else label();
})();
