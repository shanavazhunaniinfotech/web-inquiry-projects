/* All store content in one place. Prices, specs, stock and reviews come from anthemknives.com, checked 26 Dec 2026. */
window.STORE = {
  // PROPOSED offers: free shipping level and the $300 gift need the owner's approval. Wax over $100 is an existing offer.
  tiers: [
    { at: 75, name: 'Free shipping' },
    { at: 100, name: 'Free Blade Wax', gift: 'wax' },
    { at: 300, name: 'Free Tek-Lok', gift: 'teklok' }
  ],

  blades: { sts: 'Stonewash', blk: 'Black Cerakote' },
  handles: { black: 'Black', green: 'Green', tan: 'Tan' },

  // Left to right as they stand in the hero photo. x = centre of each knife, % of photo width.
  mule: [
    { id: 'sts-tan', x: 10, stock: 0 },
    { id: 'blk-black', x: 26, stock: 0 },
    { id: 'sts-green', x: 41.8, stock: 1 },
    { id: 'blk-tan', x: 58.4, stock: 0 },
    { id: 'sts-black', x: 73.5, stock: 9 },
    { id: 'blk-green', x: 89.6, stock: 0 }
  ],

  products: {
    origin: { name: 'Anthem Origin Tee', price: 35, img: 'origin-dark', alt: 'Black Anthem Origin Tee from the back with gold script', hover: 'origin-back', text: '6.1 oz ring-spun cotton, already broken in.', sizes: ['S', 'M', 'L', 'XL', '2XL'] },
    workman: { name: 'Anthem Workman Tee', price: 35, img: 'workman-back', alt: 'Moss green Anthem Workman Tee from the back', hover: 'workman-front', text: 'Moss green heavy cotton. No two dye the same.', sizes: ['S', 'M', 'L', 'XL', '2XL'] },
    wax: { name: 'Anthem Blade Wax', price: 15, img: 'wax', alt: 'Tin of Anthem Blade Wax', hover: 'wax-2', text: 'Beeswax and flaxseed oil. Keeps moisture and rust off.' },
    teklok: { name: 'Tek-Lok Belt Attachment', price: 10, from: true, img: 'teklok', alt: 'Tek-Lok belt attachment', hover: 'teklok-belt', text: 'Fits belts from 1.5 to 2.25 in. Dual locks.', sizes: ['With hardware', 'Without'], prices: { 'With hardware': 13, 'Without': 10 } }
  },

  knives: [
    { id: 'mule', name: 'Mule MK II', len: 6.125, blade: '2.625 in.', steel: 'AEB-L stainless', shape: 'Drop point', price: 265, jobs: ['edc', 'hunt'], live: true, text: 'The pocket knife that is not a folder. About as long as a dollar bill, and happy with rope, wire and small game.' },
    { id: 'outpost', name: 'Outpost', len: 6.75, blade: '2.625 in.', steel: '52100', shape: 'Harpoon clip point', price: 200, jobs: ['edc', 'camp', 'duty'], text: 'The Mule blade with the longer Nightwatch grip. Hold it standard or underhand.' },
    { id: '76', name: 'No. 76', len: 7.5, blade: '3.375 in.', steel: '52100', shape: 'Drop point', price: 225, jobs: ['camp', 'hunt'], text: 'The flagship. Enough spine to split logs at camp, and fine enough to dress game cleanly.' },
    { id: 'teton', name: 'Teton Skinner', len: 8, blade: '4 in.', steel: 'MagnaCut', shape: 'Skinner', price: 350, jobs: ['hunt'], text: 'The full hunting package. Three grip zones for standard, unzipping and skinning cuts.' },
    { id: 'nightwatch', name: 'Nightwatch', len: 8.25, blade: '4 in.', steel: '52100', shape: 'Harpoon clip point', price: 250, jobs: ['hunt', 'duty'], text: 'The longest knife we make. More reach for big game and for standing your ground.' }
  ],

  reviews: [
    { t: 'I’ve carried a LOT of knives in my day and this one actually gets used.', t2: 'I look for reasons to use it. Haha. Super solid for the size and the edge always surprises me.', n: 'Jake M', big: true },
    { t: 'Great knife, durable steel, sharp, fitment is awesome. Warranty is second to none! Glad I got a chance to purchase one at the Idaho outdoor expo!', n: 'Josh Stocking' },
    { t: 'I watched my buddy use it to skin a deer and it was flawless. Punched right through the hide and made for a quick field dress and pack out.', n: 'Kaden', p: 'Teton Skinner' },
    { t: 'I can’t choose between the Mule or the No. 76 being my favorite! The flat grinds on both are versatile enough to handle all of my outdoor, fishing, and food prep tasks. And they are built tough in case I need to thump on them a bit.', n: 'Anthony Roe', p: 'Mule and No. 76' },
    { t: 'It’s super handy for on the worksite, where I can use it for everything. Great knife!', n: 'Oen' },
    { t: 'I’ve collected knives ever since I was a kid and this one is an absolute standout! Really unique design that feels great in hand.', n: 'Jake B.', p: 'Teton Skinner' },
    { t: 'Goes through wood easy, slices through cardboard and plastic easily, and even tried it on a corned beef and it did a great job cleaning it up. And after all that it still sliced through paper like a razor.', n: 'Reilly N.' }
  ],

  faq: [
    ['Is the replacement really free if I lose the knife?', 'Yes. You get one full replacement per knife, even if it was lost or stolen. No questions asked.'],
    ['How do I get my knife sharpened?', 'Fill in the Carry On! form and send the knife to our Idaho shop. We restore the edge, clean it, check the hardware and ship it back tracked and insured. Plan on about a week.'],
    ['What damage is covered?', 'We expect you to work it hard. Skin a deer, split wood, cut rope, strip wire. If it needs repair after that, we take care of it.'],
    ['I am giving this as a gift. Is it still covered?', 'Yes. The guarantee follows the knife, not the person who bought it.'],
    ['Stonewash or Cerakote?', 'Both cut the same. Stonewash is bare steel with a finish that hides scratches. Cerakote adds a tougher coat and more protection from rust, so choose it if you work in the wet.'],
    ['When will a sold-out knife come back?', 'We make knives in small batches, so there is no fixed date. Join the list for the knife you want and you will get an email when it drops.'],
    ['What is the return policy?', 'Most products can come back within 30 days of delivery in original condition. Return shipping is on you unless the item is faulty or wrong.']
  ],

  notes: {
    hero: ['Hero that sells', 'Before: a full-screen popup, then five rotating slides. Now: the product, the promise and an add to cart button on the first screen. Visitors pick a finish by tapping the real photo.'],
    mule: ['Buy without leaving the homepage (new)', 'The only knife in stock gets a full product block: finish picker, live stock, specs, and two optional add-ons. This can lift the add to cart rate and the order value.'],
    gear: ['Gear with quick add (improved)', 'Sizes are picked on the card. It also gives something to buy to people who came for a sold-out knife.'],
    lineup: ['Size guide and back-in-stock list (new)', 'Four of these five knives are sold out and the current homepage hides them. Now people compare real sizes, filter by job, and leave an email for the exact knife they want.'],
    carry: ['Guarantee with cost per year (improved)', 'The strongest reason to pay $265, moved up and explained in plain steps. The slider turns the price into a small yearly number.'],
    story: ['Maker story (new on homepage)', 'Real people and a real shop. This builds trust for a brand many visitors see for the first time.'],
    reviews: ['All reviews visible (improved)', 'Before: one review at a time behind arrows. Now several can be read at a glance. All quotes are real.'],
    faq: ['FAQ (new on homepage)', 'Answers the questions that stop a purchase: losing it, sharpening, gifts, finish, returns.'],
    drop: ['Gift for joining (moved)', 'This is the same offer as the current popup, placed where people are ready for it instead of blocking the store on arrival.']
  }
};
