/* Queen Souls — homepage concept V2. Product data from the live store catalogue. */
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

/* ---------- announcement ---------- */
(() => {
  const msgs = $$('.announce__msgs p'); let i = 0;
  const go = d => {
    const old = msgs[i]; old.classList.remove('is-active'); old.classList.add('is-out');
    setTimeout(() => old.classList.remove('is-out'), 650);
    i = (i + d + msgs.length) % msgs.length; msgs[i].classList.add('is-active');
  };
  let t = setInterval(() => go(1), 4500);
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => { clearInterval(t); go(+b.dataset.ann); t = setInterval(() => go(1), 4500); }));
})();

/* ---------- hero ---------- */
(() => {
  const frame = $('.hero__frame'), slides = $$('.slide'), navs = $$('.hnav');
  const DUR = 6500; let i = 0, timer;
  frame.style.setProperty('--dur', DUR / 1000 + 's');
  const show = n => {
    slides[i].classList.remove('is-active'); navs[i].classList.remove('is-active');
    i = (n + slides.length) % slides.length;
    navs.forEach((b, k) => b.classList.toggle('done', k < i));
    slides[i].classList.add('is-active'); void navs[i].offsetWidth; navs[i].classList.add('is-active');
    clearTimeout(timer); timer = setTimeout(() => show(i + 1), DUR);
  };
  navs.forEach(b => b.addEventListener('click', () => show(+b.dataset.go)));
  timer = setTimeout(() => show(1), DUR);
  let x0 = null;
  frame.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  frame.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
})();

/* ---------- ticker duplicate ---------- */
['.ticker__track', '.reel__track'].forEach(s => { const t = $(s); t.innerHTML += t.innerHTML; });

/* ---------- style panels ---------- */
const panels = $$('.panel');
panels.forEach(p => p.addEventListener('mouseenter', () => {
  if (matchMedia('(max-width:960px)').matches) return;
  panels.forEach(x => x.classList.toggle('is-open', x === p));
}));

/* ---------- products ---------- */
const TABS = {
  best: ['gold-mix', 'velvet-merlot', 'pink-pearl', 'golden-glamour', 'sienna', 'cotton-candy'],
  art: PRODUCTS.filter(p => p.cat === 'art').map(p => p.id).slice(0, 6),
  solid: PRODUCTS.filter(p => p.cat === 'solid').map(p => p.id).slice(0, 6),
  glam: PRODUCTS.filter(p => p.cat === 'glam').map(p => p.id).slice(0, 6)
};
const card = p => {
  const off = p.compare ? Math.round((1 - p.price / p.compare) * 100) : 0;
  return `<article class="pc">
    <div class="pc__img">
      ${off ? `<span class="pc__sale">−${off}%</span>` : ''}${p.badge ? `<span class="pc__tag">${p.badge}</span>` : ''}
      <button class="wish" aria-label="Add ${p.name} to wishlist"><svg><use href="#i-heart"/></svg></button>
      <img src="${img(p.img, 700)}" alt="${p.name} semi-cured gel nail strips" loading="lazy">
      <img src="${img(p.img2, 700)}" alt="" loading="lazy">
      <button class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg><span>Add to bag</span></button>
    </div>
    <div class="pc__meta"><div><h3>${p.name}</h3><p>Gel strips · 20 pcs</p></div><div class="pc__price">${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</div></div>
    <div class="pc__foot">${STAR5}<span>${REVIEWS[p.id]} reviews</span><i class="sw" style="background:${p.sw}"></i></div>
  </article>`;
};
const grid = $('#products');
const renderTab = k => {
  grid.classList.add('fade');
  setTimeout(() => { grid.innerHTML = TABS[k].map(id => card(byId(id))).join(''); grid.classList.remove('fade'); }, 250);
};
$$('.filter').forEach(f => f.addEventListener('click', () => { $$('.filter').forEach(x => x.classList.remove('is-active')); f.classList.add('is-active'); renderTab(f.dataset.tab); }));
renderTab('best');
document.addEventListener('click', e => { const w = e.target.closest('.wish'); if (w) w.classList.toggle('on'); });

/* ---------- how it works ---------- */
(() => {
  const how = $('.how'), steps = $$('#steps li'), imgs = $$('#howMedia img');
  let i = 0, t;
  const go = n => {
    steps[i].classList.remove('is-active'); imgs[i].classList.remove('is-active');
    i = (n + steps.length) % steps.length;
    void steps[i].offsetWidth; steps[i].classList.add('is-active'); imgs[i].classList.add('is-active');
    clearTimeout(t); t = setTimeout(() => go(i + 1), 4500);
  };
  steps.forEach((s, k) => s.querySelector('button').addEventListener('click', () => go(k)));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { if (!t) t = setTimeout(() => go(i + 1), 4500); how.classList.remove('paused'); }
    else { clearTimeout(t); t = null; how.classList.add('paused'); }
  }));
  io.observe(how);
})();

/* ---------- reviews ---------- */
(() => {
  const qs = $$('.quote'); let i = 0, t;
  const go = n => {
    qs[i].classList.remove('is-active'); i = (n + qs.length) % qs.length; qs[i].classList.add('is-active');
    $('#qNow').textContent = String(i + 1).padStart(2, '0'); $('#qBar').style.left = (i * 25) + '%';
    clearInterval(t); t = setInterval(() => go(i + 1), 7000);
  };
  $$('[data-q]').forEach(b => b.addEventListener('click', () => go(i + +b.dataset.q)));
  t = setInterval(() => go(i + 1), 7000);
})();

/* ---------- cart ---------- */
const FREE_SHIP = 35, BUNDLE_QTY = 3, BUNDLE_OFF = .15;
let cart = [{ id: 'pink-pearl', qty: 1 }, { id: 'gold-mix', qty: 1 }];
const itemData = id => { const p = byId(id); return { name: p.name, sub: p.cat === 'tool' ? 'Compact LED/UV lamp' : 'Gel strips · 20 pcs', price: p.price, compare: p.compare, img: p.img, strips: p.cat === 'tool' ? 0 : 1 }; };
const cartEl = $('#cart');
function addToCart(id) {
  const f = cart.find(c => c.id === id); f ? f.qty++ : cart.push({ id, qty: 1 });
  renderCart();
  const b = $('#bagCount'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  openCart();
}
function renderCart() {
  let sub = 0, save = 0, count = 0, strips = 0;
  $('#cartItems').innerHTML = cart.map(c => {
    const d = itemData(c.id); count += c.qty; strips += d.strips * c.qty;
    sub += d.price * c.qty; if (d.compare) save += (d.compare - d.price) * c.qty;
    return `<li><img src="${img(d.img, 220)}" alt="${d.name}"><div class="ci">
      <div class="ci__top"><h5>${d.name}<small>${d.sub}</small></h5><div class="ci__price">${money(d.price * c.qty)}${d.compare ? `<s>${money(d.compare * c.qty)}</s>` : ''}</div></div>
      <div class="ci__bottom"><div class="qty"><button data-qty="-1" data-id="${c.id}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${c.qty}</span><button data-qty="1" data-id="${c.id}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
      <button class="ci__rm" data-rm="${c.id}">Remove</button></div></div></li>`;
  }).join('');
  let bundle = 0;
  const dots = $$('#bundleDots i'); dots.forEach((d, k) => d.classList.toggle('on', k < strips));
  if (strips >= BUNDLE_QTY) {
    cart.forEach(c => { const d = itemData(c.id); if (d.strips) bundle += d.price * c.qty * BUNDLE_OFF; });
    $('#bundleNudge').classList.add('done'); $('#bundleMsg').innerHTML = 'Bundle unlocked — <b>15% off</b> your gel strip sets';
  } else {
    $('#bundleNudge').classList.remove('done');
    const need = BUNDLE_QTY - strips; $('#bundleMsg').innerHTML = `Add <b>${need} more set${need > 1 ? 's' : ''}</b> and get <b>15% off</b> all your sets`;
  }
  sub -= bundle; save += bundle;
  $('#bagCount').textContent = count; $('#cartCount').textContent = count;
  $('#cartTotal').textContent = money(sub); $('#cartTotal2').textContent = money(sub);
  $('#cartSave').textContent = '−' + money(save); $('#saveRow').style.display = save ? '' : 'none';
  const pct = Math.min(sub / FREE_SHIP * 100, 100);
  $('#shipBar').style.width = pct + '%'; $('.ship__bar').classList.toggle('full', pct >= 100);
  $('#shipMsg').innerHTML = sub >= FREE_SHIP ? 'You\'ve unlocked <b>free shipping</b> ✦' : `You're <b>${money(FREE_SHIP - sub)}</b> away from free shipping`;
  cartEl.classList.toggle('empty', !cart.length);
  const inCart = new Set(cart.map(c => c.id));
  const pool = ['uv-nail-lamp', 'golden-glamour', 'velvet-merlot', 'cotton-candy', 'sienna', 'rose-quartz'].filter(id => !inCart.has(id)).slice(0, 3);
  $('#upsellList').innerHTML = pool.map(id => { const p = byId(id); return `<div class="up"><img src="${img(p.img, 160)}" alt="${p.name}"><div><b>${p.name}</b><small>${id === 'uv-nail-lamp' ? '<em>Needed to cure</em> · ' : ''}${money(p.price)}${p.compare ? ` <s>${money(p.compare)}</s>` : ''}</small></div><button data-up-add="${id}"><svg><use href="#i-plus"/></svg> Add</button></div>`; }).join('');
}
cartEl.addEventListener('click', e => {
  const q = e.target.closest('[data-qty]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up-add]');
  if (q) { const c = cart.find(x => x.id === q.dataset.id); c.qty += +q.dataset.qty; if (c.qty < 1) cart = cart.filter(x => x !== c); renderCart(); }
  if (rm) { cart = cart.filter(x => x.id !== rm.dataset.rm); renderCart(); }
  if (up) addToCart(up.dataset.upAdd);
  if (e.target.closest('[data-close]')) closeAll();
});
document.addEventListener('click', e => { const a = e.target.closest('[data-add]'); if (a) addToCart(a.dataset.add); });
const overlay = $('#overlay');
function openCart() { closeAll(); cartEl.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); overlay.classList.add('on'); document.body.classList.add('lock'); }
function closeAll() { [cartEl, $('#search'), $('#mnav')].forEach(x => { x.classList.remove('on'); x.setAttribute('aria-hidden', 'true'); }); overlay.classList.remove('on'); document.body.classList.remove('lock'); }
$('#openCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeAll);
overlay.addEventListener('click', closeAll);
renderCart();

/* ---------- search ---------- */
const search = $('#search'), si = $('#searchInput');
const renderResults = q => {
  const list = PRODUCTS.filter(p => p.name.toLowerCase().includes(q.toLowerCase())).slice(0, 6);
  $('#searchResults').innerHTML = list.map(p => `<a href="#shop"><img src="${img(p.img, 260)}" alt=""><b>${p.name}</b><small>${money(p.price)}</small></a>`).join('');
};
const openSearch = () => { closeAll(); search.classList.add('on'); overlay.classList.add('on'); renderResults(''); setTimeout(() => si.focus(), 350); };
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
$('#toastView').addEventListener('click', openCart);

/* ---------- newsletter ---------- */
$('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.outerHTML = '<p class="news__done">You\'re in — check your inbox for your 10% code ✦</p>'; });

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
$$('.head, .panels, .shop, .how__media, .how__copy, .vs, .reviews__score, .quotes, .statement, .values, .faq__intro, .faq__list, .news').forEach(el => { el.classList.add('reveal'); io.observe(el); });
