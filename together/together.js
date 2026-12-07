/* along. — /together/ · The People Along the Way (Stage 08). Registers its scenes before b.js calls Along.start(). */
(function () {
  "use strict";
  var A = window.Along, RM = A.rm;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var f1 = function (v) { return v.toFixed(1); };
  var onFonts = function (fn) { if (document.fonts && document.fonts.ready) document.fonts.ready.then(fn); };

  /* Wrap the words of an element (text nodes only, skipping sr-only text and inline pictures) */
  function wrapWords(root, cls, inner) {
    var out = [];
    var walk = function (node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            var s = document.createElement("span"); s.className = cls;
            if (inner) { var i = document.createElement("span"); i.className = inner; i.textContent = t; s.appendChild(i); } else s.textContent = t;
            frag.appendChild(s); out.push(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains("sr-only") && !n.classList.contains("gm__pic") && !n.classList.contains("b-dot")) walk(n);
        else if (n.nodeType === 1 && n.classList.contains("gm__pic")) out.push(n);
      });
    };
    walk(root);
    return out;
  }

  /* Catmull-Rom → cubic Bézier through points */
  function smooth(pts) {
    var d = "M" + f1(pts[0].x) + " " + f1(pts[0].y);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += " C " + f1(p1.x + (p2.x - p0.x) / 6) + " " + f1(p1.y + (p2.y - p0.y) / 6) + ", " + f1(p2.x - (p3.x - p1.x) / 6) + " " + f1(p2.y - (p3.y - p1.y) / 6) + ", " + f1(p2.x) + " " + f1(p2.y);
    }
    return d;
  }
  function centre(el, box) {
    var r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, w: r.width, h: r.height, l: r.left - b.left, t: r.top - b.top };
  }

  /* ---------- Hero CTA and any in-page jump: smooth scroll, focus follows ---------- */
  $$("[data-scroll-to]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      var t = document.getElementById(a.dataset.scrollTo); if (!t) return;
      ev.preventDefault();
      t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      setTimeout(function () { t.focus({ preventScroll: true }); }, RM ? 0 : 800);
      if (history.replaceState) history.replaceState(null, "", "#" + t.id);
    });
  });

  /* ================= 01 · Hero · The Thread ================= */
  var gh = $("[data-gh]");
  if (gh) {
    var field = $("[data-gh-field]", gh), svg = $("[data-gh-svg]", gh), trail = $("[data-gh-trail]", gh), hop = $("[data-gh-hop]", gh);
    var title = $("[data-gh-title]", gh), tdot = $("[data-gh-dot]", gh);
    var ORDER = [2, 1, 3, 5, 6, 7, 4];
    var nodes = ORDER.map(function (n) { return $(".gh__n--" + n, gh); }).filter(Boolean);
    var words = wrapWords(title, "gh__w", "gh__wi");
    words.forEach(function (w, i) { w.style.setProperty("--i", i); });
    var base = [], W = 0, H = 0, centreT = null, gather = 0, mx = -9999, my = -9999, intro = RM ? 1 : 0, len = 0, raf = 0;
    var vis = function (n) { return n.offsetParent !== null && getComputedStyle(n).display !== "none"; };
    var measure = function () {
      W = field.clientWidth; H = field.clientHeight;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      base = nodes.map(function (n) { return vis(n) ? { x: n.offsetLeft, y: n.offsetTop, w: n.offsetWidth, n: n } : null; });
      var tr = title.getBoundingClientRect(), fr = field.getBoundingClientRect();
      centreT = { x: tr.left - fr.left + tr.width / 2, y: tr.top - fr.top + tr.height / 2 };
    };
    var paint = function () {
      raf = 0;
      if (!W) measure();
      var pts = [{ x: -40, y: H * (W < 900 ? 0.5 : 0.98) }];
      base.forEach(function (b) {
        if (!b) return;
        var x = b.x + (centreT.x - b.x) * gather * 0.32, y = b.y + (centreT.y - b.y) * gather * 0.32;
        var dx = mx - x, dy = my - y, d = Math.sqrt(dx * dx + dy * dy), pull = Math.max(0, 1 - d / 300);
        x += dx * pull * 0.16; y += dy * pull * 0.16;
        b.n.style.setProperty("--tx", f1(x - b.x) + "px"); b.n.style.setProperty("--ty", f1(y - b.y) + "px");
        b.n.classList.toggle("is-near", d < b.w / 2 + 26);
        pts.push({ x: x, y: y });
      });
      var dr = tdot.getBoundingClientRect(), fr = field.getBoundingClientRect();
      var end = { x: dr.left - fr.left + dr.width / 2, y: dr.top - fr.top + dr.height / 2 };
      pts.push(end);
      trail.setAttribute("d", smooth(pts));
      len = trail.getTotalLength();
      if (intro < 1) {
        trail.style.strokeDasharray = len + " " + len; trail.style.strokeDashoffset = f1(len * (1 - intro));
        var pt = trail.getPointAtLength(len * intro);
        hop.setAttribute("cx", f1(pt.x)); hop.setAttribute("cy", f1(pt.y)); hop.setAttribute("r", f1(dr.width / 2 || 6));
      } else { trail.style.strokeDasharray = ""; trail.style.strokeDashoffset = ""; }
    };
    var kick = function () { if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener("resize", function () { W = 0; kick(); });
    onFonts(function () { W = 0; kick(); });
    if (RM) {
      gh.classList.add("is-ready"); nodes.forEach(function (n) { n.classList.add("is-on"); }); kick();
    } else {
      requestAnimationFrame(function () {
        gh.classList.add("is-ready", "is-travel"); measure();
        var t0 = performance.now() + 450, DUR = 2600, landed = false;
        hop.style.opacity = 1;
        var step = function (t) {
          var k = Math.max(0, Math.min(1, (t - t0) / DUR));
          intro = A.ease(k);
          nodes.forEach(function (n, i) { if (intro >= (i + .2) / (nodes.length + 1.2)) n.classList.add("is-on"); });
          paint();
          if (k < 1) requestAnimationFrame(step);
          else if (!landed) {
            landed = true; hop.style.opacity = 0; gh.classList.remove("is-travel");
            tdot.classList.add("is-land"); intro = 1; paint();
          }
        };
        requestAnimationFrame(step);
      });
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gh.addEventListener("pointermove", function (e) { var r = field.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; kick(); });
        gh.addEventListener("pointerleave", function () { mx = my = -9999; kick(); });
      }
      A.onScene(gh, function (p, el, isStatic) { if (isStatic) return; gather = A.easeOut(A.range(p, 0.5, 0.92)); kick(); });
    }
  }

  /* ================= 02 · How it all began · two lines meet ================= */
  var gs = $("[data-gs]");
  if (gs) {
    var gsSvg = $("[data-gs-svg]", gs), gl = $$("[data-gs-l]", gs), meet = $("[data-gs-meet]", gs);
    var la = $("[data-gs-a] .gs__img", gs), lb = $("[data-gs-b] .gs__img", gs), turn = $("[data-gs-turn]", gs);
    var both = $(".gs__both", gs), textB = $(".gs__text--b", gs), wide = $("[data-gs-wide]", gs);
    var geo = null;
    var build = function () {
      var W = gs.clientWidth, H = gs.clientHeight;
      gsSvg.setAttribute("viewBox", "0 0 " + W + " " + H);
      var a = centre(la, gs), b = centre(lb, gs), t = centre(turn, gs), wd = centre(wide, gs);
      var fa = centre(la.parentNode, gs), fb = centre(lb.parentNode, gs);
      var ta = centre($(".gs__text--a", gs), gs), below = ta.t > Math.max(fa.t + fa.h, fb.t + fb.h) - 10;
      var A0 = { x: a.x, y: (below ? ta.t + ta.h : fa.t + fa.h) + 16 }, B0 = { x: b.x, y: (below ? ta.t + ta.h : fb.t + fb.h) + 16 }, M = { x: t.x, y: t.t + 4 };
      var mob = W < 900;
      var bend = mob ? 70 : 130;
      gl[0].setAttribute("d", "M" + f1(A0.x) + " " + f1(A0.y) + " L " + f1(A0.x) + " " + f1(Math.max(A0.y, M.y - bend * 1.6)) + " C " + f1(A0.x) + " " + f1(M.y - bend * .4) + ", " + f1(M.x) + " " + f1(M.y - bend * .9) + ", " + f1(M.x) + " " + f1(M.y));
      gl[1].setAttribute("d", "M" + f1(B0.x) + " " + f1(B0.y) + " L " + f1(B0.x) + " " + f1(Math.max(B0.y, M.y - bend * 1.6)) + " C " + f1(B0.x) + " " + f1(M.y - bend * .4) + ", " + f1(M.x) + " " + f1(M.y - bend * .9) + ", " + f1(M.x) + " " + f1(M.y));
      /* after the turn: one line, through the gap beside the text, down to the group */
      var o0 = { x: t.x, y: t.t + t.h + 22 }, endY = wd.t - 18, gx;
      if (mob) gx = W - Math.max(14, parseFloat(getComputedStyle(gs).paddingRight) / 2);
      else { var bb = centre(both, gs), tb = centre(textB, gs); gx = (bb.l + bb.w + tb.l) / 2; }
      var mid = (o0.y + endY) / 2;
      gl[2].setAttribute("d", "M" + f1(o0.x) + " " + f1(o0.y) + " C " + f1(o0.x) + " " + f1(o0.y + 70) + ", " + f1(gx) + " " + f1(o0.y + 40) + ", " + f1(gx) + " " + f1(Math.min(mid, o0.y + 140)) + " L " + f1(gx) + " " + f1(endY - 60) + " C " + f1(gx) + " " + f1(endY - 20) + ", " + f1(wd.x) + " " + f1(endY - 40) + ", " + f1(wd.x) + " " + f1(endY));
      meet.setAttribute("cx", f1(M.x)); meet.setAttribute("cy", f1(M.y));
      geo = { lens: gl.map(function (p) { var L = p.getTotalLength(); p.style.strokeDasharray = L + " " + L; return L; }), y0: [A0.y, B0.y, o0.y], y1: [M.y, M.y, endY], wd: wd };
    };
    window.addEventListener("resize", function () { geo = null; });
    onFonts(function () { geo = null; A.refresh(); });
    A.onScene(gs, function (p, el, isStatic) {
      if (!geo) build();
      var top = gs.getBoundingClientRect().top, head = window.innerHeight * 0.72 - top;
      gl.forEach(function (path, i) {
        var k = isStatic ? 1 : A.clamp((head - geo.y0[i]) / (geo.y1[i] - geo.y0[i]), 0, 1);
        path.style.strokeDashoffset = f1(geo.lens[i] * (1 - k));
        if (i === 1) { meet.style.opacity = k >= 1 ? 1 : 0; meet.style.transform = k >= 1 ? "scale(1)" : "scale(.3)"; }
      });
      var wk = isStatic ? 1 : A.clamp((head + window.innerHeight * 0.1 - geo.wd.t) / (geo.wd.h + 1), 0, 1);
      wide.style.setProperty("--wk", wk.toFixed(3));
    });
    if (!RM) meet.style.transition = "opacity .4s, transform .7s cubic-bezier(.34,1.45,.5,1)";
  }

  /* ================= 03 · Manifesto ================= */
  /* belief 01 and 04: the words rise line by line, once (each word clipped, delay set by its line) */
  var lineSets = $$("[data-gm-lines]").map(function (el) { return wrapWords(el, "gm__ln", "gm__lni"); });
  var setLines = function () {
    lineSets.forEach(function (ws) {
      var top = null, l = -1;
      ws.forEach(function (w) { if (w.offsetTop !== top) { top = w.offsetTop; l++; } w.style.setProperty("--l", l); });
    });
  };
  setLines(); window.addEventListener("resize", setLines); onFonts(setLines);
  var onceIn = function (els, th) {
    if (RM || !("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: th || 0.3 });
    els.forEach(function (el) { io.observe(el); });
  };
  onceIn($$("[data-gm-lines]").concat($$("[data-gm-face]")), 0.35);

  /* belief 02: the discovery you are on opens its picture in the big frame.
     Desktop: the block is pinned and its progress walks the five lines; hover previews a line, leaving the list returns to the scroll.
     Mobile: the frame sits on top and the line nearest the reading line wins. */
  var disc = $("[data-gm-disc]");
  if (disc) {
    var items = $$(".gm__item", disc), phs = $$("[data-gm-ph]", disc), num = $("[data-gm-n]", disc), list = $(".gm__list", disc);
    var bars = $$(".gm__bars i", disc), rail = $(".gm__rail", disc), cur = -1, hovering = false, scrollI = 0;
    var mqD = window.matchMedia("(min-width: 900px)");
    var place = function (i) {
      if (!rail) return;
      var it = items[i], top = it.offsetTop + it.offsetHeight / 2;
      rail.style.setProperty("--dy", top.toFixed(1) + "px");
    };
    var roll = function () {
      if (RM || !num) return;
      num.classList.toggle("is-roll", false); void num.offsetWidth; num.classList.toggle("is-roll", true);
    };
    var show = function (i) {
      if (i === cur) return;
      phs.forEach(function (ph, k) { ph.classList.toggle("was-on", k === cur); ph.classList.toggle("is-on", k === i); });
      items.forEach(function (it, k) { it.classList.toggle("is-on", k === i); });
      bars.forEach(function (b, k) { b.style.setProperty("--f", k <= i ? 1 : 0); });
      if (num) num.textContent = "0" + (i + 1);
      if (cur > -1) roll();
      place(i);
      cur = i;
    };
    var pickMobile = function () {
      var line = window.innerHeight * 0.7, best = 0, bd = 1e9;
      items.forEach(function (it, k) { var r = it.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - line); if (d < bd) { bd = d; best = k; } });
      return best;
    };
    var sync = function () { if (!hovering) show(scrollI); };
    show(0);
    if (!RM) {
      A.onScene(disc, function (p) {
        if (!mqD.matches) return;
        var q = Math.min(1, Math.max(0, (p - 0.04) / 0.9));
        scrollI = Math.min(items.length - 1, Math.floor(q * items.length));
        if (rail) rail.style.setProperty("--rp", q.toFixed(4));
        sync();
      });
      var qd = false;
      window.addEventListener("scroll", function () {
        if (mqD.matches || qd) return;
        qd = true; requestAnimationFrame(function () { qd = false; scrollI = pickMobile(); sync(); });
      }, { passive: true });
      window.addEventListener("resize", function () { if (cur > -1) place(cur); });
    }
    if (list && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      items.forEach(function (it, k) { it.addEventListener("pointerenter", function () { hovering = true; show(k); }); });
      list.addEventListener("pointerleave", function () { hovering = false; sync(); });
    }
  }

  /* belief 03: a window opens into the whole screen; the words are read on the light of the shore */
  var reads = $$("[data-gm-read]").map(function (sc) { return { el: sc, items: wrapWords($(".gm__text", sc), "gm__wd"), lit: -1 }; });
  var light = function (r, k) {
    var n = Math.round(k * r.items.length);
    if (n === r.lit) return; r.lit = n;
    r.items.forEach(function (it, i) { it.classList.toggle("is-lit", i < n); });
  };
  var open = $("[data-gm-open]");
  if (open) {
    var win = $("[data-gm-window]", open), inScene = $("[data-gm-in]", open);
    var pinnedRead = reads[0];
    A.onScene(open, function (p, el, isStatic) {
      var W = el.clientWidth, H = window.innerHeight, mob = W < 900;
      var k = isStatic ? 1 : A.ease(A.range(p, 0, 0.42));
      var pw = mob ? W * 0.78 : Math.min(W * 0.48, 680), ph = Math.min(pw * (mob ? 0.62 : 0.5), H * 0.6);
      win.style.setProperty("--wx", f1((W - pw) / 2 * (1 - k)) + "px");
      win.style.setProperty("--wy", f1((H - ph) / 2 * (1 - k)) + "px");
      win.style.setProperty("--wr", f1(ph / 2 * (1 - k)) + "px");
      win.style.setProperty("--ws", (1.12 - 0.12 * k).toFixed(3));
      win.style.setProperty("--wv", k.toFixed(3));
      inScene.style.opacity = isStatic ? 1 : A.range(p, 0.34, 0.46).toFixed(3);
      if (pinnedRead) light(pinnedRead, isStatic ? 1 : A.range(p, 0.44, 0.88));
    });
  }

  /* ================= 04 · Konstantinos · the frame drawn by two lines ================= */
  var gk = $("[data-gk]");
  if (gk) {
    var T = window.ALONG_TOGETHER || {}, team = (T.team || []).filter(function (m) { return m && m.status === "publish"; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
    var founder = team.filter(function (m) { return m.kind === "founder"; })[0];
    if (founder) {
      if (founder.name) $("[data-gk-name]", gk).textContent = founder.name;
      if (founder.role) $("[data-gk-role]", gk).textContent = founder.role;
      if (founder.portrait && founder.portrait.src) {
        var ph = $("[data-gk-ph]", gk);
        ph.innerHTML = '<img class="gk__photo" src="' + esc(founder.portrait.src) + '"' + (founder.portrait.srcset ? ' srcset="' + esc(founder.portrait.srcset) + '" sizes="(min-width: 900px) 38vw, 90vw"' : "") + ' alt="' + esc(founder.portrait.alt || founder.name) + '" loading="lazy" decoding="async">';
      }
    }
    var others = team.filter(function (m) { return m.kind !== "founder" && m.name; });
    if (others.length) {
      $("[data-gk-people]", gk).innerHTML = others.map(function (m) { return "<li><b>" + esc(m.name) + "</b><span>" + esc(m.role || "") + "</span></li>"; }).join("");
      $("[data-gk-more]", gk).hidden = false;
    }
    var kSvg = $("[data-gk-svg]", gk), kl = $$(".gk__l", gk), frame = $(".gk__frame", gk);
    var drawFrame = function () {
      var w = frame.offsetWidth, h = frame.offsetHeight, c = w / 2;
      kSvg.setAttribute("viewBox", "0 0 " + w + " " + h); kSvg.style.height = h + "px";
      kl[0].setAttribute("d", "M" + f1(c) + " 0 H 0 V " + h + " H " + f1(c));
      kl[1].setAttribute("d", "M" + f1(c) + " 0 H " + w + " V " + h + " H " + f1(c));
    };
    drawFrame(); window.addEventListener("resize", drawFrame);
    if (RM || !("IntersectionObserver" in window)) gk.classList.add("is-in");
    else new IntersectionObserver(function (es, io) { if (es[0].isIntersecting) { gk.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.25 }).observe($("[data-gk-portrait]", gk));
  }

  /* ================= 05 · Room for you · the moments close into a circle and leave one place open ================= */
  var gr = $("[data-gr]"), circ = $("[data-gr-circle]");
  if (gr && circ) {
    var stage = $(".gr__stage", circ), seats = $$("[data-gr-m]", circ), centreEl = $("[data-gr-centre]", circ), mqC = window.matchMedia("(min-width: 900px)");
    var TILT = [-3, 2.5, -2, 3, -2.5, 1.5];
    var ring = function (p, isStatic) {
      if (!mqC.matches || isStatic) {
        seats.forEach(function (el) { ["--x", "--y", "--r", "--o"].forEach(function (k) { el.style.removeProperty(k); }); });
        return;
      }
      var W = stage.clientWidth, H = stage.clientHeight, rx = Math.min(W * 0.34, 560), ry = (H - 72) * 0.3;
      var k = A.easeOut(A.range(p, 0.02, 0.5));              // gathering
      var spin = (1 - k) * -38 + A.range(p, 0.5, 1) * 14;    // they spiral in, then the circle keeps turning slowly
      seats.forEach(function (el, i) {
        var a = (parseFloat(el.dataset.grM) + spin) * Math.PI / 180, far = 1 + (1 - k) * (0.9 + (i % 3) * 0.25);
        var x = Math.cos(a) * rx * far, y = Math.sin(a) * ry * far, slot = el.classList.contains("gr__slot");
        el.style.setProperty("--x", f1(x) + "px");
        el.style.setProperty("--y", f1(y) + "px");
        el.style.setProperty("--r", f1(TILT[i] + (1 - k) * (i % 2 ? 16 : -16)) + "deg");
        if (!slot) el.style.setProperty("--o", (0.35 + 0.65 * A.range(p, 0, 0.18)).toFixed(3));
      });
      stage.style.setProperty("--rx", f1(rx) + "px"); stage.style.setProperty("--ry", f1(ry) + "px");
      stage.style.setProperty("--ok", A.range(p, 0.3, 0.5).toFixed(3));
      stage.style.setProperty("--so", A.range(p, 0.42, 0.56).toFixed(3));
      stage.style.setProperty("--ds", A.easeOut(A.range(p, 0.56, 0.66)).toFixed(3));
      centreEl.style.setProperty("--t", A.easeOut(A.range(p, 0.5, 0.64)).toFixed(3));
      centreEl.style.setProperty("--n", A.easeOut(A.range(p, 0.64, 0.78)).toFixed(3));
    };
    A.onScene(circ, function (p, el, isStatic) { ring(p, isStatic); });
    mqC.addEventListener && mqC.addEventListener("change", function () { A.refresh(); if (!mqC.matches) ring(0, true); });
  }

  /* ================= 06 · Final invitation · one open invitation, the photo drifts as you pass ================= */
  var gi = $("[data-gi]");
  if (gi) {
    var pimg = $(".gi__pimg img", gi);
    A.onScene(gi, function (p, el, isStatic) {
      if (!isStatic && pimg) pimg.style.setProperty("--gy", f1((p - 0.5) * -60) + "px");
    });
    onceIn([gi], 0.25);
  }
})();
