// Booking form validation — no external dependencies, no page reload.
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('booking-form');
  if (!form) return;

  var status = document.getElementById('form-status');

  var validators = {
    name: function (v) {
      return v.trim().length >= 2 ? '' : 'Enter your full name.';
    },
    email: function (v) {
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(v.trim()) ? '' : 'Enter a valid email address.';
    },
    phone: function (v) {
      var digits = v.replace(/\D/g, '');
      return digits.length >= 7 ? '' : 'Enter a valid phone number.';
    },
    date: function (v) {
      if (!v) return 'Choose a date.';
      var chosen = new Date(v + 'T00:00:00');
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      return chosen >= today ? '' : 'Choose a date from today onward.';
    },
    guests: function (v) {
      var n = Number(v);
      return n >= 1 && n <= 20 ? '' : 'Party size must be between 1 and 20.';
    },
    message: function () {
      return ''; // optional field
    }
  };

  function fieldWrap(input) {
    return input.closest('.field');
  }

  function showError(input, message) {
    var wrap = fieldWrap(input);
    var errorEl = wrap.querySelector('.field-error');
    if (message) {
      wrap.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      wrap.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  function validateField(input) {
    var validator = validators[input.name];
    if (!validator) return true;
    var message = validator(input.value);
    showError(input, message);
    return message === '';
  }

  // Live validation on blur
  Array.prototype.forEach.call(form.elements, function (el) {
    if (el.name && validators[el.name]) {
      el.addEventListener('blur', function () { validateField(el); });
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var isValid = true;

    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && validators[el.name]) {
        if (!validateField(el)) isValid = false;
      }
    });

    status.classList.remove('show', 'success', 'error');

    if (!isValid) {
      status.textContent = 'Please fix the highlighted fields before sending.';
      status.classList.add('show', 'error');
      var firstError = form.querySelector('.has-error input, .has-error select, .has-error textarea');
      if (firstError) firstError.focus();
      return;
    }

    // No backend is connected in this student project — simulate a send.
    var name = form.elements['name'].value.trim().split(' ')[0];
    status.textContent = 'Thank you, ' + name + '. Your request has been received — we\'ll confirm by email shortly.';
    status.classList.add('show', 'success');
    form.reset();
  });
});
