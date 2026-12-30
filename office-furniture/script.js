(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
  HM.init({ key: 'hm-one', title: 'Your bag', upTitle: 'Completes the room', free: 5000 });
  $$('[data-toast]').forEach(function (b) { b.addEventListener('click', function () { HM.toast(b.dataset.toast); }); });

  // reveal
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  $$('[data-r]').forEach(function (e) { var i = [].indexOf.call(e.parentNode.children, e); e.style.setProperty('--d', Math.min(i % 4, 3) * .08 + 's'); io.observe(e); });

  // menu
  var mb = $('.menu-b'), mg = $('#mega'), hov = matchMedia('(hover:hover) and (min-width:901px)').matches, tm;
  function menu(o) { clearTimeout(tm); mg.classList.toggle('on', o); mg.inert = !o; mb.setAttribute('aria-expanded', o); }
  mb.addEventListener('click', function (e) { menu(hov && e.detail ? true : !mg.classList.contains('on')); });
  if (hov) { mb.addEventListener('mouseenter', function () { menu(true); }); $('.hd').addEventListener('mouseleave', function () { tm = setTimeout(menu, 160, false); }); mg.addEventListener('mouseenter', function () { clearTimeout(tm); }); }
  mg.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mg.classList.contains('on')) { menu(false); mb.focus(); } });

  // hero: morning to evening. The page dims with the room.
  var day = $('#day'), clock = $('#clock'), hero = $('#hero'), v = 0, touched = false;
  var mix = function (a, b, t) { return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }).join(',') + ')'; };
  function paint(x) {
    v = x; var t = x / 100, m = Math.round((9 + t * 10) * 4) * 15, s = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    clock.textContent = s; day.setAttribute('aria-valuetext', s);
    var ease = t * t * (3 - 2 * t), txt = Math.min(1, Math.max(0, (ease - .38) / .1));
    hero.style.setProperty('--eve', ease); hero.style.setProperty('--hb', mix([242, 242, 239], [23, 26, 34], ease)); hero.style.setProperty('--hc', mix([27, 26, 25], [242, 240, 235], txt)); head();
  }
  var hd = $('.hd');
  function head() { var on = hero.getBoundingClientRect().bottom > 70 && v > 0; ['--hb', '--hc'].forEach(function (k) { on ? hd.style.setProperty(k, hero.style.getPropertyValue(k)) : hd.style.removeProperty(k); }); }
  addEventListener('scroll', head, { passive: true });
  day.addEventListener('input', function () { touched = true; if (tw) tw.kill(); paint(+day.value); });
  var tw;
  if (window.gsap && !calm) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.ln>span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-s>*', { y: 22, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, delay: .45 });
    gsap.from('.scene', { scale: 1.09, duration: 2.2, ease: 'expo.out' });
    // one quiet demonstration of the slider, cancelled as soon as anyone touches it
    var o = { x: 0 }; tw = gsap.to(o, { x: 100, duration: 4.2, delay: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 1, repeatDelay: 1.6, onUpdate: function () { if (!touched) { day.value = o.x; paint(o.x); } } });
    var ev = $('.eve img'); if (!ev.complete) { tw.pause(); ev.addEventListener('load', function () { if (!touched) tw.play(); }); }
    $$('.mats-i img,.q-img').forEach(function (i) { gsap.fromTo(i, { scale: 1.12, yPercent: -3 }, { scale: 1.12, yPercent: 3, ease: 'none', scrollTrigger: { trigger: i.parentNode, scrub: true } }); });
    gsap.from('.ft-w', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.ft-w', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }
  paint(0);

  // collection index
  var ci = $$('.cats-i img');
  $$('.cats-l a').forEach(function (a, i) { ['mouseenter', 'focus'].forEach(function (ev) { a.addEventListener(ev, function () { if (ci[i].classList.contains('on')) return; ci.forEach(function (x) { x.classList.toggle('was', x.classList.contains('on')); x.classList.remove('on'); }); ci[i].classList.add('on'); }); }); });

  // finish swatches
  $$('.sw button').forEach(function (b) { b.addEventListener('click', function () { var c = b.closest('.pc'), q = $('.qa', c); $$('.sw button', c).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('[data-main]', c).src = 'img/' + b.dataset.img + '.webp'; var alt = $('.alt', c); if (alt) alt.style.visibility = b.dataset.img === 's_exe' ? '' : 'hidden'; q.dataset.v = b.dataset.img; q.dataset.vn = b.dataset.n; }); });

  // rooms
  var R = [
    { h: 'Executive office', p: 'For one person and the two across the desk.', s: 'desk:1,exe:1,meet:2,cred:1,lounge:1,lamp:1' },
    { h: 'Boardroom', p: 'Seats nine, with storage for everything else.', s: 'conf:1,exe:1,meet:8,cred:1' },
    { h: 'Reception', p: 'A desk with presence and somewhere good to wait.', s: 'recep:1,sofa:1,lounge:2,lamp:1' }], tabs = $$('.tabs button'), ri = $$('.room-i img');
  function room(i) {
    var r = R[i], s = $('.sheet'); tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; }); ri.forEach(function (x, k) { x.classList.toggle('on', k === i); }); $('#room').setAttribute('aria-labelledby', 't' + i);
    $('h3', s).textContent = r.h; $('.sheet-p', s).textContent = r.p; $('ul', s).innerHTML = r.s.split(',').map(function (x) { x = x.split(':'); var p = HM.P[x[0]]; return '<li><span>' + x[1] + '</span><span>' + p.n + ' ' + p.t.split(',')[0].toLowerCase() + '</span><span>' + HM.money(p.p * x[1]) + '</span></li>'; }).join('');
    $('strong', s).textContent = HM.money(HM.sum(r.s)); $('.btn', s).dataset.set = r.s;
  }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { room(i); }); t.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { var n = (i + d + 3) % 3; room(n); tabs[n].focus(); } }); }); room(0);

  // audience
  var W = [
    ['One contact, one contract and one invoice, whether you are fitting out a floor or a building.', [['Space planning', 'Layouts drawn to your floor plan'], ['Phased delivery', 'Installed out of hours, floor by floor'], ['Volume pricing', 'From ten workstations upwards'], ['Account terms', 'Purchase orders and 30-day invoices']]],
    ['Begin with the desks you need this month. Add matching ones when the team doubles.', [['Fast-track range', 'Core pieces dispatched in ten days'], ['Spread the cost', 'Monthly payments over 24 months'], ['Matching finishes', 'Held for repeat orders'], ['Buy-back', 'Credit when you move or upgrade']]],
    ['Specify with confidence. We send the files, the samples and the data sheets before you ask twice.', [['BIM and CAD files', 'Revit, DWG and SketchUp for every piece'], ['Custom sizes', 'Tables and desks made to drawing'], ['Trade pricing', 'Fixed for the life of the project'], ['Site coordination', 'We deal with the contractor directly']]],
    ['Your scheme, your client. We stay in the background and make it arrive on time.', [['Trade pricing', 'Clear margins on every order'], ['Loan pieces', 'Try chairs with your client first'], ['Your own fabrics', 'We upholster in what you specify'], ['Project tracking', 'One page showing every delivery']]]], wo = $('.who-o');
  function who(i) { $$('.who button').forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); $('.who-p').textContent = W[i][0]; $('ul', wo).innerHTML = W[i][1].map(function (x) { return '<li><b>' + x[0] + '</b>' + x[1] + '</li>'; }).join(''); wo.classList.remove('sw-x'); void wo.offsetWidth; wo.classList.add('sw-x'); }
  $$('.who button').forEach(function (b, i) { b.addEventListener('click', function () { who(i); }); }); who(0);
  $('.biz-f').addEventListener('submit', function (e) { e.preventDefault(); var f = e.target, er = $('.err', f); if (!f.name.value && !f.elements.name.value) { er.textContent = 'Add your name so we know who to reply to.'; f.elements.name.focus(); } else if (!f.elements.email.checkValidity()) { er.textContent = 'Enter a work email, like name@company.com.'; f.elements.email.focus(); } else { er.textContent = ''; f.reset(); HM.toast('Request received. A planner will reply within two working days.'); } });

  // reviews
  var Q = [['The desk was the first thing our clients commented on. Then they sat down, and nobody wanted to leave the meeting.', 'Managing partner, law firm. Executive floor, 14 offices'], ['They drew the layout on Tuesday, sent samples on Thursday and fitted the whole floor over one weekend.', 'Operations director, investment company. 120 workstations'], ['I specify a lot of furniture. This is the rare range where the drawings match what comes out of the crate.', 'Principal architect, design studio. Headquarters reception']], qi = 0, qw = $('.q-w');
  function quote(d) { qi = (qi + d + Q.length) % Q.length; $('blockquote').textContent = Q[qi][0]; $('.q-by').textContent = Q[qi][1]; $('.q-n span').textContent = (qi + 1) + ' of ' + Q.length; if (d) { qw.classList.remove('sw-x'); void qw.offsetWidth; qw.classList.add('sw-x'); } }
  $$('.q-n button').forEach(function (b) { b.addEventListener('click', function () { quote(+b.dataset.d); }); }); quote(0);
  $('.nl').addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', e.target); $('p', e.target).textContent = i.checkValidity() ? 'You are on the list.' : 'Enter an email address like name@company.com.'; if (i.checkValidity()) i.value = ''; });
})();
