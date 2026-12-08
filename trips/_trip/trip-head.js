/* along. — single experience template · head resolver (Stage 06.1; events since Stage 07.2)
   One template serves every /trips/{slug}/ and /events/{slug}/ (and later /en/…) through Netlify rewrites.
   Runs in <head>: finds the trip by slug, sets the document title and preloads the hero image (LCP). */
(function () {
  "use strict";
  var D = window.AlongData;
  var m = location.pathname.match(/^\/(?:(en)\/)?(trips|events)\/([a-z0-9-]+)\/?$/);
  var kind = m && m[2] === "events" ? "event" : "trip";
  var slug = m ? m[3] : "", lang = m && m[1] ? "en" : "el";
  var x = D && slug ? D.bySlug(slug) : null;
  if (x && (x.type !== kind || !x.page)) x = null;
  /* QA aid: ?asof=YYYY-MM-DD shows the page as it will look on that date (lifecycle preview only) */
  var asof = (location.search.match(/[?&]asof=(\d{4}-\d{2}-\d{2})/) || [])[1] || null;
  window.AlongTrip = { trip: x, slug: slug, lang: lang, asof: asof, kind: kind };
  var EN = lang === "en";
  if (!x) { document.title = (kind === "event" ? (EN ? "Event not found" : "Η δράση δεν βρέθηκε") : (EN ? "Trip not found" : "Το ταξίδι δεν βρέθηκε")) + " — along. travel & beyond"; return; }
  if (x.pageTitle) { document.title = x.pageTitle + " · " + x.place + " — along. travel & beyond"; }
  else document.title = x.title.split(" – ").map(function (w) { return w.charAt(0).toLocaleUpperCase("el") + w.slice(1); }).join(" – ") + " — along. travel & beyond";

  /* Stage 12.2 · SEO for the shared template: title in the meta, canonical, reciprocal hreflang (el / en / x-default = Greek),
     og:url and og:locale. The English page exists only when the entry is translated. Preview origin, not the production domain. */
  var ORIGIN = "https://along-travel.netlify.app", path = "/" + m[2] + "/" + slug + "/";
  var hasEn = !!(window.ALONG_EXPERIENCES || []).filter(function (e) { return e.slug === slug && e.i18n && e.i18n.en && e.i18n.en.title; }).length;
  var head = document.head;
  var meta = function (attr, key, val) {
    var el = head.querySelector("meta[" + attr + '="' + key + '"]');
    if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); head.appendChild(el); }
    el.setAttribute("content", val);
  };
  var link = function (rel, href, hl) {
    var l = document.createElement("link"); l.rel = rel; l.href = href; if (hl) l.hreflang = hl; head.appendChild(l);
  };
  link("canonical", ORIGIN + (EN ? "/en" : "") + path);
  meta("property", "og:url", ORIGIN + (EN ? "/en" : "") + path);
  meta("property", "og:title", document.title); meta("name", "twitter:title", document.title);
  if (hasEn) {
    link("alternate", ORIGIN + path, "el"); link("alternate", ORIGIN + "/en" + path, "en"); link("alternate", ORIGIN + path, "x-default");
    meta("property", "og:locale", EN ? "en_GB" : "el_GR"); meta("property", "og:locale:alternate", EN ? "el_GR" : "en_GB");
  }
  if (x.metaDescription) { meta("name", "description", x.metaDescription); meta("property", "og:description", x.metaDescription); }
  var h = x.hero && x.hero.image, M = "/shared/media/";
  if (h) {
    var l = document.createElement("link");
    l.rel = "preload"; l.as = "image"; l.fetchPriority = "high";
    var wide = window.matchMedia("(min-width: 700px), (orientation: landscape)").matches;
    var img = !wide && x.hero.portrait ? x.hero.portrait : h;
    l.setAttribute("imagesrcset", M + img + "-800.webp 800w, " + M + img + "-1600.webp 1600w");
    l.setAttribute("imagesizes", "100vw");
    l.href = M + img + "-1600.webp";
    document.head.appendChild(l);
  }
})();
