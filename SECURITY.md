# Security Policy

## Supported Versions

Only the latest commit on `main` receives security updates.

## Reporting a Vulnerability

Please report security issues privately through **GitHub Security Advisories** under the repository's **Security** tab instead of opening a public issue.

## Static Site Security Notes

- This is a client-side static website — never commit server secrets, API keys, or private credentials.
- Keep `rel="noopener noreferrer"` on external links opened with `target="_blank"`.
- When connecting `contactForm` or `admissionForm` in `js/forms.js` to a live backend or form service, validate and rate-limit submissions server-side.
