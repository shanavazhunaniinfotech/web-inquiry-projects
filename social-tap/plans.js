/* Social Tap · goal plans: the popup behind every "See plan" button, on the home page and the For Brands page (QA W-080) */
window.STPlans = (() => {
  const $ = (s, el = document) => el.querySelector(s);
  const root = (document.currentScript.getAttribute('src') || '').replace(/plans\.js.*$/, '');   // '' on the home page, '../' on inner pages
  const PLANS = {
    local: { title: 'Grow Your <em>Local Business</em>', img: 'goal-local', intro: 'Get your neighbourhood talking. Real locals share your business with the people who live, work and shop nearby.',
      steps: [['Set your area', 'Pick a radius around your shop or venue'], ['Match local voices', '8–15 trusted locals with nearby followers'], ['Offer an experience', 'A free visit or product to share honestly'], ['Track footfall', 'Codes and check-ins show who came in']],
      promo: [['ph-chat-circle-text', 'Local recommendations'], ['ph-camera', 'Stories & reels'], ['ph-star', 'Honest reviews'], ['ph-ticket', 'Discount codes']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-palette', 'Graphic pack']],
      ask: 'e.g. We\'re a family-run café in Headingley, Leeds. We\'d love more locals in on weekday mornings…',
      tips: ['What your business is and where you are', 'Who your ideal local customer is', 'What you could offer (a free visit, a discount…)', 'When you want more customers'] },
    launch: { title: 'Launch a <em>New Product</em>', img: 'goal-launch', intro: 'Build buzz before and after launch day with real people trying your product first.',
      steps: [['Seed early', 'Send product to matched niche fans'], ['Tease the drop', 'Countdown stories in their circles'], ['Launch day push', 'Coordinated posts and reviews'], ['Keep it going', 'Repost the best UGC in ads']],
      promo: [['ph-package', 'Product seeding'], ['ph-star', 'Product reviews'], ['ph-video', 'Unboxing reels'], ['ph-gift', 'Giveaways']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-microphone', 'AI voiceover'], ['ph-image', 'Image creation']],
      ask: 'e.g. We\'re launching a new vegan serum on 1 March and want beauty lovers to try it first…',
      tips: ['What the product is and what makes it special', 'Your launch date', 'Who it\'s for (age, interests, lifestyle)', 'Content you\'d love: unboxing, reviews, tutorials'] },
    event: { title: 'Promote an <em>Event</em>', img: 'goal-event', intro: 'Fill the room by getting people who\'d actually go to tell their friends.',
      steps: [['Pick your crowd', 'Music fans, students or families nearby'], ['Early-bird push', 'Unique ticket links for each person'], ['Live on the day', 'Stories and clips from the event'], ['Recap & rebook', 'Highlights for next time']],
      promo: [['ph-ticket', 'Ticket links'], ['ph-broadcast', 'Live stories'], ['ph-users-three', 'Group invites'], ['ph-megaphone', 'Event countdowns']],
      studio: [['ph-scissors', 'Video editing'], ['ph-palette', 'Graphic pack']],
      ask: 'e.g. Summer music night in Bristol on 12 July, 400 capacity, aimed at students…',
      tips: ['The event, date and place', 'How many people you want there', 'Who it\'s for', 'Ticket links or offers to share'] },
    sales: { title: 'Increase Your <em>Sales</em>', img: 'goal-sales', intro: 'Put your products in front of people who already love what you sell, with trackable links.',
      steps: [['Choose products', 'Best sellers or new stock'], ['Match the right fans', 'Interest-based buyers'], ['Share with codes', 'Each person gets a tracked code'], ['Scale winners', 'Rebook the people who convert']],
      promo: [['ph-link', 'Affiliate links'], ['ph-percent', 'Discount codes'], ['ph-star', 'Product reviews'], ['ph-shopping-bag', 'Try-on hauls']],
      studio: [['ph-video-camera', 'UGC video'], ['ph-image', 'Image creation']],
      ask: 'e.g. Online clothing boutique, we want more orders from fashion lovers in Manchester…',
      tips: ['What you sell and where (online, in store)', 'Which products to push', 'Who buys from you today', 'Any offer or code you could give'] },
    aware: { title: 'Build Brand <em>Awareness</em>', img: 'goal-aware', intro: 'Get noticed through lots of trusted circles at once, not one expensive celebrity post.',
      steps: [['Define your audience', 'Lifestyles, interests, places'], ['Go wide', '20–50 everyday people'], ['Keep it authentic', 'Their words, their style'], ['Measure reach', 'Views, saves and mentions']],
      promo: [['ph-share-network', 'Social sharing'], ['ph-handshake', 'Brand ambassadors'], ['ph-camera', 'Stories & reels'], ['ph-chat-circle-text', 'Word of mouth']],
      studio: [['ph-palette', 'Graphic pack'], ['ph-microphone', 'AI voiceover']],
      ask: 'e.g. New gym opening in Manchester, we want fitness fans in the city to know our name…',
      tips: ['Who you are and what you stand for', 'Who should know about you', 'Where (town, city or UK-wide)', 'Key messages to get across'] },
    content: { title: 'Create Standout <em>Content</em>', img: 'goal-content', intro: 'Get a library of scroll-stopping content made by real people and polished by our Creative Studio.',
      steps: [['Share your brief', 'Style, message and formats'], ['Pick creators', 'Real customers and small creators'], ['Studio polish', 'Editing, voiceover, graphics'], ['Approve & use', 'Ready for socials and ads']],
      promo: [['ph-video-camera', 'UGC creation'], ['ph-camera', 'Photo content'], ['ph-film-strip', 'Reels & shorts']],
      studio: [['ph-play-circle', 'AI video'], ['ph-scissors', 'Video editing'], ['ph-microphone', 'AI voiceover'], ['ph-palette', 'Graphic design']],
      ask: 'e.g. Coffee brand, we need 10 short UGC videos and some photos for Instagram and TikTok…',
      tips: ['Your brand and its style', 'Content types and how many', 'Where you\'ll use it (socials, ads, website)', 'Any must-haves or no-gos'] }
  };

  document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="planModal" aria-hidden="true" aria-labelledby="planTitle">
  <div class="modal-box">
    <button class="icon-btn modal-close" data-close-modal aria-label="Close"><i class="ph-bold ph-x"></i></button>
    <div class="plan-hero" id="planHero"></div>
    <div class="plan-body">
      <span class="example-chip">Example plan</span>
      <h3 class="display-sm" id="planTitle"></h3>
      <p id="planIntro"></p>
      <ol class="plan-steps" id="planSteps"></ol>
      <div class="plan-cols">
        <div><h4>Recommended promotion</h4><div class="plan-chips" id="planPromo"></div></div>
        <div><h4>Suggested Creative Studio</h4><div class="plan-chips" id="planStudio"></div></div>
      </div>
      <form class="plan-brief plan-brief--cta" id="planForm" autocomplete="off">
        <p class="plan-brief-note"><i class="ph-fill ph-sparkle"></i> Like this plan? Tell us about your business and our AI will turn it into your own brief.</p>
        <div class="plan-foot">
          <ul class="plan-perks">
            <li><i class="ph-bold ph-check"></i> Free to sign up</li>
            <li><i class="ph-bold ph-check"></i> 40k + community members</li>
            <li><i class="ph-bold ph-check"></i> Only pay for completed work</li>
          </ul>
          <button class="btn btn--pink btn--lg" type="submit">Tell Us About Your Business <i class="ph-bold ph-arrow-right"></i></button>
        </div>
      </form>
    </div>
  </div>
</div>`);
  const modal = $('#planModal'), box = $('.modal-box', modal), api = { PLANS, open, close, onBrief: null };
  let planKey, from;
  function open(k) {
    const p = PLANS[k]; if (!p) return; planKey = k; from = document.activeElement;
    $('#planHero').style.backgroundImage = `url(${root}img/${p.img}.jpg)`;
    $('#planTitle').innerHTML = p.title;
    $('#planIntro').textContent = p.intro;
    $('#planSteps').innerHTML = p.steps.map(s => `<li><strong>${s[0]}</strong>${s[1]}</li>`).join('');
    const chips = a => a.map(c => `<span><i class="ph-duotone ${c[0]}"></i>${c[1]}</span>`).join('');
    $('#planPromo').innerHTML = chips(p.promo); $('#planStudio').innerHTML = chips(p.studio);
    modal.classList.add('is-on'); modal.setAttribute('aria-hidden', 'false'); modal.setAttribute('role', 'dialog'); document.body.style.overflow = 'hidden';
    box.scrollTop = 0;
    setTimeout(() => $('[data-close-modal]', modal).focus(), 200);
  }
  function close() {
    if (!modal.classList.contains('is-on')) return;
    modal.classList.remove('is-on'); modal.setAttribute('aria-hidden', 'true'); modal.removeAttribute('role');
    if (!$('.panel.is-on')) document.body.style.overflow = '';
    if (from && from.focus) from.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => { const g = e.target.closest('[data-goal]'); if (g) { e.preventDefault(); open(g.dataset.goal); } });
  $('[data-close-modal]', modal).addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  $('#planForm').addEventListener('submit', e => {
    e.preventDefault(); from = null; close();
    if (api.onBrief) api.onBrief(planKey);   // home page: the brief box is right here
    else location.href = root + 'index.html?plan=' + planKey;   // other pages: open it on the home page, already started
  });
  return api;
})();
