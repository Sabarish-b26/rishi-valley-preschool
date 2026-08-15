/* ============================================
   RISHI VALLEY PRE SCHOOL — Main JavaScript
   Navigation, Scroll, IntersectionObserver
   ============================================ */

(function () {
  'use strict';

  /* ── DOM Cache ── */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.navbar__link');

  /* ── Sticky Navbar ── */
  function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load

  /* ── Mobile Menu Toggle ── */
  function openMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.add('open');
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    if (navBackdrop) navBackdrop.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (navBackdrop) navBackdrop.classList.remove('visible');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (navMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMenu);
  }

  // Close menu on link click (mobile)
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ── Active Nav Link Highlight ── */
  function setActiveLink() {
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(function (link) {
      link.classList.remove('active');
      var href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }
  setActiveLink();


  /* ── Scroll Reveal (IntersectionObserver) ── */
  function initScrollReveal() {
    var revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .image-reveal, .underline-draw');

    if (!revealElements.length) return;

    // Check for reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      revealElements.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  initScrollReveal();


  /* ── Smooth Scroll for Anchor Links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        closeMenu();
      }
    });
  });


  /* ── Accordion ── */
  function initAccordion() {
    var accordionHeaders = document.querySelectorAll('.accordion__header');
    if (!accordionHeaders.length) return;

    accordionHeaders.forEach(function (header) {
      header.addEventListener('click', function () {
        var item = this.closest('.accordion__item');
        var content = item.querySelector('.accordion__content');
        var isOpen = item.classList.contains('open');

        // Close all accordion items in the same accordion
        var accordion = item.closest('.accordion');
        if (accordion) {
          accordion.querySelectorAll('.accordion__item').forEach(function (otherItem) {
            otherItem.classList.remove('open');
            var otherContent = otherItem.querySelector('.accordion__content');
            if (otherContent) otherContent.style.maxHeight = null;
          });
        }

        // Toggle current item
        if (!isOpen) {
          item.classList.add('open');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }

  initAccordion();


  /* ── Resize Handler (debounced) ── */
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      // Close mobile menu on resize to desktop
      if (window.innerWidth > 900) {
        closeMenu();
      }
    }, 250);
  });

  /* ── Slideshow Logic ── */
  function initSlideshow() {
    const slideshow = document.getElementById('homeSlideshow');
    if (!slideshow) return;

    const slides = slideshow.querySelectorAll('.slideshow__slide');
    const prevBtn = document.getElementById('slideshowPrev');
    const nextBtn = document.getElementById('slideshowNext');
    const dotsContainer = document.getElementById('slideshowDots');
    
    if (!slides.length) return;

    let currentIndex = 0;
    let slideInterval;
    const intervalTime = 5000;

    // Create dots
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('slideshow__dot');
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.slideshow__dot');
    
    // Set initial active states
    updateSlides();
    startAutoPlay();

    function updateSlides() {
      slides.forEach((slide, index) => {
        if (index === currentIndex) {
          slide.classList.add('active');
          slide.setAttribute('aria-hidden', 'false');
          dots[index].classList.add('active');
        } else {
          slide.classList.remove('active');
          slide.setAttribute('aria-hidden', 'true');
          dots[index].classList.remove('active');
        }
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlides();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlides();
    }

    function goToSlide(index) {
      currentIndex = index;
      updateSlides();
      resetAutoPlay();
    }

    function startAutoPlay() {
      slideInterval = setInterval(nextSlide, intervalTime);
    }

    function resetAutoPlay() {
      clearInterval(slideInterval);
      startAutoPlay();
    }

    // Event Listeners
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
      });
    }
    
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
      });
    }

    // Pause on hover
    slideshow.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slideshow.addEventListener('mouseleave', startAutoPlay);

    // Touch Support (Swipe)
    let touchStartX = 0;
    let touchEndX = 0;

    slideshow.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
      clearInterval(slideInterval);
    }, {passive: true});

    slideshow.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoPlay();
    }, {passive: true});

    function handleSwipe() {
      if (touchEndX < touchStartX - 50) nextSlide();
      if (touchEndX > touchStartX + 50) prevSlide();
    }
  }

  initSlideshow();

})();
