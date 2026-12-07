/* along. — Design Lab · «Το επόμενο κεφάλαιο» (Stage 03.5), served at /design-lab/. Temporary, isolated; nothing here reaches the root page.
   Renders one of three proposals into #trips before shared/engine.js and b.js run. «current» keeps the live markup. */
(function () {
  "use strict";
  var d = document.documentElement, V = d.dataset.v, S = d.dataset.s;
  var M = "../shared/media/";
  var sec = document.getElementById("trips");
  if (!sec) return;

  /* ---------- Content scenarios. The only real item is the June 2027 trip; every other one is a test fixture. ---------- */
  var REAL = { t: "trip", y: 2027, m: 5 };
  var T = [[2027, 1], [2027, 3], [2027, 4], [2027, 6], [2027, 7], [2027, 8], [2027, 9], [2027, 9], [2027, 10], [2026, 11]];
  var E = [[2027, 0], [2027, 1], [2027, 2], [2027, 3], [2027, 4], [2027, 5], [2027, 6], [2027, 8], [2027, 9]];
  var mk = function (t, a) { return { t: t, y: a[0], m: a[1], test: true }; };
  var SCN = {
    "0": [],
    "1": [REAL],
    "5": [REAL, mk("trip", T[2]), mk("trip", T[5]), mk("event", E[3]), mk("event", E[6])],
    "20": [REAL].concat(T.map(function (a) { return mk("trip", a); }), E.map(function (a) { return mk("event", a); }))
  };
  var items = SCN[S] || SCN["1"];
  var NOW = { y: 2026, m: 11 }; /* the rolling year starts with the current month */
  var MON = ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"];
  var MSH = ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μάι", "Ιούν", "Ιούλ", "Αύγ", "Σεπ", "Οκτ", "Νοέ", "Δεκ"];
  var WIN = []; for (var i = 0; i < 12; i++) { var mm = (NOW.m + i) % 12; WIN.push({ y: NOW.y + Math.floor((NOW.m + i) / 12), m: mm }); }
  var key = function (o) { return o.y * 12 + o.m; };
  var ofType = function (t) { return items.filter(function (it) { return it.t === t; }).sort(function (a, b) { return key(a) - key(b); }); };
  var trips = ofType("trip"), events = ofType("event");
  var inMonth = function (list, w) { return list.filter(function (it) { return key(it) === key(w); }).length; };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  var KIND = {
    trip: {
      word: "ταξίδια", href: "/taxidia/", cta: "Όλα τα ταξίδια", list: trips,
      lead: "Ομαδικά ταξίδια στην Ελλάδα και στο εξωτερικό.",
      one: "επερχόμενο ταξίδι", many: "επερχόμενα ταξίδια", none: "Τα επόμενα ταξίδια ανακοινώνονται σύντομα.",
      img: ["snow-ridge", "coast", "hike-snow"]
    },
    event: {
      word: "δράσεις", href: "/draseis/", cta: "Όλες οι δράσεις", list: events,
      lead: "Πεζοπορίες, outdoor δράσεις και retreats, όλο τον χρόνο.",
      one: "επερχόμενη δράση", many: "επερχόμενες δράσεις", none: "Οι επόμενες δράσεις ανακοινώνονται σύντομα.",
      img: ["surf-group", "friends-meadow", "lake-jump"]
    }
  };
  /* a quiet status line, never a destination title */
  function status(k) {
    var K = KIND[k], n = K.list.length;
    if (!n) return '<span class="nc-none">' + K.none + "</span>";
    var first = K.list[0];
    return pad(n) + " " + (n === 1 ? K.one : K.many) + " · " + (n === 1 ? "" : "από ") + MON[first.m] + " " + first.y;
  }
  var dot = '<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span>';
  var arrow = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  var src = function (n, sz) { var big = n === "sup-aerial" ? "800" : "1600"; return 'src="' + M + n + '-800.webp" srcset="' + M + n + "-800.webp 800w, " + M + n + "-" + big + '.webp ' + big + 'w" sizes="' + sz + '"'; };
  var future = function (href, note) { return ' href="#trips" data-future="' + href + '" data-future-note="' + note + '"'; };
  var head = function (cls) {
    return '<div class="nc-head ' + (cls || "") + '"><p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>Το επόμενο κεφάλαιο</p>' +
      '<h2 class="nc-title" id="b-trips-title">ο κόσμος μας μεγαλώνει' + dot + "</h2>" +
      '<p class="nc-copy">Από μικρές αποδράσεις μέχρι μεγάλες περιπέτειες, πάντα υπάρχει κάτι νέο να ανακαλύψουμε μαζί.</p></div>';
  };
  var note = '<p class="nc-note meta" role="status" aria-live="polite" data-future-out></p>';

  /* ========== N1 · Δίπτυχο: B grows into two photographic worlds; the year is a quiet line of ticks ========== */
  function ticks(k) {
    var K = KIND[k];
    return '<span class="nc1__ticks" aria-hidden="true">' + WIN.map(function (w) {
      var n = inMonth(K.list, w);
      return '<i class="' + (n ? "is-on" : "") + '" style="--n:' + Math.min(n, 3) + '"><b>' + MSH[w.m] + "</b></i>";
    }).join("") + "</span>";
  }
  function half(k) {
    var K = KIND[k];
    return '<a class="nc1__half nc1__half--' + k + (K.list.length ? "" : " is-quiet") + '"' + future(K.href, "θα οδηγεί στη σελίδα «" + K.cta.replace("Όλα τα ", "").replace("Όλες οι ", "") + "» (" + K.href + ").") + ">" +
      '<span class="nc1__media"><img class="nc1__a" ' + src(K.img[0], "(min-width: 900px) 60vw, 100vw") + ' alt="" loading="lazy" decoding="async"><img class="nc1__b" ' + src(K.img[1], "(min-width: 900px) 60vw, 100vw") + ' alt="" loading="lazy" decoding="async"></span>' +
      '<span class="nc1__word">' + K.word + '<span class="b-dot" aria-hidden="true"></span></span>' +
      '<span class="nc1__foot"><span class="nc1__lead">' + K.lead + '</span><span class="nc1__status meta">' + status(k) + "</span>" + ticks(k) +
      '<span class="tline nc1__cta">' + K.cta + arrow + "</span></span></a>";
  }
  function n1() {
    return head("nc-head--n1") + '<div class="nc1" data-nc1>' + half("trip") + half("event") + "</div>" + note;
  }

  /* ========== N2 · Ευρετήριο: two monumental words; the photographs live inside the row and follow the reader ========== */
  function row(k, i) {
    var K = KIND[k];
    var months = K.list.length ? uniqMonths(K.list).map(function (o) { return MSH[o.m]; }).slice(0, 6).join(" · ") + (uniqMonths(K.list).length > 6 ? " · …" : "") : "Σύντομα";
    return '<li class="nc2__row nc2__row--' + k + '"><a class="nc2__link"' + future(K.href, "θα οδηγεί στη σελίδα " + K.href + ".") + ">" +
      '<span class="nc2__no meta">' + pad(i) + "</span>" +
      '<span class="nc2__word" style="--ph:url(' + M + (k === "trip" ? "snow-ridge" : "friends-meadow") + '-1600.webp)"><span class="nc2__ink">' + K.word + '</span><span class="b-dot" aria-hidden="true"></span></span>' +
      '<span class="nc2__aside"><span class="nc2__lead">' + K.lead + '</span><span class="nc2__status meta">' + status(k) + '</span>' + (uniqMonths(K.list).length > 1 ? '<span class="nc2__months meta" aria-hidden="true">' + months + "</span>" : "") +
      '<span class="tline nc2__cta">' + K.cta + arrow + "</span></span>" +
      '<span class="nc2__strip" aria-hidden="true">' + K.img.map(function (n, j) { return '<span class="nc2__ph" style="--j:' + j + '"><img ' + src(n, "(min-width: 900px) 14vw, 30vw") + ' alt="" loading="lazy" decoding="async"></span>'; }).join("") + "</span>" +
      "</a></li>";
  }
  function uniqMonths(list) { var seen = {}, out = []; list.forEach(function (it) { var k = key(it); if (!seen[k]) { seen[k] = 1; out.push(it); } }); return out; }
  function n2() {
    return head("nc-head--n2") + '<ol class="nc2" data-nc2>' + row("trip", 1) + row("event", 2) + "</ol>" + note;
  }

  /* ========== N3 · Ημερολόγιο φωτός: each category is one photograph cut into the next twelve months ========== */
  function band(k) {
    var K = KIND[k], has = K.list.length;
    var cells = WIN.map(function (w, j) {
      var n = inMonth(K.list, w), lab = MON[w.m] + (w.m === 0 || j === 0 ? " " + w.y : "");
      var inner = '<span class="nc3__m">' + MSH[w.m] + "</span>" + (n ? '<span class="nc3__n">' + pad(n) + "</span>" : "") +
        '<span class="nc3__tip"><b>' + lab + "</b>" + (n ? n + " " + (n === 1 ? K.one : K.many) : "Τίποτα ακόμη") + "</span>";
      return n
        ? '<a class="nc3__cell is-on" style="--j:' + j + '"' + future(K.href + "?month=" + w.y + "-" + pad(w.m + 1), "θα οδηγεί στη σελίδα " + K.href + " φιλτραρισμένη για " + MON[w.m] + " " + w.y + ".") + ' aria-label="' + lab + ": " + n + " " + (n === 1 ? K.one : K.many) + '">' + inner + "</a>"
        : '<span class="nc3__cell" style="--j:' + j + '">' + inner + "</span>";
    }).join("");
    return '<section class="nc3__cat nc3__cat--' + k + (has ? "" : " is-quiet") + '" aria-labelledby="nc3-' + k + '">' +
      '<div class="nc3__bar"><h3 class="nc3__word" id="nc3-' + k + '">' + K.word + '<span class="b-dot" aria-hidden="true"></span></h3>' +
      '<p class="nc3__status meta">' + status(k) + "</p>" +
      '<a class="tline nc3__cta"' + future(K.href, "θα οδηγεί στη σελίδα " + K.href + ".") + ">" + K.cta + arrow + "</a></div>" +
      '<div class="nc3__band"><img class="nc3__img" ' + src(K.img[k === "trip" ? 1 : 0], "100vw") + ' alt="" loading="lazy" decoding="async"><div class="nc3__cells">' + cells + "</div>" +
      (has ? "" : '<p class="nc3__soon"><span>' + K.none + "</span></p>") + "</div></section>";
  }
  function n3() {
    return head("nc-head--n3") + '<div class="nc3" data-nc3>' + band("trip") + band("event") + "</div>" + note;
  }

  var R = { n1: n1, n2: n2, n3: n3 };
  if (R[V]) {
    sec.className = "nc nc--" + V;
    sec.setAttribute("data-tone", V === "n2" ? "light" : "dark");
    sec.innerHTML = R[V]();
  }

  /* ---------- behaviour ---------- */
  var rm = d.classList.contains("rm");
  /* N2: the strip follows the pointer along the row (desktop, hover devices only) */
  var fine = window.matchMedia("(hover: hover) and (min-width: 900px)");
  sec.querySelectorAll(".nc2__link").forEach(function (a) {
    var strip = a.querySelector(".nc2__strip"), x = 0, tx = 0, raf = 0;
    var loop = function () { x += (tx - x) * 0.14; strip.style.setProperty("--x", x.toFixed(1) + "px"); if (Math.abs(tx - x) > 0.5) raf = requestAnimationFrame(loop); else raf = 0; };
    a.addEventListener("pointermove", function (e) {
      if (!fine.matches) return;
      var r = a.getBoundingClientRect(), w = strip.offsetWidth;
      tx = Math.max(0, Math.min(r.width - w, e.clientX - r.left - w / 2));
      if (rm) { x = tx; strip.style.setProperty("--x", x + "px"); } else if (!raf) raf = requestAnimationFrame(loop);
    });
  });
  /* every proposal: things arrive once when they enter the view (touch devices get the hover states this way) */
  var arrive = sec.querySelectorAll(".nc1__half, .nc2__row, .nc3__cat");
  if (rm || !("IntersectionObserver" in window)) arrive.forEach(function (el) { el.classList.add("is-in"); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: 0.3 });
    arrive.forEach(function (el) { io.observe(el); });
  }
  /* N3 on touch: the first tap on a month shows its label, the second follows the link */
  sec.querySelectorAll(".nc3__cell").forEach(function (c) {
    c.addEventListener("click", function (e) {
      if (fine.matches || window.innerWidth < 900) return;
      if (!c.classList.contains("is-peek")) {
        e.preventDefault(); e.stopImmediatePropagation();
        sec.querySelectorAll(".nc3__cell.is-peek").forEach(function (o) { o.classList.remove("is-peek"); });
        c.classList.add("is-peek");
      }
    }, true);
  });

  /* ---------- Lab panel ---------- */
  var names = { current: "Υπάρχον (B)", n1: "1 · Δίπτυχο", n2: "2 · Ευρετήριο", n3: "3 · Ημερολόγιο φωτός" };
  var scn = { "0": "0", "1": "1 ταξίδι", "5": "5", "20": "20" };
  var go = function (v, s) { var q = new URLSearchParams(location.search); q.set("v", v); q.set("s", s); location.href = "?" + q.toString() + "#trips"; };
  var panel = document.createElement("details");
  panel.className = "ncl"; panel.open = window.innerWidth >= 900;
  panel.innerHTML = '<summary>Design Lab · ' + names[V] + (V === "current" ? "" : " · " + scn[S]) + '</summary><div class="ncl__g" role="group" aria-label="Πρόταση">' +
    Object.keys(names).map(function (k) { return '<button type="button" data-v="' + k + '" aria-pressed="' + (k === V) + '">' + names[k] + "</button>"; }).join("") +
    '</div><div class="ncl__g" role="group" aria-label="Επερχόμενες εμπειρίες">' +
    Object.keys(scn).map(function (k) { return '<button type="button" data-s="' + k + '" aria-pressed="' + (k === S) + '"' + (V === "current" && k !== "1" ? " disabled" : "") + ">" + scn[k] + "</button>"; }).join("") +
    '</div><p class="ncl__n">' + (V === "current" ? "Το υπάρχον section είναι στατικό: δείχνει μόνο το σενάριο «1 ταξίδι»." : (S === "1" ? "Σενάριο: 1 ταξίδι (πραγματικό), 0 δράσεις." : S === "0" ? "Σενάριο: καμία επερχόμενη εμπειρία." : "Σενάριο δοκιμής: εκτός από τον Ιούνιο 2027, οι υπόλοιπες ημερομηνίες είναι Test.")) + "</p>";
  document.body.appendChild(panel);
  panel.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return;
    go(b.dataset.v || V, b.dataset.s || S);
  });
  /* the lab is about one section: open straight on it */
  window.addEventListener("load", function () { setTimeout(function () { sec.scrollIntoView(); }, 60); });
})();
