/* =============================================================
   stamp.js — a rubber stamp says "WELCOME ABOARD" on the
   Subscribe success screen.

   How it works, in plain English:
   - The stamp is built from plain boxes in CSS 3D: a wooden block
     with a red rubber pad, a neck, and a round knob (_effects.scss).
   - The postcard tips back (rotateX) so it lies on a "table".
   - GSAP drops the stamp straight down onto it (translateZ toward
     zero), the card gives a small thump, and the red ink appears.
   - The stamp lifts away and fades, and the card stands back up
     to face you, so the message is easy to read.
   The ink is printed on the card in the HTML, so with reduced
   motion it is simply there. It plays each time the form succeeds.
   ============================================================= */
(function () {
  'use strict';
  var M = window.Marlowby;
  var scene = document.querySelector('[data-stamp]');
  if (!M || !M.motionOK || !scene) return;
  var gsap = window.gsap;

  // Build the stamp: block (6 faces), neck (4 sides), knob
  var faces = function (cls, list) { return list.map(function (f) { return '<span class="' + cls + '__' + f + '"></span>'; }).join(''); };
  var stamp = document.createElement('div');
  stamp.className = 'rstamp';
  stamp.setAttribute('aria-hidden', 'true');
  stamp.innerHTML = '<div class="rblock">' + faces('rblock', ['bottom', 'back', 'left', 'right', 'front', 'top']) + '</div>' +
    '<div class="rneck">' + faces('rneck', ['back', 'left', 'right', 'front']) + '</div><div class="rknob"></div>';
  scene.appendChild(stamp);
  gsap.set(stamp, { autoAlpha: 0 });

  var ink = scene.querySelector('.ink');

  document.addEventListener('marlowby:welcome', function () {
    gsap.timeline()
      // the card lies back on the table; the stamp waits above it
      .set(scene, { rotationX: 52, scale: 0.92, transformPerspective: 1200, transformOrigin: '50% 60%' })
      .set(ink, { opacity: 0 })
      // (the stamp never fades: see-through elements lose their 3D depth)
      .set(stamp, { autoAlpha: 1, z: 230, rotation: -16, x: 30 })
      // drop
      .to(stamp, { z: 0, rotation: -9, x: 0, duration: 0.55, ease: 'power3.in' }, 0.3)
      // thump: the card dips and the ink appears
      .to(scene, { y: 6, duration: 0.07, yoyo: true, repeat: 1, ease: 'power1.out' }, '>')
      .fromTo(ink, { opacity: 0, scale: 1.06 }, { opacity: 0.88, scale: 1, duration: 0.18, transformOrigin: '50% 50%' }, '<')
      // hold for a beat, then lift the stamp away
      .to(stamp, { z: 700, rotation: 4, x: -60, duration: 0.6, ease: 'power2.in' }, '>+0.3')
      .set(stamp, { autoAlpha: 0 })
      // the card stands up to face the reader
      .to(scene, { rotationX: 0, scale: 1, duration: 0.9, ease: 'power3.inOut', clearProps: 'transform' }, '>-0.35');
  });
})();
