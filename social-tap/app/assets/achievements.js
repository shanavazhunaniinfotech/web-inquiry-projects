/* Social Tap · achievement badges (Neil, 15 Dec 8:41 PM)
   Earned by doing the work (successful campaigns, content that gets used, replying fast…), not by courses.
   They look different from the round course badges: a dark shield with a gold ribbon, and their own section.
   Renders into [data-achievements="creator|brand"]; add data-compact for the short row on a profile. */
(function () {
  var SETS = {
    creator: [
      { ic: 'rocket-launch', n: 'First collab', d: 'Finished your first campaign', got: 1, at: 'Mar 2026' },
      { ic: 'trophy', n: 'Campaign pro', d: '10 successful campaigns', got: 6, of: 10 },
      { ic: 'film-strip', n: 'Content used', d: 'A brand reused your content in its ads', got: 1, at: 'Oct 2026' },
      { ic: 'lightning', n: 'Quick replier', d: 'Replies to brands within 2 hours, 95% of the time', got: 1, at: 'Nov 2026' },
      { ic: 'star', n: '5-star creator', d: 'Average rating of 4.8 or more over 5 reviews', got: 1, at: 'Sep 2026' },
      { ic: 'handshake', n: 'Repeat partner', d: 'The same brand worked with you 3 times', got: 2, of: 3 },
      { ic: 'clock-countdown', n: 'Always on time', d: '10 deliveries before the deadline', got: 7, of: 10 },
      { ic: 'users-three', n: 'Local hero', d: '50 people visited a brand from your posts', got: 31, of: 50 }
    ],
    brand: [
      { ic: 'rocket-launch', n: 'First campaign', d: 'Launched your first campaign', got: 1, at: 'Sep 2026' },
      { ic: 'trophy', n: 'Campaign pro', d: '10 successful campaigns', got: 4, of: 10 },
      { ic: 'users-three', n: 'Community builder', d: 'Worked with 10 different creators', got: 1, at: 'Dec 2026' },
      { ic: 'lightning', n: 'Quick replier', d: 'Replies to creators within 4 hours, 95% of the time', got: 1, at: 'Nov 2026' },
      { ic: 'check-circle', n: 'Fast approver', d: 'Approves content within 2 days on average', got: 1, at: 'Oct 2026' },
      { ic: 'coins', n: 'Pays on time', d: '20 creator payments with no delay', got: 12, of: 20 },
      { ic: 'star', n: 'Great to work with', d: 'Creators rate you 4.8 or more', got: 0, of: 1 },
      { ic: 'film-strip', n: 'Content reuser', d: 'Reused creator content in 5 ads', got: 2, of: 5 }
    ]
  };
  function earned(a) { return !a.of; }
  function item(a) {
    var on = earned(a);
    return '<li class="ach' + (on ? ' is-on' : '') + '" title="' + a.d + '"><span class="ach-shield"><i class="ph-' + (on ? 'fill' : 'duotone') + ' ph-' + a.ic + '"></i></span>'
      + '<b>' + a.n + '</b><small>' + a.d + '</small>'
      + (on ? '<span class="ach-st"><i class="ph-fill ph-seal-check"></i>Earned ' + a.at + '</span>' : '<span class="ach-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + a.of + '" aria-valuenow="' + a.got + '"><span style="width:' + Math.round(a.got / a.of * 100) + '%"></span></span><span class="ach-st is-lock">' + a.got + ' of ' + a.of + '</span>') + '</li>';
  }
  document.querySelectorAll('[data-achievements]').forEach(function (box) {
    var role = box.dataset.achievements, list = SETS[role] || [], got = list.filter(earned), compact = box.hasAttribute('data-compact');
    var head = '<div class="ach-head"><div><h2><i class="ph-duotone ph-shield-star"></i>Achievement badges</h2><p>' + (role === 'brand'
      ? 'Earned by running good campaigns: hiring creators, approving fast and paying on time. Creators see them on your profile.'
      : 'Earned by your work on Social Tap: successful campaigns, content brands use, and replying fast. Brands see them on your profile.')
      + ' Different from course badges, which you get for finishing training.</p></div><span class="ach-count"><b>' + got.length + '</b> of ' + list.length + ' earned</span></div>';
    box.classList.add('ach-wrap'); if (compact) box.classList.add('ach-compact');
    box.innerHTML = head + '<ul class="ach-list">' + (compact ? got.concat(list.filter(function (a) { return !earned(a); }).slice(0, 2)) : list).map(item).join('') + '</ul>';
  });
})();
