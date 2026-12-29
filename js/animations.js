/* ============================================
   RISHI VALLEY PRE SCHOOL — Animations JS
   Counter, Parallax, Card effects
   ============================================ */

(function () {
  'use strict';

  /* ── Counter Animation ── */
  function initCounters() {
    var counters = document.querySelectorAll('.counter-animated');
    if (!counters.length) return;

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
      if (prefersReducedMotion) {
        counter.textContent = counter.getAttribute('data-target');
      } else {
        observer.observe(counter);
      }
    });
  }

  function animateCounter(el) {
    var rawTarget = el.getAttribute('data-target');
    var isDecimal = el.getAttribute('data-decimal') === 'true';
    var target = isDecimal ? parseFloat(rawTarget) : parseInt(rawTarget, 10);
    if (!Number.isFinite(target)) return;
    var duration = 2000;
    var startTime = null;

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var easedProgress = easeOutExpo(progress);
      var current = Math.round(easedProgress * target);

      if (isDecimal) {
        el.textContent = (easedProgress * target).toFixed(1);
      } else {
        el.textContent = current;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(step);
  }

  initCounters();


  /* ── Card Tilt Effect ── */
  function initCardTilt() {
    var cards = document.querySelectorAll('.program-card, .feature-card');
    if (!cards.length) return;

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Only on desktop
    if (window.innerWidth < 900) return;

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -3;
        var rotateY = ((x - centerX) / centerX) * 3;

        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  initCardTilt();


  /* ── Parallax on Decorative Elements ── */
  function initParallax() {
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    var blobs = document.querySelectorAll('.blob');
    if (!blobs.length) return;

    var ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          var scrolled = window.pageYOffset;
          blobs.forEach(function (blob, index) {
            var speed = 0.03 + (index * 0.015);
            blob.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  initParallax();

})();
