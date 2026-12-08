/* along. — /contact/ · Επικοινωνία (Stage 10)
   Frontend of the contact & interest form. Nothing is sent in the preview (see transport below).
   Data: shared/experiences.js through AlongData (the same lifecycle resolver as every page):
     AlongData.requestable(type)  → published, upcoming, interest !== false, not full; nearest first
     AlongData.acceptsRequests(x) → the check for an experience asked for in the URL
   Context-aware entry (every «Δήλωσε ενδιαφέρον» on the site builds it with AlongData.contactUrl):
     /contact/?type=trip|event&experience={slug}   (slug = stable, language-independent identifier)
     experience=future → «Ενδιαφέρομαι για μελλοντικά ταξίδια / δράσεις»
   Review aids: ?asof=YYYY-MM-DD (pretend today), ?demo=error (the error state of a failed send).
   Privacy: no field value is ever written to localStorage, cookies or the URL. */
(function () {
  "use strict";
  var D = window.AlongData;
  var form = document.querySelector("[data-cf]");
  if (!form || !D) return;

  var M = "/shared/media/";
  var RM = document.documentElement.classList.contains("rm");
  var q = new URLSearchParams(location.search);
  var ASOF = /^\d{4}-\d{2}-\d{2}$/.test(q.get("asof") || "") ? q.get("asof") : undefined;
  var DEMO_ERROR = q.get("demo") === "error";
  var PATH_SVG = '<svg viewBox="0 0 40 16" aria-hidden="true"><path d="M1 13 C 10 13, 12 3, 20 3 S 30 13, 39 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="1 4" stroke-linecap="round"/><circle cx="39" cy="9" r="2.4" fill="currentColor"/></svg>';

  var K = {
    trip: { legend: "Επιλογή ταξιδιού", future: "Ενδιαφέρομαι για μελλοντικά ταξίδια", futureMeta: "Χωρίς συγκεκριμένο προορισμό ή ημερομηνία",
      empty: "Αυτή τη στιγμή δεν υπάρχει ταξίδι ανοιχτό για αιτήματα. Πες μας ότι σε ενδιαφέρουν τα επόμενα.", kind: "Ταξίδι",
      need: "Διάλεξε ένα ταξίδι ή «Ενδιαφέρομαι για μελλοντικά ταξίδια».", subject: "Ενδιαφέρον για ταξίδι", subjectFuture: "Ενδιαφέρον για μελλοντικά ταξίδια", art: "Το ταξίδι" },
    event: { legend: "Επιλογή δράσης", future: "Ενδιαφέρομαι για μελλοντικές δράσεις", futureMeta: "Χωρίς συγκεκριμένη δράση ή ημερομηνία",
      empty: "Αυτή τη στιγμή δεν υπάρχει δράση ανοιχτή για αιτήματα. Πες μας ότι σε ενδιαφέρουν οι επόμενες.", kind: "Δράση",
      need: "Διάλεξε μια δράση ή «Ενδιαφέρομαι για μελλοντικές δράσεις».", subject: "Ενδιαφέρον για δράση", subjectFuture: "Ενδιαφέρον για μελλοντικές δράσεις", art: "Η δράση" }
  };
  var REASON = { general: "Γενική επικοινωνία", trip: "Με ενδιαφέρει ένα ταξίδι", event: "Με ενδιαφέρει μια δράση" };
  /* why an experience asked for in the URL cannot be chosen (copy only; the decision is AlongData's) */
  var WHY = { completed: "έχει ολοκληρωθεί", ongoing: "βρίσκεται ήδη σε εξέλιξη", cancelled: "ακυρώθηκε", postponed: "αναβλήθηκε και δεν δέχεται αιτήματα αυτή τη στιγμή", full: "δεν δέχεται πλέον αιτήματα συμμετοχής" };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var cond = $("[data-cf-cond]"), condIn = $(".cf-cond__in"), list = $("[data-exp-list]"), legend = $("[data-exp-legend]");
  var ticket = $("[data-cf-ticket]"), notice = $("[data-cf-notice]"), summary = $("[data-cf-summary]"), statusBox = $("[data-cf-status]");
  var booking = $("[data-cf-booking]"), msgFlag = $("[data-msg-flag]"), btn = $("[data-cf-btn]"), btnLabel = $("[data-cf-btn-label]");
  var done = $("[data-cf-done]"), main = $("#form");
  var F = { name: $("#cf-name"), email: $("#cf-email"), phone: $("#cf-phone"), message: $("#cf-message"), hp: $("#cf-website") };

  var reason = "general", submitted = false, busy = false;

  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function radio(name) { var r = form.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : ""; }
  function expById(v) { if (!v || /^future-/.test(v)) return null; var x = D.bySlug(v); return x && D.acceptsRequests(x, ASOF) ? x : null; }

  /* ---------- Experience options (dynamic) ---------- */
  function renderExperiences(type, keep) {
    var items = D.requestable(type, ASOF), k = K[type], html = "";
    items.forEach(function (x) {
      html += '<label class="cf-opt"><input type="radio" name="experience" value="' + esc(x.slug) + '"' + (keep === x.slug ? " checked" : "") + ">" +
        '<span class="cf-opt__img"><img src="' + M + esc(x.image) + '-800.webp" alt="" loading="lazy" decoding="async"></span>' +
        '<span><span class="cf-opt__t">' + esc(x.title) + '</span><span class="cf-opt__m">' + esc(D.range(x)) + " · " + esc(x.place) + "</span></span>" +
        '<span class="cf-opt__dot" aria-hidden="true"></span></label>';
    });
    if (!items.length) html += '<p class="cf-exp__empty">' + k.empty + "</p>";
    var fv = "future-" + type + "s";
    html += '<label class="cf-opt cf-opt--future"><input type="radio" name="experience" value="' + fv + '"' + (keep === fv ? " checked" : "") + ">" +
      '<span class="cf-opt__img">' + PATH_SVG + '</span><span><span class="cf-opt__t">' + k.future + '</span><span class="cf-opt__m">' + k.futureMeta + "</span></span>" +
      '<span class="cf-opt__dot" aria-hidden="true"></span></label>';
    list.innerHTML = html;
    legend.textContent = k.legend;
  }

  /* ---------- Reason: opens/closes the interest fields, swaps the message rule ---------- */
  function setReason(r, opts) {
    opts = opts || {};
    var prev = reason; reason = r;
    var input = form.querySelector('input[name="reason"][value="' + r + '"]'); if (input) input.checked = true;
    var interest = r !== "general";
    if (interest && (prev !== r || !list.children.length)) {
      renderExperiences(r, opts.experience);
      if (prev !== "general" && !RM) { list.classList.remove("is-swap"); void list.offsetWidth; list.classList.add("is-swap"); }
    }
    if (interest !== cond.classList.contains("is-open")) {
      cond.classList.add("is-moving");
      clearTimeout(cond._t); cond._t = setTimeout(function () { cond.classList.remove("is-moving"); }, RM ? 0 : 560);
    }
    cond.classList.toggle("is-open", interest);
    if ("inert" in condIn) condIn.inert = !interest; else condIn.setAttribute("aria-hidden", interest ? "false" : "true");
    booking.hidden = !interest;
    /* general → message required; interest → message optional */
    F.message.required = !interest;
    var flag = interest ? "προαιρετικό" : "υποχρεωτικό";
    if (msgFlag.textContent !== flag) { msgFlag.textContent = flag; msgFlag.classList.remove("is-swap"); void msgFlag.offsetWidth; msgFlag.classList.add("is-swap"); }
    if (!interest) { clearError("experience"); }
    if (submitted || $(".cf-field.is-invalid[data-field=message]")) validateField("message");
    updateTicket();
  }

  /* ---------- Context ticket: title and dates of the chosen experience ---------- */
  function updateTicket(isNew) {
    var x = reason !== "general" ? expById(radio("experience")) : null;
    if (!x) { ticket.hidden = true; ticket.innerHTML = ""; ticket.dataset.slug = ""; return; }
    if (ticket.dataset.slug === x.slug && !ticket.hidden) return;
    ticket.dataset.slug = x.slug;
    ticket.innerHTML = '<span class="cf-ticket__img"><img src="' + M + esc(x.image) + '-800.webp" alt="" decoding="async"></span>' +
      '<div class="cf-ticket__body"><p class="cf-ticket__k meta">Δηλώνεις ενδιαφέρον για</p><p class="cf-ticket__t">' + esc(x.title) + "</p>" +
      '<p class="cf-ticket__m"><span>' + K[x.type].kind + "</span><span>" + esc(D.range(x)) + "</span><span>" + esc(D.duration(x)) + "</span></p></div>";
    ticket.hidden = false;
    ticket.classList.remove("is-new"); void ticket.offsetWidth; ticket.classList.add("is-new");
  }

  function showNotice(title, text) {
    notice.innerHTML = '<span class="cf-notice__dot" aria-hidden="true">!</span><div><p class="cf-notice__t">' + title + '</p><p class="cf-notice__c">' + text + "</p>" +
      '<p class="cf-notice__act"><a class="tline" href="#cf-exp-list" data-notice="pick">Δες τις διαθέσιμες επιλογές</a><a class="tline" href="#form" data-notice="general">Γενική επικοινωνία</a></p></div>';
    notice.hidden = false;
  }
  notice.addEventListener("click", function (e) {
    var a = e.target.closest("[data-notice]"); if (!a) return;
    e.preventDefault();
    if (a.dataset.notice === "general") { setReason("general"); var g = form.querySelector('input[name="reason"][value="general"]'); g.focus(); }
    else { var first = list.querySelector("input"); if (first) first.focus(); }
    notice.hidden = true;
  });

  /* ---------- Validation ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function rules(key) {
    if (key === "name") { var n = F.name.value.trim(); return n.length >= 2 ? "" : "Γράψε το ονοματεπώνυμό σου."; }
    if (key === "email") { var e = F.email.value.trim(); if (!e) return "Γράψε το email σου, για να σου απαντήσουμε."; return EMAIL.test(e) ? "" : "Το email δεν μοιάζει σωστό. Έλεγξέ το, π.χ. onoma@example.com."; }
    if (key === "phone") { var p = F.phone.value.trim(); if (!p) return ""; var digits = p.replace(/\D/g, ""); return (/^[+\d][\d\s().-]*$/.test(p) && digits.length >= 7 && digits.length <= 15) ? "" : "Ο αριθμός δεν μοιάζει σωστός. Μπορείς και να τον αφήσεις κενό."; }
    if (key === "experience") { return reason === "general" || radio("experience") ? "" : K[reason].need; }
    if (key === "message") { return reason !== "general" || F.message.value.trim().length >= 2 ? "" : "Γράψε μας λίγα λόγια για το τι θα ήθελες να μάθεις."; }
    return "";
  }
  function box(key) { return form.querySelector('[data-field="' + key + '"]'); }
  function control(key) { return key === "experience" ? (list.querySelector("input:checked") || list.querySelector("input")) : F[key]; }
  function setError(key, msg) {
    var b = box(key); if (!b) return;
    var err = b.querySelector("[data-err]"); err.textContent = msg;
    b.classList.toggle("is-invalid", !!msg);
    if (key === "experience") list.querySelectorAll("input").forEach(function (i) { i.setAttribute("aria-invalid", msg ? "true" : "false"); });
    else F[key].setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function clearError(key) { setError(key, ""); }
  function validateField(key) { var m = rules(key); setError(key, m); return m; }
  var ORDER = ["experience", "name", "email", "phone", "message"];
  var LABEL = { experience: function () { return K[reason] ? K[reason].legend : ""; }, name: "Ονοματεπώνυμο", email: "Email", phone: "Τηλέφωνο", message: "Μήνυμα" };

  ["name", "email", "phone", "message"].forEach(function (key) {
    var el = F[key];
    el.addEventListener("blur", function () { if (submitted || el.value.trim()) validateField(key); });
    el.addEventListener("input", function () { if (box(key).classList.contains("is-invalid")) validateField(key); });
  });

  form.addEventListener("change", function (e) {
    var t = e.target;
    if (t.name === "reason") { setReason(t.value); notice.hidden = true; summary.hidden = true; }
    if (t.name === "experience") { if (submitted || box("experience").classList.contains("is-invalid")) validateField("experience"); updateTicket(); notice.hidden = true; }
  });

  /* ---------- Subject & payload (future WordPress handler: server-side validation, sanitisation, spam protection) ---------- */
  function subjectFor(x, exp) {
    var s = "[along.] ";
    if (reason === "general") return s + "Γενική επικοινωνία · " + F.name.value.trim();
    if (x) return s + K[reason].subject + " · " + x.title + " (" + D.range(x) + ")";
    return s + (exp ? K[reason].subjectFuture : K[reason].subject);
  }
  function payload() {
    var exp = reason === "general" ? "" : radio("experience"), x = expById(exp);
    return {
      reason: reason, subject: subjectFor(x, exp),
      experience: x ? { id: x.id, slug: x.slug, type: x.type, title: x.title, dates: D.range(x) } : (exp ? { future: reason } : null),
      people: reason === "general" ? "" : radio("people"),
      name: F.name.value.trim(), email: F.email.value.trim(), phone: F.phone.value.trim(), message: F.message.value.trim(),
      website: F.hp.value, page: location.pathname
    };
  }

  /* Transport. Preview: nothing leaves the browser, no recipients or credentials live here.
     WordPress stage: replace with a POST to the site's own endpoint (REST route or admin-ajax) carrying a nonce;
     the server validates, sanitises, applies spam protection, builds the mail (subject above) and answers { ok }. */
  var transport = function (data) {
    return new Promise(function (resolve, reject) {
      setTimeout(function () { if (DEMO_ERROR) reject(new Error("demo")); else resolve({ ok: true, demo: true, data: data }); }, RM ? 400 : 1300);
    });
  };
  window.AlongContact = { setTransport: function (fn) { if (typeof fn === "function") transport = fn; } };

  function setBusy(on) {
    busy = on;
    btn.classList.toggle("is-loading", on);
    btn.setAttribute("aria-disabled", on ? "true" : "false");
    form.setAttribute("aria-busy", on ? "true" : "false");
    btnLabel.textContent = on ? "Αποστολή…" : "Αποστολή μηνύματος";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    submitted = true;
    statusBox.innerHTML = "";
    var bad = [];
    ORDER.forEach(function (key) { var m = validateField(key); if (m) bad.push({ key: key, msg: m }); });
    if (bad.length) {
      summary.innerHTML = '<p class="cf-summary__t">' + (bad.length === 1 ? "Χρειάζεται μία διόρθωση:" : "Χρειάζονται " + bad.length + " διορθώσεις:") + "</p><ul>" +
        bad.map(function (b) { var c = control(b.key); return '<li><a href="#' + (c ? c.id || "cf-exp-err" : "") + '" data-go="' + b.key + '">' + (typeof LABEL[b.key] === "function" ? LABEL[b.key]() : LABEL[b.key]) + ": " + esc(b.msg) + "</a></li>"; }).join("") + "</ul>";
      summary.hidden = false;
      var first = control(bad[0].key); if (first) first.focus({ preventScroll: false });
      return;
    }
    summary.hidden = true; summary.innerHTML = "";
    if (F.hp.value) return; /* bots: silently stop */
    setBusy(true);
    statusBox.innerHTML = '<span class="sr-only">Αποστολή σε εξέλιξη…</span>';
    var data = payload();
    transport(data).then(function (res) {
      setBusy(false); statusBox.innerHTML = "";
      showDone(data, res);
    }, function () {
      setBusy(false);
      statusBox.innerHTML = "<strong>Το μήνυμα δεν στάλθηκε.</strong>Κάτι πήγε στραβά στη σύνδεση. Ό,τι έγραψες είναι ακόμη εδώ· δοκίμασε ξανά σε λίγο ή επικοινώνησε μαζί μας τηλεφωνικά." +
        (DEMO_ERROR ? ' <span class="meta">(Demo · προσομοίωση σφάλματος)</span>' : "");
      statusBox.setAttribute("tabindex", "-1"); statusBox.focus();
    });
  });
  summary.addEventListener("click", function (e) {
    var a = e.target.closest("[data-go]"); if (!a) return;
    e.preventDefault(); var c = control(a.dataset.go); if (c) c.focus();
  });
  /* elements ids for summary links */
  list.id = "cf-exp-list";

  /* ---------- Demo result: the future success layout, labelled DEMO; nothing was sent ---------- */
  function showDone(d, res) {
    var rows = [["Θέμα", d.subject], ["Λόγος", REASON[d.reason]]];
    if (d.experience) rows.push([d.reason === "event" ? "Δράση" : "Ταξίδι", d.experience.title ? d.experience.title + " · " + d.experience.dates : K[d.reason].future]);
    if (d.people) rows.push(["Άτομα", d.people]);
    rows.push(["Από", d.name + " · " + d.email + (d.phone ? " · " + d.phone : "")]);
    if (d.message) rows.push(["Μήνυμα", d.message.length > 220 ? d.message.slice(0, 220) + "…" : d.message]);
    done.innerHTML = '<img class="cf-done__path" src="/shared/brand/shared-path-parchment-trace.svg" alt="" width="286" height="34">' +
      '<p class="cf-done__badge meta"><i aria-hidden="true"></i>Demo · Το μήνυμα δεν στάλθηκε</p>' +
      '<h3 class="cf-done__t">έτσι θα φτάσει το μήνυμά σου<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span></h3>' +
      '<p class="cf-done__c">Η φόρμα λειτουργεί σε preview. Όταν συνδεθεί η αποστολή, σε αυτό το σημείο θα εμφανίζεται η επιβεβαίωση ότι λάβαμε το μήνυμά σου.</p>' +
      '<dl class="cf-done__sheet">' + rows.map(function (r) { return "<div><dt class=\"meta\">" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>" +
      '<div class="cf-done__act"><button class="btn btn--light" type="button" data-cf-back><span>Επιστροφή στη φόρμα</span><span class="btn__dot" aria-hidden="true"></span></button>' +
      '<a class="tline" href="/trips/">Δες τα ταξίδια<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></div>';
    form.hidden = true; ticket.hidden = true; notice.hidden = true;
    done.hidden = false; done.classList.remove("is-in"); void done.offsetWidth; done.classList.add("is-in");
    main.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
    done.focus({ preventScroll: true });
  }
  done.addEventListener("click", function (e) {
    if (!e.target.closest("[data-cf-back]")) return;
    done.hidden = true; done.innerHTML = ""; form.hidden = false; ticket.dataset.slug = ""; updateTicket();
    btn.focus();
  });

  /* ---------- Entry from the URL ---------- */
  (function () {
    var type = q.get("type"), slug = (q.get("experience") || "").trim();
    if (type !== "trip" && type !== "event") type = "";
    if (slug && slug !== "future") {
      var x = D.bySlug(slug);
      if (x && D.acceptsRequests(x, ASOF)) { setReason(x.type, { experience: x.slug }); return; }
      var t = (x && x.type) || type || "trip";
      setReason(t);
      if (x) {
        var why = x.availability === "full" ? WHY.full : (WHY[D.state(x, ASOF)] || WHY.full);
        showNotice(K[x.type].art + " «" + esc(x.title) + "» " + why + ".", "Μπορείς να διαλέξεις άλλη εμπειρία παρακάτω ή να μας στείλεις ένα γενικό μήνυμα.");
      } else {
        showNotice("Δεν βρήκαμε την εμπειρία που επέλεξες.", "Ίσως άλλαξε η διεύθυνση ή δεν είναι πλέον διαθέσιμη. Διάλεξε μια από τις επιλογές παρακάτω ή στείλε μας ένα γενικό μήνυμα.");
      }
      return;
    }
    if (type) { setReason(type, { experience: slug === "future" ? "future-" + type + "s" : "" }); return; }
    setReason("general");
  })();

  /* header CTA on this page: stay here, open the interest fields */
  var head = $("[data-cf-head]");
  if (head) head.addEventListener("click", function () { if (reason === "general") setReason("trip"); });

  /* ---------- Good to know: questions from the shared FAQ source ---------- */
  (function () {
    var box = $("[data-gk-qs]"), src = (window.ALONG_FAQ || []).filter(function (f) { return f.status === "publish"; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).slice(0, 3);
    if (!box || !src.length) return;
    box.innerHTML = src.map(function (f, i) { return '<li class="gk-q" data-reveal style="--d:' + (i + 1) + '"><span class="gk-no meta" aria-hidden="true">0' + (i + 1) + '</span><span class="gk-qt">' + esc(f.question) + "</span></li>"; }).join("");
  })();

  /* ---------- Intro: the Shared Path from the title's dot to the meeting point ---------- */
  (function () {
    var sec = $("[data-ci]"), svg = $("[data-ci-path]"), lines = document.querySelectorAll("[data-ci-line]"), rect = $("[data-ci-rect]"),
      dot = $("[data-ci-dot]"), meet = $("[data-ci-meet]"), frame = $(".ci-frame"), copy = $(".ci-copy");
    if (!sec || !svg || !dot || !meet) return;
    var mq = window.matchMedia("(min-width: 900px)");
    function draw() {
      if (!mq.matches) { lines.forEach(function (l) { l.removeAttribute("d"); }); return; }
      var s = sec.getBoundingClientRect(), a = dot.getBoundingClientRect(), b = meet.getBoundingClientRect(), f = frame.getBoundingClientRect(), c = copy.getBoundingClientRect();
      var x1 = a.right - s.left + 10, y1 = a.top + a.height / 2 - s.top;
      var x2 = b.left + b.width / 2 - s.left - 9, y2 = b.top + b.height / 2 - s.top;
      var dx = x2 - x1, sag = Math.min(Math.max(y1, y2) + 70, c.top - s.top - 18);
      var d = "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " C " + (x1 + dx * 0.32).toFixed(1) + " " + sag.toFixed(1) + ", " + (x2 - dx * 0.42).toFixed(1) + " " + sag.toFixed(1) + ", " + x2.toFixed(1) + " " + y2.toFixed(1);
      lines.forEach(function (l) { l.setAttribute("d", d); });
      rect.setAttribute("x", (f.left - s.left).toFixed(1)); rect.setAttribute("y", (f.top - s.top).toFixed(1));
      rect.setAttribute("width", f.width.toFixed(1)); rect.setAttribute("height", f.height.toFixed(1));
    }
    draw();
    window.addEventListener("resize", draw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    window.addEventListener("load", draw);
    /* the title lines rise on load (≤ 1s): measure again once they have settled */
    var last = $(".ci-l:last-of-type > span"); if (last) last.addEventListener("animationend", draw);
    setTimeout(draw, 1300);
  })();
})();
