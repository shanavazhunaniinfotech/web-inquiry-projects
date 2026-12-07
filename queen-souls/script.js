/* Queen Souls — homepage concept. Product data from the live store catalogue. */
const PRODUCTS = [
{
"id": "gold-mix",
"name": "Golden Petals",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-28-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/160_7_9272ce85-1f41-47ba-b5ad-adb16e224155.jpg",
"cat": "art",
"sw": "#a87a55",
"badge": "Bestseller"
},
{
"id": "velvet-merlot",
"name": "Velvet Merlot",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-35-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_01JE7QkRvDlnse01Ho09_asset.png",
"cat": "solid",
"sw": "#5b1a2e",
"badge": "Bestseller"
},
{
"id": "pink-pearl",
"name": "Pink Pearl",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/IMG-2473-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_I6obXhpPlQW4vkfYFWjs_asset.png",
"cat": "glam",
"sw": "#d9a5d6",
"badge": "Bestseller"
},
{
"id": "sienna",
"name": "Sienna",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-25-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_ahxxyFhvwJnEGXZTTLi0_asset.png",
"cat": "art",
"sw": "#b5643f",
"badge": ""
},
{
"id": "cotton-candy",
"name": "Cotton Candy",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-13-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_2LFrPimWL9n9eF7DqQQZ_asset.png",
"cat": "art",
"sw": "#a9b8e6",
"badge": "New"
},
{
"id": "bright-winter",
"name": "Bright Winter",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-7-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_e0Mj4zMvCYqB3FH51pK4_asset.png",
"cat": "solid",
"sw": "#b0174a",
"badge": ""
},
{
"id": "golden-glamour",
"name": "Golden Glamour",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-42-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_A9s0BqLOHAyftrn4EPMS_asset.png",
"cat": "glam",
"sw": "#c9a352",
"badge": "Bestseller"
},
{
"id": "rose-quartz",
"name": "Rose Quartz",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-43-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/270_3_dd3ee26d-ce99-4d52-9995-fcc07bb463b6.jpg",
"cat": "art",
"sw": "#a8343b",
"badge": ""
},
{
"id": "monochrome-check",
"name": "Monochrome Check",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-24-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_ZOnY2vPy9fF4ncyesTy2_asset.png",
"cat": "art",
"sw": "#2b2b2b",
"badge": "New"
},
{
"id": "cornflower-blue",
"name": "Cornflower Blue",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-16-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/Ng200085-f29a594c-af76-43b6-b702-f9ed90e96b80-_2.jpg",
"cat": "solid",
"sw": "#6d8fd6",
"badge": ""
},
{
"id": "blast-off-bronze",
"name": "Blast Off Bronze",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-19-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_TQ5S5mRFpVCYnlUoXnwP_asset.png",
"cat": "glam",
"sw": "#8a5a35",
"badge": ""
},
{
"id": "hot-pink",
"name": "Hot Pink",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-7-copy-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_NrF7auRXEBEHeq4sWb5x_asset.png",
"cat": "solid",
"sw": "#e0457b",
"badge": ""
},
{
"id": "uv-nail-lamp",
"name": "UV Nail Lamp",
"price": 6.99,
"compare": 0.0,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/51Nx-ELIiBL.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/51Nx-ELIiBL.jpg",
"cat": "tool",
"sw": "#f2f2f2",
"badge": ""
},
{
"id": "copper-penny-n-white",
"name": "Gold Foil",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-39-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_h47kQwDQVd24wEFRaxwu_asset.png",
"cat": "glam",
"sw": "#d0a060",
"badge": ""
},
{
"id": "floral-whisper",
"name": "Floral Whisper",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-14-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_VfSwT2mO1nE1WrcZDgbv_asset.png",
"cat": "art",
"sw": "#e8c7c8",
"badge": ""
},
{
"id": "patches-1",
"name": "Cheetah Print",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls-base-9-copy-31-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_JyrFoH1hWqRqPifiX54p_asset.png",
"cat": "art",
"sw": "#b88a5a",
"badge": "New"
},
{
"id": "red",
"name": "Red",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls.base-9_copy_5_921b0c6e-2703-475e-86c0-9d4ee602f99b.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/NG2001963-f4cd625c-1ff0-44bc-ac02-bb95203f607b-_2.jpg",
"cat": "solid",
"sw": "#c4161c",
"badge": ""
},
{
"id": "star-blue",
"name": "Star Blue",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/IMG-2514-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_t2UcUg7Q0fDp7SnEFhd5_asset.png",
"cat": "glam",
"sw": "#3b4fa0",
"badge": ""
},
{
"id": "mauve-mist",
"name": "Mauve Mist",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/IMG-2516-_1.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_yFm6xIN1jOxEbZYrs1gV_asset.png",
"cat": "solid",
"sw": "#a98293",
"badge": ""
},
{
"id": "sunset-haze",
"name": "Sunset Haze",
"price": 12.99,
"compare": 14.99,
"img": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/queensouls.base-9_copy_10.jpg",
"img2": "https://cdn.shopify.com/s/files/1/0712/5119/8187/files/assetsV2_2XNY54VAMw7Gy4vTO0th_asset.png",
"cat": "art",
"sw": "#e08b5f",
"badge": ""
}
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => '$' + n.toFixed(2);
const byId = id => PRODUCTS.find(p => p.id === id);
const img = (url, w) => url + '?width=' + w;
const STAR5 = '<span class="stars">' + '<svg><use href="#i-star"/></svg>'.repeat(5) + '</span>';
const REVIEWS = { 'gold-mix': 214, 'velvet-merlot': 188, 'pink-pearl': 241, 'sienna': 96, 'cotton-candy': 73, 'bright-winter': 132, 'golden-glamour': 167, 'rose-quartz': 88, 'monochrome-check': 41, 'cornflower-blue': 59, 'blast-off-bronze': 77, 'hot-pink': 102, 'uv-nail-lamp': 318, 'copper-penny-n-white': 64, 'floral-whisper': 52, 'patches-1': 38, 'red': 149, 'star-blue': 66, 'mauve-mist': 91, 'sunset-haze': 70 };

/* ---------- announcement rotator ---------- */
(() => {
  const msgs = $$('.announce__msgs p'); let i = 0;
  const go = d => {
    msgs[i].classList.remove('is-active'); msgs[i].classList.add('is-out');
    const old = msgs[i]; setTimeout(() => old.classList.remove('is-out'), 600);
    i = (i + d + msgs.length) % msgs.length; msgs[i].classList.add('is-active');
  };
  let t = setInterval(() => go(1), 4500);
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => { clearInterval(t); go(+b.dataset.ann); t = setInterval(() => go(1), 4500); }));
})();

/* ---------- sticky header ---------- */
addEventListener('scroll', () => $('#header').classList.toggle('is-scrolled', scrollY > 10), { passive: true });

/* ---------- hero slider ---------- */
(() => {
  const hero = $('#hero'), slides = $$('.slide'), dots = $$('.hdot'), feat = $('#heroFeat');
  const DUR = 6000; let i = 0, timer;
  hero.style.setProperty('--dur', DUR / 1000 + 's');
  const setFeat = () => {
    const p = byId(slides[i].dataset.product);
    feat.classList.add('swap');
    setTimeout(() => {
      $('#featImg').src = img(p.img, 160); $('#featImg').alt = p.name;
      $('#featName').textContent = p.name;
      $('#featPrice').innerHTML = money(p.price) + (p.compare ? ' <s>' + money(p.compare) + '</s>' : '');
      feat.dataset.id = p.id; feat.classList.remove('swap');
    }, 250);
  };
  const show = n => {
    slides[i].classList.remove('is-active'); dots[i].classList.remove('is-active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-active');
    void dots[i].offsetWidth; dots[i].classList.add('is-active');
    setFeat(); restart();
  };
  const restart = () => { clearTimeout(timer); timer = setTimeout(() => show(i + 1), DUR); };
  dots.forEach(d => d.addEventListener('click', () => show(+d.dataset.go)));
  $('#featAdd').addEventListener('click', () => addToCart(feat.dataset.id));
  setFeat(); restart();
  // swipe
  let x0 = null;
  hero.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
})();

/* ---------- product carousel ---------- */
const TABS = {
  best: ['gold-mix', 'velvet-merlot', 'pink-pearl', 'golden-glamour', 'sienna', 'cotton-candy', 'bright-winter', 'rose-quartz'],
  art: PRODUCTS.filter(p => p.cat === 'art').map(p => p.id),
  solid: PRODUCTS.filter(p => p.cat === 'solid').map(p => p.id),
  glam: PRODUCTS.filter(p => p.cat === 'glam').map(p => p.id)
};
const card = p => {
  const off = p.compare ? Math.round((1 - p.price / p.compare) * 100) : 0;
  return `<article class="card">
    <div class="card__media">
      <div class="badges">${off ? `<span class="badge badge--sale">-${off}%</span>` : ''}${p.badge ? `<span class="badge">${p.badge}</span>` : ''}</div>
      <button class="wish" aria-label="Add ${p.name} to wishlist"><svg><use href="#i-heart"/></svg></button>
      <img src="${img(p.img, 600)}" alt="${p.name} semi-cured gel nail strips" loading="lazy">
      <img src="${img(p.img2, 600)}" alt="" loading="lazy">
      <button class="quick" data-add="${p.id}"><svg><use href="#i-plus"/></svg> Quick add</button>
    </div>
    <div class="card__info">
      <div class="card__top"><div class="card__rating">${STAR5}<span>(${REVIEWS[p.id]})</span></div><span class="swatch" style="background:${p.sw}"></span></div>
      <h3>${p.name}</h3>
      <p class="card__type">Semi-cured gel strips · 20 pcs</p>
      <p class="price">${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</p>
    </div>
  </article>`;
};
const grid = $('#products');
const renderTab = key => {
  grid.classList.add('fade');
  setTimeout(() => { grid.innerHTML = TABS[key].map(id => card(byId(id))).join(''); grid.scrollLeft = 0; grid.classList.remove('fade'); updateBar(); }, 250);
};
const updateBar = () => {
  const bar = $('#prodBar'), max = grid.scrollWidth - grid.clientWidth;
  const w = Math.max(grid.clientWidth / grid.scrollWidth * 100, 12);
  bar.style.width = w + '%'; bar.style.left = (max > 0 ? grid.scrollLeft / max : 0) * (100 - w) + '%';
};
grid.addEventListener('scroll', updateBar, { passive: true });
addEventListener('resize', updateBar);
$$('.tab').forEach(t => t.addEventListener('click', () => { $$('.tab').forEach(x => x.classList.remove('is-active')); t.classList.add('is-active'); renderTab(t.dataset.tab); }));
$$('[data-scroll]').forEach(b => b.addEventListener('click', () => { const c = grid.querySelector('.card'); grid.scrollBy({ left: +b.dataset.scroll * (c.offsetWidth + 24), behavior: 'smooth' }); }));
renderTab('best');
document.addEventListener('click', e => { const w = e.target.closest('.wish'); if (w) w.classList.toggle('on'); });

/* ---------- starter kit ---------- */
(() => {
  const shades = ['gold-mix', 'velvet-merlot', 'pink-pearl', 'golden-glamour', 'cotton-candy', 'bright-winter', 'sienna'];
  let sel = shades[0];
  $('#kitSwatches').innerHTML = shades.map((id, n) => `<button class="kit__sw${n ? '' : ' is-active'}" data-shade="${id}" aria-label="${byId(id).name}"><img src="${img(byId(id).img, 120)}" alt=""></button>`).join('');
  $$('.kit__sw').forEach(b => b.addEventListener('click', () => { $$('.kit__sw').forEach(x => x.classList.remove('is-active')); b.classList.add('is-active'); sel = b.dataset.shade; $('#kitShadeName').textContent = byId(sel).name; }));
  $('#kitAdd').addEventListener('click', () => addToCart('kit:' + sel));
})();

/* ---------- reviews ---------- */
$$('[data-rev]').forEach(b => b.addEventListener('click', () => { const t = $('#revTrack'), c = t.querySelector('.review'); t.scrollBy({ left: +b.dataset.rev * (c.offsetWidth + 24), behavior: 'smooth' }); }));

/* ---------- cart ---------- */
const FREE_SHIP = 35, BUNDLE_QTY = 3, BUNDLE_OFF = .15;
let cart = [{ id: 'pink-pearl', qty: 1 }, { id: 'gold-mix', qty: 1 }];
const itemData = id => {
  if (id.startsWith('kit:')) {
    const s = byId(id.slice(4));
    return { name: 'Starter Kit', sub: 'Shade: ' + s.name + ' + LED lamp', price: 18.68, compare: 21.98, img: s.img, strips: 1 };
  }
  const p = byId(id);
  return { name: p.name, sub: p.cat === 'tool' ? 'Compact LED/UV lamp' : 'Gel strips · 20 pcs', price: p.price, compare: p.compare, img: p.img, strips: p.cat === 'tool' ? 0 : 1 };
};
const cartEl = $('#cart');
function addToCart(id, open = true) {
  const f = cart.find(c => c.id === id);
  f ? f.qty++ : cart.push({ id, qty: 1 });
  renderCart();
  const b = $('#bagCount'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  if (open) openCart(); else toast(id);
}
function renderCart() {
  let sub = 0, save = 0, count = 0, strips = 0;
  $('#cartItems').innerHTML = cart.map(c => {
    const d = itemData(c.id); count += c.qty; strips += d.strips * c.qty;
    sub += d.price * c.qty; if (d.compare) save += (d.compare - d.price) * c.qty;
    return `<li><img src="${img(d.img, 200)}" alt="${d.name}"><div>
      <div class="ci__top"><h5>${d.name}<small>${d.sub}</small></h5><div class="ci__price">${money(d.price * c.qty)}${d.compare ? `<s>${money(d.compare * c.qty)}</s>` : ''}</div></div>
      <div class="ci__bottom"><div class="qty"><button data-q="-1" data-id="${c.id}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${c.qty}</span><button data-q="1" data-id="${c.id}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
      <button class="ci__rm" data-rm="${c.id}"><svg><use href="#i-trash"/></svg>Remove</button></div></div></li>`;
  }).join('');
  // bundle: 3+ strip sets -> 15% off strips
  let bundle = 0;
  if (strips >= BUNDLE_QTY) {
    cart.forEach(c => { const d = itemData(c.id); if (d.strips && !c.id.startsWith('kit:')) bundle += d.price * c.qty * BUNDLE_OFF; });
    $('#bundleNudge').classList.add('done'); $('#bundleMsg').innerHTML = `Bundle unlocked! <b>15% off</b> your gel strip sets applied`;
  } else {
    $('#bundleNudge').classList.remove('done');
    const need = BUNDLE_QTY - strips; $('#bundleMsg').innerHTML = `Add <b>${need} more set${need > 1 ? 's' : ''}</b> and get <b>15% off</b> all your sets`;
  }
  sub -= bundle; save += bundle;
  $('#bagCount').textContent = count;
  $('#cartCount').textContent = `(${count})`;
  $('#cartTotal').textContent = money(sub);
  $('#cartSave').textContent = '−' + money(save);
  $('#cartSave').parentElement.style.display = save ? '' : 'none';
  const pct = Math.min(sub / FREE_SHIP * 100, 100);
  $('#shipBar').style.width = pct + '%'; $('.ship__truck').style.left = Math.max(pct, 4) + '%';
  $('#shipMsg').innerHTML = sub >= FREE_SHIP ? `🎉 You've unlocked <b>free shipping</b>` : `You're <b>${money(FREE_SHIP - sub)}</b> away from <b>free shipping</b>`;
  cartEl.classList.toggle('empty', !cart.length);
  renderUpsells();
}
function renderUpsells() {
  const inCart = new Set(cart.map(c => c.id));
  const hasLamp = inCart.has('uv-nail-lamp') || cart.some(c => c.id.startsWith('kit:'));
  const pool = [...(hasLamp ? [] : ['uv-nail-lamp']), 'golden-glamour', 'velvet-merlot', 'cotton-candy', 'sienna', 'rose-quartz', 'hot-pink'].filter(id => !inCart.has(id)).slice(0, 5);
  $('#upsellTrack').innerHTML = pool.map(id => { const p = byId(id); return `<div class="up">
    <img src="${img(p.img, 300)}" alt="${p.name}">
    ${id === 'uv-nail-lamp' ? '<span class="up__tag">Needed to cure</span>' : '<span class="up__tag">Pairs well</span>'}
    <h6>${p.name}</h6><p>${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</p>
    <button data-up-add="${id}"><svg><use href="#i-plus"/></svg> Add</button></div>`; }).join('');
}
cartEl.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up-add]');
  if (q) { const c = cart.find(x => x.id === q.dataset.id); c.qty += +q.dataset.q; if (c.qty < 1) cart = cart.filter(x => x !== c); renderCart(); }
  if (rm) { cart = cart.filter(x => x.id !== rm.dataset.rm); renderCart(); }
  if (up) addToCart(up.dataset.upAdd);
  if (e.target.closest('[data-close]')) closeCart();
});
$$('[data-up]').forEach(b => b.addEventListener('click', () => { const t = $('#upsellTrack'); t.scrollBy({ left: +b.dataset.up * t.clientWidth / 2, behavior: 'smooth' }); }));
document.addEventListener('click', e => { const a = e.target.closest('[data-add]'); if (a) addToCart(a.dataset.add); });

const overlay = $('#overlay');
function openCart() { closeAll(); cartEl.classList.add('on'); overlay.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); }
function closeCart() { cartEl.classList.remove('on'); overlay.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); }
function closeAll() { closeCart(); $('#search').classList.remove('on'); $('#mnav').classList.remove('on'); }
$('#openCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeAll);
renderCart();

/* ---------- toast ---------- */
let tt;
function toast(id) {
  const d = itemData(id); $('#toastImg').src = img(d.img, 120); $('#toastName').textContent = d.name;
  $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 3000);
}
$('#toastView').addEventListener('click', () => { $('#toast').classList.remove('on'); openCart(); });

/* ---------- search ---------- */
const search = $('#search'), si = $('#searchInput');
const renderResults = q => {
  const list = PRODUCTS.filter(p => p.name.toLowerCase().includes(q.toLowerCase())).slice(0, 6);
  $('#searchResults').innerHTML = list.map(p => `<a href="#shop" data-sr><img src="${img(p.img, 240)}" alt="">${p.name}<span class="price">${money(p.price)}</span></a>`).join('');
};
const openSearch = () => { closeAll(); search.classList.add('on'); overlay.classList.add('on'); renderResults(''); setTimeout(() => si.focus(), 300); };
$('#openSearch').addEventListener('click', openSearch);
$('#closeSearch').addEventListener('click', closeAll);
si.addEventListener('input', () => renderResults(si.value));
search.addEventListener('click', e => { if (e.target.closest('a')) closeAll(); });
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') closeAll();
});

/* ---------- mobile nav ---------- */
$('#burger').addEventListener('click', () => { closeAll(); $('#mnav').classList.add('on'); overlay.classList.add('on'); });
$('#closeMnav').addEventListener('click', closeAll);
$$('#mnav a').forEach(a => a.addEventListener('click', closeAll));

/* ---------- newsletter ---------- */
$('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.innerHTML = '<p style="padding:14px 20px;margin:0;color:#fff;font-weight:700">You\'re in! Check your inbox for your 10% code ✨</p>'; });

/* ---------- marquee duplicate + reveal ---------- */
const mt = $('.marquee__track'); mt.innerHTML += mt.innerHTML;
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.sec-head, .styles, .carousel, .how__media, .how__copy, .kit__media, .kit__copy, .compare, .reviews__summary, .reviews__track, .ugc, .about__media, .about__copy, .faq__intro, .faq__list').forEach(el => { el.classList.add('reveal'); io.observe(el); });
