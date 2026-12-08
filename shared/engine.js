/* along. — tiny motion engine shared by both prototypes (no dependencies).
   - Scenes: [data-scene="pin"] (sticky container) and [data-scene="pass"]
     (progress while the element crosses the viewport) get a --p custom
     property 0→1. Prototype scripts can subscribe with Along.onScene(el, fn).
   - Reveals, video visibility, header tone and the mobile menu.
   - Reduced motion: no scroll-driven transforms, no autoplay; the CSS falls
     back to static compositions (html.rm). Without JS the same static layout
     applies (html.no-js), so content never depends on animation. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var Along = (window.Along = { rm: rmQuery.matches, subs: new Map() });
  /* UI strings: Greek defaults here, English from shared/i18n.js on /en/ pages (Stage 12.1) */
  var T = window.AlongI18n ? window.AlongI18n.t : function (k, el) { return el; };

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  Along.clamp = clamp;
  Along.range = function (p, a, b) { return clamp((p - a) / (b - a), 0, 1); };
  Along.ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  Along.easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  Along.onScene = function (el, fn) {
    if (!el) return;
    var list = Along.subs.get(el) || [];
    list.push(fn); Along.subs.set(el, list);
  };

  /* ---------- Scenes ---------- */
  var scenes = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
  var active = new Set();
  var vh = window.innerHeight;
  var ticking = false;

  function progress(el) {
    var r = el.getBoundingClientRect();
    if (el.dataset.scene === "pin") {
      var total = r.height - vh;
      return total > 0 ? clamp(-r.top / total, 0, 1) : (r.top <= 0 ? 1 : 0);
    }
    return clamp((vh - r.top) / (vh + r.height), 0, 1);
  }
  function update() {
    ticking = false;
    active.forEach(function (el) {
      var p = progress(el);
      if (el._p !== undefined && Math.abs(el._p - p) < .0004) return;
      el._p = p;
      el.style.setProperty("--p", p.toFixed(4));
      var list = Along.subs.get(el);
      if (list) list.forEach(function (fn) { fn(p, el); });
    });
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  Along.refresh = function () {
    vh = window.innerHeight;
    scenes.forEach(function (el) { el._p = undefined; });
    request();
  };

  function startScenes() {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) active.add(e.target); else active.delete(e.target); });
        request();
      }, { rootMargin: "25% 0px 25% 0px" });
      scenes.forEach(function (el) { io.observe(el); });
    } else {
      scenes.forEach(function (el) { active.add(el); });
    }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", Along.refresh);
    // First frame synchronously so nothing jumps after paint.
    scenes.forEach(function (el) { active.add(el); });
    update();
  }
  function staticScenes() {
    scenes.forEach(function (el) {
      el.style.setProperty("--p", "1");
      var list = Along.subs.get(el);
      if (list) list.forEach(function (fn) { fn(1, el, true); });
    });
  }

  /* ---------- Reveals ---------- */
  function startReveals() {
    var items = document.querySelectorAll("[data-reveal]");
    if (Along.rm || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Videos: play only when visible, manual pause wins ---------- */
  function startVideos() {
    var vids = document.querySelectorAll("video[data-autoplay]");
    vids.forEach(function (v) {
      v.muted = true;
      var btn = v.id ? document.querySelector('[data-video-toggle="' + v.id + '"]') : null;
      var label = btn ? btn.querySelector("[data-label]") : null;
      function setBtn(paused) {
        if (!btn) return;
        btn.setAttribute("aria-pressed", paused ? "true" : "false");
        if (label) label.textContent = paused ? T("play", "Αναπαραγωγή") : T("pause", "Παύση");
      }
      if (Along.rm) { v.removeAttribute("autoplay"); v.pause(); v.dataset.userPaused = "1"; setBtn(true); }
      if (btn) btn.addEventListener("click", function () {
        if (v.paused) { v.dataset.userPaused = ""; v.play().catch(function () {}); setBtn(false); }
        else { v.dataset.userPaused = "1"; v.pause(); setBtn(true); }
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting && !v.dataset.userPaused) v.play().catch(function () {});
            else if (!e.isIntersecting) v.pause();
          });
        }, { threshold: .15 }).observe(v);
      }
    });
  }

  /* ---------- Header: scrolled state + tone of the section underneath ---------- */
  function startHeader() {
    var header = document.querySelector("[data-header]");
    if (!header) return;
    var toned = Array.prototype.slice.call(document.querySelectorAll("[data-tone]")).filter(function (el) { return el !== header && !header.contains(el); });
    var queued = false;
    function run() {
      queued = false;
      var y = header.offsetHeight / 2;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      var tone = "light";
      for (var i = 0; i < toned.length; i++) {
        var r = toned[i].getBoundingClientRect();
        if (r.top <= y && r.bottom > y) tone = toned[i].dataset.tone;
      }
      header.dataset.over = tone;
    }
    window.addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(run); } }, { passive: true });
    window.addEventListener("resize", run);
    run();
  }

  /* ---------- Menu (mobile) ---------- */
  function startMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var menu = document.getElementById(toggle ? toggle.getAttribute("aria-controls") : "");
    if (!toggle || !menu) return;
    var closeBtns = menu.querySelectorAll("[data-menu-close], a");
    var label = toggle.querySelector("[data-menu-label]");
    function setLabel(o) { if (label) label.textContent = o ? T("close", "Κλείσιμο") : T("menu", "Μενού"); }
    /* the header toggle stays inside the focus loop: it is the visible close control */
    function focusables() { return [toggle].concat(Array.prototype.slice.call(menu.querySelectorAll("a, button"))); }
    function open() {
      menu.hidden = false; requestAnimationFrame(function () { menu.classList.add("is-open"); });
      toggle.setAttribute("aria-expanded", "true"); doc.classList.add("menu-open");
      setLabel(true);
      var f = focusables(); if (f[1]) f[1].focus();
    }
    function close(returnFocus) {
      menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); doc.classList.remove("menu-open"); setLabel(false);
      setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, Along.rm ? 0 : 420);
      if (returnFocus) toggle.focus();
    }
    toggle.addEventListener("click", function () { toggle.getAttribute("aria-expanded") === "true" ? close(true) : open(); });
    closeBtns.forEach(function (b) { b.addEventListener("click", function () { close(b.hasAttribute("data-menu-close")); }); });
    document.addEventListener("keydown", function (e) {
      if (menu.hidden) return;
      if (e.key === "Escape") close(true);
      if (e.key === "Tab") {
        var f = focusables(), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (m) { if (m.matches && !menu.hidden) close(false); });
  }

  Along.start = function () {
    if (Along.rm) staticScenes(); else startScenes();
    startReveals(); startVideos(); startHeader(); startMenu();
  };
  rmQuery.addEventListener("change", function () { location.reload(); });

  /* ---------- Prototype chip: steps aside while reading downwards ---------- */
  (function () {
    var last = window.scrollY;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      document.documentElement.classList.toggle("chip-away", y > last && y > 300);
      last = y;
    }, { passive: true });
  })();
})();
