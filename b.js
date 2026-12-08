/* along. — Prototype B interactions. Relies on shared/engine.js (window.Along). */
(function () {
  "use strict";
  var A = window.Along;
  /* Stage 12.1 · bilingual: UI strings and translatable fields through shared/i18n.js (Greek stays the default) */
  var I = window.AlongI18n || null;
  var T = I ? I.t : function (k, el) { return el; };
  var TX = function (x, f) { return I ? I.tx(x, f) : (x[f] == null ? "" : x[f]); };
  var EN = !!(I && I.lang === "en");
  /* page links: Greek → the page; English → the English page once it exists, otherwise the preview policy
     (an in-page anchor when fallback starts with "#", or a data-future note) — never the Greek page */
  function routeLink(a, route, query, fallback, notLive) {
    if (!a) return;
    var h = notLive ? null : I ? I.href(route, query) : route + (query || "");
    a.removeAttribute("data-future"); a.removeAttribute("data-future-note");
    if (h) { a.setAttribute("href", h); return; }
    if (fallback.charAt(0) === "#") { a.setAttribute("href", fallback); return; }
    var sec = a.closest("section[id]");
    a.setAttribute("href", "#" + (sec ? sec.id : "main"));
    a.setAttribute("data-future", (EN ? "/en" : "") + route);
    a.setAttribute("data-future-note", fallback);
  }
  var mqDesk = window.matchMedia("(min-width: 900px)");

  function centerIn(el, box) {
    var r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, r: r.width / 2 };
  }

  /* ---------- Hero · H7 Βουτιά: the camera dives through the Dot of «μαζί.» ---------- */
  var lx = document.querySelector(".lx-hero--h7");
  if (lx) {
    var lst = lx.querySelector(".lx-stage"), lfilm = lx.querySelector(".lx-film"), lhud = lx.querySelector("[data-hero-hud]");
    var lvid = lfilm.querySelector("video"), lgeo = null;
    var setFilmHud = function (on) {
      if (!lhud || on === lhud.classList.contains("is-film")) return;
      lhud.classList.toggle("is-film", on);
      if (!on && lhud.contains(document.activeElement)) document.activeElement.blur();
    };
    var measureLx = function () {
      var prev = lst.style.getPropertyValue("--k"); lst.style.setProperty("--k", "0");
      var W = lst.clientWidth, H = lst.clientHeight;
      var dot = lx.querySelector(".lx-title .b-dot"), r = dot.getBoundingClientRect(), bx = lst.getBoundingClientRect();
      /* layout width, not the painted rect: the entrance scales the Dot in */
      var g = { cx: r.left - bx.left + r.width / 2, cy: r.top - bx.top + r.height / 2, r0: parseFloat(getComputedStyle(dot).width) / 2 };
      g.far = Math.max(Math.hypot(g.cx, g.cy), Math.hypot(W - g.cx, g.cy), Math.hypot(g.cx, H - g.cy), Math.hypot(W - g.cx, H - g.cy)) + 4;
      lx.querySelector(".lx-zoom").style.transformOrigin = g.cx.toFixed(1) + "px " + g.cy.toFixed(1) + "px";
      lfilm.style.setProperty("--cx", g.cx.toFixed(1) + "px"); lfilm.style.setProperty("--cy", g.cy.toFixed(1) + "px");
      lst.style.setProperty("--k", prev || "0");
      lgeo = g;
    };
    A.onScene(lx, function (p, el, isStatic) {
      if (!lgeo) measureLx();
      if (isStatic) { lfilm.style.setProperty("--r", lgeo.r0 + "px"); return; }
      /* one gesture: the film opens from the Dot while the words leave through their own masks,
         nearest to the Dot first (μαζί down, then εμπειρίες and περισσότερες up), solid until gone */
      var z = A.range(p, 0.02, 0.66), e = z * z * (3 - 2 * z), dive = Math.pow(e, 1.9);
      lfilm.style.setProperty("--r", (lgeo.r0 * (1 + (lgeo.far / lgeo.r0 - 1) * dive)).toFixed(1) + "px");
      var t = A.range(p, 0.02, 0.36);
      lst.style.setProperty("--q3", A.ease(A.range(t, 0, 0.62)).toFixed(4));
      lst.style.setProperty("--q2", A.ease(A.range(t, 0.14, 0.8)).toFixed(4));
      lst.style.setProperty("--q1", A.ease(A.range(t, 0.28, 1)).toFixed(4));
      lst.style.setProperty("--qf", A.ease(A.range(t, 0, 0.55)).toFixed(4));
      lst.style.setProperty("--dive", dive.toFixed(4));
      lst.style.setProperty("--k", e.toFixed(4));
      lst.style.setProperty("--sub", A.ease(A.range(p, 0.7, 0.82)).toFixed(4));
      setFilmHud(dive > 0.5);
      /* the Dot is a live window from the first frame: keep the film running unless the visitor paused it */
      if (lvid && lvid.paused && !lvid.dataset.userPaused && !A.rm) lvid.play().catch(function () {});
    });
    window.addEventListener("resize", function () { lgeo = null; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { lgeo = null; A.refresh(); });
  }

  /* ---------- Next journey: content from the shared data (Stage 12.1) ----------
     The nearest published upcoming trip fills the existing markup (the static HTML is the no-JS fallback).
     Translatable: title, summary, homeNext alt/captions. Shared: dates, duration, slug, media, links.
     No upcoming trip → composed empty state (no images, no facts, link to the trips). */
  var nextSec = document.getElementById("next");
  if (nextSec && window.ALONG_EXPERIENCES) (function () {
    var d0 = new Date(), today = d0.getFullYear() + "-" + ("0" + (d0.getMonth() + 1)).slice(-2) + "-" + ("0" + d0.getDate()).slice(-2);
    var x = window.ALONG_EXPERIENCES.filter(function (e) {
      return e.type === "trip" && e.status === "publish" && !/cancelled|completed/.test(e.statusOverride || "") && e.start >= today && (!EN || I.hasEn(e));
    }).sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; })[0];
    var q = function (sel) { return nextSec.querySelector(sel); };
    var title = q(".b-next__title"), lede = q(".b-next__lede"), facts = q(".b-facts"), connect = q(".b-connect");
    var more = q(".b-next__actions .btn--ghost"), join = q(".b-next__actions .btn:not(.btn--ghost)");
    var e = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
    var setLabel = function (a, t) { var sp = a && a.querySelector("span"); if (sp) sp.textContent = t; };
    if (!x) {
      title.innerHTML = e(T("nextEmptyTitle", "κάτι όμορφο ετοιμάζεται")) + '<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span>';
      lede.textContent = T("nextEmptyLede", "Τα επόμενα ταξίδια ανακοινώνονται σύντομα.");
      lede.hidden = false; connect.hidden = true; facts.hidden = true;
      routeLink(more, "/trips/", "", "#trips"); setLabel(more, T("seeTrips", "Δες τα ταξίδια"));
      routeLink(join, "/contact/", "?type=trip", "#contact");
      return;
    }
    title.innerHTML = TX(x, "title").split(" – ").map(function (w) { return "<span>" + e(w) + "</span>"; }).join(' <span class="b-next__dash" aria-hidden="true">–</span> ');
    var sum = TX(x, "summary"); lede.textContent = sum; lede.hidden = !sum;
    var dd = facts.querySelectorAll("dd"), price = x.practical && x.practical.price;
    var vals = [I ? I.range(x.start, x.end) : null, I ? I.days(x.start, x.end) : null, T("groupTrip", "Ομαδικό ταξίδι"), price || T("soon", "Σύντομα")];
    vals.forEach(function (v, i) { if (v && dd[i]) dd[i].textContent = v; });
    var hn = x.homeNext || [{ src: (x.hero && x.hero.image) || x.image, alt: (x.hero && x.hero.alt) || "" }, { src: x.image, alt: "" }];
    var hnT = EN ? (TX(x, "homeNext") || []) : hn, M = "/shared/media/";
    connect.querySelectorAll(".b-connect__half").forEach(function (f, i) {
      var m = hn[i], img = f.querySelector("img"), cap = f.querySelector("figcaption"); if (!m || !img) return;
      if (img.getAttribute("src").replace(/^\//, "") !== (M + m.src + "-800.webp").slice(1)) {
        img.srcset = M + m.src + "-800.webp 800w, " + M + m.src + "-1600.webp 1600w"; img.src = M + m.src + "-800.webp";
      }
      img.alt = (hnT[i] && hnT[i].alt) || "";
      if (cap) { var c = (hnT[i] && hnT[i].cap) || ""; cap.textContent = c; cap.hidden = !c; }
    });
    routeLink(more, x.url, "", T("futureTrip", "Η σελίδα του ταξιδιού θα προστεθεί σε επόμενη φάση."), x.page === false);
    routeLink(join, "/contact/", "?type=trip&experience=" + x.slug, "#contact");
  })();

  /* ---------- Next journey: two apertures connect into one diptych ---------- */
  var next = document.querySelector(".b-next");
  if (next) {
    var connect = next.querySelector(".b-connect");
    var halves = connect.querySelectorAll(".b-connect__half");
    A.onScene(next, function (p, el, isStatic) {
      if (isStatic) return;
      var k = A.ease(A.range(p, 0.16, 0.5));
      var W = halves[0].clientWidth, H = halves[0].clientHeight;
      var D = Math.min(W, H) * (mqDesk.matches ? 0.74 : 0.92);
      var t = (H - D) / 2 * (1 - k);
      var side = (W - D) * (1 - k);
      var rad = (D / 2) * (1 - k) + 2 * k;
      connect.style.setProperty("--k", k.toFixed(4));
      connect.style.setProperty("--t", t.toFixed(1) + "px");
      connect.style.setProperty("--side", side.toFixed(1) + "px");
      connect.style.setProperty("--rad", rad.toFixed(1) + "px");
      connect.style.setProperty("--cap", A.range(k, 0.82, 1).toFixed(3));
    });
  }

  /* ---------- Character reels: horizontal journey driven by vertical scroll ---------- */
  var reels = document.querySelector(".b-reels");
  if (reels) {
    var track = reels.querySelector("[data-reel-track]");
    var panels = track.querySelectorAll(".b-reel");
    var count = reels.querySelector("[data-reel-count]");
    var chapters = track.querySelectorAll(".b-reel:not(.b-reel--intro)");
    var pinned = function () { return mqDesk.matches && !A.rm && document.documentElement.classList.contains("js"); };
    function size() {
      if (pinned()) {
        var dist = track.scrollWidth - window.innerWidth;
        reels.style.setProperty("--dist", dist + "px");
        reels.style.height = (dist + window.innerHeight) + "px";
      } else {
        reels.style.height = ""; reels.style.removeProperty("--dist");
      }
    }
    function chapterIndex() {
      var mid = window.innerWidth / 2, best = 0, bestD = Infinity;
      chapters.forEach(function (c, i) {
        var r = c.getBoundingClientRect(); var d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      return best;
    }
    function parallax() {
      var vw = window.innerWidth;
      panels.forEach(function (panel) {
        var img = panel.querySelector("[data-parallax]"); if (!img) return;
        var r = panel.getBoundingClientRect();
        var off = (r.left + r.width / 2 - vw / 2) / vw;
        img.style.setProperty("--px", (off * -7).toFixed(2) + "%");
      });
    }
    A.onScene(reels, function (p, el, isStatic) {
      if (isStatic || !pinned()) return;
      count.textContent = "0" + (chapterIndex() + 1) + " / 03";
      parallax();
    });
    track.addEventListener("scroll", function () {
      if (pinned()) return;
      var max = track.scrollWidth - track.clientWidth;
      reels.style.setProperty("--rp", max > 0 ? (track.scrollLeft / max).toFixed(3) : "0");
      count.textContent = "0" + (chapterIndex() + 1) + " / 03";
    }, { passive: true });
    size();
    window.addEventListener("resize", function () { size(); A.refresh(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); A.refresh(); });
  }

  /* ---------- Founder: the human reveal (mask, lines, then words) ---------- */
  var founder = document.querySelector("[data-founder]");
  if (founder) {
    if (A.rm || !("IntersectionObserver" in window)) founder.classList.add("is-in");
    else {
      var fio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { founder.classList.add("is-in"); fio.disconnect(); } });
      }, { threshold: 0.28 });
      fio.observe(founder);
    }
  }

  /* «Το επόμενο κεφάλαιο» reads its upcoming months from the same source */
  if (window.ALONG_EXPERIENCES) document.querySelectorAll("[data-nc1] .nc1__half[data-kind]").forEach(function (h) {
    var t = new Date(), iso2 = t.toISOString().slice(0, 10);
    h.dataset.upcoming = window.ALONG_EXPERIENCES.filter(function (x) { return x.type === h.dataset.kind && x.status === "publish" && !/cancelled|postponed/.test(x.statusOverride || "") && x.start >= iso2; })
      .map(function (x) { return x.start.slice(0, 7); }).join(",");
  });

  /* ---------- Το επόμενο κεφάλαιο · Δίπτυχο ----------
     Each half carries its upcoming months in data-upcoming ("2027-06,2027-09"); the status line is drawn from it for the rolling year that starts this month. Markup holds a static fallback. */
  var nc = document.querySelector("[data-nc1]");
  if (nc) {
    var MON = ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"];
    var WORDS = { trip: [T("tripOne", "επερχόμενο ταξίδι"), T("tripMany", "επερχόμενα ταξίδια"), T("tripNone", "Τα επόμενα ταξίδια ανακοινώνονται σύντομα.")],
                  event: [T("eventOne", "επερχόμενη δράση"), T("eventMany", "επερχόμενες δράσεις"), T("eventNone", "Οι επόμενες δράσεις ανακοινώνονται σύντομα.")] };
    var monthOf = function (k) { return I ? I.month(k) : MON[k % 12] + " " + Math.floor(k / 12); };
    var now = new Date(), k0 = now.getFullYear() * 12 + now.getMonth();
    nc.querySelectorAll(".nc1__half").forEach(function (h) {
      var W = WORDS[h.dataset.kind]; if (!W) return;
      var ks = (h.dataset.upcoming || "").split(",").filter(Boolean).map(function (v) { var p = v.split("-"); return +p[0] * 12 + (+p[1] - 1); })
        .filter(function (k) { return k >= k0; }).sort(function (a, b) { return a - b; });
      var st = h.querySelector("[data-status]");
      h.classList.toggle("is-quiet", !ks.length);
      if (st) st.innerHTML = ks.length
        ? (ks.length < 10 ? "0" : "") + ks.length + " " + (ks.length === 1 ? W[0] : W[1]) + " · " + (ks.length === 1 ? "" : T("from", "από ")) + monthOf(ks[0])
        : '<span class="nc-none">' + W[2] + "</span>";
    });
    /* touch: the second scene opens once, as each half arrives */
    var halvesN = nc.querySelectorAll(".nc1__half");
    if (A.rm || !("IntersectionObserver" in window)) halvesN.forEach(function (el) { el.classList.add("is-in"); });
    else {
      var nio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); nio.unobserve(e.target); } }); }, { threshold: 0.3 });
      halvesN.forEach(function (el) { nio.observe(el); });
    }
    /* smooth first hover: fetch and decode both scenes of each half before the pointer gets there
       (the hover scene is lazy and clipped to 0, so the browser would otherwise decode it on the first hover frame) */
    var warm = function () {
      nc.querySelectorAll(".nc1__media img").forEach(function (im) {
        im.loading = "eager";
        if (im.decode) im.decode().catch(function () {});
      });
    };
    if ("IntersectionObserver" in window) {
      var wio = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { wio.disconnect(); warm(); } }, { rootMargin: "800px 0px" });
      wio.observe(nc);
    } else warm();
  }

  /* ---------- Along Stories: up to three stories; the spread adapts to 1, 2 or 3 and hides itself at 0 ---------- */
  var st = document.getElementById("stories"), stGrid = st && st.querySelector("[data-stories]");
  /* Content comes from the shared trips & events (shared/experiences.js), never from a separate Stories list:
     featured = latest completed trip, then the previous completed trip, then the latest completed event.
     Empty positions take the most recent remaining completed experiences, without duplicates.
     Order is by completion date (end, or start for one-day events). Upcoming, cancelled and unpublished never show.
     Editorial fields (storyTitle, storyExcerpt, storyCategory, storyImage) are optional and fall back to the base ones.
     The static markup stays as the no-JS fallback. Rules for WordPress: docs/ALONG-STORIES-RULES.md */
  var EXP = window.ALONG_EXPERIENCES;
  if (st && stGrid && EXP) {
    var today = new Date(), iso = today.getFullYear() + "-" + ("0" + (today.getMonth() + 1)).slice(-2) + "-" + ("0" + today.getDate()).slice(-2);
    var doneOn = function (x) { return x.end || x.start; };
    var done = EXP.filter(function (x) { return x.status === "publish" && (!EN || I.hasEn(x)) && (x.statusOverride === "completed" || (!x.statusOverride && doneOn(x) < iso)); })
      .sort(function (a, b) { return doneOn(a) < doneOn(b) ? 1 : -1; });
    var dTrips = done.filter(function (x) { return x.type === "trip"; }), dEvents = done.filter(function (x) { return x.type === "event"; });
    var picks = [dTrips[0], dTrips[1], dEvents[0]], used = {};
    picks.forEach(function (x) { if (x) used[x.id] = 1; });
    picks = picks.map(function (x) {
      if (x) return x;
      for (var i = 0; i < done.length; i++) if (!used[done[i].id]) { used[done[i].id] = 1; return done[i]; }
      return null;
    }).filter(Boolean);
    var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
    var arrowSvg = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
    var SIZES = ["(min-width: 900px) 58vw, 100vw", "(min-width: 900px) 26vw, 34vw", "(min-width: 900px) 36vw, 34vw"];
    stGrid.innerHTML = picks.map(function (x, i) {
      var img = x.storyImage || x.image, M = "/shared/media/";
      var note = x.type === "trip" ? T("futureTrip", "Η σελίδα του ταξιδιού θα προστεθεί σε επόμενη φάση.") : T("futureEvent", "Η σελίδα της δράσης θα προστεθεί σε επόμενη φάση.");
      var live = x.page ? (I ? I.href(x.url) : x.url) : null;
      var fut = live ? 'href="' + esc(live) + '"' : 'href="#stories" data-future="' + esc((EN ? "/en" : "") + x.url) + '" data-future-note="' + esc(note) + '"';
      var title = TX(x, "storyTitle") || TX(x, "title"), excerpt = TX(x, "storyExcerpt") || TX(x, "summary"), cat = TX(x, "storyCategory") || (x.type === "trip" ? T("trip", "Ταξίδι") : T("event", "Δράση"));
      var h = '<article class="st-story st-story--' + (i ? "side" : "feature") + '" data-story data-kind="' + x.type + '" data-date="' + doneOn(x) + '">' +
        '<a class="st-frame" ' + fut + ' tabindex="-1" aria-hidden="true"><span class="st-media"><img src="' + M + img + '-800.webp" srcset="' + M + img + "-800.webp 800w, " + M + img + '-1600.webp 1600w" sizes="' + SIZES[i] + '" alt="" loading="lazy" decoding="async"></span></a>' +
        '<div class="st-cap"><p class="st-meta meta"><span class="st-no">0' + (i + 1) + '</span><span class="st-cat">' + esc(cat) + '</span><span class="st-dest">' + esc(TX(x, "place")) + "</span></p>" +
        '<h3 class="st-h"><a ' + fut + ">" + esc(title) + "</a></h3>";
      if (!i) h += (excerpt ? '<p class="st-ex">' + esc(excerpt) + "</p>" : "") + '<a class="tline st-cta" ' + fut + ">" + T("seeMore", "Δες περισσότερα") + arrowSvg + "</a>";
      return h + "</div></article>";
    }).join("");
  }
  if (st && stGrid) {
    var stories = stGrid.querySelectorAll("[data-story]");
    if (!stories.length) { st.hidden = true; }
    else {
      stGrid.dataset.count = Math.min(stories.length, 3);
      var stHead = st.querySelector(".st-head"), stIn = [stHead].concat(Array.prototype.slice.call(stories));
      if (A.rm || !("IntersectionObserver" in window)) stIn.forEach(function (el) { el.classList.add("is-in"); });
      else {
        var sio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); sio.unobserve(e.target); } }); }, { threshold: 0.22, rootMargin: "0px 0px -6% 0px" });
        stIn.forEach(function (el) { sio.observe(el); });
      }
      /* slow parallax: each image drifts against the scroll inside its frame */
      var media = st.querySelectorAll(".st-media");
      A.onScene(st, function (p, el, isStatic) {
        if (isStatic) return;
        var vh = window.innerHeight;
        media.forEach(function (m) {
          var r = m.parentNode.getBoundingClientRect();
          var off = ((r.top + r.height / 2) - vh / 2) / vh;
          m.style.setProperty("--py", (off * -r.height * 0.05).toFixed(1) + "px");
        });
      });
    }
  }

  /* ---------- Closing: the final dot opens one last time ---------- */
  var close = document.querySelector(".b-close");
  if (close) {
    var ap = close.querySelector(".b-close__aperture");
    var cdot = close.querySelector(".b-close__title .b-dot");
    A.onScene(close, function (p, el, isStatic) {
      if (isStatic) return;
      var c = centerIn(cdot, close);
      var k = A.easeOut(A.range(p, 0.18, 0.62));
      var max = Math.min(close.clientWidth, close.clientHeight) * (mqDesk.matches ? 0.42 : 0.36);
      ap.style.setProperty("--ccx", c.x + "px");
      ap.style.setProperty("--ccy", (c.y + (close.clientHeight / 2 - c.y) * k).toFixed(1) + "px"); // settles on the section's vertical centre, like the copy
      ap.style.setProperty("--cr", (c.r + (max - c.r) * k).toFixed(1) + "px");
    });
  }

  A.start();
  if (lx && !A.rm) {
    setTimeout(function () { var v = document.getElementById("b-film"); if (v && v.paused && !v.dataset.userPaused) v.play().catch(function () {}); }, 700);
  }
  /* ---------- Stage 02.2 ---------- */
  /* Film control mirrors the real playback state (scroll pauses, manual pauses, autoplay) */
  var vid = document.getElementById("b-film"), vbtn = document.querySelector('[data-video-toggle="b-film"]');
  if (vid && vbtn) {
    var vlabel = vbtn.querySelector("[data-label]");
    var sync = function () {
      var paused = vid.paused;
      vbtn.setAttribute("aria-pressed", paused ? "true" : "false");
      if (vlabel) vlabel.textContent = paused ? T("play", "Αναπαραγωγή") : T("pause", "Παύση");
      vbtn.setAttribute("aria-label", paused ? T("playVideo", "Αναπαραγωγή βίντεο") : T("pauseVideo", "Παύση βίντεο"));
    };
    ["play", "playing", "pause", "ended"].forEach(function (ev) { vid.addEventListener(ev, sync); });
    sync();
  }

  /* «Πώς ταξιδεύουμε»: smooth scroll to the start of the reels, focus moves with it */
  var how = document.querySelector('.lx-actions a[href="#reels"]'), reels = document.getElementById("reels");
  if (how && reels) {
    how.addEventListener("click", function (ev) {
      ev.preventDefault();
      var top = reels.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: A.rm ? "auto" : "smooth" });
      var h = document.getElementById("b-reels-title");
      if (h) setTimeout(function () { h.focus({ preventScroll: true }); }, A.rm ? 0 : 700);
      if (history.replaceState) history.replaceState(null, "", "#reels");
    });
  }

  /* Stage 04.3 — Before you join us (FAQ): shared data + single-open accordion */
  var fq = document.getElementById("faq");
  var fqList = fq && fq.querySelector("[data-faq]");
  if (fq && fqList) {
    var FAQ = window.ALONG_FAQ;
    if (Array.isArray(FAQ)) {
      var fqEsc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
      var fqItems = FAQ.filter(function (x) { return x && x.status === "publish" && x.showOnHomepage && TX(x, "question") && TX(x, "answer"); })
        .sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).slice(0, 5);
      if (fqItems.length) {
        fqList.innerHTML = fqItems.map(function (x, i) {
          var k = fqEsc(x.id || ("q" + i)), open = i === 0;
          return '<li class="fq-item' + (open ? " is-open" : "") + '"><h3 class="fq-q"><button class="fq-btn" type="button" id="fq-b-' + k + '" aria-expanded="' + open + '" aria-controls="fq-p-' + k + '">' +
            '<span class="fq-no meta" aria-hidden="true">' + (i < 9 ? "0" : "") + (i + 1) + '</span><span class="fq-qt">' + fqEsc(TX(x, "question")) + '</span><span class="fq-ic" aria-hidden="true"></span></button></h3>' +
            '<div class="fq-panel" id="fq-p-' + k + '" role="region" aria-labelledby="fq-b-' + k + '"><div class="fq-clip"><p class="fq-a">' + fqEsc(TX(x, "answer")) + "</p></div></div></li>";
        }).join("");
      } else { fq.hidden = true; }
    }
    var fqBtns = [].slice.call(fqList.querySelectorAll(".fq-btn"));
    var setItem = function (btn, open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.closest(".fq-item").classList.toggle("is-open", open);
    };
    /* Keep the clicked question still while an item above it collapses */
    var fqHold = 0;
    var holdPosition = function (btn) {
      if (A.rm) return;
      cancelAnimationFrame(fqHold);
      var y0 = btn.getBoundingClientRect().top, t0 = performance.now();
      var step = function (t) {
        var d = btn.getBoundingClientRect().top - y0;
        if (Math.abs(d) > 0.5) window.scrollBy(0, d);
        if (t - t0 < 620) fqHold = requestAnimationFrame(step);
      };
      fqHold = requestAnimationFrame(step);
    };
    fqBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        var willOpen = btn.getAttribute("aria-expanded") !== "true";
        var above = false;
        fqBtns.forEach(function (b, j) { if (b !== btn && b.getAttribute("aria-expanded") === "true") { if (j < i) above = true; setItem(b, false); } });
        setItem(btn, willOpen);
        if (willOpen && above) holdPosition(btn);
      });
      btn.addEventListener("keydown", function (e) {
        var n = fqBtns.length, to = null;
        if (e.key === "ArrowDown") to = (i + 1) % n;
        else if (e.key === "ArrowUp") to = (i - 1 + n) % n;
        else if (e.key === "Home") to = 0;
        else if (e.key === "End") to = n - 1;
        if (to !== null) { e.preventDefault(); fqBtns[to].focus(); }
      });
    });
    var fqIn = [fq.querySelector(".fq-head"), fqList, fq.querySelector(".fq-foot")].filter(Boolean);
    if (A.rm || !("IntersectionObserver" in window)) fqIn.forEach(function (el) { el.classList.add("is-in"); });
    else {
      var fio2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); fio2.unobserve(e.target); } }); }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
      fqIn.forEach(function (el) { fio2.observe(el); });
    }
  }

  /* Future destinations (trip page, interest form): safe prototype behaviour */
  document.querySelectorAll("[data-future]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      /* nearest note: the link's own block first, then its section (or footer column) */
      var out = null;
      for (var n = a.parentElement; n && n !== document.body && !out; n = n.parentElement) out = n.querySelector("[data-future-out]");
      if (out) out.textContent = T("prototype", "Prototype · ") + (a.dataset.futureNote || (T("futureTo", "θα οδηγεί στο ") + a.dataset.future));
    });
  });

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });

})();
