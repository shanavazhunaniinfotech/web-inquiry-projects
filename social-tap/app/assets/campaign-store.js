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
    ['Discover Our New Menu', 'live', 'post12.jpg', 'Showcase our new seasonal menu and drive weekday visits.', 24, 5, 320, 'Ends 20 Dec'],
    ['Weekend Brunch Buzz', 'live', 'post2.jpg', 'Promote our brunch menu to local food lovers and families.', 18, 4, 160, 'Ends 3 Jan'],
    ['Local Coffee Lovers', 'submitted', 'feed6.jpg', 'Partner with local creators to share authentic coffee experiences.', 0, 0, 0, 'Awaiting review'],
    ['Summer Tasting Series', 'completed', 'post6.jpg', 'A community tasting experience featuring our limited-edition drinks.', 31, 8, 720, 'Finished 12 Jun 2026'],
    ['Autumn Menu Launch', 'draft', 'goal-local.jpg', 'Create excitement for our new autumn drinks and treats.', 0, 0, 0, 'Draft'],
    ['Sunday Roast Pop-up', 'live', 'post4.jpg', 'Launch a Sunday roast menu for December.', 24, 5, 320, 'Ends 20 Dec'],
    ['Christmas Gift Cards', 'live', 'post8.jpg', 'Promote gift cards as a last-minute present.', 18, 4, 160, 'Ends 3 Jan'],
    ['Student Loyalty Week', 'submitted', 'feed3.jpg', 'Win students from the two nearby universities.', 0, 0, 0, 'Awaiting review'],
    ['Oat Milk Swap', 'completed', 'post2.jpg', 'Tell people oat milk is now free of charge.', 31, 8, 720, 'Finished 12 Jun 2026'],
    ['Barista Takeover', 'draft', 'feed5.jpg', 'A local creator makes their own drink for a day.', 0, 0, 0, 'Draft'],
    ['Pumpkin Spice Return', 'live', 'post6.jpg', 'Bring back last year’s best seller.', 24, 5, 320, 'Ends 20 Dec'],
    ['Dog-Friendly Café', 'live', 'feed7.jpg', 'Show off our new dog-friendly corner.', 18, 4, 160, 'Ends 3 Jan'],
    ['Open Mic Night', 'submitted', 'post10.jpg', 'Fill the café on Thursday evenings.', 0, 0, 0, 'Awaiting review'],
    ['New Year Detox Menu', 'completed', 'post11.jpg', 'Launch the January smoothie menu.', 31, 8, 720, 'Finished 12 Jun 2026']
  ];
  function slug(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var SEEDS = {};
  ROWS.forEach(function (r) {
    var id = slug(r[0]);
    SEEDS[id] = { id: id, title: r[0], status: r[1], img: r[2], desc: r[3], apps: r[4], deals: r[5], spend: r[6], when: r[7], demo: true };
  });
  function find(id) { return get(id) || SEEDS[id] || null; }

  window.stCamp = { all: all, get: get, find: find, save: save, blank: blank, remove: remove, seeds: SEEDS, slug: slug };
})();
