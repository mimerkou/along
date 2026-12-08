/* along. — Stage 12.4: every Greek page now has its English pair, so the preview fallbacks of the English pages
   (href="#contact" / "#footer-info" / "/en/#faq" + data-route [+ data-query] [+ data-future…]) are resolved at build time
   into real links: /en{route}{query}. shared/i18n.js still resolves data-route at runtime for any link added later.
   Used by build-home-en.mjs and build-pages-en.mjs. */
export function resolveRoutes(html) {
  html = html.replace(/href="[^"]*" data-route="(\/[^"]*)"(?: data-query="([^"]*)")?(?: data-future="[^"]*")?(?: data-future-note="[^"]*")?/g,
    (m, route, query) => `href="/en${route}${query || ""}"`);
  /* the empty preview notes that only served those links */
  html = html.replace(/\n\s*<p class="fq-note meta" role="status" aria-live="polite" data-future-out><\/p>/g, "")
             .replace(/<p class="fq-note meta" role="status" aria-live="polite" data-future-out><\/p>/g, "");
  return html;
}
