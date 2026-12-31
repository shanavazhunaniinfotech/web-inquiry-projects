/* Social Tap: every collaboration opens its own page (QA B-076).
   collaboration/?c=<id> shows that creator (brand side) or that brand (creator side); without ?c it is Grind & Co. × Sarah M.
   The rows below are the same ones as in the My collaborations lists. Load BEFORE app.js.
   window.stCollab is set when a collaboration other than the demo one is open; dispute.js and the page script read it. */
(function () {
  var BRAND = /\/brand\//.test(location.pathname);
  // brand list: id, person, photo, name, verified, handle, network, followers, town, campaign, deliverables, due, fee, stage, progress, agreed on, kind.
  // This is THE record: Payments, the campaign pages, results and lists must add up to it (QA B-119 to B-127)
  var B = [
    ["sarah","sarah","ds-sarah","Sarah M.",true,"@sarahm_creates","instagram","12.4k followers","Manchester","Discover Our New Menu",["1× Instagram Reel","3× Instagram Stories"],"20 Dec 2026",150,"awaiting","2 of 4 submitted","2 Dec 2026","Product feature"],
    ["james","james","ds-james-r","James R.",true,"@jamesr.coffee","instagram","6.8k followers","Salford","Weekend Brunch Buzz",["1× TikTok video","1× Instagram Reel"],"22 Dec 2026",180,"awaiting","Both pieces submitted (2 of 2)","2 Dec 2026","Brand collaboration"],
    ["aisha","aisha","ds-aisha","Aisha K.",true,"@aishak_local","instagram","4.5k followers","Manchester","Discover Our New Menu",["2× Instagram posts","1× TikTok video"],"20 Dec 2026",120,"pending","Agreement not yet signed","","Lifestyle"],
    ["matt","matt","ds-matt","Matt T.",false,"@mattt.eats","tiktok","1.4k followers","Manchester","Weekend Brunch Buzz",["1× Instagram Reel","2× Instagram Stories"],"24 Nov 2026",90,"completed","All deliverables approved","6 Nov 2026","Experiences"],
    ["chloe","chloe","ds-chloe","Chloe B.",true,"@chloeb.wellness","instagram","28.7k followers","Manchester","Summer Tasting Series",["1× TikTok video","3× Instagram posts"],"12 Jun 2026",250,"completed","All deliverables approved","25 May 2026","Seasonal"],
    ["amy","amy","ds-amy","Amy L.",true,"@amyeats.mcr","instagram","9.6k followers","Salford","Weekend Brunch Buzz",["1× Instagram Reel","3× Instagram Stories"],"20 Dec 2026",150,"active","2 of 4 submitted","2 Dec 2026","Product feature"],
    ["aisha-2","aisha","ds-aisha","Aisha K.",true,"@aishak_local","instagram","4.5k followers","Manchester","Discover Our New Menu",["1× Instagram Story"],"18 Dec 2026",120,"awaiting","1 of 1 submitted","30 Nov 2026","Brand collaboration"],
    ["lily","lily","br-m2","Lily P.",true,"@lilyp.blooms","instagram","5.2k followers","Chorlton","Discover Our New Menu",["2× Instagram posts","1× TikTok video"],"20 Dec 2026",120,"pending","Agreement not yet signed","","Lifestyle"],
    ["ravi","ravi","hm-b-m3","Ravi S.",false,"@ravi.reviews","tiktok","4.2k followers","Didsbury","Pumpkin Spice Return",["1× Instagram Reel","2× Instagram Stories"],"20 Dec 2026",90,"active","2 of 3 submitted","28 Oct 2026","Experiences"],
    ["tom","tom","hb-worker","Tom H.",true,"@tomh_mcr","instagram","31.5k followers","Trafford","Oat Milk Swap",["1× TikTok video","3× Instagram posts"],"12 Jun 2026",250,"completed","All deliverables approved","25 May 2026","Seasonal"],
    ["priya","priya","hiw2-braids","Priya N.",false,"@priya.makes","instagram","7.9k followers","Manchester","Christmas Gift Cards",["1× Instagram Reel","3× Instagram Stories"],"20 Dec 2026",150,"active","2 of 4 submitted","29 Oct 2026","Product feature"],
    ["marcus","marcus","hiw2-sports","Marcus D.",true,"@marcus.moves","instagram","15.3k followers","Salford","New Year Detox Menu",["1× TikTok video","1× Instagram Reel"],"10 Jun 2026",180,"completed","All deliverables approved","23 May 2026","Brand collaboration"],
    ["ella","ella","hb-florist","Ella W.",true,"@ellaw.home","instagram","3.7k followers","Ancoats","Dog-Friendly Café",["2× Instagram posts","1× TikTok video"],"3 Jan 2027",120,"pending","Agreement not yet signed","","Lifestyle"],
    ["ben","ben","hb-chef","Ben C.",true,"@benc.cooks","tiktok","2.8k followers","Levenshulme","New Year Detox Menu",["1× Instagram Reel","2× Instagram Stories"],"12 Jun 2026",90,"completed","All deliverables approved","25 May 2026","Experiences"],
    ["daniel","daniel","ds-daniel","Daniel F.",false,"@danf.student","instagram","6.3k followers","Manchester","New Year Detox Menu",["1× TikTok video","3× Instagram posts"],"12 Jun 2026",250,"completed","All deliverables approved","25 May 2026","Seasonal"],
    ["matt-2","matt","ds-matt","Matt T.",false,"@mattt.eats","tiktok","1.4k followers","Manchester","Sunday Roast Pop-up",["1× Instagram Reel","3× Instagram Stories"],"20 Dec 2026",150,"active","2 of 4 submitted","27 Oct 2026","Product feature"],
    ["sarah-2","sarah","ds-sarah","Sarah M.",true,"@sarahm_creates","instagram","12.4k followers","Manchester","Summer Tasting Series",["1× Instagram Reel","3× Instagram Stories"],"12 Jun 2026",150,"completed","All deliverables approved","25 May 2026","Seasonal"],
    ["jamest","jamest","ds-james-t","James T.",true,"@jamest.films","instagram","5.1k followers","Stockport","Summer Tasting Series",["1× TikTok video","1× Instagram Reel"],"11 Jun 2026",120,"completed","All deliverables approved","24 May 2026","Seasonal"],
    ["amy-2","amy","ds-amy","Amy L.",true,"@amyeats.mcr","instagram","9.6k followers","Salford","Summer Tasting Series",["1× TikTok video","2× Instagram Stories"],"10 Jun 2026",120,"completed","All deliverables approved","23 May 2026","Seasonal"],
    ["matt-3","matt","ds-matt","Matt T.",false,"@mattt.eats","tiktok","1.4k followers","Manchester","Summer Tasting Series",["1× Instagram Reel","2× Instagram Stories"],"8 Jun 2026",80,"completed","All deliverables approved","21 May 2026","Seasonal"]
  ];
  // creator list: id, brand, logo colour, logo, campaign, status, fee, due or finished, deliverables
  var K = [
    ["grind","Grind & Co.","#4A2C1D","GRIND<br>&amp; CO.","Discover Our New Menu","Revisions requested",150.0,"20 Dec 2026",["1 Reel (30–60s)","3 Stories"]],
    ["glowskin","GlowSkin","#E8A0B4","GLOW<br>SKIN","UGC Video Series","Awaiting approval",1200.0,"17 Dec 2026",["3 UGC videos","(15–30s each)"]],
    ["localgym","Local Gym","#F08A24","LOCAL<br>GYM","Open Day Campaign","In production",500.0,"22 Dec 2026",["1 Reel (30–60s)","1 TikTok (30–60s)"]],
    ["travel","Travel Collective","#2C7DA0","TRAVEL<br>COLL.","Spring Escapes","Active",1250.0,"28 Dec 2026",["1 Feed post","3 Stories"]],
    ["pureskin","PureSkin","#9BC7B5","PURE<br>SKIN","New Range Reveal","Completed",300.0,"4 Dec 2026",["1 Reel (30s)"]],
    ["brightbricks","BrightBricks","#D94F3D","BRIGHT<br>BRICKS","Build & Create Series","Completed",650.0,"2 Dec 2026",["1 TikTok (30–45s)"]],
    ["mcr-eats","Manchester Eats","#E0592A","MCR<br>EATS","Local Spots","Completed",530.0,"2 Dec 2026",["1 Reel (30s)"]],
    ["grind-2","Grind & Co.","#4A2C1D","GRIND<br>&amp; CO.","Autumn Pumpkin Spice","Completed",180.0,"28 Nov 2026",["1 Reel (30s)"]],
    ["bloom","Bloom Beauty","#7B5CFF","BLOOM<br>BEAUTY","Glow Serum Launch","Completed",220.0,"20 Nov 2026",["1 TikTok (30–45s)"]],
    ["gym-2","Local Gym","#F08A24","LOCAL<br>GYM","Summer Shred","Completed",300.0,"30 Oct 2026",["1 Reel","2 Stories"]],
    ["travel-2","Travel Collective","#2C7DA0","TRAVEL<br>COLL.","City Breaks","Completed",400.0,"18 Oct 2026",["1 Feed post"]],
    ["glowskin-2","GlowSkin","#E8A0B4","GLOW<br>SKIN","Night Routine","Completed",350.0,"2 Oct 2026",["1 UGC video"]],
    ["green-leaf","Green Leaf Café","#3A7D44","GREEN<br>LEAF","Vegan Brunch","Completed",120.0,"19 Sep 2026",["4 Stories"]],
    ["brightbricks-2","BrightBricks","#D94F3D","BRIGHT<br>BRICKS","Back to School","Completed",280.0,"5 Sep 2026",["1 TikTok (60s)"]]
  ];
  // the briefs on the creator side: what it is, key messages, do's and don'ts (QA C-118)
  var BRIEF = {
    glowskin: ['Three short UGC videos that show the GlowSkin serum in a real morning routine. GlowSkin will use them on its own channels, so talk to the camera as you would to a friend.', ['Light, not sticky, and sinks in fast', 'Works for sensitive skin', 'One idea per video: texture, routine, result after a week'], ['Do film in natural light, with no filters', 'Do hold the bottle still so the name can be read', 'Don\'t make medical claims or show other skincare brands']],
    localgym: ['Get people in Manchester to come to the Open Day at Local Gym. Film a short visit: the welcome, the kit and a class, then say why you would go back.', ['The Open Day is free and open to everyone', 'Beginners are welcome, no membership needed', 'Tag Local Gym and add the booking link'], ['Do show real people training, with their OK', 'Do show the front desk and the class area', 'Don\'t talk about weight loss or show other gyms']],
    travel: ['Inspire your followers to book a spring trip with Travel Collective. Share one trip you would love to take and how easy it is to plan.', ['Spring Escapes: short breaks for March to May', 'Small groups and local guides', 'Tag Travel Collective and use #SpringEscapes'], ['Do use bright, outdoor photos', 'Do say what you would pack or do first', 'Don\'t promise prices or dates, link to the website instead']],
    pureskin: ['Reveal the new PureSkin range in one short Reel, from opening the box to first use.', ['Three new products in the range', 'Made for everyday use', 'Tag PureSkin'], ['Do show the textures close up', 'Do film in daylight', 'Don\'t use filters on skin']],
    brightbricks: ['Build one BrightBricks set on camera and show how much fun it is for all ages.', ['Easy to start, hard to put down', 'A good rainy day activity', 'Tag BrightBricks'], ['Do speed up the building part', 'Do show the finished model', 'Don\'t show children\'s faces without permission']],
    'mcr-eats': ['Take your followers to your favourite local food spots for the Manchester Eats guide.', ['Independent places only', 'Say what to order in each one', 'Tag Manchester Eats'], ['Do ask before filming staff', 'Do show the street and the sign', 'Don\'t include big chains']],
    'grind-2': ['Show Grind & Co.\'s pumpkin spice latte being made and tell people why it\'s worth the trip.', ['Back for autumn only', 'Made with real pumpkin and spices', 'Tag @grindandco'], ['Do show the drink being made', 'Do film in the café', 'Don\'t show other coffee brands']],
    bloom: ['Launch the Bloom Beauty Glow Serum with an honest first try.', ['New: the Glow Serum', 'Use it after cleansing', 'Tag Bloom Beauty'], ['Do show the texture on skin', 'Do share your honest opinion', 'Don\'t make medical claims']],
    'gym-2': ['Share a week of the Summer Shred classes at Local Gym.', ['Six classes a week', 'All levels welcome', 'Tag Local Gym'], ['Do show the warm-up and a class', 'Do name the coach', 'Don\'t talk about weight loss']],
    'travel-2': ['Share one great photo and tip for a Travel Collective city break.', ['Weekend city breaks by train', 'Local guides in each city', 'Tag Travel Collective'], ['Do use your own photo', 'Do give one useful tip', 'Don\'t promise prices']],
    'glowskin-2': ['Show GlowSkin as the last step of your night routine.', ['Use it before bed', 'A small amount is enough', 'For GlowSkin\'s own channels'], ['Do keep it calm and simple', 'Do show the bottle clearly', 'Don\'t use filters']],
    'green-leaf': ['Take people to a vegan brunch at Green Leaf Café in four Stories.', ['Everything on the menu is vegan', 'Brunch every weekend', 'Tag Green Leaf Café'], ['Do show the food close up', 'Do show the inside of the café', 'Don\'t compare it with other cafés']],
    'brightbricks-2': ['Show how BrightBricks fits into the first week back at school.', ['Good for quiet time after school', 'Small sets fit in a school bag', 'Tag BrightBricks'], ['Do show a full build', 'Do keep it under 60 seconds', 'Don\'t show school names or uniforms']]
  };
  // the creator's chats. Messages, the collaboration page and the dispute rule all read this one list (QA C-119, C-123)
  var VID = ['feed6', '0:12'];
  var KCHAT = {
    grind: [["", "Hi Sarah! We'd love to work with you on our new winter menu. Could you make 1 Instagram Reel and 3 Instagram Stories?", "1 Dec 09:42"], ["me", "Hi! Yes, I'd love to. Could you share the key messages and the budget?", "1 Dec 09:57 ✓✓"], ["", "It's all about our winter drinks and cakes, with a relaxed, authentic feel. We can offer £150 for the Reel and 3 Stories.", "1 Dec 10:12"], ["me", "That works for me. I've accepted the invitation 😊", "1 Dec 10:24 ✓✓"], ["", "The agreement is signed on both sides and your £150 is protected. Can't wait to see it!", "2 Dec 15:30"], ["me", "The first drafts are in: the Reel and 2 Stories. Let me know what you think.", "8 Dec 16:05 ✓✓"], ["", "Love the energy, Sarah! Both Stories are approved. Two small changes on the Reel, I've added them as feedback.", "Yesterday 11:17"], ["", "", "Yesterday 11:19", VID], ["me", "Thanks Neil! I'll film the pour and send version 2 over.", "Yesterday 11:40 ✓✓"], ["", "Thanks for the draft! Could you update the opening shot so it starts on the latte art pour, and say the winter menu is only here until February? The new version is due on 17 Dec.", "10:24"]],
    glowskin: [["", "Hi Sarah, we'd love 3 short UGC videos for our serum, 15 to 30 seconds each. The fee is £1,200 in all.", "1 Dec 11:05"], ["me", "Hi! I'd love to. I'll film them in my morning routine, in natural light.", "1 Dec 11:32 ✓✓"], ["me", "All 3 videos are uploaded and ready for you to check.", "6 Dec 15:10 ✓✓"], ["", "Thanks, we have your 3 videos. We'll reply by 17 Dec.", "Yesterday 14:20"]],
    localgym: [["", "Hi Sarah, the Open Day agreement is signed on both sides. It's 1 Reel and 1 TikTok for £500.", "2 Dec 10:15"], ["me", "Great, thank you! I'll film at the gym and send both before the deadline.", "2 Dec 10:40 ✓✓"], ["", "Hi Sarah! Just a reminder the Reel is due on 22 Dec, and the TikTok too. Shout if you need anything.", "Mon 09:30"]],
    travel: [["", "Hi Sarah, the agreement for Spring Escapes is signed. It's 1 Feed post and 3 Stories for £1,250.", "2 Dec 16:05"], ["me", "Thank you! I've read the brief and accepted it. Everything will be with you by 28 Dec.", "5 Dec 12:20 ✓✓"]],
    pureskin: [["me", "The New Range Reveal Reel is ready for you to check.", "3 Dec 10:12 ✓✓"], ["", "It's approved, thank you Sarah! Your £300 has moved to your Available balance.", "4 Dec 11:30"]],
    brightbricks: [["me", "The Build & Create video is uploaded.", "1 Dec 13:05 ✓✓"], ["", "Approved, we love it! Your £650 has moved to your Available balance.", "2 Dec 09:50"]],
    'mcr-eats': [["me", "The Local Spots Reel is ready for you.", "1 Dec 17:20 ✓✓"], ["", "Approved! Your £530 has moved to your Available balance.", "2 Dec 12:15"], ["", "Your Local Spots Reel did really well. Fancy a second one in January?", "Tue 10:05"]],
    bloom: [["me", "The Glow Serum video is uploaded.", "19 Nov 14:30 ✓✓"], ["", "Thank you, it looks lovely. It's approved and your £220 has been released.", "20 Nov 10:10"]]
  };
  var CAMP = { 'Discover Our New Menu': 'post12', 'Weekend Brunch Buzz': 'post2', 'Summer Tasting Series': 'post6', 'Sunday Roast Pop-up': 'hb-chef', 'Christmas Gift Cards': 'goal-launch', 'Oat Milk Swap': 'feed6', 'Pumpkin Spice Return': 'post6', 'Dog-Friendly Café': 'post3', 'New Year Detox Menu': 'post11' };
  var ABOUT = { 'Grind & Co.': ['Independent coffee house · Manchester', 'post6', 'feed6'], GlowSkin: ['Skincare brand', 'feed5', 'post8'], 'Local Gym': ['Gym · Manchester', 'feed4', 'post1', 'post5'], 'Travel Collective': ['Travel company', 'goal-aware', 'post3'], PureSkin: ['Skincare brand', 'feed5'], BrightBricks: ['Toy brand', 'post4'], 'Manchester Eats': ['Food guide · Manchester', 'post2', 'post9'], 'Bloom Beauty': ['Beauty brand', 'post8', 'feed5'], 'Green Leaf Café': ['Café · Manchester', 'post11', 'post3'] };
  var PERSON = { 'Sarah M.': 'sarah', 'James R.': 'james', 'James T.': 'jamest' };
  B.forEach(function (r) { PERSON[r[3]] = r[1]; });
  var read = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // the chats in Messages. The dispute rule counts these same messages, so the two never disagree (QA B-268, B-269)
  var CHAT = {
    'James R.': [["me", "Hi James, how is the brunch filming going?", "10:40 ✓✓"], ["", "Morning! Here is the first cut of the brunch Reel.", "10:52"], ["me", "Looks lovely. Could we see more of the eggs being served?", "11:01 ✓✓"], ["", "Done! The Reel and the TikTok are both ready for you to check.", "11:08"]],
    'Aisha K.': [["me", "Hi Aisha, we loved your Christmas market videos. We have sent you a work order for the new menu.", "Mon 09:30 ✓✓"], ["", "I would love to! Is there a brief I can read before I sign?", "Mon 10:14"]],
    'Matt T.': [["me", "Hi Matt, how is the Sunday Roast work going?", "Mon 15:02 ✓✓"], ["", "Two pieces are with you. The last two Stories are coming this weekend.", "Mon 16:40"]],
    'Lily P.': [["", "Hi! Would flowers on the tables work for the new menu photos? I think it would look lovely.", "4 Dec 14:10"]],
    'Ella W.': [["me", "Hi Ella, would you and your dog like to try the café?", "2 Dec 16:30 ✓✓"], ["", "Yes please! I will read the agreement this week.", "2 Dec 17:05"]],
    'Priya N.': [["me", "Hi Priya, can you share the first gift card pieces?", "30 Nov 09:02 ✓✓"], ["", "Two are ready and uploaded. The other two will follow soon.", "30 Nov 11:45"]],
    'Ravi S.': [["", "The pumpkin latte Reel is done. One Story left to film.", "26 Nov 12:00"]],
    'Daniel F.': [["me", "Thanks Daniel, the detox menu posts went down really well. Payment released.", "12 Jun 17:05 ✓✓"], ["", "Payment received, thank you! Happy to do more.", "12 Jun 17:30"]]
  };
  var CHATCAMP = { 'James R.': 'Weekend Brunch Buzz', 'Matt T.': 'Sunday Roast Pop-up', 'Aisha K.': 'Discover Our New Menu', 'Lily P.': 'Discover Our New Menu', 'Ella W.': 'Dog-Friendly Café', 'Priya N.': 'Christmas Gift Cards', 'Ravi S.': 'Pumpkin Spice Return', 'Daniel F.': 'New Year Detox Menu' };
  function chatOf(key) { var k = key.split('|'); return CHATCAMP[k[1]] === k[0] ? CHAT[k[1]] : null; }
  // creator side: new files sent from the collaboration page, { grind: { s3: {file, dur, note, at} }, localgym: { p0: … } }
  function sentOf(id) { return read('st-cr-sent', {})[id] || {}; }
  function reelSent() { var g = read('st-fb-state', {}).grind; return !!(g && g.sent); }
  // one row of the creator's list as an object. The status follows what was sent (QA C-111)
  function work(k) {
    var del = k[8].filter(function (t) { return !/^\(/.test(t); }), all = del.reduce(function (t, d) { return t + (parseInt(d, 10) || 1); }, 0), label = k[5], n = Object.keys(sentOf(k[0])).length;
    if (k[0] === 'grind') { if (reelSent()) label = 'Awaiting approval'; }
    else if (label === 'Awaiting approval') n = all;
    else if (label !== 'Completed' && n >= all) label = 'Awaiting approval';
    return { id: k[0], who: k[1], bg: k[2], mk: k[3], camp: k[4], label: label, fee: k[6], due: k[7], del: del, all: all, sent: n, done: label === 'Completed', img: k[0] === 'grind' ? 'post12' : (ABOUT[k[1]] || [0, 'post6'])[1], sub: (ABOUT[k[1]] || [''])[0], url: '../collaboration/' + (k[0] === 'grind' ? '' : '?c=' + k[0]) };
  }
  // links may name a collaboration by its id, an older id or the brand's name
  var plain = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''); };
  function workId(s) {
    if (!s || /^direct-/.test(s)) return s;
    if (s === 'gym') return 'localgym'; if (s === 'localgym-2') return 'gym-2';
    var h = K.filter(function (k) { return k[0] === s; })[0] || K.filter(function (k) { return plain(k[0]) === plain(s) || plain(k[1]) === plain(s); })[0]; return h ? h[0] : s;
  }
  function chatHtml(id) {
    var k = K.filter(function (q) { return q[0] === id; })[0];
    return (KCHAT[id] || []).map(function (m) {
      var time = '<time>' + m[2] + '</time>';
      if (m[3]) return '<div class="msg"><span class="logo-mark" style="width:34px;height:34px;font-size:8px;background:' + k[2] + '">' + k[3] + '</span><div class="mg-video"><div class="thumb vp-on" role="button" tabindex="0" aria-label="Play video message from ' + esc(k[1]) + '" style="cursor:pointer"><img src="../../../img/' + m[3][0] + '.jpg" alt="Video message from ' + esc(k[1]) + '"><span class="play"><i class="ph-fill ph-play"></i></span><span class="dur">' + m[3][1] + '</span></div></div></div>';
      return m[0] ? '<div class="msg me"><img class="av av-sm" src="../../../img/ds-sarah.jpg" alt=""><div class="bub">' + esc(m[1]) + time + '</div></div>' : '<div class="msg"><span class="logo-mark" style="width:34px;height:34px;font-size:8px;background:' + k[2] + '">' + k[3] + '</span><div class="bub">' + esc(m[1]) + time + '</div></div>';
    }).join('');
  }
  // messages each side has sent on a collaboration
  function base(key) {
    if (key === 'demo') return { brand: 2, creator: 4 }; // Grind & Co. and Sarah M.
    var kc = /\|Sarah M\.$/.test(key) && K.filter(function (k) { return k[4] + '|Sarah M.' === key && KCHAT[k[0]]; })[0];
    if (kc) { var mine = KCHAT[kc[0]].filter(function (m) { return m[0]; }).length; return { brand: KCHAT[kc[0]].length - mine, creator: mine }; }
    var c = chatOf(key); if (c) { var me = c.filter(function (m) { return m[0]; }).length; return { brand: me, creator: c.length - me }; }
    var x = read('st-direct-camps', []).some(function (d) { return key === d.title + '|' + d.creator; }) ? 2 : 1;
    return { brand: x, creator: x };
  }
  function msgs(key) { var b = base(key), s = read(key === 'demo' ? 'st-collab-msgs' : 'st-msgs:' + key, {}); return { brand: Math.max(b.brand, s.brand || 0), creator: Math.max(b.creator, s.creator || 0) }; }
  function bump(key, side) { var c = msgs(key); c[side]++; try { localStorage.setItem(key === 'demo' ? 'st-collab-msgs' : 'st-msgs:' + key, JSON.stringify(c)); } catch (e) { /* private mode */ } }
  // one row as an object, with its pieces counted: total, sent (submitted), ok (approved)
  function obj(r) {
    var all = r[10].reduce(function (t, d) { return t + (parseInt(d, 10) || 1); }, 0), n = +((r[14].match(/(\d+) of \d+/) || [0, 0])[1]), done = r[13] === 'completed' || (r[13] === 'awaiting' && window.stApprovals && stApprovals.isDone(r[3]));
    return { id: r[0], person: r[1], img: r[2] + '.jpg', who: r[3], handle: r[5], fol: r[7], town: r[8], camp: r[9], del: r[10], due: r[11], fee: r[12], stage: done ? 'completed' : r[13], agreed: r[15], all: all, ok: done ? all : 0, sent: done ? 0 : n, url: '../collaboration/' + (r[0] === 'sarah' ? '' : '?c=' + r[0]) };
  }
  // results per collaboration: reach, engagement rate %, conversions. One source for Analytics, Overview and Measure your impact (QA B-149 to B-151)
  var RES = { sarah: [12100, 9.4, 22], 'aisha-2': [8100, 7.0, 14], james: [8200, 8.1, 12], matt: [3100, 7.4, 5], amy: [4700, 7.9, 8], ravi: [12000, 6.7, 17] };
  function result(o, i) {
    var k = i % 5, x = RES[o.id], reach = !(o.ok + o.sent) ? 0 : x ? x[0] : Math.round(parseFloat(o.fol) * 1000 * [0.31, 0.62, 0.55, 0.48, 1.6][k] / 100) * 100;
    var eng = Math.round(reach * (x ? x[1] : [6.8, 5.1, 4.2, 5.6, 7.1][k]) / 100);
    return { reach: reach, eng: eng, conv: !reach ? 0 : x ? x[2] : Math.round(o.fee * [0.09, 0.12, 0.11, 0.1, 0.12][k]), now: !!x };
  }
  window.stCollabs = {
    result: result, CLICK: 0.32897, SEEN: 2.24, // link clicks per engagement, impressions per person reached
    today: new Date(2026, 11, 10), // the day the demo is on
    all: function () { return B.map(obj); }, get: function (id) { return B.filter(function (r) { return r[0] === id; }).map(obj)[0] || null; }, img: function (title) { return (CAMP[title] || 'post6') + '.jpg'; },
    url: function (title) { return '../campaign/?c=' + title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'); }, // the campaign's own page (QA B-136)
    who: function (name) { return B.filter(function (r) { return r[3] === name; }).map(obj)[0] || null; },
    camp: function (title) { return B.map(obj).filter(function (o) { return o.camp === title; }); },
    person: function (name) { return PERSON[name] || ''; },
    // the page of the collaboration with this creator (the list if there is none)
    link: function (name) { var r = B.filter(function (q) { return q[3] === name && q[13] !== 'pending'; })[0]; return !r ? '../collaborations/' : '../collaboration/' + (r[0] === 'sarah' ? '' : '?c=' + r[0]); },
    msgs: msgs, bump: bump, chat: function (name) { return CHAT[name] || []; },
    // creator side
    work: function () { return K.map(work); }, workId: workId, chatHtml: chatHtml, hasChat: function (id) { return !!KCHAT[id]; }, sentOf: sentOf, reelSent: reelSent, plain: plain
  };

  var id = new URLSearchParams(location.search).get('c');
  if (!BRAND) id = workId(id);
  if (!/\/collaboration\//.test(location.pathname) || !id || id === (BRAND ? 'sarah' : 'grind')) return;

  // ---- read the chosen collaboration ----
  var D = null, dc = /^direct-/.test(id) && read('st-direct-camps', []).filter(function (c) { return 'direct-' + c.id === id; })[0];
  var day = function (d, o) { return d.toLocaleDateString('en-GB', o || { day: 'numeric', month: 'short', year: 'numeric' }); };
  if (dc) {
    var x = new Date(dc.due), dd = isNaN(x) ? dc.due : day(x), who0 = BRAND ? dc.creator : 'Grind & Co.', b0 = B.filter(function (r) { return r[3] === dc.creator; })[0];
    D = BRAND ? { who: who0, img: b0 ? b0[2] : 'ds-james-t', ok: b0 ? b0[4] : true, handle: b0 ? b0[5] : '', net: b0 ? b0[6] : '', fol: b0 ? b0[7] : '', town: b0 ? b0[8] : 'Manchester' } : { who: who0, bg: '#4A2C1D', mk: 'GRIND<br>&amp; CO.' };
    D.camp = dc.title; D.del = [String(dc.del)]; D.due = dd; D.fee = +dc.fee || 0; D.stage = 'active'; D.sub = 0; D.okd = 0; D.label = 'Active';
  } else if (BRAND) {
    var r = B.filter(function (q) { return q[0] === id; })[0];
    if (r) {
      D = { who: r[3], img: r[2], ok: r[4], handle: r[5], net: r[6], fol: r[7], town: r[8], camp: r[9], del: r[10], due: r[11], fee: r[12], stage: r[13] };
      var n = (r[14].match(/(\d+) of \d+/) || [0, 0])[1];
      D.okd = /complete/.test(r[14]) ? +n : 0; D.sub = /submitted/.test(r[14]) ? +n : 0;
      if (D.stage === 'awaiting' && window.stApprovals && stApprovals.isDone(D.who)) D.stage = 'completed';
      D.label = { awaiting: 'Awaiting approval', pending: 'Pending agreement', active: 'In progress', completed: 'Completed' }[D.stage];
    }
  } else {
    var k = K.filter(function (q) { return q[0] === id; })[0];
    if (k) {
      var wk = work(k), rg = k[8].join(' ').match(/(\d+)–(\d+)s/);
      D = { id: id, who: k[1], bg: k[2], mk: k[3], camp: k[4], label: wk.label, fee: k[6], due: k[7], del: wk.del, okd: 0, sub: 0, range: rg ? [+rg[1], +rg[2]] : null };
      D.stage = D.label === 'Completed' ? 'completed' : D.label === 'Awaiting approval' ? 'awaiting' : 'active';
    }
  }
  if (!D) return;
  D.first = BRAND ? D.who.split(' ')[0] : D.who; D.key = D.camp + '|' + (BRAND ? D.who : 'Sarah M.');
  var done = D.stage === 'completed', pend = D.stage === 'pending';
  var money = function (v) { return '£' + v.toLocaleString('en-GB'); }, money2 = function (v) { return '£' + v.toLocaleString('en-GB', { minimumFractionDigits: 2 }); };

  // ---- one entry per piece of content ----
  var P = [];
  D.del.forEach(function (t) {
    var m = t.match(/^(\d+)\s*[×x]?\s*(.*)$/), n = m ? +m[1] : 1, what = (m ? m[2] : t).replace(/\s*\(.*\)/, '');
    var nm = /reel/i.test(what) ? 'Instagram Reel' : /stor/i.test(what) ? 'Instagram Story' : /tiktok/i.test(what) ? 'TikTok video' : /ugc/i.test(what) ? 'UGC video' : /post/i.test(what) ? 'Instagram post' : what;
    for (var i = 1; i <= n; i++) P.push({ name: nm + (n > 1 ? ' ' + i : ''), tag: nm.replace('Instagram ', '').replace(/^post$/, 'Post').replace(' video', '') + (n > 1 ? ' ' + i : ''), vid: !/post/.test(nm), ic: /Reel/.test(nm) ? 'film-strip' : /Story/.test(nm) ? 'circles-three' : /post/.test(nm) ? 'image' : 'video-camera' });
  });
  var T = P.length;
  if (!BRAND && D.stage === 'awaiting') D.sub = T;
  if (done) { D.okd = T; D.sub = 0; }
  var pool = (BRAND ? [CAMP[D.camp] || 'post6', 'feed6', 'feed8', 'post6', 'post3'] : ABOUT[D.who].slice(1)).filter(function (v, i, a) { return a.indexOf(v) === i; });
  P.forEach(function (p, i) { p.key = 'p' + i; p.img = pool[i % pool.length]; p.st = i < D.okd ? 'approved' : i < D.okd + D.sub ? 'submitted' : !pend && i === D.okd + D.sub ? 'making' : 'todo'; });
  if (!BRAND && !done) { // files sent from this page count piece by piece
    var got = sentOf(D.id || id), next = false;
    P.forEach(function (p) { p.sent = got[p.key]; p.st = p.sent || D.stage === 'awaiting' ? 'submitted' : next ? 'todo' : 'making'; if (p.st === 'making') next = true; });
    if (!next && D.stage === 'active') { D.stage = 'awaiting'; D.label = 'Awaiting approval'; }
  }
  var ST = { approved: ['b-green', 'Approved'], submitted: ['b-blue', 'Submitted'], making: ['b-amber', 'In production'], todo: ['', 'Not started'] };
  var bad = function (p, x) { return '<span class="badge ' + ST[p.st][0] + (x || '') + '"' + (p.st === 'submitted' ? ' data-st="' + p.key + '"' : '') + '>' + ST[p.st][1] + '</span>'; };
  var ready = P.filter(function (p) { return p.st === 'submitted'; }), have = P.filter(function (p) { return p.st === 'submitted' || p.st === 'approved'; });

  // ---- dates, worked back from the due date ----
  var due = new Date(D.due), at = function (n) { return isNaN(due) ? D.due : day(new Date(+due - n * 864e5)); }, sh = function (n) { return at(n).replace(/ \d{4}$/, ''); };
  var old = done && due < new Date(2026, 11, 1), agreed = dc ? 'Agreed in Messages' : pend ? 'Not signed yet' : r && r[15] ? r[15] : old || done ? at(18) : '2 Dec 2026';
  var made = dc ? 'By ' + sh(7) : pend ? 'After you both sign' : done ? sh(17) + ' – ' + sh(10) : (r && r[15] ? r[15].replace(/ \d{4}$/, '') : '3 Dec') + ' – ' + sh(10), rev = sh(10) + ' – ' + sh(3), post = sh(3) + ' – ' + sh(0);
  var stage = done ? 9 : pend ? 1 : D.stage === 'awaiting' ? 3 : 2;
  function steps(list) {
    return list.map(function (s) {
      var c = stage > s[0] ? 'done' : stage === s[0] ? 'now' : '';
      return '<div class="tl-item ' + c + '"><span class="tl-dot"><i class="ph-bold ph-' + (c === 'done' ? 'check' : s[1]) + '"></i></span><div><b>' + s[2] + '</b><small>' + esc(s[3]) + '</small></div>' + (s[4] ? '<small class="muted">' + esc(s[4]) + '</small>' : '') + '</div>';
    }).join('');
  }
  // changes the example names, photo, price and campaign wherever they stand in the page
  function swap(map) {
    var re = new RegExp(Object.keys(map).sort(function (a, b) { return b.length - a.length; }).map(function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'g'), f = function (s) { return s.replace(re, function (m) { return map[m]; }); };
    $$('main, .modal').forEach(function (root) {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t; while ((t = w.nextNode())) if (re.test(t.nodeValue)) { re.lastIndex = 0; t.nodeValue = f(t.nodeValue); }
      $$('[alt], [data-toast], [placeholder]', root).forEach(function (e) { ['alt', 'data-toast', 'placeholder'].forEach(function (a) { if (e.hasAttribute(a)) e.setAttribute(a, f(e.getAttribute(a))); }); });
    });
  }
  function put(sel, html, root) { var e = $(sel, root); if (e) e.innerHTML = html; return e; }
  function drop(e) { if (e) e.remove(); }
  function toTab(a) { a.setAttribute('href', '#messages'); a.setAttribute('data-to-msgs', ''); }
  // Message buttons open the messages of this collaboration
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-to-msgs]'); if (!a) return; e.preventDefault();
    var t = $('.tabs [data-tab="messages"]'); if (t) { t.click(); t.scrollIntoView({ block: 'center' }); }
  });
  var li = function (ic, b, s, right) { return '<div class="li"><div class="li-ic"><i class="ph-duotone ph-' + ic + '"></i></div><div class="li-main"><b>' + b + '</b><small>' + esc(s) + '</small></div>' + (right || '') + '</div>'; };

  if (BRAND) brandPage(); else creatorPage();
  document.title = D.who + ' · ' + D.camp + ' | Social Tap';
  window.stCollab = D;

  function brandPage() {
    var F = esc(D.first), W = esc(D.who), fee = money(D.fee), av = '../../../img/' + D.img + '.jpg', overview = $('[data-pane="overview"]');
    swap({ 'Sarah M.': D.who, Sarah: D.first, 'Discover Our New Menu': D.camp, '£180': money(D.fee + 30), '£150.00': money2(D.fee), '£150': fee, 'so she can': 'so they can', '17 Dec 2026': at(3), 'all four pieces': T > 1 ? 'all ' + T + ' pieces' : 'the content', 'all 4 pieces are': T > 1 ? 'all ' + T + ' pieces are' : 'the content is' });
    $$('img[src$="ds-sarah.jpg"]').forEach(function (i) { i.src = av; });
    // top
    var h = $('.co-id h1'); h.innerHTML = W + (D.ok ? ' <i class="ph-fill ph-seal-check"></i>' : '');
    var cls = { instagram: 'ig', tiktok: 'tt', youtube: 'yt' }[D.net];
    put('.co-id .socials', (D.handle ? '<span><i class="ph-fill ph-' + D.net + '-logo c-' + cls + '"></i>' + esc(D.handle) + ' · ' + esc(D.fol) + '</span>' : '') + '<span><i class="ph-fill ph-map-pin pk"></i>' + esc(D.town) + ', UK</span>' + (PERSON[D.who] ? '<a class="link" href="../people/?person=' + PERSON[D.who] + '">View profile <i class="ph-bold ph-arrow-right"></i></a>' : ''));
    $('.co-link img').src = '../../../img/' + (CAMP[D.camp] || 'post6') + '.jpg'; if (BRAND && r) $('.co-link').href = window.stCollabs.url(D.camp);
    var o = $('[data-overall]'); o.textContent = D.label; o.className = 'badge ' + { awaiting: 'b-amber', pending: 'b-purple', active: 'b-green', completed: 'b-blue' }[D.stage];
    toTab($('.co-right a.btn'));
    // overview
    $('.co-col .card > p', overview).textContent = 'Work with ' + D.first + ' on ' + D.camp + ' to reach more local people and bring them in to Grind & Co.';
    var fx = $$('.co-facts .co-fact span:last-child', overview).filter(function (s) { return !s.classList.contains('co-ic'); });
    fx[0].textContent = pend ? 'Until ' + D.due : dc ? 'Until ' + D.due : (done ? at(18) : '2 Dec 2026') + ' – ' + D.due; fx[2].textContent = D.town;
    var cards = $$('.co-col:nth-child(2) > .card', overview), cd = cards[0];
    $$('.co-check', cd).forEach(drop);
    cd.insertAdjacentHTML('beforeend', D.del.map(function (t) { return '<div class="co-check"><i class="ph-bold ph-check"></i>' + esc(t) + '</div>'; }).join(''));
    var sub = cards[1], pct = Math.round(have.length / T * 100);
    $('h2 .muted', sub).textContent = '(' + have.length + ' of ' + T + ')';
    put('.co-sub', have.slice(0, 2).map(function (p) { return '<div><div class="thumb tall"><img src="../../../img/' + p.img + '.jpg" alt="' + esc(p.name) + '">' + (p.vid ? '<span class="play"><i class="ph-fill ph-play"></i></span>' : '') + '<span class="dur">' + esc(p.tag) + '</span></div>' + bad(p) + '</div>'; }).join(''), sub);
    if (!have.length) $('.co-sub', sub).outerHTML = '<div class="note"><i class="ph-duotone ph-hourglass-medium"></i>' + (pend ? 'Nothing here yet. ' + F + ' starts after you both sign the agreement.' : 'Nothing here yet. We\'ll tell you when ' + F + ' sends the first piece.') + '</div>';
    var ra = $('[data-review-acts]', sub), keys = ready.map(function (p) { return p.key; }).join(' ');
    if (!ready.length) drop(ra); else { $('[data-approve]', ra).dataset.approve = keys; $('[data-item]', ra).dataset.item = keys; }
    $('[data-progress-txt]').textContent = have.length + ' of ' + T + (done ? ' approved' : ' delivered') + ' (' + pct + '%)'; $('[data-progress-bar]').style.setProperty('--w', pct + '%');
    if (pend) put('[data-funds]', '<small class="muted">Protected funds</small><div><span class="badge no-dot mt-8"><i class="ph-bold ph-shield"></i>Not funded yet</span></div><p class="small muted mt-8">You add the ' + fee + ' once you both sign the agreement.</p>');
    if (done) put('[data-funds]', '<small class="muted">Payment</small><div><span class="badge b-blue no-dot mt-8"><i class="ph-fill ph-check-circle"></i>Paid out</span></div><p class="small muted mt-8">' + fee + ' was released to ' + F + ' after you approved the content.</p>');
    put('.co-tl', steps([[1, 'signature', 'Agreement confirmed', agreed], [2, 'video-camera', 'Content in production', made], [3, 'eye', 'Content review', rev], [5, 'coins', 'Completion &amp; payment', (done ? '' : 'By ') + D.due]]), overview);
    // content and approvals
    var pn = $('[data-pending-n]'); pn.textContent = ready.length; pn.hidden = !ready.length;
    put('[data-pane="content"] .grid', P.map(function (p) {
      var on = p.st === 'submitted' || p.st === 'approved';
      return '<div class="stack" style="gap:10px"><div class="thumb tall"' + (on ? '' : ' style="display:grid;place-items:center;background:' + (p.st === 'making' ? 'var(--pink-50)' : '#F6F3F6') + '"') + '>' + (on ? '<img src="../../../img/' + p.img + '.jpg" alt="">' + (p.vid ? '<span class="play"><i class="ph-fill ph-play"></i></span>' : '') + '<span class="tl badge b-ink no-dot">' + esc(p.tag) + '</span>' : '<i class="ph-duotone ph-' + (p.st === 'making' ? 'hourglass-medium' : 'circle-dashed') + '" style="font-size:40px;color:var(--' + (p.st === 'making' ? 'pink' : 'muted') + ')"></i>') + '</div>'
        + '<div class="co-it"><b class="strong small">' + esc(p.name) + '</b>' + bad(p) + '</div><small class="muted">' + (p.st === 'approved' ? 'Approved by you' : p.st === 'submitted' ? 'Waiting for you to review' : 'Due ' + esc(at(3))) + '</small>'
        + (p.st === 'submitted' ? '<div class="row wrap" style="gap:6px" data-acts="' + p.key + '"><button class="btn btn-xs btn-primary" data-approve="' + p.key + '">Approve</button><button class="btn btn-xs btn-ghost" data-open="m-changes" data-item="' + p.key + '">Request changes</button></div><div class="co-tools"><button class="btn btn-xs btn-soft" type="button" data-aicheck="' + p.key + '"><i class="ph-fill ph-sparkle"></i>Check with AI</button><button class="btn btn-xs btn-ghost" type="button" data-thread="' + p.key + '"><i class="ph-bold ph-chat-teardrop-text"></i>Feedback <span class="n" data-cn="' + p.key + '">1</span></button></div>' : '') + '</div>';
    }).join(''));
    // timeline
    var tl = $('[data-pane="timeline"]');
    put('.co-tl', steps([[0, 'paper-plane-tilt', dc ? 'Campaign agreed in Messages' : F + ' invited to campaign', dc ? 'You both accepted the campaign card' : 'You sent an invite from Find my people', dc ? '' : done ? sh(22) : '28 Nov'], [1, 'signature', 'Agreement confirmed', pend ? 'Waiting for both signatures' : 'Both signed · funds protected', pend || dc ? '' : agreed.replace(/ \d{4}$/, '')], [2, 'video-camera', 'Content in production', have.length && !done ? have.length + ' of ' + T + ' pieces ' + (ready.length ? 'sent' : 'approved') : D.first + ' makes the content', made], [3, 'eye', 'Content review', ready.length ? ready.length + ' of ' + T + (T > 1 ? ' pieces' : ' piece') + ' waiting for you' : 'You approve or ask for changes', rev], [4, 'share-network', 'Posting window', D.first + ' posts approved content', post], [5, 'coins', 'Completion &amp; payment', fee + (done ? ' released to ' : ' goes to ') + D.first, (done ? '' : 'By ') + sh(0)]]), tl);
    var me = '<img class="av av-sm" src="' + av + '" alt="">';
    put('.list', (done ? li('coins', fee + ' released', at(0)) : '') + have.slice().reverse().map(function (p) { return '<div class="li">' + me + '<div class="li-main"><b>' + esc(p.name) + (p.st === 'approved' ? ' approved' : ' submitted') + '</b><small>' + (done ? esc(at(4)) : 'This week') + '</small></div></div>'; }).join('') + (pend ? li('file-text', 'Agreement ready to sign', 'Waiting for both of you') : li('shield-check', fee + ' protected', agreed) + li('signature', 'Agreement signed by both', agreed)), tl);
    // agreement
    var ag = $('[data-pane="agreement"]'), ps = $$('.co-doc > p', ag);
    $('.co-doc .muted', ag).textContent = pend ? 'Draft · not signed yet' : dc ? 'Agreed in Messages' : 'Signed ' + agreed;
    if (pend) { var sb = $('.co-doc .badge', ag); sb.className = 'badge b-purple no-dot'; sb.textContent = 'Waiting for signatures'; }
    put('.co-doc ul', D.del.map(function (t) { return '<li>' + esc(t) + ' for ' + esc(D.camp) + '</li>'; }).join(''), ag);
    ps[1].textContent = 'Content submitted by ' + at(3) + '. Posted between ' + sh(3) + ' and ' + D.due + '.';
    var sg = $$('.co-sign > div', ag);
    if (pend) {
      sg.forEach(function (s) { $('.sig', s).textContent = '—'; $$('small', s)[1].textContent = 'Not signed yet'; });
      sg[0].insertAdjacentHTML('beforeend', '<button type="button" class="btn btn-primary btn-sm mt-12" data-sign><i class="ph-bold ph-signature"></i>Sign agreement</button>');
      $('[data-sign]', ag).addEventListener('click', function () { $('.sig', sg[0]).textContent = 'Grind & Co.'; $$('small', sg[0])[1].textContent = 'Signed today'; $('.co-doc .badge', ag).textContent = 'Waiting for ' + D.first; this.remove(); if (window.stToast) stToast('Signed. ' + D.first + ' has been asked to sign too'); });
    } else sg.forEach(function (s) { $$('small', s)[1].textContent = dc ? 'Agreed in Messages' : agreed; });
    // messages and payments
    var ms = $('[data-pane="messages"]'); drop($('.co-chat-head .link', ms)); if (!D.ok) drop($('.co-chat-head .ph-seal-check', ms));
    var say = pend ? ['Hi! I\'ve read the agreement for ' + D.camp + '. Happy to go ahead once we\'ve both signed.', 'Great, we\'ll sign it this week.'] : done ? ['That\'s everything sent. Thank you, I loved working on ' + D.camp + '!', 'Thank you ' + D.first + ', it all looks great. Payment is released.'] : ready.length ? ['Hi! I\'ve sent ' + (ready.length > 1 ? ready.length + ' pieces' : 'the ' + ready[0].name) + ' for ' + D.camp + '. Let me know what you think.', 'Thanks ' + D.first + ', we\'ll review it shortly.'] : ['Hi! All going well with ' + D.camp + '. The next piece is on its way.', 'Lovely, thanks for the update ' + D.first + '.'];
    var was = chatOf(D.key); // the same chat as in Messages, where there is one
    put('.msgs', was ? was.map(function (m) { return '<div class="msg' + (m[0] ? ' me">' : '">' + me) + '<div class="bub">' + esc(m[1]) + '<time>' + m[2] + '</time></div></div>'; }).join('') : '<div class="msg">' + me + '<div class="bub">' + esc(say[0]) + '</div></div><div class="msg me"><div class="bub">' + esc(say[1]) + '</div></div>', ms);
    drop($('.tabs [data-tab="messages"] .n'));
    var py = $('[data-pay-card]'), big = $$('.co-big', py), bd = $('.card-head .badge', py), rel = $('[data-toast^="Payment is released"]');
    if (done || pend) {
      big[1].textContent = '£0'; big[2].textContent = done ? fee : '£0'; $('.bar span', py).style.setProperty('--w', done ? '100%' : '0%');
      bd.className = 'badge no-dot' + (done ? ' b-blue' : ''); bd.textContent = done ? 'Paid out' : 'Not funded yet';
      $('.bar + small', py).textContent = done ? 'All done. Nothing left to pay.' : 'You add the money once you both sign the agreement';
      put('.list', done ? li('shield-check', 'Funds protected', agreed + ' · Visa ending 4242', '<span class="num">' + money2(D.fee) + '</span>') + li('coins', 'Released to ' + W, at(0), '<span class="badge b-green">Paid</span>') : li('file-text', 'Waiting for the agreement', 'No money has been taken'), py);
      var hs = $$('[data-pane="payments"] .tl-item'); hs.forEach(function (t, i) { t.className = 'tl-item ' + (done ? 'done' : i ? '' : 'now'); });
      if (done) drop(rel); else rel.dataset.toast = 'There is nothing to release yet. Sign the agreement first';
    } else { $('.list small', py).textContent = (dc ? '' : agreed + ' · ') + 'Visa ending 4242'; if (D.okd) $('.bar + small', py).textContent += ' (' + D.okd + ' of ' + T + ' so far)'; }
    D.keys = ready.map(function (p) { return p.key; }); D.total = T;
    D.items = {}; ready.forEach(function (p) { D.items[p.key] = { name: p.name, img: p.img, thread: [{ who: D.who, t: 'Here\'s the ' + p.name + ' for ' + D.camp + '. Let me know if you\'d like anything changed.', time: 'This week' }] }; });
  }

  function creatorPage() {
    var W = esc(D.who), fee = money(D.fee), info = ABOUT[D.who], mk = function (e) { e.style.background = D.bg; e.innerHTML = D.mk; }, ov = $('[data-pane="overview"]');
    var wait = D.stage === 'awaiting', nS = have.length, REPLY = '17 Dec 2026', early = D.id === 'glowskin', sentOn = early ? '6 Dec 2026' : 'Today'; // 7 days to reply
    var brandChat = K.filter(function (q) { return q[1] === D.who && KCHAT[q[0]]; })[0], chatUrl = '../messages/?with=' + (brandChat ? brandChat[0] : plain(D.who)) + '&name=' + encodeURIComponent(D.who);
    var lab = { completed: 'b-green', awaiting: 'b-blue', active: D.label === 'Active' ? 'b-pink' : 'b-green' }[D.stage];
    // top
    var h = $('.page-head h1'), w = D.camp.split(' '), last = w.pop(); h.innerHTML = esc(w.join(' ')) + ' <span class="pk">' + esc(last) + '</span>';
    $('.page-head p').textContent = 'Your collaboration with ' + D.who + '.';
    var by = $$('.who small', $('.cd-hero'))[0]; by.textContent = info[0];
    $('.cd-hero .thumb img').src = '../../../img/' + info[1] + '.jpg';
    var hb = $('.cd-hero .badge'); hb.className = 'badge ' + lab; hb.textContent = D.label;
    var left = Math.round((due - new Date(2026, 11, 10)) / 864e5);
    put('.cd-facts', '<div><small>Deliverables</small><b>' + D.del.map(esc).join('<br>') + '</b></div><div><small>' + (done ? 'Finished' : wait ? 'Brand replies by' : 'Due date') + '</small><b>' + esc(wait ? REPLY : D.due) + '</b>' + (wait ? '<br><small>Nothing for you to do</small>' : done || dc ? '' : '<br><small class="pk strong">' + left + ' days left</small>') + '</div><div><small>Payment</small><b>' + fee + '</b><br><small><i class="ph-fill ph-' + (done ? 'check-circle' : 'shield-check') + '" style="color:var(--green)"></i> ' + (done ? 'Paid' : 'Protected') + '</small></div><div><small>Progress</small><b>' + (done ? T + ' of ' + T + ' approved' : nS + ' of ' + T + ' sent') + '</b><div class="bar thin mt-8"><span style="--w:' + Math.round((done ? T : nS) / T * 100) + '%"></span></div></div>');
    // overview: what happens now
    var now = $('.card-soft', ov);
    now.innerHTML = '<div class="card-head"><h2><i class="ph-duotone ph-' + (done ? 'check-circle' : wait ? 'hourglass-medium' : 'video-camera') + '"></i>' + (done ? 'Completed' : wait ? 'Waiting for approval' : nS ? 'Next: send the rest' : 'Next: make your content') + '</h2></div><p>' + (done ? W + ' approved everything and your payment has been released. Nice work!' : wait ? 'You have sent everything, so there is nothing to do now. ' + W + ' will approve it or ask for changes by ' + REPLY + '.' : nS ? 'You have sent ' + nS + ' of ' + T + ' pieces. Please send the rest by ' + esc(D.due) + '.' : 'Upload your first piece and ' + W + ' will review it. Please send everything by ' + esc(D.due) + '.') + '</p>'
      + '<div class="row wrap mt-16">' + (done ? '<a class="btn btn-ghost btn-sm" href="../earnings/"><i class="ph-bold ph-coins"></i>View earnings</a>' : wait ? '' : '<button class="btn btn-primary btn-sm" data-open="m-upload"><i class="ph-bold ph-upload-simple"></i>Upload content</button>') + '<a class="btn btn-ghost btn-sm" data-to-msgs href="#messages"><i class="ph-bold ph-chat-circle-dots"></i>Message brand</a></div>';
    var br = now.nextElementSibling, uls = $$('ul', br), own = D.who === 'Grind & Co.';
    var bf = BRIEF[D.id], lis = function (l) { return l.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); };
    $('p', br).textContent = 'Show ' + D.camp + ' from ' + D.who + ' in your own relaxed, natural style, and tell your audience what you honestly think.';
    uls[0].innerHTML = '<li>' + esc(D.camp) + ' by ' + W + '</li><li>What you liked and who it\'s for</li><li>Tag ' + W + ' and mark the post #ad</li>';
    uls[1].innerHTML = '<li>Natural light, real reactions</li><li>Show ' + (own ? 'the drinks being made' : 'it in real life') + '</li><li>No competing brands in shot</li>';
    if (bf) { $('p', br).textContent = bf[0]; uls[0].innerHTML = lis(bf[1]); uls[1].innerHTML = lis(bf[2]); }
    var row = { approved: ['b-green', 'Approved'], submitted: ['b-blue', 'Awaiting approval'], making: ['b-amber', 'To do next'], todo: ['', 'Not started'] };
    $$('.card', ov).filter(function (c) { return /^Deliverables/.test(($('h2', c) || {}).textContent || ''); }).forEach(function (c) { put('.list', P.map(function (p) { return li(p.ic, esc(p.name), (p.vid ? 'Video · 1080 × 1920' : 'Photo') + (p.sent ? ' · ' + p.sent.file : ''), '<span class="badge ' + row[p.st][0] + '">' + row[p.st][1] + '</span>'); }).join(''), c); });
    // the side cards
    var kd = $$('aside .card', ov);
    put('.list', done ? '<div class="li"><div class="li-main"><b>Finished</b><small>Content approved and paid</small></div><span class="strong small">' + esc(sh(0)) + '</span></div>' : wait ? '<div class="li"><div class="li-main"><b>You sent everything</b><small>' + T + ' of ' + T + ' pieces</small></div><span class="strong small">' + sentOn.replace(/ \d{4}$/, '') + '</span></div><div class="li"><div class="li-main"><b>' + W + ' replies by</b><small>They approve it or ask for changes</small></div><span class="strong small pk">17 Dec</span></div>' : '<div class="li"><div class="li-main"><b>First drafts</b><small>3 days before the deadline</small></div><span class="strong small">' + esc(sh(3)) + '</span></div><div class="li"><div class="li-main"><b>All content due</b><small>Final deadline</small></div><span class="strong small pk">' + esc(sh(0)) + '</span></div>', kd[2]);
    $('.who b', kd[1]).textContent = D.who + ' team'; $('.who small', kd[1]).textContent = 'Usually replies within a day';
    put('.meta', '<span><i class="ph-duotone ph-storefront"></i>' + esc(info[0]) + '</span>', kd[1]);
    // content
    var ct = $('[data-pane="content"] .card'); $('.tabs [data-tab="content"] .n').textContent = T;
    $('.cd-sub', ct).parentElement.innerHTML = P.map(function (p) {
      var on = p.st === 'approved' || p.st === 'submitted';
      return '<div class="cd-sub"><div class="thumb"' + (on ? '' : ' style="display:grid;place-items:center;background:var(--pink-50)"') + '>' + (on ? '<img src="../../../img/' + p.img + '.jpg" alt="">' + (p.vid ? '<span class="play"><i class="ph-fill ph-play"></i></span>' : '') : '<i class="ph-duotone ph-plus-circle" style="font-size:34px;color:var(--pink)"></i>') + '</div><div><h3>' + esc(p.name) + '</h3><p class="small muted">' + (on ? done ? 'Approved ' + esc(at(1)) : 'Sent to ' + W + (p.sent ? ' ' + esc(p.sent.at) + ' · ' + esc(p.sent.file) : early ? ' on 6 Dec 2026' : '') : 'Not uploaded yet') + '</p><span class="badge ' + row[p.st][0] + ' mt-8">' + row[p.st][1] + '</span></div><div class="row wrap">' + (on ? '<a class="btn btn-sm btn-ghost" href="../../../img/' + p.img + '.jpg" download="' + esc(D.who + ' ' + p.name) + ' preview.jpg">Download</a>' : '<a class="btn btn-sm btn-soft" href="../studio/"><i class="ph-bold ph-magic-wand"></i>Make it in studio</a><button class="btn btn-sm btn-primary" data-open="m-upload" data-up="' + p.key + '">Upload</button>') + '</div></div>';
    }).join('');
    D.pieces = P.filter(function (p) { return p.st === 'making' || p.st === 'todo'; }).map(function (p) { return { key: p.key, name: p.name, video: p.vid && !/Story/.test(p.name), range: /Story/.test(p.name) ? null : D.range }; });
    if (wait) $$('.page-head [data-open="m-upload"], .card-head [data-open="m-upload"]').forEach(drop);
    // timeline
    put('[data-pane="timeline"] .tl-list', steps([[0, 'check', dc ? 'Campaign agreed in Messages' : 'Invitation accepted', dc ? 'You both accepted the campaign card' : 'You accepted the invitation from ' + D.who, dc ? '' : done ? at(19) : '1 Dec 2026'], [1, 'signature', 'Agreement signed', 'Both sides approved the agreement', dc ? '' : agreed], [1, 'shield-check', 'Payment protected', fee + ' held safely by Social Tap', dc ? '' : agreed], [2, 'upload-simple', 'Content uploaded', done || wait ? T + (T > 1 ? ' pieces' : ' piece') + ' sent' : nS + ' of ' + T + ' sent', done ? at(5) : wait ? sentOn : 'By ' + D.due], [3, 'eye', 'Content approved', D.who + ' checks your content', done ? at(1) : wait ? 'By ' + REPLY : 'After you upload'], [5, 'coins', 'Payment released', done ? 'Moved to your Available balance' : 'As soon as the brand approves', done ? at(0) : 'After approval']]));
    // agreement
    var ag = $('[data-pane="agreement"]');
    var tr = $$('.cd-terms li', ag); tr[0].innerHTML = '<b>Deliverables:</b> ' + D.del.map(esc).join(' and ') + '.'; tr[1].innerHTML = '<b>Deadline:</b> all content submitted by ' + esc(early ? '10 Dec 2026' : D.due) + '.';
    $$('.li-main small', ag).forEach(function (s) { s.textContent = dc ? 'Agreed in Messages' : 'Signed ' + agreed; });
    $$('.li-main b', ag)[1].textContent = D.who;
    // messages
    var ms = $('[data-pane="messages"]'); $('.card-head .link', ms).href = chatUrl; drop($$('a.btn', ms).pop()); drop($('.tabs [data-tab="messages"] .n'));
    var say = done ? ['Thank you Sarah, everything is approved. It was great working with you!', 'Thank you! I really enjoyed this one.'] : wait ? ['Hi Sarah, thanks for sending everything. We\'re looking through it now.', 'Great, let me know if you need any changes.'] : ['Hi Sarah, we\'re looking forward to seeing your ideas for ' + D.camp + '.', 'Thanks! I\'m filming this week and will upload soon.'];
    put('.msgs', KCHAT[D.id] ? chatHtml(D.id) : '<div class="msg"><span class="logo-mark" style="width:34px;height:34px;font-size:8px"></span><div class="bub">' + esc(say[0]) + '</div></div><div class="msg me"><img class="av av-sm" src="../../../img/ds-sarah.jpg" alt=""><div class="bub">' + esc(say[1]) + '</div></div>', ms);
    // payment
    if (done) {
      $$('[data-pay-card]').forEach(function (c) { $$('.cd-steps > div', c).forEach(function (x) { x.className = 'on'; }); $('p.muted', c).textContent = 'Released to you on ' + D.due + '.'; });
      var pb = $('[data-pane="payment"] .card-head .badge'); pb.className = 'badge b-green'; pb.textContent = 'Paid'; drop($('[data-pane="payment"] .note'));
      $('h2', kd[0]).innerHTML = '<i class="ph-duotone ph-check-circle"></i>Payment'; drop($('.page-head [data-open="m-upload"]')); drop($('.card-head [data-open="m-upload"]', ct));
    }
    $$('.logo-mark', $('main')).forEach(mk);
    $$('.page-head .actions a, aside a').forEach(function (a) { if (/Message brand/.test(a.textContent)) toTab(a); });
    $$('[data-pane="agreement"] a[href^="../messages/"]').forEach(toTab);
    swap({ 'Grind & Co.': D.who, '£150.00': money2(D.fee), '£150': fee });
  }
})();
