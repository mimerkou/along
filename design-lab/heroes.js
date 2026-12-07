/* along. — Design Lab · Stage 03.3 hero concepts (temporary).
   Replaces the existing hero markup before the engine starts, so the new section is a normal pin scene.
   H3 Ορίζοντας · H4 Πέρασμα · H5 Μονοπάτι · H6 Βουτιά. Behaviour lives in lab.js. */
(function () {
  "use strict";
  var d = document.documentElement, v = d.dataset.hero;
  if (["h3", "h4", "h5", "h6", "h7"].indexOf(v) < 0) return;
  var old = document.querySelector(".b-hero");
  if (!old) return;
  var M = "../shared/media/";

  var dot = '<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span>';
  var kicker = '<p class="lx-kicker meta"><span>along. — travel &amp; beyond</span><span>Ταξίδια &amp; δράσεις · Ελλάδα και εξωτερικό</span></p>';
  var lead = '<p class="lx-lead">Ομαδικά ταξίδια και ξεχωριστές δραστηριότητες, με την ελευθερία να ανακαλύπτεις τον κόσμο πέρα από τα συνηθισμένα.</p>';
  var actions = '<div class="lx-actions"><a class="btn btn--light" href="#next"><span>Το επόμενο ταξίδι</span><span class="btn__dot" aria-hidden="true"></span></a>' +
    '<a class="tline" href="#reels">Πώς ταξιδεύουμε<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></div>';
  var film = '<div class="lx-film"><video id="b-film" data-autoplay autoplay muted loop playsinline preload="metadata" poster="' + M + 'film-poster.webp" aria-label="Placeholder film: στιγμές ταξιδιού, θάλασσα, βουνό, παρέα"><source src="' + M + 'film-1280.mp4" type="video/mp4"></video></div>';
  var cues = { h3: "Κύλισε για να ανοίξει ο ορίζοντας", h4: "Κύλισε για να περάσεις απέναντι", h5: "Κύλισε για να ανοίξει η τελεία", h6: "Κύλισε για να βουτήξεις στην τελεία", h7: "Κύλισε για να βουτήξεις στην τελεία" };
  var hud = '<div class="lx-hud" data-hero-hud><span class="b-hero__cue lx-cue meta" aria-hidden="true"><span class="b-cue-d">' + cues[v] + '</span><span class="b-cue-m">Κύλισε για περισσότερα</span></span>' +
    '<span class="lx-phnote meta">Placeholder film</span>' +
    '<button class="film-toggle" type="button" data-video-toggle="b-film" aria-pressed="false">' +
    '<svg class="i-pause" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10.5" fill="none" stroke="currentColor" stroke-opacity=".5"/><path d="M8.5 7v8M13.5 7v8" stroke="currentColor" stroke-width="1.6"/></svg>' +
    '<svg class="i-play" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10.5" fill="none" stroke="currentColor" stroke-opacity=".5"/><path d="M9 7l6 4-6 4z" fill="currentColor"/></svg>' +
    '<span data-label>Παύση</span></button></div>';

  var title, extra = "";
  if (v === "h3") {
    /* Ορίζοντας: the headline is split by a cinematic horizon band that opens to full frame */
    title = '<h1 class="lx-title" id="b-hero-title"><span class="lx-l1">περισσότερες</span><span class="lx-band" aria-hidden="true"></span><span class="lx-l2">εμπειρίες <span class="lx-w3">μαζί</span>' + dot + "</span></h1>";
  } else if (v === "h6") {
    title = '<div class="lx-zoom"><h1 class="lx-title" id="b-hero-title"><span class="lx-l1">περισσότερες</span> <span class="lx-l2">εμπειρίες</span> <span class="lx-l3"><span class="lx-w3">μαζί</span>' + dot + "</span></h1></div>";
    extra = '<div class="lx-duo" aria-hidden="true"><img src="' + M + 'ridge-sun-1600.webp" srcset="' + M + "ridge-sun-800.webp 800w, " + M + 'ridge-sun-1600.webp 1600w" sizes="100vw" alt="" fetchpriority="high" decoding="async"></div>';
  } else if (v === "h7") {
    /* Βουτιά / Refined: H0's asymmetric rhythm; each line sits in its own mask for the directional exit.
       The Dot stays outside the moving words: it is the fixed point the camera dives through. */
    title = '<div class="lx-zoom"><h1 class="lx-title" id="b-hero-title"><span class="lx-l1"><span class="lx-in">περισσότερες</span></span> <span class="lx-l2"><span class="lx-in">εμπειρίες</span></span> <span class="lx-l3"><span class="lx-in"><span class="lx-w3">μαζί</span></span>' + dot + "</span></h1></div>";
    extra = '<div class="lx-duo lx-photo" aria-hidden="true"><img src="' + M + 'coast-1600.webp" srcset="' + M + "coast-800.webp 800w, " + M + 'coast-1600.webp 1600w" sizes="100vw" alt="" fetchpriority="high" decoding="async"></div>';
  } else {
    title = '<h1 class="lx-title" id="b-hero-title"><span class="lx-l1">περισσότερες</span> <span class="lx-l2">εμπειρίες</span> <span class="lx-l3"><span class="lx-w3">μαζί</span>' + dot + "</span></h1>";
  }
  if (v === "h5") {
    extra = '<svg class="lx-defs" width="0" height="0" aria-hidden="true" focusable="false"><clipPath id="lx-clip" clipPathUnits="userSpaceOnUse"><path data-lx-path d=""/><circle data-lx-dot cx="0" cy="0" r="0"/></clipPath></svg>';
  }

  var html = '<section class="lx-hero lx-hero--' + v + '" data-scene="pin" data-tone="dark" aria-labelledby="b-hero-title"><div class="lx-stage">' +
    extra + film + (v === "h7" ? '<p class="lx-sub"><span class="lx-sub__m"><span class="lx-sub__in">Είτε ξεκινάς μόνος είτε με την παρέα σου,</span></span> <span class="lx-sub__m"><span class="lx-sub__in">υπάρχει πάντα χώρος για σένα.</span></span></p>' : "") +
    '<div class="lx-content">' + kicker + title + '<div class="lx-foot">' + lead + actions + "</div></div>" + hud + "</div></section>";
  old.insertAdjacentHTML("beforebegin", html);
  old.parentNode.removeChild(old);
})();
