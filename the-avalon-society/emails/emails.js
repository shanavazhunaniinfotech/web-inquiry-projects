(function () {
  var TOP = '<div class="em-top"><span class="logo" role="img" aria-label="The Avalon Society"></span></div>';
  var FOOT = '<div class="em-f"><b>The Avalon Society</b>Rooted in ritual. Refined for the home.<br>theavalonsociety.com · @theavalonsociety</div>';
  var E = [
    {
      meta: ['We’ve got your wholesale request', 'Today, 9:14 AM'],
      body: TOP + '<div class="em-b"><p class="eb">Request received</p><h2>Thank you, Jamie. We’ll take it from here.</h2>' +
        '<p>Thanks for telling us about Willow &amp; Co. We look at every store by hand, so we can make sure The Avalon Society feels right on your shelves.</p>' +
        '<p>You’ll hear from us within two business days. In the meantime, here’s what you sent us:</p>' +
        '<dl class="em-card"><dt>Store</dt><dd>Willow &amp; Co · Home &amp; decor</dd><dt>Website</dt><dd>willowandco.shop</dd><dt>Interested in</dt><dd>Pets, Home</dd></dl>' +
        '<a class="btn btn-dark" href="../">Keep exploring the range</a></div>' + FOOT
    },
    {
      meta: ['You’re approved. Welcome to wholesale', 'Tomorrow, 10:02 AM'],
      body: TOP + '<div class="em-img"><img src="../img/wholesale-hero.jpg" alt="Rolled washable mats in printed designs"></div>' +
        '<div class="em-b"><p class="eb">Account approved</p><h2>Welcome in, Willow &amp; Co.</h2>' +
        '<p>Your wholesale account is open. Log in with this email address and you’ll see wholesale prices on every product, and you can order online anytime.</p>' +
        '<div class="em-terms"><div><small>Minimum</small><b>5 per design &amp; size</b></div><div><small>Shipping</small><b>$10 per case</b></div><div><small>Payment</small><b>Link after stock check</b></div></div>' +
        '<a class="btn btn-dark" href="../product/?as=approved">Start your first order</a>' +
        '<p style="font-size:15px;color:#6f675e">Questions about sizes or bestsellers for your store? Just reply to this email, it comes straight to us.</p></div>' + FOOT
    },
    {
      meta: ['Order AVS-1042 confirmed, here’s your payment link', 'Friday, 11:30 AM'],
      body: TOP + '<div class="em-b"><p class="eb">Order AVS-1042</p><h2>Good news, everything is in stock.</h2>' +
        '<p>Your order is ready to go. Pay securely with the link below and we’ll ship within two business days, with tracking.</p>' +
        '<table class="em-tbl"><tr><td>Arles Bleu<small>Pets mat · 24 x 36 in · 10 units</small></td><td>$190</td></tr>' +
        '<tr><td>Hana Blush<small>Pets mat · 16 x 24 in · 5 units</small></td><td>$70</td></tr>' +
        '<tr><td>Care 2-Pack<small>Care · 5 units</small></td><td>$160</td></tr>' +
        '<tr class="t"><td>Subtotal</td><td>$420</td></tr><tr class="t"><td>Shipping · 4 cases x $10</td><td>$40</td></tr>' +
        '<tr class="g"><td>Total</td><td>$460</td></tr></table>' +
        '<a class="btn btn-dark" href="#" onclick="return false">Pay securely</a>' +
        '<p style="font-size:15px;color:#6f675e">Need to change something before paying? Reply to this email and we’ll update the order.</p></div>' + FOOT
    }
  ];
  var tabs = document.querySelectorAll('.inbox button');
  function show(i) {
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); });
    document.getElementById('meta').innerHTML = '<b>' + E[i].meta[0] + '</b>From: The Avalon Society &lt;wholesale@theavalonsociety.com&gt;<br>To: Jamie at Willow &amp; Co · ' + E[i].meta[1];
    var el = document.getElementById('email');
    el.innerHTML = '<div class="em">' + E[i].body + '</div>';
  }
  tabs.forEach(function (t, i) { t.onclick = function () { show(i); }; });
  var q = parseInt(new URLSearchParams(location.search).get('e'), 10);
  show(q >= 1 && q <= 3 ? q - 1 : 0);
})();
