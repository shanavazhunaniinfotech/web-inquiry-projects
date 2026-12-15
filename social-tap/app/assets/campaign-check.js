/* Social Tap · Campaign check (Neil, 15 Dec)
   Runs when a brand submits a campaign. If it finds bad language, contact details, prohibited
   products or misleading claims, the campaign is blocked ("Blocked: fix needed") with the reason
   shown to the brand. It can't go live until they edit it and it passes, or an admin clears it.
   Prototype: the "AI" here is a set of plain rules; the real check uses the "Campaign check" prompt in admin. */
(function () {
  var KEY = 'st-camp-blocked';
  var get = function () { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  var put = function (l) { try { localStorage.setItem(KEY, JSON.stringify(l.slice(0, 6))); } catch (e) { /* private mode */ } };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var RULES = [
    { rule: 'Bad language', re: /\b(fuck\w*|shit\w*|cunt\w*|bitch\w*|bastard\w*|wank\w*|twat\w*|bollocks|dickhead|piss(ed)? off|crap)\b/i, fix: 'Remove the swearing. Keep it friendly: creators and their followers will read it.' },
    { rule: 'Contact details', re: /[\w.+-]+@[\w-]+\.[\w.]{2,}/, fix: 'Remove the email address. Creators message you on Social Tap, so the deal and payment stay protected.' },
    { rule: 'Contact details', re: /(\+?44\s?7\d{3}|\b07\d{3})\s?\d{3}\s?\d{3}\b|\b0\d{2,4}\s?\d{3}\s?\d{3,4}\b/, fix: 'Remove the phone number. Creators message you on Social Tap instead.' },
    { strip: 1, rule: 'Contact details', re: /\b(dm|message|text|whatsapp|call|contact|email|ring|add)\b[^.!?\n]{0,30}@[a-z0-9_.]{3,}/i, fix: 'Don\'t ask people to contact an @handle. Tagging your account in posts is fine; contact happens on Social Tap.' },
    { strip: 1, rule: 'Contact details', re: /\b(https?:\/\/|www\.)\S+|\b[\w-]+\.(com|co\.uk|uk|net|org|io|shop)\b|wa\.me|linktr\.ee|bit\.ly/i, fix: 'Remove the link. Off-platform links take the deal off Social Tap. Add your website to your brand profile instead.' },
    { rule: 'Prohibited products', re: /\b(vape|vapes|vaping|e-?cig\w*|gambl\w*|casino|betting|bet now|slots|payday loan\w*|crypto\w*|bitcoin|forex|weapon\w*|knife|knives|firearm\w*|adult content|onlyfans|escort\w*|weight[- ]loss pills?|diet pills?|fat burner\w*|tobacco|cigarette\w*|cbd)\b/i, fix: 'This product is on Social Tap\'s banned list, so it can\'t be promoted here.' },
    { rule: 'Misleading claims', re: /\b(guarantee[ds]?|100% (results|success)|cures?|miracle|risk[- ]free|clinically proven|lose \d+\s?(kg|lbs?|pounds|stone)|get rich|double your money|no side effects|instant results|best in the world)\b/i, fix: 'Remove the promise. Say what people actually get instead, e.g. "try our new menu" rather than "guaranteed to love it".' }
  ];

  function check(text) {
    var out = [], seen = {};
    RULES.forEach(function (r) {
      var m = (r.strip ? text.replace(/[\w.+-]+@[\w-]+\.[\w.]{2,}/g, ' ') : text).match(r.re); // an email is reported once, not again as a link or @handle
      if (m && !seen[r.rule + r.fix]) { seen[r.rule + r.fix] = 1; out.push({ rule: r.rule, quote: m[0].trim(), fix: r.fix }); }
    });
    return out;
  }
  window.stCampaignCheck = check;

  // ---- brand / campaign-new: check on Launch ----
  var launch = document.querySelector('[data-done="../campaigns/"]');
  if (launch && document.getElementById('cn-name')) {
    var panel = document.createElement('div');
    panel.className = 'cc-block'; panel.id = 'cc-block'; panel.setAttribute('role', 'alert'); panel.hidden = true;
    launch.parentNode.insertBefore(panel, launch);
    var val = function (id) { var el = document.getElementById(id); return el ? el.value : ''; };
    window.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('[data-done="../campaigns/"]')) return;
      var name = val('cn-name').trim() || 'Winter Warmers Week';
      var text = [name, val('cn-desc'), val('cn-msg'), val('cn-do'), val('cn-dont')].join('\n');
      var res = check(text);
      var list = get().filter(function (c) { return c.title !== name; });
      if (!res.length) { put(list); panel.hidden = true; return; } // passed: let it launch
      e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
      var who = document.querySelector('#cn-who .opt.is-on');
      list.unshift({ title: name, type: who && who.dataset.who === 'broadcast' ? 'Broadcast' : 'Invite', reward: ((document.querySelector('[data-sum="per"]') || {}).textContent || '£60').trim(), reasons: res.map(function (r) { return r.rule + ': "' + r.quote + '". ' + r.fix; }), at: Date.now() });
      put(list);
      panel.innerHTML = '<div class="cc-head"><i class="ph-fill ph-shield-warning"></i><div><b>Blocked: fix needed</b><small>Our Campaign check found ' + res.length + ' thing' + (res.length > 1 ? 's' : '') + ' to fix before "' + esc(name) + '" can go live.</small></div></div>'
        + '<ul>' + res.map(function (r) { return '<li><b>' + r.rule + '</b><span>"' + esc(r.quote) + '"</span><small>' + r.fix + '</small></li>'; }).join('') + '</ul>'
        + '<p class="xs muted">Edit the campaign (Back), then press Launch again. If you think we got it wrong, message us and the team can clear it.</p>';
      panel.hidden = false; panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (window.stToast) stToast('Blocked: fix needed. See what to change above the Launch button');
    }, true);
  }

  // ---- brand / campaigns: show blocked campaigns with their reasons ----
  var head = document.querySelector('.page-head');
  if (head && /\/brand\/campaigns\//.test(location.pathname)) {
    var bl = get();
    if (bl.length) {
      var box = document.createElement('section');
      box.className = 'cc-block cc-list'; box.setAttribute('aria-label', 'Blocked campaigns');
      box.innerHTML = '<div class="cc-head"><i class="ph-fill ph-shield-warning"></i><div><b>' + bl.length + ' campaign' + (bl.length > 1 ? 's' : '') + ' blocked: fix needed</b><small>They can\'t go live until you edit them and they pass the Campaign check, or our team clears them.</small></div></div>'
        + '<ul>' + bl.map(function (c) { return '<li><b>' + esc(c.title) + ' <span class="badge b-red no-dot">Blocked: fix needed</span></b><small>' + c.reasons.map(esc).join('<br>') + '</small><a class="btn btn-sm btn-primary" href="../campaign-new/">Edit and resubmit</a></li>'; }).join('') + '</ul>';
      head.parentNode.insertBefore(box, head.nextSibling);
    }
  }
})();
