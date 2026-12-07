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
      var r = lx.querySelector(".lx-title .b-dot").getBoundingClientRect(), bx = lst.getBoundingClientRect();
      var g = { cx: r.left - bx.left + r.width / 2, cy: r.top - bx.top + r.height / 2, r0: r.width / 2 };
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
  }

  /* ---------- Along Stories: up to three stories; the spread adapts to 1, 2 or 3 and hides itself at 0 ---------- */
  var st = document.getElementById("stories"), stGrid = st && st.querySelector("[data-stories]");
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
      ap.style.setProperty("--ccy", c.y + "px");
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
