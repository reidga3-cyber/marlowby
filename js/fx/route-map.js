/* =============================================================
   route-map.js — "The route" map comes to life (homepage + Cities).

   How it works, in plain English:
   1. The map starts tilted back, like a map lying flat on a table.
      That is a CSS 3D rotation (rotateX) seen through "perspective"
      on .map-stage. GSAP turns it upright.
   2. Each city pin drops from above with a bounce. Its shadow on
      the "ground" grows as it falls, which sells the height.
   3. The dotted route is shown through a mask made of one path per
      leg. Drawing a leg = shrinking its stroke-dashoffset to zero,
      the same trick used for signatures that write themselves.
   4. A tiny Marlowby box rides the tip of each leg. Every frame we
      ask the leg for its point at the current length
      (getPointAtLength) and move the box there.
   5. When the box arrives, the pin pulses once and the city name
      fades in.
   It plays once, the first time the map scrolls into view, then
   stays still. With reduced motion or no JavaScript, the finished
   map is simply shown.
   ============================================================= */
(function () {
  'use strict';
  var M = window.Marlowby;
  if (!M || !M.motionOK) return;
  var gsap = window.gsap;

  document.querySelectorAll('[data-route-map]').forEach(function (stage) {
    var svg = stage.querySelector('svg');
    var stops = Array.prototype.slice.call(svg.querySelectorAll('.map__stop'));
    var legs = svg.querySelectorAll('.map__leg');
    var courier = svg.querySelector('.map__courier');        // moved along the road
    var parcel = svg.querySelector('.map__courier-box');     // pops in and out
    var part = function (i, cls) { return stops[i].querySelector(cls); };

    // Starting picture: map lying on the table, pins up in the air,
    // route not drawn yet, names hidden.
    gsap.set(svg, { rotationX: 62, y: 70, scale: 0.9, transformOrigin: '50% 100%' });
    gsap.set(svg.querySelectorAll('.map__pin'), { y: -150, opacity: 0 });
    gsap.set(svg.querySelectorAll('.map__shadow'), { scale: 0.2, opacity: 0, transformOrigin: '50% 50%' });
    gsap.set(svg.querySelectorAll('.map__label'), { opacity: 0, y: 8 });
    legs.forEach(function (leg) {
      var len = leg.getTotalLength();
      leg.style.strokeDasharray = len;
      leg.style.strokeDashoffset = len;
    });

    // Put the courier box at a point on a leg (0 = start, 1 = end)
    function ride(leg, t) {
      var p = leg.getPointAtLength(leg.getTotalLength() * t);
      var hop = Math.sin(t * Math.PI * 6) * 2.5;           // small bumps along the road
      courier.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + (p.y - 16 - Math.abs(hop)).toFixed(1) + ')');
    }

    function build() {
      var tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: function () { gsap.set(svg, { clearProps: 'transform' }); } // leave a still, flat map
      });

      // 1. Stand the map up
      tl.to(svg, { rotationX: 0, y: 0, scale: 1, duration: 1.3, ease: 'power3.out' });

      // 2-5. One stop at a time
      stops.forEach(function (stop, i) {
        // The first pin drops as the map finishes rising; each later pin
        // drops as soon as the box reaches the stop before it.
        var at = i ? 'arrived' : '>-0.4';
        tl.to(part(i, '.map__pin'), { y: 0, opacity: 1, duration: 0.45, ease: 'bounce.out' }, at)
          .to(part(i, '.map__shadow'), { scale: 1, opacity: 1, duration: 0.45, ease: 'power2.in' }, '<');

        if (i === 0) {
          // The courier appears at the first stop
          tl.add(function () { ride(legs[0], 0); gsap.set(courier, { visibility: 'visible' }); }, '<')
            .fromTo(parcel, { opacity: 0, scale: 0.3, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: 0.3 }, '>-0.15');
        } else {
          // Draw the leg from the previous stop while the box rides its tip
          var leg = legs[i - 1], state = { t: 0 };
          tl.to(leg.style, { strokeDashoffset: 0, duration: 0.6, ease: 'power1.inOut' }, '>-0.1')
            .to(state, { t: 1, duration: 0.6, ease: 'power1.inOut', onUpdate: function () { ride(leg, state.t); } }, '<');
        }

        // Arrival: one pulse, and the city name fades in
        tl.addLabel('arrived', '>')
          .fromTo(part(i, '.map__pulse'), { scale: 1, opacity: 0.9, transformOrigin: '50% 50%' }, { scale: 2.4, opacity: 0, duration: 0.7, ease: 'power2.out' }, 'arrived')
          .to(part(i, '.map__label'), { opacity: 1, y: 0, duration: 0.5 }, 'arrived');
      });

      // Job done: the box drives off
      tl.to(parcel, { opacity: 0, y: -10, duration: 0.4 }, 'arrived+=0.3')
        .set(courier, { visibility: 'hidden' });
    }

    M.playOnce(stage, build, 'top 75%');
  });
})();
