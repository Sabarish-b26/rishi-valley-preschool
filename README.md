# Rishi Valley Pre School Website

Multi-page static website for **Rishi Valley Pre School**, built with semantic HTML, a modular "Organic Warmth" CSS design system, vanilla JavaScript, and optimized WebP imagery — no build step required.

## Pages

| File | Description |
|---|---|
| `index.html` | Home page with hero banner, highlights, campus slideshow, testimonials carousel, and overview |
| `about.html` | School story, philosophy, and team |
| `programs.html` | Nursery, LKG, and UKG program details |
| `admissions.html` | Admissions overview, FAQ accordion, and enquiry form (2026–27) |
| `gallery.html` | Campus, activities, and events photo gallery with lightbox viewer |
| `contact.html` | Location, phone, and contact enquiry form |

## Folder Structure

```text
.
├── index.html
├── about.html
├── programs.html
├── admissions.html
├── gallery.html
├── contact.html
├── robots.txt                  # Crawler rules referencing sitemap.xml
├── sitemap.xml                 # XML sitemap covering all 6 HTML pages
├── 404.html                    # Branded standalone 404 fallback page
├── .editorconfig               # Formatting defaults (UTF-8, LF, 2 spaces)
├── css/
│   ├── variables.css           # Design tokens ("Organic Warmth" palette, spacing, type)
│   ├── base.css                # Reset, typography, and global defaults
│   ├── layout.css              # Containers, grids, and section layouts
│   ├── components.css          # Buttons, cards, navigation, and footer
│   ├── pages.css               # Page-specific layout variants
│   └── animations.css          # Keyframes and scroll-reveal transitions
├── js/
│   ├── main.js                 # Navbar, mobile menu, active link state, scroll reveals, FAQ accordion, and slideshow
│   ├── gallery.js              # Gallery lightbox viewer with next/previous navigation
│   ├── testimonials.js         # Testimonials carousel with autoplay controls
│   ├── forms.js                # Live client-side validation and simulated submission UI for contact & admission forms
│   └── animations.js           # Animated counters, card tilt, and parallax effects
├── assets/
│   └── images/
│       ├── *.webp              # 10 core page images (logo, hero, campus, arts, etc.)
│       ├── gallery/            # 25 gallery images
│       └── slideshow/          # 12 WebP slides actively used by #homeSlideshow
└── slide show/                 # 12 original JPEG source photos kept as raw backups
```

## Slideshow & Gallery Overview

- **Home Slideshow (`#homeSlideshow` in `index.html` + `js/main.js`):** Serves the 12 WebP images from `assets/images/slideshow/` with auto-advance, previous/next controls, and touch swipe support (`touchstart` / `touchend`).
- **Gallery Lightbox (`gallery.html` + `js/gallery.js`):** Collects items from the gallery grid and opens an interactive lightbox with next/previous navigation and close controls.
- **Asset Note:** Replace images inside `assets/images/slideshow/` (rather than `slide show/`) when updating the live home-page slideshow.

## SEO Files

- **`robots.txt`:** Allows all crawlers and points to `https://rishivalleypreschool.in/sitemap.xml`.
- **`sitemap.xml`:** Lists all 6 pages (`index.html`, `about.html`, `programs.html`, `admissions.html`, `gallery.html`, `contact.html`) with `lastmod`, `changefreq`, and `priority`. Update the `<loc>` domain and `<lastmod>` dates if deploying under a different domain or after major content updates.

## Forms Note

Both the contact form (`contactForm`) and admissions form (`admissionForm`) in `js/forms.js` currently perform live client-side validation and display a simulated confirmation message. Connect them to a backend endpoint or form service (e.g., Formspree or Web3Forms) before expecting live email delivery.

## Running Locally

No package manager or bundler is needed. Open `index.html` directly or serve the folder locally:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Deployment

Deploy the repository root directly to any static host (GitHub Pages, Netlify, Cloudflare Pages, or Vercel) with no build command required.
