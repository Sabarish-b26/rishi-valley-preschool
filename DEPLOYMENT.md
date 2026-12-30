# Deployment Guide — Rishi Valley Pre School

This repository is a zero-build multi-page static website.

## Hosting Setup

Publish the repository root directly on GitHub Pages, Netlify, Cloudflare Pages, or Vercel (no build command or output directory override required).

## Pre-Launch Checklist

- [ ] **Domain & SEO:** Update `https://rishivalleypreschool.in/` if deploying under a different domain across the 6 HTML pages (`canonical` / `og:url`), `robots.txt`, and `sitemap.xml`.
- [ ] **Slideshow Images:** Confirm updated home-page slideshow images are placed in `assets/images/slideshow/` (WebP), not the raw `slide show/` JPEG backup folder.
- [ ] **Forms Backend:** `js/forms.js` currently simulates submission for both `contactForm` and `admissionForm`. Connect both forms to a real backend endpoint or form service before expecting live enquiries.
- [ ] **404 Page:** Verify non-existent URLs serve `404.html`.
- [ ] **Mobile & Accessibility:** Test the mobile navigation drawer, slideshow, gallery lightbox keyboard controls (`Escape`, `ArrowLeft`, `ArrowRight`), and FAQ accordions over HTTPS.
