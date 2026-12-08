/* along. — shared data model helpers (prototype stand-in for the WordPress queries).
   Reads window.ALONG_EXPERIENCES. Rules: docs/TRIPS-DATA-MODEL.md
   - Time state comes from the dates (start/end) unless an editor sets statusOverride.
   - Publication (status) and seat availability are independent of the time state.
   - The single URL (/trips/{slug}/) never changes, before or after the trip. */
window.AlongData = (function () {
  "use strict";
  var ALL = window.ALONG_EXPERIENCES || [];
  var MON_G = ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"];
  var MON_N = ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"];
  var MON_S = ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μάι", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"];
  var STATE = { upcoming: "Επερχόμενο", ongoing: "Σε εξέλιξη", completed: "Ολοκληρώθηκε", postponed: "Αναβλήθηκε", cancelled: "Ακυρώθηκε" };
  /* only shown when along. has confirmed it (availability is null otherwise) */
  var AVAIL = { open: "Διαθέσιμες θέσεις", few: "Λίγες διαθέσιμες θέσεις", waitlist: "Λίστα αναμονής", full: "Ολοκληρώθηκαν οι θέσεις" };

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
  function duration(x) { var n = days(x); return n === 1 ? "1 ημέρα" : n + " ημέρες"; }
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
    var h = Math.round(m / 30) / 2; return (h === 1 ? "1 ώρα" : String(h).replace(".", ",") + " ώρες");
  }
  function month(x) { var a = parts(x.start); return MON_N[a.m] + " " + a.y; }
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
  function contactUrl(x) { return "/contact/?type=" + (x.type === "event" ? "event" : "trip") + "&experience=" + encodeURIComponent(x.slug); }
  function bySlug(slug) { for (var i = 0; i < ALL.length; i++) if (ALL[i].slug === slug && ALL[i].status === "publish") return ALL[i]; return null; }

  return {
    all: ALL, interestOpen: interestOpen, acceptsRequests: acceptsRequests, requestable: requestable, contactUrl: contactUrl, bySlug: bySlug, today: today, state: state, stateLabel: function (x, iso) { var s = state(x, iso); return (x.type === "event" && s === "upcoming") ? "Επερχόμενη" : (STATE[s] || ""); },
    availability: function (x) { return (x.availability && AVAIL[x.availability]) || ""; },
    days: days, duration: duration, time: time, hours: hours, range: range, month: month, short: short, endOf: endOf,
    upcoming: upcoming, completed: completed, published: published
  };
})();
