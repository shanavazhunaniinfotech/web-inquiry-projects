(function(){
  // Countdown to Dec 20, 2026, end of day Pacific (PST = UTC-8)
  var target = Date.UTC(2026, 11, 21, 8, 0, 0);
  var d = document.getElementById('cd-d'), h = document.getElementById('cd-h'), m = document.getElementById('cd-m');
  function tick(){
    var diff = Math.max(0, target - Date.now());
    d.textContent = Math.floor(diff / 864e5);
    h.textContent = Math.floor(diff / 36e5) % 24;
    m.textContent = Math.floor(diff / 6e4) % 60;
  }
  tick(); setInterval(tick, 30000);

  // Highlight today's step (Pacific date)
  var today = new Date().toLocaleDateString('en-CA', {timeZone: 'America/Los_Angeles'});
  document.querySelectorAll('.day').forEach(function(el){
    if (el.dataset.date === today) el.classList.add('is-today');
  });

  // Reveal days on scroll
  var days = document.querySelectorAll('.day');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold: .15});
    days.forEach(function(el){ io.observe(el); });
  } else days.forEach(function(el){ el.classList.add('in'); });
})();
