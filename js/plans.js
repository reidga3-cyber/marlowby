/* =============================================================
   plans.js — the price toggle on plans.html.
   Each price carries two numbers in its HTML (data-per and
   data-total). The toggle picks one and counts up or down to it.
   ============================================================= */
(function () {
  'use strict';
  var buttons = document.querySelectorAll('[data-price-mode]');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(mode) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-price-mode') === mode)); });
    document.querySelectorAll('[data-note]').forEach(function (n) { n.textContent = n.getAttribute('data-' + mode); });
    document.querySelectorAll('[data-price]').forEach(function (el) {
      var goal = Number(el.getAttribute('data-' + mode));
      if (still || !window.gsap) { el.textContent = goal; return; }
      var count = { n: Number(el.textContent) };
      window.gsap.to(count, { n: goal, duration: 0.6, ease: 'power2.out', overwrite: true,
        onUpdate: function () { el.textContent = Math.round(count.n); } });
    });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-price-mode')); }); });
})();
