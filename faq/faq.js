/* along. — /faq/ interactions (Stage 11.1). Relies on shared/faq.js, faq/faq-render.js and shared/engine.js.
   · keeps the static markup in sync with shared/faq.js (re-render only when the data changed since the last build)
   · single-open accordion: the clicked question stays still while the one above collapses (no scroll jumps)
   · deep links /faq/#{question-id} open and reveal that answer
   · category index: scrollspy with the Dot on the track (desktop) or the active chip (mobile strip) */
(function () {
  "use strict";
  var rm = document.documentElement.classList.contains("rm");
  var sec = document.getElementById("questions");
  if (!sec) return;
  var body = sec.querySelector("[data-fx-body]"), navList = sec.querySelector("[data-fx-nav-list]"), nav = sec.querySelector("[data-fx-nav]");

  /* ---------- 1. Data → markup ---------- */
  var R = window.AlongFaqRender, CATS = window.ALONG_FAQ_CATEGORIES, ITEMS = window.ALONG_FAQ;
  if (R && Array.isArray(CATS) && Array.isArray(ITEMS) && R.signature(CATS, ITEMS) !== body.getAttribute("data-fx-sig")) {
    var out = R.render(CATS, ITEMS, document.documentElement.lang); /* Stage 12.4: same data, page language */
    navList.innerHTML = out.nav; body.innerHTML = out.body; body.setAttribute("data-fx-sig", out.sig);
    if (!out.count) { sec.hidden = true; return; }
  }

  /* ---------- 2. Accordions ---------- */
  var btns = [].slice.call(sec.querySelectorAll(".fx-btn"));
  function setOpen(btn, open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.closest(".fx-item").classList.toggle("is-open", open);
  }
  /* one answer open at a time; when the open one sits above, keep the clicked question still while it collapses */
  var hold = 0;
  function holdPosition(btn) {
    if (rm) return;
    cancelAnimationFrame(hold);
    var y0 = btn.getBoundingClientRect().top, t0 = performance.now();
    (function step(t) {
      var d = btn.getBoundingClientRect().top - y0;
      if (Math.abs(d) > 0.5) window.scrollBy({ top: d, behavior: "instant" });
      if (t - t0 < 620) hold = requestAnimationFrame(step);
    })(t0);
  }
  function openOnly(btn) {
    var i = btns.indexOf(btn), above = false;
    btns.forEach(function (b, j) { if (b !== btn && b.getAttribute("aria-expanded") === "true") { if (j < i) above = true; setOpen(b, false); } });
    setOpen(btn, true);
    return above;
  }
  btns.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      if (btn.getAttribute("aria-expanded") === "true") { setOpen(btn, false); return; }
      if (openOnly(btn)) holdPosition(btn);
    });
    btn.addEventListener("keydown", function (e) {
      var n = btns.length, to = null;
      if (e.key === "ArrowDown") to = (i + 1) % n;
      else if (e.key === "ArrowUp") to = (i - 1 + n) % n;
      else if (e.key === "Home") to = 0;
      else if (e.key === "End") to = n - 1;
      if (to !== null) { e.preventDefault(); btns[to].focus(); }
    });
  });

  /* deep link to a question: open it, bring it into view, focus its button */
  function openFromHash(scroll, focus) {
    var id = decodeURIComponent((location.hash || "").slice(1));
    var item = id && document.getElementById(id);
    if (!item || !item.classList.contains("fx-item")) return false;
    var btn = item.querySelector(".fx-btn");
    openOnly(btn);
    if (scroll) requestAnimationFrame(function () { item.scrollIntoView({ block: "start", behavior: "auto" }); if (focus) btn.focus({ preventScroll: true }); });
    return true;
  }
  if (!openFromHash(true) && btns[0]) setOpen(btns[0], true);
  window.addEventListener("hashchange", function () { openFromHash(true, true); });

  /* category index: move focus to the group heading after the jump (the anchor does the scrolling) */
  sec.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-fx-nav]");
    if (!a || a === nav) return;
    var g = document.getElementById(a.getAttribute("data-fx-nav")), h = g && g.querySelector(".fx-gt");
    if (h) setTimeout(function () { h.focus({ preventScroll: true }); }, rm ? 0 : 600);
  });

  /* ---------- 3. Scrollspy ---------- */
  var groups = [].slice.call(sec.querySelectorAll("[data-fx-group]"));
  var links = [].slice.call(sec.querySelectorAll(".fx-nav__a"));
  var strip = window.matchMedia("(max-width: 899px)");
  var current = -1, queued = false;
  function place(i) {
    links.forEach(function (a, j) { if (j === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    if (i < 0) { nav.style.setProperty("--fx-on", "0"); return; }
    var a = links[i];
    if (strip.matches) {
      /* keep the active chip in view inside the strip, without moving the page */
      var list = navList, l = a.offsetLeft, r = l + a.offsetWidth;
      if (l < list.scrollLeft + 8 || r > list.scrollLeft + list.clientWidth - 8) list.scrollTo({ left: Math.max(0, l - 16), behavior: rm ? "auto" : "smooth" });
    } else {
      var y = a.offsetTop + a.offsetHeight / 2;
      nav.style.setProperty("--fx-y", y.toFixed(1) + "px");
      nav.style.setProperty("--fx-fill", y.toFixed(1) + "px");
      nav.style.setProperty("--fx-on", "1");
    }
  }
  function spy() {
    queued = false;
    var line = window.innerHeight * 0.38, i = 0;
    groups.forEach(function (g, j) { if (g.getBoundingClientRect().top <= line) i = j; });
    if (i !== current) { current = i; place(i); }
  }
  window.addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(spy); } }, { passive: true });
  window.addEventListener("resize", function () { current = -2; spy(); });
  spy();

  /* ---------- 4. Entrances ---------- */
  var ins = groups.concat([].slice.call(document.querySelectorAll("[data-fc]")));
  if (rm || !("IntersectionObserver" in window)) ins.forEach(function (el) { el.classList.add("is-in"); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    ins.forEach(function (el) { io.observe(el); });
  }
})();
