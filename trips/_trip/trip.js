/* along. — Single Experience template «Inside the Journey» (Stage 06.1, events since Stage 07.2)
   One dynamic template for every trip (/trips/{slug}/) and every event (/events/{slug}/): same sections, same motion,
   kind-specific labels only (K below). Data: shared/experiences.js (schema: docs/TRIP-PAGE-SCHEMA.md, docs/EVENT-PAGE-SCHEMA.md).
   Media refs may carry source: "ai" | "destination" | "event" and credit: the template labels them, so swapping a temporary
   image for an authentic one is a data change only.
   render() runs before shared/engine.js so the engine picks up the scenes; motion() is called right after it.
   Lifecycle: the page adapts to the computed state (upcoming / ongoing / completed / postponed / cancelled)
   on the same URL. Participation CTAs and commercial info only while the trip can be joined. */
(function () {
  "use strict";
  var T = window.AlongTrip || {}, D = window.AlongData, x = T.trip;
  var root = document.querySelector("[data-trip-root]");
  if (!root || !D) return;
  var M = "/shared/media/";
  var RM = document.documentElement.classList.contains("rm");
  var ARROW = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  var DOT = '<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span>';
  var EV = T.kind === "event";
  /* Stage 12.2 · one template, two languages: TL(greek, english) by the URL language (/en/…). The entry itself comes
     localised from AlongData (i18n.en merged in), so only the template's own labels live here. */
  var EN = D.lang === "en", TL = function (el, en) { return EN ? en : el; }, P0 = EN ? "/en" : "";
  /* kind-specific labels and routes; everything else is shared */
  var K = EV ? {
    base: P0 + "/events/", kindLabel: TL("Δράση", "Event"), all: TL("Όλες οι δράσεις", "All events"), archive: TL("Δράσεις", "Events"), upcoming: P0 + "/events/#upcoming", nextLabel: TL("Επόμενες δράσεις", "Upcoming events"),
    none: TL("η δράση δεν βρέθηκε", "event not found"), noneCta: TL("Όλες οι δράσεις", "All events"),
    hl: [TL("Δραστηριότητες", "Highlights"), TL("η εμπειρία με μια ματιά", "the experience at a glance"), TL("η εμπειρία με μια ματιά", "the experience at a glance")],
    ess: [TL("Πρακτικές πληροφορίες", "Practical information"), TL("Χρήσιμα στοιχεία", "Event details")],
    essT: [TL("όσα χρειάζεται να γνωρίζεις", "everything you need to know"), TL("τα βασικά της δράσης", "the essentials")],
    fin: { eyebrowUp: TL("Πρόσκληση συμμετοχής", "Join us"), eyebrowDone: TL("Νέες εμπειρίες", "More experiences"), up: TL("η επόμενη στιγμή μάς περιμένει", "more moments await"), done: TL("η επόμενη στιγμή μάς περιμένει", "let’s make new memories"),
      upCopy: TL("Πάντα υπάρχει μια νέα αφορμή να βρεθούμε, να δοκιμάσουμε κάτι διαφορετικό και να δημιουργήσουμε νέες αναμνήσεις μαζί.", "There’s always a new reason to meet up, try something different and make new memories together."),
      doneCopy: TL("Πάντα υπάρχει μια νέα αφορμή να βρεθούμε, να δοκιμάσουμε κάτι διαφορετικό και να δημιουργήσουμε νέες αναμνήσεις μαζί.", "There’s always a new reason to meet up, try something different and make new memories together."),
      next: TL("Ανακάλυψε τις επόμενες δράσεις", "Explore our upcoming events") }
  } : {
    base: P0 + "/trips/", kindLabel: TL("Ταξίδι", "Trip"), all: TL("Όλα τα ταξίδια", "All trips"), archive: TL("Ταξίδια", "Trips"), upcoming: P0 + "/trips/#upcoming", nextLabel: TL("Επόμενα ταξίδια", "Upcoming trips"),
    none: TL("το ταξίδι δεν βρέθηκε", "trip not found"), noneCta: TL("Όλα τα ταξίδια", "All trips"),
    hl: [TL("Δραστηριότητες", "Highlights"), TL("όσα μας περιμένουν", "what awaits us"), TL("όσα ζήσαμε", "what we experienced")],
    ess: [TL("Πρακτικές πληροφορίες", "Practical information"), TL("Πρακτικές πληροφορίες", "Practical information")],
    essT: [TL("όσα χρειάζεται να γνωρίζεις", "everything you need to know"), TL("τα βασικά της δράσης", "the essentials")],
    fin: { eyebrowUp: TL("Πρόσκληση συμμετοχής", "Join us"), eyebrowDone: TL("Νέοι ορίζοντες", "New horizons"), up: TL("η επόμενη διαδρομή μάς περιμένει", "our next journey awaits"), done: TL("η ιστορία συνεχίζεται", "the story continues"),
      upCopy: TL("Γίνε μέρος της επόμενης εμπειρίας μας.", "Come and be part of what we do next."), doneCopy: TL("Κάπου εκεί έξω μάς περιμένει η επόμενη περιπέτεια.", "Somewhere out there, our next adventure is waiting."),
      next: TL("Ανακάλυψε τα επόμενα ταξίδια", "Explore our upcoming trips") }
  };
  /* provenance label of one media ref (temporary AI illustration, destination image, credited photo) */
  var SRC = { ai: TL("Ενδεικτική εικόνα · AI", "Illustrative image · AI"), destination: TL("Εικόνα προορισμού", "Destination image") };
  function srcText(m) { return m ? [SRC[m.source] || "", m.credit || ""].filter(Boolean).join(" · ") : ""; }
  function srcTag(m, cls) { var t = srcText(m); return t ? '<span class="tp-tag meta' + (cls ? " " + cls : "") + '">' + esc(t) + "</span>" : ""; }
  /* optional per-entry section copy (WordPress: plain fields), falling back to the kind defaults */
  function sec(k, f, d) { var o = x && x.sections && x.sections[k]; return (o && o[f]) || d; }
  /* trips keep their approved rule (sentence with its own punctuation stays as typed); an event's brief titles end in "." → brand dot */
  function titleHtml(t) {
    if (EV && /\.$/.test(t)) return esc(t.slice(0, -1)) + DOT;
    return /[.!;]$/.test(t) ? esc(t) : esc(lower(t)) + DOT;
  }

  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function lower(t) { return String(t).toLocaleLowerCase("el"); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function srcset(p, ws) { return (ws || [800, 1600]).map(function (w) { return M + p + "-" + w + ".webp " + w + "w"; }).join(", "); }
  function img(p, alt, sizes, extra) { return '<img src="' + M + p + '-800.webp" srcset="' + srcset(p) + '" sizes="' + sizes + '" alt="' + esc(alt || "") + '" decoding="async"' + (extra || ' loading="lazy"') + ">"; }
  function coord(l) {
    if (!l || typeof l.lat !== "number") return "";
    return Math.abs(l.lat).toFixed(2) + "° " + (l.lat >= 0 ? TL("Β", "N") : TL("Ν", "S")) + " · " + Math.abs(l.lon).toFixed(2) + "° " + (l.lon >= 0 ? TL("Α", "E") : TL("Δ", "W"));
  }

  /* the sea line of the event «Η εμπειρία»: a soft swell, phase in radians, amp 0–1 (viewBox 1200×80) */
  /* «The Tide»: one clean swell drawn in real pixels (no stretched viewBox), so the curve keeps its shape at every width.
     Crest count follows the width (≈1 on a phone, ≈2 on desktop); the ends taper towards the horizon line. */
  function waveY(t, ph, amp, w, h) {
    var cyc = Math.max(1, Math.min(2.25, w / 540)), env = .45 + .55 * Math.sin(Math.PI * t);
    return h / 2 + amp * env * h * .3 * Math.sin(t * Math.PI * 2 * cyc + ph);
  }
  function wave(ph, amp, w, h) {
    w = w || 1200; h = h || 80;
    var n = Math.max(48, Math.round(w / 6)), d = "";
    for (var i = 0; i <= n; i++) { var t = i / n; d += (i ? "L" : "M") + (t * w).toFixed(1) + " " + waveY(t, ph, amp, w, h).toFixed(2); }
    return d;
  }
  /* ---------- Not found / unpublished ---------- */
  if (!x) {
    root.innerHTML = '<section class="tp-none" data-tone="light"><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + K.archive + '</p>' +
      '<h1 class="tp-h2">' + K.none + DOT + '</h1><p class="tp-lead">' + TL("Ίσως άλλαξε η διεύθυνση ή δεν έχει δημοσιευτεί ακόμη.", "The address may have changed, or it hasn’t been published yet.") + '</p>' +
      '<a class="btn" href="' + K.base + '"><span>' + K.noneCta + '</span><span class="btn__dot" aria-hidden="true"></span></a></section>';
    var hc0 = document.querySelector("[data-head-cta]"); if (hc0) { hc0.href = K.upcoming; hc0.querySelector("span").textContent = K.nextLabel; }
    return;
  }

  /* ---------- Lifecycle ---------- */
  var st = D.state(x, T.asof), done = st === "completed", open = D.interestOpen(x, T.asof);
  var authentic = (x.gallery || []).length > 0;
  var formHref = D.contactUrl(x); /* /contact/?type=trip|event&experience={slug} (Stage 10) */
  /* English: /en/contact/ is not live yet → footer contact column, with route + experience context kept (D.contactAttrs) */
  function ctaInterest(cls) {
    return '<a class="btn ' + (cls || "") + '" ' + D.contactAttrs(x) + '><span>' + TL("Δήλωσε ενδιαφέρον", "Register interest") + '</span><span class="btn__dot" aria-hidden="true"></span></a>';
  }
  var loc0 = (x.locations || [])[0];
  var html = "";

  /* ---------- 01 · Destination Hero: the viewfinder ---------- */
  (function () {
    var h = x.hero || { image: x.image }, ws = h.widths || [800, 1600];
    var pic = function (alt, pri) {
      return "<picture>" + (h.portrait ? '<source media="(max-width: 699px) and (orientation: portrait)" srcset="' + srcset(h.portrait) + '" sizes="100vw">' : "") +
        '<img src="' + M + h.image + '-1600.webp" srcset="' + srcset(h.image, ws) + '" sizes="100vw" alt="' + esc(alt) + '" decoding="async"' + (pri ? ' fetchpriority="high"' : "") + "></picture>";
    };
    var where = x.locationLabel || [x.place, x.region].filter(Boolean).join(" · ");
    var facts = [[TL("Ημερομηνίες", "Dates"), D.range(x)], [TL("Διάρκεια", "Duration"), D.hours(x) || D.duration(x)], [EV ? TL("Τοποθεσία", "Location") : TL("Προορισμός", "Destination"), where]];
    var title = x.pageTitle || x.title;
    /* hero eyebrow «Ταξίδι · Χώρα» / «Δράση · Τοποθεσία»; the place is left out when the title already names it
       (Σλοβενία → «Ταξίδι»). Override: sections.hero.eyebrow */
    var fold = function (t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("el"); };
    var heroEy = sec("hero", "eyebrow", x.place && fold(title).indexOf(fold(x.place)) < 0 ? K.kindLabel + " · " + x.place : K.kindLabel);
    var avail = open ? D.availability(x) : "";
    html += '<section class="tp-hero" id="top" data-scene="pin" data-tone="dark" data-state="' + st + '" aria-labelledby="tp-title"><div class="tp-hero__stage" data-hero>' +
      '<div class="tp-hero__duo" aria-hidden="true">' + pic("", true) + "</div>" +
      '<div class="tp-hero__true">' + (h.video ? '<video class="cover" data-autoplay autoplay muted loop playsinline poster="' + M + h.video + '.webp" aria-label="' + esc(h.alt) + '"><source src="' + M + h.video + '.mp4" type="video/mp4"></video>' : pic(h.alt, false)) + "</div>" +
      '<div class="tp-vf" aria-hidden="true"><i class="tp-vf__c tp-vf__c--tl"></i><i class="tp-vf__c tp-vf__c--tr"></i><i class="tp-vf__c tp-vf__c--bl"></i><i class="tp-vf__c tp-vf__c--br"></i>' +
      '<span class="tp-vf__lab meta">' + esc(coord(loc0)) + '</span><span class="tp-vf__name meta">' + esc(loc0 ? loc0.name : x.place) + "</span></div>" +
      '<div class="tp-hero__veil" aria-hidden="true"></div>' +
      '<div class="tp-hero__content">' +
      '<p class="tp-hero__eyebrow meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span><span>' + esc(heroEy) + "</span>" +
      '<span class="tp-state tp-state--' + st + '">' + esc(D.stateLabel(x, T.asof)) + "</span>" + (avail ? '<span class="tp-state tp-state--avail">' + esc(avail) + "</span>" : "") + "</p>" +
      /* trip names are set lowercase (brand voice); an event's own name keeps its casing (e.g. SUP) */
      '<h1 class="tp-hero__title' + (title.length > 20 ? " tp-hero__title--long" : "") + '" id="tp-title">' + esc(x.pageTitle ? title : lower(title)).replace(" – ", ' <span class="tp-hero__dash">–</span> ') + DOT + "</h1>" +
      (x.heroCopy ? '<p class="tp-hero__copy">' + esc(x.heroCopy) + "</p>" : "") +
      '<div class="tp-hero__foot"><dl class="tp-facts">' + facts.map(function (f) { return f[1] ? "<div><dt class=\"meta\">" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>" : ""; }).join("") + "</dl>" +
      (open ? '<div class="tp-hero__act">' + ctaInterest("btn--light") + '<p class="tp-note meta" role="status" aria-live="polite" data-future-out></p></div>' : "") +
      "</div></div>" +
      (srcText(h) ? '<p class="tp-src meta">' + esc(srcText(h)) + "</p>" : x.mediaKind === "destination" ? '<p class="tp-src meta">' + SRC.destination + '</p>' : "") +
      '<span class="tp-hero__cue meta" aria-hidden="true">' + TL("Κύλισε", "Scroll") + '</span>' +
      "</div></section>";
  })();

  /* ---------- 02 · The Journey ---------- */
  (function () {
    var title = sec("journey", "title", "") || x.journeyTitle || (done && x.recap && x.recap.title) || (done && x.storyTitle) || x.title;
    var text = (done && x.recap && x.recap.text) || (x.journeyText && x.journeyText.length ? x.journeyText : null) || (x.summary ? [x.summary] : null) || x.destinationText || [];
    var jm = x.journeyMedia || [];
    var fig = function (m, cls, sizes) {
      if (!m) return "";
      var r = Math.min(Math.max(m.ratio || .8, .72), cls === "a" ? 1.6 : 1.1);
      return '<figure class="tp-j__' + cls + '"><div class="tp-j__ph" style="aspect-ratio:' + r.toFixed(3) + '">' + img(m.src, m.alt, sizes) + "</div>" +
        (srcText(m) ? '<figcaption class="tp-cap meta">' + esc(srcText(m)) + "</figcaption>" : "") + "</figure>";
    };
    /* events: «The Tide» — the title opens the section (no empty band above it), a sea line with the Τελεία riding it,
       then a panorama that opens from the horizon. Trips keep their approved composition below. */
    if (EV) {
      var who = (x.partners || []).filter(function (q) { return q && q.name; });
      var pm = jm[0], pt = jm[1];
      html += '<section class="tp-j tp-j--ev" id="journey" data-scene="pass" data-tone="light" aria-labelledby="tp-j-title"><div class="tp-j__grid">' +
        '<header class="tp-jx__head" data-reveal><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + esc(sec("journey", "eyebrow", TL("Η εμπειρία", "The experience"))) + "</p>" +
        '<h2 class="tp-jx__title" id="tp-j-title">' + titleHtml(title) + "</h2></header>" +
        '<aside class="tp-jx__with" data-reveal style="--d:120ms">' +
        (who.length ? '<p class="meta tp-jx__k">' + TL("Σε συνεργασία με", "In collaboration with") + '</p>' + who.map(function (q) { return '<p class="tp-jx__who"><b>' + esc(q.name) + "</b>" + (q.role ? "<span>" + esc(q.role) + "</span>" : "") + "</p>"; }).join("") : "") +
        '<p class="meta tp-jx__meta">' + (done ? TL("Ολοκληρώθηκε · ", "Completed · ") : "") + esc(D.range(x)) + "<br>" + esc(x.locationLabel || x.region || "") + "</p></aside>" +
        '<div class="tp-jx__tide" aria-hidden="true"><svg viewBox="0 0 1200 80" focusable="false"><path class="tp-jx__wave" d="' + wave(0, 1) + '"/></svg><span class="tp-jx__dot"></span></div>' +
        (text[0] ? '<p class="tp-jx__lead" data-reveal>' + esc(text[0]) + "</p>" : "") +
        (text.length > 1 ? '<div class="tp-jx__body" data-reveal style="--d:120ms">' + text.slice(1).map(function (q) { return "<p>" + esc(q) + "</p>"; }).join("") + "</div>" : "") +
        (pm ? '<figure class="tp-jx__pano"><div class="tp-jx__win">' + img(pm.src, pm.alt, "100vw") + "</div>" + srcTag(pm) + "</figure>" : "") +
        (pt ? '<figure class="tp-jx__port"><div class="tp-jx__ph">' + img(pt.src, pt.alt, "(min-width: 900px) 24vw, 50vw") + "</div>" + srcTag(pt) + "</figure>" : "") +
        "</div></section>";
      return;
    }
    html += '<section class="tp-j" id="journey" data-scene="pass" data-tone="light" aria-labelledby="tp-j-title"><div class="tp-j__grid">' +
      '<header class="tp-j__head" data-reveal><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + esc(sec("journey", "eyebrow", TL("Η εμπειρία", "The experience"))) + '</p><h2 class="tp-h2" id="tp-j-title">' + titleHtml(title) + "</h2></header>" +
      '<div class="tp-j__text" data-reveal>' + text.map(function (p, i) { return "<p" + (i ? "" : ' class="tp-lead"') + ">" + esc(p) + "</p>"; }).join("") +
      '<p class="tp-j__meta meta">' + (done ? TL("Ολοκληρώθηκε · ", "Completed · ") : "") + esc(D.range(x)) + (x.region ? " · " + esc(x.region) : "") + "</p></div>" +
      fig(jm[0], "a", "(min-width: 900px) 56vw, 100vw") + fig(jm[1], "b", "(min-width: 900px) 30vw, 62vw") +
      (x.mediaKind === "destination" && jm.length && !jm.some(srcText) ? '<p class="tp-src tp-src--j meta">' + TL("Εικόνες προορισμού, όχι από ταξίδι του along.", "Destination images, not from an along. trip.") + '</p>' : "") +
      "</div></section>";
  })();

  /* ---------- Interlude · optional scroll-driven image sequence (static fallback = one frame) ---------- */
  var seq = x.sequence;
  if (seq && seq.count) {
    var f0 = M + seq.frames + "/" + pad(RM ? (seq.posterFrame || 0) : 0) + ".webp";
    html += '<section class="tp-seq" data-scene="pin" data-tone="dark" aria-labelledby="tp-seq-title"><div class="tp-seq__stage">' +
      '<div class="tp-seq__frame"><img class="tp-seq__still" src="' + f0 + '" alt="' + esc(seq.alt) + '" loading="lazy" decoding="async"><canvas class="tp-seq__cv" aria-hidden="true"></canvas></div>' +
      '<div class="tp-seq__text"><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + esc(seq.eyebrow) + '</p><h2 class="tp-seq__title" id="tp-seq-title">' + esc(seq.title) + DOT + "</h2>" +
      '<span class="tp-seq__bar" aria-hidden="true"><i></i></span><p class="tp-seq__coord meta" aria-hidden="true">' + esc(coord(loc0)) + "</p></div>" +
      "</div></section>";
  }

  /* ---------- 03 · Experience Highlights: stacked postcards ---------- */
  /* destination facts (kind: "destination") are never presented as lived moments once the trip is over */
  var hl = (x.highlights || []).filter(function (h) { return !(done && h.kind === "destination"); });
  if (hl.length) {
    html += '<section class="tp-hl" id="highlights" data-tone="light" aria-labelledby="tp-hl-title" data-count="' + hl.length + '">' +
      '<header class="tp-head" data-reveal><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + esc(sec("highlights", "eyebrow", K.hl[0])) + '</p><h2 class="tp-h2" id="tp-hl-title">' + titleHtml(sec("highlights", "title", done ? K.hl[2] : K.hl[1])) + "</h2></header>" +
      '<ol class="tp-hl__stack">' + hl.map(function (h, i) {
        var m = h.media, media = "";
        if (m && m.video) media = '<figure class="tp-hl__media"><video class="cover" data-autoplay muted loop playsinline preload="none" poster="' + M + m.video + '.webp" aria-label="' + esc(m.alt) + '"><source src="' + M + m.video + '.mp4" type="video/mp4"></video></figure>';
        else if (m && m.src) media = '<figure class="tp-hl__media">' + img(m.src, m.alt, "(min-width: 900px) 40vw, 100vw") + srcTag(m) + "</figure>";
        return '<li class="tp-hl__card' + (media ? "" : " is-text") + '" style="--i:' + i + '"><div class="tp-hl__in">' + media +
          '<div class="tp-hl__body"><p class="tp-hl__no meta"><span>' + pad(i + 1) + "</span> / " + pad(hl.length) + "</p>" +
          '<h3 class="tp-hl__t">' + esc(h.title) + "</h3>" + (h.text ? '<p class="tp-hl__x">' + esc(h.text) + "</p>" : "") + "</div></div></li>";
      }).join("") + "</ol></section>";
  }

  /* ---------- 04 · Moments Along the Way: justified gallery + lightbox ---------- */
  /* authentic gallery first; until it exists, destination images (trips) or labelled temporary illustrations (events) */
  var illus = !authentic && !(x.destinationGallery || []).length && (x.illustrativeGallery || []).length > 0;
  var gal = authentic ? x.gallery : illus ? x.illustrativeGallery : (x.destinationGallery || []);
  if (gal.length) {
    var nV = gal.filter(function (g) { return g.video; }).length, nP = gal.length - nV;
    var CAP = 8, capped = gal.length > CAP + 2; // refined to whole rows on load (fitRows)
    var count = [nP ? nP + (nP === 1 ? TL(" φωτογραφία", " photo") : TL(" φωτογραφίες", " photos")) : "", nV ? nV + (nV === 1 ? TL(" βίντεο", " video") : TL(" βίντεο", " videos")) : ""].filter(Boolean).join(" · ");
    html += '<section class="tp-mo" id="moments" data-tone="light" aria-labelledby="tp-mo-title">' +
      '<header class="tp-head" data-reveal><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + esc(sec("moments", "eyebrow", TL("Φωτογραφικό ημερολόγιο", "Photo journal"))) + '</p>' +
      '<h2 class="tp-h2" id="tp-mo-title">' + titleHtml(sec("moments", authentic ? "title" : "previewTitle", authentic ? TL("στιγμές μιας διαδρομής", "moments from the journey") : illus ? TL("ενδεικτικές εικόνες", "illustrative images") : TL("μια πρώτη ματιά στον προορισμό", "a first glimpse of the destination"))) + "</h2>" +
      '<p class="tp-mo__note meta">' + (authentic ? count : illus ? TL("Ενδεικτικές εικόνες, δημιουργημένες με AI · όχι φωτογραφίες της δράσης", "Illustrative images created with AI · not photographs of the event") : TL("Φωτογραφίες του προορισμού · όχι από ταξίδι του along.", "Photos of the destination · not from an along. trip")) + "</p></header>" +
      '<ul class="tp-mo__grid" data-gallery>' + gal.map(function (g, i) {
        var r = g.ratio || 1, hid = capped && i >= CAP;
        var inner = g.video
          ? '<video class="cover" data-autoplay muted loop playsinline preload="none" poster="' + M + g.video + '.webp" aria-hidden="true"><source src="' + M + g.video + '.mp4" type="video/mp4"></video><span class="tp-mo__play" aria-hidden="true"><svg viewBox="0 0 22 22"><path d="M9 7l6 4-6 4z" fill="currentColor"/></svg></span>'
          : img(g.src, "", "(min-width: 900px) 30vw, 50vw") + srcTag(g, "tp-tag--mo");
        return '<li class="tp-mo__it' + (hid ? " is-more" : "") + '"' + (hid ? " hidden" : "") + ' style="flex-grow:' + Math.round(r * 100) + ";flex-basis:calc(" + r.toFixed(3) + " * var(--rh));--r:" + r.toFixed(3) + '">' +
          '<button type="button" class="tp-mo__btn" data-i="' + i + '" aria-label="' + esc((g.alt || TL("Στιγμή", "Moment")) + (g.video ? TL(" (βίντεο)", " (video)") : "") + (srcText(g) ? " · " + srcText(g) : "") + " · " + (i + 1) + TL(" από ", " of ") + gal.length) + '">' + inner + "</button></li>";
      }).join("") + "</ul>" +
      (capped ? '<div class="tp-mo__foot"><button type="button" class="btn btn--ghost tp-mo__more" aria-expanded="false"><span>' + TL("Δες όλο το υλικό (", "View the full gallery (") + gal.length + ')</span><span class="btn__dot" aria-hidden="true"></span></button></div>' : "") +
      "</section>";
  }

  /* ---------- 05 · The Essentials (only confirmed fields, only while the trip can be joined) ---------- */
  var P = x.practical || {};
  var list = function (a) { return a && a.length ? "<ul>" + a.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : ""; };
  var mp = x.meetingPoint && x.meetingPoint.name ? esc(x.meetingPoint.name) + (x.meetingPoint.note ? '<span class="tp-ess__sub">' + esc(x.meetingPoint.note) + "</span>" : "") : "";
  /* third item: true = participation info, shown only while the experience can be joined */
  var rows = [[TL("Ημερομηνίες", "Dates"), esc(D.range(x))], [TL("Διάρκεια", "Duration"), esc(D.hours(x) || D.duration(x))], [TL("Ώρες", "Times"), esc(x.timeNote || D.time(x))],
    [TL("Τοποθεσία", "Location"), EV ? esc(x.locationLabel || "") : ""], [TL("Σημείο συνάντησης", "Meeting point"), mp, true],
    [TL("Βαθμός δυσκολίας", "Difficulty"), P.difficulty ? esc(P.difficulty) : "", true], [TL("Συμμετοχή", "Participation"), P.participation ? esc(P.participation) : "", true],
    [TL("Τιμή", "Price"), P.price ? esc(P.price) : "", true], [TL("Περιλαμβάνονται", "Included"), list(P.included), true], [TL("Δεν περιλαμβάνονται", "Not included"), list(P.excluded), true],
    [TL("Προϋποθέσεις", "Requirements"), list(P.requirements), true], [TL("Εξοπλισμός", "Equipment"), list(P.equipment), true], [TL("Διαθεσιμότητα", "Availability"), esc(D.availability(x)), true],
    [TL("Σημειώσεις", "Notes"), P.notes ? esc(P.notes) : "", true]].filter(function (r) { return r[1] && (open || !r[2]); });
  /* trips: only while they can be joined. events: after completion a short record stays (dates, hours, place) */
  if (x.practical && (open || (EV && st !== "cancelled" && rows.length))) {
    html += '<section class="tp-ess" id="essentials" data-tone="light" aria-labelledby="tp-ess-title"><div class="tp-ess__grid">' +
      '<header class="tp-head tp-ess__head" data-reveal><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + esc(open ? K.ess[0] : K.ess[1]) + '</p><h2 class="tp-h2" id="tp-ess-title">' +
      (open ? K.essT[0] : K.essT[1]) + DOT + "</h2>" + (open ? "" : '<p class="tp-ess__done meta">' + esc(D.stateLabel(x, T.asof)) + TL(" · χωρίς ενεργή συμμετοχή", " · registration closed") + "</p>") + "</header>" +
      '<dl class="tp-ess__list">' + rows.map(function (r, i) { return '<div class="tp-ess__row" data-reveal style="--d:' + (i * 60) + 'ms"><dt class="meta">' + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" +
      "</div></section>";
  }

  /* ---------- 06 · Final Invitation: the bookend, the world folds back into the viewfinder ---------- */
  (function () {
    var cImg = x.closeImage || x.image;
    var up = !done && st !== "cancelled";
    var title = sec("final", "title", up ? K.fin.up : K.fin.done);
    var copy = sec("final", "copy", up ? K.fin.upCopy : K.fin.doneCopy);
    var cta = open ? ctaInterest("btn--light")
      : '<a class="btn btn--light" href="' + K.upcoming + '"><span>' + esc(sec("final", "cta", K.fin.next)) + '</span><span class="btn__dot" aria-hidden="true"></span></a>';
    html += '<section class="tp-fin" id="final" data-scene="pin" data-tone="dark" aria-labelledby="tp-fin-title"><div class="tp-fin__stage" data-fin>' +
      '<div class="tp-fin__duo" aria-hidden="true">' + img(cImg, "", "100vw") + "</div>" +
      '<div class="tp-fin__true" aria-hidden="true">' + img(cImg, "", "100vw") + "</div>" +
      '<div class="tp-vf tp-vf--fin" aria-hidden="true"><i class="tp-vf__c tp-vf__c--tl"></i><i class="tp-vf__c tp-vf__c--tr"></i><i class="tp-vf__c tp-vf__c--bl"></i><i class="tp-vf__c tp-vf__c--br"></i><span class="tp-vf__lab meta">' + esc(coord(loc0)) + "</span></div>" +
      '<div class="tp-fin__content"><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + esc(sec("final", "eyebrow", up ? K.fin.eyebrowUp : K.fin.eyebrowDone)) + '</p>' +
      '<h2 class="tp-fin__title" id="tp-fin-title">' + titleHtml(title) + '</h2><p class="tp-fin__copy">' + esc(copy) + '</p><div class="tp-fin__act">' + cta + '<p class="tp-note meta" role="status" aria-live="polite" data-future-out></p></div></div>' +
      (x.closeSource ? '<p class="tp-src meta">' + esc(srcText(x.closeSource)) + "</p>" : x.mediaKind === "destination" ? '<p class="tp-src meta">' + SRC.destination + '</p>' : "") +
      "</div></section>";
  })();

  root.innerHTML = html;

  /* header: language link keeps the same slug; CTA follows the lifecycle */
  var el = document.querySelector("[data-lang-el]"); if (el) el.href = "/" + (EV ? "events" : "trips") + "/" + x.slug + "/";
  /* EN option: shared/i18n.js (active only once /en/trips/{slug}/ exists) */
  var hc = document.querySelector("[data-head-cta]");
  if (hc && !open) { hc.href = K.upcoming; hc.querySelector("span").textContent = K.nextLabel; }
  else if (hc && !EN) hc.href = formHref;
  else if (hc) { hc.setAttribute("href", "#contact"); hc.setAttribute("data-route", "/contact/"); hc.setAttribute("data-query", formHref.replace("/contact/", "")); }

  /* ---------- Gallery: view all + lightbox ---------- */
  var gRoot = root.querySelector("[data-gallery]");
  if (gRoot) {
    var more = root.querySelector(".tp-mo__more"), lis = [].slice.call(gRoot.children);
    /* controlled length: show only whole justified rows (2 on desktop, 3 on phones), so the preview never ends on a half row */
    var fitRows = function () {
      if (!more) return;
      var W = gRoot.clientWidth, cs = getComputedStyle(gRoot), gap = parseFloat(cs.columnGap) || 0;
      var rh = parseFloat(getComputedStyle(lis[0]).flexBasis) / (gal[0].ratio || 1);
      var rowsMax = W < 700 ? 3 : 2, row = 0, acc = 0, show = 0;
      for (var i = 0; i < gal.length; i++) {
        var w = (gal[i].ratio || 1) * rh;
        if (acc && acc + gap + w > W) { row++; acc = 0; if (row >= rowsMax) break; }
        acc += (acc ? gap : 0) + w; show = i + 1;
      }
      if (show >= gal.length - 2) show = gal.length;
      lis.forEach(function (li, k) { var h = k >= show; li.hidden = h; li.classList.toggle("is-more", h); });
      gRoot.classList.toggle("is-capped", show < gal.length);
      if (show >= gal.length) { more.parentNode.remove(); more = null; }
    };
    fitRows();
    window.addEventListener("resize", fitRows);
    if (more) more.addEventListener("click", function () {
      var hidden = gRoot.querySelectorAll(".is-more");
      hidden.forEach(function (li, k) { li.hidden = false; li.style.setProperty("--d", (k * 50) + "ms"); requestAnimationFrame(function () { requestAnimationFrame(function () { li.classList.add("is-shown"); }); }); });
      more.parentNode.remove(); more = null; gRoot.classList.remove("is-capped");
      var first = hidden[0] && hidden[0].querySelector("button"); if (first) first.focus({ preventScroll: true });
    });
    lightbox(gRoot, gal);
  }

  function lightbox(grid, items) {
    var lb = document.createElement("div");
    lb.className = "tp-lb"; lb.hidden = true;
    lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", TL("Προβολή στιγμών", "Gallery viewer"));
    lb.innerHTML = '<div class="tp-lb__bg" data-x></div><div class="tp-lb__media" data-media></div>' +
      '<p class="tp-lb__cap"><span class="tp-lb__n meta" data-n></span><span data-alt></span></p>' +
      '<button type="button" class="tp-lb__btn tp-lb__x" data-x aria-label="' + TL("Κλείσιμο", "Close") + '"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.5"/></svg></button>' +
      '<button type="button" class="tp-lb__btn tp-lb__prev" data-step="-1" aria-label="' + TL("Προηγούμενο", "Previous") + '"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M9 2L4 7l5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>' +
      '<button type="button" class="tp-lb__btn tp-lb__next" data-step="1" aria-label="' + TL("Επόμενο", "Next") + '"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M5 2l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>';
    document.body.appendChild(lb);
    var stage = lb.querySelector("[data-media]"), nEl = lb.querySelector("[data-n]"), altEl = lb.querySelector("[data-alt]");
    var cur = -1, opener = null, busy = false;

    function box(r) {
      var vw = window.innerWidth, vh = window.innerHeight, mob = vw < 700;
      var maxW = vw * (mob ? 1 : .86), maxH = vh * (mob ? .74 : .8);
      var w = Math.min(maxW, maxH * r), h = w / r;
      return { w: w, h: h, x: (vw - w) / 2, y: (vh - h) / 2 - (mob ? vh * .03 : vh * .02) };
    }
    function node(i) {
      var g = items[i], d = document.createElement("div"), b = box(g.ratio || 1);
      d.className = "tp-lb__item";
      d.style.cssText = "left:" + b.x + "px;top:" + b.y + "px;width:" + b.w + "px;height:" + b.h + "px";
      if (g.video) d.innerHTML = '<video class="cover" ' + (RM ? "controls" : "autoplay") + ' muted loop playsinline poster="' + M + g.video + '.webp" aria-label="' + esc(g.alt) + '"><source src="' + M + g.video + '.mp4" type="video/mp4"></video>';
      else {
        d.innerHTML = '<img class="cover" src="' + M + g.src + '-800.webp" alt="' + esc(g.alt) + '">';
        var hi = new Image(); hi.onload = function () { var im = d.querySelector("img"); if (im) im.src = hi.src; }; hi.src = M + g.src + "-1600.webp";
      }
      d._b = b;
      return d;
    }
    function caption(i) { nEl.textContent = pad(i + 1) + " / " + pad(items.length); altEl.textContent = [items[i].alt || "", srcText(items[i])].filter(Boolean).join(" · "); }
    function thumb(i) { return grid.querySelector('[data-i="' + i + '"]'); }
    function flipFrom(d, r) {
      var b = d._b;
      return "translate(" + (r.left - b.x) + "px," + (r.top - b.y) + "px) scale(" + (r.width / b.w) + "," + (r.height / b.h) + ")";
    }
    function show(i, from) {
      cur = i; opener = from; caption(i);
      var d = node(i); stage.innerHTML = ""; stage.appendChild(d);
      lb.hidden = false; document.documentElement.classList.add("lb-open");
      var r = from.getBoundingClientRect();
      if (!RM) {
        d.style.transform = flipFrom(d, r); d.style.transition = "none";
        void d.offsetWidth;
        d.style.transition = ""; d.style.transform = "";
      }
      requestAnimationFrame(function () { lb.classList.add("is-open"); });
      lb.querySelector(".tp-lb__x").focus({ preventScroll: true });
      preload(i);
    }
    function preload(i) { [i - 1, i + 1].forEach(function (k) { var g = items[(k + items.length) % items.length]; if (g && g.src) { var p = new Image(); p.src = M + g.src + "-1600.webp"; } }); }
    function step(dir) {
      if (busy || items.length < 2) return;
      var n = (cur + dir + items.length) % items.length, old = stage.firstChild, d = node(n);
      cur = n; caption(n);
      if (RM) { stage.innerHTML = ""; stage.appendChild(d); preload(n); return; }
      busy = true;
      d.classList.add(dir > 0 ? "from-r" : "from-l"); stage.appendChild(d);
      void d.offsetWidth;
      d.classList.remove("from-r", "from-l");
      if (old) old.classList.add(dir > 0 ? "to-l" : "to-r");
      setTimeout(function () { if (old && old.parentNode) old.remove(); busy = false; }, 520);
      preload(n);
    }
    function close() {
      if (lb.hidden) return;
      var d = stage.lastChild, t = thumb(cur);
      // the thumbnail of the current item may be hidden behind «view all»: then simply fade
      var r = t && t.offsetParent ? t.getBoundingClientRect() : null;
      lb.classList.remove("is-open");
      if (d && r && !RM && r.bottom > 0 && r.top < window.innerHeight) d.style.transform = flipFrom(d, r);
      else if (d) d.style.opacity = "0";
      setTimeout(function () { lb.hidden = true; stage.innerHTML = ""; document.documentElement.classList.remove("lb-open"); }, RM ? 0 : 480);
      var back = t && t.offsetParent ? t : opener; if (back) back.focus({ preventScroll: true });
    }
    grid.addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) show(+b.dataset.i, b); });
    lb.addEventListener("click", function (e) {
      if (e.target.closest("[data-x]")) close();
      var s = e.target.closest("[data-step]"); if (s) step(+s.dataset.step);
    });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        var f = [].slice.call(lb.querySelectorAll("button")), a = document.activeElement, k = f.indexOf(a);
        e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    /* swipe */
    var sx = 0, sy = 0, down = false;
    stage.addEventListener("pointerdown", function (e) { down = true; sx = e.clientX; sy = e.clientY; });
    window.addEventListener("pointerup", function (e) {
      if (!down || lb.hidden) return; down = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
    });
    window.addEventListener("resize", function () {
      if (lb.hidden) return;
      var d = stage.lastChild; if (!d) return; var b = box(items[cur].ratio || 1); d._b = b;
      d.style.left = b.x + "px"; d.style.top = b.y + "px"; d.style.width = b.w + "px"; d.style.height = b.h + "px";
    });
  }

  /* ---------- Motion (called after shared/engine.js has loaded) ---------- */
  T.motion = function () {
    var A = window.Along; if (!A) return;
    var rng = A.range, eo = A.easeOut;
    var mqD = window.matchMedia("(min-width: 900px)");
    var mqP = window.matchMedia("(max-width: 699px) and (orientation: portrait)");

    /* viewfinder rectangles (percent of the stage): [top, right, bottom, left] */
    function rect(fin) {
      if (fin) return mqP.matches ? [12, 10, 50, 10] : mqD.matches ? [20, 8, 22, 56] : [14, 8, 44, 34];
      return mqP.matches ? [12, 9, 52, 9] : mqD.matches ? [15, 12, 27, 42] : [14, 10, 34, 34];
    }
    function setRect(el, r) {
      el.style.setProperty("--vt", r[0].toFixed(2) + "%"); el.style.setProperty("--vr", r[1].toFixed(2) + "%");
      el.style.setProperty("--vb", r[2].toFixed(2) + "%"); el.style.setProperty("--vl", r[3].toFixed(2) + "%");
    }
    function mix(a, k) { return a.map(function (v) { return v * k; }); }

    /* 01 · hero: pointer nudges the viewfinder, scroll opens it to full bleed ("entering the destination") */
    var hero = root.querySelector(".tp-hero"), hs = hero && hero.querySelector("[data-hero]");
    if (hs) {
      if (RM) { setRect(hs, [0, 0, 0, 0]); hs.style.setProperty("--e", "1"); }
      else {
        var hp = 0, tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
        var draw = function () {
          raf = 0;
          cx += (tx - cx) * .12; cy += (ty - cy) * .12;
          var e = eo(rng(hp, .02, .9)), k = 1 - e, r = rect(false);
          var dx = cx * 2.4 * k, dy = cy * 1.8 * k;
          setRect(hs, [r[0] * k + dy, r[1] * k - dx, r[2] * k - dy, r[3] * k + dx]);
          hs.style.setProperty("--e", e.toFixed(3));
          /* once the frame is open the pin releases and the hero scrolls away with the page;
             the copy starts fading ~2 wheel steps into that movement and fades while it moves */
          var hb = hero.getBoundingClientRect(), past = -hb.top - (hb.height - window.innerHeight);
          hs.style.setProperty("--fade", A.clamp((past - 160) / (window.innerHeight * .4), 0, 1).toFixed(3));
          if (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) raf = requestAnimationFrame(draw);
        };
        var kick = function () { if (!raf) raf = requestAnimationFrame(draw); };
        A.onScene(hero, function (p) { hp = p; kick(); });
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          hs.addEventListener("pointermove", function (e) { var b = hs.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width * 2 - 1; ty = (e.clientY - b.top) / b.height * 2 - 1; kick(); });
          hs.addEventListener("pointerleave", function () { tx = ty = 0; kick(); });
        }
        window.addEventListener("resize", kick);
        window.addEventListener("scroll", function () { if (hero.getBoundingClientRect().bottom > 0) kick(); }, { passive: true });
        draw(); hs.classList.add("is-live");
      }
    }

    /* 02 · journey: the two photographs drift at different speeds */
    var jr = root.querySelector(".tp-j");
    if (jr && !RM) {
      var ja = jr.querySelector(".tp-j__a img"), jb = jr.querySelector(".tp-j__b");
      A.onScene(jr, function (p) {
        if (ja) ja.style.transform = "translate3d(0," + ((p - .5) * -6).toFixed(2) + "%,0) scale(1.08)";
        if (jb) jb.style.transform = "translate3d(0," + ((.5 - p) * (mqD.matches ? 120 : 50)).toFixed(1) + "px,0)";
      });
    }

    /* 02 · event «The Tide»: the line swells with the scroll, the Τελεία rides it, the panorama opens from the horizon */
    var tide = root.querySelector(".tp-jx__tide");
    if (tide && RM) {   /* reduced motion: still draw the calm curve in real pixels, the Τελεία rests on it (CSS) */
      var rmFit = function () { var r = tide.getBoundingClientRect(), sv = tide.querySelector("svg");
        sv.setAttribute("viewBox", "0 0 " + Math.round(r.width) + " " + Math.round(r.height)); tide.querySelector("path").setAttribute("d", wave(0, .8, r.width, r.height));
        var d0 = tide.querySelector(".tp-jx__dot"); d0.style.left = (.62 * r.width).toFixed(1) + "px"; d0.style.top = waveY(.62, 0, .8, r.width, r.height).toFixed(1) + "px"; };
      rmFit(); window.addEventListener("resize", rmFit);
    }
    if (tide && !RM) {
      var wv = tide.querySelector("path"), wd = tide.querySelector(".tp-jx__dot"), wsec = tide.closest("section"), wsv = tide.querySelector("svg"), wbox = "";
      var pano = wsec.querySelector(".tp-jx__win"), port = wsec.querySelector(".tp-jx__port");
      wsec.classList.add("is-live");
      var tick = function (p) {
        var vh = window.innerHeight, tr = tide.getBoundingClientRect();
        var q = A.clamp((vh - tr.top) / (vh * .85), 0, 1.6);   /* 0 → the line enters, 1 → it sits at ~15% from the top */
        var ph = q * Math.PI * 1.4, amp = .35 + .65 * eo(Math.min(q, 1));
        var W = tr.width, H = tr.height, box = "0 0 " + Math.round(W) + " " + Math.round(H);
        if (box !== wbox) { wsv.setAttribute("viewBox", box); wbox = box; }
        wv.setAttribute("d", wave(ph, amp, W, H));
        var L = wv.getTotalLength(); wv.style.strokeDasharray = L; wv.style.strokeDashoffset = (L * (1 - eo(rng(q, 0, .8)))).toFixed(1);
        var k = rng(q, .1, 1.3);
        wd.style.transform = "translate(" + (k * W).toFixed(1) + "px," + waveY(k, ph, amp, W, H).toFixed(1) + "px) translate(-50%,-50%)";
        wd.style.opacity = rng(q, .05, .2).toFixed(3);
        if (pano) {
          var pr = pano.getBoundingClientRect(), o = eo(A.clamp((vh - pr.top) / (vh * .7), 0, 1));
          pano.style.setProperty("--cl", ((1 - o) * 46).toFixed(2) + "%");
          pano.style.setProperty("--s", (1.04 + (1 - o) * .14 - A.clamp((vh - pr.top) / (vh + pr.height), 0, 1) * .04).toFixed(4));
        }
        if (port) { var r2 = port.getBoundingClientRect(); port.style.transform = "translate3d(0," + (((r2.top + r2.height / 2) / vh - .5) * (mqD.matches ? 90 : 40)).toFixed(1) + "px,0)"; }
      };
      A.onScene(wsec, tick); tick(0);
      window.addEventListener("resize", function () { tick(wsec._p || 0); });
    }

    /* interlude · image sequence: frames load near the viewport, the canvas paints the nearest loaded frame */
    var sq = root.querySelector(".tp-seq");
    if (sq) {
      var saver = navigator.connection && navigator.connection.saveData;
      if (RM || saver || !seq) sq.classList.add("is-static");
      else {
        var cv = sq.querySelector("canvas"), ctx = cv.getContext("2d"), bar = sq.querySelector(".tp-seq__bar i");
        var frames = new Array(seq.count), started = false, want = 0, shown = -1;
        var load = function () {
          if (started) return; started = true;
          var order = [], seen = {};
          [16, 4, 1].forEach(function (s) { for (var i = 0; i < seq.count; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); } });
          var next = 0, inflight = 0;
          var pump = function () {
            while (inflight < 6 && next < order.length) {
              (function (i) {
                var im = new Image(); inflight++;
                im.onload = function () { frames[i] = im; inflight--; if (Math.abs(i - want) < 3) paint(); pump(); };
                im.onerror = function () { inflight--; pump(); };
                im.src = M + seq.frames + "/" + pad(i) + ".webp";
              })(order[next++]);
            }
          };
          pump();
        };
        var size = function () {
          var b = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
          cv.width = Math.round(b.width * dpr); cv.height = Math.round(b.height * dpr); shown = -1; paint();
        };
        var paint = function () {
          var i = -1;
          for (var k = 0; k < seq.count; k++) { if (frames[want - k]) { i = want - k; break; } if (frames[want + k]) { i = want + k; break; } }
          var im = i < 0 ? null : frames[i]; if (!im || i === shown || !cv.width) return;
          var cw = cv.width, ch = cv.height, s = Math.max(cw / im.width, ch / im.height), w = im.width * s, h = im.height * s;
          ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h); shown = i;
          if (!sq.classList.contains("is-live")) sq.classList.add("is-live");
        };
        if ("IntersectionObserver" in window) {
          var sio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { sio.disconnect(); load(); size(); } }, { rootMargin: "150% 0px" });
          sio.observe(sq);
        } else { load(); size(); }
        window.addEventListener("resize", size);
        A.onScene(sq, function (p) {
          var q = rng(p, .06, .94);
          want = Math.round(q * (seq.count - 1)); paint();
          if (bar) bar.style.transform = "scaleX(" + q.toFixed(3) + ")";
          sq.style.setProperty("--t", rng(p, 0, .12).toFixed(3));
        });
      }
    }

    /* 03 · highlights: each postcard settles back as the next one arrives */
    var stack = root.querySelector(".tp-hl__stack");
    if (stack && !RM) {
      var cards = [].slice.call(stack.children), ticking = false, on = false;
      var upd = function () {
        ticking = false;
        for (var i = 0; i < cards.length - 1; i++) {
          var a = cards[i].getBoundingClientRect(), b = cards[i + 1].getBoundingClientRect();
          var k = Math.min(Math.max(1 - (b.top - a.top) / Math.max(a.height, 1), 0), 1);
          var inn = cards[i].firstChild;
          inn.style.transform = "scale(" + (1 - k * .06).toFixed(4) + ")";
          inn.style.setProperty("--dim", (k * .5).toFixed(3));
        }
      };
      var req = function () { if (on && !ticking) { ticking = true; requestAnimationFrame(upd); } };
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting; req(); }).observe(stack);
      else on = true;
      window.addEventListener("scroll", req, { passive: true });
    }

    /* 06 · final: the full-bleed image folds back into the viewfinder */
    var fin = root.querySelector(".tp-fin"), fs = fin && fin.querySelector("[data-fin]");
    if (fs) {
      if (RM) { setRect(fs, rect(true)); fs.style.setProperty("--e", "1"); }
      else {
        var fdraw = function (p) {
          var e = eo(rng(p, .08, .62));
          setRect(fs, mix(rect(true), e)); fs.style.setProperty("--e", e.toFixed(3));
        };
        A.onScene(fin, fdraw); fdraw(0);
        window.addEventListener("resize", function () { fdraw(fin._p || 0); });
      }
    }
  };
})();
