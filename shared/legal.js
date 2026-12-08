/* along. — Legal Page Template interactions (Stage 11.2). Shared by /participation-terms/ and /privacy-policy/.
   · builds the contents list from the real h2[id] in [data-legal-body] (adding or removing a section needs no other edit)
   · scroll spy: the current section in the list (desktop) or in the sticky bar (mobile); one hairline shows reading progress
   · mobile: the bar opens the full list (Esc / outside tap / choosing a section closes it)
   · section count and reading time from the actual text; print button; preview notes for links to future pages */
(function () {
  "use strict";
  var rm = document.documentElement.classList.contains("rm");
  var EN = document.documentElement.lang === "en"; /* Stage 12.4: /en/participation-terms/, /en/privacy-policy/ */
  var body = document.querySelector("[data-legal-body]"), toc = document.querySelector("[data-legal-toc]");
  if (!body) return;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function slug(t) {
    return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9Ͱ-Ͽ]+/g, "-").replace(/^-|-$/g, "") || "section";
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- 1. Sections → contents ---------- */
  var heads = [].slice.call(body.querySelectorAll(":scope > h2"));
  heads.forEach(function (h, i) { if (!h.id) h.id = slug(h.textContent) + "-" + (i + 1); h.setAttribute("tabindex", "-1"); });

  var n = heads.length;
  document.querySelectorAll("[data-legal-count]").forEach(function (el) { el.textContent = n; });
  var words = (body.textContent || "").trim().split(/\s+/).length;
  document.querySelectorAll("[data-legal-read]").forEach(function (el) { var m = Math.max(1, Math.round(words / 200)); el.textContent = EN ? "about " + m + (m === 1 ? " minute" : " minutes") : "περίπου " + m + " λεπτά"; });

  var list, links = [], barN, barT, barBtn, count;
  if (toc && n) {
    list = toc.querySelector("[data-legal-toc-list]");
    list.innerHTML = heads.map(function (h, i) {
      return '<li><a class="lg-toc__a" href="#' + h.id + '"><span class="lg-toc__n" aria-hidden="true">' + pad(i + 1) + '</span><span class="lg-toc__t">' + esc(h.textContent.trim()) + "</span></a></li>";
    }).join("");
    links = [].slice.call(list.querySelectorAll("a"));
    barBtn = toc.querySelector("[data-legal-toc-bar]");
    barN = toc.querySelector("[data-legal-bar-n]"); barT = toc.querySelector("[data-legal-bar-t]");
    count = toc.querySelector("[data-legal-current]");
    toc.hidden = false;
  } else if (toc) { toc.hidden = true; }

  /* ---------- 2. Mobile bar: open / close the list ---------- */
  var bar = window.matchMedia("(max-width: 999px)");
  function setOpen(open) {
    if (!barBtn) return;
    toc.classList.toggle("is-open", open);
    barBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (barBtn) {
    barBtn.addEventListener("click", function () { setOpen(barBtn.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && toc.classList.contains("is-open")) { setOpen(false); barBtn.focus(); } });
    document.addEventListener("click", function (e) { if (toc.classList.contains("is-open") && !toc.contains(e.target)) setOpen(false); });
    bar.addEventListener("change", function () { setOpen(false); });
  }
  /* choosing a section: close the list, move focus to its heading once the smooth scroll has settled */
  links.forEach(function (a) {
    a.addEventListener("click", function () {
      var h = document.getElementById(a.getAttribute("href").slice(1));
      setOpen(false);
      if (h) setTimeout(function () { h.focus({ preventScroll: true }); }, rm ? 0 : 650);
    });
  });

  /* ---------- 3. Scroll spy + reading progress ---------- */
  var current = -2, queued = false;
  function place(i) {
    links.forEach(function (a, j) { if (j === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    heads.forEach(function (h, j) { h.classList.toggle("is-current", j === i); });
    var k = Math.max(i, 0);
    if (count) count.textContent = pad(k + 1);
    if (barN) barN.textContent = pad(k + 1);
    if (barT) barT.textContent = heads[k].textContent.trim();
    /* keep the active entry visible inside the desktop list when it scrolls on short screens */
    if (i >= 0 && !bar.matches && list && list.scrollHeight > list.clientHeight) {
      var a = links[i], top = a.offsetTop - list.offsetTop;
      if (top < list.scrollTop || top + a.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTo({ top: top - list.clientHeight / 3, behavior: rm ? "auto" : "smooth" });
    }
  }
  function spy() {
    queued = false;
    if (!n) return;
    var line = window.innerHeight * 0.32, i = -1;
    heads.forEach(function (h, j) { if (h.getBoundingClientRect().top <= line) i = j; });
    /* at the very end of the document the last section is current even if its heading never reaches the line */
    var r = body.getBoundingClientRect();
    if (r.bottom <= window.innerHeight + 2) i = n - 1;
    if (i !== current) { current = i; place(i); }
    var p = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height - window.innerHeight * 0.4)));
    if (toc) toc.style.setProperty("--lg-p", p.toFixed(4));
  }
  window.addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(spy); } }, { passive: true });
  window.addEventListener("resize", function () { current = -2; spy(); });
  spy();

  /* ---------- 4. Print, future pages, entrances ---------- */
  document.querySelectorAll("[data-legal-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
  /* links to pages that do not exist yet follow the preview policy (b.js writes the note into the nearest [data-future-out]) */
  body.querySelectorAll("a[data-future]").forEach(function (a) {
    var p = a.parentElement;
    if (p.querySelector("[data-future-out]")) return;
    var out = document.createElement("span");
    out.className = "lg-future"; out.setAttribute("role", "status"); out.setAttribute("aria-live", "polite"); out.setAttribute("data-future-out", "");
    p.appendChild(out);
  });
  var ins = [].slice.call(document.querySelectorAll("[data-lg-in]"));
  if (rm || !("IntersectionObserver" in window)) ins.forEach(function (el) { el.classList.add("is-in"); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    ins.forEach(function (el) { io.observe(el); });
  }
})();
