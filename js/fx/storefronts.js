/* =============================================================
   storefronts.js — the maker shops "open for the day".

   How it works, in plain English:
   Every storefront picture is one shared SVG drawing. Inside it,
   the awning is squashed by a CSS variable called --roll (0 = rolled
   up, 1 = rolled down) and the window light is faded by --lit
   (0 = off, 1 = on). CSS variables pass from each card into its copy
   of the drawing, so GSAP can animate them card by card:
     1. the awning rolls down and bounces to a stop
     2. the window lights flicker on, like an old sign warming up
   Cards in the same row start one after another. Each card plays
   once, when it first scrolls into view.

   The gentle 3D tilt toward the mouse reuses the tilt code in
   main.js (data-tilt); the CSS for it is in _home.scss.
   ============================================================= */
(function () {
  'use strict';
  var M = window.Marlowby;
  if (!M || !M.motionOK) return;   // reduced motion: shops are already open
  var gsap = window.gsap;

  document.querySelectorAll('.maker-card__art').forEach(function (art) {
    var card = art.closest('.maker-card');
    // Position within its row (0, 1, 2) so neighbors open in turn
    var siblings = Array.prototype.indexOf.call(card.parentElement.children, card);
    gsap.set(art, { '--roll': 0, '--lit': 0 });
    M.playOnce(card, function () {
      gsap.timeline({ delay: (siblings % 3) * 0.18 })
        .to(art, { '--roll': 1, duration: 0.9, ease: 'bounce.out' })
        .to(art, { keyframes: [{ '--lit': 1, duration: 0.06 }, { '--lit': 0.2, duration: 0.08 }, { '--lit': 1, duration: 0.1 }, { '--lit': 0.6, duration: 0.06 }, { '--lit': 1, duration: 0.2 }] }, '-=0.25');
    }, 'top 85%');
  });
})();
