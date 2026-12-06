/* along. — Prototype B interactions. Relies on shared/engine.js (window.Along). */
(function () {
  "use strict";
  var A = window.Along;
  var mqDesk = window.matchMedia("(min-width: 900px)");

  function centerIn(el, box) {
    var r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, r: r.width / 2 };
  }

  /* ---------- Hero: the Dot opens into the film ---------- */
  var hero = document.querySelector(".b-hero");
  if (hero) {
    var stage = hero.querySelector(".b-hero__stage");
    var film = hero.querySelector(".b-hero__film");
    var dot = hero.querySelector(".b-hero__title .b-dot");
    var geo = null;
    function measure() {
      // Measure with the content at rest so the dot position is stable.
      var prevT = stage.style.getPropertyValue("--e"); stage.style.setProperty("--e", "0");
      var c = centerIn(dot, stage);
      stage.style.setProperty("--e", prevT || "0");
      var w = stage.clientWidth, h = stage.clientHeight;
      var far = Math.max(Math.hypot(c.x, c.y), Math.hypot(w - c.x, c.y), Math.hypot(c.x, h - c.y), Math.hypot(w - c.x, h - c.y));
      geo = { x: c.x, y: c.y, r0: c.r, r1: far + 2 };
      film.style.setProperty("--cx", c.x + "px");
      film.style.setProperty("--cy", c.y + "px");
    }
    A.onScene(hero, function (p, el, isStatic) {
      if (isStatic) return;
      if (!geo) measure();
      var e = A.ease(A.range(p, 0.04, 0.72));
      film.style.setProperty("--r", (geo.r0 + (geo.r1 - geo.r0) * e).toFixed(1) + "px");
      stage.style.setProperty("--e", e.toFixed(4));
      stage.style.setProperty("--fade", A.range(e, 0.42, 0.78).toFixed(3));
      stage.style.setProperty("--sub", A.range(p, 0.78, 0.9).toFixed(3));
    });
    window.addEventListener("resize", function () { geo = null; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { geo = null; A.refresh(); });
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

  /* ---------- Statement: lines are inked in as they pass ---------- */
  var ink = document.querySelector(".b-ink");
  if (ink) {
    var lines = ink.querySelectorAll(".b-ink__line");
    A.onScene(ink, function (p, el, isStatic) {
      lines.forEach(function (line, i) {
        var o = isStatic ? 1 : 0.18 + 0.82 * A.range(p, 0.28 + i * 0.07, 0.42 + i * 0.07);
        line.style.setProperty("--o", o.toFixed(3));
      });
    });
  }

  /* ---------- Programme: filter + aperture lens preview ---------- */
  var prog = document.querySelector("[data-programme]");
  if (prog) {
    var rows = prog.querySelectorAll(".b-row");
    document.querySelectorAll(".b-filter button").forEach(function (btn, _, all) {
      btn.addEventListener("click", function () {
        all.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        var f = btn.dataset.filter;
        rows.forEach(function (r) { r.classList.toggle("is-hidden", f !== "all" && r.dataset.kind !== f); });
      });
    });
    var lens = prog.querySelector("[data-lens]"), lensImg = prog.querySelector("[data-lens-img]");
    function show(row) {
      if (lensImg.getAttribute("src") !== row.dataset.img) lensImg.src = row.dataset.img;
      var r = row.getBoundingClientRect(), b = prog.getBoundingClientRect();
      lens.style.setProperty("--ly", (r.top - b.top + r.height / 2) + "px");
      lens.classList.add("is-on");
    }
    rows.forEach(function (row) {
      row.addEventListener("mouseenter", function () { show(row); });
      row.addEventListener("focusin", function () { show(row); });
    });
    prog.addEventListener("mouseleave", function () { lens.classList.remove("is-on"); });
    prog.addEventListener("focusout", function (e) { if (!prog.contains(e.relatedTarget)) lens.classList.remove("is-on"); });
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
})();
