/* =========================================================
   Montreal Biohack Hub — homepage prototype logic (v2)
   Products, events and services below are placeholder content
   based on the current site. On the live build they come from
   WooCommerce and the events plugin.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- product art (inline SVG bottles) ---------------- */
  function bottleSVG(o) {
    const { bg, bg2, body, label, ink, cap, name, sub, two } = o;
    const words = name.split(" ");
    const l1 = words.slice(0, Math.ceil(words.length / 2)).join(" ");
    const l2 = words.slice(Math.ceil(words.length / 2)).join(" ");
    const bottle = (x, s) => `
      <g transform="translate(${x} 0) scale(${s})" style="transform-origin:200px 330px">
        <ellipse cx="200" cy="332" rx="86" ry="12" fill="#000" opacity=".16"/>
        <rect x="150" y="80" width="100" height="44" rx="9" fill="${cap}"/>
        <rect x="150" y="80" width="100" height="10" rx="5" fill="#fff" opacity=".18"/>
        <rect x="128" y="118" width="144" height="214" rx="30" fill="${body}"/>
        <rect x="140" y="128" width="16" height="190" rx="8" fill="#fff" opacity=".22"/>
        <rect x="128" y="168" width="144" height="122" fill="${label}"/>
        <path d="M152 196c0-9 7-15 16-15 0 9-6 16-15 16" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
        <text x="174" y="194" font-family="Manrope,Arial" font-size="9" font-weight="800" letter-spacing="1.6" fill="${ink}">BIOHACK HUB</text>
        <text x="150" y="228" font-family="Georgia,serif" font-size="${l1.length > 9 ? 17 : 20}" fill="${ink}">${l1}</text>
        <text x="150" y="252" font-family="Georgia,serif" font-style="italic" font-size="${l2.length > 9 ? 17 : 20}" fill="${ink}">${l2}</text>
        <text x="150" y="276" font-family="Manrope,Arial" font-size="8.5" font-weight="700" letter-spacing="1" fill="${ink}" opacity=".7">${sub}</text>
      </g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <defs><radialGradient id="g" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${bg2}"/></radialGradient></defs>
      <rect width="400" height="400" fill="url(#g)"/>
      <circle cx="200" cy="200" r="150" fill="#fff" opacity=".18"/>
      ${two ? bottle(-62, .86) + bottle(70, .94) : bottle(0, 1)}
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ---------------- data ---------------- */
  const PRODUCTS = [
    { id: "p4", cat: "stack", price: 24.99, rating: 4.9, n: 212, badge: "best",
      name: { en: "Focus Stack Pro", fr: "Focus Stack Pro" },
      ingr: { en: "Lion's Mane · Alpha-GPC · Bacopa", fr: "Crinière de lion · Alpha-GPC · Bacopa" },
      ben: { en: "Deep focus & mental clarity", fr: "Concentration et clarté mentale" },
      art: { bg: "#CFF5E4", bg2: "#8EDDBB", body: "#0D1C17", label: "#F3EFE5", ink: "#0D1C17", cap: "#34E0A1", sub: "60 CAPS · NPN 80123456" } },
    { id: "p5", cat: "nootropic", price: 18.99, rating: 4.8, n: 141, badge: "featured",
      name: { en: "Lion's Mane Pure", fr: "Crinière de lion pure" },
      ingr: { en: "Organic Lion's Mane fruiting body extract", fr: "Extrait biologique de crinière de lion" },
      ben: { en: "Neurogenesis & brain health", fr: "Neurogenèse et santé cérébrale" },
      art: { bg: "#FBEBD3", bg2: "#F0C58C", body: "#F7F3EA", label: "#7A4A1E", ink: "#FBEBD3", cap: "#2A1A0E", sub: "90 CAPS · ORGANIC" } },
    { id: "p1", cat: "nootropic", price: 22.99, rating: 4.7, n: 88,
      name: { en: "Alpha-GPC 600", fr: "Alpha-GPC 600" },
      ingr: { en: "600 mg high-potency choline", fr: "600 mg de choline haute puissance" },
      ben: { en: "Memory & learning", fr: "Mémoire et apprentissage" },
      art: { bg: "#E3EBFA", bg2: "#A9BEEA", body: "#FFFFFF", label: "#1D2B53", ink: "#E3EBFA", cap: "#1D2B53", sub: "60 CAPS · 600 MG" } },
    { id: "p2", cat: "nootropic", price: 12.99, rating: 4.8, n: 176,
      name: { en: "Caffeine + L-Theanine", fr: "Caféine + L-théanine" },
      ingr: { en: "100 mg caffeine · 200 mg L-Theanine", fr: "100 mg caféine · 200 mg L-théanine" },
      ben: { en: "Clean energy, no jitters", fr: "Énergie propre, sans nervosité" },
      art: { bg: "#FFE2D6", bg2: "#FF9F7A", body: "#151515", label: "#FF6B3D", ink: "#151515", cap: "#FF6B3D", sub: "60 CAPS · 100/200 MG" } },
    { id: "p3", cat: "bundle", price: 34.99, was: 42.99, rating: 4.9, n: 64, badge: "featured",
      name: { en: "Coffee + Supplement Bundle", fr: "Ensemble café + supplément" },
      ingr: { en: "Focus Stack Pro + 5 café credits", fr: "Focus Stack Pro + 5 crédits café" },
      ben: { en: "Best value for new members", fr: "Le meilleur rapport qualité-prix" },
      art: { bg: "#E8F2EC", bg2: "#B5D3C1", body: "#0D1C17", label: "#F3EFE5", ink: "#0D1C17", cap: "#34E0A1", sub: "STACK + 5 CAFÉ", two: true } },
    { id: "p6", cat: "bundle", price: 45.99, was: 54.99, rating: 4.8, n: 57,
      name: { en: "Longevity Bundle", fr: "Ensemble Longévité" },
      ingr: { en: "NMN · Resveratrol · CoQ10", fr: "NMN · Resvératrol · CoQ10" },
      ben: { en: "Cellular health & energy", fr: "Santé cellulaire et énergie" },
      art: { bg: "#EDE4F7", bg2: "#C3A9E6", body: "#2B1E40", label: "#F1EAF9", ink: "#2B1E40", cap: "#C3A9E6", sub: "NMN · RESV · COQ10", two: true } },
    { id: "p8", cat: "stack", price: 19.99, rating: 4.9, n: 133,
      name: { en: "Sleep Optimizer", fr: "Optimiseur de sommeil" },
      ingr: { en: "Magnesium glycinate · L-Theanine · Apigenin", fr: "Glycinate de magnésium · L-théanine · Apigénine" },
      ben: { en: "Deep, restorative sleep", fr: "Sommeil profond et réparateur" },
      art: { bg: "#DCE3F5", bg2: "#7F8FC4", body: "#141B33", label: "#DCE3F5", ink: "#141B33", cap: "#7F8FC4", sub: "60 CAPS · NIGHT" } },
    { id: "p7", cat: "nootropic", price: 24.99, rating: 4.7, n: 92,
      name: { en: "Omega-3 Ultra", fr: "Oméga-3 Ultra" },
      ingr: { en: "Triple-strength EPA & DHA", fr: "EPA et DHA triple concentration" },
      ben: { en: "Brain, heart & recovery", fr: "Cerveau, cœur et récupération" },
      art: { bg: "#FFF3C9", bg2: "#F5CF55", body: "#FFFFFF", label: "#0F4C5C", ink: "#FFF3C9", cap: "#0F4C5C", sub: "120 SOFTGELS" } }
  ];
  PRODUCTS.forEach(p => { p.img = bottleSVG({ ...p.art, name: p.name.en }); });
  const P = id => PRODUCTS.find(p => p.id === id);
  $$("[data-prod-img]").forEach(i => { i.src = P(i.dataset.prodImg).img; });

  const LOC = { en: "The Hub · Plateau", fr: "Le Hub · Plateau" };
  const EVENTS = [
    { id: "e1", date: "2026-12-12T14:00", dur: 90, price: 0, cap: 20, taken: 13, kind: { en: "Demo", fr: "Démo" },
      t: { en: "Red Light Therapy Demo", fr: "Démo de thérapie par lumière rouge" },
      d: { en: "Try the devices, learn the science and ask our team anything.", fr: "Essayez les appareils, découvrez la science et posez toutes vos questions." } },
    { id: "e2", date: "2026-12-16T18:00", dur: 90, price: 15, cap: 30, taken: 21, kind: { en: "Workshop", fr: "Atelier" },
      t: { en: "Metabolic Optimization 101", fr: "Optimisation métabolique 101" },
      d: { en: "Glucose, mitochondria and fat adaptation — the fundamentals, made practical.", fr: "Glycémie, mitochondries et adaptation aux graisses — les bases, en pratique." } },
    { id: "e3", date: "2026-12-19T10:00", dur: 75, price: 25, cap: 12, taken: 9, kind: { en: "Class", fr: "Cours" },
      t: { en: "Cold Plunge & Breathwork Morning", fr: "Matinée bain froid et respiration" },
      d: { en: "Guided breathwork followed by a safe, coached cold exposure session.", fr: "Respiration guidée suivie d'une séance d'exposition au froid encadrée." } },
    { id: "e4", date: "2027-01-08T18:00", dur: 120, price: 15, cap: 40, taken: 34, featured: true, kind: { en: "Masterclass", fr: "Classe de maître" },
      t: { en: "Sleep Optimization Masterclass", fr: "Classe de maître : optimiser son sommeil" },
      d: { en: "Circadian biology, sleep architecture and the protocols that actually work — with a take-home plan.", fr: "Biologie circadienne, architecture du sommeil et protocoles qui fonctionnent vraiment — avec un plan à emporter." } },
    { id: "e5", date: "2027-01-14T18:30", dur: 120, price: 0, cap: 50, taken: 22, kind: { en: "Social", fr: "Soirée" },
      t: { en: "Biohackers Social: Nootropic Tasting", fr: "Soirée biohackers : dégustation de nootropiques" },
      d: { en: "Meet the community, sample our café menu and swap protocols.", fr: "Rencontrez la communauté, goûtez notre menu café et échangez vos protocoles." } },
    { id: "e6", date: "2027-01-23T11:00", dur: 90, price: 30, cap: 16, taken: 10, kind: { en: "Workshop", fr: "Atelier" },
      t: { en: "HRV Biofeedback Workshop", fr: "Atelier de biofeedback VFC" },
      d: { en: "Learn to read your nervous system and train it with breath.", fr: "Apprenez à lire votre système nerveux et à l'entraîner par la respiration." } }
  ];
  const E = id => EVENTS.find(e => e.id === id);

  const ICO = {
    hrv: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    snow: '<path d="M12 2v20M4 6l16 12M20 6 4 18"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    wave: '<path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/><path d="M2 17c2-4 4-4 6 0s4 4 6 0 4-4 6 0" opacity=".5"/>',
    red: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity=".6"/><circle cx="12" cy="12" r="10.5" opacity=".3"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    leaf: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z"/><path d="M5 19 13 11"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
    dna: '<path d="M7 3c0 6 10 6 10 12M17 3c0 6-10 6-10 12M7 21c0-2 1-3.5 2.5-4.5M17 21c0-2-1-3.5-2.5-4.5M8 7h8M8 11h8"/>'
  };
  const U = (id, w, h) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop`;
  const SERVICES = [
    { id: "s6", ico: "red", min: 20, price: 25, lvl: 1, img: "1534528741775-53994a69daeb", tint: "rgba(255,70,40,.75)",
      t: { en: "Red Light Therapy", fr: "Thérapie par lumière rouge" },
      tag: { en: "Most booked", fr: "Le plus réservé" },
      d: { en: "Full-body red and near-infrared light on FDA-cleared panels. Lie back for 20 minutes while your cells do the work.", fr: "Lumière rouge et proche infrarouge sur panneaux homologués FDA. Détendez-vous 20 minutes pendant que vos cellules travaillent." },
      b: { en: ["Muscle recovery", "Skin health", "Cellular energy"], fr: ["Récupération musculaire", "Santé de la peau", "Énergie cellulaire"] } },
    { id: "s1", ico: "hrv", min: 45, price: 30, lvl: 1, img: "1506126613408-eca07ce68773", tint: "rgba(52,224,161,.35)",
      t: { en: "HRV Biofeedback Training", fr: "Entraînement biofeedback VFC" },
      tag: { en: "Stress", fr: "Stress" },
      d: { en: "See your heart-rate variability live and learn breathing protocols that calm your nervous system on demand.", fr: "Visualisez votre variabilité cardiaque en direct et apprenez des respirations qui calment votre système nerveux." },
      b: { en: ["Stress control", "HRV improvement", "Better focus"], fr: ["Gestion du stress", "Meilleure VFC", "Concentration"] } },
    { id: "s3", ico: "snow", min: 20, price: 20, lvl: 4, img: "1483728642387-6c3bdd6c93e5", tint: "rgba(90,160,255,.45)",
      t: { en: "Cold Exposure Protocol", fr: "Protocole d'exposition au froid" },
      tag: { en: "Resilience", fr: "Résilience" },
      d: { en: "A coached cold plunge with breathwork. Safe, progressive and surprisingly addictive.", fr: "Un bain froid encadré avec respiration. Sécuritaire, progressif et étonnamment addictif." },
      b: { en: ["Dopamine boost", "Less inflammation", "Mental resilience"], fr: ["Plus de dopamine", "Moins d'inflammation", "Résilience mentale"] } },
    { id: "s5", ico: "wave", min: 30, price: 28, lvl: 1, img: "1593811167562-9cef47bfc4d7", tint: "rgba(195,169,230,.45)",
      t: { en: "PEMF Therapy", fr: "Thérapie PEMF" },
      tag: { en: "Recovery", fr: "Récupération" },
      d: { en: "Pulsed electromagnetic fields on a full-body mat to support pain relief, recovery and energy.", fr: "Champs électromagnétiques pulsés sur tapis corps entier pour soulager la douleur et regagner de l'énergie." },
      b: { en: ["Pain relief", "Bone health", "Energy"], fr: ["Soulagement", "Santé osseuse", "Énergie"] } },
    { id: "s2", ico: "sun", min: 60, price: 35, lvl: 1, img: "1470252649378-9c29740c9fa8", tint: "rgba(255,194,97,.45)",
      t: { en: "Circadian Rhythm Consultation", fr: "Consultation rythme circadien" },
      tag: { en: "Sleep", fr: "Sommeil" },
      d: { en: "A one-on-one assessment of your sleep-wake cycle with a personal light, meal and timing plan.", fr: "Une évaluation individuelle de votre cycle veille-sommeil avec un plan personnalisé de lumière, repas et horaires." },
      b: { en: ["Better sleep", "More energy", "Jet-lag proof"], fr: ["Meilleur sommeil", "Plus d'énergie", "Anti-décalage"] } },
    { id: "s4", ico: "chip", min: 45, price: 15, lvl: 2, img: "1519389950473-47ba0277781c", tint: "rgba(52,224,161,.3)",
      t: { en: "Gadget Demo Day", fr: "Journée démo gadgets" },
      tag: { en: "Best for beginners", fr: "Idéal pour débuter" },
      d: { en: "Try red light, PEMF, neurofeedback and more in one guided session — then decide what's worth it for you.", fr: "Essayez lumière rouge, PEMF, neurofeedback et plus en une séance guidée — puis choisissez ce qui vous convient." },
      b: { en: ["Try before you buy", "Expert guidance", "5+ devices"], fr: ["Essayez avant d'acheter", "Conseils d'experts", "5+ appareils"] } }
  ];
  const S = id => SERVICES.find(s => s.id === id);

  const GOALS = [
    { k: "energy", ico: "bolt", w: { en: "energy", fr: "énergie" }, p: "p2", s: "s3", e: "e3",
      blurb: { en: "Crash-free energy that lasts all day — without the 3 p.m. slump.", fr: "Une énergie stable toute la journée — sans le coup de barre de 15 h." } },
    { k: "focus", ico: "target", w: { en: "focus", fr: "concentration" }, p: "p4", s: "s1", e: "e5",
      blurb: { en: "Deep, calm focus for demanding days and long meetings.", fr: "Une concentration calme et profonde pour les journées exigeantes." } },
    { k: "recovery", ico: "leaf", w: { en: "recovery", fr: "récupération" }, p: "p7", s: "s6", e: "e1",
      blurb: { en: "Bounce back faster from training, travel and stress.", fr: "Récupérez plus vite de l'entraînement, des voyages et du stress." } },
    { k: "sleep", ico: "moon", w: { en: "sleep", fr: "sommeil" }, p: "p8", s: "s2", e: "e4",
      blurb: { en: "Fall asleep faster and wake up actually rested.", fr: "Endormez-vous plus vite et réveillez-vous vraiment reposé." } },
    { k: "longevity", ico: "dna", w: { en: "longevity", fr: "longévité" }, p: "p6", s: "s5", e: "e2",
      blurb: { en: "Invest in your healthspan with protocols backed by research.", fr: "Investissez dans votre santé à long terme avec des protocoles appuyés par la recherche." } }
  ];

  const AV = id => `https://images.unsplash.com/photo-${id}?w=80&h=80&fit=crop&crop=face`;
  const REVIEWS = [
    { n: "Marie-Claire B.", av: "1494790108377-be9c29b29330", r: { en: "Tech entrepreneur", fr: "Entrepreneure techno" }, tag: { en: "Café", fr: "Café" },
      q: { en: "The focus blend coffee has become my morning ritual. I've never felt more clear-headed going into board meetings.", fr: "Le café Focus est devenu mon rituel du matin. Je n'ai jamais eu l'esprit aussi clair avant mes réunions." } },
    { n: "Sophie Gagnon", av: "1438761681033-6461ffad8d80", r: { en: "Corporate lawyer", fr: "Avocate d'affaires" }, tag: { en: "Biofeedback", fr: "Biofeedback" },
      q: { en: "Finally, a wellness space in Montréal that understands busy professionals. The biofeedback sessions are transformative.", fr: "Enfin un espace bien-être à Montréal qui comprend les professionnels occupés. Le biofeedback est transformateur." } },
    { n: "Julien P.", av: null, r: { en: "Software developer", fr: "Développeur" }, tag: { en: "Shop", fr: "Boutique" },
      q: { en: "Focus Stack Pro replaced my third coffee. Ordered Monday, picked it up Tuesday on my way to work.", fr: "Le Focus Stack Pro a remplacé mon troisième café. Commandé lundi, ramassé mardi en allant au travail." } },
    { n: "Amélie R.", av: "1534528741775-53994a69daeb", r: { en: "Nurse, night shifts", fr: "Infirmière de nuit" }, tag: { en: "Sleep", fr: "Sommeil" },
      q: { en: "The circadian consult gave me a plan I can actually follow with night shifts. I'm sleeping 90 minutes more.", fr: "La consultation circadienne m'a donné un plan réaliste avec mes quarts de nuit. Je dors 90 minutes de plus." } },
    { n: "David L.", av: "1500648767791-00dcc994a43e", r: { en: "Marathon runner", fr: "Marathonien" }, tag: { en: "Cold", fr: "Froid" },
      q: { en: "Cold plunge Saturdays are now non-negotiable. The coaching made it feel safe from day one.", fr: "Les bains froids du samedi sont devenus sacrés. L'encadrement m'a mis en confiance dès le début." } },
    { n: "Nadia K.", av: "1573497019940-1c28c88b4f3e", r: { en: "Product manager", fr: "Gestionnaire de produit" }, tag: { en: "Events", fr: "Événements" },
      q: { en: "Came for the free red light demo, stayed for the community. The masterclasses are genuinely evidence-based.", fr: "Venue pour la démo gratuite, restée pour la communauté. Les classes sont vraiment fondées sur la science." } },
    { n: "Olivier T.", av: null, r: { en: "Architect", fr: "Architecte" }, tag: { en: "Red light", fr: "Lumière rouge" },
      q: { en: "Twenty minutes under the panels after a long week and my back thanks me. Booking takes ten seconds.", fr: "Vingt minutes sous les panneaux après une grosse semaine et mon dos me remercie. Réserver prend dix secondes." } },
    { n: "Camille D.", av: null, r: { en: "PhD student", fr: "Doctorante" }, tag: { en: "Café", fr: "Café" },
      q: { en: "Best Lion's Mane latte in the Plateau, and the staff explain everything in French or English. Love this place.", fr: "Meilleur latté à la crinière de lion du Plateau, et l'équipe explique tout en français ou en anglais. J'adore." } }
  ];

  /* ---------------- i18n ---------------- */
  const EN = {};
  $$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
  let lang = store.get("bh_lang", null) || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en");
  const ui = (k, vars) => { let s = (UI[lang] && UI[lang][k]) || UI.en[k] || k; if (vars) Object.keys(vars).forEach(v => { s = s.replace("{" + v + "}", vars[v]); }); return s; };
  const loc = () => (lang === "fr" ? "fr-CA" : "en-CA");
  const money = v => new Intl.NumberFormat(loc(), { style: "currency", currency: "CAD", minimumFractionDigits: v % 1 ? 2 : 0 }).format(v);
  const money2 = v => new Intl.NumberFormat(loc(), { style: "currency", currency: "CAD" }).format(v);
  const fmtDate = (iso, o) => new Date(iso).toLocaleString(loc(), o);
  const clean = s => s.replace(".", "");

  function applyLang(animate) {
    const run = () => {
      $$("[data-i18n]").forEach(el => {
        const k = el.dataset.i18n;
        el.innerHTML = lang === "fr" && window.I18N_FR[k] != null ? window.I18N_FR[k] : EN[k];
      });
      document.documentElement.lang = lang === "fr" ? "fr-CA" : "en";
      $$(".lang").forEach(g => g.classList.toggle("is-fr", lang === "fr"));
      $$(".lang button").forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      $$("[data-money]").forEach(el => { el.textContent = money(+el.dataset.money); });
      renderAll();
      document.body.classList.remove("lang-switching");
    };
    if (animate) { document.body.classList.add("lang-switching"); setTimeout(run, 180); } else run();
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; store.set("bh_lang", lang); applyLang(true);
  }));

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $("[data-toast]"); t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  /* =========================================================
     HERO — protocol finder + rotating word
     ========================================================= */
  let goalIdx = 0, goalTimer = null, goalAuto = true;
  function renderGoals() {
    $("[data-goals]").innerHTML = GOALS.map((g, i) => `
      <button class="goal ${i === goalIdx ? "is-on" : ""}" role="tab" aria-selected="${i === goalIdx}" data-goal="${i}">
        <svg viewBox="0 0 24 24">${ICO[g.ico]}</svg><span>${cap(g.w[lang])}</span></button>`).join("");
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function renderFinder() {
    const g = GOALS[goalIdx], p = P(g.p), s = S(g.s), e = E(g.e), d = new Date(e.date);
    $("[data-finder-blurb]").textContent = g.blurb[lang];
    $("[data-finder-step]").textContent = String(goalIdx + 1).padStart(2, "0") + " / " + String(GOALS.length).padStart(2, "0");
    $("[data-finder]").innerHTML = `
      <div class="frow"><div class="frow__media"><img src="${p.img}" alt=""></div>
        <div><span class="frow__kind">${ui("fd_take")}</span><strong>${p.name[lang]}</strong><small class="sub">${p.ben[lang]} · ${money2(p.price)}</small></div>
        <button class="frow__btn" data-add="${p.id}">+ ${ui("add")}</button></div>
      <div class="frow"><div class="frow__media frow__media--sv"><svg viewBox="0 0 24 24">${ICO[s.ico]}</svg></div>
        <div><span class="frow__kind frow__kind--sv">${ui("fd_book")}</span><strong>${s.t[lang]}</strong><small class="sub">${s.min} min · ${money(s.price)}</small></div>
        <button class="frow__btn" data-book="${s.id}">${ui("book")}</button></div>
      <div class="frow"><div class="frow__media frow__date"><small>${clean(d.toLocaleDateString(loc(), { month: "short" }))}</small><b>${d.getDate()}</b></div>
        <div><span class="frow__kind frow__kind--ev">${ui("fd_join")}</span><strong>${e.t[lang]}</strong><small class="sub">${e.price ? money(e.price) : ui("free")} · ${d.toLocaleTimeString(loc(), { hour: "numeric", minute: "2-digit" })}</small></div>
        <button class="frow__btn" data-register="${e.id}">${e.price ? ui("ticket") : ui("rsvpShort")}</button></div>`;
    $$("[data-goal-img]").forEach(img => img.classList.toggle("is-on", img.dataset.goalImg === g.k));
    setRot(g.w[lang]);
  }
  function setRot(word) {
    const r = $("[data-rot]"); if (!r || r.textContent === word) return;
    if (reduced) { r.textContent = word; return; }
    r.classList.add("out");
    setTimeout(() => { r.textContent = word; r.classList.remove("out"); r.classList.add("in"); void r.offsetWidth; r.classList.remove("in"); }, 380);
  }
  function selectGoal(i, user) {
    goalIdx = (i + GOALS.length) % GOALS.length;
    if (user) goalAuto = false;
    $$(".goal").forEach((b, j) => { b.classList.toggle("is-on", j === goalIdx); b.setAttribute("aria-selected", j === goalIdx); });
    renderFinder(); runProgress();
  }
  function runProgress() {
    const bar = $("[data-finder-bar]"); clearTimeout(goalTimer);
    bar.classList.remove("run"); void bar.offsetWidth;
    if (!goalAuto || reduced) { bar.style.width = ((goalIdx + 1) / GOALS.length) * 100 + "%"; return; }
    bar.style.width = ""; bar.classList.add("run");
    goalTimer = setTimeout(() => selectGoal(goalIdx + 1), 6000);
  }
  $("[data-goals]").addEventListener("click", e => { const b = e.target.closest("[data-goal]"); if (b) selectGoal(+b.dataset.goal, true); });
  $(".finder").addEventListener("mouseenter", () => { if (goalAuto) { goalAuto = false; runProgress(); } });

  /* =========================================================
     HUB panels
     ========================================================= */
  const panels = $$("[data-panel]");
  const activate = p => panels.forEach(x => x.classList.toggle("is-active", x === p));
  panels.forEach(p => {
    p.addEventListener("mouseenter", () => { if (matchMedia("(min-width:960px)").matches) activate(p); });
    p.addEventListener("focus", () => activate(p));
    p.addEventListener("click", e => { if (!p.classList.contains("is-active") && matchMedia("(min-width:960px)").matches) { e.preventDefault(); activate(p); } });
  });

  /* =========================================================
     SHOP
     ========================================================= */
  let shopFilter = "all";
  const catName = { nootropic: { en: "Nootropic", fr: "Nootropique" }, stack: { en: "Stack", fr: "Stack" }, bundle: { en: "Bundle", fr: "Ensemble" } };
  function renderProducts() {
    const list = PRODUCTS.filter(p => p.id !== "p4" && (shopFilter === "all" || p.cat === shopFilter));
    $("[data-products]").innerHTML = list.map((p, i) => `
      <article class="pc" style="animation-delay:${i * 60}ms">
        <div class="pc__img">
          <img src="${p.img}" alt="${p.name[lang]}" loading="lazy">
          <div class="pc__badges">
            ${p.badge === "featured" ? `<span class="tag tag--dark">${ui("featured")}</span>` : ""}
            ${p.was ? `<span class="tag tag--hot">−${money(p.was - p.price)}</span>` : ""}
          </div>
          <div class="pc__reveal"><b>${ui("inside")}</b>${p.ingr[lang]}</div>
        </div>
        <div class="pc__body">
          <div class="pc__top"><span>${catName[p.cat][lang]}</span><span><b>★</b> ${p.rating.toLocaleString(loc())} (${p.n})</span></div>
          <h3>${p.name[lang]}</h3>
          <div class="pc__foot">
            <div class="pc__price">${money2(p.price)}${p.was ? `<s>${money2(p.was)}</s>` : ""}</div>
            <button class="pc__add" data-add="${p.id}" aria-label="${ui("addToCart")}"><i>+</i><span>${ui("add")}</span></button>
          </div>
        </div>
      </article>`).join("") + (shopFilter === "all" ? `
      <div class="promo-tile">
        <div><small>${ui("pt_eye")}</small><h3>${ui("pt_title")}</h3><p>${ui("pt_p")}</p></div>
        <a href="#top" class="btn btn--glow btn--sm">${ui("pt_cta")} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>` : "");
  }
  $$("[data-shop-tabs] button").forEach(b => b.addEventListener("click", () => {
    $$("[data-shop-tabs] button").forEach(x => x.classList.remove("is-on")); b.classList.add("is-on");
    shopFilter = b.dataset.filter; renderProducts();
  }));
  $("[data-spot-add]").addEventListener("click", e => {
    const sub = $("input[name=spot]:checked").value === "sub";
    addToCart(sub ? "p4|sub" : "p4", e.currentTarget);
  });

  /* stack builder */
  let picks = [];
  function renderBuilder() {
    $("[data-slots]").innerHTML = [0, 1, 2].map(i => picks[i]
      ? `<div class="slot filled"><img src="${P(picks[i]).img}" alt=""><button data-unpick="${picks[i]}" aria-label="${ui("remove")}">✕</button></div>`
      : `<div class="slot">+</div>`).join("");
    $("[data-picks]").innerHTML = PRODUCTS.filter(p => p.cat !== "bundle").map(p =>
      `<button class="pick ${picks.includes(p.id) ? "is-on" : ""}" data-pick="${p.id}">${p.name[lang]}</button>`).join("");
    const full = picks.reduce((s, id) => s + P(id).price, 0);
    $("[data-sb-total]").innerHTML = picks.length === 3 ? `${money2(full * .85)}<s>${money2(full)}</s>` : (picks.length ? money2(full) : "—");
    $("[data-sb-add]").disabled = picks.length !== 3;
    const lbl = $("[data-sb-add] span"); if (lbl && picks.length < 3) lbl.textContent = ui("sbMore", { n: 3 - picks.length }); else if (lbl) lbl.textContent = ui("sbAdd");
  }
  document.addEventListener("click", e => {
    const pk = e.target.closest("[data-pick]");
    if (pk) { const id = pk.dataset.pick; if (picks.includes(id)) picks = picks.filter(x => x !== id); else if (picks.length < 3) picks.push(id); else toast(ui("sbFull")); renderBuilder(); return; }
    const up = e.target.closest("[data-unpick]");
    if (up) { picks = picks.filter(x => x !== up.dataset.unpick); renderBuilder(); }
  });
  $("[data-sb-add]").addEventListener("click", () => {
    picks.forEach(id => { cart[id + "|stk"] = (cart[id + "|stk"] || 0) + 1; });
    save(); renderCart(); toast(ui("sbAdded")); picks = []; renderBuilder(); openCart();
  });

  /* ---------------- cart ---------------- */
  const SHIP_FREE = 75, ADDON = 19;
  let cart = store.get("bh_cart", {});
  let addon = store.get("bh_addon", false);
  const parse = key => { const [id, v] = key.split("|"); const p = P(id); return p ? { p, v, price: +(p.price * (v ? .85 : 1)).toFixed(2) } : null; };
  Object.keys(cart).forEach(k => { if (!parse(k)) delete cart[k]; });
  const save = () => { store.set("bh_cart", cart); store.set("bh_addon", addon); };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = () => Object.keys(cart).reduce((s, k) => s + parse(k).price * cart[k], 0) + (addon && count() ? ADDON : 0);

  function addToCart(key, btn) {
    cart[key] = (cart[key] || 0) + 1; save(); renderCart();
    const cb = $(".cart-btn"); cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
    if (btn && btn.classList.contains("pc__add")) { btn.classList.add("added"); const s = $("span", btn); s.textContent = ui("added"); setTimeout(() => { btn.classList.remove("added"); s.textContent = ui("add"); }, 1400); }
    toast(parse(key).p.name[lang] + " " + ui("toastAdd"));
    openCart();
  }
  function renderCart() {
    const n = count();
    $$("[data-cart-count]").forEach(el => { el.textContent = n; el.classList.toggle("has", n > 0); });
    $("[data-cart-items]").innerHTML = Object.keys(cart).map(k => {
      const { p, v, price } = parse(k);
      return `<div class="citem">
        <img src="${p.img}" alt="">
        <div><h4>${p.name[lang]}</h4>${v ? `<span class="var">${v === "sub" ? ui("vSub") : ui("vStk")}</span><br>` : ""}<small>${money2(price)} ${ui("each")}</small><br>
          <div class="qty"><button data-dec="${k}" aria-label="-">−</button><span>${cart[k]}</span><button data-inc="${k}" aria-label="+">+</button></div></div>
        <div class="citem__right"><b>${money2(price * cart[k])}</b><button class="remove" data-rm="${k}">${ui("remove")}</button></div>
      </div>`;
    }).join("");
    $("[data-cart-empty]").style.display = n ? "none" : "block";
    $(".addon").style.display = n ? "grid" : "none";
    $("[data-addon]").checked = addon;
    const sub = subtotal();
    $("[data-cart-sub]").textContent = money2(sub);
    const left = Math.max(0, SHIP_FREE - sub);
    $("[data-ship-msg]").innerHTML = left > 0 ? ui("shipLeft", { x: money2(left) }) : ui("shipDone");
    $("[data-ship-bar]").style.width = Math.min(100, (sub / SHIP_FREE) * 100) + "%";
    $("[data-checkout]").disabled = !n;
    const inCart = Object.keys(cart).map(k => k.split("|")[0]);
    const ups = PRODUCTS.filter(p => !inCart.includes(p.id)).sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    $("[data-upsell]").innerHTML = ups.map(p => `
      <div class="ucard"><img src="${p.img}" alt=""><small>${p.was ? ui("save") + " " + money(p.was - p.price) : p.ben[lang]}</small>
      <h5>${p.name[lang]}</h5><div class="ucard__foot"><b>${money2(p.price)}</b><button class="add-mini" data-add="${p.id}" aria-label="${ui("add")}">+</button></div></div>`).join("");
    $(".upsell").style.display = ups.length ? "block" : "none";
  }
  function openCart() { $("[data-cart]").classList.add("is-open"); $("[data-cart]").setAttribute("aria-hidden", "false"); $("[data-scrim]").classList.add("is-on"); document.body.classList.add("locked"); }
  function closeCart() { $("[data-cart]").classList.remove("is-open"); $("[data-cart]").setAttribute("aria-hidden", "true"); $("[data-scrim]").classList.remove("is-on"); if (!$("[data-modal]").classList.contains("is-open")) document.body.classList.remove("locked"); }
  $$("[data-open-cart]").forEach(b => b.addEventListener("click", openCart));
  $("[data-close-cart]").addEventListener("click", closeCart);
  $("[data-scrim]").addEventListener("click", closeCart);
  $("[data-addon]").addEventListener("change", e => { addon = e.target.checked; save(); renderCart(); });
  $("[data-up-prev]").addEventListener("click", () => { $("[data-upsell]").scrollLeft -= 182; });
  $("[data-up-next]").addEventListener("click", () => { $("[data-upsell]").scrollLeft += 182; });

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"); if (a) { e.preventDefault(); addToCart(a.dataset.add, a); return; }
    const inc = e.target.closest("[data-inc]"); if (inc) { cart[inc.dataset.inc]++; save(); renderCart(); return; }
    const dec = e.target.closest("[data-dec]"); if (dec) { const k = dec.dataset.dec; cart[k]--; if (cart[k] <= 0) delete cart[k]; save(); renderCart(); return; }
    const rm = e.target.closest("[data-rm]"); if (rm) { delete cart[rm.dataset.rm]; save(); renderCart(); return; }
    const reg = e.target.closest("[data-register]"); if (reg) { openRegister(reg.dataset.register); return; }
    const bk = e.target.closest("[data-book]"); if (bk) { openBooking(bk.dataset.book); return; }
    const cp = e.target.closest("[data-copy]"); if (cp) { try { navigator.clipboard.writeText(cp.dataset.copy); } catch (x) {} toast(ui("copied")); }
  });

  /* ---------------- modal ---------------- */
  const modal = $("[data-modal]"), mc = $("[data-modal-content]");
  function openModal(html) { mc.innerHTML = html; modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("locked"); setTimeout(() => { const f = $("input", mc); if (f) f.focus({ preventScroll: true }); }, 350); }
  function closeModal() { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); if (!$("[data-cart]").classList.contains("is-open")) document.body.classList.remove("locked"); }
  $("[data-close-modal]").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); if (e.target.closest("[data-close-modal2]")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); closeCart(); closeOwner(); } });

  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const ref = p => p + "-" + Math.floor(1000 + Math.random() * 9000);
  const lockSVG = '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  const mailSVG = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  const cardFields = () => `
    <div class="paybar"><button type="button" data-wallet>Apple Pay</button><button type="button" data-wallet>Google Pay</button></div>
    <div class="divider">${ui("orPay")}</div>
    <div class="stripe"><input name="card" inputmode="numeric" placeholder="${ui("card")}  ·  4242 4242 4242 4242" autocomplete="cc-number" maxlength="19">
      <div class="stripe__row"><input name="exp" placeholder="${ui("exp")}" maxlength="7" autocomplete="cc-exp"><input name="cvc" placeholder="${ui("cvc")}" maxlength="4" autocomplete="cc-csc"></div></div>`;
  function checkReq(form, names) {
    let ok = true;
    names.forEach(n => { const i = form.elements[n]; const bad = !i.value.trim() || (n === "email" && !validEmail(i.value)); i.classList.toggle("err", bad); if (bad) ok = false; });
    return ok;
  }
  function busy(btn) { btn.disabled = true; btn.innerHTML = "•••"; }
  function attachCardFormat(form) {
    const c = form.elements.card; if (!c) return;
    c.addEventListener("input", () => { c.value = c.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); });
    const ex = form.elements.exp; ex.addEventListener("input", () => { let v = ex.value.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + " / " + v.slice(2); ex.value = v; });
    $$("[data-wallet]", form).forEach(w => w.addEventListener("click", () => { c.value = "4242 4242 4242 4242"; ex.value = "12 / 28"; form.elements.cvc.value = "123"; form.requestSubmit(); }));
  }
  const doneHTML = (title, p, refTxt, extra) => `<div class="done"><div class="check">✓</div><h3>${title}</h3><p>${p}</p>
    <span class="ref">${refTxt}</span><div class="done__acts">${extra || ""}<button class="btn btn--glow btn--block" data-close-modal2>${ui("keep")}</button></div>
    <p class="notify">${mailSVG}${ui("notifyOwner")}</p></div>`;

  /* --- checkout --- */
  function openCheckout() {
    closeCart();
    let promo = store.get("bh_subs", []).length > 0;
    openModal(`
      <span class="m-eyebrow">${ui("co_eyebrow")}</span>
      <h3>${ui("co_title")}</h3><p class="m-sub">${ui("co_sub")}</p>
      <form class="mform" novalidate>
        <div class="mrow"><label class="mfield">${ui("name")}<input name="name" autocomplete="name"></label><label class="mfield">${ui("email")}<input name="email" type="email" autocomplete="email"></label></div>
        <div class="mfield">${ui("deliv")}<div class="opts">
          <label class="opt"><input type="radio" name="ship" value="pickup" checked>${ui("pickup")}<b>${ui("free")}</b></label>
          <label class="opt"><input type="radio" name="ship" value="local">${ui("local")}<b>${subtotal() >= SHIP_FREE ? ui("free") : money2(6.99)}</b></label>
          <label class="opt"><input type="radio" name="ship" value="post">${ui("post")}<b>${money2(12.99)}</b></label></div></div>
        ${cardFields()}
        <div class="promo"><input name="promo" placeholder="${ui("promo")}"><button type="button" class="btn btn--line btn--sm" data-promo>${ui("apply")}</button></div>
        <div class="summary" data-sum></div>
        <button class="btn btn--glow btn--block btn--lg" data-pay type="submit"></button>
        <p class="secure">${lockSVG}${ui("secure")}</p>
      </form>`);
    const f = $("form", mc);
    const render = () => {
      const method = f.elements.ship.value, sub = subtotal();
      const ship = method === "pickup" ? 0 : method === "local" ? (sub >= SHIP_FREE ? 0 : 6.99) : 12.99;
      const disc = promo ? +(sub * .1).toFixed(2) : 0;
      const base = sub - disc + ship, gst = base * .05, qst = base * .09975, total = base + gst + qst;
      $("[data-sum]", f).innerHTML = `
        <div><span>${ui("sub")}</span><span>${money2(sub)}</span></div>
        ${disc ? `<div style="color:var(--em-d)"><span>${ui("disc")}</span><span>−${money2(disc)}</span></div>` : ""}
        <div><span>${ui("ship")}</span><span>${ship ? money2(ship) : ui("free")}</span></div>
        <div><span>${ui("gst")}</span><span>${money2(gst)}</span></div>
        <div><span>${ui("qst")}</span><span>${money2(qst)}</span></div>
        <div class="total"><span>${ui("total")}</span><span>${money2(total)}</span></div>`;
      $("[data-pay]", f).innerHTML = lockSVG + ui("pay", { x: money2(total) });
      return total;
    };
    attachCardFormat(f); render();
    $$("input[name=ship]", f).forEach(r => r.addEventListener("change", render));
    $("[data-promo]", f).addEventListener("click", () => { const ok = f.elements.promo.value.trim().toUpperCase() === "BIOHUB10"; f.elements.promo.classList.toggle("err", !ok); if (ok) { promo = true; render(); toast("BIOHUB10 ✓"); } });
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!checkReq(f, ["name", "email", "card", "exp", "cvc"])) return;
      const total = render(); busy($("[data-pay]", f));
      setTimeout(() => {
        const r = ref("BH"), email = f.elements.email.value;
        const orders = store.get("bh_orders", []);
        orders.unshift({ ref: r, date: new Date().toISOString(), name: f.elements.name.value, email,
          items: Object.keys(cart).map(k => { const x = parse(k); return x.p.name.en + (x.v ? " (" + x.v + ")" : "") + " x" + cart[k]; }).join("; ") + (addon ? "; Red Light session" : ""),
          delivery: f.elements.ship.value, total: total.toFixed(2) });
        store.set("bh_orders", orders);
        cart = {}; addon = false; save(); renderCart();
        mc.innerHTML = doneHTML(ui("ok_order"), ui("ok_order_p", { e: email }), ui("ref") + " #" + r);
        renderOwner();
      }, 1300);
    });
  }
  $("[data-checkout]").addEventListener("click", openCheckout);

  /* --- event registration --- */
  function icsFor(ev) {
    const s = new Date(ev.date), en = new Date(s.getTime() + ev.dur * 60000);
    const f = d => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Montreal Biohack Hub//EN", "BEGIN:VEVENT", "UID:" + ev.id + "@biohubmtl.ca", "DTSTAMP:" + f(new Date()),
      "DTSTART:" + f(s), "DTEND:" + f(en), "SUMMARY:" + ev.t[lang], "LOCATION:Montreal Biohack Hub, Plateau-Mont-Royal, Montréal QC H2W 1Y8", "DESCRIPTION:" + ev.d[lang], "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    return URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  }
  function openRegister(id) {
    const ev = E(id); if (!ev) return;
    const paid = ev.price > 0, left = ev.cap - ev.taken;
    openModal(`
      <span class="m-eyebrow">${ui("reg_eyebrow")} · ${fmtDate(ev.date, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</span>
      <h3>${ev.t[lang]}</h3><p class="m-sub">${paid ? ui("reg_paid_sub") : ui("reg_free_sub")} · ${ui("spotsLeft", { n: left })}</p>
      <form class="mform" novalidate>
        <div class="mrow"><label class="mfield">${ui("name")}<input name="name" autocomplete="name"></label><label class="mfield">${ui("email")}<input name="email" type="email" autocomplete="email"></label></div>
        <div class="mrow">
          <label class="mfield">${ui("lang")}<select name="lang"><option value="fr" ${lang === "fr" ? "selected" : ""}>Français</option><option value="en" ${lang === "en" ? "selected" : ""}>English</option></select></label>
          <div class="mfield">${ui("tix")}<div class="stepper"><span>${paid ? money2(ev.price) : ui("free")}</span><div class="qty"><button type="button" data-q="-1">−</button><span data-qn>1</span><button type="button" data-q="1">+</button></div></div></div>
        </div>
        ${paid ? cardFields() + `<div class="summary" data-sum></div>` : ""}
        <button class="btn btn--glow btn--block btn--lg" data-go type="submit"></button>
        ${paid ? `<p class="secure">${lockSVG}${ui("secure")}</p>` : ""}
      </form>`);
    const f = $("form", mc); let q = 1;
    const upd = () => {
      $("[data-qn]", f).textContent = q;
      const tot = ev.price * q * 1.14975;
      if (paid) $("[data-sum]", f).innerHTML = `<div><span>${q} × ${money2(ev.price)}</span><span>${money2(ev.price * q)}</span></div><div><span>${ui("gst")} + ${ui("qst")}</span><span>${money2(ev.price * q * .14975)}</span></div><div class="total"><span>${ui("total")}</span><span>${money2(tot)}</span></div>`;
      $("[data-go]", f).innerHTML = paid ? lockSVG + ui("payTix", { x: money2(tot) }) : ui("confirmRsvp");
      return tot;
    };
    $$("[data-q]", f).forEach(b => b.addEventListener("click", () => { q = Math.min(Math.max(1, q + +b.dataset.q), Math.min(6, left)); upd(); }));
    if (paid) attachCardFormat(f);
    upd();
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!checkReq(f, paid ? ["name", "email", "card", "exp", "cvc"] : ["name", "email"])) return;
      const tot = upd(); busy($("[data-go]", f));
      setTimeout(() => {
        const r = ref("EV"), email = f.elements.email.value;
        const regs = store.get("bh_regs", []);
        regs.unshift({ ref: r, date: new Date().toISOString(), type: "event", item: ev.t.en, when: ev.date, name: f.elements.name.value, email, lang: f.elements.lang.value, qty: q, paid: paid ? tot.toFixed(2) : "0 (RSVP)" });
        store.set("bh_regs", regs);
        ev.taken = Math.min(ev.cap, ev.taken + q); renderEvents();
        mc.innerHTML = doneHTML(ui("ok_reg"), ui("ok_reg_p", { e: email }), "#" + r + " · " + fmtDate(ev.date, { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }),
          `<a class="btn btn--dark btn--block" href="${icsFor(ev)}" download="${ev.id}-biohack-hub.ics">${ui("addCal")}</a>`);
        renderOwner();
      }, paid ? 1300 : 700);
    });
  }

  /* --- service booking --- */
  function openBooking(id) {
    const s = S(id); if (!s) return;
    const days = []; const d = new Date(); d.setHours(12);
    while (days.length < 8) { d.setDate(d.getDate() + 1); if (d.getDay() > 0 && d.getDay() < 6) days.push(new Date(d)); }
    const slots = ["8:00", "10:30", "12:00", "14:30", "16:00", "17:30"];
    openModal(`
      <span class="m-eyebrow">${ui("bk_eyebrow")} · ${s.min} min · ${money(s.price)}</span>
      <h3>${s.t[lang]}</h3><p class="m-sub">${ui("bk_sub")}</p>
      <form class="mform" novalidate>
        <div class="mrow"><label class="mfield">${ui("name")}<input name="name" autocomplete="name"></label><label class="mfield">${ui("email")}<input name="email" type="email" autocomplete="email"></label></div>
        <label class="mfield">${ui("day")}<select name="day">${days.map(x => `<option value="${x.toISOString().slice(0, 10)}">${x.toLocaleDateString(loc(), { weekday: "long", month: "long", day: "numeric" })}</option>`).join("")}</select></label>
        <div class="mfield">${ui("time")}<div class="slots">${slots.map((t, i) => `<label><input type="radio" name="slot" value="${t}" ${i === 1 ? "checked" : ""}><span>${lang === "fr" ? t.replace(":", " h ") : t}</span></label>`).join("")}</div></div>
        <div class="opts"><label class="opt"><input type="radio" name="pay" value="later" checked>${ui("payLater")}<b>${money(s.price)}</b></label>
          <label class="opt"><input type="radio" name="pay" value="now">${ui("payNow")}<b>${money2(s.price * .95)}</b></label></div>
        <button class="btn btn--glow btn--block btn--lg" type="submit">${ui("confirmBk")}</button>
      </form>`);
    const f = $("form", mc);
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!checkReq(f, ["name", "email"])) return;
      busy($("button[type=submit]", f));
      setTimeout(() => {
        const r = ref("SV"), email = f.elements.email.value;
        const regs = store.get("bh_regs", []);
        regs.unshift({ ref: r, date: new Date().toISOString(), type: "service", item: s.t.en, when: f.elements.day.value + " " + f.elements.slot.value, name: f.elements.name.value, email, lang, qty: 1, paid: f.elements.pay.value === "now" ? (s.price * .95).toFixed(2) : "at visit" });
        store.set("bh_regs", regs);
        mc.innerHTML = doneHTML(ui("ok_bk"), ui("ok_bk_p", { e: email }), "#" + r);
        renderOwner();
      }, 800);
    });
  }

  /* =========================================================
     EVENTS — calendar strip, featured countdown, tickets
     ========================================================= */
  let evFilter = "all", selDay = null, calStart = new Date();
  const clockSVG = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  const pinSVG = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  const dayKey = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function renderCal() {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const first = new Date(Math.min(start.getTime(), new Date(EVENTS[0].date).setHours(0, 0, 0, 0)));
    calStart = first;
    const evDays = {}; EVENTS.forEach(e => { evDays[e.date.slice(0, 10)] = e; });
    let html = "", d = new Date(first);
    for (let i = 0; i < 70; i++) {
      const k = dayKey(d), ev = evDays[k], we = d.getDay() === 0 || d.getDay() === 6;
      html += `<button class="day ${ev ? "has" + (ev.price ? " paid" : "") : ""} ${we ? "we" : ""} ${k === dayKey(start) ? "today" : ""} ${selDay === k ? "is-sel" : ""}" ${ev ? `data-day="${k}" data-ev="${ev.id}"` : "tabindex='-1'"} data-m="${d.getMonth()}">
        <span>${clean(d.toLocaleDateString(loc(), { weekday: "short" }))}</span><b>${d.getDate()}</b><i></i></button>`;
      d.setDate(d.getDate() + 1);
    }
    $("[data-cal]").innerHTML = html;
    updMonth();
  }
  function updMonth() {
    const strip = $("[data-cal]"), days = $$(".day", strip); if (!days.length) return;
    const x = strip.scrollLeft + 10; const first = days.find(dd => dd.offsetLeft + dd.offsetWidth > x) || days[0];
    const base = new Date(calStart); base.setDate(base.getDate() + days.indexOf(first));
    $("[data-cal-month]").textContent = base.toLocaleDateString(loc(), { month: "long", year: "numeric" });
  }
  $("[data-cal]").addEventListener("scroll", updMonth, { passive: true });
  $("[data-cal-prev]").addEventListener("click", () => { $("[data-cal]").scrollLeft -= 360; });
  $("[data-cal-next]").addEventListener("click", () => { $("[data-cal]").scrollLeft += 360; });
  $("[data-cal]").addEventListener("click", e => {
    const b = e.target.closest("[data-day]"); if (!b) return;
    selDay = selDay === b.dataset.day ? null : b.dataset.day;
    $$(".day").forEach(x => x.classList.toggle("is-sel", x.dataset.day === selDay));
    evFilter = "all"; $$("[data-ev-tabs] button").forEach(x => x.classList.toggle("is-on", x.dataset.filter === "all"));
    renderTickets();
    const t = $(`.tk[data-id="${b.dataset.ev}"]`);
    if (t) { t.classList.add("is-flash"); t.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => t.classList.remove("is-flash"), 1800); }
  });
  function renderTickets() {
    const list = EVENTS.filter(e => (evFilter === "all" || (evFilter === "free" ? !e.price : e.price)) && !e.featured);
    $("[data-events]").innerHTML = list.length ? list.map((e, i) => {
      const d = new Date(e.date), left = e.cap - e.taken, pct = Math.round((e.taken / e.cap) * 100);
      return `<article class="tk" data-id="${e.id}" style="animation-delay:${i * 70}ms">
        <div class="tk__stub"><small>${clean(d.toLocaleDateString(loc(), { month: "short" }))}</small><b>${d.getDate()}</b><i>${clean(d.toLocaleDateString(loc(), { weekday: "short" }))}</i></div>
        <div class="tk__main">
          <div class="tk__tags"><span class="tag ${e.price ? "tag--paid" : "tag--free"}">${e.price ? ui("paidTag") : ui("free")}</span><span class="tag tag--line">${e.kind[lang]}</span></div>
          <h3>${e.t[lang]}</h3>
          <div class="tk__meta"><span>${clockSVG}${d.toLocaleTimeString(loc(), { hour: "numeric", minute: "2-digit" })} · ${e.dur} min</span><span>${pinSVG}${LOC[lang]}</span></div>
          <div class="tk__foot">
            <span class="tk__cap ${left <= 5 ? "low" : ""}"><i style="--p:${pct}%"></i>${left <= 5 ? ui("spotsLeft", { n: left }) : ui("spotsOf", { t: e.taken, c: e.cap })}</span>
            <div class="tk__buy"><span class="tk__price">${e.price ? money(e.price) : ui("free")}</span>
            <button class="btn ${e.price ? "btn--glow" : "btn--ghost"} btn--sm" data-register="${e.id}">${e.price ? ui("tickets") : ui("rsvp")}</button></div>
          </div>
        </div>
      </article>`;
    }).join("") : `<p class="empty-note">${ui("noEvents")}</p>`;
  }
  function renderFeatured() {
    const f = EVENTS.find(e => e.featured);
    $("[data-feat-date]").textContent = f.kind[lang] + " · " + fmtDate(f.date, { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" });
    $("[data-feat-title]").textContent = f.t[lang];
    $("[data-feat-desc]").textContent = f.d[lang];
    $("[data-feat-bar]").style.width = (f.taken / f.cap) * 100 + "%";
    $("[data-feat-spots]").textContent = ui("spotsOf", { t: f.taken, c: f.cap }) + " · " + ui("spotsLeft", { n: f.cap - f.taken });
    const b = $("[data-feat-btn]"); b.dataset.register = f.id; b.innerHTML = `${lockSVG}${ui("featCta", { x: money(f.price) })}`;
  }
  function tickCountdown() {
    const f = EVENTS.find(e => e.featured); let ms = Math.max(0, new Date(f.date) - Date.now());
    const v = { d: Math.floor(ms / 864e5), h: Math.floor(ms % 864e5 / 36e5), m: Math.floor(ms % 36e5 / 6e4), s: Math.floor(ms % 6e4 / 1e3) };
    $$("[data-cd]").forEach(el => { el.textContent = String(v[el.dataset.cd]).padStart(2, "0"); });
  }
  function renderEvents() { renderCal(); renderTickets(); renderFeatured(); }
  $$("[data-ev-tabs] button").forEach(b => b.addEventListener("click", () => {
    $$("[data-ev-tabs] button").forEach(x => x.classList.remove("is-on")); b.classList.add("is-on");
    evFilter = b.dataset.filter; selDay = null; $$(".day").forEach(x => x.classList.remove("is-sel")); renderTickets();
  }));

  /* =========================================================
     WELLNESS — selector
     ========================================================= */
  let svcIdx = 0;
  function renderServices() {
    $("[data-svc-list]").innerHTML = SERVICES.map((s, i) => `
      <li><button class="wl__item ${i === svcIdx ? "is-on" : ""}" data-svc="${i}">
        <span class="n">${String(i + 1).padStart(2, "0")}</span>
        <span><h4>${s.t[lang]}</h4><small>${s.min} min · ${money(s.price)}</small></span>
        <span class="ar"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></button></li>`).join("");
    if (!$("[data-svc-imgs]").children.length) $("[data-svc-imgs]").innerHTML = SERVICES.map((s, i) => `<img src="${U(s.img, 1200, 1100)}" alt="" class="${i === svcIdx ? "is-on" : ""}" loading="lazy">`).join("");
    renderSvcCard();
  }
  function renderSvcCard() {
    const s = SERVICES[svcIdx];
    $$("[data-svc-imgs] img").forEach((im, i) => im.classList.toggle("is-on", i === svcIdx));
    $("[data-svc-imgs]").style.setProperty("--tint", s.tint);
    $("[data-svc-card]").outerHTML = `<div class="wl__card" data-svc-card>
      <span class="tag">${s.tag[lang]}</span>
      <h3>${s.t[lang]}</h3><p>${s.d[lang]}</p>
      <div class="wl__benefits">${s.b[lang].map(x => `<span>${x}</span>`).join("")}</div>
      <div class="wl__facts"><div><small>${ui("dur")}</small><b>${s.min} min</b></div><div><small>${ui("price")}</small><b>${money(s.price)}</b></div>
        <div><small>${ui("intensity")}</small><span class="dots">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= s.lvl ? "on" : ""}"></i>`).join("")}</span></div></div>
      <div class="wl__acts"><small>${ui("payInfo")}</small><button class="btn btn--glow" data-book="${s.id}">${ui("bookThis")} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>
    </div>`;
  }
  $("[data-svc-list]").addEventListener("click", e => {
    const b = e.target.closest("[data-svc]"); if (!b) return;
    svcIdx = +b.dataset.svc;
    $$(".wl__item").forEach((x, i) => x.classList.toggle("is-on", i === svcIdx));
    renderSvcCard();
    if (matchMedia("(max-width:979px)").matches) $("[data-svc-stage]").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* =========================================================
     WHY — manifesto word reveal
     ========================================================= */
  const HL = { en: ["everyone.", "evidence,", "community"], fr: ["tous.", "science,", "communauté"] };
  function wrapManifesto() {
    const m = $("[data-manifesto]");
    m.innerHTML = m.textContent.trim().split(/\s+/).map(w => `<span class="w ${HL[lang].includes(w.toLowerCase()) ? "hl" : ""}">${w}</span>`).join(" ");
    scrollManifesto();
  }
  function scrollManifesto() {
    const m = $("[data-manifesto]"); if (!m) return;
    const words = $$(".w", m), r = m.getBoundingClientRect(), vh = innerHeight;
    const p = reduced ? 1 : Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  }
  addEventListener("scroll", scrollManifesto, { passive: true });

  /* =========================================================
     REVIEWS
     ========================================================= */
  function renderReviews() {
    const card = r => `<article class="rcard"><div class="rcard__top"><span class="stars">★★★★★</span><span class="rcard__tag">${r.tag[lang]}</span></div>
      <p>“${r.q[lang]}”</p><div class="rcard__who">${r.av ? `<img src="${AV(r.av)}" alt="">` : `<span class="av">${r.n.split(" ").map(x => x[0]).join("").slice(0, 2)}</span>`}<span><b>${r.n}</b><small>${r.r[lang]}</small></span></div></article>`;
    const a = REVIEWS.slice(0, 4), b = REVIEWS.slice(4);
    $('[data-rv-row="0"]').innerHTML = [...a, ...a, ...a, ...a].map(card).join("");
    $('[data-rv-row="1"]').innerHTML = [...b, ...b, ...b, ...b].map(card).join("");
  }

  /* =========================================================
     FOOTER — open now status (Montréal time)
     ========================================================= */
  function openStatus() {
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Montreal", weekday: "short", hour: "numeric", hour12: false }).formatToParts(new Date());
    const wd = parts.find(p => p.type === "weekday").value, h = +parts.find(p => p.type === "hour").value % 24;
    const open = !["Sat", "Sun"].includes(wd) && h >= 7 && h < 19;
    $("[data-open-status]").textContent = open ? ui("openNow") : ui("closedNow");
    $("[data-open-dot]").classList.toggle("closed", !open);
  }

  /* ---------------- newsletter ---------------- */
  function addSub(o) {
    const subs = store.get("bh_subs", []);
    if (!subs.some(s => s.email.toLowerCase() === o.email.toLowerCase())) subs.unshift(o);
    store.set("bh_subs", subs); renderOwner();
  }
  const nf = $("[data-news-form]");
  nf.addEventListener("submit", e => {
    e.preventDefault();
    const err = $("[data-news-error]"); err.textContent = "";
    const email = nf.elements.email, first = nf.elements.first;
    email.classList.toggle("err", !validEmail(email.value));
    if (!validEmail(email.value)) { err.textContent = ui("err_email"); return; }
    if (!nf.elements.consent.checked) { err.textContent = ui("err_consent"); return; }
    addSub({ date: new Date().toISOString(), first: first.value.trim(), email: email.value.trim(), lang: nf.elements.lang.value,
      interests: $$("input[name=int]:checked", nf).map(i => i.value).join("|"), source: "homepage", consent: "yes" });
    $("[data-news-success]").hidden = false; toast(ui("subOk"));
  });
  $("[data-mini-form]").addEventListener("submit", e => {
    e.preventDefault(); const i = $("input", e.target);
    if (!validEmail(i.value)) { toast(ui("err_email")); return; }
    addSub({ date: new Date().toISOString(), first: "", email: i.value.trim(), lang, interests: "", source: "footer", consent: "yes" });
    i.value = ""; toast(ui("miniOk"));
  });

  /* ---------------- owner demo panel ---------------- */
  let otab = "subs";
  const owner = $("[data-owner]");
  function closeOwner() { owner.classList.remove("is-open"); owner.setAttribute("aria-hidden", "true"); }
  $("[data-owner-open]").addEventListener("click", () => { owner.classList.toggle("is-open"); owner.setAttribute("aria-hidden", !owner.classList.contains("is-open")); renderOwner(); });
  $("[data-owner-close]").addEventListener("click", closeOwner);
  $$("[data-owner-tabs] button").forEach(b => b.addEventListener("click", () => { $$("[data-owner-tabs] button").forEach(x => x.classList.remove("is-on")); b.classList.add("is-on"); otab = b.dataset.otab; renderOwner(); }));
  function csv(rows, name) {
    if (!rows.length) return;
    const keys = Object.keys(rows[0]);
    const esc = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
    const text = [keys.join(",")].concat(rows.map(r => keys.map(k => esc(r[k])).join(","))).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + text], { type: "text/csv" })); a.download = name; a.click();
  }
  function renderOwner() {
    const body = $("[data-owner-body]"); if (!body) return;
    const map = {
      subs: { rows: store.get("bh_subs", []), label: ui("o_subs"), cols: ["email", "lang", "interests"], file: "subscribers.csv" },
      orders: { rows: store.get("bh_orders", []), label: ui("o_orders"), cols: ["ref", "email", "total"], file: "orders.csv" },
      regs: { rows: store.get("bh_regs", []), label: ui("o_regs"), cols: ["item", "email", "paid"], file: "registrations.csv" }
    }[otab];
    const extra = otab === "orders" && map.rows.length ? ` · ${money2(map.rows.reduce((s, r) => s + +r.total, 0))} ${ui("o_rev")}` : "";
    body.innerHTML = `<div class="ostat"><div><b>${map.rows.length}</b><small>${map.label}${extra}</small></div>
      <button class="btn btn--glow btn--sm" data-export ${map.rows.length ? "" : "disabled"}>↓ ${ui("export")}</button></div>
      ${map.rows.length ? `<table class="otable"><thead><tr>${map.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${map.rows.slice(0, 12).map(r => `<tr>${map.cols.map(c => `<td>${r[c] ?? ""}</td>`).join("")}</tr>`).join("")}</tbody></table>` : `<p class="oempty">${ui("o_empty")}</p>`}`;
    const ex = $("[data-export]", body); if (ex) ex.addEventListener("click", () => csv(map.rows, map.file));
  }

  /* ---------------- nav / reveal / counters ---------------- */
  const burger = $("[data-burger]"), mnav = $("[data-mnav]");
  burger.addEventListener("click", () => { burger.classList.toggle("is-open"); mnav.classList.toggle("is-open"); });
  $$("a", mnav).forEach(a => a.addEventListener("click", () => { burger.classList.remove("is-open"); mnav.classList.remove("is-open"); }));

  let io;
  function observe() {
    if (!("IntersectionObserver" in window)) { $$("[data-reveal]").forEach(el => el.classList.add("is-in")); return; }
    io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    $$("[data-reveal]:not(.is-in)").forEach(el => io.observe(el));
  }
  const cio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; const el = en.target, to = +el.dataset.count; let t0;
    const step = ts => { t0 = t0 || ts; const p = Math.min(1, (ts - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cio.unobserve(el);
  }), { threshold: .5 }) : null;
  $$("[data-count]").forEach(el => cio ? cio.observe(el) : (el.textContent = el.dataset.count));

  function renderAll() {
    renderGoals(); renderFinder(); renderProducts(); renderBuilder(); renderCart(); renderEvents(); renderServices();
    wrapManifesto(); renderReviews(); renderOwner(); openStatus(); tickCountdown();
  }
  applyLang(false);
  runProgress();
  observe();
  setInterval(tickCountdown, 1000);
  setInterval(openStatus, 60000);
})();
