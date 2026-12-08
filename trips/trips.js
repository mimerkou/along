/* along. — /trips/ · Beyond Horizons (Stage 05.1)
   Everything here is drawn from the shared experiences (shared/experiences.js via shared/along-data.js):
   Upcoming Journeys, The World of Along (map) and Journeys we've shared. Static markup is the no-JS fallback. */
(function () {
  "use strict";
  var D = window.AlongData, A = window.Along || { rm: false };
  if (!D) return;
  var RM = A.rm || document.documentElement.classList.contains("rm");
  var M = "/shared/media/";
  var ARROW = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  /* Stage 12.2 · one script for /trips/ and /en/trips/: TL(greek, english) by the URL language; data comes localised from AlongData */
  var EN = D.lang === "en", TL = function (el, en) { return EN ? en : el; };
  var NOTE_TRIP = TL("Η σελίδα του ταξιδιού θα προστεθεί σε επόμενη φάση.", "The trip page is coming in a later phase.");

  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* trips with a live single page (page: true, Stage 06.1) link for real; «Δήλωσε ενδιαφέρον» opens /contact/ with the trip preselected (Stage 10) */
  function fut(x, hash, form) {
    if (!form && x.page) return 'href="' + esc(x.url) + '"';
    if (form) return D.contactAttrs(x);
    return 'href="#' + hash + '" data-future="' + esc(x.url) + '" data-future-note="' + NOTE_TRIP + '"';
  }
  function srcset(img) { return 'src="' + M + img + '-800.webp" srcset="' + M + img + "-800.webp 800w, " + M + img + '-1600.webp 1600w"'; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function onceIn(els, th) {
    els = [].slice.call(els).filter(Boolean);
    if (RM || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: th || 0.2, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* Links rendered here are new nodes: one delegated handler gives them the preview-navigation policy */
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-dyn] [data-future]");
    if (!a) return;
    ev.preventDefault();
    var sec = a.closest("section[id]"), out = sec && sec.querySelector("[data-future-out]");
    if (out) out.textContent = "Prototype · " + (a.dataset.futureNote || (TL("θα οδηγεί στο ", "will lead to ") + a.dataset.future));
  });

  var UP = D.upcoming("trip"), DONE = D.completed("trip");

  /* ---------- 01 · Hero: the frame opens from the horizon line, the title emerges on either side of it ---------- */
  var hero = document.querySelector(".th");
  if (hero) {
    var tally = hero.querySelector("[data-tally]");
    if (tally) tally.textContent = (UP.length ? pad(UP.length) + (UP.length === 1 ? TL(" επερχόμενο ταξίδι", " upcoming trip") : TL(" επερχόμενα ταξίδια", " upcoming trips")) : TL("Νέα ταξίδια σύντομα", "New trips coming soon")) +
      (DONE.length ? " · " + pad(DONE.length) + (DONE.length === 1 ? TL(" ολοκληρωμένο", " past trip") : TL(" ολοκληρωμένα", " past trips")) : "");
    var img = hero.querySelector("img"), go = function () { requestAnimationFrame(function () { hero.classList.add("is-ready"); }); };
    if (img && !img.complete) { img.addEventListener("load", go); img.addEventListener("error", go); setTimeout(go, 1600); } else go();
    /* a short, light parallax while the hero is on screen (no pin, no hijack) */
    if (!RM) {
      var media = hero.querySelector(".th__media"), q = false;
      var par = function () { q = false; var y = window.scrollY, h = hero.offsetHeight; if (y < h) media.style.setProperty("--py", (y * 0.18).toFixed(1) + "px"); };
      window.addEventListener("scroll", function () { if (!q) { q = true; requestAnimationFrame(par); } }, { passive: true });
    }
    hero.querySelectorAll("[data-scroll-to]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var t = document.getElementById(a.dataset.scrollTo); if (!t) return;
        ev.preventDefault();
        t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
        setTimeout(function () { t.focus({ preventScroll: true }); }, RM ? 0 : 700);
        if (history.replaceState) history.replaceState(null, "", "#" + t.id);
      });
    });
  }

  /* ---------- 02 · Upcoming Journeys: 0 / 1 / 2 / 3+ compositions, nearest start first ---------- */
  var upBox = document.querySelector("[data-upcoming-list]");
  if (upBox) {
    upBox.setAttribute("data-dyn", "");
    var facts = function (x) {
      return '<dl class="tu-facts"><div><dt class="meta">' + TL("Ημερομηνίες", "Dates") + '</dt><dd>' + esc(D.range(x)) + '</dd></div><div><dt class="meta">' + TL("Διάρκεια", "Duration") + '</dt><dd>' + esc(D.duration(x)) + "</dd></div></dl>";
    };
    var kicker = function (x, i) {
      var av = D.availability(x), st = D.state(x);
      return '<p class="tu-kicker meta"><span class="tu-no">' + pad(i + 1) + "</span><span>" + esc(D.stateLabel(x)) + "</span>" +
        (av && st !== "postponed" ? '<span class="tu-avail">' + esc(av) + "</span>" : "") + "</p>";
    };
    var where = function (x) {
      var locs = (x.locations || []).map(function (l) { return l.name; }).filter(function (n) { return n && n !== x.place; });
      return esc(x.place) + (locs.length ? " · " + esc(locs.join(" · ")) : "");
    };
    var piece = function (x, i, kind) {
      var s = D.short(x), e = D.short({ start: D.endOf(x) });
      return '<article class="tu-' + kind + '" data-trip="' + esc(x.slug) + '">' +
        '<a class="tu-media' + (x.image.indexOf("/") < 0 ? " ph" : "") + '" ' + fut(x, "upcoming") + ' tabindex="-1" aria-hidden="true"><span class="tu-media__in"><img ' + srcset(x.image) + ' sizes="' + (kind === "feat" ? "(min-width: 900px) 62vw, 100vw" : "(min-width: 900px) 46vw, 100vw") + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="tu-stamp" aria-hidden="true"><b>' + s.d + (x.start !== D.endOf(x) ? "–" + e.d : "") + "</b><span>" + s.m + (e.m !== s.m ? "–" + e.m : "") + " " + e.y + "</span></span></a>" +
        '<div class="tu-info">' + kicker(x, i) +
        '<h3 class="tu-title"><a ' + fut(x, "upcoming") + ">" + esc(x.title) + "</a></h3>" +
        '<p class="tu-place">' + where(x) + "</p>" + facts(x) +
        (x.summary ? '<p class="tu-story">' + esc(x.summary) + "</p>" : "") +
        '<div class="tu-actions"><a class="btn tu-cta" ' + fut(x, "upcoming", true) + '><span>' + TL("Δήλωσε ενδιαφέρον", "Register interest") + '</span><span class="btn__dot" aria-hidden="true"></span></a>' +
        '<a class="tline" ' + fut(x, "upcoming") + ">" + TL("Δες περισσότερα", "Discover more") + ARROW + "</a></div></div></article>";
    };
    var row = function (x, i) {
      var s = D.short(x), av = D.availability(x);
      return '<li class="tu-row" data-trip="' + esc(x.slug) + '"><a class="tu-row__a" ' + fut(x, "upcoming") + ">" +
        '<span class="tu-row__date"><b>' + s.d + "</b><span>" + s.m + " " + s.y + "</span></span>" +
        '<span class="tu-row__main"><span class="tu-row__title">' + esc(x.title) + '</span><span class="tu-row__meta meta">' + esc(x.place) + " · " + esc(D.duration(x)) +
        (D.state(x) !== "upcoming" ? " · " + esc(D.stateLabel(x)) : "") + (av ? " · " + esc(av) : "") + "</span></span>" +
        '<span class="tu-row__thumb"><img src="' + M + x.image + '-800.webp" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="tu-row__go" aria-hidden="true">' + ARROW + '</span><span class="sr-only"> · ' + TL("Δες περισσότερα", "Discover more") + '</span></a></li>';
    };
    var n = UP.length, html;
    upBox.className = "tu-body tu-body--" + (n > 2 ? "many" : n);
    if (!n) {
      html = '<div class="tu-empty"><span class="tu-empty__line" aria-hidden="true"><i></i></span>' +
        '<p class="tu-empty__title">' + TL("Τα επόμενα ταξίδια ανακοινώνονται σύντομα.", "Our next trips will be announced soon.") + '</p>' +
        '<p class="tu-empty__copy">' + TL("Θέλεις να μάθεις πρώτος πού θα ταξιδέψουμε; Επικοινώνησε μαζί μας.", "Want to be the first to hear where we’re heading? Get in touch.") + '</p>' +
        '<a class="btn" ' + D.contactAttrs(null, "?type=trip&experience=future") + '><span>' + TL("Επικοινώνησε μαζί μας", "Get in touch") + '</span><span class="btn__dot" aria-hidden="true"></span></a></div>';
    } else if (n === 2) {
      html = piece(UP[0], 0, "card") + piece(UP[1], 1, "card");
    } else {
      html = piece(UP[0], 0, "feat");
      if (n > 2) {
        html += '<div class="tu-coll"><p class="tu-coll__h meta">' + TL("Και στη συνέχεια", "And after that") + '</p><ol class="tu-rows" data-rows>' +
          UP.slice(1).map(function (x, i) { return row(x, i + 1); }).join("") + "</ol>" +
          '<button type="button" class="tline tu-more" data-up-more hidden></button></div>';
      }
    }
    upBox.innerHTML = html;
    /* many trips: the collection stays a controlled length, more on request */
    var rows = upBox.querySelectorAll(".tu-row"), more = upBox.querySelector("[data-up-more]"), PAGE = 4, shown = PAGE;
    var page = function () {
      rows.forEach(function (r, i) { r.hidden = i >= shown; });
      if (more) { var left = rows.length - shown; more.hidden = left <= 0; more.innerHTML = TL("Περισσότερα ταξίδια (", "More trips (") + left + ")" + ARROW; }
    };
    if (more) more.addEventListener("click", function () {
      var first = shown; shown += PAGE; page();
      var f = rows[first] && rows[first].querySelector("a"); if (f) f.focus();
    });
    page();
    onceIn(upBox.querySelectorAll(".tu-feat, .tu-card, .tu-coll, .tu-empty"), 0.18);
  }

  /* ---------- 03 · The World of Along: custom cartography, pins from the shared data ---------- */
  var mapRoot = document.querySelector("[data-map-root]");
  var startMap = function () {
    var W = window.ALONG_WORLD;
    if (!mapRoot || !W) return;
    var map = mapRoot.querySelector("[data-map]"), svg = mapRoot.querySelector("[data-map-svg]"), pinsBox = mapRoot.querySelector("[data-map-pins]");
    var card = mapRoot.querySelector("[data-map-card]"), list = mapRoot.querySelector("[data-map-list]");
    card.setAttribute("data-dyn", ""); list.setAttribute("data-dyn", "");
    var NS = "http://www.w3.org/2000/svg";
    var trips = UP.concat(DONE);
    /* Equal Earth (same constants as the generated cartography) */
    var proj = function (lon, lat) {
      var A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, Mm = Math.sqrt(3) / 2;
      var lam = lon * Math.PI / 180, l = Math.asin(Mm * Math.sin(lat * Math.PI / 180)), l2 = l * l, l6 = l2 * l2 * l2;
      var x = lam * Math.cos(l) / (Mm * (A1 + 3 * A2 * l2 + l6 * (7 * A3 + 9 * A4 * l2))), y = l * (A1 + A2 * l2 + l6 * (A3 + A4 * l2));
      return [W.tx + W.k * x, W.ty - W.k * y];
    };
    /* pins: one per place; several trips at the same place share one pin */
    var places = {}, order = [];
    trips.forEach(function (x) {
      (x.locations || []).forEach(function (l) {
        if (typeof l.lat !== "number" || typeof l.lon !== "number") return;
        var key = l.lat.toFixed(1) + "," + l.lon.toFixed(1);
        if (!places[key]) { places[key] = { key: key, name: l.name, p: proj(l.lon, l.lat), trips: [] }; order.push(key); }
        if (places[key].trips.indexOf(x) < 0) places[key].trips.push(x);
      });
    });
    var kindOf = function (x) { return D.state(x) === "completed" ? "done" : "up"; };
    var placeKind = function (pl) { return pl.trips.some(function (x) { return kindOf(x) === "up"; }) ? "up" : "done"; };
    var pointsOf = function (x) { return (x.locations || []).filter(function (l) { return typeof l.lat === "number"; }).map(function (l) { return places[l.lat.toFixed(1) + "," + l.lon.toFixed(1)]; }); };

    /* cartography */
    var g = document.createElementNS(NS, "g"); g.setAttribute("class", "tw-cam");
    var add = function (cls, d) { var p = document.createElementNS(NS, "path"); p.setAttribute("class", cls); p.setAttribute("d", d); p.setAttribute("vector-effect", "non-scaling-stroke"); g.appendChild(p); return p; };
    add("tw-sphere", W.sphere); add("tw-grat", W.grat); add("tw-land", W.land); add("tw-borders", W.borders);
    /* trips with more than one place: a soft Shared Path between their own places (not a route) */
    var links = {};
    trips.forEach(function (x) {
      var pts = pointsOf(x); if (pts.length < 2) return;
      var d = "M" + pts[0].p[0].toFixed(2) + "," + pts[0].p[1].toFixed(2);
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1].p, b = pts[i].p, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], k = 0.28;
        d += " Q" + (mx - dy * k).toFixed(2) + "," + (my + dx * k).toFixed(2) + " " + b[0].toFixed(2) + "," + b[1].toFixed(2);
      }
      links[x.slug] = add("tw-link tw-link--" + kindOf(x), d);
    });
    if (Object.keys(links).length) { var lg = mapRoot.querySelector("[data-legend-path]"); if (lg) lg.hidden = false; }
    svg.appendChild(g);

    pinsBox.innerHTML = order.map(function (k) {
      var pl = places[k], kind = placeKind(pl), n = pl.trips.length;
      var label = pl.name + ": " + pl.trips.map(function (x) { return x.title + " (" + D.stateLabel(x) + ", " + D.month(x) + ")"; }).join("· ");
      return '<button type="button" class="tw-pin tw-pin--' + kind + '" data-place="' + esc(k) + '" aria-label="' + esc(label) + '">' +
        '<i class="tw-pin__mark" aria-hidden="true"></i><b class="tw-pin__n" aria-hidden="true"></b>' +
        '<span class="tw-pin__label" aria-hidden="true">' + esc(pl.name) + "</span></button>";
    }).join("");
    var pins = [].slice.call(pinsBox.querySelectorAll(".tw-pin"));

    /* camera: centre (cx, cy) in map units, z = px per unit */
    var size = { w: 1, h: 1 }, cam = { cx: 500, cy: 230, z: 1 }, anim = 0;
    var zWorld = function () { return Math.min(size.w / 1000, size.h / 430); };
    var zMax = function () { return zWorld() * 22; };
    var clampCam = function (c) {
      c.z = Math.max(zWorld(), Math.min(zMax(), c.z));
      var hw = size.w / 2 / c.z, hh = size.h / 2 / c.z;
      c.cx = hw * 2 >= 1000 ? 500 : Math.max(hw, Math.min(1000 - hw, c.cx));
      c.cy = hh * 2 >= 440 ? 225 : Math.max(hh, Math.min(450 - hh, c.cy));
      return c;
    };
    var fitTo = function (pts, minSpan) {
      if (!pts.length) return clampCam({ cx: 500, cy: 225, z: zWorld() });
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      var sx = Math.max(x1 - x0, minSpan), sy = Math.max(y1 - y0, minSpan * 0.6);
      return clampCam({ cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, z: Math.min(size.w / (sx * 1.7), size.h / (sy * 1.9)) });
    };
    /* year filter: the map and the list show one year at a time (never a long scroll of past trips) */
    var years = trips.map(function (x) { return x.start.slice(0, 4); }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort().reverse();
    var yr = UP.length ? UP[0].start.slice(0, 4) : years[0];
    var inYear = function (x) { return !yr || x.start.slice(0, 4) === yr; };
    var ctxOf = function (pl) { return { trips: pl.trips.filter(inYear) }; };
    var everyPt = function () { return order.map(function (k) { return places[k].p; }); };
    var allPts = function () { return order.filter(function (k) { return places[k].trips.some(inYear); }).map(function (k) { return places[k].p; }); };
    var draw = function () {
      var tx = size.w / 2 - cam.cx * cam.z, ty = size.h / 2 - cam.cy * cam.z;
      g.setAttribute("transform", "translate(" + tx.toFixed(2) + " " + ty.toFixed(2) + ") scale(" + cam.z.toFixed(4) + ")");
      pins.forEach(function (b) {
        var p = places[b.dataset.place].p, x = p[0] * cam.z + tx, y = p[1] * cam.z + ty;
        b.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
        b.classList.toggle("is-off", b.hidden || x < -20 || y < -20 || x > size.w + 20 || y > size.h + 20);
      });
      map.classList.toggle("is-world", cam.z <= zWorld() * 1.05);
    };
    var flyTo = function (to, ms) {
      cancelAnimationFrame(anim); to = clampCam(to);
      if (RM || !ms) { cam = to; draw(); return; }
      var from = { cx: cam.cx, cy: cam.cy, z: cam.z }, t0 = performance.now();
      var step = function (t) {
        var k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        cam = { cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e, z: Math.exp(Math.log(from.z) + (Math.log(to.z) - Math.log(from.z)) * e) };
        draw(); if (k < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    var measure = function () {
      var r = map.getBoundingClientRect(); size = { w: Math.max(1, r.width), h: Math.max(1, r.height) };
      svg.setAttribute("viewBox", "0 0 " + size.w.toFixed(0) + " " + size.h.toFixed(0));
    };

    /* destination list: the full alternative to the map (keyboard, screen readers, no-hover) */
    var group = function (label, arr) {
      if (!arr.length) return "";
      return '<p class="tw-list__h meta">' + label + '</p><ul class="tw-list__ul">' + arr.map(function (x) {
        var noPt = !pointsOf(x).length;
        return '<li><button type="button" class="tw-dest tw-dest--' + kindOf(x) + '" data-slug="' + esc(x.slug) + '" aria-pressed="false">' +
          '<i class="tw-key tw-key--' + kindOf(x) + '" aria-hidden="true"></i><span class="tw-dest__t">' + esc(x.title) + '</span><span class="tw-dest__m meta">' + esc(D.month(x)) +
          (noPt ? TL(" · χωρίς σημείο στον χάρτη", " · not on the map") : "") + "</span></button></li>";
      }).join("") + "</ul>";
    };
    list.innerHTML = trips.length ? '<div class="tw-years" role="group" aria-label="' + TL("Προορισμοί ανά έτος", "Destinations by year") + '">' + years.map(function (y) {
        return '<button type="button" class="tw-year" data-yr="' + y + '" aria-pressed="false">' + y + "</button>"; }).join("") + '</div><div class="tw-list__in" data-year-list aria-live="polite"></div>' : "";
    var yList = list.querySelector("[data-year-list]");
    var yBar = list.querySelector(".tw-years"); if (yBar && years.length < 2) yBar.hidden = true;
    var dests = [];
    var renderYear = function () {
      list.querySelectorAll("[data-yr]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.yr === yr ? "true" : "false"); });
      if (yList) yList.innerHTML = group(TL("Επερχόμενα", "Upcoming"), UP.filter(inYear)) + group(TL("Ολοκληρωμένα", "Completed"), DONE.filter(inYear));
      dests = [].slice.call(list.querySelectorAll(".tw-dest"));
      pins.forEach(function (b) {
        var all = places[b.dataset.place].trips, t = all.filter(inYear), dim = !t.length;
        if (dim) t = all;
        var up = t.some(function (x) { return kindOf(x) === "up"; });
        b.classList.toggle("is-dim", dim);
        b.classList.toggle("tw-pin--up", up); b.classList.toggle("tw-pin--done", !up);
        b.querySelector(".tw-pin__n").textContent = !dim && t.length > 1 ? t.length : "";
        b.setAttribute("aria-label", places[b.dataset.place].name + ": " + t.map(function (x) { return x.title + " (" + D.stateLabel(x) + ", " + D.month(x) + ")"; }).join(" · "));
      });
      var anyLink = false;
      Object.keys(links).forEach(function (s) { var x = trips.filter(function (t) { return t.slug === s; })[0], on = !!(x && inYear(x)); anyLink = anyLink || on; links[s].classList.toggle("is-dim", !on); });
      var lgp = mapRoot.querySelector("[data-legend-path]"); if (lgp) lgp.hidden = !anyLink;
    };

    /* preview card: the photo opens from the horizon line, like the hero */
    var cur = null, placeCtx = null;
    card.innerHTML = '<button type="button" class="tw-card__x" data-card-x aria-label="' + TL("Κλείσιμο προεπισκόπησης", "Close preview") + '"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.5"/></svg></button><div class="tw-card__media ph"><div class="tw-card__layer"><img alt="" decoding="async"></div><div class="tw-card__layer"><img alt="" decoding="async"></div></div><div class="tw-card__body" data-card-body></div>';
    var layers = card.querySelectorAll(".tw-card__layer"), li = 0, body = card.querySelector("[data-card-body]");
    var showCard = function (x) {
      var L = layers[li = 1 - li], O = layers[1 - li], im = L.querySelector("img");
      im.src = M + x.image + "-800.webp"; im.srcset = M + x.image + "-800.webp 800w, " + M + x.image + "-1600.webp 1600w"; im.sizes = "(min-width: 900px) 30vw, 100vw";
      L.parentNode.classList.toggle("ph", x.image.indexOf("/") < 0); // curated media lives in subfolders; root-level files are the old placeholders
      L.classList.remove("is-on"); void L.offsetWidth; L.classList.add("is-on"); L.style.zIndex = 2; O.style.zIndex = 1;
      setTimeout(function () { if (L.classList.contains("is-on")) O.classList.remove("is-on"); }, RM ? 0 : 750);
      var pts = pointsOf(x), at = placeCtx && placeCtx.trips.length > 1 ? placeCtx : null, idx = at ? at.trips.indexOf(x) : -1;
      body.innerHTML = '<p class="tw-card__state meta"><i class="tw-key tw-key--' + kindOf(x) + '" aria-hidden="true"></i>' + esc(D.stateLabel(x)) +
        (pts.length > 1 ? " · " + pts.length + TL(" τοποθεσίες", " locations") : "") + (D.availability(x) && kindOf(x) === "up" ? " · " + esc(D.availability(x)) : "") + "</p>" +
        '<h3 class="tw-card__title">' + esc(x.title) + "</h3>" +
        '<p class="tw-card__meta">' + esc(x.place) + " · " + esc(D.range(x)) + " · " + esc(D.duration(x)) + "</p>" +
        '<div class="tw-card__foot"><a class="tline" ' + fut(x, "world") + ">" + TL("Δες το ταξίδι", "View the trip") + ARROW + "</a>" +
        (at ? '<span class="tw-card__nav"><button type="button" data-step="-1" aria-label="' + TL("Προηγούμενο ταξίδι σε αυτό το σημείο", "Previous trip at this point") + '">‹</button><span class="meta">' + (idx + 1) + " / " + at.trips.length + '</span><button type="button" data-step="1" aria-label="' + TL("Επόμενο ταξίδι σε αυτό το σημείο", "Next trip at this point") + '">›</button></span>' : "") + "</div>";
    };
    var closeCard = function (focusBack) {
      if (card.hidden) return;
      card.classList.remove("is-open"); cur = null; placeCtx = null;
      pins.forEach(function (b) { b.classList.remove("is-sel", "lab-up", "lab-dn"); b.setAttribute("aria-pressed", "false"); });
      list.querySelectorAll(".tw-dest").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      Object.keys(links).forEach(function (s) { links[s].classList.remove("is-sel"); });
      setTimeout(function () { if (!card.classList.contains("is-open")) card.hidden = true; }, RM ? 0 : 380);
      if (focusBack && lastTrigger) lastTrigger.focus();
    };
    var lastTrigger = null;
    mapRoot.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCard(true); });
    card.addEventListener("click", function (e) {
      if (e.target.closest("[data-card-x]")) { closeCard(true); return; }
      var b = e.target.closest("[data-step]"); if (!b || !placeCtx) return;
      var t = placeCtx.trips, i = (t.indexOf(cur) + +b.dataset.step + t.length) % t.length;
      select(t[i], { keepPlace: true, pan: false });
    });

    var select = function (x, o) {
      o = o || {};
      if (!o.keepPlace) placeCtx = o.place || null;
      cur = x; card.hidden = false; showCard(x); requestAnimationFrame(function () { card.classList.add("is-open"); });
      var pts = pointsOf(x);
      var top = pts.slice().sort(function (a, b) { return a.p[1] - b.p[1]; })[0];
      pins.forEach(function (b) {
        var pl = places[b.dataset.place], on = pts.indexOf(pl) >= 0;
        b.classList.toggle("is-sel", on); b.setAttribute("aria-pressed", on ? "true" : "false");
        b.classList.toggle("lab-up", on && pts.length > 1 && pl === top); b.classList.toggle("lab-dn", on && pts.length > 1 && pl !== top);
      });
      list.querySelectorAll(".tw-dest").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.slug === x.slug ? "true" : "false"); });
      Object.keys(links).forEach(function (s) { links[s].classList.toggle("is-sel", s === x.slug); });
      if (o.pan !== false && pts.length) {
        var f = fitTo(pts.map(function (p) { return p.p; }), 60);
        flyTo({ cx: f.cx, cy: f.cy, z: Math.max(Math.min(cam.z, f.z), Math.min(f.z, zWorld() * 5)) }, 1000);
      }
    };
    pins.forEach(function (b) {
      b.addEventListener("click", function () {
        lastTrigger = b; var pl = places[b.dataset.place], c = ctxOf(pl);
        /* a faint dot from another year: switch to that year first */
        if (!c.trips.length) { var last = pl.trips.slice().sort(function (a, z) { return a.start < z.start ? 1 : -1; })[0]; yr = last.start.slice(0, 4); renderYear(); c = ctxOf(pl); }
        if (c.trips[0]) select(c.trips[0], { place: c });
      });
    });
    list.addEventListener("click", function (e) {
      var y = e.target.closest("[data-yr]");
      if (y) { if (y.dataset.yr === yr) return; yr = y.dataset.yr; closeCard(false); renderYear();
        /* move only if some of the year's dots are outside the view */
        if (pins.some(function (b) { return !b.classList.contains("is-dim") && b.classList.contains("is-off"); })) flyTo(fitTo(allPts(), 90), 1100);
        return; }
      var b = e.target.closest(".tw-dest"); if (!b) return;
      lastTrigger = b; var x = trips.filter(function (t) { return t.slug === b.dataset.slug; })[0]; if (x) select(x);
    });
    mapRoot.querySelectorAll("[data-zoom]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.dataset.zoom;
        if (m === "in") flyTo({ cx: cam.cx, cy: cam.cy, z: cam.z * 1.8 }, 600);
        else if (m === "out") flyTo({ cx: cam.cx, cy: cam.cy, z: cam.z / 1.8 }, 600);
        else if (m === "world") flyTo({ cx: 500, cy: 225, z: zWorld() }, 1100);
        else flyTo(fitTo(everyPt(), 90), 1100);
      });
    });
    /* drag to pan (vertical page scroll stays native on touch: touch-action: pan-y) */
    var drag = null;
    map.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      drag = { x: e.clientX, y: e.clientY, cx: cam.cx, cy: cam.cy, moved: false }; cancelAnimationFrame(anim);
      try { map.setPointerCapture(e.pointerId); } catch (_) {}
    });
    map.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.pointerType === "touch" ? 0 : e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) { drag.moved = true; map.classList.add("is-drag"); }
      cam = clampCam({ cx: drag.cx - dx / cam.z, cy: drag.cy - dy / cam.z, z: cam.z }); draw();
    });
    var end = function () { drag = null; map.classList.remove("is-drag"); };
    map.addEventListener("pointerup", end); map.addEventListener("pointercancel", end);

    var boot = function () {
      renderYear(); measure(); cam = fitTo(everyPt(), 90); draw();
    };
    boot();
    var rt = 0;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { var c = { cx: cam.cx, cy: cam.cy }; measure(); cam = fitTo(everyPt(), 90); draw(); }, 150); });
    onceIn([mapRoot], 0.15);
    if (!trips.length) mapRoot.classList.add("is-empty");
  };
  if (window.ALONG_WORLD) startMap(); else window.addEventListener("load", startMap);

  /* ---------- 04 · Journeys we've shared: editorial preview index, year filter, load more ---------- */
  var done = document.querySelector("[data-done-list]");
  if (done) {
    var sec = done.closest("section");
    if (!DONE.length) { sec.hidden = true; }
    else {
      done.setAttribute("data-dyn", "");
      done.innerHTML = DONE.map(function (x, i) {
        var y = D.endOf(x).slice(0, 4), cat = x.storyCategory || "";
        return '<li class="tc-row" data-year="' + y + '"><a class="tc-row__a" ' + fut(x, "shared") + ' data-img="' + esc(x.storyImage || x.image) + '" data-cap="' + esc(x.place + " · " + D.month(x)) + '" data-title="' + esc(x.title) + '">' +
          '<span class="tc-row__no meta">' + pad(i + 1) + "</span>" +
          '<span class="tc-row__thumb" aria-hidden="true"><img src="' + M + (x.storyImage || x.image) + '-800.webp" alt="" loading="lazy" decoding="async"></span>' +
          '<span class="tc-row__name">' + esc(x.title) + "</span>" +
          '<span class="tc-row__meta meta"><span>' + esc(D.month(x)) + "</span><span>" + esc(D.duration(x)) + "</span>" + (cat ? "<span>" + esc(cat) + "</span>" : "") + "</span>" +
          '<span class="tc-row__go" aria-hidden="true">' + ARROW + "</span></a></li>";
      }).join("");
      var rowsD = [].slice.call(done.querySelectorAll(".tc-row")), moreBox = sec.querySelector("[data-done-more]"), moreB = sec.querySelector("[data-more]");
      var PAGE_D = 6, shownD = PAGE_D, year = "all";
      var apply = function () {
        var vis = rowsD.filter(function (r) { return year === "all" || r.dataset.year === year; });
        rowsD.forEach(function (r) { r.hidden = true; });
        vis.forEach(function (r, i) { r.hidden = i >= shownD; });
        var left = vis.length - shownD;
        moreBox.hidden = left <= 0;
        if (left > 0) moreB.innerHTML = TL("Περισσότερα ταξίδια (", "More trips (") + left + ")" + ARROW;
      };
      moreB.addEventListener("click", function () {
        var vis = rowsD.filter(function (r) { return !r.hidden; }), next = vis.length;
        shownD += PAGE_D; apply();
        var all = rowsD.filter(function (r) { return !r.hidden; }); if (all[next]) all[next].querySelector("a").focus();
      });
      var years = DONE.map(function (x) { return D.endOf(x).slice(0, 4); }).filter(function (v, i, a) { return a.indexOf(v) === i; });
      var yBox = sec.querySelector("[data-years]");
      /* an editorial year index, only once the archive spans three years or more */
      if (years.length > 2 && yBox) {
        yBox.hidden = false;
        var cnt = function (y) { return DONE.filter(function (x) { return y === "all" || D.endOf(x).slice(0, 4) === y; }).length; };
        yBox.innerHTML = '<span class="tc-years__k meta">' + TL("Αρχείο", "Archive") + '</span>' + ["all"].concat(years).map(function (y) {
          return '<button type="button" class="tc-year" data-y="' + y + '" aria-pressed="' + (y === "all") + '">' + (y === "all" ? TL("Όλα", "All") : y) + '<sup class="tc-year__n">' + cnt(y) + "</sup></button>"; }).join("");
        yBox.addEventListener("click", function (e) {
          var b = e.target.closest("[data-y]"); if (!b) return;
          year = b.dataset.y; shownD = PAGE_D;
          yBox.querySelectorAll("[data-y]").forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
          apply(); hidePrev();
        });
      }
      apply();

      /* reserved preview column (fine pointer, wide screens): the photo opens from the horizon line */
      var prev = sec.querySelector("[data-done-preview]"), pl = prev.querySelectorAll("[data-layer]"), pi = 0, pt = 0;
      var cMeta = prev.querySelector("[data-cap-meta]"), cTitle = prev.querySelector("[data-cap-title]");
      var canHover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1100px)");
      /* each switch gets a token: a late image decode or a pending cleanup from an earlier hover can never
         hide the current photo or reveal a stale one (fast A → B → A moves used to leave the wrong image) */
      var tok = 0, ct = 0, warmed = false;
      var warm = function () { if (warmed) return; warmed = true; rowsD.forEach(function (r) { var i = new Image(); i.src = M + r.querySelector("a").dataset.img + "-800.webp"; }); };
      var showPrev = function (a) {
        if (!canHover.matches) return;
        clearTimeout(pt);
        var key = a.dataset.img + a.dataset.title;
        if (prev.dataset.cur === key) return;
        prev.dataset.cur = key;
        var my = ++tok; clearTimeout(ct);
        var L = pl[pi = 1 - pi], O = pl[1 - pi], im = L.querySelector("img");
        L.classList.remove("is-on"); L.style.zIndex = 2; O.style.zIndex = 1;
        im.src = M + a.dataset.img + "-800.webp";
        var reveal = function () {
          if (my !== tok) return;
          void L.offsetWidth; L.classList.add("is-on");
          ct = setTimeout(function () { if (my === tok) O.classList.remove("is-on"); }, 850);
        };
        if (im.decode) im.decode().then(reveal, reveal); else reveal();
        cMeta.textContent = a.dataset.cap; cTitle.textContent = a.dataset.title;
        prev.classList.add("is-active"); done.classList.add("is-peek");
        rowsD.forEach(function (r) { r.classList.toggle("is-cur", r.contains(a)); });
      };
      var hidePrev = function () {
        clearTimeout(pt);
        pt = setTimeout(function () {
          tok++; clearTimeout(ct);
          prev.classList.remove("is-active"); done.classList.remove("is-peek"); prev.dataset.cur = "";
          pl.forEach(function (l) { l.classList.remove("is-on"); }); rowsD.forEach(function (r) { r.classList.remove("is-cur"); });
          cMeta.textContent = TL("Αρχείο ταξιδιών", "Trip archive"); cTitle.textContent = TL("διάλεξε έναν προορισμό", "choose a destination");
        }, 220);
      };
      done.addEventListener("mouseenter", warm);
      done.addEventListener("mouseover", function (e) { var a = e.target.closest(".tc-row__a"); if (a) showPrev(a); });
      done.addEventListener("mouseleave", hidePrev);
      done.addEventListener("focusin", function (e) { var a = e.target.closest(".tc-row__a"); if (a) showPrev(a); });
      done.addEventListener("focusout", function (e) { if (!done.contains(e.relatedTarget)) hidePrev(); });
      onceIn(rowsD, 0.2);
    }
  }

  /* ---------- 05 · Closing: the Shared Path draws itself, once ---------- */
  onceIn([document.querySelector(".tn")], 0.25);
})();
