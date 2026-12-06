// Single source of the Content-Security-Policy.
// Used by `vite preview` (so e2e tests catch violations locally) and must match public/.htaccess (checked by T16).
export const CSP =
  "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; " +
  "form-action 'self' mailto:; base-uri 'self'; frame-ancestors 'none'; object-src 'none'";
