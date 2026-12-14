/* Face to face: the provisional booking button opens the booking-request pop-up (booking-request.js);
   "Request Without Sign Up" there opens this page's request form in its own pop-up. */
(function () {
  'use strict';
  var m = document.getElementById('bookingModal'); if (!m) return;
  function open() { m.hidden = false; document.body.style.overflow = 'hidden'; var f = m.querySelector('input,select,button:not([data-close-booking])'); if (f) f.focus(); }
  function close() { m.hidden = true; document.body.style.overflow = ''; }
  window.VTH_openForm = open;
  m.querySelector('[data-close-booking]').addEventListener('click', close);
  m.addEventListener('click', function (e) { if (e.target === m) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
  function fromHash() {
    if (location.hash === '#request-form') open();
    else if (location.hash === '#request' && window.VTH_openBooking) window.VTH_openBooking();
  }
  window.addEventListener('load', fromHash);
  window.addEventListener('hashchange', fromHash);
})();
