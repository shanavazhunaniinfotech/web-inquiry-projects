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
   TATVA — Homepage concept interactions
   Products & images are pulled from the live tatvajewelry.com catalog.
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
document.documentElement.classList.add('js');

const SYM = {
  'lotus':   {name:'Lotus', mean:'Renewal', kicker:'Renewal · Strength · Rising', text:'The lotus rises from muddy water into the light, untouched and open. A reminder that every season you grow through is shaping you into who you are becoming. Rooted. Rising.'},
  'sun':     {name:'Sun', mean:'Vitality', kicker:'Energy · Vitality · New beginnings', text:'A symbol of life force, clarity and the power to begin again. The sun reminds us to shine, to rise, and to keep showing up — even after long nights.'},
  'moon':    {name:'Moon', mean:'Intuition', kicker:'Cycles · Intuition · Feminine energy', text:'Ever-changing yet steady, the moon reflects the ebb and flow within us. It speaks to softness, shadow, and the wisdom of listening inward.'},
  'evil-eye':{name:'Evil Eye', mean:'Protection', kicker:'Protection · Clarity · Good energy', text:'An ancient guardian against negative energy. Worn close to the heart, the evil eye watches over you, so you can move through the world open, calm and protected.'},
  'hamsa':   {name:'Hamsa', mean:'Blessings', kicker:'Blessings · Abundance · Safety', text:'The open hand of the hamsa invites blessings, abundance and good fortune into your life, while gently keeping harm away. A small piece of faith to carry every day.'},
  'serpent': {name:'Serpent', mean:'Transformation', kicker:'Transformation · Rebirth · Power', text:'The serpent sheds its skin to grow. It is the symbol of transformation and quiet power — for the version of you that is ready to let go and begin again.'},
  'chakra':  {name:'Chakra', mean:'Balance', kicker:'Balance · Alignment · Flow', text:'Seven energy centres, one balanced you. Chakra pieces are a daily reminder to stay aligned — grounded, open-hearted and in flow with yourself.'},
  'heart':   {name:'Heart', mean:'Love'}, 'charm': {name:'Charm Holder', mean:'Make it yours'}
};
const SYM_ORDER = ['lotus','sun','moon','evil-eye','hamsa','serpent','chakra'];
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
const cap = s => s[0].toUpperCase() + s.slice(1);

/* ---------- Product card ---------- */
const symIcon = s => SYM_ORDER.includes(s) ? `<svg><use href="#s-${s}"/></svg>` : '';
function card(p, opts = {}) {
  const s = SYM[p.sym] || {name: cap(p.sym), mean: ''};
  const badge = p.badge ? `<span class="badge ${p.badge === 'New' ? 'badge--new' : ''}">${p.badge}</span>` : (p.price <= 14 && opts.under ? '<span class="badge">Under $15</span>' : '');
  return `<article class="card" data-id="${p.id}">
    <div class="card__media" data-quick="${p.id}">
      ${badge}
      <button class="wish ${wish.has(p.id) ? 'is-on' : ''}" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist"><svg><use href="#i-heart"/></svg></button>
      <img src="${src(p.img, 600)}" alt="${p.name}" loading="lazy" width="600" height="600">
      ${p.img2 ? `<img class="alt" src="${src(p.img2, 600)}" alt="" loading="lazy" width="600" height="600">` : ''}
      <div class="card__actions"><button class="btn btn--dark" data-add="${p.id}">Add to bag</button><button class="btn qv-btn" data-quick="${p.id}" aria-label="Quick view ${p.name}"><svg><use href="#i-eye"/></svg></button></div>
      <button class="card__add-m" data-add="${p.id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg></button>
    </div>
    <p class="card__sym">${symIcon(p.sym)}${s.name}${s.mean ? ' · ' + s.mean : ''}</p>
    <h3><a href="${p.url}" data-quick="${p.id}">${p.name}</a></h3>
    <div class="card__row"><span class="price">${money0(p.price)}</span></div>
  </article>`;
}
function renderGrid(el, list, opts) {
  el.classList.add('is-swapping');
  setTimeout(() => {
    el.innerHTML = list.map(p => card(p, opts)).join('');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('is-swapping')));
  }, el.children.length ? 260 : 0);
}

/* ---------- Wishlist ---------- */
const wish = new Set(JSON.parse(localStorage.getItem('tatva-wish') || '[]'));
function syncWish() {
  localStorage.setItem('tatva-wish', JSON.stringify([...wish]));
  const c = $('#wishCount'); c.textContent = wish.size; c.hidden = !wish.size;
}

/* ---------- Categories ---------- */
const CATS = [
  ['Necklaces','28 pieces','lotus-necklace','petals-necklace','#bestsellers','necklaces'],
  ['Earrings','14 pieces','lotus-earrings','moon-studs','#bestsellers','earrings'],
  ['Rings','8 pieces','serpent-ring','evil-eye-ring','#bestsellers','rings'],
  ['Bracelets','3 pieces','sun-bracelet','lotus-bracelet','#bestsellers','rings'],
  ['Charms','9 pieces','hamsa-charm','moon-star-charm','#charm-builder',null],
  ['Anklets','6 pieces','butterfly-anklet','feather-anklet','#gifts',null]
];
$('#catGrid').innerHTML = CATS.map(([n, c, a, b, href, tab]) => `
  <a class="cat" href="${href}" ${tab ? `data-tab-jump="${tab}"` : ''} data-reveal>
    <div class="cat__img"><img src="${src(byId[a].img, 500)}" alt="${n}" loading="lazy"><img src="${src(byId[b].img2 || byId[b].img, 500)}" alt="" loading="lazy"></div>
    <h3>${n}</h3><span>${c}</span>
  </a>`).join('');

/* ---------- Bestsellers ---------- */
const BS = {
  best: ['lotus-necklace','sunburst-necklace','evil-eye-necklace','lotus-earrings','serpent-ring','sun-moon-necklace','moon-studs','starburst-necklace'],
  necklaces: ['lotus-necklace','petals-necklace','sunburst-necklace','evil-eye-necklace','moon-necklace','mini-hamsa-necklace','chakra-necklace','snake-medallion'],
  earrings: ['lotus-earrings','moon-studs','sunburst-hoops','orbit-hoops','evil-eye-earrings','mandala-earrings','lotus-studs','pearl-earrings'],
  rings: ['serpent-ring','evil-eye-ring','lotus-ring','moon-ring','star-ring','love-ring','sun-bracelet','star-bracelet']
};
const bsGrid = $('#bsGrid');
function setBsTab(t) {
  $$('#bsTabs button').forEach(b => b.classList.toggle('is-active', b.dataset.tab === t));
  renderGrid(bsGrid, BS[t].map(id => byId[id]));
}
$('#bsTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setBsTab(b.dataset.tab); });
setBsTab('best');

/* ---------- Symbol finder ---------- */
$('#symTabs').innerHTML = SYM_ORDER.map(s => `<button class="sym-tab" role="tab" data-sym="${s}"><svg><use href="#s-${s}"/></svg><span>${SYM[s].name}</span></button>`).join('');
function setSym(s) {
  const m = SYM[s];
  $$('.sym-tab').forEach(b => { const on = b.dataset.sym === s; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
  $('#symIcon').innerHTML = `<use href="#s-${s}"/>`;
  $('#symKicker').textContent = m.kicker; $('#symName').textContent = m.name; $('#symText').textContent = m.text;
  $('#symCta').innerHTML = `Shop all ${m.name} pieces <svg><use href="#i-arrow"/></svg>`;
  $('#symCta').href = 'https://tatvajewelry.com/search?q=' + encodeURIComponent(m.name);
  const list = PRODUCTS.filter(p => p.sym === s && p.cat !== 'zodiac').sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0)).slice(0, 3);
  $('#symProducts').innerHTML = list.map(p => card(p)).join('');
  $$('.sym-info > *, #symProducts .card').forEach((el, i) => { el.classList.remove('sym-fade'); void el.offsetWidth; el.style.animationDelay = i * 50 + 'ms'; el.classList.add('sym-fade'); });
}
$('#symTabs').addEventListener('click', e => { const b = e.target.closest('[data-sym]'); if (b) setSym(b.dataset.sym); });
setSym('lotus');

/* ---------- Charm builder ---------- */
const CHARMS = ['hamsa-charm','sun-charm','evil-eye-charm','moon-star-charm','mandala-charm','stellar-charm'];
let picked = [];
$('#charmGrid').innerHTML = CHARMS.map(id => { const p = byId[id]; return `
  <button class="charm" data-charm="${id}" aria-pressed="false"><i><svg><use href="#i-check"/></svg></i>
    <img src="${src(p.img, 400)}" alt="${p.name}" loading="lazy"><strong>${p.name.replace(' Charm', '')}</strong><span>${money0(p.price)} · ${(SYM[p.sym] || {}).mean || ''}</span></button>`; }).join('');
const bundlePct = n => n >= 3 ? .15 : n === 2 ? .10 : 0;
function renderBuilder(popIdx) {
  const holder = byId['charm-holder'];
  const charmsTotal = picked.reduce((s, id) => s + byId[id].price, 0);
  const full = holder.price + charmsTotal, pct = bundlePct(picked.length), save = full * pct;
  $('#bCount').textContent = picked.length;
  $('#bCharmsTotal').textContent = money(charmsTotal);
  $('#bSaveLine').hidden = !pct; $('#bPct').textContent = Math.round(pct * 100) + '%'; $('#bSave').textContent = '-' + money(save);
  $('#bWas').hidden = !pct; $('#bWas').textContent = money(full);
  $('#bTotal').textContent = money(full - save);
  $$('.builder__tiers span').forEach(t => t.classList.toggle('is-on', picked.length >= +t.dataset.tier));
  $$('.slot').forEach((sl, i) => {
    const id = picked[i];
    sl.classList.toggle('is-filled', !!id);
    sl.innerHTML = id ? `<img src="${src(byId[id].img, 200)}" alt="${byId[id].name}">` : i + 1;
    sl.title = id ? 'Remove ' + byId[id].name : '';
    if (i === popIdx) { sl.classList.remove('pop'); void sl.offsetWidth; sl.classList.add('pop'); }
  });
  $$('.charm').forEach(c => { const on = picked.includes(c.dataset.charm); c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); c.classList.toggle('is-disabled', !on && picked.length >= 3); });
  $('#bAdd').textContent = picked.length ? `Add my necklace · ${money(full - save)}` : 'Add the holder necklace · $19.00';
}
$('#charmGrid').addEventListener('click', e => {
  const c = e.target.closest('[data-charm]'); if (!c) return;
  const id = c.dataset.charm, i = picked.indexOf(id);
  if (i > -1) { picked.splice(i, 1); renderBuilder(); } else if (picked.length < 3) { picked.push(id); renderBuilder(picked.length - 1); }
});
$('#neckCharms').addEventListener('click', e => { const s = e.target.closest('.slot.is-filled'); if (s) { picked.splice(+s.dataset.slot, 1); renderBuilder(); } });
$('#bAdd').addEventListener('click', e => {
  const ids = ['charm-holder', ...picked], pct = bundlePct(picked.length);
  addBundle(ids, pct, 'Charm necklace set');
  flashBtn(e.currentTarget, 'Added to bag ✓');
  picked = []; setTimeout(renderBuilder, 1400);
});
renderBuilder();

/* ---------- Shop the look ---------- */
const LOOK = ['starburst-necklace','celestial-necklace','sunburst-hoops'];
const lookOn = new Set(LOOK);
$('#lookList').innerHTML = LOOK.map(id => { const p = byId[id]; return `
  <label class="look-item is-on" data-look="${id}"><input type="checkbox" checked>
    <img src="${src(p.img, 200)}" alt="${p.name}" loading="lazy">
    <div><strong>${p.name}</strong><span>${money0(p.price)} · ${SYM[p.sym].name} · ${SYM[p.sym].mean}</span></div>
    <span class="tick"><svg><use href="#i-check"/></svg></span></label>`; }).join('');
function renderLook() {
  const ids = LOOK.filter(id => lookOn.has(id));
  const full = ids.reduce((s, id) => s + byId[id].price, 0);
  const pct = ids.length === LOOK.length ? .10 : 0;
  $('#lookTotal').textContent = money(full - full * pct);
  $('#lookWas').textContent = pct ? money(full) : '';
  $('#lookAdd').textContent = ids.length ? (pct ? `Add the look · save ${money(full * pct)}` : `Add ${ids.length} item${ids.length > 1 ? 's' : ''}`) : 'Select a piece';
  $('#lookAdd').disabled = !ids.length;
  $$('.look-item').forEach(l => l.classList.toggle('is-on', lookOn.has(l.dataset.look)));
}
$('#lookList').addEventListener('change', e => {
  const l = e.target.closest('[data-look]'); if (!l) return;
  e.target.checked ? lookOn.add(l.dataset.look) : lookOn.delete(l.dataset.look); renderLook();
});
$('#lookAdd').addEventListener('click', e => {
  const ids = LOOK.filter(id => lookOn.has(id));
  if (ids.length === LOOK.length) addBundle(ids, .10, 'Sunrise stack'); else ids.forEach(id => addToCart(id, 1, {silent: true}));
  flashBtn(e.currentTarget, 'Added ✓'); openCart();
});
renderLook();

/* ---------- Zodiac ---------- */
$('#zSigns').innerHTML = ZODIAC.map(([k, g, d]) => `<button class="z-sign" role="tab" data-z="${k}"><b>${g}&#xFE0E;</b><span>${cap(k)}</span><small>${d.split(' – ')[0]}</small></button>`).join('');
let zCur;
function setZ(k) {
  zCur = k; const z = ZODIAC.find(x => x[0] === k), p = byId['z-' + k];
  $$('.z-sign').forEach(b => b.classList.toggle('is-active', b.dataset.z === k));
  const img = $('#zImg'); img.style.opacity = 0;
  setTimeout(() => { img.src = src(p.img, 700); img.alt = p.name; img.onload = () => img.style.opacity = 1; }, 180);
  $('#zDates').textContent = cap(k) + ' · ' + z[2]; $('#zName').textContent = p.name; $('#zTrait').textContent = z[3];
  $('#zPrice').textContent = money0(p.price);
}
$('#zSigns').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) setZ(b.dataset.z); });
(() => { // preselect current sign
  const d = new Date(), md = (d.getMonth() + 1) * 100 + d.getDate();
  const starts = [[321,'aries'],[420,'taurus'],[521,'gemini'],[621,'cancer'],[723,'leo'],[823,'virgo'],[923,'libra'],[1023,'scorpio'],[1122,'sagittarius'],[1222,'capricorn']];
  let s = 'capricorn'; if (md >= 120 && md < 219) s = 'aquarius'; else if (md >= 219 && md < 321) s = 'pisces'; else starts.forEach(([n, k]) => { if (md >= n) s = k; }); if (md < 120) s = 'capricorn';
  setZ(s);
})();
$('#zAdd').addEventListener('click', e => { addToCart('z-' + zCur); flashBtn(e.currentTarget, 'Added ✓'); });
$('#zGift').addEventListener('click', () => { addToCart('z-' + zCur, 1, {silent: true}); $('#giftBox').checked = true; state.gift = true; save(); renderCart(); openCart(); setTimeout(() => $('#giftNote').focus({preventScroll: true}), 600); });

/* ---------- Reviews (placeholders — replace with Judge.me) ---------- */
const REVIEWS = [
  ['Priya S.','Wore it every single day since it arrived. It layers perfectly and I get asked about it constantly.','lotus-necklace'],
  ['Jasmine R.','Bought the evil eye necklace as a gift for my sister and ended up ordering one for myself too.','evil-eye-necklace'],
  ['Amanda K.','So dainty and the gold tone is beautiful — feels so much more expensive than it was.','sunburst-necklace'],
  ['Neha M.','The serpent ring is adjustable and fits perfectly. I love the meaning behind every piece.','serpent-ring']
];
$('#reviewTrack').innerHTML = REVIEWS.map(([n, t, id]) => `<article class="review" data-reveal>
  <div class="stars">${'<svg><use href="#i-star"/></svg>'.repeat(5)}</div>
  <blockquote>“${t}”</blockquote>
  <div class="review__who"><span class="avatar">${n[0]}</span><div><b>${n}</b><small><svg><use href="#i-check"/></svg> Verified buyer</small></div></div>
  <div class="review__prod" data-quick="${id}"><img src="${src(byId[id].img, 120)}" alt=""><div><strong>${byId[id].name}</strong>${money0(byId[id].price)} · Shop now</div></div>
</article>`).join('');
$('#ugcRow').innerHTML = ['hero','evil-eye','sunburst','moon','serpent','celestial'].map(f => `<a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="View on Instagram"><img src="../images/${f}.jpg" alt="Tatva jewelry worn" loading="lazy"></a>`).join('');

/* ---------- Gifts by budget ---------- */
const giftGrid = $('#giftGrid');
function setGift(max) {
  $$('#giftTabs button').forEach(b => b.classList.toggle('is-active', +b.dataset.price === max));
  const min = max === 15 ? 0 : max === 20 ? 15 : 20;
  const pool = PRODUCTS.filter(p => p.cat !== 'zodiac' && p.cat !== 'charms' && p.id !== 'charm-holder' && p.price > min && p.price <= max);
  const order = { anklets: 0, earrings: 1, bracelets: 2, rings: 3, necklaces: 4 };
  const groups = Object.keys(order).map(c => pool.filter(p => p.cat === c)), mix = [];
  for (let i = 0; mix.length < 8 && i < 10; i++) groups.forEach(g => g[i] && mix.length < 8 && mix.push(g[i]));
  renderGrid(giftGrid, mix, {under: max === 15});
}
$('#giftTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setGift(+b.dataset.price); });
setGift(15);

/* =========================================================
   CART
   ========================================================= */
const state = Object.assign({items: [], gift: false, note: ''}, JSON.parse(localStorage.getItem('tatva-cart') || '{}'));
const save = () => localStorage.setItem('tatva-cart', JSON.stringify(state));
const cartEl = $('#cart'), overlay = $('#overlay');

function addToCart(id, qty = 1, opts = {}) {
  const p = byId[id]; if (!p) return;
  const line = state.items.find(l => l.id === id && !l.bundle);
  line ? line.qty += qty : state.items.push({key: id + Date.now(), id, qty, price: p.price});
  save(); renderCart(); bumpCount();
  if (!opts.silent) opts.open === false ? toast(p) : openCart();
}
function addBundle(ids, pct, label) {
  const tag = label + ' · ' + Date.now();
  ids.forEach(id => state.items.push({key: id + tag, id, qty: 1, price: +(byId[id].price * (1 - pct)).toFixed(2), orig: pct ? byId[id].price : null, bundle: pct ? label + ' −' + Math.round(pct * 100) + '%' : null}));
  save(); renderCart(); bumpCount(); openCart();
}
function bumpCount() { const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
const subtotal = () => state.items.reduce((s, l) => s + l.price * l.qty, 0);

function renderCart() {
  const n = state.items.reduce((s, l) => s + l.qty, 0);
  const sub = subtotal();
  const giftCost = state.gift && sub < FREE_GIFT ? GIFT_PRICE : 0;
  const saved = state.items.reduce((s, l) => s + (l.orig ? (l.orig - l.price) * l.qty : 0), 0) + (state.gift && sub >= FREE_GIFT ? GIFT_PRICE : 0) + (sub >= FREE_SHIP ? 0 : 0);
  $('#cartCount').textContent = n; $('#cartCount').hidden = !n;
  $('#cartHeadCount').textContent = `(${n})`;
  cartEl.classList.toggle('is-empty', !n);
  $('#cartItems').innerHTML = state.items.map(l => { const p = byId[l.id]; return `
    <li class="ci" data-key="${l.key}">
      <img src="${src(p.img, 200)}" alt="${p.name}">
      <div>${l.bundle ? `<span class="ci__bundle">${l.bundle}</span>` : ''}<h4>${p.name}</h4><small>18k gold plated · 925 silver</small>
        <div class="qty"><button data-qty="-1" aria-label="Decrease quantity"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button data-qty="1" aria-label="Increase quantity"><svg><use href="#i-plus"/></svg></button></div></div>
      <div class="ci__price"><span>${money(l.price * l.qty)}${l.orig ? `<s>${money(l.orig * l.qty)}</s>` : ''}</span><button class="ci__rm" data-rm>Remove</button></div>
    </li>`; }).join('');
  // progress
  const pct = Math.min(sub / FREE_GIFT * 100, 100);
  $('#shipFill').style.width = pct + '%';
  const dots = $$('.bar__dot'); dots[0].classList.toggle('is-hit', sub >= FREE_SHIP); dots[1].classList.toggle('is-hit', sub >= FREE_GIFT);
  $('#shipMsg').innerHTML = !n ? `Free US shipping on orders over <strong>$${FREE_SHIP}</strong>`
    : sub < FREE_SHIP ? `You're <strong>${money(FREE_SHIP - sub)}</strong> away from <strong>free shipping</strong>`
    : sub < FREE_GIFT ? `✦ Free shipping unlocked! Add <strong>${money(FREE_GIFT - sub)}</strong> for a <strong>free gift box</strong>`
    : `✦ You've unlocked <strong>free shipping</strong> + a <strong>free gift box</strong>`;
  $('#giftBox').checked = state.gift;
  $('#noteWrap').hidden = !state.gift;
  $('#giftNote').value = state.note || '';
  $('#giftSub').textContent = sub >= FREE_GIFT ? 'Free — you unlocked it ✦' : `+${money(GIFT_PRICE)} · free over $${FREE_GIFT}`;
  $('#cartSubtotal').textContent = money(sub + giftCost);
  $('#checkoutTotal').textContent = money(sub + giftCost);
  $('#cartSaveRow').hidden = saved <= 0; $('#cartSave').textContent = money(saved);
  renderUpsell();
}
function renderUpsell() {
  const inCart = new Set(state.items.map(l => l.id));
  const syms = new Set(state.items.map(l => byId[l.id].sym));
  const cats = new Set(state.items.map(l => byId[l.id].cat));
  const sub = subtotal();
  let pool = PRODUCTS.filter(p => !inCart.has(p.id) && p.cat !== 'zodiac' && p.id !== 'charm-holder');
  const score = p => (syms.has(p.sym) ? 3 : 0) + (!cats.has(p.cat) ? 2 : 0) + (p.badge ? 1 : 0) + (sub < FREE_SHIP && p.price >= FREE_SHIP - sub ? 2 : 0) + (p.cat === 'charms' && cats.has('charms') ? 2 : 0);
  pool = pool.sort((a, b) => score(b) - score(a)).slice(0, 6);
  $('#upsellTitle').textContent = !state.items.length ? 'Loved by our circle' : sub < FREE_SHIP ? 'Add one more, ship free' : 'Complete the look';
  $('#upsellTrack').innerHTML = pool.map(p => `<div class="up"><img src="${src(p.img, 200)}" alt="${p.name}" data-quick="${p.id}" loading="lazy"><div class="up__txt"><strong>${p.name}</strong><span>${money0(p.price)} · ${(SYM[p.sym] || {}).name || ''}</span></div><button class="up__add" data-up="${p.id}" aria-label="Add ${p.name}"><svg><use href="#i-plus"/></svg></button></div>`).join('');
}
$('#cartItems').addEventListener('click', e => {
  const li = e.target.closest('.ci'); if (!li) return;
  const line = state.items.find(l => l.key === li.dataset.key);
  const q = e.target.closest('[data-qty]');
  if (q) { line.qty += +q.dataset.qty; if (line.qty < 1) state.items = state.items.filter(l => l !== line); }
  if (e.target.closest('[data-rm]')) { li.style.cssText = 'transition:all .35s;opacity:0;transform:translateX(30px)'; setTimeout(() => { state.items = state.items.filter(l => l !== line); save(); renderCart(); }, 300); return; }
  save(); renderCart();
});
$('#upsellTrack').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (b) { addToCart(b.dataset.up, 1, {silent: true}); } });
$('#upPrev').addEventListener('click', () => $('#upsellTrack').scrollBy({left: -200}));
$('#upNext').addEventListener('click', () => $('#upsellTrack').scrollBy({left: 200}));
$('#giftBox').addEventListener('change', e => { state.gift = e.target.checked; save(); renderCart(); });
$('#giftNote').addEventListener('input', e => { state.note = e.target.value; save(); });
$('#checkoutBtn').addEventListener('click', () => toastMsg('Demo checkout — this hands off to Shopify checkout on the live store ✦'));
$$('.ex').forEach(x => x.addEventListener('click', () => toastMsg('Express checkout (Shop Pay / Apple Pay / Google Pay / PayPal) connects on Shopify ✦')));

/* ---------- Panels ---------- */
let lastFocus;
function lock(on) { document.body.classList.toggle('no-scroll', on); window.__lenis && (on ? window.__lenis.stop() : window.__lenis.start()); }
function showOverlay(on) {
  if (on) { overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add('is-open')); }
  else { overlay.classList.remove('is-open'); setTimeout(() => { if (!overlay.classList.contains('is-open')) overlay.hidden = true; }, 450); }
}
function openCart() { closeAll(); lastFocus = document.activeElement; cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); showOverlay(true); lock(true); setTimeout(() => $('#cartClose').focus({preventScroll: true}), 300); }
function closeCart() { cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); showOverlay(false); lock(false); lastFocus && lastFocus.focus && lastFocus.focus({preventScroll: true}); }
$('#cartOpen').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
cartEl.addEventListener('click', e => { if (e.target.closest('[data-close-cart]')) closeCart(); });

function openModal(m) { m.hidden = false; requestAnimationFrame(() => m.classList.add('is-open')); lock(true); }
function closeModal(m) { m.classList.remove('is-open'); setTimeout(() => m.hidden = true, 400); lock(cartEl.classList.contains('is-open')); }
$$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close-modal]')) closeModal(m); }));

function slide(el, on) {
  if (on) { el.hidden = false; requestAnimationFrame(() => el.classList.add('is-open')); lock(true); }
  else { el.classList.remove('is-open'); setTimeout(() => el.hidden = true, 500); lock(false); }
}
function closeAll() { ['#search', '#mmenu'].forEach(s => { const el = $(s); if (!el.hidden) slide(el, false); }); $$('.modal:not([hidden])').forEach(closeModal); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); if (cartEl.classList.contains('is-open')) closeCart(); } });

/* ---------- Quick view ---------- */
const qv = $('#qv'); let qvId, qvQty = 1;
const DESC = {
  lotus: 'Inspired by the sacred lotus — a symbol of purity, renewal and the journey of rising. Delicate, luminous and made to be worn every day.',
  sun: 'A radiant sun to remind you of your own light — vitality, clarity and the courage to begin again.',
  moon: 'Soft and celestial, a nod to the cycles within us — intuition, calm and quiet strength.',
  'evil-eye': 'An ancient protector to keep negative energy at bay, so you can move through the day open and calm.',
  hamsa: 'The open hand of blessings, abundance and protection — a small piece of faith to carry close.',
  serpent: 'A symbol of transformation and rebirth — for the version of you that is ready to shed and rise.',
  chakra: 'A daily reminder to stay balanced, aligned and in flow with yourself.',
  heart: 'Endless love, worn close. A meaningful everyday piece made to be gifted — or kept.',
  charm: 'The base for your story. Clip on the charms that speak to you and change them with your intention.'
};
function openQV(id) {
  const p = byId[id]; if (!p) return; qvId = id; qvQty = 1;
  const s = SYM[p.sym] || {name: cap(p.sym), mean: ''};
  $('#qvImg').src = src(p.img, 900); $('#qvImg').alt = p.name;
  $('#qvThumbs').innerHTML = [p.img, p.img2].filter(Boolean).map((f, i) => `<button class="${i ? '' : 'is-active'}" data-src="${src(f, 900)}"><img src="${src(f, 150)}" alt=""></button>`).join('');
  $('#qvSym').textContent = s.name + (s.mean ? ' · ' + s.mean : '');
  $('#qvName').textContent = p.name; $('#qvPrice').textContent = money(p.price);
  $('#qvDesc').textContent = DESC[p.sym] || (p.cat === 'zodiac' ? 'Your sign, in 18k gold plating — a personal piece that makes a thoughtful, meaningful gift.' : 'Designed for everyday intention, layering and gifting.');
  $('#qvLink').href = p.url;
  $('#qvQty span').textContent = 1;
  $('#qvAdd').textContent = `Add to bag · ${money(p.price)}`;
  openModal(qv);
}
$('#qvThumbs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('#qvImg').src = b.dataset.src; $$('#qvThumbs button').forEach(x => x.classList.toggle('is-active', x === b)); });
$('#qvQty').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; qvQty = Math.max(1, qvQty + +b.dataset.q); $('#qvQty span').textContent = qvQty; $('#qvAdd').textContent = `Add to bag · ${money(byId[qvId].price * qvQty)}`; });
$('#qvAdd').addEventListener('click', () => { closeModal(qv); addToCart(qvId, qvQty); });

/* ---------- Global delegated clicks ---------- */
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { e.preventDefault(); e.stopPropagation(); addToCart(add.dataset.add); flashBtn(add); return; }
  const w = e.target.closest('[data-wish]');
  if (w) { e.preventDefault(); e.stopPropagation(); const id = w.dataset.wish; wish.has(id) ? wish.delete(id) : wish.add(id); $$(`[data-wish="${id}"]`).forEach(x => x.classList.toggle('is-on', wish.has(id))); syncWish(); if (wish.has(id)) toastMsg('Saved to your wishlist ♡'); return; }
  const q = e.target.closest('[data-quick]');
  if (q && !e.target.closest('.card__actions .btn--dark')) { e.preventDefault(); closeAll(); openQV(q.dataset.quick); return; }
  const tj = e.target.closest('[data-tab-jump]');
  if (tj) setBsTab(tj.dataset.tabJump);
  const sj = e.target.closest('[data-sym-jump]');
  if (sj) setSym(sj.dataset.symJump);
  const pj = e.target.closest('[data-price-jump]');
  if (pj) setGift(+pj.dataset.priceJump);
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href').length > 1) {
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); if (cartEl.classList.contains('is-open')) closeCart(); closeAll();
    setTimeout(() => window.__lenis ? window.__lenis.scrollTo(t, {offset: -90}) : t.scrollIntoView({behavior: 'smooth'}), 60);
  } else if (a && a.getAttribute('href') === '#') e.preventDefault();
});
function flashBtn(b, txt = 'Added ✓') {
  if (!b || b.classList.contains('card__add-m') || b.classList.contains('up__add')) { b && b.classList.add('is-added'); setTimeout(() => b && b.classList.remove('is-added'), 1200); return; }
  const old = b.innerHTML; b.classList.add('is-added'); b.textContent = txt;
  setTimeout(() => { b.classList.remove('is-added'); b.innerHTML = old; }, 1400);
}

/* ---------- Toast ---------- */
let tt;
function toast(p) {
  const t = $('#toast');
  t.innerHTML = `<img src="${src(p.img, 100)}" alt=""><span><b>${p.name}</b> added</span><button id="toastView">View bag</button>`;
  show(t);
}
function toastMsg(m) { const t = $('#toast'); t.innerHTML = `<span style="padding:4px 10px">${m}</span>`; show(t); }
function show(t) { t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 3200); }
$('#toast').addEventListener('click', e => { if (e.target.id === 'toastView') { $('#toast').classList.remove('is-on'); openCart(); } });

/* ---------- Search ---------- */
const search = $('#search'), sIn = $('#searchInput');
function runSearch(q) {
  q = q.trim().toLowerCase();
  const list = (q ? PRODUCTS.filter(p => (p.name + ' ' + p.sym + ' ' + p.cat + ' ' + ((SYM[p.sym] || {}).name || '')).toLowerCase().replace('-', ' ').includes(q.replace('-', ' '))) : BS.best.map(id => byId[id])).slice(0, 12);
  $('#searchResults').innerHTML = list.length ? list.map(p => `<div class="sr" data-quick="${p.id}"><img src="${src(p.img, 300)}" alt="${p.name}" loading="lazy"><strong>${p.name}</strong><span>${money0(p.price)}</span></div>`).join('') : `<p class="search__empty">No pieces found for “${q}”. Try lotus, moon or hoops.</p>`;
}
$('#searchOpen').addEventListener('click', () => { slide(search, true); runSearch(''); setTimeout(() => sIn.focus(), 300); });
$('#searchClose').addEventListener('click', () => slide(search, false));
sIn.addEventListener('input', () => runSearch(sIn.value));
$('#searchPop').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { sIn.value = b.textContent; runSearch(b.textContent); } });

/* ---------- Mobile menu ---------- */
$('#menuOpen').addEventListener('click', () => slide($('#mmenu'), true));
$('#menuClose').addEventListener('click', () => slide($('#mmenu'), false));

/* ---------- Announcement rotation ---------- */
const ann = $$('#announce p'); let ai = 0;
setInterval(() => { const cur = ann[ai]; cur.classList.remove('is-active'); cur.classList.add('is-out'); setTimeout(() => cur.classList.remove('is-out'), 700); ai = (ai + 1) % ann.length; ann[ai].classList.add('is-active'); }, 4200);

/* ---------- Header scrolled ---------- */
const header = $('#header');
const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
addEventListener('scroll', onScroll, {passive: true}); onScroll();

/* ---------- Newsletter + offer popup ---------- */
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
$('#nlForm').addEventListener('submit', e => {
  e.preventDefault(); const v = $('#nlEmail').value, m = $('#nlMsg');
  if (!validEmail(v)) { m.textContent = 'Please enter a valid email address.'; return; }
  m.textContent = 'Welcome to the circle ✦ Your code TATVA10 is on its way.'; e.target.reset(); sessionStorage.setItem('tatva-offer', '1');
});
const offer = $('#offer');
$('#offerForm').addEventListener('submit', e => {
  e.preventDefault(); const inp = e.target.querySelector('input');
  if (!validEmail(inp.value)) { inp.style.borderColor = '#B3533F'; inp.focus(); return; }
  e.target.hidden = true; $('#offerCode').hidden = false; $('.offer__no').textContent = 'Start shopping';
});
function maybeOffer() {
  if (sessionStorage.getItem('tatva-offer') || cartEl.classList.contains('is-open') || !qv.hidden || document.body.classList.contains('show-notes')) return;
  sessionStorage.setItem('tatva-offer', '1'); openModal(offer);
}
setTimeout(maybeOffer, 35000);
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 5 && scrollY > 800) maybeOffer(); });

/* ---------- Design notes (CRO rationale) ---------- */
$$('[data-note]').forEach((s, i) => {
  const txt = s.dataset.note, k = txt.indexOf(' — ');
  const n = document.createElement('aside'); n.className = 'cro-note';
  n.innerHTML = `<b>${i + 1}</b><strong>${txt.slice(0, k)}</strong>${txt.slice(k + 3)}`;
  if (getComputedStyle(s).position === 'static') s.style.position = 'relative';
  s.prepend(n);
});
const nt = $('#notesToggle');
nt.addEventListener('click', () => {
  const on = document.body.classList.toggle('show-notes'); nt.setAttribute('aria-pressed', on);
  nt.innerHTML = on ? '<span>✦</span> Hide design notes' : '<span>✦</span> Why this layout?';
  window.ScrollTrigger && ScrollTrigger.refresh();
});
if (/[?&]notes/.test(location.search)) nt.click();

syncWish(); renderCart();

/* =========================================================
   MOTION — GSAP + ScrollTrigger + Lenis (progressive enhancement)
   ========================================================= */
/* Reveal on scroll — CSS transitions, staggered per batch */
const revealAll = () => $$('[data-reveal]').forEach(el => el.classList.add('is-in'));
$$('.sym-tab, .elements li, .z-sign').forEach(el => el.setAttribute('data-reveal', ''));
if (reduced || !('IntersectionObserver' in window)) revealAll();
else {
  const io = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      const el = e.target; el.style.setProperty('--d', i * 70 + 'ms'); el.classList.add('is-in'); io.unobserve(el);
      setTimeout(() => { el.removeAttribute('data-reveal'); el.classList.remove('is-in'); el.style.removeProperty('--d'); }, 1300 + i * 70);
    });
  }, {rootMargin: '0px 0px -8% 0px'});
  $$('[data-reveal]').forEach(el => io.observe(el));
}

function initMotion() {
  if (reduced || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    const lenis = new Lenis({lerp: .1, smoothWheel: true});
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  gsap.from('[data-hero]', {y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: .1, delay: .1});
  gsap.from('.hero__arch', {clipPath: 'inset(100% 0 0 0 round 300px 300px 18px 18px)', duration: 1.5, ease: 'expo.out', delay: .15});
  gsap.from('.hero__img', {scale: 1.25, duration: 2, ease: 'expo.out', delay: .15});
  gsap.from('.hero__float', {x: -30, opacity: 0, duration: 1, ease: 'power3.out', delay: .9});
  gsap.from('.hero__seal', {scale: 0, rotate: -90, duration: 1.2, ease: 'back.out(1.6)', delay: 1});
  gsap.to('.hero__img', {yPercent: -10, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  gsap.to('.hero__float', {y: -40, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  $$('[data-parallax]').forEach(img => gsap.fromTo(img, {yPercent: -6}, {yPercent: -14, ease: 'none', scrollTrigger: {trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true}}));
  addEventListener('load', () => ScrollTrigger.refresh());
}
if (document.readyState === 'complete') initMotion(); else addEventListener('load', initMotion);
})();
