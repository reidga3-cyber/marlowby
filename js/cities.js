/* =============================================================
   cities.js — the interactive map on cities.html.
   Pointing at (or tabbing to) a pin previews that city in the panel.
   Clicking follows the link to the city's section below.
   Without JavaScript the pins still work as ordinary links.
   ============================================================= */
(function () {
  'use strict';
  var data = window.MARLOWBY_DATA;
  var panel = document.querySelector('[data-map-panel]');
  var stops = document.querySelectorAll('a.map__stop');
  if (!data || !panel) return;

  function preview(slug) {
    var c = data.cities.filter(function (x) { return x.slug === slug; })[0];
    panel.querySelector('[data-map-kicker]').textContent = c.box + ' · ' + c.when;
    panel.querySelector('[data-map-name]').textContent = c.name + ', ' + c.state;
    panel.querySelector('[data-map-blurb]').textContent = c.blurb;
    var link = panel.querySelector('[data-map-link]');
    link.href = '#' + slug;
    link.textContent = 'Explore ' + c.name;
    stops.forEach(function (s) { s.classList.toggle('is-active', s.getAttribute('data-city') === slug); });
  }
  stops.forEach(function (s) {
    var go = function () { preview(s.getAttribute('data-city')); };
    s.addEventListener('pointerenter', go);
    s.addEventListener('focus', go);
  });

  // Filter buttons: all stops, pilot season, or first season
  var filters = document.querySelectorAll('[data-map-filter]');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      var want = b.getAttribute('data-map-filter');
      filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      stops.forEach(function (s) { s.classList.toggle('is-dim', want !== 'all' && s.getAttribute('data-season') !== want); });
    });
  });
  preview('savannah');
})();
