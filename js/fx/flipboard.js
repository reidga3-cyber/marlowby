/* =============================================================
   flipboard.js — numbers that count up like a split-flap
   departure board at a train station.

   How it works, in plain English:
   Each character gets a tile cut in half across the middle:
     - a still TOP half that shows the NEXT character
     - a still BOTTOM half that shows the CURRENT character
     - a "leaf" hinged on the middle line, with the current top
       half on its front and the next bottom half on its back
   GSAP rotates the leaf down 180 degrees (rotateX). Halfway, its
   front disappears (backface-visibility: hidden) and its back
   shows, so the next character seems to fall into place.
   Repeat a few times per tile and the number "rolls" to its value.

   The real number stays in the page for screen readers. Without
   JavaScript, the plain number shows; with reduced motion, the
   tiles show the final number without flipping.
   ============================================================= */
(function () {
  'use strict';
  var M = window.Marlowby;
  var boards = document.querySelectorAll('[data-flipboard]');
  if (!M || !boards.length) return;

  var DIGITS = '0123456789';

  // Build one tile and return a small object to control it
  function makeTile(ch) {
    var tile = document.createElement('span');
    tile.className = 'flap__tile';
    tile.innerHTML =
      '<span class="flap__half flap__half--top"><span></span></span>' +
      '<span class="flap__half flap__half--bottom"><span></span></span>' +
      '<span class="flap__leaf"><span class="flap__face flap__face--front"><span></span></span>' +
      '<span class="flap__face flap__face--back"><span></span></span></span>';
    var q = function (s) { return tile.querySelector(s + ' > span'); };
    var parts = { top: q('.flap__half--top'), bottom: q('.flap__half--bottom'), front: q('.flap__face--front'), back: q('.flap__face--back') };
    var leaf = tile.querySelector('.flap__leaf');
    var show = function (c) { parts.top.textContent = parts.bottom.textContent = parts.front.textContent = parts.back.textContent = c; };
    show(ch);
    return {
      el: tile,
      show: show,
      // One flip from the current character to the next: returns a GSAP timeline
      flip: function (from, to) {
        return window.gsap.timeline()
          .add(function () { parts.top.textContent = to; parts.back.textContent = to; parts.front.textContent = from; parts.bottom.textContent = from; })
          .fromTo(leaf, { rotationX: 0 }, { rotationX: -180, duration: 0.16, ease: 'power2.in' })
          .add(function () { show(to); window.gsap.set(leaf, { rotationX: 0 }); });
      }
    };
  }

  // The list of characters a tile passes through on its way to "target"
  function route(target, spins) {
    var i = DIGITS.indexOf(target);
    if (i < 0) return [' ', target];                         // a symbol like "$" just drops in
    var steps = [];
    for (var k = spins; k >= 0; k--) steps.push(DIGITS[(i - k + 100) % 10]);
    return [' '].concat(steps);
  }

  boards.forEach(function (b) {
    var text = b.textContent.trim();
    // Keep the real number for screen readers; the tiles are just a picture of it
    b.innerHTML = '<span class="sr-only">' + text + '</span>';
    var board = document.createElement('span');
    board.className = 'flap';
    board.setAttribute('aria-hidden', 'true');
    var tiles = text.split('').map(function (ch) { var t = makeTile(ch); board.appendChild(t.el); return t; });
    b.appendChild(board);
    b.flap = { tiles: tiles, text: text };
  });

  if (!M.motionOK) return; // reduced motion: tiles already show the final number

  // Play every board in a group together, left to right
  document.querySelectorAll('[data-flipboard-group]').forEach(function (group) {
    var items = group.querySelectorAll('[data-flipboard]');
    items.forEach(function (b) { b.flap.tiles.forEach(function (t) { t.show(' '); }); });
    M.playOnce(group, function () {
      var tl = window.gsap.timeline();
      items.forEach(function (b, n) {
        b.flap.tiles.forEach(function (t, i) {
          // Later tiles spin a little longer, so each number settles left to right
          var steps = route(b.flap.text[i], 5 + i * 3), sub = window.gsap.timeline();
          for (var s = 1; s < steps.length; s++) sub.add(t.flip(steps[s - 1], steps[s]));
          tl.add(sub, n * 0.25 + i * 0.05);
        });
      });
    }, 'top 85%');
  });
})();
