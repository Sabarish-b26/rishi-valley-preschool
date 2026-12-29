/* ============================================
   RISHI VALLEY PRE SCHOOL — Testimonials
   Auto-scrolling carousel with touch support
   ============================================ */

(function () {
  'use strict';

  var track = document.getElementById('testimonialTrack');
  var dots = document.querySelectorAll('.testimonials__dot');
  var prevBtn = document.getElementById('testimonialPrev');
  var nextBtn = document.getElementById('testimonialNext');

  if (!track || !dots.length) return;

  var slides = track.querySelectorAll('.testimonial');
  var currentIndex = 0;
  var totalSlides = slides.length;
  if (!totalSlides) return;
  var autoplayInterval = null;
  var autoplayDelay = 6000;
  var isDragging = false;
  var startX = 0;
  var currentTranslate = 0;

  /* ── Slide Navigation ── */
  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentIndex = index;

    track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';

    // Update dots
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentIndex);
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
    });
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  /* ── Button Events ── */
  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prevSlide();
      resetAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      nextSlide();
      resetAutoplay();
    });
  }

  /* ── Dot Events ── */
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      goToSlide(i);
      resetAutoplay();
    });
  });

  /* ── Keyboard Navigation ── */
  var carousel = document.getElementById('testimonialCarousel');
  if (carousel) {
    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        prevSlide();
        resetAutoplay();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
        resetAutoplay();
      }
    });
  }

  /* ── Touch/Swipe Support ── */
  track.addEventListener('touchstart', function (e) {
    isDragging = true;
    startX = e.touches[0].clientX;
    track.style.transition = 'none';
  }, { passive: true });

  track.addEventListener('touchmove', function (e) {
    if (!isDragging) return;
    var currentX = e.touches[0].clientX;
    var diff = currentX - startX;
    currentTranslate = -(currentIndex * track.offsetWidth) + diff;
    track.style.transform = 'translateX(' + currentTranslate + 'px)';
  }, { passive: true });

  track.addEventListener('touchend', function (e) {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = '';

    var movedBy = e.changedTouches[0].clientX - startX;
    if (Math.abs(movedBy) > 50) {
      if (movedBy < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    } else {
      goToSlide(currentIndex);
    }
    resetAutoplay();
  }, { passive: true });

  /* ── Autoplay ── */
  function startAutoplay() {
    stopAutoplay();
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    autoplayInterval = setInterval(nextSlide, autoplayDelay);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Pause on hover
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
  }

  // Pause when tab is hidden
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  // Start autoplay
  startAutoplay();

})();
