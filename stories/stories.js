/* along. — /stories/ · Along Stories, A Collection of Memories (Stage 09). Runs before b.js (which calls Along.start()).
   Data: only window.ALONG_EXPERIENCES through the shared lifecycle resolver (AlongData.completed): published, completed
   trips and events, newest first by completion date. Upcoming, ongoing, postponed, cancelled and unpublished never show.
   No story list of its own: every story links to its existing single trip / event page.
   Media partition (so the page does not repeat itself), per experience:
     collection cover   = storyImage (authentic) → image (authentic) → storyImage (labelled demo)
     cover leaf-through = journeyMedia + hero image (authentic only, on hover)
     hero memory wall   = highlights media (authentic), then gallery if needed, then the labelled demo pool
     moments            = storyMoments (optional editorial pick), then gallery (authentic only)
   "Authentic" = no `source` flag (ai / destination / demo) and not a destination-imagery experience.
   Review aid: ?preview=0|1|2|3 limits the real stories, ?preview=many adds labelled fictional samples. */
(function () {
  "use strict";
  var A = window.Along, D = window.AlongData, EXP = window.ALONG_EXPERIENCES || [], CFG = window.ALONG_STORIES_PAGE || {};
  if (!A || !D) return;
  var M = "/shared/media/";
  var mqDesk = window.matchMedia("(min-width: 900px)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var preview = new URLSearchParams(location.search).get("preview");
  var ARROW = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  /* Stage 12.3 · /en/stories/: D (along-data.js) already gives English, /en/-linked entries; the page's own labels follow L(greek, english) */
  var EN = D.lang === "en";
  function L(el, en) { return EN ? en : el; }
  var MON = EN ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] : ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μάι", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"];
  var QO = L("«", "“"), QC = L("»", "”");

  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function isVid(p) { return /(^|\/)v-[^\/]+$/.test(p || ""); }
  function srcset(p) { return 'src="' + M + p + '-800.webp" srcset="' + M + p + "-800.webp 800w, " + M + p + '-1600.webp 1600w"'; }
  function media(m, cls, sizes, lazy) {
    if (m.video) return '<video class="' + cls + '" muted loop playsinline preload="none" poster="' + M + m.video + '.webp" data-src="' + M + m.video + '.mp4"></video>';
    return '<img class="' + cls + '" ' + srcset(m.src) + ' sizes="' + sizes + '" alt="" ' + (lazy ? 'loading="lazy" ' : "") + 'decoding="async">';
  }
  function key(m) { return m.video || m.src; }
  /* display: the whole span (Απρ – Μάι 2026). Ordering still follows the end date (D.endOf). */
  function stamp(x) { return D.monthShort(x); }
  function ym(iso) { var p = String(iso).split("-"); return MON[+p[1] - 1] + " " + p[0]; }
  function authentic(m, x) { return !!m && !m.source && !x.demo && x.mediaKind !== "destination"; }
  function norm(m, x) { /* { src | video, alt } from any media shape, null if not authentic */
    if (!m || !authentic(m, x)) return null;
    var o = m.video ? { video: m.video } : (m.src ? { src: m.src } : null);
    if (!o) return null;
    o.alt = m.alt || ""; o.x = x; return o;
  }
  function fromPath(p, x) { var o = isVid(p) ? { video: p } : { src: p }; o.alt = ""; o.x = x; return o; }
  function altOf(p, x) { /* find the alt text of a path anywhere in the experience */
    var all = [].concat(x.gallery || [], x.journeyMedia || [], (x.highlights || []).map(function (h) { return h.media || {}; }));
    for (var i = 0; i < all.length; i++) if (all[i].src === p || all[i].video === p) return all[i].alt || "";
    return "";
  }
  function interleave(lists) {
    var out = [], i = 0, more = true;
    while (more) { more = false; lists.forEach(function (l) { if (l[i]) { out.push(l[i]); more = true; } }); i++; }
    return out;
  }

  /* ---------- Data ---------- */
  var done = D.completed();
  if (preview && /^[0-3]$/.test(preview)) done = done.slice(0, +preview);
  var samples = preview === "many" ? (CFG.previewSamples || []).map(function (s, i) {
    var o = {}, k; for (k in s) if (k !== "en") o[k] = s[k];
    if (EN && s.en) for (k in s.en) o[k] = s.en[k];
    o.id = "sample-" + i; o.demo = true; o.storyImageSource = "demo"; o.url = "#collection"; return o;
  }) : [];
  var stories = done.concat(samples).sort(function (a, b) { return D.endOf(a) < D.endOf(b) ? 1 : D.endOf(a) > D.endOf(b) ? -1 : 0; });
  var used = {};

  function cover(x) {
    var ok = !x.demo && x.mediaKind !== "destination";
    if (x.storyImage && !x.storyImageSource && ok) return { p: x.storyImage, credit: x.storyImageCredit || "" };
    if (x.image && !x.imageSource && ok) return { p: x.image, credit: x.imageCredit || "" };
    if (x.storyImage) return { p: x.storyImage, label: x.demo ? L("Ενδεικτική καταχώριση", "Illustrative entry") : L("Ενδεικτική φωτογραφία", "Illustrative photo") };
    return { p: x.image, label: x.mediaKind === "destination" ? L("Φωτογραφία προορισμού", "Destination photo") : "" };
  }
  stories.forEach(function (x) { x._cover = cover(x); used[x._cover.p] = 1; });
  /* the photo essay of each story: its cover, then up to three gallery moments spread across the gallery
     (photos only; the clips and the storyMoments stay for «The Moments In Between») */
  stories.forEach(function (x) {
    var c = x._cover, first = isVid(c.p) ? { video: c.p } : { src: c.p };
    first.alt = (x.demo ? "" : altOf(c.p, x)) || x.region || x.place || ""; first.label = c.label; first.credit = c.credit;
    var keep = {}; (x.storyMoments || []).forEach(function (p) { keep[p] = 1; });
    var pool = x.demo ? [] : (x.gallery || []).map(function (m) { return norm(m, x); }).filter(function (m) { return m && m.src && !keep[m.src] && !used[m.src]; });
    var picks = [], want = Math.min(3, pool.length);
    for (var k = 0; k < want; k++) picks.push(pool[Math.floor((k + .5) * pool.length / want)]);
    picks.forEach(function (m) { used[m.src] = 1; });
    x._essay = [first].concat(picks);
  });

  /* ================= 01 · Hero · The Memory Wall ================= */
  var sw = document.querySelector("[data-sw]"), wall = sw && sw.querySelector("[data-sw-wall]");
  var heroPicks = [];
  /* editorial prints (CFG.hero.media): `exp` borrows place and dates from a completed record; a print without a record yet
     carries its own { place, placeEn, start, end } for the caption only. It never becomes a story, a filter or a link. */
  function sourceOf(m, real) {
    if (m.exp) return real.filter(function (x) { return x.id === m.exp; })[0] || {};
    if (m.place) return { place: EN ? m.placeEn : m.place, start: m.start, end: m.end };
    return m.x || real[0] || {};
  }
  (function pickHero() {
    var real = done.filter(function (x) { return !x.demo; });
    var override = (CFG.hero && CFG.hero.media) || [];
    var pool;
    if (override.length) pool = override.map(function (m) { var o = m.video ? { video: m.video } : { src: m.src }; o.alt = (EN ? m.altEn : m.alt) || ""; o.x = sourceOf(m, real); return o; });
    else {
      pool = interleave(real.map(function (x) { return (x.highlights || []).map(function (h) { return norm(h.media, x); }).filter(Boolean); }));
      if (pool.length < 9) pool = pool.concat(interleave(real.map(function (x) { return (x.gallery || []).map(function (m) { return norm(m, x); }).filter(Boolean); })));
    }
    var vids = 0, seen = {};
    pool.forEach(function (m) {
      if (heroPicks.length >= 9 || used[key(m)] || seen[key(m)]) return;
      if (m.video && vids >= 2) return;
      if (m.video) vids++;
      seen[key(m)] = 1; heroPicks.push(m);
    });
    if (heroPicks.length < 4) (CFG.demoPool || []).forEach(function (d) { /* safe fallback: labelled demo images */
      if (heroPicks.length < 5) heroPicks.push({ src: d.src, alt: (EN ? d.altEn : d.alt) || "", demo: true, x: {} });
    });
    heroPicks.forEach(function (m) { used[key(m)] = 1; });
  })();

  if (wall && heroPicks.length) {
    /* chronological order for the row (oldest → newest), the wall order is the pick order */
    var chron = heroPicks.map(function (m, i) { return { m: m, i: i }; }).sort(function (a, b) {
      var ea = a.m.x && a.m.x.start ? D.endOf(a.m.x) : "9", eb = b.m.x && b.m.x.start ? D.endOf(b.m.x) : "9";
      return ea < eb ? -1 : ea > eb ? 1 : a.i - b.i;
    });
    var rowIndex = {}; chron.forEach(function (c, r) { rowIndex[c.i] = r; });
    wall.dataset.count = heroPicks.length;
    wall.innerHTML = heroPicks.map(function (m, i) {
      var x = m.x || {}, cap = m.demo ? L("Ενδεικτική φωτογραφία", "Illustrative photo") : (x.place ? esc(x.place) + " · " + stamp(x) : "");
      var vid = m.video ? '<video class="sw-img" muted loop playsinline preload="metadata" poster="' + M + m.video + '.webp" data-src="' + M + m.video + '.mp4"></video>' : "";
      return '<figure class="sw-p sw-p--' + (i + 1) + (m.demo ? " is-demo" : "") + '" data-sw-p data-row="' + rowIndex[i] + '"><span class="sw-print">' +
        '<span class="sw-ph">' + (vid || '<img class="sw-img" ' + srcset(m.src) + ' sizes="(min-width: 900px) 22vw, 40vw" alt="" decoding="async"' + (i < 5 ? ' fetchpriority="high"' : "") + ">") + "</span>" +
        '<figcaption class="sw-cap meta">' + cap + "</figcaption></span></figure>";
    }).join("");
    var real = done.filter(function (x) { return !x.demo; });
    var range = sw.querySelector("[data-sw-range]");
    if (range && real.length) range.textContent = real.length === 1 ? stamp(real[0]) : (function () {
      var span = real.concat(heroPicks.map(function (m) { return m.x || {}; }).filter(function (x) { return x.start; })); /* the row may hold editorial prints newer than the archive */
      var s0 = span.map(function (x) { return x.start; }).sort()[0], e1 = span.map(D.endOf).sort().pop();
      return ym(s0) === ym(e1) ? ym(s0) : ym(s0) + " — " + ym(e1);
    })();
  }
  if (sw && wall) (function heroMotion() {
    var prints = Array.prototype.slice.call(wall.querySelectorAll("[data-sw-p]"));
    var stage = sw.querySelector("[data-sw-stage]");
    /* develop: each print surfaces like a photograph once its image is ready */
    prints.forEach(function (p, i) {
      var el = p.querySelector(".sw-img"), go = function () { setTimeout(function () { p.classList.add("is-dev"); }, A.rm ? 0 : 140 + i * 130); };
      if (el.tagName === "VIDEO") { el.src = el.dataset.src; el.addEventListener("loadeddata", go, { once: true }); setTimeout(go, 2400); if (!A.rm) el.play().catch(function () {}); }
      else if (el.complete) go(); else { el.addEventListener("load", go, { once: true }); el.addEventListener("error", go, { once: true }); setTimeout(go, 2400); }
    });
    if (A.rm) { prints.forEach(function (p) { p.classList.add("is-dev"); }); return; }
    var geo = [], t = 0, mx = 0, my = 0, tx = 0, ty = 0, raf = 0;
    var textEl = stage.querySelector(".sw-text");
    function fit() { /* desktop: the wall ends above the words, and the prints scale to the room they have */
      if (!mqDesk.matches) { wall.style.bottom = ""; wall.style.removeProperty("--k"); return; }
      var free = textEl.offsetTop - 24;
      wall.style.bottom = (stage.clientHeight - free).toFixed(0) + "px";
      wall.style.setProperty("--k", Math.min(1, (free - wall.offsetTop) / 560).toFixed(3));
    }
    function measure() {
      fit();
      var W = stage.clientWidth, H = stage.clientHeight, n = prints.length;
      geo = prints.map(function (p) {
        return { cx: p.offsetLeft, cy: p.offsetTop + wall.offsetTop, w: p.offsetWidth, h: p.offsetHeight, r: parseFloat(getComputedStyle(p).getPropertyValue("--r")) || 0, d: parseFloat(getComputedStyle(p).getPropertyValue("--d")) || 1, row: +p.dataset.row };
      });
      if (!mqDesk.matches) return;
      /* the row: same height, natural widths, centred, in chronological order */
      var gap = Math.max(10, W * .009), wt = wall.offsetTop, wh = wall.offsetHeight, hh = Math.min(H * .22, 210, wh * .62), total;
      var widths = geo.map(function (g) { return hh * g.w / g.h; });
      total = widths.reduce(function (a, b) { return a + b; }, 0) + gap * (n - 1);
      var maxW = W * .9; if (total > maxW) { var k = maxW / total; hh *= k; widths = widths.map(function (w) { return w * k; }); total = maxW; }
      var order = geo.map(function (g, i) { return i; }).sort(function (a, b) { return geo[a].row - geo[b].row; });
      var x = (W - total) / 2, y = wt + wh / 2;
      order.forEach(function (i) { var g = geo[i]; g.tx = x + widths[i] / 2; g.ty = y; g.ts = widths[i] / g.w; x += widths[i] + gap; });
    }
    function paint() {
      raf = 0;
      tx += (mx - tx) * .08; ty += (my - ty) * .08;
      var desk = mqDesk.matches, e = desk ? A.ease(t) : 0;
      prints.forEach(function (p, i) {
        var g = geo[i]; if (!g) return;
        var px = tx * 16 * g.d * (1 - e), py = ty * 11 * g.d * (1 - e);
        var dx = desk ? (g.tx - g.cx) * e : 0, dy = desk ? (g.ty - g.cy) * e : -t * 40 * g.d;
        var sc = desk ? 1 + (g.ts - 1) * e : 1;
        p.style.transform = "translate3d(calc(-50% + " + (dx + px).toFixed(1) + "px), calc(-50% + " + (dy + py).toFixed(1) + "px), 0) rotate(" + (g.r * (1 - e)).toFixed(2) + "deg) scale(" + sc.toFixed(4) + ")";
      });
      sw.style.setProperty("--row", e.toFixed(3));
      if (Math.abs(mx - tx) > .002 || Math.abs(my - ty) > .002) raf = requestAnimationFrame(paint);
    }
    function req() { if (!raf) raf = requestAnimationFrame(paint); }
    A.onScene(sw, function (p) { t = mqDesk.matches ? A.range(p, .06, .8) : p; req(); });
    if (finePointer.matches) stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; req();
    });
    stage.addEventListener("pointerleave", function () { mx = 0; my = 0; req(); });
    function reset() { prints.forEach(function (p) { p.style.transform = ""; }); measure(); req(); }
    window.addEventListener("resize", function () { clearTimeout(reset._t); reset._t = setTimeout(reset, 120); });
    mqDesk.addEventListener("change", reset);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reset);
    measure(); paint();
    /* the hero videos pause when the wall is off screen */
    var hv = wall.querySelectorAll("video");
    if (hv.length && "IntersectionObserver" in window) new IntersectionObserver(function (es) {
      es.forEach(function (en) { hv.forEach(function (v) { if (en.isIntersecting) v.play().catch(function () {}); else v.pause(); }); });
    }, { threshold: .05 }).observe(stage);
  })();

  /* ================= 02 · The Stories Collection ================= */
  var sc = document.getElementById("collection"), list = sc && sc.querySelector("[data-sc-list]");
  var PAGE = 5; /* the latest story + four */
  var state = { type: "all", year: "all", shown: PAGE };
  function yearOf(x) { return D.endOf(x).slice(0, 4); }
  function filtered() {
    return stories.filter(function (x) { return (state.type === "all" || x.type === state.type) && (state.year === "all" || yearOf(x) === state.year); });
  }
  /* each experience is told as a short photo essay: its story line, a few moments with their own captions, the facts last */
  function storyHTML(x, i, feature, flip) {
    var title = x.storyTitle || x.title, cat = x.storyCategory || (x.type === "trip" ? L("Ταξίδι", "Trip") : L("Δράση", "Event"));
    var excerpt = x.storyExcerpt || x.summary || "", kind = x.type === "trip" ? L("Ταξίδι", "Trip") : L("Δράση", "Event");
    var href = 'href="' + esc(x.url) + '"' + (x.demo ? ' data-sample aria-disabled="true"' : "");
    var ess = (x._essay || []).slice(0, feature ? 4 : 3), n = ess.length;
    var SZ = { 4: ["34vw", "25vw", "25vw", "17vw"], 3: ["50vw", "25vw", "25vw"], 2: ["58vw", "34vw"], 1: ["66vw"] }[n] || ["50vw"];
    var no = ("0" + (i + 1)).slice(-2);
    var figs = ess.map(function (m, k) {
      return '<figure class="sc-fig sc-fig--' + (k + 1) + '" data-f="' + k + '"><a class="sc-frame" ' + href + ' tabindex="-1" aria-hidden="true"><span class="sc-media">' +
        media(m, "sc-img", "(min-width: 900px) " + SZ[k] + ", " + (k ? "50vw" : "100vw"), true) + "</span>" +
        (n > 1 ? '<span class="sc-fno meta">' + (k + 1) + "</span>" : "") +
        (m.label ? '<span class="sc-label meta">' + esc(m.label) + "</span>" : "") +
        (m.credit ? '<span class="sc-credit">' + esc(m.credit) + "</span>" : "") + "</a></figure>";
    }).join("");
    var key = n > 1 ? '<ol class="sc-key">' + ess.map(function (m, k) { return '<li data-f="' + k + '"><span class="sc-key__n meta">' + (k + 1) + "</span>" + esc(m.alt) + "</li>"; }).join("") + "</ol>"
      : (ess[0] && ess[0].alt ? '<p class="sc-key sc-key--one">' + esc(ess[0].alt) + "</p>" : "");
    var days = x.start ? D.duration(x) : "";
    return '<article class="sc-item sc-story' + (feature ? " is-feature" : "") + (flip ? " is-flip" : "") + (x.demo ? " is-sample" : "") + '" data-kind="' + x.type + '">' +
      '<header class="sc-shead">' + (feature ? '<p class="sc-kicker meta">' + L("Η πιο πρόσφατη ιστορία", "Latest story") + '</p>' : "") +
      '<p class="sc-meta meta"><span class="sc-no">' + L("Ιστορία ", "Story ") + no + '</span><span class="sc-cat">' + esc(cat) + "</span></p>" +
      '<h3 class="sc-h"><a ' + href + '><span class="sc-qm" aria-hidden="true">' + QO + '</span>' + esc(title) + '<span class="sc-qm" aria-hidden="true">' + QC + '</span></a></h3></header>' +
      '<div class="sc-essay" data-n="' + n + '">' + figs + "</div>" +
      '<div class="sc-sfoot">' +
        '<dl class="sc-facts"><div><dt class="meta">' + L("Πού", "Where") + '</dt><dd>' + esc(x.place) + (x.region ? '<span class="sc-reg">' + esc(x.region) + "</span>" : "") + '</dd></div>' +
        '<div><dt class="meta">' + L("Πότε", "When") + '</dt><dd><time datetime="' + x.start + '">' + esc(D.range(x)) + "</time></dd></div>" +
        '<div><dt class="meta">' + kind + "</dt><dd>" + esc(days) + "</dd></div></dl>" +
        key +
        '<div class="sc-sfx">' + (excerpt ? '<p class="sc-ex">' + esc(excerpt) + "</p>" : "") +
        '<a class="tline sc-go" ' + href + ">" + (x.type === "trip" ? L("Ξαναζήσε το ταξίδι", "Relive the trip") : L("Ξαναζήσε τη δράση", "Relive the event")) + ARROW + "</a></div>" +
      "</div></article>";
  }
  function render() {
    var all = filtered(), shown = all.slice(0, state.shown);
    return { html: shown.map(function (x, i) { return storyHTML(x, i, i === 0, i % 2 === 1); }).join(""), count: shown.length, total: all.length };
  }
  if (sc && list) (function collection() {
    var bar = sc.querySelector("[data-sc-bar]"), status = sc.querySelector("[data-sc-status]"), empty = sc.querySelector("[data-sc-empty]");
    var more = sc.querySelector("[data-sc-more]"), moreBtn = sc.querySelector("[data-sc-more-btn]"), moreN = sc.querySelector("[data-sc-more-n]");
    var types = sc.querySelector("[data-sc-types]"), years = sc.querySelector("[data-sc-years]"), tdot = types.querySelector(".sc-filter__dot");
    if (samples.length) sc.querySelector("[data-sc-preview]").hidden = false;
    if (!stories.length) { /* nothing completed yet: one calm line, no filters */
      empty.hidden = false; empty.querySelector("[data-sc-empty-copy]").textContent = L("Οι πρώτες μας ιστορίες γράφονται αυτή τη στιγμή.", "Our first stories are being written right now.");
      empty.querySelector("[data-sc-reset]").hidden = true; empty.querySelector(".sc-empty__t").firstChild.textContent = L("σύντομα, οι πρώτες ιστορίες", "our first stories, coming soon");
      return;
    }
    var yrs = []; stories.forEach(function (x) { var y = yearOf(x); if (yrs.indexOf(y) < 0) yrs.push(y); });
    if (stories.length > 1) bar.hidden = false;
    if (yrs.length > 1) {
      years.hidden = false;
      years.innerHTML = ['<button type="button" data-yr="all" aria-pressed="true">' + L("Όλα τα έτη", "All years") + '</button>'].concat(yrs.map(function (y) { return '<button type="button" data-yr="' + y + '" aria-pressed="false">' + y + "</button>"; })).join("");
    }
    function counts() {
      types.querySelectorAll("button").forEach(function (b) {
        var t = b.dataset.type, n = stories.filter(function (x) { return (t === "all" || x.type === t) && (state.year === "all" || yearOf(x) === state.year); }).length;
        b.querySelector("[data-n]").textContent = n; b.classList.toggle("is-zero", !n);
      });
    }
    function moveDot() {
      var on = types.querySelector('[aria-pressed="true"]'); if (!on || !tdot) return;
      tdot.style.transform = "translateX(" + (on.offsetLeft + on.offsetWidth / 2 - 3.5).toFixed(1) + "px)";
    }
    function paint() {
      var r = render();
      list.innerHTML = r.html;
      empty.hidden = !!r.count;
      more.hidden = r.count >= r.total;
      moreN.textContent = r.count + L(" από ", " of ") + r.total;
      wire();
      return r;
    }
    function announce(r) { status.textContent = r.total === 0 ? L("Καμία ιστορία για αυτή την επιλογή.", "No stories match this selection.") : (r.total === 1 ? L("1 ιστορία", "1 story") : r.total + L(" ιστορίες", " stories")); }
    var busy = false;
    function change(fn) {
      if (busy) return; busy = true;
      var swap = function () {
        fn(); state.shown = PAGE; counts(); moveDot();
        var r = paint(); announce(r);
        list.classList.remove("is-out"); busy = false;
      };
      if (A.rm) swap(); else { list.classList.add("is-out"); setTimeout(swap, 280); }
    }
    types.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.getAttribute("aria-pressed") === "true") return;
      change(function () { types.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); state.type = b.dataset.type; });
    });
    years.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.getAttribute("aria-pressed") === "true") return;
      change(function () { years.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); state.year = b.dataset.yr; });
    });
    sc.querySelector("[data-sc-reset]").addEventListener("click", function () {
      change(function () {
        state.type = "all"; state.year = "all";
        types.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.type === "all" ? "true" : "false"); });
        years.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.yr === "all" ? "true" : "false"); });
      });
    });
    moreBtn.addEventListener("click", function () {
      var before = list.querySelectorAll(".sc-item").length;
      state.shown += 4;
      var r = paint();
      var items = list.querySelectorAll(".sc-item");
      for (var i = before; i < items.length; i++) items[i].classList.add("is-new");
      var first = items[before] && items[before].querySelector(".sc-h a"); if (first) first.focus({ preventScroll: true });
      status.textContent = L("Εμφανίζονται " + r.count + " από " + r.total + " ιστορίες.", "Showing " + r.count + " of " + r.total + " stories.");
    });
    /* the caption key and the photographs answer each other: point at one, the rest step back */
    function wire() {
      list.querySelectorAll("[data-sample]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });
      if (!finePointer.matches) return;
      list.querySelectorAll(".sc-story").forEach(function (it) {
        var ess = it.querySelector(".sc-essay"), figs = it.querySelectorAll(".sc-fig"), lis = it.querySelectorAll(".sc-key li");
        if (figs.length < 2) return;
        function focus(k) {
          ess.classList.toggle("is-focus", k !== null);
          figs.forEach(function (f, j) { f.classList.toggle("is-on", j === k); });
          lis.forEach(function (l, j) { l.classList.toggle("is-on", j === k); });
        }
        [].forEach.call(figs, function (f) { f.addEventListener("pointerenter", function () { focus(+f.dataset.f); }); f.addEventListener("pointerleave", function () { focus(null); }); });
        [].forEach.call(lis, function (l) { l.addEventListener("pointerenter", function () { focus(+l.dataset.f); }); l.addEventListener("pointerleave", function () { focus(null); }); });
      });
    }
    counts(); var r0 = paint(); announce(r0);
    requestAnimationFrame(moveDot); window.addEventListener("resize", moveDot);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveDot);
    /* each photograph drifts slowly inside its frame */
    A.onScene(sc, function (p, el, isStatic) {
      if (isStatic) return;
      var vh = window.innerHeight;
      list.querySelectorAll(".sc-media").forEach(function (m) {
        var r = m.parentNode.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
        m.style.setProperty("--py", ((((r.top + r.height / 2) - vh / 2) / vh) * -r.height * .06).toFixed(1) + "px");
      });
    });
  })();

  /* ================= 03 · The Moments In Between · The Light Table ================= */
  var sm = document.querySelector("[data-sm]");
  if (sm) (function moments() {
    var real = done.filter(function (x) { return !x.demo; });
    var override = (CFG.moments && CFG.moments.media) || [];
    var stops = [], sheetPool = [], seen = {};
    function add(arr, m) { var k = key(m); if (!m || seen[k] || used[k]) return; seen[k] = 1; arr.push(m); }
    if (override.length) override.forEach(function (m) { var o = m.video ? { video: m.video } : { src: m.src }; o.alt = (EN ? m.altEn : m.alt) || ""; o.x = sourceOf(m, real); add(stops, o); });
    else interleave(real.map(function (x) {
      return (x.storyMoments || []).map(function (p) { var o = fromPath(p, x); o.alt = altOf(p, x); return o; });
    })).forEach(function (m) { add(stops, m); });
    /* automatic: alternate experiences, a clip every other stop, until six */
    var auto = real.map(function (x) { return (x.gallery || []).map(function (m) { return norm(m, x); }).filter(Boolean); });
    if (stops.length < 6) {
      var vids = interleave(auto.map(function (l) { return l.filter(function (m) { return m.video; }); }));
      var ims = interleave(auto.map(function (l) { return l.filter(function (m) { return !m.video; }); }));
      var vi = 0, ii = 0, guard = 0;
      while (stops.length < 6 && guard++ < 60 && (vi < vids.length || ii < ims.length)) {
        var wantVid = stops.length % 2 === 1;
        if (wantVid && vi < vids.length) add(stops, vids[vi++]); else if (ii < ims.length) add(stops, ims[ii++]); else if (vi < vids.length) add(stops, vids[vi++]);
      }
    }
    /* editorial additions: placed among the automatic moments at their 1-based position (`at`), nothing is replaced */
    ((CFG.moments && CFG.moments.extra) || []).forEach(function (m) {
      var one = [], o = m.video ? { video: m.video } : { src: m.src };
      o.alt = (EN ? m.altEn : m.alt) || ""; o.x = sourceOf(m, real); add(one, o);
      if (one.length) stops.splice(m.at ? Math.min(m.at - 1, stops.length) : stops.length, 0, one[0]);
    });
    interleave(auto).forEach(function (m) { add(sheetPool, m); });
    var total = stops.length + sheetPool.length;
    if (stops.length < 4 || total < 6) { sm.remove(); return; } /* not enough authentic material: the section steps aside */
    sm.hidden = false;
    var desk = mqDesk.matches, cap = desk ? 32 : 20;
    var colsN = desk ? 8 : 4, sheetN = Math.max(stops.length, Math.min(cap, total));
    if (sheetN >= colsN * 2) sheetN -= sheetN % colsN; /* full rows only: the sheet reads as one contact print */
    var extra = sheetPool.slice(0, sheetN - stops.length);
    /* spread the stops over the sheet: evenly spaced cells, rest filled with the other moments */
    var cells = new Array(sheetN), stopCell = [];
    stops.forEach(function (m, i) {
      var c, n = stops.length, rows = Math.ceil(sheetN / colsN);
      if (desk && rows >= 2 && n > 1) {
        /* desktop: the loupe crosses the sheet left → right in a slow wave (top, bottom, middle …) */
        var col = Math.round(i * (colsN - 1) / (n - 1));
        var row = i % 2 ? rows - 1 : (i % 4 === 0 ? 0 : Math.floor((rows - 1) / 2));
        c = Math.min(sheetN - 1, row * colsN + col);
      } else {
        c = Math.round((i + .5) * sheetN / n - .5); /* mobile: down the sheet, zig-zagging */
        c = Math.min(sheetN - 1, Math.max(0, c + (i % 2 ? Math.floor(colsN / 3) : -Math.floor(colsN / 4))));
      }
      while (cells[c]) c = (c + 1) % sheetN;
      cells[c] = m; stopCell.push(c);
    });
    var e = 0; for (var c = 0; c < sheetN; c++) if (!cells[c]) cells[c] = extra[e++];
    cells = cells.filter(Boolean);
    var sheet = sm.querySelector("[data-sm-sheet]"), lens = sm.querySelector("[data-sm-lens]"), loupe = sm.querySelector("[data-sm-loupe]");
    var stage = sm.querySelector("[data-sm-stage]"), scene = sm.querySelector("[data-sm-scene]");
    sheet.style.setProperty("--n", cells.length);
    if (stops.length > 6) scene.style.setProperty("--glides", stops.length - 1); /* more moments, same pace */
    sheet.innerHTML = cells.map(function (m, i) {
      var st = stopCell.indexOf(i);
      var im = '<img data-src="' + M + (m.video ? m.video + ".webp" : m.src + "-800.webp") + '" alt="" decoding="async">';
      return '<span class="sm-cell' + (m.video ? " is-clip" : "") + '"' + (st > -1 ? ' data-stop="' + st + '"' : "") + ">" + im + (st > -1 ? '<i class="sm-mark"></i>' : "") + "</span>";
    }).join("");
    lens.innerHTML = stops.map(function (m, i) {
      return '<span class="sm-layer" data-layer="' + i + '">' + (m.video
        ? '<video muted loop playsinline preload="none" poster="' + M + m.video + '.webp" data-src="' + M + m.video + '.mp4"></video>'
        : '<img data-srcset="' + M + m.src + "-800.webp 800w, " + M + m.src + '-1600.webp 1600w" sizes="(min-width: 900px) 46vmin, 64vw" alt="" decoding="async">') + "</span>";
    }).join("");
    sm.querySelector("[data-sm-n]").textContent = ("0" + stops.length).slice(-2);
    /* accessible + reduced motion / no pin version: the moments as a simple sequence */
    var staticList = sm.querySelector("[data-sm-static]");
    staticList.innerHTML = stops.map(function (m) {
      var x = m.x || {};
      if (!A.rm) return "<li>" + esc(m.alt) + (x.place ? " · " + esc(x.place) : "") + "</li>";
      return '<li class="sm-fig"><span class="sm-fig__m">' + (m.video ? '<img src="' + M + m.video + '.webp" alt="' + esc(m.alt) + '" loading="lazy" decoding="async">' : '<img ' + srcset(m.src) + ' sizes="(min-width: 900px) 30vw, 50vw" alt="' + esc(m.alt) + '" loading="lazy" decoding="async">') +
        '</span><span class="sm-fig__c meta">' + esc(x.place || "") + (x.start ? " · " + stamp(x) : "") + "</span></li>";
    }).join("");
    if (A.rm) { sm.classList.add("is-static"); return; }

    var capEl = sm.querySelector(".sm-cap"), say = sm.querySelector("[data-sm-say]"), src = sm.querySelector("[data-sm-src]"), idx = sm.querySelector("[data-sm-i]");
    var layers = Array.prototype.slice.call(lens.children), marks = sheet.querySelectorAll("[data-stop]");
    var pts = [], R = 0, active = -1, visible = false, lastP = 0;
    function load(i) {
      var l = layers[i]; if (!l || l._ok) return; l._ok = 1;
      var v = l.querySelector("video"), im = l.querySelector("img");
      if (v) { v.src = v.dataset.src; } else if (im) { im.srcset = im.dataset.srcset; }
    }
    function measure() {
      var sr = stage.getBoundingClientRect();
      R = loupe.offsetWidth / 2;
      pts = stops.map(function (m, i) {
        var cell = sheet.querySelector('[data-stop="' + i + '"]'), r = cell.getBoundingClientRect();
        var x = r.left - sr.left + r.width / 2, y = r.top - sr.top + r.height / 2;
        var top = mqDesk.matches ? R + 20 : R + 70; /* stay clear of the header */
        return { x: Math.min(sr.width - R - 16, Math.max(R + 16, x)), y: Math.min(sr.height - R - 16, Math.max(top, y)) };
      });
    }
    function setActive(i) {
      if (i === active) return; active = i;
      layers.forEach(function (l, j) {
        l.classList.toggle("is-on", j === i);
        var v = l.querySelector("video"); if (!v) return;
        if (j === i && visible) v.play().catch(function () {}); else v.pause(); /* one clip at a time */
      });
      load(i); load(i + 1);
      var m = stops[i], x = m.x || {};
      say.textContent = m.alt || ""; src.textContent = (x.place || "") + (x.start ? " · " + D.month(x) : "");
      idx.textContent = ("0" + (i + 1)).slice(-2);
      capEl.classList.remove("is-swap"); requestAnimationFrame(function () { capEl.classList.add("is-swap"); capW = capEl.offsetWidth; capH = capEl.offsetHeight; });
    }
    /* scroll sets a target; the loupe follows it with a little inertia, so wheel steps never jump */
    var cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0, g: 0, i: 0, f: 0 }, raf = 0, capW = 0, capH = 0, W = 0, H = 0, started = false;
    function target(p) {
      var n = pts.length, u = A.range(p, .03, .94) * (n - 1), i = Math.min(n - 2, Math.floor(u)), f = u - i;
      if (n === 1) { i = 0; f = 0; }
      var g = A.ease(A.clamp((f - .3) / .4, 0, 1)); /* rest on each moment, then glide */
      var a = pts[i], b = pts[Math.min(n - 1, i + 1)];
      tgt.x = a.x + (b.x - a.x) * g; tgt.y = a.y + (b.y - a.y) * g; tgt.g = g; tgt.i = i; tgt.f = f; tgt.dx = b.x - a.x; tgt.dy = b.y - a.y;
      var c = g < .5 ? i : Math.min(n - 1, i + 1);
      if (c !== active) {
        setActive(c);
        marks.forEach(function (mk) { var st = +mk.dataset.stop; mk.classList.toggle("is-kept", st < c || (st === c && c === n - 1)); mk.classList.toggle("is-lit", st === c); });
      }
    }
    function frame() {
      raf = 0;
      cur.x += (tgt.x - cur.x) * .16; cur.y += (tgt.y - cur.y) * .16;
      var x = cur.x, y = cur.y, moving = Math.sin(tgt.g * Math.PI);
      loupe.style.transform = "translate3d(" + (x - R).toFixed(1) + "px," + (y - R).toFixed(1) + "px,0)";
      lens.style.setProperty("--lx", (-tgt.dx * .06 * moving).toFixed(1) + "px"); lens.style.setProperty("--ly", (-tgt.dy * .06 * moving).toFixed(1) + "px");
      lens.style.setProperty("--ls", (1.08 - .05 * moving).toFixed(3));
      /* the caption travels with the loupe, on whichever side has room (sizes cached, no layout reads per frame) */
      var cx, cy;
      if (mqDesk.matches) { cx = x < W * .58 ? x + R + 28 : x - R - 28 - capW; cy = y + R * .25 - capH / 2; }
      else { cx = x - R; cy = y + R + 18; if (cy + capH > H - 12) cy = y - R - 18 - capH; }
      cx = Math.max(12, Math.min(W - capW - 12, cx)); cy = Math.max(80, Math.min(H - capH - 12, cy));
      capEl.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      if (Math.abs(tgt.x - cur.x) > .3 || Math.abs(tgt.y - cur.y) > .3) raf = requestAnimationFrame(frame);
    }
    function paint(p) {
      lastP = p;
      if (!pts.length) return;
      target(p);
      if (!started) { started = true; cur.x = tgt.x; cur.y = tgt.y; }
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function sizes() { W = stage.clientWidth; H = stage.clientHeight; capW = capEl.offsetWidth; capH = capEl.offsetHeight; }
    A.onScene(scene, paint);
    function remeasure() { measure(); sizes(); started = false; paint(lastP); }
    window.addEventListener("resize", function () { clearTimeout(remeasure._t); remeasure._t = setTimeout(remeasure, 150); });
    mqDesk.addEventListener("change", function () { location.reload(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        visible = en.isIntersecting;
        layers.forEach(function (l, j) { var v = l.querySelector("video"); if (!v) return; if (visible && j === active) v.play().catch(function () {}); else v.pause(); });
        if (visible) { load(0); load(1); }
      });
    }, { rootMargin: "200px 0px" }).observe(stage);
    requestAnimationFrame(function () { measure(); sizes(); paint(lastP); });
    /* warm the sheet well before the scene arrives, so nothing decodes while it is pinned */
    var sheetImgs = sheet.querySelectorAll("img[data-src]");
    function warm() { sheetImgs.forEach(function (im) { im.src = im.dataset.src; im.removeAttribute("data-src"); }); }
    if ("IntersectionObserver" in window) { var wio = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { wio.disconnect(); warm(); load(0); load(1); } }, { rootMargin: "150% 0px" }); wio.observe(sm); }
    else warm();
  })();

  /* ================= 04 · The Next Story ================= */
  var sn = document.querySelector("[data-sn]");
  if (sn) (function nextStory() {
    var up = D.upcoming(), x = up[0], img = sn.querySelector("[data-sn-img]"), when = sn.querySelector("[data-sn-when]"), lab = sn.querySelector("[data-sn-label]");
    var p = x ? x.image : (CFG.nextFallback && CFG.nextFallback.src);
    if (p) { img.src = M + p + "-800.webp"; img.srcset = M + p + "-800.webp 800w, " + M + p + "-1600.webp 1600w"; img.sizes = "(min-width: 900px) 30vw, 70vw"; }
    if (x) when.textContent = D.month(x).toLowerCase();
    var label = !x ? L("Ενδεικτική φωτογραφία", "Illustrative photo") : (x.mediaKind === "destination" ? L("Φωτογραφία προορισμού", "Destination photo") : "");
    if (label) { lab.textContent = label; lab.hidden = false; }
    var print = sn.querySelector("[data-sn-print]"), prints = sn.querySelector("[data-sn-prints]"), mx = 0, my = 0;
    A.onScene(sn, function (pr, el, isStatic) {
      var d = isStatic ? .62 : A.range(pr, .18, .62) * .62; /* develops only part of the way: it has not happened yet */
      sn.style.setProperty("--dev", d.toFixed(3));
    });
    if (finePointer.matches && !A.rm) {
      prints.addEventListener("pointermove", function (e) {
        var r = prints.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5;
        print.style.setProperty("--ry", (mx * 10).toFixed(2) + "deg"); print.style.setProperty("--rx", (-my * 8).toFixed(2) + "deg");
      });
      prints.addEventListener("pointerleave", function () { print.style.setProperty("--ry", "0deg"); print.style.setProperty("--rx", "0deg"); });
    }
  })();
})();
