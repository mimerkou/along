/* along. — /faq/ renderer (Stage 11.1). One function, two callers:
   · tools/faq/build.mjs writes its output into faq/index.html (static, crawlable fallback);
   · faq.js runs it in the browser and re-renders only when shared/faq.js changed since the last build.
   Input: shared/faq.js (ALONG_FAQ_CATEGORIES + ALONG_FAQ). Empty categories are skipped.
   Stage 12.4: render(cats, items, "en") reads i18n.en { label, short } / { question, answer, links } from the same entries
   (same ids, categories, order, status). An entry without an English question is left out; never a Greek fallback. */
(function (root) {
  "use strict";
  var LETTERS = { el: ["Α", "Β", "Γ", "Δ", "Ε", "Ζ", "Η", "Θ", "Ι", "Κ", "Λ", "Μ"], en: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"] };
  var WORDS = { el: { one: " ερώτηση", many: " ερωτήσεις", tab: " (ανοίγει σε νέα καρτέλα)" }, en: { one: " question", many: " questions", tab: " (opens in a new tab)" } };
  /* the entry as seen in one language: Greek = the base fields; English = i18n.en over the shared fields */
  function view(x, lang) {
    if (lang !== "en") return x;
    var en = x && x.i18n && x.i18n.en, o = {}, k;
    if (!en) return null;
    for (k in x) o[k] = x[k];
    for (k in en) o[k] = en[k];
    if (!en.links) o.links = null;
    return o;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function slug(s) { return String(s).replace(/[^a-z0-9-]/gi, "-").toLowerCase(); }

  /* plain-text answer → escaped HTML with the requested inline links (first occurrence of each text) */
  function linkify(answer, links, W) {
    var parts = [{ t: String(answer || "") }];
    (links || []).forEach(function (l) {
      if (!l || !l.text || !l.href) return;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (p.l) continue;
        var at = p.t.indexOf(l.text);
        if (at < 0) continue;
        parts.splice(i, 1, { t: p.t.slice(0, at) }, { t: l.text, l: l }, { t: p.t.slice(at + l.text.length) });
        break;
      }
    });
    return parts.map(function (p) {
      if (!p.l) return esc(p.t);
      var ext = p.l.external || /^https?:/.test(p.l.href);
      return '<a class="fx-link" href="' + esc(p.l.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(p.t) +
        (ext ? '<span class="sr-only">' + W.tab + "</span>" : "") + "</a>";
    }).join("");
  }

  function groups(cats, items, lang) {
    var pub = (items || []).map(function (x) { return x && view(x, lang); })
      .filter(function (x) { return x && x.status === "publish" && x.question && x.answer; });
    cats = (cats || []).map(function (c) { return view(c, lang); }).filter(function (c) { return c && c.label; });
    return (cats || []).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).map(function (c) {
      return {
        cat: c,
        items: pub.filter(function (x) { return x.category === c.id; })
          .sort(function (a, b) { return (a.categoryOrder || 0) - (b.categoryOrder || 0) || (a.order || 0) - (b.order || 0); })
      };
    }).filter(function (g) { return g.items.length; });
  }

  /* a short signature: lets the browser skip re-rendering when the static markup is current */
  function signature(cats, items) {
    var s = JSON.stringify([cats, items]), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }

  function render(cats, items, lang) {
    lang = lang === "en" ? "en" : "el";
    var gs = groups(cats, items, lang), n = 0, W = WORDS[lang], LET = LETTERS[lang];
    var nav = gs.map(function (g, i) {
      var id = "fx-" + slug(g.cat.id);
      return '<li><a class="fx-nav__a" href="#' + id + '" data-fx-nav="' + id + '">' +
        '<span class="fx-nav__k meta" aria-hidden="true">' + LET[i] + "</span>" +
        '<span class="fx-nav__t"><span class="fx-nav__full">' + esc(g.cat.label) + '</span><span class="fx-nav__short" aria-hidden="true">' + esc(g.cat.short || g.cat.label) + "</span></span>" +
        '<span class="fx-nav__n meta" aria-hidden="true">' + pad(g.items.length) + "</span>" +
        '<span class="sr-only">, ' + g.items.length + (g.items.length === 1 ? W.one : W.many) + "</span></a></li>";
    }).join("");
    var body = gs.map(function (g, i) {
      var id = "fx-" + slug(g.cat.id);
      var qs = g.items.map(function (x) {
        n++;
        var k = slug(x.id);
        return '<div class="fx-item" id="' + k + '">' +
          '<h4 class="fx-q"><button class="fx-btn" type="button" id="fx-b-' + k + '" aria-expanded="false" aria-controls="fx-p-' + k + '">' +
          '<span class="fx-no" aria-hidden="true">' + pad(n) + '</span><span class="fx-qt">' + esc(x.question) + '</span><span class="fx-ic" aria-hidden="true"><i></i></span></button></h4>' +
          '<div class="fx-panel" id="fx-p-' + k + '" role="region" aria-labelledby="fx-b-' + k + '"><div class="fx-clip"><p class="fx-a">' + linkify(x.answer, x.links, W) + "</p></div></div></div>";
      }).join("");
      return '<section class="fx-group" id="' + id + '" aria-labelledby="' + id + '-t" data-fx-group>' +
        '<header class="fx-gh"><span class="fx-gk" aria-hidden="true">' + LET[i] + '</span><h3 class="fx-gt" id="' + id + '-t" tabindex="-1">' + esc(g.cat.label) + "</h3>" +
        '<p class="fx-gc meta">' + pad(g.items.length) + (g.items.length === 1 ? W.one : W.many) + "</p></header>" +
        '<div class="fx-list">' + qs + "</div></section>";
    }).join("");
    return { nav: nav, body: body, count: n, groups: gs.length, sig: signature(cats, items) };
  }

  var api = { render: render, signature: signature };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AlongFaqRender = api;
})(this);
