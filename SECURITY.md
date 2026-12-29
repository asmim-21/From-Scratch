# Security

## Reporting a problem

Please don't open a public issue. Use **Security → Report a vulnerability** on this repository's GitHub page, and say what you found, how to reproduce it and what it could affect.

Only the current version, the one published from `main`, is supported.

## How the site is protected

- It is a static site: no server, accounts, cookies, analytics or stored visitor data.
- Raw HTML in recipes is shown as plain text, and only `https:`, `http:`, `mailto:` and in-book links are kept.
- Every published page has a Content Security Policy (`scripts/csp.txt`) that only allows files from the site itself.
- Fonts are served from the site, not from a third party.
- GitHub Actions are pinned to commit SHAs, and Dependabot checks for updates weekly.
