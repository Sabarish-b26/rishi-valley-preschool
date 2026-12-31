# Contributing to Rishi Valley Pre School

## Running Locally

No build step is required. Serve the repository root locally:

```bash
python -m http.server 8000
```

## Conventions

- Follow `.editorconfig` defaults (UTF-8, LF, 2 spaces, trailing newline).
- Reuse CSS custom properties in `css/variables.css`.
- Place active home-page slideshow images inside `assets/images/slideshow/` (WebP), keeping `slide show/` for raw backups.
- Keep explicit `type="button"`, `aria-expanded` / `aria-pressed` / `aria-invalid` states, `aria-hidden="true"` on decorative SVGs, and `prefers-reduced-motion` support.
- Update `sitemap.xml` when adding or removing HTML pages.
