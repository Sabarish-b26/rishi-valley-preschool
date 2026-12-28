/* ============================================
   RISHI VALLEY PRE SCHOOL — Forms JS
   Validation, Submission, Error Handling
   ============================================ */

(function () {
  'use strict';

  /* ── Validation Helpers ── */
  var validators = {
    required: function (value) {
      return value.trim().length > 0;
    },
    email: function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    },
    phone: function (value) {
      var cleaned = value.replace(/[\s\-\(\)]/g, '');
      return /^(\+91|91)?[6-9]\d{9}$/.test(cleaned) || /^\d{10,}$/.test(cleaned);
    },
    date: function (value) {
      return value.length > 0 && !isNaN(new Date(value).getTime());
    },
    select: function (value) {
      return value.length > 0;
    }
  };

  /* ── Show/Hide Field Error ── */
  function showError(field, errorId) {
    field.classList.add('error');
    field.classList.remove('valid');
    field.setAttribute('aria-invalid', 'true');
    var errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.setAttribute('role', 'alert');
      errorEl.style.display = 'block';
    }
  }

  function hideError(field, errorId) {
    field.classList.remove('error');
    field.classList.add('valid');
    field.removeAttribute('aria-invalid');
    var errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.style.display = 'none';
  }

  function clearValidation(field, errorId) {
    field.classList.remove('error', 'valid');
    field.removeAttribute('aria-invalid');
    var errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.style.display = 'none';
  }

  /* ── Validate Single Field ── */
  function validateField(field, rules) {
    var value = field.value;
    var errorId = field.id + '-error';
    var isValid = true;

    for (var i = 0; i < rules.length; i++) {
      if (!validators[rules[i]](value)) {
        isValid = false;
        break;
      }
    }

    if (isValid) {
      hideError(field, errorId);
    } else {
      showError(field, errorId);
    }

    return isValid;
  }

  /* ── Real-time Validation on Blur ── */
  function bindLiveValidation(field, rules) {
    field.addEventListener('blur', function () {
      if (field.value.trim().length > 0) {
        validateField(field, rules);
      }
    });

    field.addEventListener('input', function () {
      if (field.classList.contains('error')) {
        validateField(field, rules);
      }
    });
  }


  /* ═══════════════════════════════════════════
     CONTACT FORM
     ═══════════════════════════════════════════ */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    var contactFields = {
      'contact-name':    ['required'],
      'contact-phone':   ['required', 'phone'],
      'contact-email':   ['required', 'email'],
      'contact-message': ['required']
    };

    // Bind live validation
    Object.keys(contactFields).forEach(function (fieldId) {
      var field = document.getElementById(fieldId);
      if (field) bindLiveValidation(field, contactFields[fieldId]);
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var allValid = true;

      // Validate all fields
      Object.keys(contactFields).forEach(function (fieldId) {
        var field = document.getElementById(fieldId);
        if (field && !validateField(field, contactFields[fieldId])) {
          allValid = false;
        }
      });

      if (!allValid) {
        // Focus first error field
        var firstError = contactForm.querySelector('.form-input.error, .form-textarea.error');
        if (firstError) firstError.focus();
        return;
      }

      // Simulate submission
      var submitBtn = document.getElementById('contactSubmit');
      var successMsg = document.getElementById('contactSuccess');
      if (!submitBtn || !successMsg) return;
      var originalNodes = Array.prototype.slice.call(submitBtn.childNodes).map(function (n) { return n.cloneNode(true); });

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(function () {
        submitBtn.style.display = 'none';
        successMsg.setAttribute('role', 'status');
        successMsg.setAttribute('aria-live', 'polite');
        successMsg.style.display = 'block';
        contactForm.reset();

        // Clear all validation states
        Object.keys(contactFields).forEach(function (fieldId) {
          var field = document.getElementById(fieldId);
          if (field) clearValidation(field, fieldId + '-error');
        });

        // Reset after 5 seconds
        setTimeout(function () {
          submitBtn.style.display = '';
          submitBtn.disabled = false;
          submitBtn.textContent = '';
          originalNodes.forEach(function (node) { submitBtn.appendChild(node.cloneNode(true)); });
          successMsg.style.display = 'none';
        }, 5000);
      }, 1200);
    });
  }


  /* ═══════════════════════════════════════════
     ADMISSION FORM
     ═══════════════════════════════════════════ */
  var admissionForm = document.getElementById('admissionForm');
  if (admissionForm) {
    var admissionFields = {
      'child-name':      ['required'],
      'child-dob':       ['required', 'date'],
      'program-select':  ['required', 'select'],
      'parent-name':     ['required'],
      'parent-phone':    ['required', 'phone'],
      'parent-email':    ['required', 'email']
    };

    // Bind live validation
    Object.keys(admissionFields).forEach(function (fieldId) {
      var field = document.getElementById(fieldId);
      if (field) bindLiveValidation(field, admissionFields[fieldId]);
    });

    admissionForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var allValid = true;

      // Validate all fields
      Object.keys(admissionFields).forEach(function (fieldId) {
        var field = document.getElementById(fieldId);
        if (field && !validateField(field, admissionFields[fieldId])) {
          allValid = false;
        }
      });

      if (!allValid) {
        var firstError = admissionForm.querySelector('.form-input.error, .form-select.error, .form-textarea.error');
        if (firstError) firstError.focus();
        return;
      }

      // Simulate submission
      var submitBtn = document.getElementById('admissionSubmit');
      var successMsg = document.getElementById('admissionSuccess');
      if (!submitBtn || !successMsg) return;
      var originalNodes = Array.prototype.slice.call(submitBtn.childNodes).map(function (n) { return n.cloneNode(true); });

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      setTimeout(function () {
        submitBtn.style.display = 'none';
        successMsg.setAttribute('role', 'status');
        successMsg.setAttribute('aria-live', 'polite');
        successMsg.style.display = 'block';
        admissionForm.reset();

        // Clear all validation states
        Object.keys(admissionFields).forEach(function (fieldId) {
          var field = document.getElementById(fieldId);
          if (field) clearValidation(field, fieldId + '-error');
        });

        // Reset after 5 seconds
        setTimeout(function () {
          submitBtn.style.display = '';
          submitBtn.disabled = false;
          submitBtn.textContent = '';
          originalNodes.forEach(function (node) { submitBtn.appendChild(node.cloneNode(true)); });
          successMsg.style.display = 'none';
        }, 5000);
      }, 1200);
    });
  }

})();
