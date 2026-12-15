(function () {
  var DAYS = [
    ['Store set up and the Home page', 7, 'Shopify theme set up with your fonts, colors, header and footer, then the Home page built from the mockup.', 'A private Shopify preview link with the Home page, on desktop and phone.'],
    ['Pets and Floors', 6, 'Both use-case pages, with the size guides, designs and how-it-works sections.', 'Pets and Floors in the preview, clickable from the menu.'],
    ['Care, Our Story and Contact', 7, 'The last three content pages, including the contact form routing.', 'Every page from the mockup live in the preview.'],
    ['Wholesale page and accounts', 6, 'Wholesale page, the access request form, plus login, sign-up and account pages in your style.', 'Submit a test request and see it arrive in your Shopify admin.'],
    ['Product page and products', 5, 'Your product page design built, and your designs, sizes and prices loaded.', 'Real products with your photos, on the real product page.'],
    ['Wholesale access and pricing', 7, 'Company accounts, the wholesale catalog and prices, hidden from visitors, plus the approval email.', 'Approve a test shop yourself and watch prices appear for them only.'],
    ['Ordering rules and the finishing work', 5, 'Minimum of 5 per design and size, $10 per case shipping, then SEO, redirects, analytics and speed.', 'Place a test wholesale order end to end.'],
    ['Testing and launch', 3, 'Full check on phones, tablets and desktop, fixes, then we go live together.', 'Your store, live, with 30 days of support from here.']
  ];
  var OFF = ['12-24', '12-25', '12-31', '01-01'];
  var inp = document.getElementById('start'), tl = document.getElementById('tl');
  var fmt = function (d, o) { return d.toLocaleDateString('en-US', o); };
  function isWork(d) {
    var md = ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    return d.getDay() % 6 !== 0 && OFF.indexOf(md) < 0;
  }
  function render() {
    var p = (inp.value || '2027-01-04').split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    while (!isWork(d)) d.setDate(d.getDate() + 1);
    tl.innerHTML = '';
    var last;
    DAYS.forEach(function (x, i) {
      if (i) { d.setDate(d.getDate() + 1); while (!isWork(d)) d.setDate(d.getDate() + 1); }
      last = new Date(d);
      var li = document.createElement('li');
      if (i === DAYS.length - 1) li.className = 'launch';
      li.innerHTML = '<div class="dt"><b>' + fmt(d, { day: 'numeric' }) + '</b>' + fmt(d, { weekday: 'short', month: 'short' }) + '</div><span class="pin"></span>' +
        '<div class="what"><h3>' + x[0] + '<em>Day ' + (i + 1) + ' · ' + x[1] + ' hrs</em></h3><p>' + x[2] + '</p></div>' +
        '<div class="see"><small>What you’ll see</small>' + x[3] + '</div>';
      tl.appendChild(li);
    });
    document.getElementById('liveDate').textContent = fmt(last, { weekday: 'long', month: 'long', day: 'numeric' });
    document.getElementById('liveNote').textContent = '46 hours of work over 8 working days, weekends and holidays skipped';
  }
  var t = new Date(); inp.min = t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
  inp.addEventListener('change', render);
  render();
})();
