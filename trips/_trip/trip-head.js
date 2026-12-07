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
  if (!x) { document.title = (kind === "event" ? "Η δράση δεν βρέθηκε" : "Το ταξίδι δεν βρέθηκε") + " — along. travel & beyond"; return; }
  if (x.pageTitle) { document.title = x.pageTitle + " · " + x.place + " — along. travel & beyond"; }
  else document.title = x.title.split(" – ").map(function (w) { return w.charAt(0).toLocaleUpperCase("el") + w.slice(1); }).join(" – ") + " — along. travel & beyond";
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
