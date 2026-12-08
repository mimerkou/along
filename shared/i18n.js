/* along. — bilingual layer (Stage 12.1). One site, two languages, one design system.
   Greek (default): /…   English: /en/…   Same English slugs and experience ids in both languages.

   What lives here
   · LIVE_EN   — the routes that already have a real English page. The language switcher, the English
                 links (data-route) and hreflang follow this list only. Add a pattern when a page ships.
   · AlongI18n.lang                       — "el" | "en", from the URL only (never browser language or location).
   · AlongI18n.t(key, greekDefault)       — UI strings for shared scripts (engine.js, b.js). Greek stays the default
                                             in the calling code, so Greek pages never depend on this file.
   · AlongI18n.tx(item, field)            — translatable data fields. Greek = the base field; English = item.i18n.en[field].
                                             Missing English returns "" (never the Greek text), so callers hide or skip.
   · AlongI18n.hasEn(item)                — an entry counts as translated when it has an English title (or question).
   · AlongI18n.range / days / month       — dates in the page language (3–8 June 2027 · 3–8 Ιουνίου 2027).
   · AlongI18n.href(route, query)         — "/trips/" → "/en/trips/" on English pages (null while not live).
   · Switcher: [lang="el"] / [lang="en"] links inside .lang. Current = the URL language. The other language links to the
     same page in that language (same slug, same query string, so /contact/?type=trip&experience={slug} keeps its context).
     Not available yet → the option stays visible but inactive (no href, aria-disabled). No redirect, no fallback to home.

   WordPress (later): LIVE_EN = the translation pairs of WPML / Polylang (pll_the_languages / icl_get_languages give the
   switcher), t() = __() strings passed with wp_localize_script, tx() = the translated post's own fields. */
window.AlongI18n = (function () {
  "use strict";
  var path = location.pathname.replace(/index\.html$/, "");
  var lang = /^\/en(\/|$)/.test(path) ? "en" : "el";
  /* Greek path of the current page (language-neutral key) */
  var base = lang === "en" ? (path.replace(/^\/en/, "") || "/") : path;

  /* ---- English routes that exist (12.1: homepage · 12.2: trips, events and their single pages · 12.3: together, stories ·
          12.4: contact, faq, participation terms, privacy policy → every Greek page now has its English pair) ---- */
  var LIVE_EN = [/^\/$/, /^\/trips\/$/, /^\/events\/$/, /^\/together\/$/, /^\/stories\/$/, /^\/(trips|events)\/[a-z0-9-]+\/?$/,
                 /^\/contact\/$/, /^\/faq\/$/, /^\/participation-terms\/$/, /^\/privacy-policy\/$/];
  /* a single trip/event page exists in English only when its entry is translated (shared/experiences.js → i18n.en) */
  function translated(p) {
    var m = p.match(/^\/(trips|events)\/([a-z0-9-]+)\/?$/), all = window.ALONG_EXPERIENCES;
    if (!m || !all) return true;
    for (var i = 0; i < all.length; i++) if (all[i].slug === m[2]) return hasEn(all[i]);
    return false;
  }
  function liveEn(p) { p = String(p).split(/[?#]/)[0]; return LIVE_EN.some(function (r) { return r.test(p); }) && translated(p); }
  function counterpart(to) { return to === "en" ? "/en" + base : base; }
  function available(to) { return to === "el" ? true : liveEn(base); } /* every page exists in Greek */

  var UI = {
    en: {
      play: "Play", pause: "Pause", playVideo: "Play video", pauseVideo: "Pause video",
      menu: "Menu", close: "Close",
      prototype: "Prototype · ", futureTo: "will lead to ",
      seeMore: "See more", trip: "Trip", event: "Event",
      futureTrip: "The English trip page is coming in the next phase.",
      futureEvent: "The English event page is coming in the next phase.",
      tripOne: "upcoming trip", tripMany: "upcoming trips", tripNone: "New trips will be announced soon.",
      eventOne: "upcoming event", eventMany: "upcoming events", eventNone: "New events will be announced soon.",
      from: "from ",
      groupTrip: "Group trip", soon: "Coming soon",
      nextEmptyTitle: "something beautiful is on its way",
      nextEmptyLede: "Our next trips will be announced soon.",
      seeTrips: "See the trips",
      switchSoon: "English version coming soon", switchTo: "Ελληνική έκδοση", switchToEn: "English version"
    }
  };
  function t(key, el) { return lang === "el" ? el : (UI.en[key] != null ? UI.en[key] : el); }

  function tx(item, field) {
    if (!item) return "";
    if (lang === "el") return item[field] == null ? "" : item[field];
    var en = item.i18n && item.i18n.en;
    return en && en[field] != null ? en[field] : "";
  }
  function hasEn(item) { var en = item && item.i18n && item.i18n.en; return !!(en && (en.title || en.question)); }

  /* ---- Dates ---- */
  var MON = {
    el: ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"],
    elN: ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  };
  function parts(iso) { var p = String(iso).split("-"); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function range(start, end) {
    end = end || start;
    var a = parts(start), b = parts(end), M = lang === "en" ? MON.en : MON.el;
    if (start === end) return a.d + " " + M[a.m] + " " + a.y;
    if (a.y !== b.y) return a.d + " " + M[a.m] + " " + a.y + " – " + b.d + " " + M[b.m] + " " + b.y;
    if (a.m !== b.m) return a.d + " " + M[a.m] + " – " + b.d + " " + M[b.m] + " " + b.y;
    return a.d + "–" + b.d + " " + M[a.m] + " " + a.y;
  }
  function days(start, end) {
    var a = parts(start), b = parts(end || start);
    var n = Math.round((Date.UTC(b.y, b.m, b.d) - Date.UTC(a.y, a.m, a.d)) / 864e5) + 1;
    return lang === "en" ? n + (n === 1 ? " day" : " days") : n + (n === 1 ? " ημέρα" : " ημέρες");
  }
  function month(k) { return (lang === "en" ? MON.en : MON.elN)[k % 12] + " " + Math.floor(k / 12); }

  /* ---- Links ---- */
  function href(route, query) {
    if (lang === "el") return route + (query || "");
    return liveEn(route) ? "/en" + route + (query || "") : null;
  }

  /* ---- Language switcher (the existing .lang component, unchanged in look) ---- */
  function sync() {
    document.querySelectorAll(".lang").forEach(function (g) {
      ["el", "en"].forEach(function (l) {
        var a = g.querySelector('a[lang="' + l + '"]'); if (!a) return;
        a.removeAttribute("data-future"); a.removeAttribute("data-future-note");
        if (l === lang) {
          a.setAttribute("aria-current", "true"); a.removeAttribute("aria-disabled");
          if (!a.hasAttribute("data-keep-href")) a.setAttribute("href", path + location.search); /* 404 keeps "/" */
          a.removeAttribute("title");
        } else if (available(l) || a.hasAttribute("data-keep-href")) { /* 404: the other language's home */
          a.removeAttribute("aria-current"); a.removeAttribute("aria-disabled");
          if (!a.hasAttribute("data-keep-href")) a.setAttribute("href", counterpart(l) + location.search); /* 404: the other home */
          a.setAttribute("hreflang", l);
          a.setAttribute("title", l === "en" ? UI.en.switchToEn : UI.en.switchTo);
        } else {
          a.removeAttribute("aria-current"); a.removeAttribute("href");
          a.setAttribute("aria-disabled", "true");
          a.setAttribute("title", l === "en" ? UI.en.switchSoon : "");
        }
      });
    });
  }
  /* English pages: links carry their future route in data-route and a working in-page fallback in href.
     When the route goes live they point to it automatically. */
  function routes() {
    if (lang !== "en") return;
    document.querySelectorAll("a[data-route]").forEach(function (a) {
      var h = href(a.getAttribute("data-route"), a.getAttribute("data-query") || "");
      if (!h) return;
      a.setAttribute("href", h); a.removeAttribute("data-future"); a.removeAttribute("data-future-note");
    });
  }
  sync(); routes();
  /* loaded in <head> (single experience template): run again once the whole page, footer included, is parsed */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { sync(); routes(); });

  return { lang: lang, base: base, t: t, tx: tx, hasEn: hasEn, range: range, days: days, month: month,
           href: href, liveEn: liveEn, sync: sync, routes: routes };
})();
