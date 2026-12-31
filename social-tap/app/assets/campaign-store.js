/* Social Tap · one campaign record shared by all three Create Campaign routes (AI, manual, find people first),
   the campaign dashboard (screen 09) and Measure your impact (screen 10). Neil's "Create Campaign" brief, 9 Dec.
   Prototype: records live in localStorage ('st-camps'), so a draft can be resumed later in this browser. */
(function () {
  var KEY = 'st-camps';
  function all() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function put(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* private mode */ } }
  function newId() { return 'c' + Date.now().toString(36); }
  function blank(route) {
    return {
      id: newId(), route: route || 'ai', status: 'draft', at: 0, reached: 0, created: Date.now(), updated: Date.now(),
      title: '', text: '', goals: [], links: '', assets: [], missingAsked: false,
      strategy: {}, help: [], posting: '', formats: [], plan: {},
      people: { reach: 'Local', radius: 10, areas: 'Manchester', interests: [], platforms: [], exp: [], size: 'No minimum', evidence: [] },
      budget: { mode: '', total: '' }, brief: {}, claimsOk: false, vis: '', invited: [], convo: null
    };
  }
  function get(id) { return all().filter(function (r) { return r.id === id; })[0] || null; }
  function save(r) {
    r.updated = Date.now();
    var list = all().filter(function (x) { return x.id !== r.id; });
    list.unshift(r); put(list.slice(0, 20)); return r;
  }
  function remove(id) { put(all().filter(function (r) { return r.id !== id; })); }

  // campaigns that already exist in the demo (My campaigns), so their dashboards and results open with sample data
  // [title, status, image, description, applications, partnerships, spend, when]
  var ROWS = [
    ['Discover Our New Menu', 'live', 'post12.jpg', 'Showcase our new seasonal menu and drive weekday visits.', 24, 2, 270, 'Ends 20 Dec'],
    ['Weekend Brunch Buzz', 'live', 'post2.jpg', 'Promote our brunch menu to local food lovers and families.', 18, 3, 420, 'Ends 28 Dec'],
    ['Local Coffee Lovers', 'submitted', 'feed6.jpg', 'Partner with local creators to share authentic coffee experiences.', 0, 0, 0, 'Awaiting review'],
    ['Summer Tasting Series', 'completed', 'post6.jpg', 'A community tasting experience featuring our limited-edition drinks.', 31, 5, 720, 'Finished 12 Jun 2026'],
    ['Autumn Menu Launch', 'draft', 'goal-local.jpg', 'Create excitement for our new autumn drinks and treats.', 0, 0, 0, 'Draft'],
    ['Sunday Roast Pop-up', 'live', 'hb-chef.jpg', 'Launch a Sunday roast menu for December.', 24, 1, 150, 'Ends 20 Dec'],
    ['Christmas Gift Cards', 'live', 'goal-launch.jpg', 'Promote gift cards as a last-minute present.', 18, 1, 150, 'Ends 3 Jan'],
    ['Student Loyalty Week', 'submitted', 'feed3.jpg', 'Win students from the two nearby universities.', 0, 0, 0, 'Awaiting review'],
    ['Oat Milk Swap', 'completed', 'feed6.jpg', 'Tell people oat milk is now free of charge.', 31, 1, 250, 'Finished 12 Jun 2026'],
    ['Barista Takeover', 'draft', 'hb-main.jpg', 'A local creator makes their own drink for a day.', 0, 0, 0, 'Draft'],
    ['Pumpkin Spice Return', 'live', 'post6.jpg', 'Bring back last year’s best seller.', 24, 1, 90, 'Ends 20 Dec'],
    ['Dog-Friendly Café', 'live', 'post3.jpg', 'Show off our new dog-friendly corner.', 18, 0, 0, 'Ends 3 Jan'],
    ['Open Mic Night', 'submitted', 'goal-event.jpg', 'Fill the café on Thursday evenings.', 0, 0, 0, 'Awaiting review'],
    ['New Year Detox Menu', 'completed', 'post11.jpg', 'Launch the January smoothie menu.', 31, 3, 520, 'Finished 12 Jun 2026']
  ];
  function slug(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var SEEDS = {};
  ROWS.forEach(function (r) {
    var id = slug(r[0]);
    SEEDS[id] = { id: id, title: r[0], status: r[1], img: r[2], desc: r[3], apps: r[4], deals: r[5], spend: r[6], when: r[7], demo: true };
  });
  function find(id) {
    var r = get(id), s = gone().indexOf(id) < 0 && SEEDS[id];
    if (r && s && s.status !== 'draft') return Object.assign({}, s, { title: r.title || s.title, desc: ((r.brief || {}).objective || {}).v || s.desc, status: r.status || s.status }); // edited while running: same campaign, new words (QA B-116)
    return r || s || null;
  }

  // Delete a campaign (QA B-078). Allowed until a creator has agreed work in it: after that the agreements and payments must stay.
  var GONE = 'st-camps-gone';
  function gone() { try { return JSON.parse(localStorage.getItem(GONE)) || []; } catch (e) { return []; } }
  function locked(id) {
    var k = window.stLink && window.stLink.camp(id);
    if (k && k.people.some(function (p) { return p.st === 'accepted'; })) return true;
    if (SEEDS[id]) return SEEDS[id].deals > 0;
    return !get(id) && !k;
  }
  function drop(id) {
    if (locked(id)) return false;
    remove(id);
    try { if (SEEDS[id]) localStorage.setItem(GONE, JSON.stringify(gone().concat(id))); localStorage.removeItem('st-cd-' + id); } catch (e) { /* private mode */ }
    if (window.stLink) window.stLink.remove(id);
    return true;
  }
  function askDelete(id, title, done) {
    var old = document.getElementById('m-del'), back = document.activeElement, m = document.createElement('div'); if (old) old.remove();
    m.className = 'modal'; m.id = 'm-del'; m.setAttribute('role', 'alertdialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'm-del-t'); m.setAttribute('aria-describedby', 'm-del-p');
    m.innerHTML = '<div class="modal-box" style="width:min(420px,100%)"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>'
      + '<h2 id="m-del-t" style="font-size:22px;font-weight:900">Delete this campaign?</h2><p id="m-del-p" class="mt-12" style="overflow-wrap:anywhere"><b class="strong"></b> will be removed for good, with its brief and any invites. You can\'t undo this.</p>'
      + '<div class="row-between mt-16" style="gap:10px"><button type="button" class="btn btn-ghost" data-close style="flex:1">Keep it</button><button type="button" class="btn btn-danger" data-del-yes style="flex:1"><i class="ph-bold ph-trash"></i>Delete</button></div></div>';
    m.querySelector('#m-del-p b').textContent = title; document.body.appendChild(m);
    m.querySelector('[data-del-yes]').addEventListener('click', function () { m.classList.remove('is-on'); if (drop(id)) done(); });
    requestAnimationFrame(function () { m.classList.add('is-on'); setTimeout(function () { m.querySelector('.btn-ghost').focus(); }, 40); });
    new MutationObserver(function () { if (!m.classList.contains('is-on') && back && document.body.contains(back) && back.offsetParent) back.focus({ preventScroll: true }); }).observe(m, { attributes: true, attributeFilter: ['class'] });
  }

  window.stCamp = { all: all, get: get, find: find, save: save, blank: blank, remove: remove, gone: gone, locked: locked, askDelete: askDelete, seeds: SEEDS, slug: slug };
})();
