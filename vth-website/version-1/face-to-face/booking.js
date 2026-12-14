/* Face to face: "Submit Provisional Booking Without Obligation" opens the booking form in a pop-up */
(function () {
  'use strict';
  var m = document.getElementById('bookingModal'); if (!m) return;
  var last = null;
  function open(e) { last = e.currentTarget; m.hidden = false; document.body.style.overflow = 'hidden'; var f = m.querySelector('input,select,button:not([data-close-booking])'); if (f) f.focus(); }
  function close() { m.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-booking]'), function (b) { b.addEventListener('click', open); });
  m.querySelector('[data-close-booking]').addEventListener('click', close);
  m.addEventListener('click', function (e) { if (e.target === m) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
  if (location.hash === '#request') { var b = document.querySelector('[data-open-booking]'); if (b) b.click(); }
})();
