// Used by the shareable link pages (dist/recipes/*/index.html): goes straight to
// the recipe in the book. A file rather than an inline script, so that the
// Content Security Policy can forbid inline scripts.
location.replace(document.querySelector('a').href);
