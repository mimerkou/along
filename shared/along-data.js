/* along. — shared data model helpers (prototype stand-in for the WordPress queries).
   Reads window.ALONG_EXPERIENCES. Rules: docs/TRIPS-DATA-MODEL.md
   - Time state comes from the dates (start/end) unless an editor sets statusOverride.
   - Publication (status) and seat availability are independent of the time state.
   - The single URL (/trips/{slug}/) never changes, before or after the trip. */
window.AlongData = (function () {
  "use strict";
  /* Stage 12.2 · language from the URL (/en/… = English). English pages see every entry with its i18n.en fields merged in
     (same ids, slugs, dates, media), English labels and /en/ URLs. Entries without an English title are left out:
     never a Greek fallback. Greek pages are unchanged. */
  var EN = /^\/en(\/|$)/.test(location.pathname);
  /* i18n.en mirrors the shape of the entry: strings replace, objects merge by key, arrays merge by position (same order) */
  function merge(base, tr) {
    if (tr == null) return base;
    if (Array.isArray(tr)) {
      var b = Array.isArray(base) ? base : [], out = [];
      for (var i = 0; i < Math.max(b.length, tr.length); i++) out.push(i < tr.length ? merge(b[i], tr[i]) : b[i]);
      return out;
    }
    if (typeof tr === "object") {
      var o = {}, k;
      if (base && typeof base === "object" && !Array.isArray(base)) for (k in base) o[k] = base[k];
      for (k in tr) o[k] = merge(o[k], tr[k]);
      return o;
    }
    return tr;
  }
  function localise(x) {
    var en = x.i18n && x.i18n.en, o = merge(x, en);
    if (x.url) o.url = "/en" + x.url;
    o.urlEl = x.url;
    return o;
  }
  var RAW = window.ALONG_EXPERIENCES || [];
  var ALL = EN ? RAW.filter(function (x) { return x.i18n && x.i18n.en && x.i18n.en.title; }).map(localise) : RAW;
  var MON_G = EN ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    : ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"];
  var MON_N = EN ? MON_G : ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"];
  var MON_S = EN ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    : ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μάι", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"];
  var STATE = EN ? { upcoming: "Upcoming", ongoing: "Happening now", completed: "Completed", postponed: "Postponed", cancelled: "Cancelled" }
    : { upcoming: "Επερχόμενο", ongoing: "Σε εξέλιξη", completed: "Ολοκληρώθηκε", postponed: "Αναβλήθηκε", cancelled: "Ακυρώθηκε" };
  /* only shown when along. has confirmed it (availability is null otherwise) */
  var AVAIL = EN ? { open: "Places available", few: "Only a few places left", waitlist: "Waiting list", full: "Fully booked" }
    : { open: "Διαθέσιμες θέσεις", few: "Λίγες διαθέσιμες θέσεις", waitlist: "Λίστα αναμονής", full: "Ολοκληρώθηκαν οι θέσεις" };

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* "today" in the trip's timezone (default Europe/Athens), so a trip flips to completed at local midnight after its end date */
  function today(tz) {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: tz || "Europe/Athens", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  }
  function parts(iso) { var p = String(iso).split("-"); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function endOf(x) { return x.end || x.start; }

  function state(x, iso) {
    iso = iso || today(x.timezone);
    if (x.statusOverride) return x.statusOverride;
    if (x.start > iso) return "upcoming";
    if (endOf(x) < iso) return "completed";
    return "ongoing";
  }
  /* inclusive calendar days, computed (never typed by hand) */
  function days(x) {
    var a = parts(x.start), b = parts(endOf(x));
    return Math.round((Date.UTC(b.y, b.m, b.d) - Date.UTC(a.y, a.m, a.d)) / 864e5) + 1;
  }
  function duration(x) { var n = days(x); return EN ? n + (n === 1 ? " day" : " days") : n === 1 ? "1 ημέρα" : n + " ημέρες"; }
  function range(x) {
    var a = parts(x.start), b = parts(endOf(x));
    if (x.start === endOf(x)) return a.d + " " + MON_G[a.m] + " " + a.y;
    if (a.y !== b.y) return a.d + " " + MON_G[a.m] + " " + a.y + " – " + b.d + " " + MON_G[b.m] + " " + b.y;
    if (a.m !== b.m) return a.d + " " + MON_G[a.m] + " – " + b.d + " " + MON_G[b.m] + " " + b.y;
    return a.d + "–" + b.d + " " + MON_G[a.m] + " " + a.y;
  }
  /* optional local times ("HH:MM") for events; empty when not set */
  function time(x) { return x.startTime ? x.startTime + (x.endTime ? "–" + x.endTime : "") : ""; }
  function hours(x) {
    if (!x.startTime || !x.endTime || x.start !== endOf(x)) return "";
    var a = x.startTime.split(":"), b = x.endTime.split(":"), m = (+b[0] * 60 + +b[1]) - (+a[0] * 60 + +a[1]);
    if (m <= 0) return "";
    var h = Math.round(m / 30) / 2;
    if (EN) return h + (h === 1 ? " hour" : " hours");
    return (h === 1 ? "1 ώρα" : String(h).replace(".", ",") + " ώρες");
  }
  /* Stage 12.5 · display only: the whole span of the experience (sorting and lifecycle keep using start / endOf).
     Απρίλιος 2026 · Απρίλιος – Μάιος 2026 · Δεκέμβριος 2026 – Ιανουάριος 2027 (and the same with short month names). */
  function span(x, M) {
    var a = parts(x.start), b = parts(endOf(x));
    if (a.y !== b.y) return M[a.m] + " " + a.y + " – " + M[b.m] + " " + b.y;
    return (a.m !== b.m ? M[a.m] + " – " + M[b.m] : M[a.m]) + " " + a.y;
  }
  function month(x) { return span(x, MON_N); }
  function monthShort(x) { return span(x, MON_S); }
  function short(x) { var a = parts(x.start); return { d: pad(a.d), m: MON_S[a.m], y: a.y, mm: pad(a.m + 1) }; }

  function published(type) { return ALL.filter(function (x) { return x.status === "publish" && (!type || x.type === type); }); }
  /* Upcoming: upcoming, ongoing and postponed; nearest start first. Cancelled never shows. */
  function upcoming(type, iso) {
    return published(type).filter(function (x) { var s = state(x, iso); return s === "upcoming" || s === "ongoing" || s === "postponed"; })
      .sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; });
  }
  /* Completed: most recent first, by completion date */
  function completed(type, iso) {
    return published(type).filter(function (x) { return state(x, iso) === "completed"; })
      .sort(function (a, b) { return endOf(a) < endOf(b) ? 1 : -1; });
  }

  /* participation CTA: only before/while a trip can still be joined, never after it, never when cancelled */
  function interestOpen(x, iso) { var s = state(x, iso); return x.interest !== false && (s === "upcoming" || s === "postponed"); }
  /* Contact form (Stage 10): an experience can be requested only while it is upcoming (not ongoing, postponed or cancelled),
     still takes interest (interest !== false) and is not full. Published only (bySlug / published already filter). */
  function acceptsRequests(x, iso) { return !!x && x.status === "publish" && x.interest !== false && x.availability !== "full" && state(x, iso) === "upcoming"; }
  function requestable(type, iso) {
    return published(type).filter(function (x) { return acceptsRequests(x, iso); })
      .sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; });
  }
  /* the one place that builds the participation URL: /contact/?type=trip&experience={slug} (slug = stable identifier) */
  function contactQuery(x) { return "?type=" + (x.type === "event" ? "event" : "trip") + "&experience=" + encodeURIComponent(x.slug); }
  /* Stage 12.4: /en/contact/ is live, so English pages link to it directly (same query, same experience context) */
  function contactUrl(x) { return (EN ? "/en" : "") + "/contact/" + contactQuery(x); }
  function contactAttrs(x, q) {
    var query = x ? contactQuery(x) : (q || "");
    return 'href="' + (EN ? "/en" : "") + "/contact/" + query.replace(/&/g, "&amp;") + '"';
  }
  function bySlug(slug) { for (var i = 0; i < ALL.length; i++) if (ALL[i].slug === slug && ALL[i].status === "publish") return ALL[i]; return null; }

  return {
    lang: EN ? "en" : "el", contactAttrs: contactAttrs,
    all: ALL, interestOpen: interestOpen, acceptsRequests: acceptsRequests, requestable: requestable, contactUrl: contactUrl, bySlug: bySlug, today: today, state: state, stateLabel: function (x, iso) { var s = state(x, iso); return (!EN && x.type === "event" && s === "upcoming") ? "Επερχόμενη" : (STATE[s] || ""); },
    availability: function (x) { return (x.availability && AVAIL[x.availability]) || ""; },
    days: days, duration: duration, time: time, hours: hours, range: range, month: month, monthShort: monthShort, short: short, endOf: endOf,
    upcoming: upcoming, completed: completed, published: published
  };
})();
