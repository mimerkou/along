/* along. — English Trips & Events builder (Stage 12.2)
   The Greek pages stay the single templates. This script applies the English copy and writes:
     trips/index.html          → en/trips/index.html        (/en/trips/)
     events/index.html         → en/events/index.html       (/en/events/)
     trips/_trip/index.html    → en/trips/_trip/index.html  (shell of every /en/trips/{slug}/, Netlify rewrite)
     events/_event/index.html  → en/events/_event/index.html (shell of every /en/events/{slug}/)
     404.html                  → en/404.html                (every unknown /en/… URL, real HTTP 404)
   Same structure, same CSS, same JS, same media: the copy differs only. Dynamic content (cards, map, single pages)
   comes from shared/experiences.js → i18n.en and the L(greek, english) labels in trips.js / events.js / trip.js.

   Run after any change to these Greek templates:  node tools/i18n/build-pages-en.mjs
   Every pair must match its template (exact count); the build stops when one no longer matches or Greek text is left.
   Copy reference: docs/EDITORIAL-COPY-SYSTEM.md §3–6, §9d · WordPress: the same strings become __() / translated fields. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ORIGIN = "https://along-travel.netlify.app"; /* preview origin, replaced by the production domain at launch */
const ARROW = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
const futureNote = (page) => `The English ${page} page is coming in the next phase.`;
const DOT = '<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span>';

/* ---------- shared chrome: head basics, header, menu, footer (same on every page) ---------- */
const chrome = (kind) => [
  ['<html lang="el" class="no-js">', '<html lang="en" class="no-js">'],
  ['<a class="skip-link" href="#main">Μετάβαση στο περιεχόμενο</a>', '<a class="skip-link" href="#main">Skip to content</a>'],
  ['<a class="b-header__logo" href="/" aria-label="along. — αρχική">', '<a class="b-header__logo" href="/en/" aria-label="along. — home">'],
  ['<nav class="b-nav" aria-label="Κύρια πλοήγηση">', '<nav class="b-nav" aria-label="Main navigation">'],
  [/<li><a href="\/trips\/"( aria-current="page")?>Ταξίδια<\/a><\/li>/g, '<li><a href="/en/trips/"$1>Trips</a></li>', 2],
  [/<li><a href="\/events\/"( aria-current="page")?>Δράσεις<\/a><\/li>/g, '<li><a href="/en/events/"$1>Events</a></li>', 2],
  ['<li><a href="/together/">Μαζί</a></li>', '<li><a href="/en/#together" data-route="/together/">Together</a></li>', 2],
  ['<li><a href="/stories/">Ιστορίες</a></li>', '<li><a href="/en/#stories" data-route="/stories/">Stories</a></li>', 2],
  ['<li><a href="/contact/">Επικοινωνία</a></li>', '<li><a href="#contact" data-route="/contact/">Contact</a></li>'],
  ['<div class="lang" role="group" aria-label="Γλώσσα">', '<div class="lang" role="group" aria-label="Language">'],
  ['<span class="b-menu-btn__label" data-menu-label>Μενού</span>', '<span class="b-menu-btn__label" data-menu-label>Menu</span>'],
  [/<li><a href="\/trips\/"( aria-current="page")?><span class="meta">01<\/span><span class="b-menu__w">ταξίδια<\/span><\/a><\/li>/g, '<li><a href="/en/trips/"$1><span class="meta">01</span><span class="b-menu__w">trips</span></a></li>'],
  [/<li><a href="\/events\/"( aria-current="page")?><span class="meta">02<\/span><span class="b-menu__w">δράσεις<\/span><\/a><\/li>/g, '<li><a href="/en/events/"$1><span class="meta">02</span><span class="b-menu__w">events</span></a></li>'],
  ['<li><a href="/together/"><span class="meta">03</span><span class="b-menu__w">μαζί</span></a></li>', '<li><a href="/en/#together" data-route="/together/"><span class="meta">03</span><span class="b-menu__w">together</span></a></li>'],
  ['<li><a href="/stories/"><span class="meta">04</span><span class="b-menu__w">ιστορίες</span></a></li>', '<li><a href="/en/#stories" data-route="/stories/"><span class="meta">04</span><span class="b-menu__w">stories</span></a></li>'],
  ['<li><a href="/contact/"><span class="meta">05</span><span class="b-menu__w">επικοινωνία</span></a></li>', '<li><a href="#contact" data-route="/contact/"><span class="meta">05</span><span class="b-menu__w">contact</span></a></li>'],
  /* footer */
  ['<h2 class="sr-only" id="b-footer-title">along. — πληροφορίες</h2>', '<h2 class="sr-only" id="b-footer-title">along. — information</h2>'],
  ['<a class="b-footer__mark" href="/" aria-label="along. — αρχική">', '<a class="b-footer__mark" href="/en/" aria-label="along. — home">'],
  ['<span class="sr-only"> (ανοίγει σε νέα καρτέλα)</span>', '<span class="sr-only"> (opens in a new tab)</span>', 2],
  ['<h3 class="b-footer__h meta" id="f-discover">Ανακάλυψε</h3>', '<h3 class="b-footer__h meta" id="f-discover">Explore</h3>'],
  ['<div class="b-footer__col b-footer__col--info">', '<div class="b-footer__col b-footer__col--info" id="footer-info">'],
  ['<h3 class="b-footer__h meta">Πληροφορίες</h3>\n      <ul>\n        <li><a href="/faq/">Συχνές ερωτήσεις</a></li>\n        <li><a href="/participation-terms/">Όροι συμμετοχής</a></li>\n        <li><a href="/privacy-policy/">Πολιτική απορρήτου</a></li>\n      </ul>',
   '<h3 class="b-footer__h meta">Information</h3>\n      <ul>\n        <li><a href="/en/#faq" data-route="/faq/">Frequently asked questions</a></li>\n        <li><a href="#footer-info" data-route="/participation-terms/" data-future="/en/participation-terms/" data-future-note="' + futureNote("Participation terms") + '">Participation terms</a></li>\n        <li><a href="#footer-info" data-route="/privacy-policy/" data-future="/en/privacy-policy/" data-future-note="' + futureNote("Privacy policy") + '">Privacy policy</a></li>\n      </ul>\n      <p class="fq-note meta" role="status" aria-live="polite" data-future-out></p>'],
  ['<h3 class="b-footer__h meta">Επικοινωνία</h3>\n      <p class="b-footer__invite">Έχεις μια ερώτηση ή θέλεις να ταξιδέψουμε παρέα; Επικοινώνησε μαζί μας.</p>',
   '<h3 class="b-footer__h meta">Contact</h3>\n      <p class="b-footer__invite">Have a question, or want to travel with us? Get in touch.</p>'],
  ['<span class="is-pending" aria-disabled="true">αναμένεται</span>', '<span class="is-pending" aria-disabled="true">coming soon</span>'],
  ['<span class="b-footer__k meta">Τηλέφωνο</span>', '<span class="b-footer__k meta">Phone</span>'],
];

/* ---------- head: titles, descriptions, Open Graph, canonical + reciprocal hreflang (archives) ---------- */
const head = (route, titleEl, titleEn, descEl, descEn) => [
  [`<title>${titleEl} — along. travel &amp; beyond</title>`, `<title>${titleEn} — along. travel &amp; beyond</title>`],
  [`<meta property="og:title" content="${titleEl} — along. travel &amp; beyond">`, `<meta property="og:title" content="${titleEn} — along. travel &amp; beyond">`],
  [`<meta name="twitter:title" content="${titleEl} — along. travel &amp; beyond">`, `<meta name="twitter:title" content="${titleEn} — along. travel &amp; beyond">`],
  [`<meta name="description" content="${descEl}">`, `<meta name="description" content="${descEn}">\n<meta property="og:description" content="${descEn}">`],
  ...(route ? [
    ['<meta property="og:locale" content="el_GR">\n<meta property="og:locale:alternate" content="en_GB">\n<meta property="og:url" content="' + ORIGIN + route + '">',
     '<meta property="og:locale" content="en_GB">\n<meta property="og:locale:alternate" content="el_GR">\n<meta property="og:url" content="' + ORIGIN + "/en" + route + '">'],
    ['<link rel="canonical" href="' + ORIGIN + route + '">', '<link rel="canonical" href="' + ORIGIN + "/en" + route + '">'],
  ] : [['<meta property="og:locale" content="el_GR">', '<meta property="og:locale" content="en_GB">\n<meta property="og:locale:alternate" content="el_GR">']]),
];

const PAGES = [
  /* ==================== /en/trips/ ==================== */
  { src: "trips/index.html", out: "en/trips/index.html", pairs: [
    ...head("/trips/", "Ταξίδια", "Trips",
      "Τα ταξίδια του along.: επόμενοι προορισμοί, ο χάρτης των διαδρομών μας και τα ταξίδια που ήδη μοιραστήκαμε. Prototype, placeholder υλικό.",
      "along. trips: where we’re heading next, the map of our journeys and the trips we’ve already shared. Prototype preview."),
    ...chrome("trip"),
    ['<a href="/trips/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a lang="en" aria-disabled="true" title="English version coming soon">EN</a>',
     '<a href="/trips/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/trips/" aria-current="true" lang="en">EN</a>'],
    ['<a class="btn btn--sm b-header__cta" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="#contact" data-route="/contact/" data-query="?type=trip"><span>Register interest</span>'],
    ['<a class="btn btn--light" href="#upcoming"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="#upcoming"><span>Next trip</span>'],
    /* 01 hero */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Ταξίδια</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Trips</p>'],
    ['<span class="th__in">ο κόσμος</span></span> <span class="th__l th__l--2"><span class="th__in">είναι εκεί έξω<span', '<span class="th__in">the world</span></span> <span class="th__l th__l--2"><span class="th__in">is out there<span'],
    ['<p class="th__lead">Νέοι ορίζοντες, διαφορετικοί πολιτισμοί και διαδρομές που μας φέρνουν πιο κοντά στον κόσμο και μεταξύ μας.</p>',
     '<p class="th__lead">New horizons, different cultures and routes that bring us closer to the world and to one another.</p>'],
    ['<span>Ανακάλυψε τα επόμενα ταξίδια</span>', '<span>Explore our upcoming trips</span>'],
    /* 02 upcoming (+ static no-JS fallback) */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Επερχόμενα ταξίδια</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Upcoming trips</p>'],
    ['id="tu-title">οι επόμενοι ορίζοντες<span', 'id="tu-title">new horizons await<span'],
    ['<p class="t-copy">Κάθε προορισμός κρύβει κάτι διαφορετικό. Ανακάλυψε πού ταξιδεύουμε στη συνέχεια και βρες τη διαδρομή που σου ταιριάζει.</p>',
     '<p class="t-copy">Every destination has something different to offer. Discover where we’re heading next and find the trip that feels right for you.</p>'],
    ['href="/trips/dolomites-venice-2027/"', 'href="/en/trips/dolomites-venice-2027/"', 3],
    ['<span>Ιουν 2027</span>', '<span>Jun 2027</span>'],
    ['<span>Επερχόμενο</span></p>', '<span>Upcoming</span></p>'],
    ['>δολομίτες – βενετία</a></h3><p class="tu-place">Ιταλία · Δολομίτες · Βενετία</p>', '>dolomites – venice</a></h3><p class="tu-place">Italy · Dolomites · Venice</p>'],
    ['<div><dt class="meta">Ημερομηνίες</dt><dd>3–8 Ιουνίου 2027</dd></div><div><dt class="meta">Διάρκεια</dt><dd>6 ημέρες</dd></div>', '<div><dt class="meta">Dates</dt><dd>3–8 June 2027</dd></div><div><dt class="meta">Duration</dt><dd>6 days</dd></div>'],
    ['<p class="tu-story">Από τα επιβλητικά ορεινά τοπία των Δολομιτών μέχρι τα γραφικά κανάλια της Βενετίας. Ένα ταξίδι γεμάτο αντιθέσεις, ανακαλύψεις και νέες εμπειρίες, σε δύο από τις πιο ξεχωριστές πλευρές της Ιταλίας.</p>',
     '<p class="tu-story">From the dramatic mountain landscapes of the Dolomites to the picturesque canals of Venice. A journey filled with contrasts, discoveries and new experiences, across two of Italy’s most remarkable destinations.</p>'],
    ['<a class="btn tu-cta" href="/contact/?type=trip&amp;experience=dolomites-venice-2027"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn tu-cta" href="#contact" data-route="/contact/" data-query="?type=trip&amp;experience=dolomites-venice-2027"><span>Register interest</span>'],
    ['">Δες περισσότερα<svg', '">Discover more<svg'],
    /* 03 map */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Ο χάρτης μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Our map</p>'],
    ['id="tw-title">ο κόσμος, μέσα από τις διαδρομές μας<span', 'id="tw-title">the world through our journeys<span'],
    ['<p class="t-copy">Από τόπους που έχουμε ήδη ανακαλύψει μέχρι εκείνους που μας περιμένουν. Κάθε σημείο στον χάρτη είναι και ένα διαφορετικό κεφάλαιο της διαδρομής μας.</p>',
     '<p class="t-copy">From places we’ve already explored to those still waiting to be discovered, every point on the map marks a different chapter of our story.</p>'],
    ['aria-label="Προορισμοί στον χάρτη"', 'aria-label="Destinations on the map"'],
    ['aria-label="Έλεγχος χάρτη"', 'aria-label="Map controls"'],
    ['aria-label="Μεγέθυνση"', 'aria-label="Zoom in"'],
    ['aria-label="Σμίκρυνση"', 'aria-label="Zoom out"'],
    ['data-zoom="fit">Όλα τα σημεία</button>', 'data-zoom="fit">All points</button>'],
    ['data-zoom="world">Όλος ο κόσμος</button>', 'data-zoom="world">Whole world</button>'],
    ['<ul class="tw-legend meta" aria-label="Υπόμνημα">', '<ul class="tw-legend meta" aria-label="Map key">'],
    ['aria-hidden="true"></i>Επερχόμενο</li>', 'aria-hidden="true"></i>Upcoming</li>'],
    ['aria-hidden="true"></i>Ολοκληρωμένο</li>', 'aria-hidden="true"></i>Completed</li>'],
    ['aria-hidden="true"></i>Άλλες χρονιές</li>', 'aria-hidden="true"></i>Other years</li>'],
    ['aria-hidden="true"></i>Τοποθεσίες του ίδιου ταξιδιού</li>', 'aria-hidden="true"></i>Places on the same trip</li>'],
    ['<p class="tw-list__h meta">Επερχόμενα</p>', '<p class="tw-list__h meta">Upcoming</p>'],
    ['<span class="tw-dest__t">δολομίτες – βενετία</span><span class="tw-dest__m meta">Ιούνιος 2027</span>', '<span class="tw-dest__t">dolomites – venice</span><span class="tw-dest__m meta">June 2027</span>'],
    ['<p class="tw-list__h meta">Ολοκληρωμένα</p>', '<p class="tw-list__h meta">Completed</p>'],
    ['<span class="tw-dest__t">Σλοβενία</span><span class="tw-dest__m meta">Σεπτέμβριος 2026</span>', '<span class="tw-dest__t">Slovenia</span><span class="tw-dest__m meta">April 2026</span>'],
    ['<span class="tw-dest__t">Μαρόκο</span><span class="tw-dest__m meta">Απρίλιος 2026</span>', '<span class="tw-dest__t">Morocco</span><span class="tw-dest__m meta">October 2026</span>'],
    ['<p class="tw-fine meta">Τα σημεία δείχνουν την περιοχή του προορισμού, όχι τη διαδρομή του ταξιδιού. Χαρτογραφία: Natural Earth.</p>',
     '<p class="tw-fine meta">Points mark the area of each destination, not the route of the trip. Cartography: Natural Earth.</p>'],
    /* 04 past trips (+ static fallback) */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Προηγούμενα ταξίδια</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Past trips</p>'],
    ['id="tc-title">εκεί που ταξιδέψαμε<span', 'id="tc-title">places we’ve explored<span'],
    ['<p class="t-copy">Διαδρομές που έγιναν αναμνήσεις και προορισμοί που έγιναν μέρος της ιστορίας μας.</p>',
     '<p class="t-copy">Journeys that became memories, and destinations that became part of our story.</p>'],
    ['aria-label="Φίλτρο ανά έτος"', 'aria-label="Filter by year"'],
    ['<a class="tc-row__a" href="/trips/slovenia/" data-img="slovenia/bled-lake-church" data-cap="Σλοβενία · Σεπτέμβριος 2026" data-title="Σλοβενία">',
     '<a class="tc-row__a" href="/en/trips/slovenia/" data-img="slovenia/bled-lake-church" data-cap="Slovenia · April 2026" data-title="Slovenia">'],
    ['<span class="tc-row__name">Σλοβενία</span><span class="tc-row__meta meta"><span>Σεπτέμβριος 2026</span><span>7 ημέρες</span><span>Ταξιδιωτικό ημερολόγιο</span></span>',
     '<span class="tc-row__name">Slovenia</span><span class="tc-row__meta meta"><span>April 2026</span><span>5 days</span><span>Travel journal</span></span>'],
    ['<a class="tc-row__a" href="/trips/morocco/" data-img="morocco/souk-lanterns" data-cap="Μαρόκο · Απρίλιος 2026" data-title="Μαρόκο">',
     '<a class="tc-row__a" href="/en/trips/morocco/" data-img="morocco/souk-lanterns" data-cap="Morocco · October 2026" data-title="Morocco">'],
    ['<span class="tc-row__name">Μαρόκο</span><span class="tc-row__meta meta"><span>Απρίλιος 2026</span><span>7 ημέρες</span><span>Φωτογραφικό ημερολόγιο</span></span>',
     '<span class="tc-row__name">Morocco</span><span class="tc-row__meta meta"><span>October 2026</span><span>6 days</span><span>Photo journal</span></span>'],
    ['<span class="meta" data-cap-meta>Αρχείο ταξιδιών</span><span class="tc-preview__title" data-cap-title>διάλεξε έναν προορισμό</span>',
     '<span class="meta" data-cap-meta>Trip archive</span><span class="tc-preview__title" data-cap-title>choose a destination</span>'],
    ['data-more>Περισσότερα ταξίδια<svg', 'data-more>More trips<svg'],
    /* 05 closing */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Η επόμενη περιπέτεια</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Your next adventure</p>'],
    ['<h2 class="tn__title" id="tn-title">πού θα μας βρει η επόμενη διαδρομή;</h2>', '<h2 class="tn__title" id="tn-title">where will the road take us next?</h2>'],
    ['<p class="tn__copy">Δεν χρειάζεται να έχεις παρέα για να ξεκινήσεις. Μπορείς να τη συναντήσεις στη διαδρομή.</p>',
     '<p class="tn__copy">You don’t need a travel companion to set off. You might just find one along the way.</p>'],
    ['<a class="btn btn--light tn__cta" href="/contact/?type=trip"><span>Επικοινώνησε μαζί μας</span>', '<a class="btn btn--light tn__cta" href="#contact" data-route="/contact/" data-query="?type=trip"><span>Get in touch</span>'],
  ] },

  /* ==================== /en/events/ ==================== */
  { src: "events/index.html", out: "en/events/index.html", pairs: [
    ...head("/events/", "Δράσεις", "Events",
      "Οι δράσεις του along.: μικρές αποδράσεις, νέες δραστηριότητες και όμορφες αφορμές για να βρεθούμε ξανά μαζί. Prototype.",
      "along. events: short escapes, new activities and meaningful reasons to spend time together again. Prototype preview."),
    ...chrome("event"),
    ['<a href="/events/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a lang="en" aria-disabled="true" title="English version coming soon">EN</a>',
     '<a href="/events/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/events/" aria-current="true" lang="en">EN</a>'],
    ['<a class="btn btn--sm b-header__cta" href="/contact/?type=event"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="#contact" data-route="/contact/" data-query="?type=event"><span>Register interest</span>'],
    ['<a class="btn btn--light" href="#upcoming"><span>Επόμενες δράσεις</span>', '<a class="btn btn--light" href="#upcoming"><span>Upcoming events</span>'],
    /* 01 hero */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Δράσεις</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Events</p>'],
    ['<span class="eh__in">πέρα από την</span></span> <span class="eh__l eh__l--2"><span class="eh__in">καθημερινότητα<span', '<span class="eh__in">beyond the</span></span> <span class="eh__l eh__l--2"><span class="eh__in">everyday<span'],
    ['<p class="eh__lead">Μικρές αποδράσεις, νέες δραστηριότητες και όμορφες αφορμές για να βρεθούμε ξανά μαζί.</p>',
     '<p class="eh__lead">Short escapes, new activities and meaningful reasons to spend time together again.</p>'],
    ['<span>Ανακάλυψε τις επόμενες δράσεις</span>', '<span>Explore our upcoming events</span>'],
    /* 02 upcoming + empty state */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Επερχόμενες δράσεις</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Upcoming events</p>'],
    ['id="eu-title">νέες αφορμές να βρεθούμε<span', 'id="eu-title">new reasons to get together<span'],
    ['<p class="t-copy">Από μια μέρα στη φύση μέχρι μια ξεχωριστή απόδραση. Ανακάλυψε την επόμενη εμπειρία που μπορούμε να μοιραστούμε.</p>',
     '<p class="t-copy">From a day in nature to a memorable escape, discover what we could share next.</p>'],
    ['<li>Δεκ</li><li>Ιαν</li><li>Φεβ</li><li>Μαρ</li><li>Απρ</li><li>Μάι</li>', '<li>Dec</li><li>Jan</li><li>Feb</li><li>Mar</li><li>Apr</li><li>May</li>'],
    ['<p class="eu-empty__title">κάτι όμορφο ετοιμάζεται<span', '<p class="eu-empty__title">something good is taking shape<span'],
    ['<p class="eu-empty__copy">Οι επόμενες δράσεις μας θα ανακοινωθούν σύντομα. Μέχρι τότε, ανακάλυψε μερικές από τις εμπειρίες που έχουμε ήδη μοιραστεί.</p>',
     '<p class="eu-empty__copy">Our upcoming events will be announced soon. Until then, explore some of the moments we’ve already shared.</p>'],
    ['<span>Δες τις προηγούμενες δράσεις</span>', '<span>Explore past events</span>'],
    /* 03 spirit */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Η φιλοσοφία μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Our philosophy</p>'],
    ['style="--d:1">δεν χρειάζεται <span class="b-nowrap">να πας μακριά<span', 'style="--d:1">you don’t have to <span class="b-nowrap">go far<span'],
    ['<p class="es__text" data-reveal style="--d:2">Μερικές φορές, οι πιο όμορφες εμπειρίες βρίσκονται πιο κοντά απ’ όσο φανταζόμαστε. Αρκεί να αφήσουμε για λίγο τα γνώριμα, να δοκιμάσουμε κάτι διαφορετικό και να το μοιραστούμε με άλλους ανθρώπους.</p>',
     '<p class="es__text" data-reveal style="--d:2">Sometimes, the most memorable experiences are closer than we imagine. All it takes is stepping away from the familiar, trying something different and sharing it with others.</p>'],
    ['alt="Παρέα περπατά σε δασικό μονοπάτι με τον ήλιο του απογεύματος"', 'alt="Friends walking a forest trail in the afternoon sun"'],
    ['alt="Τρεις φίλοι περπατούν στην παραλία στο ηλιοβασίλεμα"', 'alt="Three friends walking on the beach at sunset"'],
    ['alt="Γιόγκα σε ταράτσα δίπλα στη θάλασσα"', 'alt="Yoga on a terrace by the sea"'],
    ['alt="Μακρύ τραπέζι κάτω από τις πορτοκαλιές"', 'alt="A long table beneath the orange trees"'],
    ['alt="Παρέα γύρω από τραπέζι κάτω από τις ελιές"', 'alt="Friends around a table beneath the olive trees"'],
    /* 04 past events (+ static fallback) */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Προηγούμενες δράσεις</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Past events</p>'],
    ['id="ea-title">όμορφες στιγμές, κοινές αναμνήσεις<span', 'id="ea-title">beautiful moments, shared memories<span'],
    ['<p class="t-copy">Μέρες που μας έφεραν πιο κοντά, εμπειρίες που μοιραστήκαμε και στιγμές που συνεχίζουμε να θυμόμαστε.</p>',
     '<p class="t-copy">Days that brought us closer, moments we’ve shared and memories we still carry with us.</p>'],
    ['aria-label="Φίλτρο ανά έτος"', 'aria-label="Filter by year"'],
    ['href="/events/foinikounta/"', 'href="/en/events/foinikounta/"', 2],
    ['<span class="em__src meta">Φωτογραφία: Nikos Tsiak</span>', '<span class="em__src meta">Photo: Nikos Tsiak</span>'],
    ['<span>Ολοκληρώθηκε</span></p><h3 class="em__title"><a href="/en/events/foinikounta/">Φοινικούντα</a></h3>', '<span>Completed</span></p><h3 class="em__title"><a href="/en/events/foinikounta/">Finikounda</a></h3>'],
    ['<p class="em__meta">Παραλία Μαυροβούνι · Μεσσηνία <i aria-hidden="true">·</i> 28–29 Αυγούστου 2026 <i aria-hidden="true">·</i> 2 ημέρες</p>',
     '<p class="em__meta">Mavrovouni Beach · Messinia <i aria-hidden="true">·</i> 28–29 August 2026 <i aria-hidden="true">·</i> 2 days</p>'],
    ['<p class="em__copy">Δύο μέρες με θάλασσα, κίνηση και σύνδεση κάτω από την Πανσέληνο. SUP yoga πάνω στο νερό, beach yoga στην άμμο το ηλιοβασίλεμα, floating relaxation και διαλογισμός με το φως του φεγγαριού.</p>',
     '<p class="em__copy">Two days of sea, movement and connection under the full moon. SUP yoga on the water, beach yoga on the sand at sunset, floating relaxation and meditation by moonlight.</p>'],
    ['<span class="meta">Σε συνεργασία με</span><span class="em__who"><b>Δέσποινα Χρονοπούλου</b>', '<span class="meta">In collaboration with</span><span class="em__who"><b>Despoina Chronopoulou</b>'],
    ['data-ev-more-b>Περισσότερες δράσεις<svg', 'data-ev-more-b>More events<svg'],
    /* 05 closing */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Μια ανοιχτή πρόσκληση</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>An open invitation</p>'],
    ['id="ef-title">ας κάνουμε <span class="b-nowrap">κάτι διαφορετικό<span', 'id="ef-title">let’s do <span class="b-nowrap">something different<span'],
    ['<p class="ef__copy">Μια νέα εμπειρία μπορεί να ξεκινήσει πολύ πιο κοντά απ’ όσο νομίζεις.</p>', '<p class="ef__copy">Something new might be waiting much closer than you think.</p>'],
    ['<a class="btn btn--light ef__cta" href="/contact/?type=event"><span>Επικοινώνησε μαζί μας</span>', '<a class="btn btn--light ef__cta" href="#contact" data-route="/contact/" data-query="?type=event"><span>Get in touch</span>'],
  ] },

  /* ==================== /en/trips/{slug}/ shell ==================== */
  ...["trip", "event"].map((k) => {
    const T = k === "trip";
    return { src: T ? "trips/_trip/index.html" : "events/_event/index.html", out: T ? "en/trips/_trip/index.html" : "en/events/_event/index.html", single: true, pairs: [
      ...head(null, T ? "Ταξίδι" : "Δράση", T ? "Trip" : "Event",
        T ? "Ταξίδι του along.: ο προορισμός, η εμπειρία, στιγμές και πρακτικές πληροφορίες." : "Δράση του along.: η εμπειρία, highlights, στιγμές και πρακτικές πληροφορίες.",
        T ? "An along. trip: the destination, the experience, moments from the road and practical information." : "An along. event: the experience, highlights, moments and practical information."),
      ...chrome(k),
      /* i18n.js in <head>: the template renders before the footer is parsed and needs the language helpers early */
      ['<script src="/trips/_trip/trip-head.js"></script>', '<script src="/shared/i18n.js"></script>\n<script src="/trips/_trip/trip-head.js"></script>'],
      ['<script src="/shared/i18n.js"></script>\n<script src="/shared/engine.js"></script>', '<script src="/shared/engine.js"></script>'],
      ['<a href="#" aria-current="true" lang="el" data-lang-el>ΕΛ</a><span aria-hidden="true">/</span><a lang="en" data-lang-en aria-disabled="true" title="English version coming soon">EN</a>',
       '<a href="/' + (T ? "trips" : "events") + '/" lang="el" hreflang="el" data-lang-el title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="#" aria-current="true" lang="en" data-lang-en>EN</a>'],
      ['<a class="btn btn--sm b-header__cta" href="#final" data-head-cta><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="#final" data-head-cta><span>Register interest</span>'],
      T ? ['<a class="btn btn--light" href="/trips/#upcoming"><span>Επόμενα ταξίδια</span>', '<a class="btn btn--light" href="/en/trips/#upcoming"><span>Upcoming trips</span>']
        : ['<a class="btn btn--light" href="/events/#upcoming"><span>Επόμενες δράσεις</span>', '<a class="btn btn--light" href="/en/events/#upcoming"><span>Upcoming events</span>'],
      T ? ['<p class="meta">along. — ταξίδια</p><h1>Η σελίδα του ταξιδιού χρειάζεται JavaScript σε αυτό το prototype.</h1><p><a class="tline" href="/trips/">Όλα τα ταξίδια</a></p>',
           '<p class="meta">along. — trips</p><h1>The trip page needs JavaScript in this prototype.</h1><p><a class="tline" href="/en/trips/">All trips</a></p>']
        : ['<p class="meta">along. — δράσεις</p><h1>Η σελίδα της δράσης χρειάζεται JavaScript σε αυτό το prototype.</h1><p><a class="tline" href="/events/">Όλες οι δράσεις</a></p>',
           '<p class="meta">along. — events</p><h1>The event page needs JavaScript in this prototype.</h1><p><a class="tline" href="/en/events/">All events</a></p>'],
      [/<!-- (One template for every|Single Event page)[^\n]*-->/, T
        ? "<!-- English shell of the single trip template: every /en/trips/{slug}/ (Netlify rewrite → /en/trips/_trip/). Generated by tools/i18n/build-pages-en.mjs; canonical, hreflang and meta are set per slug by trip-head.js. -->"
        : "<!-- English shell of the single event template: every /en/events/{slug}/ (Netlify rewrite → /en/events/_event/). Generated by tools/i18n/build-pages-en.mjs; canonical, hreflang and meta are set per slug by trip-head.js. -->"],
    ] };
  }),

  /* ==================== /en/404.html ==================== */
  { src: "404.html", out: "en/404.html", pairs: [
    ['<title>Η σελίδα δεν βρέθηκε — along. travel &amp; beyond</title>', '<title>Page not found — along. travel &amp; beyond</title>'],
    ['<meta name="description" content="Η σελίδα που αναζητάς δεν υπάρχει ή έχει μετακινηθεί.">', '<meta name="description" content="The page you’re looking for doesn’t exist or has moved.">'],
    ...chrome("404"),
    ['<a href="/" aria-current="true" lang="el" data-keep-href>ΕΛ</a><span aria-hidden="true">/</span><a lang="en" aria-disabled="true" title="English version coming soon">EN</a>',
     '<a href="/" lang="el" hreflang="el" data-keep-href title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/" aria-current="true" lang="en" data-keep-href>EN</a>'],
    ['<a class="btn btn--sm b-header__cta" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="#contact" data-route="/contact/" data-query="?type=trip"><span>Register interest</span>'],
    ['<a class="btn btn--light" href="/trips/#upcoming"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="/en/trips/#upcoming"><span>Next trip</span>'],
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Εκτός διαδρομής</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Off the path</p>'],
    ['<span class="nf__l"><span>πήραμε λάθος</span></span> <span class="nf__l"><span class="b-nowrap">στροφή<span', '<span class="nf__l"><span>we took a</span></span> <span class="nf__l"><span class="b-nowrap">wrong turn<span'],
    ['<p class="nf__copy">Η σελίδα που αναζητάς δεν υπάρχει ή έχει μετακινηθεί. Ας επιστρέψουμε μαζί στη διαδρομή.</p>',
     '<p class="nf__copy">The page you’re looking for doesn’t exist or has moved. Let’s find our way back together.</p>'],
    ['<p class="sr-only">Σφάλμα 404.</p>', '<p class="sr-only">Error 404.</p>'],
    ['<a class="btn" href="/"><span>Επιστροφή στην αρχική</span>', '<a class="btn" href="/en/"><span>Back to homepage</span>'],
    ['<a class="tline" href="/trips/">Δες τα ταξίδια<svg', '<a class="tline" href="/en/trips/">See the trips<svg'],
    ['<figcaption class="meta nf__cap">Σφάλμα 404</figcaption>', '<figcaption class="meta nf__cap">Error 404</figcaption>'],
  ] },
];

let failed = false;
for (const page of PAGES) {
  let html = readFileSync(join(root, page.src), "utf8");
  for (const [el, en, n = 1] of page.pairs) {
    const count = el instanceof RegExp ? (html.match(el.global ? el : new RegExp(el.source, "g")) || []).length : html.split(el).length - 1;
    if (count !== n) { console.error(`✗ ${page.src}: expected ${n}, found ${count}:\n  ${String(el).slice(0, 150)}`); failed = true; continue; }
    html = el instanceof RegExp ? html.replace(el, en) : html.split(el).join(en);
  }
  html = html.replace("<!DOCTYPE html>", `<!DOCTYPE html>\n<!-- GENERATED from ${page.src} by tools/i18n/build-pages-en.mjs (Stage 12.2). Edit the Greek template or the pairs, then rebuild. -->`);
  /* no Greek text may reach the English page (the ΕΛ switcher label and its title are the only exceptions) */
  const left = html.replace(/>ΕΛ</g, "><").replace(/title="Ελληνική έκδοση"/g, "")
    .replace(/<!--[\s\S]*?-->/g, "").replace(/<script[\s\S]*?<\/script>/g, "")
    .match(/[^\n]{0,60}[Ͱ-Ͽἀ-῿][^\n]{0,60}/g);
  if (left) { console.error(`✗ Greek text left in ${page.out}:\n  ` + left.join("\n  ")); failed = true; continue; }
  mkdirSync(dirname(join(root, page.out)), { recursive: true });
  writeFileSync(join(root, page.out), html);
  console.log(`✓ ${page.out} (${page.pairs.length} pairs)`);
}
if (failed) process.exit(1);
