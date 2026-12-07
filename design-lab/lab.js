/* along. — Design Lab (temporary). Fork of /b.js with the hero variants (H0 Existing, H1 Living Dot, H2 Συνάντηση)
   and the lab selector. The root page keeps using /b.js untouched. Relies on ../shared/engine.js and trips.js. */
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
    var hud = hero.querySelector("[data-hero-hud]");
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
    var HV = document.documentElement.dataset.hero;
    /* H2 · Συνάντηση: three moments drift into the Dot before it opens */
    var meetEls = HV === "h2" ? Array.prototype.slice.call(hero.querySelectorAll(".lab-meet__c")) : [];
    var meetGeo = null;
    function measureMeet() {
      meetGeo = meetEls.map(function (m) {
        return { x: m.offsetLeft + m.offsetWidth / 2, y: m.offsetTop + m.offsetHeight / 2, r: m.offsetWidth / 2 };
      });
    }
    function meet(k) {
      if (!meetGeo) measureMeet();
      meetEls.forEach(function (m, i) {
        var g = meetGeo[i];
        /* each moment travels on its own delay so they arrive one after another */
        var kk = A.ease(A.range(k, i * 0.08, 0.84 + i * 0.08));
        var dx = (geo.x - g.x) * kk, dy = (geo.y - g.y) * kk;
        var s = 1 + (geo.r0 / g.r - 1) * kk;
        m.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
        m.style.opacity = (1 - A.range(kk, 0.82, 1)).toFixed(3);
      });
      hero.style.setProperty("--meet", k.toFixed(4));
    }
    A.onScene(hero, function (p, el, isStatic) {
      if (isStatic) return;
      if (!geo) measure();
      var e;
      if (HV === "h2") { meet(A.range(p, 0, 0.34)); e = A.ease(A.range(p, 0.3, 0.8)); }
      else e = A.ease(A.range(p, 0.04, 0.72));
      film.style.setProperty("--r", (geo.r0 + (geo.r1 - geo.r0) * e).toFixed(1) + "px");
      stage.style.setProperty("--e", e.toFixed(4));
      stage.style.setProperty("--fade", A.range(e, 0.42, 0.78).toFixed(3));
      stage.style.setProperty("--sub", A.range(p, 0.78, 0.9).toFixed(3));
      /* the film control only exists once the film fills most of the frame */
      if (hud) {
        var on = e > 0.62;
        if (on !== hud.classList.contains("is-film")) {
          hud.classList.toggle("is-film", on);
          if (!on && hud.contains(document.activeElement)) document.activeElement.blur();
        }
      }
    });
    window.addEventListener("resize", function () { geo = null; meetGeo = null; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { geo = null; meetGeo = null; A.refresh(); });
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
    /* Reserved preview column: two layers cross-open through a circular aperture */
    var preview = prog.querySelector("[data-preview]");
    if (preview) {
      var layers = preview.querySelectorAll("[data-layer]"),
          capDate = preview.querySelector("[data-cap-date]"), capTitle = preview.querySelector("[data-cap-title]"),
          idle = { date: capDate.textContent, title: capTitle.textContent };
      var top = -1, current = null, hideT = 0, underT = 0;
      var show = function (row) {
        clearTimeout(hideT);
        if (current === row) return;
        current = row;
        var next = top === 0 ? 1 : 0, prev = top, L = layers[next];
        L.querySelector("img").src = row.dataset.img;
        L.style.zIndex = 2;
        if (prev > -1) layers[prev].style.zIndex = 1;
        L.classList.remove("is-on"); void L.offsetWidth; L.classList.add("is-on");
        top = next;
        clearTimeout(underT);
        underT = setTimeout(function () { if (prev > -1 && prev !== top) layers[prev].classList.remove("is-on"); }, 750);
        capDate.textContent = row.querySelector(".b-row__date").textContent;
        capTitle.textContent = row.querySelector(".b-row__title").textContent;
        preview.classList.add("is-active");
      };
      var hide = function () {
        current = null;
        layers.forEach(function (l) { l.classList.remove("is-on"); });
        capDate.textContent = idle.date; capTitle.textContent = idle.title;
        preview.classList.remove("is-active");
      };
      var soon = function () { clearTimeout(hideT); hideT = setTimeout(hide, 120); };
      rows.forEach(function (row) {
        row.addEventListener("mouseenter", function () { show(row); });
        row.addEventListener("focusin", function () { show(row); });
      });
      var index = prog.querySelector(".b-programme__index");
      index.addEventListener("mouseleave", soon);
      index.addEventListener("focusout", function (e) { if (!index.contains(e.relatedTarget)) soon(); });
      document.querySelectorAll(".b-filter button").forEach(function (btn) {
        btn.addEventListener("click", function () { if (current && current.classList.contains("is-hidden")) hide(); });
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

  if (window.LabTEBind) window.LabTEBind();
  A.start();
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
  var how = document.querySelector('.b-hero__actions a[href="#reels"]'), reels = document.getElementById("reels");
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
      var out = a.parentElement.querySelector("[data-future-out]");
      var msg = "Prototype · " + (a.dataset.futureNote || ("θα οδηγεί στο " + a.dataset.future));
      if (out) out.textContent = msg; else toast(msg);
    });
  });

  function toast(msg) {
    var t = document.querySelector("[data-lab-toast]"); if (!t) return;
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("is-on"); }, 3200);
  }

  /* ---------- Lab selector: each choice reloads the page so scenes measure cleanly ---------- */
  var lab = document.querySelector("[data-lab]");
  if (lab) {
    var d = document.documentElement, tgl = lab.querySelector("[data-lab-toggle]"), body = lab.querySelector(".lab-panel__body");
    var names = { h0: "Existing", h1: "Living Dot", h2: "Συνάντηση", existing: "Existing", a: "Η Διαδρομή", b: "Κοντά / Μακριά", c: "Εποχές" };
    lab.querySelector("[data-lab-now]").textContent = names[d.dataset.hero] + " · " + names[d.dataset.te];
    lab.querySelectorAll("[data-set]").forEach(function (b) {
      b.setAttribute("aria-pressed", d.dataset[b.dataset.set] === b.dataset.val ? "true" : "false");
      b.addEventListener("click", function () {
        if (d.dataset[b.dataset.set] === b.dataset.val) return;
        var q = new URLSearchParams(location.search);
        ["hero", "te", "s"].forEach(function (k) { q.set(k, d.dataset[k]); });
        q.set(b.dataset.set, b.dataset.val);
        try { sessionStorage.setItem("labOpen", "1"); sessionStorage.setItem("labGo", b.dataset.set === "hero" ? "top" : "trips"); } catch (err) {}
        location.href = location.pathname + "?" + q.toString();
      });
    });
    var setOpen = function (o) {
      body.hidden = !o; tgl.setAttribute("aria-expanded", o ? "true" : "false"); lab.classList.toggle("is-open", o);
      try { sessionStorage.setItem("labOpen", o ? "1" : ""); } catch (err) {}
    };
    tgl.addEventListener("click", function () { setOpen(body.hidden); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !body.hidden) { setOpen(false); tgl.focus(); } });
    var go = null;
    try { if (sessionStorage.getItem("labOpen") && window.innerWidth >= 900) setOpen(true); go = sessionStorage.getItem("labGo"); sessionStorage.removeItem("labGo"); } catch (err) {}
    if (go === "trips") {
      var tr = document.getElementById("trips");
      if (tr) requestAnimationFrame(function () { window.scrollTo(0, tr.getBoundingClientRect().top + window.scrollY); });
    }
  }

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });

})();
