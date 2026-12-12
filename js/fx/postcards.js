/* =============================================================
   postcards.js — postcards deal onto the table, then flip over.

   Deal: the first time the postcard grid scrolls into view, every
   card starts stacked in one "deck" above the middle of the grid,
   tipped back in 3D, and GSAP sends them one by one to their own
   spot, where they land flat. We measure how far each card is from
   the deck spot, so the animation fits any screen size.

   Flip: the CSS turns a card over on mouse hover or keyboard focus.
   Phones have no hover, so here the first tap flips the card and
   shows its back (a fun fact and "Visit"); a second tap follows the
   link. Without JavaScript, a tap simply opens the city page.

   Keyboard: Tab to a card and it flips over. Space turns it back and
   forth, Escape turns it face up, and Enter opens the city page.
   ============================================================= */
(function () {
  'use strict';
  var M = window.Marlowby;
  if (!M) return;

  // ---- Tap to flip on touch screens ----
  var cards = document.querySelectorAll('.postcard--flip');
  if (!window.matchMedia('(hover: hover)').matches) {
    cards.forEach(function (card) {
      card.querySelector('.postcard__link').addEventListener('click', function (e) {
        if (e.detail === 0) return;                             // Enter key or screen reader: go
        if (card.classList.contains('is-flipped')) return;   // second tap: go
        e.preventDefault();                                     // first tap: flip
        cards.forEach(function (c) { c.classList.toggle('is-flipped', c === card); });
      });
    });
  }

  // ---- Keyboard: Space flips, Escape turns the card face up ----
  cards.forEach(function (card) {
    var link = card.querySelector('.postcard__link');
    link.addEventListener('keydown', function (e) {
      if (e.key === ' ') {
        e.preventDefault();                                     // don't scroll the page
        card.classList.toggle('is-face-up');
      } else if (e.key === 'Escape') {
        card.classList.add('is-face-up');
      }
    });
    link.addEventListener('blur', function () { card.classList.remove('is-face-up'); });
  });

  // ---- Deal the cards ----
  if (!M.motionOK) return;
  var gsap = window.gsap;
  document.querySelectorAll('[data-deal]').forEach(function (grid) {
    var items = grid.querySelectorAll('.postcard');
    gsap.set(items, { opacity: 0 });                          // hidden until dealt
    M.playOnce(grid, function () {
      var g = grid.getBoundingClientRect();
      var deckX = g.left + g.width / 2, deckY = g.top - 60;  // the deck sits above the grid's center
      items.forEach(function (card, i) {
        var r = card.getBoundingClientRect();
        gsap.fromTo(card, {
          opacity: 0,
          x: deckX - (r.left + r.width / 2),
          y: deckY - (r.top + r.height / 2),
          rotation: (i % 2 ? 7 : -9) + i,
          rotationX: 35,          // tipped back, as if still in the dealer's hand
          scale: 1.08,
          transformPerspective: 1200
        }, {
          opacity: 1, x: 0, y: 0, rotation: 0, rotationX: 0, scale: 1,
          duration: 0.75, delay: i * 0.14, ease: 'power3.out',
          clearProps: 'transform'   // then sit perfectly still
        });
      });
    }, 'top 75%');
  });
})();
