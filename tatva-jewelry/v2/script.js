const PRODUCTS = [
  {"id": "lotus-necklace", "name": "Divine Blossom Lotus Necklace", "cat": "necklaces", "sym": "lotus", "price": 24.0, "badge": "Bestseller", "img": "Lotus-Necklace.jpg?v=1744385049", "img2": "Lotus-Necklace-2.jpg?v=1744385125", "url": "https://tatvajewelry.com/products/divine-blossom-lotus-necklace"},
  {"id": "sunburst-necklace", "name": "Radiant Rise Sunburst Necklace", "cat": "necklaces", "sym": "sun", "price": 14.0, "badge": "Bestseller", "img": "H2ed0060d32584f2f9af5c23a0282b777A_jpg.jpg?v=1737590634", "img2": "P1043921.jpg?v=1744411519", "url": "https://tatvajewelry.com/products/radiant-rise-sunburst-necklace"},
  {"id": "sun-moon-necklace", "name": "Sun & Moon Harmony Necklace", "cat": "necklaces", "sym": "moon", "price": 14.0, "badge": null, "img": "Sun.jpg?v=1737591392", "img2": "Sun.webp?v=1744652019", "url": "https://tatvajewelry.com/products/aurora-sunburst-pendant-necklace"},
  {"id": "evil-eye-necklace", "name": "Intuition Guide Evil Eye Necklace", "cat": "necklaces", "sym": "evil-eye", "price": 14.0, "badge": "Bestseller", "img": "Hc4d69794f2174e0fa9f07e74e6d1621fV-2.jpg?v=1737580759", "img2": "P1033812-Edit.jpg?v=1741751086", "url": "https://tatvajewelry.com/products/intuition-guide-evil-eye-necklace"},
  {"id": "petals-necklace", "name": "Petals of Potential Lotus Necklace", "cat": "necklaces", "sym": "lotus", "price": 19.0, "badge": null, "img": "Hbee0cd8135a74fda98bb798f7af94fa0A_jpg.jpg?v=1737585800", "img2": "P1033678-Edit.jpg?v=1741640051", "url": "https://tatvajewelry.com/products/petals-of-potential-lotus-necklace"},
  {"id": "starburst-necklace", "name": "Serene Turquoise Starburst Necklace", "cat": "necklaces", "sym": "sun", "price": 14.0, "badge": "New", "img": "H23524bb6e84e4db895a56b41818191d7T_jpg.webp?v=1737575016", "img2": "P1043967-Edit.jpg?v=1741634849", "url": "https://tatvajewelry.com/products/serene-turquoise-starburst-necklace"},
  {"id": "moon-necklace", "name": "Guiding Glow Moon Necklace", "cat": "necklaces", "sym": "moon", "price": 14.0, "badge": null, "img": "Hcfeac99dcb3644c984da0852a40de74bn_jpg.jpg?v=1737586924", "img2": "P1033717-Edit-Edit.jpg?v=1741749269", "url": "https://tatvajewelry.com/products/guiding-glow-moon-necklace"},
  {"id": "mini-hamsa-necklace", "name": "Abundant Blessings Mini Hamsa Necklace", "cat": "necklaces", "sym": "hamsa", "price": 14.0, "badge": null, "img": "He31227b03fd24305956bd9c3047e87ffV_jpg.jpg?v=1737583270", "img2": "P1033812-Edit.jpg?v=1741751086", "url": "https://tatvajewelry.com/products/abundant-blessings-mini-hamsa-necklace"},
  {"id": "hamsa-necklace", "name": "Harbored Hamsa Necklace", "cat": "necklaces", "sym": "hamsa", "price": 14.0, "badge": null, "img": "H94b835f9f1b84f2cb3c1d502ad76858d8_jpg.jpg?v=1737584919", "img2": "H94b835f9f1b84f2cb3c1d502ad76858d8_jpg.webp?v=1744651922", "url": "https://tatvajewelry.com/products/harbored-hamsa-necklace"},
  {"id": "chakra-necklace", "name": "Energy Flow Chakra Necklace", "cat": "necklaces", "sym": "chakra", "price": 14.0, "badge": null, "img": "Hdffb12c0aa124e6482ca602b19e71203W_jpg.jpg?v=1737587829", "img2": "chakra-necklace-2.jpg?v=1744385741", "url": "https://tatvajewelry.com/products/energy-flow-chakra-necklace"},
  {"id": "snake-medallion", "name": "Infinite Energy Snake Medallion Necklace", "cat": "necklaces", "sym": "serpent", "price": 19.0, "badge": null, "img": "He07dbcc1a332405ab68a23b78ddb07baD_jpg.jpg?v=1737589882", "img2": "P1043851-Edit_84767a5d-d24e-4c09-887a-b7a3b36a6571.jpg?v=1744411610", "url": "https://tatvajewelry.com/products/infinite-energy-snake-medallion-necklace"},
  {"id": "serpent-necklace", "name": "Eternal Essence Serpent Necklace", "cat": "necklaces", "sym": "serpent", "price": 14.0, "badge": null, "img": "Hc8567b5e543a4141859edf1ded38336er_jpg.jpg?v=1737588501", "img2": "P1043851-Edit.jpg?v=1741659466", "url": "https://tatvajewelry.com/products/eternal-essence-serpent-necklace"},
  {"id": "celestial-necklace", "name": "Celestial Aura Necklace", "cat": "necklaces", "sym": "sun", "price": 14.0, "badge": null, "img": "Hd743d2f544af4bfdb9154a0480b5257dF_jpg.jpg?v=1737592201", "img2": "P1043827-Edit.jpg?v=1741657603", "url": "https://tatvajewelry.com/products/celestial-aura-necklace"},
  {"id": "bloom-necklace", "name": "Infinite Bloom Lotus Necklace", "cat": "necklaces", "sym": "lotus", "price": 14.0, "badge": null, "img": "H364ae7e8435b475aab24fe375b1133cb3_jpg.jpg?v=1737587370", "img2": "lotus.jpg?v=1744652280", "url": "https://tatvajewelry.com/products/infinite-bloom-lotus-necklac"},
  {"id": "charm-holder", "name": "Chain Charm Holder Necklace", "cat": "necklaces", "sym": "charm", "price": 19.0, "badge": null, "img": "charm-holder-2.jpg?v=1744390865", "img2": "Ha51b75a8352e43d0a5ad25f5ae6c7183U_793e8572-e121-4389-9520-14bc6ebc98c4.jpg?v=1744389549", "url": "https://tatvajewelry.com/products/chain-charm-holder-necklace"},
  {"id": "lotus-earrings", "name": "Infinite Bloom Lotus Earrings", "cat": "earrings", "sym": "lotus", "price": 24.0, "badge": "Bestseller", "img": "Hcb84845103cb4fadba1b0a6a37451ccaU.jpg?v=1740130974", "img2": "LE.jpg?v=1744654554", "url": "https://tatvajewelry.com/products/infinite-bloom-lotus-earrings-1"},
  {"id": "moon-studs", "name": "Selene Glow Moon Studs", "cat": "earrings", "sym": "moon", "price": 24.0, "badge": "New", "img": "HTB1kI3IJ1OSBuNjy0Fdq6zDnVXa3.jpg_720x720q50.jpg?v=1740856363", "img2": "MOON.jpg?v=1744654437", "url": "https://tatvajewelry.com/products/selene-glow-moon-studs"},
  {"id": "sunburst-hoops", "name": "Celestial Sunburst Hoop Earrings", "cat": "earrings", "sym": "sun", "price": 14.0, "badge": null, "img": "H318ad960d37546c5b55ffb8609359cdar.jpg_720x720q50_1.jpg?v=1738690038", "img2": "SE.jpg?v=1744655399", "url": "https://tatvajewelry.com/products/earring"},
  {"id": "orbit-hoops", "name": "Golden Orbit Hoops", "cat": "earrings", "sym": "sun", "price": 14.0, "badge": null, "img": "Hccf359dfb0a046be809b88d13d1b42dc9.jpg_720x720q50_7e363f68-d8b4-4989-8908-c50e5cb3e9c9.jpg?v=1740840243", "img2": "Hbdc9156862914aad82894827f944f8b4b.jpg_720x720q50.jpg?v=1743876467", "url": "https://tatvajewelry.com/products/golden-orbit-hoops"},
  {"id": "evil-eye-earrings", "name": "Guardian Pearl Evil Eye Earrings", "cat": "earrings", "sym": "evil-eye", "price": 14.0, "badge": null, "img": "H6137eb46dd9d460b8ca4487908222116e.jpg_720x720q50.jpg-2.jpg?v=1740840319", "img2": "H05cc94ee75794b7ca50394ccdfc1f957k.jpg?v=1741890843", "url": "https://tatvajewelry.com/products/guardian-pearl-evil-eye-earrings"},
  {"id": "mandala-earrings", "name": "Radiant Sun Mandala Earrings", "cat": "earrings", "sym": "sun", "price": 14.0, "badge": null, "img": "He66ed6b2aa844e3b8281deee0df5fb4cE.jpg_720x720q50.jpg?v=1743865945", "img2": "He4303c4beac746f38fbacdea985648f2r.jpg_720x720q50.jpg?v=1743865971", "url": "https://tatvajewelry.com/products/radiant-sun-mandala-earrings"},
  {"id": "lotus-studs", "name": "Enlightened Bloom Lotus Studs", "cat": "earrings", "sym": "lotus", "price": 14.0, "badge": null, "img": "H299a30549f6144dda3f42862af192511D.jpg_720x720q50.jpg?v=1740054126", "img2": "H48744cf9a286473e8e1c9d29748f07fdh.jpg_720x720q50.jpg?v=1741720554", "url": "https://tatvajewelry.com/products/enlightened-bloom-cubic-zirconia-lotus-stud-earrings"},
  {"id": "pearl-earrings", "name": "Luminous Aura Pearl Earrings", "cat": "earrings", "sym": "moon", "price": 14.0, "badge": null, "img": "Hc53f18a3939e40098386e2b2264234f7x_1.jpg?v=1738849712", "img2": "PE.jpg?v=1744655753", "url": "https://tatvajewelry.com/products/luminous-aura-pearl-earrings"},
  {"id": "serpent-ring", "name": "Eternal Serpent Adjustable Ring", "cat": "rings", "sym": "serpent", "price": 14.0, "badge": "Bestseller", "img": "H6daebb69b65f4c7fb121d87e77de345aC.jpg_720x720q50_301660d2-69d9-432a-b936-f891604b9635.jpg?v=1740857747", "img2": "RR.jpg?v=1744656422", "url": "https://tatvajewelry.com/products/eternal-serpent-adjustable-ring"},
  {"id": "evil-eye-ring", "name": "Guardian Divine Evil Eye Adjustable Ring", "cat": "rings", "sym": "evil-eye", "price": 14.0, "badge": null, "img": "Hfa945e45ca384993b34ded98d3fca20eP.jpg?v=1740125228", "img2": "Hc6c97c4a8e994beb9a9513f332b5b670u-Edit.jpg?v=1741892064", "url": "https://tatvajewelry.com/products/guardian-divine-evil-eye-adjustable-ring"},
  {"id": "lotus-ring", "name": "Divine Blossom Lotus Adjustable Ring", "cat": "rings", "sym": "lotus", "price": 19.0, "badge": null, "img": "H7aefd68de8094443b0eab33b5db3003fn.jpg?v=1740122180", "img2": "LR-1.jpg?v=1744656967", "url": "https://tatvajewelry.com/products/divine-lotus-blossom-adjustable-ring"},
  {"id": "chakra-ring", "name": "Chakra Bloom Lotus Ring", "cat": "rings", "sym": "chakra", "price": 14.0, "badge": null, "img": "Aa4418abee7ed44298c51151219ff779dy.jpg_720x720q50_1_2896cd37-5395-45e5-bf26-fc7a80ce852c.jpg?v=1740839401", "img2": "A3fc19dfab1c54667b22a6cdc2b1b32e14.jpg?v=1741893097", "url": "https://tatvajewelry.com/products/chakra-bloom-lotus-ring"},
  {"id": "moon-ring", "name": "Moonlit Opal Serenity Adjustable Ring", "cat": "rings", "sym": "moon", "price": 19.0, "badge": null, "img": "H9530abc086234fed940055b30ccb0ae0L.jpg_720x720q50.jpg?v=1740071009", "img2": "H4147ee9a581e48f993b0ec41f34ecfdbP-Edit.jpg?v=1741722689", "url": "https://tatvajewelry.com/products/moonlit-serenity-adjustable-ring"},
  {"id": "star-ring", "name": "Celestial Glow Starburst Adjustable Ring", "cat": "rings", "sym": "sun", "price": 19.0, "badge": null, "img": "H3324e1d67df247899d1371c72e0a5f62S_71fa561b-be80-4694-a172-f632c0d5dd8b.jpg?v=1740839120", "img2": "SR.jpg?v=1744657015", "url": "https://tatvajewelry.com/products/celestial-glow-starburst-adjustable-ring"},
  {"id": "love-ring", "name": "Endless Love Adjustable Ring", "cat": "rings", "sym": "heart", "price": 24.0, "badge": null, "img": "H389ee93083774001abcfdeee53301bb5E.jpg_720x720q50.jpg?v=1741022587", "img2": "HR.jpg?v=1744656394", "url": "https://tatvajewelry.com/products/endless-love-adjustable-ring"},
  {"id": "sun-bracelet", "name": "Celestial Sunburst Turquoise Bracelet", "cat": "bracelets", "sym": "sun", "price": 14.0, "badge": null, "img": "H6aa0ae0e844c4c9a909257f75fd1c763I.jpg?v=1740228954", "img2": "SB.jpg?v=1744658601", "url": "https://tatvajewelry.com/products/celestial-sunburst-turquoise-bracelet"},
  {"id": "star-bracelet", "name": "Serene Turquoise Starburst Bracelet", "cat": "bracelets", "sym": "sun", "price": 19.0, "badge": null, "img": "Hf432a9811b5b404e989b1262e96b5281f.jpg?v=1740228576", "img2": "STB.jpg?v=1744658628", "url": "https://tatvajewelry.com/products/serene-turquoise-starburst-bracelet"},
  {"id": "lotus-bracelet", "name": "Infinite Potential Lotus Bracelet", "cat": "bracelets", "sym": "lotus", "price": 14.0, "badge": null, "img": "H4adc6376d5054298822cfaeb536779d07.jpg?v=1740146795", "img2": "LOB.jpg?v=1744658805", "url": "https://tatvajewelry.com/products/infinite-potential-lotus-bracelet"},
  {"id": "hamsa-charm", "name": "Divine Guard Hamsa Charm", "cat": "charms", "sym": "hamsa", "price": 14.0, "badge": null, "img": "hamsa-charm-2.jpg?v=1744392433", "img2": "H476055a606df493b9498417ebdec88f2U.jpg?v=1744391194", "url": "https://tatvajewelry.com/products/divine-guard-hamsa-charm"},
  {"id": "sun-charm", "name": "Auric Sun Charm", "cat": "charms", "sym": "sun", "price": 14.0, "badge": null, "img": "Ha132a21afd13421dbcadfbac62734af1r.jpg?v=1744394771", "img2": "sun-charm-3.jpg?v=1744395194", "url": "https://tatvajewelry.com/products/auric-sun-charm"},
  {"id": "evil-eye-charm", "name": "Ethereal Evil Eye Charm", "cat": "charms", "sym": "evil-eye", "price": 14.0, "badge": null, "img": "Ha0ad4e503fd841feaf9e9cedb8929e6cI.jpg?v=1744394363", "img2": "evileye-charm-2.jpg?v=1744394740", "url": "https://tatvajewelry.com/products/ethereal-evil-eye-charm"},
  {"id": "moon-star-charm", "name": "Mystic Moon & Star Charm", "cat": "charms", "sym": "moon", "price": 14.0, "badge": null, "img": "Hb39d107603944feebedc89333b6b26f2H.jpg?v=1744393478", "img2": "star-moon-charm-2.jpg?v=1744393896", "url": "https://tatvajewelry.com/products/mystic-moon-amp-star-charm"},
  {"id": "mandala-charm", "name": "Mandala Glow Charm", "cat": "charms", "sym": "sun", "price": 14.0, "badge": null, "img": "H9c7fa88d2b1c43c38b3e890188aa2817n.jpg?v=1744399648", "img2": "mandala-charm-2.jpg?v=1744399668", "url": "https://tatvajewelry.com/products/mandala-glow-charm"},
  {"id": "stellar-charm", "name": "Stellar Dreams Charm", "cat": "charms", "sym": "moon", "price": 14.0, "badge": null, "img": "Hb62d0a312c82490981f0eb13b1c9daa81.jpg?v=1744395861", "img2": "moon-star-charm-2.jpg?v=1744399164", "url": "https://tatvajewelry.com/products/stellar-dreams-charm"},
  {"id": "eye-charm", "name": "Golden Guardian Eye Charm", "cat": "charms", "sym": "evil-eye", "price": 14.0, "badge": null, "img": "Hd2c90949401b41609d651f76a51af2bfo.jpg?v=1744395265", "img2": "eye-charm-2.jpg?v=1744395801", "url": "https://tatvajewelry.com/products/golden-guardian-eye-charm"},
  {"id": "sunrise-charm", "name": "Sunrise Spirit Charm", "cat": "charms", "sym": "sun", "price": 14.0, "badge": null, "img": "H83de136178734413a3cd8ad93909eea0V.jpg?v=1744393925", "img2": "sun-lightcharm-2.jpg?v=1744394323", "url": "https://tatvajewelry.com/products/sunrise-spirit-charm"},
  {"id": "butterfly-anklet", "name": "Serpent & Butterfly Harmony Anklet", "cat": "anklets", "sym": "serpent", "price": 14.0, "badge": null, "img": "H229a30f1f8c842e99b4ae2550d26b1b7l.jpg_720x720q50.jpg?v=1740916655", "img2": "H4bacf10268834a29a785193c51a1f3c6X_1.jpg?v=1740916686", "url": "https://tatvajewelry.com/products/serpent-amp-butterfly-harmony-anklet"},
  {"id": "feather-anklet", "name": "Whispering Feather Adjustable Anklet", "cat": "anklets", "sym": "lotus", "price": 14.0, "badge": null, "img": "Hb82d72828a8b491da18c0dd9eabf79a4Z.jpg_720x720q50.jpg?v=1740905289", "img2": "Hb212d2dc8c1041d89c3a364a70e58972A.jpg_720x720q50.jpg?v=1740906306", "url": "https://tatvajewelry.com/products/whispering-feather-anklet"},
  {"id": "starry-anklet", "name": "Starry Bloom Adjustable Anklet", "cat": "anklets", "sym": "moon", "price": 14.0, "badge": null, "img": "H91afcedc47664497baaf5703cf895d84b.jpg_720x720q50.jpg?v=1740915694", "img2": null, "url": "https://tatvajewelry.com/products/starry-bloom-adjustable-anklet"},
  {"id": "z-aries", "name": "Emblem of Courage Aries Necklace", "cat": "zodiac", "sym": "aries", "price": 14.0, "badge": null, "img": "ariesgold.jpg?v=1744480728", "img2": "aries-gold_-2.jpg?v=1744480748", "url": "https://tatvajewelry.com/products/emblem-of-courage-aries-necklaces"},
  {"id": "z-taurus", "name": "Rooted Strength Taurus Necklace", "cat": "zodiac", "sym": "taurus", "price": 14.0, "badge": null, "img": "tarusgold.jpg?v=1744484438", "img2": "tarus-gold-_2.jpg?v=1744484453", "url": "https://tatvajewelry.com/products/rooted-strength-taurus-necklace"},
  {"id": "z-gemini", "name": "Celestial Duality Gemini Necklace", "cat": "zodiac", "sym": "gemini", "price": 14.0, "badge": null, "img": "geminigold.jpg?v=1744484754", "img2": "gemini-_gold_2.jpg?v=1744484766", "url": "https://tatvajewelry.com/products/celestial-duality-gemini-necklace"},
  {"id": "z-cancer", "name": "Moonlit Soul Cancer Necklace", "cat": "zodiac", "sym": "cancer", "price": 14.0, "badge": null, "img": "cancergold.jpg?v=1744485034", "img2": "cancer-_gold_2.jpg?v=1744485045", "url": "https://tatvajewelry.com/products/moonlit-soul-cancer-necklace"},
  {"id": "z-leo", "name": "Solar Majesty Leo Necklace", "cat": "zodiac", "sym": "leo", "price": 14.0, "badge": null, "img": "leogold.jpg?v=1744485250", "img2": "leo-gold-_2.jpg?v=1744485264", "url": "https://tatvajewelry.com/products/solar-majesty-leo-necklace"},
  {"id": "z-virgo", "name": "Sacred Grace Virgo Necklace", "cat": "zodiac", "sym": "virgo", "price": 14.0, "badge": null, "img": "virgo.jpg?v=1744487330", "img2": "virgo-gold-2.jpg?v=1744487346", "url": "https://tatvajewelry.com/products/sacred-grace-virgo-necklace"},
  {"id": "z-libra", "name": "Harmonic Balance Libra Necklace", "cat": "zodiac", "sym": "libra", "price": 14.0, "badge": null, "img": "libra.jpg?v=1744487974", "img2": "libra-_2.jpg?v=1744487990", "url": "https://tatvajewelry.com/products/harmonic-balance-libra-necklace"},
  {"id": "z-scorpio", "name": "Mystic Depth Scorpio Necklace", "cat": "zodiac", "sym": "scorpio", "price": 14.0, "badge": null, "img": "scorpio.jpg?v=1744488211", "img2": "scorpio-2.jpg?v=1744488227", "url": "https://tatvajewelry.com/products/mystic-depth-scorpio-necklace"},
  {"id": "z-sagittarius", "name": "Wanderer’s Light Sagittarius Necklace", "cat": "zodiac", "sym": "sagittarius", "price": 14.0, "badge": null, "img": "sagittarius.jpg?v=1744488545", "img2": "sagittarius-2.jpg?v=1744488575", "url": "https://tatvajewelry.com/products/wanderer-s-light-sagittarius-necklace"},
  {"id": "z-capricorn", "name": "Mountain Soul Capricorn Necklace", "cat": "zodiac", "sym": "capricorn", "price": 14.0, "badge": null, "img": "capricon.jpg?v=1744488786", "img2": "capricon-2.jpg?v=1744488810", "url": "https://tatvajewelry.com/products/mountain-soul-capricorn-necklace"},
  {"id": "z-aquarius", "name": "Aquarius Zodiac Necklace", "cat": "zodiac", "sym": "aquarius", "price": 14.0, "badge": null, "img": "aquarius.jpg?v=1744489040", "img2": "aquarius-2.jpg?v=1744489074", "url": "https://tatvajewelry.com/products/mountain-soul-capricorn-necklace-1"},
  {"id": "z-pisces", "name": "Ethereal Tide Pisces Necklace", "cat": "zodiac", "sym": "pisces", "price": 14.0, "badge": null, "img": "pisces.jpg?v=1744489302", "img2": "pisces-2.jpg?v=1744489318", "url": "https://tatvajewelry.com/products/ethereal-tide-pisces-necklace"}
];

/* =========================================================
   TATVA — Version 2 · "Soft Atelier"
   Products & photos come from the live tatvajewelry.com catalog.
   ========================================================= */
(() => {
const CDN = 'https://cdn.shopify.com/s/files/1/0726/5533/9762/files/';
const FREE_SHIP = 50, FREE_GIFT = 75, GIFT_PRICE = 5;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const money = n => '$' + n.toFixed(2);
const money0 = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const src = (f, w = 600) => f ? CDN + f + '&width=' + w : '';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cap = s => s[0].toUpperCase() + s.slice(1);
document.documentElement.classList.add('js');

const SYM = {
  'lotus':   {name:'Lotus', mean:'Renewal', text:'The lotus rises from muddy water into the light — a reminder that every season you grow through is shaping who you become.'},
  'sun':     {name:'Sun', mean:'Vitality', text:'Life force, clarity and the power to begin again. The sun reminds you to shine, to rise, and to keep showing up.'},
  'moon':    {name:'Moon', mean:'Intuition', text:'Ever-changing yet steady, the moon reflects the ebb and flow within you — softness, calm and the wisdom of listening inward.'},
  'evil-eye':{name:'Evil Eye', mean:'Protection', text:'An ancient guardian against negative energy, worn close so you can move through the world open and calm.'},
  'hamsa':   {name:'Hamsa', mean:'Blessings', text:'The open hand invites blessings and abundance while gently keeping harm away.'},
  'serpent': {name:'Serpent', mean:'Transformation', text:'The serpent sheds its skin to grow — quiet power for the version of you that is ready to begin again.'},
  'chakra':  {name:'Chakra', mean:'Balance', text:'Seven energy centres, one balanced you.'},
  'heart':   {name:'Heart', mean:'Love'}, 'charm': {name:'Charm Holder', mean:'Make it yours'}
};
const SYM_ICON = ['sun','lotus','moon','evil-eye','hamsa','serpent','chakra'];
const symIcon = s => SYM_ICON.includes(s) ? `<svg><use href="#s-${s}"/></svg>` : '';
const symLine = p => { const s = SYM[p.sym] || {name: cap(p.sym), mean: ''}; return s.name + (s.mean ? ' · ' + s.mean : ''); };

/* ---------- wishlist ---------- */
const wish = new Set(JSON.parse(localStorage.getItem('tatva-wish') || '[]'));
const syncWish = () => { localStorage.setItem('tatva-wish', JSON.stringify([...wish])); const c = $('#wishCount'); c.textContent = wish.size; c.hidden = !wish.size; $$('[data-wish]').forEach(x => x.classList.toggle('is-on', wish.has(x.dataset.wish))); };

/* ---------- product card ---------- */
const card = p => `<article class="pcard">
  <div class="pcard__media" data-quick="${p.id}">
    <img src="${src(p.img, 600)}" alt="${p.name}" loading="lazy">${p.img2 ? `<img class="alt" src="${src(p.img2, 600)}" alt="" loading="lazy">` : ''}
    <div class="pcard__badges">${p.badge ? `<span class="tag ${p.badge === 'New' ? 'tag--new' : ''}">${p.badge}</span>` : '<span></span>'}<button class="wish" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist"><svg><use href="#i-heart"/></svg></button></div>
    <div class="pcard__quick"><button class="btn btn--dark" data-add="${p.id}"><span>Add to bag · ${money0(p.price)}</span></button><button class="qbtn" data-quick="${p.id}" aria-label="Quick view"><svg><use href="#i-eye"/></svg></button></div>
    <button class="add-round pcard__mobadd" data-add="${p.id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg></button>
  </div>
  <div class="pcard__info"><div><small>${symIcon(p.sym)}${symLine(p)}</small><h3>${p.name}</h3></div><span class="pcard__price">${money0(p.price)}</span></div>
</article>`;

/* =========================================================
   SHOP BY INTENTION
   ========================================================= */
const INT = [
  {k: 'protection', label: 'Protection', syms: ['evil-eye', 'hamsa'], icon: 'evil-eye'},
  {k: 'renewal', label: 'Renewal', syms: ['lotus'], icon: 'lotus'},
  {k: 'vitality', label: 'Vitality', syms: ['sun'], icon: 'sun'},
  {k: 'intuition', label: 'Intuition', syms: ['moon'], icon: 'moon'},
  {k: 'transformation', label: 'Change', syms: ['serpent'], icon: 'serpent'}
];
const pick = (syms, n = 4) => {
  const pool = PRODUCTS.filter(p => syms.includes(p.sym) && p.cat !== 'zodiac');
  const main = pool.filter(p => p.cat !== 'charms').sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
  return main.concat(pool.filter(p => p.cat === 'charms')).slice(0, n);
};
const tabs = $('#intTabs');
tabs.innerHTML = INT.map((t, i) => `<button class="tab ${i ? '' : 'is-active'}" role="tab" aria-selected="${!i}" data-int="${t.k}">${symIcon(t.icon)}${t.label}</button>`).join('') + '<span class="tabs__pill" aria-hidden="true"></span>';
const pill = $('.tabs__pill', tabs);
const movePill = () => { const a = $('.tab.is-active', tabs); if (!a) return; pill.style.left = a.offsetLeft + 'px'; pill.style.width = a.offsetWidth + 'px'; };
let intCur;
function setInt(k, instant) {
  const t = INT.find(x => x.k === k); if (!t || k === intCur) return; intCur = k;
  $$('.tab', tabs).forEach(b => { const on = b.dataset.int === k; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
  movePill();
  const grid = $('#intGrid'), s = SYM[t.syms[0]];
  const draw = () => { grid.innerHTML = pick(t.syms).map(card).join(''); syncWish(); $('#intMeaning').innerHTML = `<b>${s.name} —</b> ${s.text}`; requestAnimationFrame(() => grid.classList.remove('is-swapping')); };
  if (instant) draw(); else { grid.classList.add('is-swapping'); setTimeout(draw, 300); }
}
tabs.addEventListener('click', e => { const b = e.target.closest('[data-int]'); if (b) setInt(b.dataset.int); });
setInt('protection', true);
addEventListener('resize', movePill); document.fonts && document.fonts.ready.then(movePill);

/* =========================================================
   COLLECTION PANELS
   ========================================================= */
const CATS = [
  ['necklaces', 'Necklaces', '../images/lotus.jpg'],
  ['earrings', 'Earrings', src('LE.jpg?v=1744654554', 900)],
  ['rings', 'Rings', '../images/ring-hand.jpg'],
  ['charms', 'Charms', src('charm-holder-2.jpg?v=1744390865', 900)],
  ['bracelets', 'Bracelets', src('SB.jpg?v=1744658601', 900)],
  ['anklets', 'Anklets', src('H4bacf10268834a29a785193c51a1f3c6X_1.jpg?v=1740916686', 900)]
];
const COUNTS = {necklaces: 28, earrings: 14, rings: 8, charms: 9, bracelets: 3, anklets: 6};
$('#panels').innerHTML = CATS.map(([k, n, img], i) => `<a class="panel ${i ? '' : 'is-open'}" href="https://tatvajewelry.com/collections/${k}" target="_blank" rel="noopener"><img src="${img}" alt="${n}" loading="lazy"><span class="panel__n">0${i + 1}</span><div class="panel__in"><div><h3>${n}<sup>${COUNTS[k]}</sup></h3><p>From $14 · 18k gold plated</p></div><span class="panel__go"><svg><use href="#i-arrow"/></svg></span></div></a>`).join('');
$$('.panel').forEach(p => { const open = () => $$('.panel').forEach(x => x.classList.toggle('is-open', x === p)); p.addEventListener('mouseenter', open); p.addEventListener('focus', open); p.addEventListener('click', e => { if (!p.classList.contains('is-open')) { e.preventDefault(); open(); } }); });

/* =========================================================
   SYMBOL FINDER QUIZ
   ========================================================= */
const QUIZ = [
  {q: 'What do you need most right now?', o: [['🛡', 'Protection from bad energy', {'evil-eye': 3, hamsa: 2}], ['🌱', 'A fresh start', {lotus: 3, serpent: 1}], ['☀', 'Confidence & energy', {sun: 3}], ['☾', 'Calm & clarity', {moon: 3}]]},
  {q: 'Which words feel most like you?', o: [['✦', 'Bold & radiant', {sun: 2, serpent: 1}], ['❀', 'Soft & graceful', {lotus: 2, moon: 1}], ['◎', 'Grounded & protective', {'evil-eye': 2, hamsa: 1}], ['∞', 'Evolving & free', {serpent: 2, moon: 1}]]},
  {q: 'Who are you shopping for?', o: [['♡', 'Just for me', {}], ['🎁', 'A gift for someone', {gift: 1}], ['👯', 'Matching — me + a friend', {pair: 1}], ['✧', 'Just browsing', {}]]}
];
let qStep = 0, qScore = {};
const fCard = $('#fCard');
function drawQ() {
  $$('#fSteps span').forEach((s, i) => { s.classList.toggle('is-on', i === qStep); s.classList.toggle('is-done', i < qStep); });
  if (qStep >= QUIZ.length) return drawResult();
  const Q = QUIZ[qStep];
  fCard.innerHTML = `<div class="fq"><span class="fq__k">Question ${qStep + 1} of ${QUIZ.length}</span><h3>${Q.q}</h3><div class="fq__opts">${Q.o.map((o, i) => `<button class="fq__opt" data-o="${i}"><i>${o[0]}&#xFE0E;</i>${o[1]}</button>`).join('')}</div>${qStep ? '<button class="fq__back" data-back>← Back</button>' : ''}</div>`;
}
const hist = [];
function drawResult() {
  const ranks = Object.entries(qScore).filter(([k]) => SYM[k] && SYM_ICON.includes(k)).sort((a, b) => b[1] - a[1]);
  const sym = ranks.length ? ranks[0][0] : 'lotus', s = SYM[sym], ps = pick([sym], 3), gift = qScore.gift;
  const full = ps.reduce((t, p) => t + p.price, 0);
  fCard.innerHTML = `<div class="fres"><div class="fres__sym">${symIcon(sym)}</div><div><span class="fq__k">Your symbol</span><h3>The <em>${s.name}</em></h3><p>${s.text}</p></div>
    <div class="fres__prods">${ps.map(p => `<div class="mini"><img src="${src(p.img, 400)}" alt="${p.name}" data-quick="${p.id}" loading="lazy"><div><strong>${p.name}</strong><span>${money0(p.price)}<button class="add-round" data-add="${p.id}" aria-label="Add ${p.name}"><svg><use href="#i-plus"/></svg></button></span></div></div>`).join('')}</div>
    <div class="fres__foot"><button class="btn btn--dark" data-qbundle="${ps.map(p => p.id).join(',')}"><span>Add all 3 · save 10% (${money(full * .9)})</span></button>${gift ? '<span class="fq__k">🎁 Gift box will be added</span>' : ''}<button class="fq__back" data-restart>Retake quiz</button></div></div>`;
  fCard.dataset.gift = gift ? 1 : '';
}
fCard.addEventListener('click', e => {
  const o = e.target.closest('[data-o]');
  if (o) { const sc = QUIZ[qStep].o[+o.dataset.o][2]; hist.push(sc); Object.entries(sc).forEach(([k, v]) => qScore[k] = (qScore[k] || 0) + v); qStep++; drawQ(); return; }
  if (e.target.closest('[data-back]')) { const sc = hist.pop() || {}; Object.entries(sc).forEach(([k, v]) => qScore[k] -= v); qStep = Math.max(0, qStep - 1); drawQ(); return; }
  if (e.target.closest('[data-restart]')) { qStep = 0; qScore = {}; hist.length = 0; drawQ(); return; }
  const b = e.target.closest('[data-qbundle]');
  if (b) { if (fCard.dataset.gift) { state.gift = true; } addBundle(b.dataset.qbundle.split(','), .10, 'Symbol set'); flash(b); }
});
drawQ();

/* =========================================================
   FIVE ELEMENTS — stacking cards
   ========================================================= */
const ELS = [
  ['earth', 'Earth', 'Grounding', 'Earth is where we begin — steady, rooted, held. Pieces like the hamsa keep you grounded and protected through every season.', '../images/portrait.jpg', 'mini-hamsa-necklace', '#E9DED2', '#1E1611'],
  ['water', 'Water', 'Flow', 'Water moves with the moon. Soft, intuitive and ever-changing, it reminds us that flowing is its own kind of strength.', '../images/moon.jpg', 'moon-necklace', '#D9E0DA', '#1E1611'],
  ['fire', 'Fire', 'Courage', 'Fire is the spark to begin again. Our sun pieces carry that warmth — vitality, clarity and the courage to rise.', '../images/sunburst.jpg', 'sunburst-necklace', '#976744', '#FFFFFF'],
  ['air', 'Air', 'Clarity', 'Air is breath and freedom. The evil eye keeps the air around you clear of negative energy, so you can move lightly.', '../images/evil-eye.jpg', 'evil-eye-necklace', '#F4E9E2', '#1E1611'],
  ['space', 'Space', 'Possibility', 'Space holds everything — every star and every dream. Celestial pieces for the version of you that is still unfolding.', '../images/celestial.jpg', 'celestial-necklace', '#2A1F17', '#FFFFFF']
];
$('#stack').innerHTML = ELS.map(([k, n, w, t, img, pid, bg, fg], i) => { const p = byId[pid]; return `<article class="scard" style="--i:${i};--bg:${bg};--fg:${fg}"><div class="scard__media"><img src="${img}" alt="" loading="lazy"></div><div class="scard__body"><span class="scard__num"><svg><use href="#e-${k}"/></svg>0${i + 1} / 05 — ${w}</span><h3>${n}</h3><p>${t}</p><div class="scard__prod"><img src="${src(p.img, 200)}" alt="${p.name}" data-quick="${p.id}"><div><strong>${p.name}</strong><span>${money0(p.price)} · ${symLine(p)}</span></div><button class="add-round" data-add="${p.id}" aria-label="Add ${p.name}"><svg><use href="#i-plus"/></svg></button></div></div></article>`; }).join('');

/* =========================================================
   CHARM BUILDER
   ========================================================= */
const CHARMS = ['hamsa-charm','sun-charm','evil-eye-charm','moon-star-charm','mandala-charm','stellar-charm'];
let picked = [];
$('#charmGrid').innerHTML = CHARMS.map(id => { const p = byId[id]; return `<button class="charm" data-charm="${id}" aria-pressed="false"><i><svg><use href="#i-check"/></svg></i><img src="${src(p.img, 400)}" alt="${p.name}" loading="lazy"><strong>${p.name.replace(' Charm', '')}</strong><span>${money0(p.price)} · ${(SYM[p.sym] || {}).mean || ''}</span></button>`; }).join('');
const bundlePct = n => n >= 3 ? .15 : n === 2 ? .10 : 0;
function renderBuilder(dropIdx) {
  const holder = byId['charm-holder'], full = holder.price + picked.reduce((s, id) => s + byId[id].price, 0);
  const pct = bundlePct(picked.length), sv = full * pct;
  $('#bTotal').textContent = money(full - sv); $('#bWas').hidden = !pct; $('#bWas').textContent = money(full);
  $('#bSave').hidden = !pct; $('#bSave').textContent = `✦ You save ${money(sv)} with the ${Math.round(pct * 100)}% bundle${full - sv >= FREE_SHIP ? ' — and ship free' : ''}`;
  $('#bCount').textContent = picked.length + '/3';
  $$('.tiers span').forEach(t => t.classList.toggle('is-on', +t.dataset.tier === 0 ? picked.length < 2 : picked.length >= +t.dataset.tier));
  $$('.slot').forEach((sl, i) => {
    const id = picked[i]; sl.classList.toggle('is-filled', !!id);
    sl.innerHTML = id ? `<img src="${src(byId[id].img, 200)}" alt="${byId[id].name}">` : `<span>${['I', 'II', 'III'][i]}</span>`;
    sl.setAttribute('aria-label', id ? 'Remove ' + byId[id].name : 'Empty charm slot ' + (i + 1));
    if (i === dropIdx && window.gsap && !reduced) gsap.fromTo(sl, {y: -140, rotate: -25, scale: .6}, {y: i === 1 ? 28 : 0, rotate: 0, scale: 1, duration: 1.2, ease: 'elastic.out(1, .45)', clearProps: 'rotate,scale'});
  });
  $$('.charm').forEach(c => { const on = picked.includes(c.dataset.charm); c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); c.classList.toggle('is-disabled', !on && picked.length >= 3); });
  $('#bAdd span').textContent = picked.length ? `Add necklace · ${money(full - sv)}` : 'Add the holder · $19';
}
$('#charmGrid').addEventListener('click', e => { const c = e.target.closest('[data-charm]'); if (!c) return; const id = c.dataset.charm, i = picked.indexOf(id); if (i > -1) { picked.splice(i, 1); renderBuilder(); } else if (picked.length < 3) { picked.push(id); renderBuilder(picked.length - 1); } });
$('#neckCharms').addEventListener('click', e => { const s = e.target.closest('.slot.is-filled'); if (s) { picked.splice(+s.dataset.slot, 1); renderBuilder(); } });
$('#bAdd').addEventListener('click', e => { addBundle(['charm-holder', ...picked], bundlePct(picked.length), 'Charm necklace'); flash(e.currentTarget); picked = []; setTimeout(renderBuilder, 1400); });
renderBuilder();

/* =========================================================
   SHOP THE LOOK
   ========================================================= */
const LOOK = ['starburst-necklace','celestial-necklace','sunburst-hoops'];
const lookOn = new Set(LOOK);
$('#lookList').innerHTML = LOOK.map(id => { const p = byId[id]; return `<label class="look-item is-on" data-look="${id}"><input type="checkbox" checked><img src="${src(p.img, 200)}" alt="${p.name}" loading="lazy"><div><strong>${p.name}</strong><span>${money0(p.price)} · ${symLine(p)}</span></div><span class="tick"><svg><use href="#i-check"/></svg></span></label>`; }).join('');
function renderLook() {
  const ids = LOOK.filter(id => lookOn.has(id)), full = ids.reduce((s, id) => s + byId[id].price, 0), pct = ids.length === LOOK.length ? .10 : 0;
  $('#lookTotal').textContent = money(full * (1 - pct)); $('#lookWas').textContent = pct ? money(full) : '';
  $('#lookAdd span').textContent = !ids.length ? 'Select a piece' : pct ? `Add the look · save ${money(full * pct)}` : `Add ${ids.length} piece${ids.length > 1 ? 's' : ''}`;
  $('#lookAdd').disabled = !ids.length;
  $$('.look-item').forEach(l => l.classList.toggle('is-on', lookOn.has(l.dataset.look)));
}
$('#lookList').addEventListener('change', e => { const l = e.target.closest('[data-look]'); if (!l) return; e.target.checked ? lookOn.add(l.dataset.look) : lookOn.delete(l.dataset.look); renderLook(); });
$('#lookAdd').addEventListener('click', e => { const ids = LOOK.filter(id => lookOn.has(id)); if (ids.length === LOOK.length) addBundle(ids, .10, 'Sunrise stack'); else { ids.forEach(id => addToCart(id, 1, {silent: true})); openCart(); } flash(e.currentTarget); });
renderLook();

/* =========================================================
   GIFTS BY BUDGET + ZODIAC
   ========================================================= */
const BUDGET = [
  ['Under $15', 'Little luxuries', ['sunburst-necklace', 'evil-eye-earrings', 'serpent-ring'], 'Most of our bestsellers are $14 — easy to gift, easy to love.', '#intention'],
  ['Under $25', 'Treat her', ['lotus-necklace', 'lotus-earrings', 'moon-studs'], 'Our signature lotus and moon pieces, gift-ready in a pouch.', '#intention'],
  ['Sets · save 10%+', 'Gift a set', ['charm-holder', 'hamsa-charm', 'sun-charm'], 'A charm necklace she builds her story on — up to 15% off.', '#builder']
];
$('#budget').innerHTML = BUDGET.map(([t, s, ids, d, h]) => `<div class="bcard"><div class="bcard__top"><div><small>${s}</small><strong>${t}</strong></div><a href="${h}" class="add-round" aria-label="Shop ${t}"><svg><use href="#i-arrow"/></svg></a></div><div class="bcard__imgs">${ids.map(id => `<img src="${src(byId[id].img, 300)}" alt="${byId[id].name}" data-quick="${id}" loading="lazy">`).join('')}</div><p>${d}</p></div>`).join('');

const ZODIAC = [
  ['aries','♈','Mar 21 – Apr 19','Bold, brave and first to begin. A pendant for the one who lights the way.'],
  ['taurus','♉','Apr 20 – May 20','Grounded, loyal and lovingly stubborn. Rooted strength, worn close.'],
  ['gemini','♊','May 21 – Jun 20','Curious, witty and endlessly bright. Two sides, one beautiful soul.'],
  ['cancer','♋','Jun 21 – Jul 22','Tender, intuitive and fiercely caring. Guided by the moon.'],
  ['leo','♌','Jul 23 – Aug 22','Warm, magnetic and born to shine. Solar majesty, every day.'],
  ['virgo','♍','Aug 23 – Sep 22','Thoughtful, graceful and quietly brilliant. Sacred grace, made gold.'],
  ['libra','♎','Sep 23 – Oct 22','Harmonious, kind and drawn to beauty. Balance you can wear.'],
  ['scorpio','♏','Oct 23 – Nov 21','Deep, magnetic and fearlessly true. Mystic depth in gold.'],
  ['sagittarius','♐','Nov 22 – Dec 21','Free-spirited, honest and always exploring. A wanderer\'s light.'],
  ['capricorn','♑','Dec 22 – Jan 19','Driven, steady and quietly ambitious. Mountain soul, golden heart.'],
  ['aquarius','♒','Jan 20 – Feb 18','Original, visionary and a little rebellious. For the free thinker.'],
  ['pisces','♓','Feb 19 – Mar 20','Dreamy, gentle and deeply intuitive. Ethereal as the tide.']
];
$('#zSigns').innerHTML = ZODIAC.map(([k, g]) => `<button class="z-sign" role="tab" data-z="${k}" aria-label="${cap(k)}"><b>${g}&#xFE0E;</b><span>${k.slice(0, 3)}</span></button>`).join('');
let zCur;
function setZ(k) {
  zCur = k; const z = ZODIAC.find(x => x[0] === k), p = byId['z-' + k], img = $('#zImg');
  $$('.z-sign').forEach(b => { b.classList.toggle('is-active', b.dataset.z === k); b.setAttribute('aria-selected', b.dataset.z === k); });
  img.classList.add('is-out');
  setTimeout(() => { img.onload = () => img.classList.remove('is-out'); img.src = src(p.img, 800); img.alt = p.name; }, 250);
  $('#zGlyph').innerHTML = z[1] + '&#xFE0E;'; $('#zDates').textContent = cap(k) + ' · ' + z[2]; $('#zName').textContent = p.name; $('#zTrait').textContent = z[3]; $('#zPrice').textContent = money0(p.price);
}
$('#zSigns').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) setZ(b.dataset.z); });
(() => { const d = new Date(), md = (d.getMonth() + 1) * 100 + d.getDate(); const cut = [[120,'aquarius'],[219,'pisces'],[321,'aries'],[420,'taurus'],[521,'gemini'],[621,'cancer'],[723,'leo'],[823,'virgo'],[923,'libra'],[1023,'scorpio'],[1122,'sagittarius'],[1222,'capricorn']]; let s = 'capricorn'; cut.forEach(([n, k]) => { if (md >= n) s = k; }); setZ(s); })();
$('#zAdd').addEventListener('click', e => { addToCart('z-' + zCur); flash(e.currentTarget); });
$('#zGift').addEventListener('click', () => { addToCart('z-' + zCur, 1, {silent: true}); state.gift = true; save(); renderCart(); openCart(); setTimeout(() => $('#giftNote').focus({preventScroll: true}), 700); });

/* =========================================================
   REVIEWS WALL (sample reviews — replace with Judge.me)
   ========================================================= */
const REVIEWS = [
  ['Priya S.','I have worn it every single day since it arrived. It layers perfectly and I get asked about it constantly.','lotus-necklace'],
  ['Jasmine R.','Bought the evil eye necklace as a gift for my sister — and ended up ordering one for myself the same night.','evil-eye-necklace'],
  ['Amanda K.','So dainty, and the gold tone is beautiful. It feels so much more expensive than it was.','sunburst-necklace'],
  ['Neha M.','The serpent ring is adjustable and fits perfectly. I love that every piece has a meaning behind it.','serpent-ring'],
  ['Sara L.','The moon studs are tiny and perfect for every day. Packaging was gorgeous too.','moon-studs'],
  ['Riya D.','Built my own charm necklace with the hamsa and sun — it is my new favourite thing.','charm-holder']
];
const rc = ([n, t, id]) => { const p = byId[id]; return `<article class="rcard"><span class="stars">★★★★★</span><blockquote>“${t}”</blockquote><div class="rcard__who"><b>${n}</b><small>✓ Verified buyer</small></div><div class="rcard__prod" data-quick="${id}"><img src="${src(p.img, 120)}" alt="" loading="lazy"><span>${p.name}<em>${money0(p.price)} · Shop now →</em></span></div></article>`; };
const ugc = (f, h) => `<a class="ugc" href="https://www.instagram.com/" target="_blank" rel="noopener"><img src="../images/${f}.jpg" alt="Customer wearing Tatva jewelry" loading="lazy"><span><svg><use href="#i-insta"/></svg>${h}</span></a>`;
$('#wall').innerHTML = `<div class="rsum"><strong>4.9</strong><span class="stars">★★★★★</span><p>Sample rating — connect Judge.me to show the real average and count.</p><div class="rsum__bars">${[[5, 92], [4, 6], [3, 2], [2, 0], [1, 0]].map(([s, w]) => `<div><span>${s}</span><i style="--w:${w}%"></i></div>`).join('')}</div></div>`
  + rc(REVIEWS[0]) + ugc('portrait', '#WearYourTatva') + rc(REVIEWS[1]) + rc(REVIEWS[2]) + ugc('serpent', '@tatvajewelry') + rc(REVIEWS[3]) + rc(REVIEWS[4]) + ugc('lotus', '#WearYourTatva') + rc(REVIEWS[5]);

/* =========================================================
   CART
   ========================================================= */
const state = Object.assign({items: [], gift: false, note: ''}, JSON.parse(localStorage.getItem('tatva3-cart') || '{}'));
const save = () => localStorage.setItem('tatva3-cart', JSON.stringify(state));
const cartEl = $('#cart'), overlay = $('#overlay');
const subtotal = () => state.items.reduce((s, l) => s + l.price * l.qty, 0);
function addToCart(id, qty = 1, o = {}) {
  const p = byId[id]; if (!p) return;
  const line = state.items.find(l => l.id === id && !l.bundle);
  line ? line.qty += qty : state.items.push({key: id + Date.now(), id, qty, price: p.price});
  save(); renderCart(); bump(); if (!o.silent) openCart();
}
function addBundle(ids, pct, label) {
  const tag = Date.now();
  ids.forEach(id => state.items.push({key: id + tag, id, qty: 1, price: +(byId[id].price * (1 - pct)).toFixed(2), orig: pct ? byId[id].price : null, bundle: pct ? `${label} −${Math.round(pct * 100)}%` : null}));
  save(); renderCart(); bump(); openCart();
}
function bump() { const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
function renderCart() {
  const n = state.items.reduce((s, l) => s + l.qty, 0), sub = subtotal();
  const giftCost = state.gift && sub < FREE_GIFT ? GIFT_PRICE : 0;
  const saved = state.items.reduce((s, l) => s + (l.orig ? (l.orig - l.price) * l.qty : 0), 0) + (state.gift && sub >= FREE_GIFT ? GIFT_PRICE : 0);
  $('#cartCount').textContent = n; $('#cartHeadCount').textContent = n;
  cartEl.classList.toggle('is-empty', !n);
  $('#cartItems').innerHTML = state.items.map(l => { const p = byId[l.id]; return `<li class="ci" data-key="${l.key}"><img src="${src(p.img, 200)}" alt="${p.name}"><div>${l.bundle ? `<span class="ci__bundle">${l.bundle}</span>` : ''}<h4>${p.name}</h4><small>18k gold plated · 925 silver</small><br><div class="qty"><button data-qty="-1" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button data-qty="1" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div></div><div class="ci__price"><span>${money(l.price * l.qty)}${l.orig ? `<s>${money(l.orig * l.qty)}</s>` : ''}</span><button class="ci__rm" data-rm>Remove</button></div></li>`; }).join('');
  $('#shipFill').style.width = Math.min(sub / FREE_GIFT * 100, 100) + '%';
  const dots = $$('.bar__dot'); dots[0].classList.toggle('is-hit', sub >= FREE_SHIP); dots[1].classList.toggle('is-hit', sub >= FREE_GIFT);
  $('#shipMsg').innerHTML = !n ? `Free US shipping on orders over <strong>$${FREE_SHIP}</strong>` : sub < FREE_SHIP ? `You're <strong>${money(FREE_SHIP - sub)}</strong> away from <strong>free shipping</strong>` : sub < FREE_GIFT ? `✦ Free shipping unlocked — add <strong>${money(FREE_GIFT - sub)}</strong> for a <strong>free gift box</strong>` : `✦ <strong>Free shipping</strong> + <strong>free gift box</strong> unlocked`;
  $('#giftBox').checked = state.gift; $('#noteWrap').hidden = !state.gift; $('#giftNote').value = state.note || '';
  $('#giftSub').textContent = sub >= FREE_GIFT ? 'Free — you unlocked it ✦' : `+${money(GIFT_PRICE)} · free over $${FREE_GIFT}`;
  $('#cartSubtotal').textContent = money(sub + giftCost); $('#checkoutTotal').textContent = money(sub + giftCost);
  $('#cartSaveRow').hidden = saved <= 0; $('#cartSave').textContent = money(saved);
  renderUpsell();
}
function renderUpsell() {
  const inCart = new Set(state.items.map(l => l.id)), syms = new Set(state.items.map(l => byId[l.id].sym)), cats = new Set(state.items.map(l => byId[l.id].cat)), sub = subtotal();
  const score = p => (syms.has(p.sym) ? 3 : 0) + (!cats.has(p.cat) ? 2 : 0) + (p.badge ? 1 : 0) + (sub < FREE_SHIP && p.price >= FREE_SHIP - sub ? 2 : 0);
  const pool = PRODUCTS.filter(p => !inCart.has(p.id) && p.cat !== 'zodiac' && p.id !== 'charm-holder').sort((a, b) => score(b) - score(a)).slice(0, 6);
  $('#upsellTitle').textContent = !state.items.length ? 'Loved by our circle' : sub < FREE_SHIP ? 'Add one more, ship free' : 'Complete the look';
  $('#upsellTrack').innerHTML = pool.map(p => `<div class="up"><img src="${src(p.img, 200)}" alt="${p.name}" data-quick="${p.id}" loading="lazy"><div class="up__txt"><strong>${p.name}</strong><span>${money0(p.price)} · ${symLine(p)}</span></div><button class="up__add" data-up="${p.id}">+ Add</button></div>`).join('');
}
$('#cartItems').addEventListener('click', e => {
  const li = e.target.closest('.ci'); if (!li) return; const line = state.items.find(l => l.key === li.dataset.key);
  const q = e.target.closest('[data-qty]'); if (q) { line.qty += +q.dataset.qty; if (line.qty < 1) state.items = state.items.filter(l => l !== line); }
  if (e.target.closest('[data-rm]')) { li.style.cssText = 'transition:all .4s;opacity:0;transform:translateX(30px)'; setTimeout(() => { state.items = state.items.filter(l => l !== line); save(); renderCart(); }, 350); return; }
  save(); renderCart();
});
$('#upsellTrack').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (b) addToCart(b.dataset.up, 1, {silent: true}); });
$('#upPrev').addEventListener('click', () => $('#upsellTrack').scrollBy({left: -265})); $('#upNext').addEventListener('click', () => $('#upsellTrack').scrollBy({left: 265}));
$('#giftBox').addEventListener('change', e => { state.gift = e.target.checked; save(); renderCart(); });
$('#giftNote').addEventListener('input', e => { state.note = e.target.value; save(); });
$('#checkoutBtn').addEventListener('click', () => toastMsg('Demo — this hands off to Shopify checkout on the live store ✦'));
$$('.ex').forEach(x => x.addEventListener('click', () => toastMsg('Express checkout connects through Shopify ✦')));

/* ---------- panels ---------- */
let lastFocus;
const lock = on => { document.body.classList.toggle('no-scroll', on); if (window.__lenis) on ? __lenis.stop() : __lenis.start(); };
function showOverlay(on) { if (on) { overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add('is-open')); } else { overlay.classList.remove('is-open'); setTimeout(() => { if (!overlay.classList.contains('is-open')) overlay.hidden = true; }, 500); } }
function openCart() { closeAll(); lastFocus = document.activeElement; cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); showOverlay(true); lock(true); setTimeout(() => $('#cartClose').focus({preventScroll: true}), 350); }
function closeCart() { cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); showOverlay(false); lock(false); lastFocus && lastFocus.focus && lastFocus.focus({preventScroll: true}); }
$('#cartOpen').addEventListener('click', openCart); $('#cartClose').addEventListener('click', closeCart); overlay.addEventListener('click', closeCart);
cartEl.addEventListener('click', e => { if (e.target.closest('[data-close-cart]')) closeCart(); });
function openModal(m) { m.hidden = false; requestAnimationFrame(() => m.classList.add('is-open')); lock(true); }
function closeModal(m) { m.classList.remove('is-open'); setTimeout(() => m.hidden = true, 450); lock(cartEl.classList.contains('is-open')); }
$$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close-modal]')) closeModal(m); }));
function slide(el, on) { if (on) { el.hidden = false; requestAnimationFrame(() => el.classList.add('is-open')); lock(true); } else { el.classList.remove('is-open'); setTimeout(() => el.hidden = true, 750); lock(false); } }
function closeAll() { ['#search', '#mmenu'].forEach(s => { const el = $(s); if (!el.hidden) slide(el, false); }); $$('.modal:not([hidden])').forEach(closeModal); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); if (cartEl.classList.contains('is-open')) closeCart(); } });

/* ---------- quick view ---------- */
const qv = $('#qv'); let qvId, qvQty = 1;
const DESC = {lotus: 'Inspired by the sacred lotus — purity, renewal and the journey of rising. Delicate, luminous and made to be worn every day.', sun: 'A radiant sun to remind you of your own light — vitality, clarity and the courage to begin again.', moon: 'Soft and celestial, a nod to the cycles within us — intuition, calm and quiet strength.', 'evil-eye': 'An ancient protector to keep negative energy away, so you can move through the day open and calm.', hamsa: 'The open hand of blessings, abundance and protection — a small piece of faith to carry close.', serpent: 'A symbol of transformation and rebirth — for the version of you that is ready to shed and rise.', chakra: 'A daily reminder to stay balanced, aligned and in flow with yourself.', heart: 'Endless love, worn close — made to be gifted, or kept.', charm: 'The base for your story. Clip on the charms that speak to you and change them with your intention.'};
function openQV(id) {
  const p = byId[id]; if (!p) return; qvId = id; qvQty = 1;
  $('#qvImg').src = src(p.img, 900); $('#qvImg').alt = p.name;
  $('#qvThumbs').innerHTML = [p.img, p.img2].filter(Boolean).map((f, i) => `<button class="${i ? '' : 'is-active'}" data-src="${src(f, 900)}"><img src="${src(f, 150)}" alt=""></button>`).join('');
  $('#qvSym').textContent = symLine(p); $('#qvName').textContent = p.name; $('#qvPrice').textContent = money(p.price);
  $('#qvDesc').textContent = DESC[p.sym] || 'Your sign in 18k gold plating — a personal piece that makes a thoughtful, meaningful gift.';
  $('#qvLink').href = p.url; $('#qvQty span').textContent = 1; $('#qvAdd span').textContent = `Add to bag · ${money(p.price)}`;
  openModal(qv);
}
$('#qvThumbs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('#qvImg').src = b.dataset.src; $$('#qvThumbs button').forEach(x => x.classList.toggle('is-active', x === b)); });
$('#qvQty').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; qvQty = Math.max(1, qvQty + +b.dataset.q); $('#qvQty span').textContent = qvQty; $('#qvAdd span').textContent = `Add to bag · ${money(byId[qvId].price * qvQty)}`; });
$('#qvAdd').addEventListener('click', () => { closeModal(qv); addToCart(qvId, qvQty); });

/* ---------- delegated clicks ---------- */
function scrollToEl(t) { if (window.__lenis) __lenis.scrollTo(t, {offset: -90, duration: 1.4}); else t.scrollIntoView({behavior: 'smooth'}); }
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { e.preventDefault(); e.stopPropagation(); addToCart(add.dataset.add); flash(add); return; }
  const w = e.target.closest('[data-wish]');
  if (w) { e.preventDefault(); e.stopPropagation(); const id = w.dataset.wish; wish.has(id) ? wish.delete(id) : wish.add(id); syncWish(); if (wish.has(id)) toastMsg('Saved to your wishlist ♡'); return; }
  if (e.target.closest('[data-wishopen]')) { toastMsg(wish.size ? `${wish.size} saved piece${wish.size > 1 ? 's' : ''} ♡ — wishlist page connects in Shopify` : 'Tap ♡ on any piece to save it'); return; }
  const q = e.target.closest('[data-quick]');
  if (q) { e.preventDefault(); closeAll(); openQV(q.dataset.quick); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a) { const h = a.getAttribute('href'); e.preventDefault(); if (h.length < 2) return; const t = $(h); if (!t) return; if (cartEl.classList.contains('is-open')) closeCart(); closeAll(); setTimeout(() => scrollToEl(t), 80); }
});
function flash(b) {
  if (!b) return; b.classList.add('is-added');
  const sp = b.querySelector('span'), keep = sp ? sp.textContent : null;
  if (b.classList.contains('add-round')) { const old = b.innerHTML; b.innerHTML = '<svg><use href="#i-check"/></svg>'; setTimeout(() => { b.innerHTML = old; b.classList.remove('is-added'); }, 1400); return; }
  if (sp) sp.textContent = 'Added ✓';
  setTimeout(() => { b.classList.remove('is-added'); if (sp && sp.textContent === 'Added ✓') sp.textContent = keep; }, 1400);
}
let tt;
function toastMsg(m) { const t = $('#toast'); t.innerHTML = `<span style="padding:4px 10px">${m}</span>`; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 3200); }

/* ---------- search ---------- */
const search = $('#search'), sIn = $('#searchInput');
function runSearch(q) {
  q = q.trim().toLowerCase().replace('-', ' ');
  const list = (q ? PRODUCTS.filter(p => (p.name + ' ' + p.sym + ' ' + p.cat + ' ' + ((SYM[p.sym] || {}).name || '')).toLowerCase().replace('-', ' ').includes(q)) : PRODUCTS.filter(p => p.badge)).slice(0, 12);
  $('#searchResults').innerHTML = list.length ? list.map(p => `<div class="sr" data-quick="${p.id}"><img src="${src(p.img, 300)}" alt="${p.name}" loading="lazy"><strong>${p.name}</strong><span>${money0(p.price)}</span></div>`).join('') : `<p class="search__empty">Nothing found for “${q}”. Try lotus, moon or hoops.</p>`;
}
$('#searchOpen').addEventListener('click', () => { slide(search, true); runSearch(''); setTimeout(() => sIn.focus(), 350); });
$('#searchClose').addEventListener('click', () => slide(search, false));
sIn.addEventListener('input', () => runSearch(sIn.value));
$('#searchPop').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { sIn.value = b.textContent; runSearch(b.textContent); } });
$('#menuOpen').addEventListener('click', () => slide($('#mmenu'), true));
$('#menuClose').addEventListener('click', () => slide($('#mmenu'), false));

/* ---------- announce ---------- */
const ann = $$('#announce p'); let ai = 0;
setInterval(() => { const c = ann[ai]; c.classList.remove('is-active'); c.classList.add('is-out'); setTimeout(() => c.classList.remove('is-out'), 800); ai = (ai + 1) % ann.length; ann[ai].classList.add('is-active'); }, 4500);

/* ---------- ticker: duplicate for seamless loop ---------- */
const tk = $('#ticker'); tk.innerHTML += tk.innerHTML;

/* ---------- newsletter + offer ---------- */
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
$('#nlForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#nlEmail').value, m = $('#nlMsg'); if (!validEmail(v)) { m.style.color = '#C2453A'; m.textContent = 'Please enter a valid email address.'; return; } m.style.color = ''; m.textContent = 'Welcome to the circle ✦ Your code TATVA10 is on its way.'; e.target.reset(); sessionStorage.setItem('tatva-offer', '1'); });
const offer = $('#offer');
$('#offerForm').addEventListener('submit', e => { e.preventDefault(); const inp = e.target.querySelector('input'); if (!validEmail(inp.value)) { inp.style.borderColor = '#C2453A'; inp.focus(); return; } e.target.hidden = true; $('#offerCode').hidden = false; $('.offer__no').textContent = 'Start shopping'; });
function maybeOffer() { if (sessionStorage.getItem('tatva-offer') || cartEl.classList.contains('is-open') || !qv.hidden || document.body.classList.contains('show-notes')) return; sessionStorage.setItem('tatva-offer', '1'); openModal(offer); }
setTimeout(maybeOffer, 40000);
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 5 && scrollY > 1200) maybeOffer(); });

/* ---------- design notes ---------- */
$$('[data-note]').forEach((s, i) => { const t = s.dataset.note, k = t.indexOf(' — '); const n = document.createElement('aside'); n.className = 'cro-note'; n.innerHTML = `<b>${i + 1}</b><strong>${t.slice(0, k)}</strong>${t.slice(k + 3)}`; s.prepend(n); });
const nt = $('#notesToggle');
const setNotes = on => { document.body.classList.toggle('show-notes', on); nt.setAttribute('aria-pressed', on); nt.innerHTML = on ? '<span>✦</span> Hide design notes' : '<span>✦</span> Why this layout?'; window.ScrollTrigger && ScrollTrigger.refresh(); };
nt.addEventListener('click', () => setNotes(!document.body.classList.contains('show-notes')));
if (/[?&]notes/.test(location.search)) setNotes(true);

syncWish(); renderCart();

/* =========================================================
   SCROLL UI
   ========================================================= */
const header = $('#header'), mbar = $('#mbar'), heroEl = $('#hero');
let lastY = 0;
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('is-scrolled', y > 20);
  header.classList.toggle('is-hidden', y > lastY + 2 && y > innerHeight && !document.body.classList.contains('no-scroll'));
  if (y < lastY - 2) header.classList.remove('is-hidden');
  lastY = y;
  mbar.classList.toggle('is-on', y > heroEl.offsetTop + heroEl.offsetHeight - 300 && y < max - 700);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

/* reveal */
$$('.sec-head > *, .pcard, .bcard, .rcard, .rsum, .ugc, .finder__card, .builder__stage, .look__panel > *, .zodiac, .giving__copy > *, .faq__list details, .nl, .footer__top > *').forEach(el => { if (!el.closest('[data-split]') && !el.matches('[data-split]')) el.setAttribute('data-reveal', ''); });
if (reduced || !('IntersectionObserver' in window)) $$('[data-reveal]').forEach(el => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver(es => { es.filter(e => e.isIntersecting).forEach((e, i) => { const el = e.target; el.style.setProperty('--d', i * 70 + 'ms'); el.classList.add('is-in'); io.unobserve(el); setTimeout(() => { el.removeAttribute('data-reveal'); el.classList.remove('is-in'); el.style.removeProperty('--d'); }, 1400 + i * 70); }); }, {rootMargin: '0px 0px -6% 0px'});
  $$('[data-reveal]').forEach(el => io.observe(el));
}

/* split headings into words */
$$('[data-split]').forEach(h => {
  const walk = node => { [...node.childNodes].forEach(n => { if (n.nodeType === 3) { const frag = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(part => { if (!part) return; if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; } const w = document.createElement('span'); w.className = 'w'; w.innerHTML = `<span>${part}</span>`; frag.appendChild(w); }); n.replaceWith(frag); } else if (n.nodeType === 1) walk(n); }); };
  walk(h);
});

/* =========================================================
   MOTION (GSAP + Lenis)
   ========================================================= */
function heroIntro() {
  if (!window.gsap || reduced) return;
  const tl = gsap.timeline({defaults: {ease: 'expo.out'}});
  tl.from('.bento > *', {y: 50, opacity: 0, scale: .96, duration: 1.3, stagger: .09})
    .from('.b-main__media img', {scale: 1.3, duration: 2.2}, 0)
    .from('.hero__title .w > span', {yPercent: 110, duration: 1.2, stagger: .06}, .25)
    .from('.b-main__copy p, .b-main__ctas, .b-main__top', {y: 24, opacity: 0, duration: 1, stagger: .08}, .55);
}
function initMotion() {
  if (reduced || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) { const lenis = new Lenis({lerp: .1, smoothWheel: true}); window.__lenis = lenis; lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  // headings: word mask reveal
  $$('[data-split]').forEach(h => { if (h.closest('.hero')) return; gsap.from($$('.w > span', h), {yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .05, scrollTrigger: {trigger: h, start: 'top 88%', once: true}}); });
  // hero image drift
  gsap.to('.b-main__media img', {yPercent: 8, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  // stacking cards: scale previous cards as the next arrives
  const cards = $$('.scard');
  gsap.matchMedia().add('(min-width: 981px)', () => cards.forEach((c, i) => { if (i === cards.length - 1) return; gsap.to(c, {scale: .92 + i * .015, filter: 'brightness(.82)', ease: 'none', scrollTrigger: {trigger: cards[i + 1], start: 'top bottom', end: 'top 30%', scrub: true}}); }));
  // image parallax
  $$('[data-parallax]').forEach(img => gsap.fromTo(img, {yPercent: -6}, {yPercent: 6, ease: 'none', scrollTrigger: {trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true}}));
  gsap.fromTo('.look__media img', {scale: 1.15}, {scale: 1, ease: 'none', scrollTrigger: {trigger: '.look__media', start: 'top bottom', end: 'center center', scrub: true}});
  // chain draw
  const cp = $('#chainPath'); if (cp) gsap.from(cp, {strokeDashoffset: 300, opacity: 0, duration: 2, ease: 'power2.out', scrollTrigger: {trigger: '.builder', start: 'top 70%', once: true}});
  // giving stats count
  $$('.giving__stats b').forEach(b => { const v = +b.textContent, o = {n: 0}; gsap.to(o, {n: v, duration: 1.6, ease: 'power2.out', onUpdate: () => b.textContent = Math.round(o.n), scrollTrigger: {trigger: b, start: 'top 85%', once: true}}); });
  // footer word
  gsap.from('.footer__word', {yPercent: 40, opacity: 0, ease: 'power3.out', duration: 1.4, scrollTrigger: {trigger: '.footer', start: 'top 70%', once: true}});
  ScrollTrigger.refresh();
}
heroIntro();
const boot = () => { initMotion(); movePill(); };
if (document.readyState === 'complete') boot(); else addEventListener('load', boot);
})();
