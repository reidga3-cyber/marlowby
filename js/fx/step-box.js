/* =============================================================
   step-box.js — a little Marlowby box hops from step 1 to step 3.

   How it works, in plain English:
   - The box is a real 3D cube made of six squares (see
     _effects.scss). JavaScript only moves and turns it.
   - We measure where each step's round icon sits and work out a
     "landing spot" on top of each one.
   - A progress number runs from 0 (on step 1) to 2 (on step 3).
     Between two steps the box travels in an arc (a hop), spinning
     a half turn, and its shadow shrinks while it is high.
   - Scrolling decides WHICH step the box should be on. When you
     scroll far enough, it makes the whole hop and lands, so it is
     never left hanging in mid-air.
   - It only ever hops forward: once it lands on step 3 it stays.
   With reduced motion it simply sits on step 3. Without JavaScript
   there is no box, and the steps read exactly the same.
   ============================================================= */
(function () {
  'use strict';
  var M = window.Marlowby;
  if (!M || !window.gsap) return;
  var gsap = window.gsap;

  document.querySelectorAll('[data-step-box]').forEach(function (wrap) {
    var icons = wrap.querySelectorAll('.steps__icon');
    if (icons.length < 2) return;

    // Build the cube
    var box = document.createElement('div');
    box.className = 'step-box';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="step-box__shadow"></div><div class="step-box__cube">' +
      ['front', 'back', 'right', 'left', 'top', 'bottom'].map(function (f) { return '<div class="step-box__face step-box__face--' + f + '"></div>'; }).join('') + '</div>';
    wrap.appendChild(box);
    var cube = box.querySelector('.step-box__cube');
    var shadow = box.querySelector('.step-box__shadow');

    var spots = [], size = 0, last = icons.length - 1;
    var state = { p: M.motionOK ? 0 : last };

    // Where an element sits inside the wrapper. offsetLeft/offsetTop
    // ignore animations in progress (like the fade-up on each step),
    // so the landing spots are always the final resting places.
    function place(el) {
      var x = 0, y = 0;
      for (var n = el; n && n !== wrap; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return { x: x, y: y };
    }

    // Landing spot = centered on top of each icon, sunk in a few pixels
    function measure() {
      size = box.offsetWidth;
      spots = Array.prototype.map.call(icons, function (icon) {
        var p = place(icon);
        return { x: p.x + icon.offsetWidth / 2 - size / 2, y: p.y - size + 4 };
      });
      draw();
    }

    function draw() {
      var k = Math.min(Math.floor(state.p), last - 1), t = state.p - k;
      var a = spots[k], b = spots[k + 1];
      var dx = b.x - a.x, dy = b.y - a.y;
      var lift = Math.sin(Math.PI * t);                       // 0 on the ground, 1 at the top of the hop
      var hop = Math.min(90, 30 + Math.hypot(dx, dy) * 0.15) * lift;
      var vertical = Math.abs(dy) > Math.abs(dx);              // steps stacked on a phone
      var x = a.x + dx * t + (vertical ? hop * 0.8 : 0);       // stacked: swing out to the side
      var y = a.y + dy * t - (vertical ? hop * 0.3 : hop);
      gsap.set(box, { x: x, y: y });
      gsap.set(shadow, { y: vertical ? 0 : hop, scale: 1 - lift * 0.45, opacity: 1 - lift * 0.6 });
      cube.style.setProperty('--turn', (35 + state.p * 180) + 'deg');   // half a turn per hop
    }

    measure();
    window.ScrollTrigger.addEventListener('refresh', measure);
    if (!M.motionOK) return;

    // Scroll picks the step; the box hops there and lands. Forward only.
    var goal = 0;
    window.ScrollTrigger.create({
      trigger: wrap, start: 'top 60%', end: 'bottom 50%',
      onUpdate: function (st) {
        var want = Math.min(last, Math.round(st.progress * last + 0.2));
        if (want <= goal) return;
        goal = want;
        gsap.to(state, { p: goal, duration: 0.85 * (goal - state.p), ease: 'power1.inOut', overwrite: true, onUpdate: draw });
      }
    });
  });
})();
