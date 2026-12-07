/* along. — Design Lab · Trips & Events concepts (temporary).
   Renders the selected concept (Existing · A Η Διαδρομή · B Κοντά / Μακριά · C Εποχές)
   from one content scenario. Type (trip / event) always comes from the item's own
   taxonomy, never from distance or duration. Fixtures are fictional and tagged «Test». */
(function () {
  "use strict";
  var d = document.documentElement;
  var root = document.querySelector("[data-te-root]");
  if (!root) return;
  var M = "../shared/media/";
  var MON = ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μαΐ", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"];

  /* ---------- Content ---------- */
  var REAL = { id: "dolomites-venetia-2027", type: "trip", title: "δολομίτες – βενετία", place: "Ιταλία", start: "2027-06-03", end: "2027-06-08", img: "peaks-group", status: "Νέο", line: "Βουνό, νερό και πόλη σε έξι ημέρες." };
  var F = [
    { id: "t-zagori", type: "trip", title: "ζαγοροχώρια", place: "Ήπειρος", start: "2027-04-22", end: "2027-04-25", img: "mountain-crew", line: "Πέτρινα χωριά, φαράγγια και ποτάμια." },
    { id: "t-corsica", type: "trip", title: "κορσική", place: "Γαλλία", start: "2027-09-15", end: "2027-09-21", img: "coast", line: "Ακτές, μονοπάτια και μεγάλα τραπέζια." },
    { id: "t-algarve", type: "trip", title: "αλγκάρβε", place: "Πορτογαλία", start: "2027-10-12", end: "2027-10-17", img: "surf-run", line: "Surf, βράχια και ατλαντικό φως." },
    { id: "t-lofoten", type: "trip", title: "λοφόντεν", place: "Νορβηγία", start: "2027-12-08", end: "2027-12-13", img: "hike-snow", line: "Χιόνι, φιόρδ και βόρειο φως." },
    { id: "e-parnitha", type: "event", title: "pilates & πεζοπορία", place: "Πάρνηθα", start: "2027-03-14", img: "friends-meadow", line: "Πρωινή κίνηση και διαδρομή στο δάσος." },
    { id: "e-ymittos", type: "event", title: "ανατολή στον υμηττό", place: "Αττική", start: "2027-04-10", img: "ridge-sun", line: "Ανάβαση πριν ξημερώσει, καφές στην κορυφή." },
    { id: "e-sup", type: "event", title: "sup στη βουλιαγμένη", place: "Αττική", start: "2027-05-22", img: "sup-aerial", line: "Κουπί στη λίμνη και βουτιές." },
    { id: "e-pelion", type: "event", title: "retreat στο πήλιο", place: "Μαγνησία", start: "2027-07-09", end: "2027-07-11", img: "group-rest", line: "Τριήμερο κίνησης, ξεκούρασης και φαγητού." },
    { id: "e-schinias", type: "event", title: "surf day στον σχοινιά", place: "Αττική", start: "2027-08-28", img: "surf-group", line: "Μάθημα surf για όλα τα επίπεδα." },
    { id: "e-table", type: "event", title: "το μεγάλο τραπέζι", place: "Αθήνα", start: "2027-09-04", img: "long-table", line: "Η παρέα του καλοκαιριού ξανά μαζί." },
    { id: "e-olympus", type: "event", title: "ορειβατική έξοδος", place: "Όλυμπος", start: "2027-10-30", end: "2027-10-31", img: "snow-ridge", line: "Διανυκτέρευση σε καταφύγιο." }
  ];
  F.forEach(function (f) { f.fixture = true; });
  function pick(ids) { return F.filter(function (f) { return ids.indexOf(f.id) > -1; }); }
  var SCN = {
    one: [REAL],
    mixed: [REAL].concat(pick(["t-zagori", "e-sup", "e-pelion"])),
    many: [REAL].concat(F),
    none: []
  };
  var items = (SCN[d.dataset.s] || SCN.one).slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  var trips = items.filter(function (i) { return i.type === "trip"; });
  var events = items.filter(function (i) { return i.type === "event"; });

  /* ---------- Helpers ---------- */
  function dt(s) { var a = s.split("-"); return new Date(+a[0], a[1] - 1, +a[2]); }
  function when(it) {
    var a = dt(it.start), b = it.end ? dt(it.end) : null;
    if (!b) return a.getDate() + " " + MON[a.getMonth()] + " " + a.getFullYear();
    if (a.getMonth() === b.getMonth()) return a.getDate() + "–" + b.getDate() + " " + MON[a.getMonth()] + " " + a.getFullYear();
    return a.getDate() + " " + MON[a.getMonth()] + " – " + b.getDate() + " " + MON[b.getMonth()] + " " + b.getFullYear();
  }
  function days(it) { return it.end ? Math.round((dt(it.end) - dt(it.start)) / 864e5) + 1 : 1; }
  function span(it) { var n = days(it); return n === 1 ? "1 ημέρα" : n + " ημέρες"; }
  function kind(it) { return it.type === "trip" ? "Ταξίδι" : "Δράση"; }
  function href(it) { return (it.type === "trip" ? "/taxidia/" : "/draseis/") + it.id + "/"; }
  function link(it, cls, inner) {
    return '<a class="' + cls + '" href="#trips" data-future="' + href(it) + '" data-future-note="θα οδηγεί στη σελίδα ' + (it.type === "trip" ? "του ταξιδιού" : "της δράσης") + ' (' + href(it) + ').">' + inner + "</a>";
  }
  function test(it) { return it.fixture ? '<span class="lab-test">Test</span>' : ""; }
  function img(it, sizes, ratioCls) {
    return '<figure class="te-media ' + (ratioCls || "") + '"><img src="' + M + it.img + '-800.webp" srcset="' + M + it.img + "-800.webp 800w, " + M + it.img + '-1600.webp 1600w" sizes="' + (sizes || "40vw") + '" alt="" loading="lazy" decoding="async"></figure>';
  }
  function thumb(it) { return '<img class="te-thumb" src="' + M + it.img + '-800.webp" alt="" loading="lazy" decoding="async">'; }
  function esc(s) { return s.replace(/&/g, "&amp;"); }
  function more(list, shown) { return list.length - shown; }
  function archiveLinks(extra) {
    return '<div class="te-foot">' + (extra || "") +
      '<a class="tline" href="#trips" data-future="/taxidia/" data-future-note="θα οδηγεί στο αρχείο ταξιδιών (/taxidia/).">Όλα τα ταξίδια<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a>' +
      '<a class="tline" href="#trips" data-future="/draseis/" data-future-note="θα οδηγεί στο αρχείο δράσεων (/draseis/).">Όλες οι δράσεις<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></div>';
  }
  function interest(label) {
    return '<a class="btn btn--light" href="#come-along"><span>' + (label || "Δήλωσε ενδιαφέρον") + '</span><span class="btn__dot" aria-hidden="true"></span></a>';
  }
  function scnNote() {
    var s = d.dataset.s;
    if (s === "one") return "";
    var t = s === "none" ? "Σενάριο δοκιμής · καμία επερχόμενη εμπειρία" : "Σενάριο δοκιμής · οι εμπειρίες με σήμανση Test είναι εικονικές";
    return '<p class="lab-scn meta">' + t + "</p>";
  }
  function head(eyebrow, aside) {
    return '<div class="te-head"><div><p class="meta b-eyebrow on-dark"><span class="b-eyebrow__dot" aria-hidden="true"></span>' + eyebrow + '</p><h2 class="b-trips__title" id="b-trips-title">ταξίδια &amp; δράσεις</h2></div>' + (aside || "") + "</div>";
  }

  /* ---------- Existing · Editorial Preview Index (same markup as the root page) ---------- */
  var PAST = [
    { kind: "trip", img: "teide", date: "10–15 Δεκ 2026", title: "τενερίφη", place: "Κανάριες Νήσοι · Ταξίδι", status: "Ταξίδι" },
    { kind: "trip", img: "surf-group", date: "6–11 Οκτ 2026", title: "μαρόκο", place: "Εσσαουίρα &amp; Μαρακές · Ταξίδι", status: "Ζήσαμε μαζί" },
    { kind: "event", img: "sup-aerial", date: "28–29 Αυγ 2026", title: "φοινικούντα", place: "Μεσσηνία · Δράση", status: "Ζήσαμε μαζί" },
    { kind: "trip", img: "alpine-lake", date: "28 Απρ – 3 Μαΐ 2026", title: "σλοβενία", place: "Bled &amp; Λιουμπλιάνα · Ταξίδι", status: "Ζήσαμε μαζί" }
  ];
  function row(o, cls) {
    return '<li class="b-row' + (cls || "") + '" data-kind="' + o.kind + '" data-img="' + M + o.img + '-800.webp"><a href="#trips"' + (o.future ? ' data-future="' + o.future + '"' : "") + '><span class="b-row__date meta">' + o.date + '</span><span class="b-row__title">' + o.title + '</span><span class="b-row__place">' + o.place + '</span><span class="b-row__status meta">' + o.status + '</span><img class="b-row__thumb" src="' + M + o.img + '-800.webp" alt="" loading="lazy"></a></li>';
  }
  function existing() {
    var up = "";
    if (d.dataset.s === "one") {
      up = row({ kind: "trip", img: "peaks-group", date: "3–8 Ιουν 2027", title: "δολομίτες – βενετία", place: "Ιταλία · Ταξίδι", status: "Νέο" }, " b-row--feature") +
        row({ kind: "event", img: "sup-aerial", date: "Σύντομα", title: "δράσεις στην ελλάδα", place: "Πεζοπορίες · outdoor · retreats", status: "Ενδεικτική κατηγορία" }, " b-row--event");
    } else {
      items.forEach(function (it, i) {
        up += row({ kind: it.type, img: it.img, date: when(it).replace(/ \d{4}$/, " " + it.start.slice(0, 4)), title: it.title, place: it.place + " · " + kind(it), status: it.fixture ? "Test" : (it.status || kind(it)), future: href(it) }, (i === 0 ? " b-row--feature" : "") + (it.type === "event" ? " b-row--event" : ""));
      });
    }
    var upBlock = up ? '<p class="b-programme__year meta">Επερχόμενα</p><ul class="b-programme__list">' + up + "</ul>" : '<p class="b-programme__year meta">Επερχόμενα</p><p class="te-empty-line">Δεν υπάρχει ανακοινωμένη εμπειρία αυτή τη στιγμή.</p>';
    return '<div class="b-trips__head"><h2 class="b-trips__title" id="b-trips-title">ταξίδια &amp; δράσεις</h2><div class="b-filter" role="group" aria-label="Φίλτρο"><button type="button" aria-pressed="true" data-filter="all">Όλα</button><button type="button" aria-pressed="false" data-filter="trip">Ταξίδια</button><button type="button" aria-pressed="false" data-filter="event">Δράσεις</button></div></div>' + scnNote() +
      '<div class="b-programme" data-programme><div class="b-programme__index">' + upBlock +
      '<p class="b-programme__year meta">2026</p><ul class="b-programme__list">' + PAST.map(function (p) { return row(p); }).join("") + "</ul></div>" +
      '<aside class="b-preview" aria-hidden="true" data-preview><div class="b-preview__stage"><div class="b-preview__aperture"><div class="b-preview__layer" data-layer><img alt="" decoding="async"></div><div class="b-preview__layer" data-layer><img alt="" decoding="async"></div><span class="b-preview__dot"></span></div><p class="b-preview__cap"><span class="meta" data-cap-date>Πρόγραμμα</span><span class="b-preview__title" data-cap-title>διάλεξε ένα ταξίδι</span><span class="b-preview__ph meta">Placeholder</span></p></div></aside>' +
      '<p class="b-programme__note">Οι εικόνες είναι placeholders. Οι ημερομηνίες προέρχονται από το υπάρχον περιεχόμενο· πρόγραμμα, τιμές και θέσεις δεν εμφανίζονται μέχρι να επιβεβαιωθούν.</p></div>';
  }

  /* ---------- A · Η Διαδρομή — the Shared Path as a living calendar ---------- */
  function conceptA() {
    var LIMIT = 6, list = items.slice(0, LIMIT), rest = more(items, list.length);
    var prevM = "";
    var stops = list.map(function (it, i) {
      var a = dt(it.start), m = MON[a.getMonth()] + " " + a.getFullYear();
      var mark = m !== prevM ? '<span class="te-a__month meta">' + m + "</span>" : ""; prevM = m;
      var body = it.type === "trip"
        ? link(it, "te-a__card", img(it, "(min-width: 900px) 17rem, 80vw", "te-media--45") + '<span class="te-a__meta meta">' + when(it) + '</span><span class="te-a__title">' + esc(it.title) + '</span><span class="te-a__place">' + it.place + " · " + kind(it) + " · " + span(it) + "</span>" + test(it))
        : link(it, "te-a__card", '<span class="te-a__day">' + a.getDate() + '<span class="meta">' + MON[a.getMonth()] + '</span></span><span class="te-a__title">' + esc(it.title) + '</span><span class="te-a__place">' + it.place + " · " + kind(it) + (it.end ? " · " + span(it) : "") + "</span>" + test(it));
      return '<li class="te-a__stop te-a__stop--' + it.type + '" style="grid-column:' + (i + 1) + '">' + mark + '<span class="te-a__node" aria-hidden="true"></span>' + body + "</li>";
    }).join("");
    var end = list.length
      ? '<div class="te-a__end"><img src="../shared/brand/shared-path-parchment-trace.svg" alt="" width="286" height="34"><p>' + (rest > 0 ? "και άλλες <strong>" + rest + "</strong> εμπειρίες στη διαδρομή" : "η διαδρομή συνεχίζεται") + "</p></div>"
      : '<div class="te-a__end te-a__end--empty"><img src="../shared/brand/shared-path-parchment-trace.svg" alt="" width="286" height="34"><p class="te-a__emptyt">η επόμενη διαδρομή χαράζεται.</p><p>Δεν υπάρχει ανακοινωμένο ταξίδι ή δράση αυτή τη στιγμή. Δήλωσε ενδιαφέρον και θα σε ενημερώσουμε πρώτο.</p>' + interest() + "</div>";
    return head("Η διαδρομή · οι επόμενοι μήνες", '<p class="te-legend"><span class="te-legend__trip">Ταξίδια</span> πάνω από τη γραμμή, <span class="te-legend__event">δράσεις</span> από κάτω.</p>') + scnNote() +
      '<div class="te-a' + (list.length ? "" : " te-a--empty") + '" data-scene="pass" style="--n:' + list.length + '"><div class="te-a__line" aria-hidden="true"><span class="te-a__fill"></span><span class="te-a__runner"></span></div>' +
      (list.length ? '<ol class="te-a__stops" aria-label="Επερχόμενες εμπειρίες με χρονολογική σειρά">' + stops + "</ol>" : "") + end + "</div>" +
      (list.length ? archiveLinks() : "");
  }

  /* ---------- B · Κοντά / Μακριά — two lanes balanced on the Travelling Line ---------- */
  function laneEvents() {
    var list = events.slice(0, 4), rest = more(events, list.length);
    var inner = list.length ? '<ol class="te-b__agenda">' + list.map(function (it) {
      var a = dt(it.start);
      return "<li>" + link(it, "te-b__ev", '<span class="te-b__date"><span class="te-b__d">' + a.getDate() + (it.end ? "–" + dt(it.end).getDate() : "") + '</span><span class="meta">' + MON[a.getMonth()] + " " + a.getFullYear() + '</span></span><span class="te-b__evt"><span class="te-b__evtitle">' + esc(it.title) + "</span>" + '<span class="te-b__evplace">' + it.place + " · " + it.line + "</span>" + test(it) + "</span>" + thumb(it)) + "</li>";
    }).join("") + "</ol>"
      : '<div class="te-b__soon"><img class="te-b__path" src="../shared/brand/shared-path-olive-trace.svg" alt="" width="286" height="34"><p class="te-b__soont">κάτι νέο <span class="b-nowrap">ετοιμάζεται<span class="b-dot" aria-hidden="true"></span></span><span class="sr-only">.</span></p><p class="te-b__soonp">Οι επόμενες δράσεις μας θα ανακοινωθούν σύντομα.</p><a class="tline" href="#come-along">Θέλω να ενημερωθώ<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></div>';
    return '<section class="te-b__lane te-b__lane--event' + (list.length ? "" : " is-empty") + '" data-lane="event" aria-labelledby="te-b-ev"><div class="te-b__top"><h3 class="te-b__word" id="te-b-ev">δράσεις<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span></h3><p class="te-b__count meta">' + (events.length ? pad(events.length) + " " + (events.length === 1 ? "προγραμματισμένη" : "προγραμματισμένες") : "Σύντομα") + '</p></div><p class="te-b__desc">Πεζοπορίες, outdoor δράσεις και retreats, για να βρισκόμαστε μαζί όλο τον χρόνο.</p>' + inner +
      '<a class="tline te-b__all" href="#trips" data-future="/draseis/" data-future-note="θα οδηγεί στη σελίδα των δράσεων (/draseis/).">' + (rest > 0 ? "Όλες οι δράσεις · +" + rest : "Όλες οι δράσεις") + "</a></section>";
  }
  var MONG = ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"];
  function whenLong(it) {
    var a = dt(it.start), b = it.end ? dt(it.end) : null;
    if (!b) return a.getDate() + " " + MONG[a.getMonth()] + " " + a.getFullYear();
    if (a.getMonth() === b.getMonth()) return a.getDate() + "–" + b.getDate() + " " + MONG[a.getMonth()] + " " + a.getFullYear();
    return a.getDate() + " " + MONG[a.getMonth()] + " – " + b.getDate() + " " + MONG[b.getMonth()] + " " + b.getFullYear();
  }
  /* The next trip carries the copy and styling of the «δολομίτες – βενετία» section: facts + the two CTAs */
  function leadTrip(it) {
    var page = href(it), form = "/endiaferon/?trip=" + it.id;
    return '<article class="te-b__lead" aria-labelledby="te-b-lead-t">' +
      '<a class="te-b__leadimg" href="#trips" tabindex="-1" aria-hidden="true" data-future="' + page + '" data-future-note="Η σελίδα του ταξιδιού θα προστεθεί στην επόμενη φάση.">' + img(it, "(min-width: 900px) 30vw, 90vw", "te-media--lead") + "</a>" +
      '<div class="te-b__leadtxt"><p class="meta te-b__leadk">Το επόμενο ταξίδι</p>' +
      '<h4 class="te-b__leadtitle" id="te-b-lead-t">' + esc(it.title) + "</h4>" +
      '<p class="te-b__leadline">' + it.place + " · " + it.line + "</p>" + test(it) +
      '<dl class="te-b__facts"><div><dt class="meta">Ημερομηνίες</dt><dd>' + whenLong(it) + '</dd></div><div><dt class="meta">Διάρκεια</dt><dd>' + span(it) + '</dd></div><div><dt class="meta">Μορφή</dt><dd>Ομαδικό ταξίδι</dd></div><div><dt class="meta">Πρόγραμμα &amp; τιμή</dt><dd>Σύντομα</dd></div></dl>' +
      '<div class="te-b__acts"><a class="btn btn--ghost-light" href="#trips" data-future="' + page + '" data-future-note="Η σελίδα του ταξιδιού θα προστεθεί στην επόμενη φάση."><span>Δες περισσότερα</span><span class="btn__dot" aria-hidden="true"></span></a>' +
      '<a class="btn btn--light" href="#trips" data-future="' + form + '" data-future-note="Η φόρμα ενδιαφέροντος, με προεπιλεγμένο αυτό το ταξίδι, θα προστεθεί στην επόμενη φάση."><span>Δήλωσε ενδιαφέρον</span><span class="btn__dot" aria-hidden="true"></span></a>' +
      '<p class="te-b__note meta" role="status" aria-live="polite" data-future-out></p></div></div></article>';
  }
  function laneTrips() {
    var lead = trips[0], others = trips.slice(1, 3), rest = more(trips, 1 + others.length);
    var inner = lead ? leadTrip(lead) +
      (others.length ? '<ul class="te-b__more">' + others.map(function (it) {
        return "<li>" + link(it, "te-b__row", thumb(it) + '<span class="te-b__rowt"><span class="te-b__rowtitle">' + esc(it.title) + '</span><span class="meta">' + when(it) + " · " + it.place + "</span>" + test(it) + "</span>") + "</li>";
      }).join("") + "</ul>" : "")
      : '<div class="te-b__soon"><img class="te-b__path" src="../shared/brand/shared-path-parchment-trace.svg" alt="" width="286" height="34"><p class="te-b__soont">ο επόμενος προορισμός <span class="b-nowrap">χαράζεται<span class="b-dot" aria-hidden="true"></span></span><span class="sr-only">.</span></p><p class="te-b__soonp">Τα επόμενα ταξίδια μας θα ανακοινωθούν σύντομα.</p><a class="tline" href="#come-along">Θέλω να ενημερωθώ<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></div>';
    return '<section class="te-b__lane te-b__lane--trip' + (lead ? "" : " is-empty") + '" data-lane="trip" aria-labelledby="te-b-tr"><div class="te-b__top"><h3 class="te-b__word" id="te-b-tr">ταξίδια<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span></h3><p class="te-b__count meta">' + (trips.length ? pad(trips.length) + " " + (trips.length === 1 ? "επερχόμενο" : "επερχόμενα") : "Σύντομα") + '</p></div><p class="te-b__desc">Ομαδικά ταξίδια στην Ελλάδα και στο εξωτερικό, το καθένα με τον δικό του χαρακτήρα.</p>' + inner +
      '<a class="tline te-b__all" href="#trips" data-future="/taxidia/" data-future-note="θα οδηγεί στη σελίδα των ταξιδιών (/taxidia/).">' + (rest > 0 ? "Όλα τα ταξίδια · +" + rest : "Όλα τα ταξίδια") + "</a></section>";
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function conceptB() {
    /* Trips lead (left on desktop, first choice on mobile); events follow */
    var first = trips.length || !events.length ? "trip" : "event";
    var bhead = '<div class="te-head te-head--b"><div><p class="meta b-eyebrow on-dark"><span class="b-eyebrow__dot" aria-hidden="true"></span>Το επόμενο κεφάλαιο</p><h2 class="b-trips__title" id="b-trips-title">ο κόσμος μας μεγαλώνει<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span></h2></div><p class="te-head__copy">Από μικρές αποδράσεις μέχρι μεγάλες περιπέτειες, πάντα υπάρχει κάτι νέο να ανακαλύψουμε μαζί.</p></div>';
    return bhead + scnNote() +
      '<div class="te-b" data-te-b data-active="' + first + '">' +
      '<div class="te-b__switch" role="group" aria-label="Εμφάνιση"><button type="button" data-lane-btn="trip" aria-pressed="' + (first === "trip") + '">Ταξίδια <span>' + pad(trips.length) + '</span></button><button type="button" data-lane-btn="event" aria-pressed="' + (first === "event") + '">Δράσεις <span>' + pad(events.length) + "</span></button></div>" +
      '<div class="te-b__lanes">' + laneTrips() + '<div class="te-b__axis" aria-hidden="true"><span class="te-b__dot"></span></div>' + laneEvents() + "</div></div>";
  }

  /* ---------- C · Εποχές — the year read as seasons ---------- */
  var SEASONS = [
    { key: "winter", name: "χειμώνας", months: "Δεκέμβριος – Φεβρουάριος" },
    { key: "spring", name: "άνοιξη", months: "Μάρτιος – Μάιος" },
    { key: "summer", name: "καλοκαίρι", months: "Ιούνιος – Αύγουστος" },
    { key: "autumn", name: "φθινόπωρο", months: "Σεπτέμβριος – Νοέμβριος" }
  ];
  function seasonOf(it) {
    var a = dt(it.start), m = a.getMonth(), y = a.getFullYear();
    var idx = m === 11 || m < 2 ? 0 : m < 5 ? 1 : m < 8 ? 2 : 3;
    var sy = m === 11 ? y : (idx === 0 ? y - 1 : y); /* winter belongs to the year it starts */
    return { idx: idx, year: sy, id: sy + "-" + idx, label: idx === 0 ? sy + "–" + String(sy + 1).slice(2) : String(sy) };
  }
  function conceptC() {
    var groups = [], map = {};
    items.forEach(function (it) {
      var s = seasonOf(it);
      if (!map[s.id]) { map[s.id] = { s: s, list: [] }; groups.push(map[s.id]); }
      map[s.id].list.push(it);
    });
    var SHOWN = 3, PER = 3, shownGroups = groups.slice(0, SHOWN), hiddenCount = 0;
    groups.slice(SHOWN).forEach(function (g) { hiddenCount += g.list.length; });
    if (!groups.length) {
      return head("Πότε μπορείς να έρθεις") + scnNote() + '<div class="te-c te-c--empty"><div class="te-c__season te-c__season--spring"><div class="te-c__label"><p class="meta">Το επόμενο κεφάλαιο</p><p class="te-c__word">σύντομα.</p></div><div class="te-c__items"><p class="te-c__emptyt">Δεν υπάρχει ανακοινωμένο ταξίδι ή δράση αυτή τη στιγμή.</p><p>Κάθε εποχή έχει τη δική της διαδρομή. Δήλωσε ενδιαφέρον και θα σε ενημερώσουμε μόλις ανοίξει η επόμενη.</p>' + interest() + "</div></div></div>";
    }
    var chips = '<nav class="te-c__chips" aria-label="Εποχές">' + shownGroups.map(function (g) {
      var S = SEASONS[g.s.idx]; return '<a href="#te-s-' + g.s.id + '" data-chip="' + g.s.id + '"><span class="te-c__chipdot te-c__chipdot--' + S.key + '" aria-hidden="true"></span>' + S.name + " " + g.s.label.slice(-2) + "</a>";
    }).join("") + "</nav>";
    var html = shownGroups.map(function (g, gi) {
      var S = SEASONS[g.s.idx], list = g.list.slice(0, PER), rest = g.list.length - list.length;
      var nT = g.list.filter(function (i) { return i.type === "trip"; }).length, nE = g.list.length - nT;
      var count = [nT ? nT + (nT === 1 ? " ταξίδι" : " ταξίδια") : "", nE ? nE + (nE === 1 ? " δράση" : " δράσεις") : ""].filter(Boolean).join(" · ");
      var bigDone = false;
      var body = list.map(function (it) {
        if (it.type === "trip" && !bigDone) {
          bigDone = true;
          return link(it, "te-c__trip", img(it, "(min-width: 900px) 24vw, 90vw", "te-media--43") + '<span class="te-c__tt"><span class="te-c__kind meta">Ταξίδι · ' + span(it) + '</span><span class="te-c__title">' + esc(it.title) + '</span><span class="te-c__place">' + when(it) + " · " + it.place + "</span>" + test(it) + "</span>");
        }
        var a = dt(it.start);
        return link(it, "te-c__ev", '<span class="te-c__evdate"><span>' + a.getDate() + (it.end ? "–" + dt(it.end).getDate() : "") + '</span><span class="meta">' + MON[a.getMonth()] + '</span></span><span class="te-c__evt"><span class="te-c__kind meta">' + kind(it) + (it.end ? " · " + span(it) : "") + '</span><span class="te-c__evtitle">' + esc(it.title) + '</span><span class="te-c__place">' + it.place + " · " + it.line + "</span>" + test(it) + "</span>" + thumb(it));
      }).join("");
      return '<section class="te-c__season te-c__season--' + S.key + " te-c__season--n" + (gi % 3) + '" id="te-s-' + g.s.id + '" data-season="' + g.s.id + '" aria-labelledby="te-s-h-' + g.s.id + '"><div class="te-c__label"><p class="meta">' + g.s.label + " · " + S.months + '</p><h3 class="te-c__word" id="te-s-h-' + g.s.id + '">' + S.name + '<span class="te-c__phase" style="--ph:' + ((gi + 1) / shownGroups.length) + '" aria-hidden="true"></span></h3><p class="te-c__count">' + count + '</p></div><div class="te-c__items">' + body +
        (rest > 0 ? '<a class="tline te-c__rest" href="#trips" data-future="/taxidia/?season=' + S.key + '" data-future-note="θα οδηγεί στο φιλτραρισμένο αρχείο της εποχής.">Όλες οι εμπειρίες της εποχής · +' + rest + "</a>" : "") + "</div></section>";
    }).join("");
    return head("Πότε μπορείς να έρθεις") + scnNote() + '<div class="te-c" data-te-c>' + chips + html + "</div>" +
      archiveLinks(hiddenCount > 0 ? '<p class="te-foot__more">και άλλες ' + hiddenCount + " εμπειρίες αργότερα μέσα στη χρονιά</p>" : "");
  }

  var R = { existing: existing, a: conceptA, b: conceptB, c: conceptC };
  root.classList.add("lab-te--" + d.dataset.te);
  root.innerHTML = (R[d.dataset.te] || existing)();

  /* ---------- B: lane balance (hover, focus and the switch) ---------- */
  var bw = root.querySelector("[data-te-b]");
  if (bw) {
    var setLane = function (k) {
      bw.dataset.active = k;
      bw.querySelectorAll("[data-lane-btn]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.laneBtn === k ? "true" : "false"); });
    };
    bw.querySelectorAll("[data-lane-btn]").forEach(function (b) { b.addEventListener("click", function () { setLane(b.dataset.laneBtn); }); });
    var desk = window.matchMedia("(min-width: 900px) and (hover: hover)");
    bw.querySelectorAll("[data-lane]").forEach(function (l) {
      l.addEventListener("mouseenter", function () { if (desk.matches) setLane(l.dataset.lane); });
      l.addEventListener("focusin", function () { if (window.innerWidth >= 900) setLane(l.dataset.lane); });
    });
    /* simple horizontal swipe between lanes on touch */
    var x0 = null;
    bw.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    bw.addEventListener("touchend", function (e) {
      if (x0 === null || window.innerWidth >= 900) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 60) setLane(dx < 0 ? "event" : "trip");
    }, { passive: true });
  }

  /* ---------- A: the runner travels with the reader (bound by lab.js once the engine exists) ---------- */
  var ta = root.querySelector(".te-a");
  window.LabTEBind = function () {
    if (!ta || !window.Along) return;
    window.Along.onScene(ta, function (p, el, isStatic) {
      var k = isStatic ? 1 : window.Along.easeOut(window.Along.range(p, 0.18, 0.62));
      ta.style.setProperty("--run", k.toFixed(4));
      var n = ta.querySelectorAll(".te-a__stop");
      n.forEach(function (s, i) { s.classList.toggle("is-passed", k >= (i + 0.5) / Math.max(n.length, 1) - 0.001); });
    });
  };

  /* ---------- C: chips follow the season in view ---------- */
  var tc = root.querySelector("[data-te-c]");
  if (tc && "IntersectionObserver" in window) {
    var chipsEls = tc.querySelectorAll("[data-chip]");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        chipsEls.forEach(function (c) { c.toggleAttribute("aria-current", c.dataset.chip === e.target.dataset.season); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    tc.querySelectorAll("[data-season]").forEach(function (s) { io.observe(s); });
  }
})();
