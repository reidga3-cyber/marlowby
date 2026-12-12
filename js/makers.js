/* =============================================================
   makers.js — the city filter on makers.html.
   Shows one city's makers at a time, or all of them.
   ============================================================= */
(function () {
  'use strict';
  var buttons = document.querySelectorAll('[data-maker-filter]');
  var groups = document.querySelectorAll('[data-maker-city]');
  var status = document.querySelector('[data-maker-status]');

  function show(city) {
    var count = 0;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-maker-filter') === city)); });
    groups.forEach(function (g) {
      g.hidden = city !== 'all' && g.getAttribute('data-maker-city') !== city;
      if (!g.hidden) count += g.querySelectorAll('.maker-card').length;
    });
    status.textContent = 'Showing ' + count + ' makers';
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-maker-filter')); }); });
  // A search result may link to a maker the filter is hiding: show everyone again
  window.addEventListener('hashchange', function () {
    var el = document.getElementById(location.hash.slice(1));
    if (el && el.closest('[hidden]')) { show('all'); el.scrollIntoView(); }
  });
})();
