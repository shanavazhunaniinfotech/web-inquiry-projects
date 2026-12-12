/* Floating "All pages" index for client review */
(function () {
  var me = document.currentScript;
  var base = new URL('./', me.src).href; // .../version-1/
  var groups = [
    ['Main', [['', 'Home'], ['about/', 'About'], ['how-it-works/', 'How it works'], ['training/', 'Training & courses'], ['pricing/', 'Pricing'], ['sectors/', 'All 9 sector hubs'], ['case-studies/', 'Case studies'], ['faqs/', 'FAQs'], ['contact/', 'Contact'], ['verify/', 'Verify a certificate']]],
    ['Account', [['login/', 'Log in'], ['signup/', 'Sign up']]],
    ['Legal', [['terms/', 'Terms'], ['privacy/', 'Privacy'], ['cookies/', 'Cookies'], ['accessibility/', 'Accessibility']]]
  ];
  var sect = (window.VTH_SECTORS || []).map(function (s) { return ['sector/?s=' + s.slug, s.name]; });
  if (!sect.length) sect = [['sector/?s=adult-care', 'Sector hub page']];
  groups.push(['Sector hub pages', sect]);

  var here = location.href.split('#')[0].replace(/index\.html(?=$|\?)/, '');
  var count = 0;
  var html = groups.map(function (g) {
    return '<div class="ap__g"><h4>' + g[0] + '</h4><ul>' + g[1].map(function (l) {
      count++;
      var href = base + l[0], cur = here === href || (l[0] && l[0].indexOf('?') < 0 && here.split('?')[0] === href);
      return '<li><a href="' + href + '"' + (cur ? ' aria-current="page"' : '') + '>' + l[1] + '</a></li>';
    }).join('') + '</ul></div>';
  }).join('');

  var css = '.ap{position:fixed;left:20px;bottom:20px;z-index:200;font-family:var(--sans,system-ui,sans-serif)}' +
    '.ap__btn{display:flex;align-items:center;gap:8px;padding:11px 16px 11px 13px;border-radius:999px;background:var(--yellow,#FFB900);color:var(--ink,#070E4F);border:2px solid var(--ink,#070E4F);box-shadow:3px 3px 0 var(--ink,#070E4F);font-family:inherit;font-weight:800;font-size:.9rem;line-height:1;cursor:pointer;transition:transform .2s,box-shadow .2s}' +
    '.ap__btn:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--ink,#070E4F)}' +
    '.ap__btn svg{width:18px;height:18px}.ap__btn i{font-style:normal;background:var(--ink,#070E4F);color:#fff;border-radius:99px;padding:3px 7px;font-size:.72rem}' +
    '.ap__panel{position:absolute;left:0;bottom:calc(100% + 12px);width:min(560px,calc(100vw - 40px));max-height:min(82vh,760px);overflow:auto;background:#fff;color:var(--ink,#070E4F);border:2px solid var(--ink,#070E4F);border-radius:22px;box-shadow:6px 6px 0 var(--ink,#070E4F);padding:20px 22px;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .2s,transform .2s,visibility .2s}' +
    '.ap.is-open .ap__panel{opacity:1;visibility:visible;transform:none}' +
    '.ap__top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}.ap__top b{font-size:1.1rem}.ap__top small{display:block;opacity:.65;font-weight:500;margin-top:3px}' +
    '.ap__x{width:34px;height:34px;border-radius:50%;border:2px solid var(--ink,#070E4F);background:#fff;font-size:1.1rem;line-height:1;cursor:pointer;flex:none}' +
    '.ap__cols{columns:2;column-gap:26px}.ap__g{break-inside:avoid}' +
    '.ap__g h4{margin:4px 0 6px;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--violet,#192AC1)}' +
    '.ap__g ul{list-style:none;margin:0 0 12px;padding:0}.ap__g a{display:block;padding:6px 10px;margin:0 -10px;border-radius:10px;font-weight:600;font-size:.92rem;color:inherit;text-decoration:none}' +
    '.ap__g a:hover{background:var(--lav,#EEF0FF)}.ap__g a[aria-current]{background:var(--ink,#070E4F);color:#fff}' +
    '.ap__v{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:2px dashed rgba(7,14,79,.18)}.ap__v a{padding:7px 12px;border-radius:99px;border:2px solid var(--ink,#070E4F);font-weight:700;font-size:.82rem;color:inherit;text-decoration:none}.ap__v a[aria-current]{background:var(--ink,#070E4F);color:#fff}' +
    '@media (max-width:640px){.ap{left:14px;bottom:14px}.ap__cols{columns:1}.ap__btn{padding:10px 14px 10px 12px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var v2 = base + '../version-2/' + (/\/sector\//.test(location.pathname) ? 'sector/' + location.search : '');
  var el = document.createElement('div'); el.className = 'ap';
  el.innerHTML = '<div class="ap__panel" id="apPanel" role="dialog" aria-label="All pages">' +
    '<div class="ap__top"><div><b>All pages</b><small>' + count + ' pages in this design. Click any to open it.</small></div><button type="button" class="ap__x" aria-label="Close">×</button></div>' +
    '<div class="ap__cols">' + html + '</div>' +
    '<div class="ap__v"><a href="' + base + '" aria-current="page">Version 1</a><a href="' + v2 + '">Version 2</a></div></div>' +
    '<button type="button" class="ap__btn" aria-expanded="false" aria-controls="apPanel"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>All pages <i>' + count + '</i></button>';
  document.body.appendChild(el);

  var btn = el.querySelector('.ap__btn');
  function set(o) { el.classList.toggle('is-open', o); btn.setAttribute('aria-expanded', String(o)); }
  btn.addEventListener('click', function (e) { e.stopPropagation(); set(!el.classList.contains('is-open')); });
  el.querySelector('.ap__x').addEventListener('click', function () { set(false); btn.focus(); });
  document.addEventListener('click', function (e) { if (!el.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
