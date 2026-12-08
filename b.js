/* along. — Prototype B interactions. Relies on shared/engine.js (window.Along). */
(function () {
  "use strict";
  var A = window.Along;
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
    var WORDS = { trip: ["επερχόμενο ταξίδι", "επερχόμενα ταξίδια", "Τα επόμενα ταξίδια ανακοινώνονται σύντομα."],
                  event: ["επερχόμενη δράση", "επερχόμενες δράσεις", "Οι επόμενες δράσεις ανακοινώνονται σύντομα."] };
    var now = new Date(), k0 = now.getFullYear() * 12 + now.getMonth();
    nc.querySelectorAll(".nc1__half").forEach(function (h) {
      var W = WORDS[h.dataset.kind]; if (!W) return;
      var ks = (h.dataset.upcoming || "").split(",").filter(Boolean).map(function (v) { var p = v.split("-"); return +p[0] * 12 + (+p[1] - 1); })
        .filter(function (k) { return k >= k0; }).sort(function (a, b) { return a - b; });
      var st = h.querySelector("[data-status]");
      h.classList.toggle("is-quiet", !ks.length);
      if (st) st.innerHTML = ks.length
        ? (ks.length < 10 ? "0" : "") + ks.length + " " + (ks.length === 1 ? W[0] : W[1]) + " · " + (ks.length === 1 ? "" : "από ") + MON[ks[0] % 12] + " " + Math.floor(ks[0] / 12)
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
    var done = EXP.filter(function (x) { return x.status === "publish" && (x.statusOverride === "completed" || (!x.statusOverride && doneOn(x) < iso)); })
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
      var img = x.storyImage || x.image, M = "shared/media/";
      var note = x.type === "trip" ? "Η σελίδα του ταξιδιού θα προστεθεί σε επόμενη φάση." : "Η σελίδα της δράσης θα προστεθεί σε επόμενη φάση.";
      var fut = x.page ? 'href="' + esc(x.url) + '"' : 'href="#stories" data-future="' + esc(x.url) + '" data-future-note="' + note + '"';
      var title = x.storyTitle || x.title, excerpt = x.storyExcerpt || x.summary, cat = x.storyCategory || (x.type === "trip" ? "Ταξίδι" : "Δράση");
      var h = '<article class="st-story st-story--' + (i ? "side" : "feature") + '" data-story data-kind="' + x.type + '" data-date="' + doneOn(x) + '">' +
        '<a class="st-frame" ' + fut + ' tabindex="-1" aria-hidden="true"><span class="st-media"><img src="' + M + img + '-800.webp" srcset="' + M + img + "-800.webp 800w, " + M + img + '-1600.webp 1600w" sizes="' + SIZES[i] + '" alt="" loading="lazy" decoding="async"></span></a>' +
        '<div class="st-cap"><p class="st-meta meta"><span class="st-no">0' + (i + 1) + '</span><span class="st-cat">' + esc(cat) + '</span><span class="st-dest">' + esc(x.place) + "</span></p>" +
        '<h3 class="st-h"><a ' + fut + ">" + esc(title) + "</a></h3>";
      if (!i) h += (excerpt ? '<p class="st-ex">' + esc(excerpt) + "</p>" : "") + '<a class="tline st-cta" ' + fut + ">Δες περισσότερα" + arrowSvg + "</a>";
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
      if (vlabel) vlabel.textContent = paused ? "Αναπαραγωγή" : "Παύση";
      vbtn.setAttribute("aria-label", paused ? "Αναπαραγωγή βίντεο" : "Παύση βίντεο");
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
      var fqItems = FAQ.filter(function (x) { return x && x.status === "publish" && x.showOnHomepage && x.question && x.answer; })
        .sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).slice(0, 5);
      if (fqItems.length) {
        fqList.innerHTML = fqItems.map(function (x, i) {
          var k = fqEsc(x.id || ("q" + i)), open = i === 0;
          return '<li class="fq-item' + (open ? " is-open" : "") + '"><h3 class="fq-q"><button class="fq-btn" type="button" id="fq-b-' + k + '" aria-expanded="' + open + '" aria-controls="fq-p-' + k + '">' +
            '<span class="fq-no meta" aria-hidden="true">' + (i < 9 ? "0" : "") + (i + 1) + '</span><span class="fq-qt">' + fqEsc(x.question) + '</span><span class="fq-ic" aria-hidden="true"></span></button></h3>' +
            '<div class="fq-panel" id="fq-p-' + k + '" role="region" aria-labelledby="fq-b-' + k + '"><div class="fq-clip"><p class="fq-a">' + fqEsc(x.answer) + "</p></div></div></li>";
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
      var sec = a.closest("section[id]");
      var out = a.parentElement.querySelector("[data-future-out]") || (sec && sec.querySelector("[data-future-out]"));
      if (out) out.textContent = "Prototype · " + (a.dataset.futureNote || ("θα οδηγεί στο " + a.dataset.future));
    });
  });

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });

})();
