/* Social Tap · customer pages: tracking link (shop/go/index.html?k=<campaign>&c=<creator>)
   Remembers which creator sent the customer (../../app/assets/st-link.js) and opens the page the campaign is linked to.
   If the campaign has no page yet, or the link is not valid, it says so in plain words with a way back to the shop. */
(function () {
  'use strict';
  const L = window.stLink, q = new URLSearchParams(location.search);
  const k = (q.get('k') || '').trim(), c = (q.get('c') || '').trim().toLowerCase();
  let res = { error: 'missing' };
  if (L && k && c && (L.CREATORS[c] || L.FACES[c])) res = L.arrive(k, c);
  if (res.href) { location.replace(res.href); return; }

  const S = window.SHOP;
  S.pages['go'] = function () {
    const biz = res.camp ? res.camp.biz : '';
    S.shell({ who: biz && S.SELLERS[biz] ? { seller: biz, home: '../index.html' } : { sub: 'Creator links', home: '../index.html' }, biz: 'none' });   // no credit line: there is no page to credit yet
    const unlinked = res.error === 'unlinked', who = res.camp && L ? L.BIZ[res.camp.biz] : '';
    document.title = (unlinked ? 'This link isn\'t connected to a page yet' : 'This link has expired') + ' · Social Tap';
    S.$('main').innerHTML = `<div class="sh-narrow"><div class="sh-card sh-center">
      <div class="sh-big-ic sh-big-ic--amber"><i class="ph-duotone ph-${unlinked ? 'link-break' : 'clock-countdown'}"></i></div>
      <h1 class="sh-h1">${unlinked ? 'This link isn\'t connected to a <em>page yet</em>' : 'This link has <em>expired</em>'}</h1>
      <p class="sh-p">${unlinked
        ? `${S.esc(who || 'The business')} is still setting up the page for this offer and will connect it soon. Try the link again later, or have a look at what's on Social Tap now.`
        : 'The offer this link was for may have ended, or the link was copied incompletely. You can still browse the shop.'}</p>
      <div class="sh-btns" style="justify-content:center"><a class="btn btn--pink btn--md" href="../index.html"><i class="ph-bold ph-storefront"></i>Go to the shop</a></div>
      <p class="sh-small sh-muted" style="margin:14px 0 0">Already ordered or booked? <a class="sh-link" href="../help/index.html">Help with an order</a> · <a class="sh-link" href="../manage-booking/index.html">Manage my booking</a></p>
    </div></div>`;
  };
})();
