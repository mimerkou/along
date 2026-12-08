/* along. — English homepage builder (Stage 12.1)
   The Greek homepage (index.html) is the single template. This script applies the English copy below and writes
   en/index.html, so both languages share one structure, one CSS (b.css), one JS (engine.js, b.js) and one media set.
   Dynamic content (Next journey, Along Stories, FAQ, «Το επόμενο κεφάλαιο» status) is translated in the shared data
   (shared/experiences.js, shared/faq.js → i18n.en) and in shared/i18n.js, not here.

   Run after any change to index.html:  node tools/i18n/build-home-en.mjs
   Every pair must match the Greek template; the build stops when a pair no longer matches or Greek text is left over.
   Copy reference: docs/EDITORIAL-COPY-SYSTEM.md §2 · WordPress: the same strings become __() / translated fields. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ORIGIN = "https://along-travel.netlify.app"; /* preview origin, replaced by the production domain at launch */
let html = readFileSync(join(root, "index.html"), "utf8");

const arrow = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
const futureNote = (page) => `The English ${page} page is coming in the next phase.`;

/* [Greek, English, expected count = 1] */
const PAIRS = [
  /* ---- head ---- */
  ['<html lang="el" class="no-js">', '<html lang="en" class="no-js">'],
  ['<meta name="description" content="Visual concept prototype B για το along. — travel &amp; beyond. Placeholder υλικό, όχι τελικό site.">',
   '<meta name="description" content="along. travel &amp; beyond: group trips and events in Greece and beyond, for solo travellers, couples and friends. Prototype preview.">\n<meta property="og:description" content="Group trips and events in Greece and beyond, with the freedom to explore the world beyond the ordinary.">'],
  ['<meta property="og:locale" content="el_GR">\n<meta property="og:locale:alternate" content="en_GB">\n<meta property="og:url" content="' + ORIGIN + '/">',
   '<meta property="og:locale" content="en_GB">\n<meta property="og:locale:alternate" content="el_GR">\n<meta property="og:url" content="' + ORIGIN + '/en/">'],
  ['<link rel="canonical" href="' + ORIGIN + '/">', '<link rel="canonical" href="' + ORIGIN + '/en/">'],

  /* ---- header, menu ---- */
  ['<a class="skip-link" href="#main">Μετάβαση στο περιεχόμενο</a>', '<a class="skip-link" href="#main">Skip to content</a>'],
  ['<a class="b-header__logo" href="./" aria-label="along. — αρχική">', '<a class="b-header__logo" href="/en/" aria-label="along. — home">'],
  ['<nav class="b-nav" aria-label="Κύρια πλοήγηση">', '<nav class="b-nav" aria-label="Main navigation">'],
  /* nav: future English pages → in-page anchors (preview policy); data-route switches them on when the page ships */
  ['<li><a href="/trips/">Ταξίδια</a></li>\n      <li><a href="/events/">Δράσεις</a></li>\n      <li><a href="/together/">Μαζί</a></li>\n      <li><a href="/stories/">Ιστορίες</a></li>\n      <li><a href="/contact/">Επικοινωνία</a></li>',
   '<li><a href="#trips" data-route="/trips/">Trips</a></li>\n      <li><a href="#trips" data-route="/events/">Events</a></li>\n      <li><a href="#together" data-route="/together/">Together</a></li>\n      <li><a href="#stories" data-route="/stories/">Stories</a></li>\n      <li><a href="#contact" data-route="/contact/">Contact</a></li>'],
  ['<div class="lang" role="group" aria-label="Γλώσσα">', '<div class="lang" role="group" aria-label="Language">'],
  ['<a href="/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/" lang="en" hreflang="en" title="English version">EN</a>',
   '<a href="/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/" aria-current="true" lang="en">EN</a>'],
  ['<a class="btn btn--sm b-header__cta" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>',
   '<a class="btn btn--sm b-header__cta" href="#contact" data-route="/contact/" data-query="?type=trip"><span>Register interest</span>'],
  ['<span class="b-menu-btn__label" data-menu-label>Μενού</span>', '<span class="b-menu-btn__label" data-menu-label>Menu</span>'],
  ['<li><a href="/trips/"><span class="meta">01</span><span class="b-menu__w">ταξίδια</span></a></li>\n      <li><a href="/events/"><span class="meta">02</span><span class="b-menu__w">δράσεις</span></a></li>\n      <li><a href="/together/"><span class="meta">03</span><span class="b-menu__w">μαζί</span></a></li>\n      <li><a href="/stories/"><span class="meta">04</span><span class="b-menu__w">ιστορίες</span></a></li>\n      <li><a href="/contact/"><span class="meta">05</span><span class="b-menu__w">επικοινωνία</span></a></li>',
   '<li><a href="#trips" data-route="/trips/"><span class="meta">01</span><span class="b-menu__w">trips</span></a></li>\n      <li><a href="#trips" data-route="/events/"><span class="meta">02</span><span class="b-menu__w">events</span></a></li>\n      <li><a href="#together" data-route="/together/"><span class="meta">03</span><span class="b-menu__w">together</span></a></li>\n      <li><a href="#stories" data-route="/stories/"><span class="meta">04</span><span class="b-menu__w">stories</span></a></li>\n      <li><a href="#contact" data-route="/contact/"><span class="meta">05</span><span class="b-menu__w">contact</span></a></li>'],
  ['<a class="btn btn--light" href="#next"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="#next"><span>Next trip</span>'],

  /* ---- 01 Hero ---- */
  ['aria-label="Στιγμές από τα ταξίδια μας στη Σλοβενία και στο Μαρόκο: λίμνες, μονοπάτια, θάλασσα, ηλιοβασιλέματα και η παρέα"',
   'aria-label="Moments from our trips to Slovenia and Morocco: lakes, trails, the sea, sunsets and the group"'],
  ['<span class="lx-sub__in">Είτε ξεκινάς μόνος είτε με την παρέα σου,</span>', '<span class="lx-sub__in">Whether you set off solo or with friends,</span>'],
  ['<span class="lx-sub__in">υπάρχει πάντα χώρος για σένα.</span>', '<span class="lx-sub__in">there’s always room for you.</span>'],
  ['<span>Ταξίδια &amp; δράσεις · Ελλάδα και εξωτερικό</span>', '<span>Trips &amp; events · Greece and beyond</span>'],
  ['<span class="lx-l1"><span class="lx-in">περισσότερες</span></span> <span class="lx-l2"><span class="lx-in">εμπειρίες</span></span> <span class="lx-l3"><span class="lx-in"><span class="lx-w3">μαζί</span>',
   '<span class="lx-l1"><span class="lx-in">more</span></span> <span class="lx-l2"><span class="lx-in">experiences</span></span> <span class="lx-l3"><span class="lx-in"><span class="lx-w3">together</span>'],
  ['<p class="lx-lead">Ομαδικά ταξίδια και ξεχωριστές δραστηριότητες, με την ελευθερία να ανακαλύπτεις τον κόσμο πέρα από τα συνηθισμένα.</p>',
   '<p class="lx-lead">Group journeys and unique experiences, with the freedom to explore the world beyond the ordinary.</p>'],
  ['<a class="btn btn--light" href="#next"><span>Το επόμενο ταξίδι</span>', '<a class="btn btn--light" href="#next"><span>Our next trip</span>'],
  ['<a class="tline" href="#reels">Πώς ταξιδεύουμε<svg', '<a class="tline" href="#reels">The way we travel<svg'],
  ['<span class="b-cue-d">Κύλισε για περισσότερα</span><span class="b-cue-m">Κύλισε για περισσότερα</span>', '<span class="b-cue-d">Scroll to explore</span><span class="b-cue-m">Scroll to explore</span>'],
  ['<span data-label="">Παύση</span>', '<span data-label="">Pause</span>'],

  /* ---- 02 Next journey (static fallback; JS renders it from shared/experiences.js) ---- */
  ['<p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>Το επόμενο ταξίδι</p>', '<p class="meta b-eyebrow"><span class="b-eyebrow__dot" aria-hidden="true"></span>Our next trip</p>'],
  ['<span>δολομίτες</span> <span class="b-next__dash" aria-hidden="true">–</span> <span>βενετία</span>', '<span>dolomites</span> <span class="b-next__dash" aria-hidden="true">–</span> <span>venice</span>'],
  ['<p class="b-next__lede">Από τα επιβλητικά ορεινά τοπία των Δολομιτών μέχρι τα γραφικά κανάλια της Βενετίας. Ένα ταξίδι γεμάτο αντιθέσεις, ανακαλύψεις και νέες εμπειρίες, σε δύο από τις πιο ξεχωριστές πλευρές της Ιταλίας.</p>',
   '<p class="b-next__lede">From the dramatic mountain landscapes of the Dolomites to the picturesque canals of Venice. A journey filled with contrasts, discoveries and new experiences, across two of Italy’s most remarkable destinations.</p>'],
  ['alt="Μονοπάτι κάτω από τις κορυφές των Δολομιτών"', 'alt="A trail beneath the peaks of the Dolomites"'],
  ['<figcaption class="b-connect__cap meta">Βουνό</figcaption>', '<figcaption class="b-connect__cap meta">Mountains</figcaption>'],
  ['alt="Κανάλι και παλάτσο στη Βενετία"', 'alt="A canal and palazzo in Venice"'],
  ['<figcaption class="b-connect__cap meta">Νερό &amp; πόλη</figcaption>', '<figcaption class="b-connect__cap meta">Water &amp; city</figcaption>'],
  ['<div><dt class="meta">Ημερομηνίες</dt><dd>3–8 Ιουνίου 2027</dd></div>', '<div><dt class="meta">Dates</dt><dd>3–8 June 2027</dd></div>'],
  ['<div><dt class="meta">Διάρκεια</dt><dd>6 ημέρες</dd></div>', '<div><dt class="meta">Duration</dt><dd>6 days</dd></div>'],
  ['<div><dt class="meta">Μορφή</dt><dd>Ομαδικό ταξίδι</dd></div>', '<div><dt class="meta">Format</dt><dd>Group trip</dd></div>'],
  ['<div><dt class="meta">Πρόγραμμα &amp; τιμή</dt><dd>Σύντομα</dd></div>', '<div><dt class="meta">Programme &amp; price</dt><dd>Coming soon</dd></div>'],
  ['<a class="btn btn--ghost" href="/trips/dolomites-venice-2027/"><span>Δες περισσότερα</span>',
   '<a class="btn btn--ghost" href="#next" data-future="/en/trips/dolomites-venice-2027/" data-future-note="' + futureNote("trip") + '"><span>Discover more</span>'],
  ['<a class="btn" href="/contact/?type=trip&amp;experience=dolomites-venice-2027"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn" href="#contact"><span>Register interest</span>'],

  /* ---- 03 Character reels ---- */
  ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Ο τρόπος που ταξιδεύουμε</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>The way we travel</p>'],
  ['tabindex="-1">κάθε προορισμός έχει τον δικό του χαρακτήρα.</h2>', 'tabindex="-1">every destination has a character of its own.</h2>'],
  ['<p class="b-reel__note">Άλλος είναι πιο adventure, άλλος εστιάζει στον πολιτισμό, στο τοπικό φαγητό και στους ανθρώπους. Επιλέγουμε λίγα και καλά σημεία, για να τα ζήσουμε πραγματικά.</p>',
   '<p class="b-reel__note">Some lean towards adventure, others towards culture, local food and the people who live there. We choose fewer places, and choose them well, so we can truly live them.</p>'],
  ['<div class="b-reel__word" aria-hidden="true">ανακάλυψε</div>', '<div class="b-reel__word" aria-hidden="true">discover</div>'],
  ['alt="Η ομάδα στο ξύλινο μονοπάτι του φαραγγιού Vintgar, Σλοβενία"', 'alt="The group on the wooden boardwalk of the Vintgar gorge, Slovenia"'],
  ['<h3 id="reel-1">Ανακάλυψε</h3>\n          <p>Περιέργεια για νέους τόπους, πολιτισμούς και τοπία.</p>', '<h3 id="reel-1">Discover</h3>\n          <p>Curiosity for new places, cultures and landscapes.</p>'],
  ['<div class="b-reel__vword" aria-hidden="true">ζήσε</div>', '<div class="b-reel__vword" aria-hidden="true">experience</div>'],
  ['alt="Χέρια ψηλά πάνω στις γουρούνες, στο ηλιοβασίλεμα κοντά στην Εσαουίρα"', 'alt="Hands in the air on the quad bikes at sunset near Essaouira"'],
  ['<h3 id="reel-2">Ζήσε</h3>\n          <p>Κίνηση, περιπέτεια, γαστρονομία και αυθεντικές δραστηριότητες.</p>', '<h3 id="reel-2">Experience</h3>\n          <p>Movement, adventure, local food and activities with real character.</p>'],
  ['alt="Η παρέα γύρω από το τραπέζι του πρωινού στην Εσαουίρα"', 'alt="The group around the breakfast table in Essaouira"'],
  ['alt="Τσάι μέντας και μπισκότα σε ένα ριάντ του Μαρακές"', 'alt="Mint tea and biscuits in a Marrakech riad"'],
  ['<h3 id="reel-3">Μοιράσου</h3>\n          <p>Νέες γνωριμίες και κοινές αναμνήσεις. Μια κοινότητα που μεγαλώνει.</p>', '<h3 id="reel-3">Connect</h3>\n          <p>New friendships and shared memories. A community that keeps growing.</p>'],
  ['<div class="b-reel__word b-reel__word--end" aria-hidden="true">μοιράσου</div>', '<div class="b-reel__word b-reel__word--end" aria-hidden="true">connect</div>'],
  ['<span class="meta">Ανακάλυψε · Ζήσε · Μοιράσου</span>', '<span class="meta">Discover · Experience · Connect</span>'],

  /* ---- 04 Founder ---- */
  ['alt="Ο Κωνσταντίνος Μάης, ιδρυτής του along., στην όχθη της λίμνης του Μπλεντ στη Σλοβενία"', 'alt="Konstantinos Mais, founder of along., on the shore of Lake Bled in Slovenia"'],
  ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Η ιστορία μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Our story</p>'],
  ['<span class="b-founder__line"><span>όλα ξεκίνησαν από</span></span>\n        <span class="b-founder__line"><span>δύο μεγάλες <span class="b-nowrap">αγάπες<span class="b-dot" aria-hidden="true"></span></span><span class="sr-only">.</span></span></span>',
   '<span class="b-founder__line"><span>it all began with</span></span>\n        <span class="b-founder__line"><span>two <span class="b-nowrap">passions<span class="b-dot" aria-hidden="true"></span></span><span class="sr-only">.</span></span></span>'],
  ['<p>«Δεν χρειάζεται να διαλέξω ανάμεσα στη δουλειά μου και στο να βλέπω τον κόσμο.»</p>', '<p>“I don’t have to choose between my work and seeing the world.”</p>'],
  ['<p class="b-founder__bio">Ο Κωνσταντίνος Μάης, γυμναστής και εκπαιδευτής Pilates, συνδύασε την αγάπη του για την κίνηση με το πάθος του για τα ταξίδια. Έτσι γεννήθηκε η ιδέα για εμπειρίες που ενώνουν την εξερεύνηση, την ευεξία και τη χαρά της ανθρώπινης σύνδεσης.</p>',
   '<p class="b-founder__bio">Konstantinos Mais, a fitness coach and Pilates instructor, brought his love of movement together with his passion for travel. That is how the idea was born: trips and events that combine exploration, wellbeing and the joy of real human connection.</p>'],
  ['<p class="b-founder__sign meta">Κωνσταντίνος Μάης · Ιδρυτής &amp; Διοργανωτής</p>', '<p class="b-founder__sign meta">Konstantinos Mais · Founder &amp; Tour Leader</p>'],
  ['<div class="b-founder__act"><a class="btn btn--ghost" href="/together/"><span>Γνώρισέ μας</span><span class="btn__dot" aria-hidden="true"></span></a></div>',
   '<div class="b-founder__act"><a class="btn btn--ghost" href="#together" data-route="/together/" data-future="/en/together/" data-future-note="' + futureNote("Together") + '"><span>Get to know us</span><span class="btn__dot" aria-hidden="true"></span></a><p class="fq-note meta" role="status" aria-live="polite" data-future-out></p></div>'],

  /* ---- 05 Audience ---- */
  ['<div class="b-who" aria-label="Ποιος έρχεται">', '<div class="b-who" aria-label="Who comes along">'],
  ['style="--d:0">solo<span', 'style="--d:0">solo<span'],
  ['style="--d:1">ζευγάρια<span', 'style="--d:1">couples<span'],
  ['style="--d:2">παρέες<span', 'style="--d:2">friends<span'],
  ['<p class="b-who__note" data-reveal style="--d:3">Όλοι μαζί, σε οργανωμένες ομαδικές εμπειρίες. Είτε ξεκινάς μόνος είτε με την παρέα σου, υπάρχει πάντα χώρος για σένα.</p>',
   '<p class="b-who__note" data-reveal style="--d:3">Everyone joins the same organised group trips and events. You don’t need a travel companion to set off. You might just find one along the way.</p>'],

  /* ---- 06 Next chapter ---- */
  ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Το επόμενο κεφάλαιο</p><h2 class="nc-title" id="b-trips-title">ο κόσμος μας μεγαλώνει<span',
   '<span class="b-eyebrow__dot" aria-hidden="true"></span>The next chapter</p><h2 class="nc-title" id="b-trips-title">our world is growing<span'],
  ['<p class="nc-copy">Κάθε νέα διαδρομή είναι μια αφορμή να ξεφύγουμε από τα γνώριμα, να γνωρίσουμε κάτι διαφορετικό και να βρεθούμε ξανά μαζί.</p>',
   '<p class="nc-copy">Each new route is a reason to wander a little further, discover something different and meet again.</p>'],
  ['<a class="nc1__half nc1__half--trip" href="/trips/"', '<a class="nc1__half nc1__half--trip" href="#trips" data-route="/trips/" data-future="/en/trips/" data-future-note="' + futureNote("Trips") + '"'],
  ['<span class="nc1__word">ταξίδια<span', '<span class="nc1__word">trips<span'],
  ['<span class="nc1__head">Πέρα από τα γνώριμα.</span><span class="nc1__lead">Νέοι προορισμοί, διαφορετικοί πολιτισμοί, εντυπωσιακά τοπία και μικρές περιπέτειες. Ανακαλύπτουμε τον κόσμο με τον δικό μας ρυθμό, ζώντας κάθε τόπο ουσιαστικά.</span>',
   '<span class="nc1__head">Beyond the familiar.</span><span class="nc1__lead">Group trips in Greece and abroad: new destinations, different cultures, striking landscapes and small adventures. We explore at our own pace, getting to know each place properly.</span>'],
  ['<span class="nc1__status meta" data-status>01 επερχόμενο ταξίδι · Ιούνιος 2027</span><span class="tline nc1__cta">Ανακάλυψε τα ταξίδια μας<svg',
   '<span class="nc1__status meta" data-status>01 upcoming trip · June 2027</span><span class="tline nc1__cta">Discover our trips<svg'],
  ['<a class="nc1__half nc1__half--event is-quiet" href="/events/"', '<a class="nc1__half nc1__half--event is-quiet" href="#trips" data-route="/events/" data-future="/en/events/" data-future-note="' + futureNote("Events") + '"'],
  ['<span class="nc1__word">δράσεις<span', '<span class="nc1__word">events<span'],
  ['<span class="nc1__head">Ένα διάλειμμα από τα συνηθισμένα.</span><span class="nc1__lead">Πεζοπορίες, αποδράσεις στη φύση, κίνηση και ξεχωριστές συναντήσεις. Όμορφες αφορμές για να αφήσουμε για λίγο την καθημερινότητα και να μοιραστούμε κάτι νέο.</span>',
   '<span class="nc1__head">A break from the everyday.</span><span class="nc1__lead">Standalone activities and shorter escapes: hikes, time in nature, movement and special gatherings. Good reasons to step away from routine for a while and share something new.</span>'],
  ['<span class="nc-none">Οι επόμενες δράσεις ανακοινώνονται σύντομα.</span></span><span class="tline nc1__cta">Ανακάλυψε τις δράσεις μας<svg',
   '<span class="nc-none">New events will be announced soon.</span></span><span class="tline nc1__cta">Discover our events<svg'],

  /* ---- 07 Along Stories (static fallback; JS renders it from shared/experiences.js) ---- */
  ['<h2 class="st-title" id="st-title">οι στιγμές που παίρνουμε μαζί μας<span', '<h2 class="st-title" id="st-title">the moments we carry with us<span'],
  ['<p class="st-copy">Κάποια ταξίδια δεν τελειώνουν όταν επιστρέφουμε. Συνεχίζουν να ζουν στις αναμνήσεις, στις νέες φιλίες και στις ιστορίες που έχουμε να διηγηθούμε.</p><a class="tline st-all" href="/stories/">Όλες οι ιστορίες<svg',
   '<p class="st-copy">Some journeys don’t end when we return home. They live on in our memories, new friendships and the stories we continue to tell.</p><a class="tline st-all" href="#stories" data-route="/stories/" data-future="/en/stories/" data-future-note="' + futureNote("Stories") + '">All stories<svg'],
  ['<a class="st-frame" href="/trips/slovenia/" tabindex="-1" aria-hidden="true">', '<a class="st-frame" href="#stories" data-future="/en/trips/slovenia/" data-future-note="' + futureNote("trip") + '" tabindex="-1" aria-hidden="true">'],
  ['<span class="st-cat">Ταξιδιωτικό ημερολόγιο</span><span class="st-dest">Σλοβενία</span></p><h3 class="st-h"><a href="/trips/slovenia/">Εκεί που η φύση ορίζει τον ρυθμό.</a></h3><p class="st-ex">Ένα ταξίδι ανάμεσα σε βουνά, λίμνες και νέους ορίζοντες.</p><a class="tline st-cta" href="/trips/slovenia/">Δες περισσότερα<svg',
   '<span class="st-cat">Travel journal</span><span class="st-dest">Slovenia</span></p><h3 class="st-h"><a href="#stories" data-future="/en/trips/slovenia/" data-future-note="' + futureNote("trip") + '">Where nature sets the pace.</a></h3><p class="st-ex">A trip through mountains, lakes and new horizons.</p><a class="tline st-cta" href="#stories" data-future="/en/trips/slovenia/" data-future-note="' + futureNote("trip") + '">See more<svg'],
  ['<a class="st-frame" href="/trips/morocco/" tabindex="-1" aria-hidden="true">', '<a class="st-frame" href="#stories" data-future="/en/trips/morocco/" data-future-note="' + futureNote("trip") + '" tabindex="-1" aria-hidden="true">'],
  ['<span class="st-cat">Φωτογραφικό ημερολόγιο</span><span class="st-dest">Μαρόκο</span></p><h3 class="st-h"><a href="/trips/morocco/">Ένας κόσμος γεμάτος χρώματα.</a></h3>',
   '<span class="st-cat">Photo journal</span><span class="st-dest">Morocco</span></p><h3 class="st-h"><a href="#stories" data-future="/en/trips/morocco/" data-future-note="' + futureNote("trip") + '">A world full of colour.</a></h3>'],
  ['<a class="st-frame" href="/events/foinikounta/" tabindex="-1" aria-hidden="true">', '<a class="st-frame" href="#stories" data-future="/en/events/foinikounta/" data-future-note="' + futureNote("event") + '" tabindex="-1" aria-hidden="true">'],
  ['<span class="st-cat">Άνθρωποι &amp; στιγμές</span><span class="st-dest">Φοινικούντα</span></p><h3 class="st-h"><a href="/events/foinikounta/">Η χαρά του να είμαστε μαζί.</a></h3>',
   '<span class="st-cat">People &amp; moments</span><span class="st-dest">Finikounda</span></p><h3 class="st-h"><a href="#stories" data-future="/en/events/foinikounta/" data-future-note="' + futureNote("event") + '">The joy of being together.</a></h3>'],

  /* ---- 08 FAQ (static fallback; JS renders it from shared/faq.js) ---- */
  ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Πριν ξεκινήσουμε μαζί</p><h2 class="fq-title" id="fq-title">όσα θέλεις να <span class="b-nowrap">γνωρίζεις<span',
   '<span class="b-eyebrow__dot" aria-hidden="true"></span>Before you join us</p><h2 class="fq-title" id="fq-title">what you need to <span class="b-nowrap">know<span'],
  ['<p class="fq-copy">Κάθε ταξίδι ξεκινά με μια ερώτηση. Συγκεντρώσαμε μερικές από τις πιο συχνές, για να κάνεις το επόμενο βήμα με μεγαλύτερη σιγουριά.</p>',
   '<p class="fq-copy">Every journey begins with a question. We’ve gathered some of the most common ones to help you take the next step with confidence.</p>'],
  ['<span class="fq-qt">Μπορώ να συμμετάσχω αν ταξιδεύω μόνος;</span>', '<span class="fq-qt">Can I join if I’m travelling on my own?</span>'],
  ['<p class="fq-a">Φυσικά! Δεν χρειάζεται να έχεις ήδη παρέα για να ταξιδέψεις μαζί μας. Οι εμπειρίες του along. απευθύνονται σε solo travelers, ζευγάρια και παρέες φίλων.</p>',
   '<p class="fq-a">Of course! You don’t need to bring company to travel with us. along. trips and events are for solo travellers, couples and groups of friends alike.</p>'],
  ['<span class="fq-qt">Χρειάζεται να έχω καλή φυσική κατάσταση;</span>', '<span class="fq-qt">Do I need to be particularly fit?</span>'],
  ['<p class="fq-a">Κάθε ταξίδι και δράση έχει διαφορετικό χαρακτήρα και απαιτήσεις. Στη σελίδα κάθε εμπειρίας θα βρίσκεις τις απαραίτητες πληροφορίες, ώστε να επιλέξεις αυτό που σου ταιριάζει.</p>',
   '<p class="fq-a">Every trip and event has its own character and demands. You’ll find everything you need to know on each one’s page, so you can choose what suits you.</p>'],
  ['<span class="fq-qt">Πώς είναι ο ρυθμός των ταξιδιών σας;</span>', '<span class="fq-qt">What’s the pace of your trips like?</span>'],
  ['<p class="fq-a">Μας αρέσει να γνωρίζουμε κάθε προορισμό ουσιαστικά, χωρίς περιττή βιασύνη. Με χρόνο για εξερεύνηση, δραστηριότητες, ξεκούραση και αυθόρμητες στιγμές.</p>',
   '<p class="fq-a">We like to get to know each destination properly, without rushing. There’s time for exploring, activities, rest and the moments nobody planned.</p>'],
  ['<span class="fq-qt">Τι περιλαμβάνει κάθε ταξίδι ή δράση;</span>', '<span class="fq-qt">What does each trip or event include?</span>'],
  ['<p class="fq-a">Το πρόγραμμα, οι δραστηριότητες, οι παροχές και οι πρακτικές πληροφορίες παρουσιάζονται ξεχωριστά στη σελίδα κάθε ταξιδιού ή δράσης.</p>',
   '<p class="fq-a">The programme, activities, inclusions and practical information are set out on the page of each trip or event.</p>'],
  ['<span class="fq-qt">Πώς μπορώ να δηλώσω ενδιαφέρον;</span>', '<span class="fq-qt">How do I register my interest?</span>'],
  ['<p class="fq-a">Επίλεξε το ταξίδι ή τη δράση που σε ενδιαφέρει και συμπλήρωσε τη φόρμα εκδήλωσης ενδιαφέροντος. Θα επικοινωνήσουμε μαζί σου για τα επόμενα βήματα.</p>',
   '<p class="fq-a">Choose the trip or event you’d like to join and fill in the interest form. We’ll get in touch about the next steps.</p>'],
  ['<div class="fq-foot"><a class="tline fq-all" href="/faq/">Όλες οι συχνές ερωτήσεις' + arrow + '</a></div>',
   '<div class="fq-foot"><a class="tline fq-all" href="#faq" data-route="/faq/" data-future="/en/faq/" data-future-note="' + futureNote("FAQ") + '">See all questions' + arrow + '</a><p class="fq-note meta" role="status" aria-live="polite" data-future-out></p></div>'],

  /* ---- 09 Closing ---- */
  ['<!-- ============ 2. Hero · H7 Βουτιά (Stage 03.4, promoted from /design-lab/) ============ -->', '<!-- ============ 2. Hero · H7 dive (Stage 03.4) ============ -->'],
  ['<!-- ============ 6. Το επόμενο κεφάλαιο · Δίπτυχο (Stage 03.6) ============ -->', '<!-- ============ 6. The next chapter · diptych (Stage 03.6) ============ -->'],
  ['<p class="b-close__lead">Περισσότερες εμπειρίες μαζί.</p>', '<p class="b-close__lead">More experiences together.</p>'],
  ['<a class="btn btn--light" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--light" href="#contact" data-route="/contact/" data-query="?type=trip"><span>Register interest</span>'],

  /* ---- Footer ---- */
  ['<h2 class="sr-only" id="b-footer-title">along. — πληροφορίες</h2>', '<h2 class="sr-only" id="b-footer-title">along. — information</h2>'],
  ['<a class="b-footer__mark" href="./" aria-label="along. — αρχική">', '<a class="b-footer__mark" href="/en/" aria-label="along. — home">'],
  ['<span class="sr-only"> (ανοίγει σε νέα καρτέλα)</span>', '<span class="sr-only"> (opens in a new tab)</span>', 2],
  ['<h3 class="b-footer__h meta" id="f-discover">Ανακάλυψε</h3>\n      <ul>\n        <li><a href="/trips/">Ταξίδια</a></li>\n        <li><a href="/events/">Δράσεις</a></li>\n        <li><a href="/together/">Μαζί</a></li>\n        <li><a href="/stories/">Ιστορίες</a></li>',
   '<h3 class="b-footer__h meta" id="f-discover">Explore</h3>\n      <ul>\n        <li><a href="#trips" data-route="/trips/">Trips</a></li>\n        <li><a href="#trips" data-route="/events/">Events</a></li>\n        <li><a href="#together" data-route="/together/">Together</a></li>\n        <li><a href="#stories" data-route="/stories/">Stories</a></li>'],
  ['<h3 class="b-footer__h meta">Πληροφορίες</h3>\n      <ul>\n        <li><a href="/faq/">Συχνές ερωτήσεις</a></li>\n        <li><a href="/participation-terms/">Όροι συμμετοχής</a></li>\n        <li><a href="/privacy-policy/">Πολιτική απορρήτου</a></li>\n      </ul>',
   '<h3 class="b-footer__h meta">Information</h3>\n      <ul>\n        <li><a href="#faq" data-route="/faq/">Frequently asked questions</a></li>\n        <li><a href="#footer-info" data-route="/participation-terms/" data-future="/en/participation-terms/" data-future-note="' + futureNote("Participation terms") + '">Participation terms</a></li>\n        <li><a href="#footer-info" data-route="/privacy-policy/" data-future="/en/privacy-policy/" data-future-note="' + futureNote("Privacy policy") + '">Privacy policy</a></li>\n      </ul>\n      <p class="fq-note meta" role="status" aria-live="polite" data-future-out></p>'],
  ['<div class="b-footer__col b-footer__col--info">', '<div class="b-footer__col b-footer__col--info" id="footer-info">'],
  ['<h3 class="b-footer__h meta">Επικοινωνία</h3>\n      <p class="b-footer__invite">Έχεις μια ερώτηση ή θέλεις να ταξιδέψουμε παρέα; Επικοινώνησε μαζί μας.</p>',
   '<h3 class="b-footer__h meta">Contact</h3>\n      <p class="b-footer__invite">Have a question, or want to travel with us? Get in touch.</p>'],
  ['<span class="is-pending" aria-disabled="true">αναμένεται</span>', '<span class="is-pending" aria-disabled="true">coming soon</span>'],
  ['<span class="b-footer__k meta">Τηλέφωνο</span>', '<span class="b-footer__k meta">Phone</span>'],
];

for (const [el, en, n = 1] of PAIRS) {
  const count = html.split(el).length - 1;
  if (count !== n) { console.error(`✗ expected ${n}, found ${count}:\n  ${el.slice(0, 140)}`); process.exit(1); }
  html = html.split(el).join(en);
}

/* shared assets: absolute paths so /en/ loads the same files (no copies) */
html = html.replace(/(\s(?:src|href|poster)=")(?!\/|https?:|#|mailto:|tel:)((?:shared\/|b\.css|b\.js)[^"]*)"/g, '$1/$2"')
           .replace(/(srcset="|imagesrcset="|,\s*)(shared\/)/g, "$1/$2");
html = html.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- GENERATED from index.html by tools/i18n/build-home-en.mjs (Stage 12.1). Edit the Greek template or the pairs, then rebuild. -->");

/* no Greek text may reach the English page (the ΕΛ switcher label and its title are the only exceptions) */
const leftovers = html.replace('lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a>', "").match(/[^\n]{0,60}[Ͱ-Ͽἀ-῿][^\n]{0,60}/g);
if (leftovers) { console.error("✗ Greek text left in en/index.html:\n  " + leftovers.join("\n  ")); process.exit(1); }
const rel = html.match(/(?:src|href|srcset)="(?:shared\/|b\.)/g);
if (rel) { console.error("✗ relative asset paths left: " + rel.join(", ")); process.exit(1); }

mkdirSync(join(root, "en"), { recursive: true });
writeFileSync(join(root, "en", "index.html"), html);
console.log(`✓ en/index.html (${PAIRS.length} pairs, ${html.length} bytes)`);
