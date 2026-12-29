/* ============================================
   RISHI VALLEY PRE SCHOOL — Gallery JS
   Lightbox, Filtering, Keyboard Navigation
   ============================================ */

(function () {
  'use strict';

  /* ── Gallery Lightbox ── */
  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightboxImage');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');

  if (!lightbox || !lightboxImage) return;

  lightbox.setAttribute('aria-hidden', 'true');

  var galleryItems = [];
  var currentImageIndex = 0;

  function collectGalleryItems() {
    galleryItems = Array.from(document.querySelectorAll('.gallery-item img'));
  }

  function openLightbox(index) {
    if (index < 0 || index >= galleryItems.length) return;
    currentImageIndex = index;
    lightboxImage.src = galleryItems[index].src;
    lightboxImage.alt = galleryItems[index].alt;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus close button
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImage.src = '';

    // Return focus to the gallery item that triggered the lightbox
    if (galleryItems[currentImageIndex]) {
      var parentItem = galleryItems[currentImageIndex].closest('.gallery-item');
      if (parentItem) parentItem.focus();
    }
  }

  function nextImage() {
    if (!galleryItems.length) return;
    currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
    lightboxImage.src = galleryItems[currentImageIndex].src;
    lightboxImage.alt = galleryItems[currentImageIndex].alt;
  }

  function prevImage() {
    if (!galleryItems.length) return;
    currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
    lightboxImage.src = galleryItems[currentImageIndex].src;
    lightboxImage.alt = galleryItems[currentImageIndex].alt;
  }

  // Click events
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

  // Click backdrop to close
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;

    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowRight':
        nextImage();
        break;
      case 'ArrowLeft':
        prevImage();
        break;
    }
  });

  // Bind click events to gallery items
  function bindGalleryClicks() {
    collectGalleryItems();

    document.querySelectorAll('.gallery-item').forEach(function (item, index) {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', 'View image: ' + (item.querySelector('.gallery-item__label')?.textContent || 'Gallery image'));

      item.addEventListener('click', function () {
        // Recollect items in case filters changed the DOM
        collectGalleryItems();
        var img = item.querySelector('img');
        var actualIndex = galleryItems.indexOf(img);
        if (actualIndex !== -1) {
          openLightbox(actualIndex);
        }
      });

      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });
  }

  bindGalleryClicks();


  /* ── Gallery Filters ── */
  var filterButtons = document.querySelectorAll('.gallery-filter');
  if (filterButtons.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = this.getAttribute('data-filter');

        // Update active state
        filterButtons.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        // Filter gallery items
        document.querySelectorAll('.gallery-item').forEach(function (item) {
          if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = '';
            item.style.animation = 'heroFadeUp 0.5s var(--ease-out-expo) forwards';
          } else {
            item.style.display = 'none';
          }
        });

        // Recollect after filtering
        collectGalleryItems();
      });
    });
  }

})();
