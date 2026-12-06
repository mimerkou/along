/* along. Prototype D · Beyond the Shared Journey
   Scene choreography on top of shared/engine.js. Every effect is driven by
   CSS custom properties; without JS or with reduced motion the page is static. */
(function () {
  "use strict";
  var A = window.Along;
  if (!A) return;
  var R = A.range, E = A.ease, EO = A.easeOut;
  var mq = window.matchMedia("(min-width: 900px)");
  function px(v) { return v.toFixed(1) + "px"; }
  function gutter() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gutter")) * 16 || 24; }

  /* ---------- Nav dot ---------- */
  var nav = document.querySelector("[data-dotnav]");
  if (nav) {
    var dot = nav.querySelector(".d-nav__dot");
    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var moveTo = function (a) {
      if (!a) { nav.style.setProperty("--o", 0); return; }
      var nr = nav.getBoundingClientRect(), ar = a.getBoundingClientRect();
      nav.style.setProperty("--x", px(ar.left - nr.left + ar.width / 2 - (dot ? dot.offsetWidth / 2 : 3)));
      nav.style.setProperty("--o", 1);
    };
    var home = function () { moveTo(nav.querySelector("[aria-current]")); };
    links.forEach(function (a) {
      a.addEventListener("mouseenter", function () { moveTo(a); });
      a.addEventListener("focus", function () { moveTo(a); });
    });
    nav.addEventListener("mouseleave", home);
    nav.addEventListener("focusout", function (e) { if (!nav.contains(e.relatedTarget)) home(); });
    home();
  }

  /* ---------- Hero · the letterbox opens into the film ---------- */
  var hero = document.querySelector(".d-hero");
  if (hero) {
    var stage = hero.querySelector(".d-hero__stage"),
        head = hero.querySelector(".d-hero__head"),
        film = hero.querySelector(".d-hero__film"),
        subs = hero.querySelectorAll(".d-sub");
    var rest = { t: 0, x: 0, b: 0 };
    var measure = function () {
      var sh = stage.offsetHeight;
      rest.t = head.offsetTop + head.offsetHeight + sh * .02;
      rest.x = gutter();
      rest.b = sh * .03;
    };
    var setSub = function (i) { subs.forEach(function (s, k) { s.classList.toggle("is-on", k === i); }); };
    measure();
    A.onScene(hero, function (p, el, isStatic) {
      if (isStatic) { setSub(2); return; }
      var e = E(R(p, .05, .7)), f = 1 - e;
      film.style.setProperty("--it", px(rest.t * f));
      film.style.setProperty("--ix", px(rest.x * f));
      film.style.setProperty("--ib", px(rest.b * f));
      stage.style.setProperty("--e", e.toFixed(4));
      stage.style.setProperty("--fade", R(e, .3, .7).toFixed(4));
      setSub(p < .45 ? 0 : p < .72 ? 1 : 2);
    });
    window.addEventListener("resize", function () { measure(); hero._p = undefined; A.refresh(); });
    setSub(0);
  }

  /* ---------- Next · the Dot opens on the path ---------- */
  var next = document.getElementById("next");
  if (next) {
    var frame = next.querySelector("[data-frame]");
    var setMode = function () { next.dataset.scene = mq.matches ? "pin" : "pass"; };
    setMode();
    A.onScene(next, function (p, el, isStatic) {
      var desk = mq.matches;
      var k = isStatic ? 1 : desk ? R(p, .05, .65) : R(p, .1, .5);
      var W = frame.offsetWidth, H = frame.offsetHeight;
      var a = E(R(k, 0, .5)), b = E(R(k, .5, 1));
      var m = Math.min(W, H);
      var d = 14 + (m - 14) * a;
      var fy = Math.max(0, (H - d) / 2 - ((H - m) / 2) * b);
      var fx = Math.max(0, (W - d) / 2 - ((W - m) / 2) * b);
      var fr = (d / 2) * (1 - b) + 3 * b;
      frame.style.setProperty("--fy", px(fy));
      frame.style.setProperty("--fx", px(fx));
      frame.style.setProperty("--fr", px(fr));
      frame.style.setProperty("--dotfill", (1 - R(k, 0, .25)).toFixed(3));
      next.style.setProperty("--k", k.toFixed(4));
      next.style.setProperty("--c", (isStatic ? 1 : E(desk ? R(p, .7, .9) : R(p, .45, .6))).toFixed(4));
      next.style.setProperty("--info", (isStatic || !desk ? 1 : R(p, .45, .7)).toFixed(4));
      if (desk) {
        var fr0 = frame.getBoundingClientRect(), sr = next.getBoundingClientRect();
        next.style.setProperty("--path-w", px(Math.max(0, fr0.left + fr0.width / 2 - sr.left - gutter())));
      }
    });
    mq.addEventListener("change", function () { setMode(); next._p = undefined; A.refresh(); });
  }

  /* ---------- Story · chapters and Connection reveals ---------- */
  var story = document.getElementById("story");
  if (story) {
    var chapters = Array.prototype.slice.call(story.querySelectorAll("[data-chapter]")),
        scenes = Array.prototype.slice.call(story.querySelectorAll("[data-scene-i]")),
        path = story.querySelector(".d-chapters__path"),
        list = story.querySelector("[data-chapters]");
    var setActive = function (i) { chapters.forEach(function (c, k) { c.classList.toggle("is-active", k === i); }); };
    var placePath = function () {
      if (!path || !chapters.length) return;
      var lr = list.getBoundingClientRect();
      var first = chapters[0].getBoundingClientRect(), last = chapters[chapters.length - 1].getBoundingClientRect();
      var top = first.top - lr.top + 21, bottom = last.top - lr.top + 21;
      path.style.setProperty("--pb", px(lr.height - bottom));
      path.style.setProperty("--ph", px(bottom - top));
    };
    A.onScene(story, function (p, el, isStatic) {
      if (!mq.matches || isStatic) return;
      var t1 = E(R(p, .28, .42)), t2 = E(R(p, .6, .74));
      if (scenes[1]) scenes[1].style.setProperty("--t", t1.toFixed(4));
      if (scenes[2]) scenes[2].style.setProperty("--t", t2.toFixed(4));
      setActive(t2 > .5 ? 2 : t1 > .5 ? 1 : 0);
    });
    chapters.forEach(function (c, i) {
      var a = c.querySelector("a");
      a.addEventListener("click", function (ev) {
        if (!mq.matches || A.rm) return; /* stacked layout: native anchor jump */
        ev.preventDefault();
        var top = story.getBoundingClientRect().top + window.scrollY;
        var target = i === 0 ? .1 : i === 1 ? .48 : .82;
        window.scrollTo({ top: top + target * (story.offsetHeight - window.innerHeight), behavior: "smooth" });
      });
    });
    placePath();
    window.addEventListener("resize", placePath);
  }

  /* ---------- Who travels · tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-who]"));
  if (tabs.length) {
    var copy = [
      "Ξεκινάς μόνος, αλλά δεν ταξιδεύεις μόνος. Στόχος μας είναι όλοι να νιώθουν άνετα και να δένουν μεταξύ τους από την πρώτη μέρα.",
      "Ένα ταξίδι για εσάς τους δύο, μέσα σε μια παρέα που σας αφήνει χώρο να το απολαύσετε στον δικό σας ρυθμό.",
      "Φέρτε την παρέα σας. Θα ζήσετε τον προορισμό μαζί και θα γυρίσετε με ακόμη περισσότερους φίλους."
    ];
    var panel = document.getElementById("panel-who"),
        text = document.querySelector("[data-who-text]"),
        imgs = Array.prototype.slice.call(document.querySelectorAll("[data-who-img]"));
    var current = 0;
    var select = function (i, focus) {
      if (i === current) { if (focus) tabs[i].focus(); return; }
      tabs.forEach(function (t, k) {
        t.setAttribute("aria-selected", k === i ? "true" : "false");
        t.tabIndex = k === i ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", tabs[i].id);
      text.style.opacity = 0;
      setTimeout(function () { text.textContent = copy[i]; text.style.opacity = ""; }, A.rm ? 0 : 160);
      imgs.forEach(function (im, k) {
        im.classList.toggle("was-on", k === current);
        im.classList.toggle("is-on", k === i);
      });
      current = i;
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length, to = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") to = (i + 1) % n;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = (i - 1 + n) % n;
        else if (e.key === "Home") to = 0;
        else if (e.key === "End") to = n - 1;
        if (to !== null) { e.preventDefault(); select(to, true); }
      });
    });
  }

  /* ---------- Trips · filter & arrows ---------- */
  var axis = document.querySelector("[data-axis]");
  if (axis) {
    var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var stops = Array.prototype.slice.call(axis.querySelectorAll(".d-stop"));
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        var f = c.dataset.filter;
        chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
        stops.forEach(function (s) { s.classList.toggle("is-dim", f !== "all" && s.dataset.kind !== f); });
      });
    });
    document.querySelectorAll("[data-scroll]").forEach(function (b) {
      b.addEventListener("click", function () {
        var w = stops[0] ? stops[0].offsetWidth : axis.clientWidth * .8;
        axis.scrollBy({ left: w * parseInt(b.dataset.scroll, 10), behavior: A.rm ? "auto" : "smooth" });
      });
    });
  }

  /* ---------- Close · the frame opens ---------- */
  var close = document.getElementById("come-along");
  if (close) {
    A.onScene(close, function (p, el, isStatic) {
      var k = isStatic ? 1 : EO(R(p, .1, .5));
      close.style.setProperty("--ci", ((1 - k) * 18).toFixed(2) + "%");
      close.style.setProperty("--k", k.toFixed(4));
    });
  }

  A.start();
})();
