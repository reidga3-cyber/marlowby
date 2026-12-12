/* =============================================================
   subscribe.js — the sign-up form.

   PRIVACY: nothing typed here is sent or saved anywhere. Submitting
   checks the answers, then shows a thank-you message on this page.

   1. Reads the plan from the link (subscribe.html?plan=12&gift=1)
   2. Keeps the order summary up to date
   3. Checks each field when you leave it, and all of them on submit
   ============================================================= */
(function () {
  'use strict';
  var form = document.getElementById('signup');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };

  var PLANS = {
    monthly: { name: 'Monthly', price: '$39 today, then $39 each month', boxes: '1 box a month' },
    '3': { name: '3-Month', price: '$111 every 3 months ($37 per box)', boxes: '3 boxes' },
    '12': { name: '12-Month', price: '$408 once ($34 per box)', boxes: '12 boxes' }
  };

  // A rule returns a friendly message when something is wrong, or '' when all is well
  function need(message) { return function (v) { return v ? '' : message; }; }
  // (listed in page order, so the first problem found is the one nearest the top)
  var RULES = {
    recipient: function (v) { return $('gift').checked && !v ? 'Who is this gift for? Please add their name.' : ''; },
    'full-name': function (v) { return !v ? 'Please tell us your name.' : v.length < 2 ? 'That looks a little short. Please enter your full name.' : ''; },
    email: function (v) {
      if (!v) return 'Please enter your email so we can send your confirmation.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email doesn’t look complete. Try something like name@example.com.';
    },
    address: need('Please enter a street address for the box.'),
    city: need('Please enter the city.'),
    state: need('Please choose a state.'),
    zip: function (v) { return !v ? 'Please enter a ZIP code.' : /^\d{5}(-\d{4})?$/.test(v) ? '' : 'ZIP codes are five digits, like 31401.'; },
    agree: function () { return $('agree').checked ? '' : 'Please check this box so we know you understand this is a demonstration.'; }
  };

  function check(id) {
    var el = $(id), message = RULES[id](el.value.trim()), slot = $(id + '-error');
    slot.textContent = message;
    el.setAttribute('aria-invalid', String(!!message));
    return !message;
  }

  function chosen() { return form.querySelector('input[name="plan"]:checked').value; }

  function update() {
    var plan = PLANS[chosen()], gift = $('gift').checked;
    $('sum-plan').textContent = plan.name + ' plan';
    $('sum-boxes').textContent = plan.boxes;
    $('sum-price').textContent = plan.price;
    $('sum-gift').textContent = gift ? 'Yes, with a handwritten card' : 'No';
    $('gift-fields').hidden = !gift;
    $('address-legend').textContent = gift ? 'Where should we send their box?' : 'Where should we send it?';
  }

  // 1. Preselect from the link
  var params = new URLSearchParams(location.search);
  if (PLANS[params.get('plan')]) $('plan-' + params.get('plan')).checked = true;
  if (params.get('gift') === '1') $('gift').checked = true;

  form.noValidate = true;          // use our friendly messages, not the browser's pop-ups
  $('submit').disabled = false;    // the button only works when this script is running
  form.addEventListener('change', update);
  update();

  Object.keys(RULES).forEach(function (id) {
    $(id).addEventListener('blur', function () { if ($(id).value || $(id).getAttribute('aria-invalid') === 'true') check(id); });
    // Once a field shows an error, clear it as soon as it is fixed
    ['input', 'change'].forEach(function (ev) {
      $(id).addEventListener(ev, function () { if ($(id).getAttribute('aria-invalid') === 'true') check(id); });
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();            // never leaves this page
    var bad = Object.keys(RULES).filter(function (id) { return !check(id); });
    var alertBox = $('form-alert');
    if (bad.length) {
      alertBox.textContent = bad.length === 1 ? 'Almost there. One thing needs another look.' : 'Almost there. ' + bad.length + ' things need another look.';
      alertBox.hidden = false;
      $(bad[0]).focus();
      return;
    }
    alertBox.hidden = true;
    var first = $('full-name').value.trim().split(/\s+/)[0];
    $('thanks-name').textContent = 'Welcome aboard, ' + first + '.';   // textContent keeps typed text harmless
    $('thanks-plan').textContent = 'Your ' + PLANS[chosen()].name + ' plan is ready' + ($('gift').checked ? ', and ' + $('recipient').value.trim() + ' is going to love it' : '') + '. Box No. 01 from Savannah ships in March 2027.';
    $('signup-area').hidden = true;
    $('thanks').hidden = false;
    form.reset();
    $('thanks').scrollIntoView();
    $('thanks-name').focus({ preventScroll: true });
    // Tell js/fx/stamp.js the welcome card is showing, so it can stamp it
    document.dispatchEvent(new CustomEvent('marlowby:welcome'));
  });
})();
