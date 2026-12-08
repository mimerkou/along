/* along. — /events/ · Beyond the Everyday (Stage 07.1)
   Everything listed here comes from the shared experiences (shared/experiences.js via shared/along-data.js), type "event",
   with the same lifecycle as the trips: Upcoming shows upcoming / ongoing / postponed (nearest first), the archive shows
   completed (latest first), cancelled and unpublished never show. Static markup is the no-JS fallback.
   QA aids (never used by the live page): ?asof=YYYY-MM-DD previews the lifecycle on a date;
   ?up=N and ?done=N replace the events with N clearly labelled test entries, to check the 0 / 1 / 2 / 3+ compositions. */
(function () {
  "use strict";
  var D = window.AlongData, A = window.Along || { rm: false, onScene: function () {}, range: function () { return 1; }, easeOut: function (t) { return t; } };
  if (!D) return;
  var RM = A.rm || document.documentElement.classList.contains("rm");
  var M = "/shared/media/";
  var ARROW = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  /* Stage 12.2 · one script for /events/ and /en/events/: TL(greek, english) by the URL language; data comes localised from AlongData */
  var EN = D.lang === "en", TL = function (el, en) { return EN ? en : el; };
  var NOTE_EVENT = TL("Η σελίδα της δράσης θα προστεθεί σε επόμενη φάση.", "The event page is coming in a later phase.");
  var MON_S = EN ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] : ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μάι", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"];
  var q = location.search;
  var ASOF = (q.match(/[?&]asof=(\d{4}-\d{2}-\d{2})/) || [])[1] || undefined;

  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* single event pages are not built yet (page: false): links keep the preview-navigation policy */
  function fut(x, hash) {
    if (x.page) return 'href="' + esc(x.url) + '"';
    return 'href="#' + hash + '" data-future="' + esc(x.url) + '" data-future-note="' + NOTE_EVENT + '"';
  }
  function onceIn(els, th) {
    els = [].slice.call(els).filter(Boolean);
    if (RM || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: th || 0.2, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-dyn] [data-future]");
    if (!a) return;
    ev.preventDefault();
    var sec = a.closest("section[id]"), out = sec && sec.querySelector("[data-future-out]");
    if (out) out.textContent = "Prototype · " + (a.dataset.futureNote || (TL("θα οδηγεί στο ", "will lead to ") + a.dataset.future));
  });

  /* ---------- data ---------- */
  var UP = D.upcoming("event", ASOF), DONE = D.completed("event", ASOF);
  (function fixtures() {
    var up = q.match(/[?&]up=(\d+)/), done = q.match(/[?&]done=(\d+)/);
    if (!up && !done) return;
    var IMG = ["events/friends-trail", "events/beach-walk", "events/terrace-yoga", "events/olive-table", "events/long-table", "events/hero-leap"];
    var iso = function (d) { return d.toISOString().slice(0, 10); };
    var mk = function (i, s, len, state) {
      var a = new Date(s), b = new Date(s); b.setDate(b.getDate() + len);
      return { id: "test-" + state + i, type: "event", status: "publish", page: false, test: true, slug: "test-" + i, url: (EN ? "/en" : "") + "/events/test-" + i + "/",
        title: TL("δοκιμαστική δράση ", "test event ") + (i + 1), place: TL("Τοποθεσία", "Location"), region: "Test", start: iso(a), end: iso(b),
        startTime: len ? null : "09:30", endTime: len ? null : "16:00", availability: i === 1 ? "few" : null,
        statusOverride: state === "up" && i === 2 ? "postponed" : null, image: IMG[i % IMG.length], mediaKind: "test",
        summary: TL("Δοκιμαστικό περιεχόμενο για τον έλεγχο της σύνθεσης. Δεν είναι πραγματική δράση.", "Test content for checking the layout. Not a real event.") };
    };
    if (up) { UP = []; for (var i = 0; i < +up[1]; i++) { var d = new Date(); d.setDate(d.getDate() + 18 + i * 23); UP.push(mk(i, d, i % 2, "up")); } }
    if (done) { DONE = []; for (var j = 0; j < +done[1]; j++) { var e = new Date(); e.setDate(e.getDate() - 30 - j * 75); DONE.push(mk(j, e, j % 3 ? 1 : 0, "done")); } }
  })();

  /* ---------- 01 · Hero · The Leap ---------- */
  var hero = document.querySelector(".eh");
  if (hero) {
    var dot = hero.querySelector("[data-eh-dot]"), svg = hero.querySelector("[data-eh-arc]");
    var trail = svg.querySelector("[data-eh-trail]"), hop = svg.querySelector("[data-eh-hop]");
    var leap = hero.querySelector(".eh__ph--leap");
    if (!RM) hero.classList.add("is-hop");
    var ready = false, go = function () { if (ready) return; ready = true; requestAnimationFrame(function () { hero.classList.add("is-ready"); }); if (!RM) setTimeout(function () { jump(); }, 1250); };
    var img = leap.querySelector("img");
    if (img && !img.complete) { img.addEventListener("load", go); img.addEventListener("error", go); setTimeout(go, 1400); } else go();

    /* the Dot leaves the jumpers, flies a ballistic arc and lands as the full stop of «καθημερινότητα.» */
    var jump = function () {
      var hr = hero.getBoundingClientRect(), lr = leap.getBoundingClientRect();
      var sx = lr.left - hr.left + lr.width * 0.5, sy = lr.top - hr.top + lr.height * 0.3;
      var t0 = performance.now(), DUR = 1150;
      hop.style.opacity = 1; trail.style.opacity = .9;
      var step = function (now) {
        var t = Math.min(1, (now - t0) / DUR), dr = dot.getBoundingClientRect();
        var ex = dr.left - hr.left + dr.width / 2, ey = dr.top - hr.top + dr.height / 2;
        var cx = (sx + ex) / 2 + (ex - sx) * 0.18, cy = Math.min(sy, ey) - hr.height * 0.32;
        var k = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; /* in-out: rises, hangs, falls */
        var mx = sx + (cx - sx) * k, my = sy + (cy - sy) * k;
        var bx = (1 - k) * (1 - k) * sx + 2 * (1 - k) * k * cx + k * k * ex, by = (1 - k) * (1 - k) * sy + 2 * (1 - k) * k * cy + k * k * ey;
        trail.setAttribute("d", "M" + sx.toFixed(1) + " " + sy.toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + bx.toFixed(1) + " " + by.toFixed(1));
        hop.setAttribute("cx", bx.toFixed(1)); hop.setAttribute("cy", by.toFixed(1)); hop.setAttribute("r", (dr.width / 2).toFixed(1));
        if (t < 1) requestAnimationFrame(step);
        else {
          hero.classList.remove("is-hop"); hop.style.opacity = 0; dot.classList.add("is-land");
          trail.style.transition = "opacity 1.4s ease"; trail.style.opacity = 0;
        }
      };
      requestAnimationFrame(step);
    };

    /* depth: each moment answers the pointer and the scroll at its own distance */
    if (!RM) {
      var figs = [].slice.call(hero.querySelectorAll(".eh__ph")), tx = 0, ty = 0, cx0 = 0, cy0 = 0, raf = 0, sy = 0;
      var paint = function () {
        raf = 0; cx0 += (tx - cx0) * 0.08; cy0 += (ty - cy0) * 0.08;
        hero.style.setProperty("--mx", cx0.toFixed(2)); hero.style.setProperty("--my", cy0.toFixed(2)); hero.style.setProperty("--sy", sy.toFixed(1));
        if (Math.abs(tx - cx0) > .05 || Math.abs(ty - cy0) > .05) raf = requestAnimationFrame(paint);
      };
      var kick = function () { if (!raf) raf = requestAnimationFrame(paint); };
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        hero.addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * -26; ty = ((e.clientY - r.top) / r.height - .5) * -18; kick(); });
        hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
      }
      window.addEventListener("scroll", function () { var y = window.scrollY; if (y < hero.offsetHeight * 1.2) { sy = y * 0.14; kick(); } }, { passive: true });
      figs.forEach(function (f) { f.style.setProperty("--d", f.dataset.depth); });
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

  /* ---------- 02 · Upcoming Experiences: 0 (curated empty state) / 1 (wide pass) / 2 (offset pair) / 3+ (rail, expandable) ---------- */
  var upBox = document.querySelector("[data-ev-upcoming]");
  if (upBox) {
    var n = UP.length;
    var pass = function (x, i, kind) {
      var s = D.short(x), e = D.short({ start: D.endOf(x) }), av = D.availability(x), st = D.state(x, ASOF);
      var days = s.d + (x.start !== D.endOf(x) ? "–" + e.d : ""), mon = s.m + (e.m !== s.m ? "–" + e.m : "") + " " + e.y;
      var place = [x.place, x.region && x.region !== x.place && x.region !== "Test" ? x.region : ""].filter(Boolean).join(" · ");
      var time = D.time(x), dur = D.hours(x) || D.duration(x);
      return '<article class="ep ep--' + kind + '" data-event="' + esc(x.slug) + '">' +
        '<a class="ep__media" ' + fut(x, "upcoming") + ' tabindex="-1" aria-hidden="true"><img src="' + M + x.image + '-800.webp" srcset="' + M + x.image + "-800.webp 800w, " + M + x.image + '-1600.webp 1600w" sizes="' + (kind === "wide" ? "(min-width: 900px) 56vw, 100vw" : "(min-width: 900px) 40vw, 82vw") + '" alt="" loading="lazy" decoding="async"></a>' +
        '<div class="ep__perf" aria-hidden="true"><i></i></div>' +
        '<div class="ep__body"><p class="ep__date" aria-hidden="true"><b>' + days + "</b><span>" + mon + "</span></p>" +
        '<p class="ep__kicker meta">' + (x.test ? '<span class="is-test">Test</span>' : "") + "<span>" + esc(D.stateLabel(x, ASOF)) + "</span>" + (av && st !== "postponed" ? '<span class="is-avail">' + esc(av) + "</span>" : "") + "</p>" +
        '<h3 class="ep__title"><a ' + fut(x, "upcoming") + ">" + esc(x.title) + "</a></h3>" +
        (place ? '<p class="ep__place">' + esc(place) + "</p>" : "") +
        '<dl class="ep__facts"><div><dt class="meta">' + TL("Ημερομηνίες", "Dates") + '</dt><dd>' + esc(D.range(x)) + "</dd></div>" +
        (time ? '<div><dt class="meta">' + TL("Ώρες", "Times") + '</dt><dd>' + esc(time) + "</dd></div>" : "") +
        '<div><dt class="meta">' + TL("Διάρκεια", "Duration") + '</dt><dd>' + esc(dur) + "</dd></div></dl>" +
        (x.summary ? '<p class="ep__copy">' + esc(x.summary) + "</p>" : "") +
        '<a class="tline ep__cta" ' + fut(x, "upcoming") + ">" + TL("Δες περισσότερα", "Discover more") + ARROW + '<span class="sr-only"> · ' + esc(x.title) + "</span></a></div></article>";
    };
    if (n) {
      upBox.setAttribute("data-dyn", "");
      upBox.className = "eu-body eu-body--" + (n > 2 ? "many" : n);
      if (n === 1) upBox.innerHTML = pass(UP[0], 0, "wide");
      else if (n === 2) upBox.innerHTML = pass(UP[0], 0, "tall") + pass(UP[1], 1, "tall");
      else {
        upBox.innerHTML = '<div class="eu-rail" data-rail tabindex="0" role="region" aria-label="' + TL("Επόμενες δράσεις, οριζόντια λίστα", "Upcoming events, horizontal list") + '">' + UP.map(function (x, i) { return pass(x, i, "tall"); }).join("") + "</div>" +
          '<div class="eu-ctrl"><button type="button" class="eu-arrow eu-arrow--prev" data-rail-prev aria-label="' + TL("Προηγούμενες δράσεις", "Previous events") + '">' + ARROW + "</button>" +
          '<button type="button" class="eu-arrow" data-rail-next aria-label="' + TL("Επόμενες δράσεις", "Next events") + '">' + ARROW + "</button>" +
          '<span class="eu-track" aria-hidden="true"><b></b><i></i></span><span class="eu-count meta" data-rail-count aria-hidden="true"></span>' +
          '<button type="button" class="tline eu-all" data-rail-all aria-pressed="false">' + TL("Δες όλες τις δράσεις (", "See all events (") + n + ")" + ARROW + "</button></div>";
        var rail = upBox.querySelector("[data-rail]"), track = upBox.querySelector(".eu-track"), cnt = upBox.querySelector("[data-rail-count]");
        var prevB = upBox.querySelector("[data-rail-prev]"), nextB = upBox.querySelector("[data-rail-next]"), allB = upBox.querySelector("[data-rail-all]");
        var cards = rail.querySelectorAll(".ep");
        var stepW = function () { return cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : rail.clientWidth; };
        var sync = function () {
          var max = rail.scrollWidth - rail.clientWidth, k = max > 0 ? rail.scrollLeft / max : 0, w = track.clientWidth;
          track.style.setProperty("--rx", (k * w).toFixed(1) + "px"); track.style.setProperty("--rw", (k * w).toFixed(1) + "px");
          var first = Math.min(n, Math.round(rail.scrollLeft / stepW()) + 1);
          cnt.textContent = pad(first) + " / " + pad(n);
          prevB.disabled = rail.scrollLeft < 4; nextB.disabled = rail.scrollLeft > max - 4;
        };
        rail.addEventListener("scroll", function () { requestAnimationFrame(sync); }, { passive: true });
        window.addEventListener("resize", sync);
        prevB.addEventListener("click", function () { rail.scrollBy({ left: -stepW(), behavior: RM ? "auto" : "smooth" }); });
        nextB.addEventListener("click", function () { rail.scrollBy({ left: stepW(), behavior: RM ? "auto" : "smooth" }); });
        allB.addEventListener("click", function () {
          var on = !upBox.classList.contains("is-grid");
          upBox.classList.toggle("is-grid", on); allB.setAttribute("aria-pressed", on);
          allB.innerHTML = (on ? TL("Πίσω στη λωρίδα", "Back to the strip") : TL("Δες όλες τις δράσεις (", "See all events (") + n + ")") + ARROW;
          rail.setAttribute("aria-label", on ? TL("Επόμενες δράσεις", "Upcoming events") : TL("Επόμενες δράσεις, οριζόντια λίστα", "Upcoming events, horizontal list"));
          if (!on) sync();
        });
        /* mouse drag (touch and trackpads scroll natively) */
        var down = null;
        rail.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || upBox.classList.contains("is-grid")) return; down = { x: e.clientX, l: rail.scrollLeft, moved: false }; });
        window.addEventListener("pointermove", function (e) {
          if (!down) return; var dx = e.clientX - down.x;
          if (!down.moved && Math.abs(dx) > 6) { down.moved = true; rail.classList.add("is-drag"); }
          if (down.moved) rail.scrollLeft = down.l - dx;
        });
        window.addEventListener("pointerup", function () {
          if (!down) return; var was = down.moved; down = null;
          if (was) { rail.classList.remove("is-drag"); var s = stepW(); rail.scrollTo({ left: Math.round(rail.scrollLeft / s) * s, behavior: RM ? "auto" : "smooth" }); }
        });
        sync();
      }
      onceIn(upBox.querySelectorAll(".ep"), 0.15);
    } else {
      /* empty state: the next six months, the Dot waiting on this one */
      var cal = upBox.querySelector("[data-ev-cal]");
      if (cal) {
        var now = new Date(), m0 = now.getMonth();
        cal.querySelector(".eu-cal__m").innerHTML = [0, 1, 2, 3, 4, 5].map(function (k) { return "<li>" + MON_S[(m0 + k) % 12] + "</li>"; }).join("");
        var cw = function () { cal.style.setProperty("--cw", (cal.querySelector(".eu-cal__m").clientWidth / 6).toFixed(1) + "px"); };
        cw(); window.addEventListener("resize", cw);
      }
      var past = upBox.querySelector("[data-ev-past]");
      if (past) {
        if (!DONE.length) past.remove();
        else past.addEventListener("click", function (ev) {
          var t = document.getElementById("shared"); if (!t) return;
          ev.preventDefault(); t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
          setTimeout(function () { t.focus({ preventScroll: true }); }, RM ? 0 : 700);
        });
      }
      onceIn(upBox.querySelectorAll(".eu-empty"), 0.2);
    }
  }

  /* ---------- 03 · The Along Spirit · The Path Nearby: the Dot walks the Shared Path, resting on the idea in view ---------- */
  var es = document.querySelector("[data-es]");
  if (es) {
    var figsE = [].slice.call(es.querySelectorAll("[data-es-f]")), items = [].slice.call(es.querySelectorAll("[data-es-i]"));
    var idx = es.querySelector(".es__index"), lastOn = -1, qE = false;
    onceIn(figsE, 0.18);
    var paintE = function () {
      qE = false;
      var vh = window.innerHeight, mid = vh * 0.55, c = figsE.map(function (f) { var r = f.getBoundingClientRect(); return r.top + r.height / 2; });
      if (!RM) figsE.forEach(function (f, i) { var off = (c[i] - vh / 2) / vh; if (Math.abs(off) < 1.2) f.querySelector(".es__img img").style.setProperty("--py", (off * -34).toFixed(1) + "px"); });
      if (!idx || !idx.offsetParent) return;
      /* continuous position: between the centres of the two photographs around the reading line */
      var pos = 0;
      if (mid <= c[0]) pos = 0; else if (mid >= c[c.length - 1]) pos = c.length - 1;
      else for (var i = 0; i < c.length - 1; i++) if (mid >= c[i] && mid < c[i + 1]) { pos = i + (mid - c[i]) / (c[i + 1] - c[i]); break; }
      var lo = Math.floor(pos), hi = Math.min(items.length - 1, lo + 1), t = pos - lo;
      var y = function (li) { return li.offsetTop + li.offsetHeight / 2; };
      idx.style.setProperty("--fy", (y(items[lo]) + (y(items[hi]) - y(items[lo])) * (RM ? Math.round(t) : t)).toFixed(1) + "px");
      var on = Math.round(pos);
      if (on !== lastOn) { items.forEach(function (li, k) { li.classList.toggle("is-on", k === on); }); lastOn = on; }
    };
    window.addEventListener("scroll", function () { if (!qE) { qE = true; requestAnimationFrame(paintE); } }, { passive: true });
    window.addEventListener("resize", paintE);
    paintE();
  }

  /* ---------- 04 · Experiences we've shared · The Album: latest first, year filter (>1 year), load more ---------- */
  var doneBox = document.querySelector("[data-ev-done]");
  if (doneBox) {
    var secA = doneBox.closest("section");
    if (!DONE.length) { secA.hidden = true; }
    else {
      doneBox.setAttribute("data-dyn", "");
      var PAGE = 6, shown = PAGE + 1, year = "all";
      var memory = function (x, i, feat) {
        var copyT = feat ? (x.summary || (x.recap && x.recap.text && x.recap.text[0]) || "") : "";
        var partners = (x.partners || []).filter(function (p) { return p && p.name; });
        var src = x.mediaKind === "destination" ? '<span class="em__src meta">' + TL("Εικόνα προορισμού", "Destination image") + '</span>' : x.test ? '<span class="em__src meta">Test</span>' : x.imageCredit ? '<span class="em__src meta">' + esc(x.imageCredit) + "</span>" : "";
        return '<article class="em' + (feat ? " em--feat" : "") + '" data-ey="' + D.endOf(x).slice(0, 4) + '">' +
          '<a class="em__print" ' + fut(x, "shared") + ' tabindex="-1" aria-hidden="true"><span class="em__img"><img src="' + M + x.image + '-800.webp" srcset="' + M + x.image + "-800.webp 800w, " + M + x.image + '-1600.webp 1600w" sizes="' + (feat ? "(min-width: 900px) 46vw, 92vw" : "(min-width: 1100px) 30vw, (min-width: 900px) 46vw, 92vw") + '" alt="" loading="lazy" decoding="async"></span>' + src + "</a>" +
          '<div class="em__text"><p class="em__kicker meta"><span class="em__no">' + pad(i + 1) + "</span><span>" + esc(D.stateLabel(x, ASOF) || TL("Ολοκληρώθηκε", "Completed")) + "</span></p>" +
          '<h3 class="em__title"><a ' + fut(x, "shared") + ">" + esc(x.title) + "</a></h3>" +
          (x.subtitle ? '<p class="em__sub">' + esc(x.subtitle) + "</p>" : "") +
          '<p class="em__meta">' + [x.region || x.place, D.range(x), D.duration(x)].filter(Boolean).map(esc).join(' <i aria-hidden="true">·</i> ') + "</p>" +
          (copyT ? '<p class="em__copy">' + esc(copyT) + "</p>" : "") +
          (feat && partners.length ? '<p class="em__with"><span class="meta">' + TL("Σε συνεργασία με", "In collaboration with") + '</span>' + partners.map(function (p) { return '<span class="em__who"><b>' + esc(p.name) + "</b>" + (p.role ? " <span>· " + esc(p.role) + "</span>" : "") + "</span>"; }).join("") + "</p>" : "") +
          (feat ? '<a class="tline em__cta" ' + fut(x, "shared") + ">" + TL("Δες περισσότερα", "Discover more") + ARROW + '<span class="sr-only"> · ' + esc(x.title) + "</span></a>" : "") +
          "</div></article>";
      };
      var moreBox = secA.querySelector("[data-ev-more]"), moreB = secA.querySelector("[data-ev-more-b]");
      var list = function () { return DONE.filter(function (x) { return year === "all" || D.endOf(x).slice(0, 4) === year; }); };
      var render = function (from) {
        var L = list();
        doneBox.innerHTML = L.slice(0, shown).map(function (x, i) { return memory(x, i, i === 0); }).join("");
        var left = L.length - shown;
        moreBox.hidden = left <= 0;
        if (left > 0) moreB.innerHTML = TL("Περισσότερες δράσεις (", "More events (") + left + ")" + ARROW;
        var items = doneBox.querySelectorAll(".em");
        if (from) { for (var i = 0; i < from; i++) items[i].classList.add("is-in"); }
        onceIn([].slice.call(items, from || 0), 0.18);
        return items;
      };
      moreB.addEventListener("click", function () {
        var from = shown; shown += PAGE; var items = render(from);
        var a = items[from] && items[from].querySelector(".em__title a"); if (a) a.focus();
      });
      var years = DONE.map(function (x) { return D.endOf(x).slice(0, 4); }).filter(function (v, i, a) { return a.indexOf(v) === i; });
      var yBox = secA.querySelector("[data-ev-years]");
      if (years.length > 1 && yBox) {
        yBox.hidden = false;
        var cnt2 = function (y) { return DONE.filter(function (x) { return y === "all" || D.endOf(x).slice(0, 4) === y; }).length; };
        yBox.innerHTML = '<span class="ea-years__k meta">' + TL("Έτος", "Year") + '</span>' + ["all"].concat(years).map(function (y) {
          return '<button type="button" class="ea-year" data-y="' + y + '" aria-pressed="' + (y === "all") + '">' + (y === "all" ? TL("Όλες", "All") : y) + '<sup>' + cnt2(y) + "</sup></button>"; }).join("");
        yBox.addEventListener("click", function (e) {
          var b = e.target.closest("[data-y]"); if (!b || b.getAttribute("aria-pressed") === "true") return;
          year = b.dataset.y; shown = PAGE + 1;
          yBox.querySelectorAll("[data-y]").forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
          render(0);
        });
      }
      render(0);
    }
  }

  /* ---------- 05 · Let's get together: two dots travel the Shared Path from either side and meet as one full stop ---------- */
  var ef = document.querySelector("[data-ef]");
  if (ef) {
    onceIn([ef], 0.3);
    var efDot = ef.querySelector("[data-ef-dot]"), efSvg = ef.querySelector("[data-ef-svg]"), paths = ef.querySelectorAll("[data-ef-p]"), dots = ef.querySelectorAll("[data-ef-d]");
    var efMedia = ef.querySelector(".ef__media"), lens = null, met = false;
    var build = function () {
      var W = ef.clientWidth, H = ef.clientHeight, r = ef.getBoundingClientRect(), d = efDot.getBoundingClientRect();
      var tx = d.left - r.left + d.width / 2, ty = d.top - r.top + d.height / 2;
      efSvg.setAttribute("viewBox", "0 0 " + W + " " + H);
      var f = function (v) { return v.toFixed(0); };
      /* one path rises from the lower left under the words, the other drops from the upper right: both end on the full stop */
      var ex = Math.min(W - 12, tx + W * 0.12);
      paths[0].setAttribute("d", "M-20 " + f(H * 0.9) + " C " + f(W * 0.45) + " " + f(H * 1.05) + ", " + f(ex) + " " + f(ty + H * 0.32) + ", " + tx.toFixed(1) + " " + ty.toFixed(1));
      paths[1].setAttribute("d", "M" + (W + 20) + " " + f(H * 0.1) + " C " + f(W * 0.8) + " " + f(H * 0.02) + ", " + f(ex) + " " + f(ty - H * 0.3) + ", " + tx.toFixed(1) + " " + ty.toFixed(1));
      lens = [].map.call(paths, function (p) { var L = p.getTotalLength(); p.style.strokeDasharray = L + " " + L; return L; });
      dots.forEach(function (c) { c.setAttribute("r", (d.width / 2).toFixed(1)); });
    };
    window.addEventListener("resize", function () { lens = null; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { lens = null; });
    A.onScene(ef, function (p, el, isStatic) {
      if (isStatic) return;
      if (!lens) build();
      efMedia.style.setProperty("--py", ((p - 0.5) * -70).toFixed(1) + "px");
      var k = A.easeOut(A.range(p, 0.12, 0.5));
      [].forEach.call(paths, function (path, i) {
        path.style.strokeDashoffset = (lens[i] * (1 - k)).toFixed(1);
        var pt = path.getPointAtLength(lens[i] * k);
        dots[i].setAttribute("cx", pt.x.toFixed(1)); dots[i].setAttribute("cy", pt.y.toFixed(1));
        dots[i].style.opacity = k >= 0.999 ? 0 : (k > 0.01 ? 1 : 0);
      });
      var arrived = k >= 0.999;
      efDot.style.setProperty("--ds", arrived ? 1 : 0);
      if (arrived && !met) { met = true; efDot.classList.remove("is-met"); void efDot.offsetWidth; efDot.classList.add("is-met"); }
      if (!arrived) met = false;
    });
  }
})();
