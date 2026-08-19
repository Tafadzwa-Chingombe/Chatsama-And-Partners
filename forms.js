// Chatsama & Partners — form validation (static/GitHub Pages build)
//
// This static copy has no PHP backend to send mail, so submissions are
// validated client-side but cannot actually be delivered. The UI shows a
// clear message instead of failing silently. To wire up working forms on
// this static copy, point the form `action`s at a service like Formspree
// or Web3Forms and remove the early-return below.
(function () {
  function showFieldError(field, message) {
    const wrap = field.closest('.cw-field');
    if (!wrap) return;
    const msg = wrap.querySelector('.cw-error-msg');
    if (msg) msg.textContent = message || '';
  }

  function validateField(field) {
    const required = field.closest('[data-required]') || field.hasAttribute('required');
    const value = field.value.trim();

    if (required && !value) {
      showFieldError(field, 'This field is required.');
      return false;
    }
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showFieldError(field, 'Enter a valid email address.');
      return false;
    }
    showFieldError(field, '');
    return true;
  }

  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      if (field.type === 'hidden' || field.name === 'website') return;
      if (!validateField(field)) valid = false;
    });
    return valid;
  }

  function setStatus(form, message, isError) {
    const status = form.querySelector('.cw-status') ||
      (form.nextElementSibling && form.nextElementSibling.classList.contains('cw-status') ? form.nextElementSibling : null);
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('is-error', !!isError);
    status.classList.toggle('is-success', !isError);
  }

  function handleSubmit(form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const hp = form.querySelector('input[name="website"]');
      if (hp && hp.value) return;

      if (!validateForm(form)) {
        setStatus(form, 'Please fix the highlighted fields.', true);
        return;
      }

      // No backend on this static build — surface that clearly rather than
      // pretending to send. Replace this block once a form endpoint (e.g.
      // Formspree) is wired into the form's `action` attribute.
      setStatus(form, "This is a static preview copy, so this form can't send email yet. Please call +263 71 975 1390 or email chatsamaandpartners@gmail.com directly — or view the live site.", true);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.cw-form, .cw-newsletter-form').forEach(handleSubmit);
  });
})();
