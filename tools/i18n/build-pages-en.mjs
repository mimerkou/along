/* along. — English Trips & Events builder (Stage 12.2)
   The Greek pages stay the single templates. This script applies the English copy and writes:
     trips/index.html          → en/trips/index.html        (/en/trips/)
     events/index.html         → en/events/index.html       (/en/events/)
     trips/_trip/index.html    → en/trips/_trip/index.html  (shell of every /en/trips/{slug}/, Netlify rewrite)
     events/_event/index.html  → en/events/_event/index.html (shell of every /en/events/{slug}/)
     contact/index.html        → en/contact/index.html      (/en/contact/, Stage 12.4)
     faq/index.html            → en/faq/index.html          (/en/faq/, Stage 12.4: questions from shared/faq.js → i18n.en)
     participation-terms/, privacy-policy/ → en/…           (Stage 12.4: body from tools/i18n/legal-en/{page}.html)
     404.html                  → en/404.html                (every unknown /en/… URL, real HTTP 404)
     together/index.html       → en/together/index.html     (/en/together/, Stage 12.3)
     stories/index.html        → en/stories/index.html      (/en/stories/, Stage 12.3)
   Same structure, same CSS, same JS, same media: the copy differs only. Dynamic content (cards, map, single pages)
   comes from shared/experiences.js → i18n.en and the L(greek, english) labels in trips.js / events.js / trip.js.

   Run after any change to these Greek templates:  node tools/i18n/build-pages-en.mjs
   Every pair must match its template (exact count); the build stops when one no longer matches or Greek text is left.
   Copy reference: docs/EDITORIAL-COPY-SYSTEM.md §3–6, §9d · WordPress: the same strings become __() / translated fields. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import vm from "node:vm";
import { resolveRoutes } from "./resolve-routes.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ORIGIN = "https://along-travel.netlify.app"; /* preview origin, replaced by the production domain at launch */
const ARROW = '<svg class="tline__arrow" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
const futureNote = (page) => `The English ${page} page is coming in the next phase.`;
/* Stage 12.4 · English FAQ from the same shared data (shared/faq.js → i18n.en) and the same renderer as /faq/ */
const faqCtx = { window: {}, module: { exports: {} } };
vm.runInNewContext(readFileSync(join(root, "shared/faq.js"), "utf8"), faqCtx);
const FAQ_EN = createRequire(import.meta.url)(join(root, "faq/faq-render.js")).render(faqCtx.window.ALONG_FAQ_CATEGORIES, faqCtx.window.ALONG_FAQ, "en");
const FAQ_DESC_EL = (readFileSync(join(root, "faq/index.html"), "utf8").match(/<meta name="description" content="([^"]*)">/) || [])[1];
const DOT = '<span class="b-dot" aria-hidden="true"></span><span class="sr-only">.</span>';

/* ---------- shared chrome: head basics, header, menu, footer (same on every page) ---------- */
const chrome = (kind, tabs = 2) => [
  ['<html lang="el" class="no-js">', '<html lang="en" class="no-js">'],
  ['<a class="skip-link" href="#main">Μετάβαση στο περιεχόμενο</a>', '<a class="skip-link" href="#main">Skip to content</a>'],
  ['<a class="b-header__logo" href="/" aria-label="along. — αρχική">', '<a class="b-header__logo" href="/en/" aria-label="along. — home">'],
  ['<nav class="b-nav" aria-label="Κύρια πλοήγηση">', '<nav class="b-nav" aria-label="Main navigation">'],
  [/<li><a href="\/trips\/"( aria-current="page")?>Ταξίδια<\/a><\/li>/g, '<li><a href="/en/trips/"$1>Trips</a></li>', 2],
  [/<li><a href="\/events\/"( aria-current="page")?>Δράσεις<\/a><\/li>/g, '<li><a href="/en/events/"$1>Events</a></li>', 2],
  [/<li><a href="\/together\/"( aria-current="page")?>Μαζί<\/a><\/li>/g, '<li><a href="/en/together/"$1>Together</a></li>', 2],
  [/<li><a href="\/stories\/"( aria-current="page")?>Ιστορίες<\/a><\/li>/g, '<li><a href="/en/stories/"$1>Stories</a></li>', 2],
  [/<li><a href="\/contact\/"( aria-current="page")?>Επικοινωνία<\/a><\/li>/g, '<li><a href="/en/contact/"$1>Contact</a></li>'],
  ['<div class="lang" role="group" aria-label="Γλώσσα">', '<div class="lang" role="group" aria-label="Language">'],
  ['<span class="b-menu-btn__label" data-menu-label>Μενού</span>', '<span class="b-menu-btn__label" data-menu-label>Menu</span>'],
  [/<li><a href="\/trips\/"( aria-current="page")?><span class="meta">01<\/span><span class="b-menu__w">ταξίδια<\/span><\/a><\/li>/g, '<li><a href="/en/trips/"$1><span class="meta">01</span><span class="b-menu__w">trips</span></a></li>'],
  [/<li><a href="\/events\/"( aria-current="page")?><span class="meta">02<\/span><span class="b-menu__w">δράσεις<\/span><\/a><\/li>/g, '<li><a href="/en/events/"$1><span class="meta">02</span><span class="b-menu__w">events</span></a></li>'],
  [/<li><a href="\/together\/"( aria-current="page")?><span class="meta">03<\/span><span class="b-menu__w">μαζί<\/span><\/a><\/li>/g, '<li><a href="/en/together/"$1><span class="meta">03</span><span class="b-menu__w">together</span></a></li>'],
  [/<li><a href="\/stories\/"( aria-current="page")?><span class="meta">04<\/span><span class="b-menu__w">ιστορίες<\/span><\/a><\/li>/g, '<li><a href="/en/stories/"$1><span class="meta">04</span><span class="b-menu__w">stories</span></a></li>'],
  [/<li><a href="\/contact\/"( aria-current="page")?><span class="meta">05<\/span><span class="b-menu__w">επικοινωνία<\/span><\/a><\/li>/g, '<li><a href="/en/contact/"$1><span class="meta">05</span><span class="b-menu__w">contact</span></a></li>'],
  /* footer */
  ['<h2 class="sr-only" id="b-footer-title">along. — πληροφορίες</h2>', '<h2 class="sr-only" id="b-footer-title">along. — information</h2>'],
  ['<a class="b-footer__mark" href="/" aria-label="along. — αρχική">', '<a class="b-footer__mark" href="/en/" aria-label="along. — home">'],
  ['<span class="sr-only"> (ανοίγει σε νέα καρτέλα)</span>', '<span class="sr-only"> (opens in a new tab)</span>', tabs],
  ['<h3 class="b-footer__h meta" id="f-discover">Ανακάλυψε</h3>', '<h3 class="b-footer__h meta" id="f-discover">Explore</h3>'],
  ['<div class="b-footer__col b-footer__col--info">', '<div class="b-footer__col b-footer__col--info" id="footer-info">'],
  /* Information column (Stage 12.4: all three English pages are live) */
  ['<h3 class="b-footer__h meta">Πληροφορίες</h3>', '<h3 class="b-footer__h meta">Information</h3>'],
  [/<li><a href="\/faq\/"( aria-current="page")?>Συχνές ερωτήσεις<\/a><\/li>/g, '<li><a href="/en/faq/"$1>Frequently asked questions</a></li>'],
  [/<li><a href="\/participation-terms\/"( aria-current="page")?>Όροι συμμετοχής<\/a><\/li>/g, '<li><a href="/en/participation-terms/"$1>Participation terms</a></li>'],
  [/<li><a href="\/privacy-policy\/"( aria-current="page")?>Πολιτική απορρήτου<\/a><\/li>/g, '<li><a href="/en/privacy-policy/"$1>Privacy policy</a></li>'],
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
    ['<a href="/trips/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/trips/" lang="en" hreflang="en" title="English version">EN</a>',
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
    ['<span class="tw-dest__t">Σλοβενία</span><span class="tw-dest__m meta">Απρίλιος – Μάιος 2026</span>', '<span class="tw-dest__t">Slovenia</span><span class="tw-dest__m meta">April – May 2026</span>'],
    ['<span class="tw-dest__t">Μαρόκο</span><span class="tw-dest__m meta">Οκτώβριος 2026</span>', '<span class="tw-dest__t">Morocco</span><span class="tw-dest__m meta">October 2026</span>'],
    ['<p class="tw-fine meta">Τα σημεία δείχνουν την περιοχή του προορισμού, όχι τη διαδρομή του ταξιδιού. Χαρτογραφία: Natural Earth.</p>',
     '<p class="tw-fine meta">Points mark the area of each destination, not the route of the trip. Cartography: Natural Earth.</p>'],
    /* 04 past trips (+ static fallback) */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Προηγούμενα ταξίδια</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Past trips</p>'],
    ['id="tc-title">εκεί που ταξιδέψαμε<span', 'id="tc-title">places we’ve explored<span'],
    ['<p class="t-copy">Διαδρομές που έγιναν αναμνήσεις και προορισμοί που έγιναν μέρος της ιστορίας μας.</p>',
     '<p class="t-copy">Journeys that became memories, and destinations that became part of our story.</p>'],
    ['aria-label="Φίλτρο ανά έτος"', 'aria-label="Filter by year"'],
    ['<a class="tc-row__a" href="/trips/slovenia/" data-img="slovenia/bled-lake-church" data-cap="Σλοβενία · Απρίλιος – Μάιος 2026" data-title="Σλοβενία">',
     '<a class="tc-row__a" href="/en/trips/slovenia/" data-img="slovenia/bled-lake-church" data-cap="Slovenia · April – May 2026" data-title="Slovenia">'],
    ['<span class="tc-row__name">Σλοβενία</span><span class="tc-row__meta meta"><span>Απρίλιος – Μάιος 2026</span><span>5 ημέρες</span><span>Ταξιδιωτικό ημερολόγιο</span></span>',
     '<span class="tc-row__name">Slovenia</span><span class="tc-row__meta meta"><span>April – May 2026</span><span>5 days</span><span>Travel journal</span></span>'],
    ['<a class="tc-row__a" href="/trips/morocco/" data-img="morocco/souk-lanterns" data-cap="Μαρόκο · Οκτώβριος 2026" data-title="Μαρόκο">',
     '<a class="tc-row__a" href="/en/trips/morocco/" data-img="morocco/souk-lanterns" data-cap="Morocco · October 2026" data-title="Morocco">'],
    ['<span class="tc-row__name">Μαρόκο</span><span class="tc-row__meta meta"><span>Οκτώβριος 2026</span><span>6 ημέρες</span><span>Φωτογραφικό ημερολόγιο</span></span>',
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
    ['<a href="/events/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/events/" lang="en" hreflang="en" title="English version">EN</a>',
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

  /* ==================== /en/together/ (Stage 12.3) ==================== */
  { src: "together/index.html", out: "en/together/index.html", pairs: [
    ...head("/together/", "Μαζί", "Together",
      "Η ιστορία, η φιλοσοφία και οι άνθρωποι του along.: ο κόσμος είναι πιο όμορφος όταν τον μοιραζόμαστε. Prototype.",
      "The story, values and people behind along.: the world is more beautiful when we share it. Prototype preview."),
    ...chrome("together"),
    ['<a href="/together/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/together/" lang="en" hreflang="en" title="English version">EN</a>',
     '<a href="/together/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/together/" aria-current="true" lang="en">EN</a>'],
    ['<a class="btn btn--sm b-header__cta" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="#contact" data-route="/contact/" data-query="?type=trip"><span>Register interest</span>'],
    ['<a class="btn btn--light" href="/trips/#upcoming"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="/en/trips/#upcoming"><span>Next trip</span>'],
    /* 01 hero · The Thread */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Μαζί</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Together</p>'],
    ['data-gh-title>ο κόσμος είναι πιο όμορφος όταν τον <span class="b-nowrap">μοιραζόμαστε<span', 'data-gh-title>the world is more beautiful when we <span class="b-nowrap">share it<span'],
    ['<p class="gh__lead">Μια ιδέα που γεννήθηκε από την αγάπη για τα ταξίδια και την κίνηση. Και μεγαλώνει μέσα από τους ανθρώπους που συναντάμε στη διαδρομή.</p>',
     '<p class="gh__lead">An idea born from a love of travel and movement. One that continues to grow through the people we meet along the way.</p>'],
    ['<span>Γνώρισε την ιστορία μας</span>', '<span>Get to know our story</span>'],
    ['<p class="gh__src meta">Αυθεντικές στιγμές · Σλοβενία &amp; Μαρόκο, 2026</p>', '<p class="gh__src meta">Real moments · Slovenia &amp; Morocco, 2026</p>'],
    /* 02 how it all began · Two Loves */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Η ιστορία μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Our story</p>'],
    ['id="gs-title">όλα ξεκίνησαν από μια <span class="b-nowrap">ιδέα<span', 'id="gs-title">it all started with an <span class="b-nowrap">idea<span'],
    ['<p class="gs__q" data-reveal>Τι συμβαίνει όταν δύο μεγάλες αγάπες συναντιούνται;</p>', '<p class="gs__q" data-reveal>What happens when two great passions meet?</p>'],
    ['alt="Άσκηση σε ζευγάρι στο γρασίδι, ανάμεσα στα δέντρα, κατά τη διάρκεια του ταξιδιού στη Σλοβενία"', 'alt="A partner exercise on the grass among the trees, on our trip to Slovenia"'],
    ['<span class="gs__word">η κίνηση</span><span class="meta">Bled · Σλοβενία</span>', '<span class="gs__word">movement</span><span class="meta">Bled · Slovenia</span>'],
    ['<p>Για τον Κωνσταντίνο, η κίνηση και τα ταξίδια ήταν πάντα δύο αναπόσπαστα κομμάτια της ζωής του. Για χρόνια, όμως, η καθημερινότητα και οι επαγγελματικές υποχρεώσεις άφηναν ελάχιστο χώρο για την ανακάλυψη του κόσμου.</p>',
     '<p>For Konstantinos, movement and travel have always been two essential parts of his life. Yet for years, everyday routines and work commitments left little room for exploring the world.</p>'],
    ['aria-label="Η ομάδα φτάνει με τις βαλίτσες στα στενά της Εσαουίρα"', 'aria-label="The group arriving with their suitcases in the narrow streets of Essaouira"'],
    ['<span class="gs__word">τα ταξίδια</span><span class="meta">Εσαουίρα · Μαρόκο</span>', '<span class="gs__word">travel</span><span class="meta">Essaouira · Morocco</span>'],
    ['<p class="gs__turn" data-gs-turn data-reveal>Μέχρι που συνειδητοποίησε ότι δεν χρειαζόταν να επιλέξει ανάμεσα στα δύο.</p>', '<p class="gs__turn" data-gs-turn data-reveal>Until he realised he didn’t have to choose between the two.</p>'],
    ['aria-label="Ομαδική άσκηση στο πάρκο, στη Σλοβενία"', 'aria-label="A group workout in the park, in Slovenia"'],
    ['<figcaption class="meta">Κίνηση στη διαδρομή · Σλοβενία</figcaption>', '<figcaption class="meta">Moving on the road · Slovenia</figcaption>'],
    ['<p>Από αυτή την προσωπική ανάγκη γεννήθηκε μια ιδέα: να δημιουργεί εμπειρίες που συνδυάζουν την εξερεύνηση, την κίνηση, τη γνωριμία με διαφορετικούς πολιτισμούς και τη χαρά της ανθρώπινης σύνδεσης.</p>',
     '<p>From that personal realisation, an idea began to take shape: to create meaningful experiences that combine exploration, movement, the discovery of different cultures and the joy of human connection.</p>'],
    ['<p>Μια ιδέα που εξελίχθηκε μέσα από τα ταξίδια, τις συναντήσεις και τους ανθρώπους που έγιναν μέρος της διαδρομής.</p>',
     '<p>An idea that grew through the trips, the encounters and the people who became part of the story.</p>'],
    ['alt="Η ομάδα με τις γουρούνες στην παραλία, στο ηλιοβασίλεμα, νότια της Εσαουίρα"', 'alt="The group with their quad bikes on the beach at sunset, south of Essaouira"'],
    ['<span class="meta">Σήμερα</span><span>Σήμερα, το along. συνεχίζει αυτή την ιστορία, ανοίγοντας τον δρόμο για ακόμη περισσότερες κοινές εμπειρίες.</span>',
     '<span class="meta">Today</span><span>Today, along. continues that story, opening the door to even more experiences together.</span>'],
    /* 03 manifesto · Read Together (same four scenes, same line splitting by words) */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Οι αξίες μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Our values</p>'],
    ['id="gm-title">πιστεύουμε στη μαγεία της <span class="b-nowrap">ανακάλυψης<span', 'id="gm-title">we believe in the magic of <span class="b-nowrap">discovery<span'],
    ['<p class="gm__big" data-gm-lines>Πιστεύουμε στα ταξίδια που μας βγάζουν από τα γνώριμα.</p>', '<p class="gm__big" data-gm-lines>We believe in travelling beyond the familiar.</p>'],
    ['alt="Ιππασία στην ακτή του Ατλαντικού, στο Μαρόκο"', 'alt="Horse riding on the Atlantic coast in Morocco"'],
    ['<figcaption class="meta">Στην πορεία · Μαρόκο</figcaption>', '<figcaption class="meta">On the road · Morocco</figcaption>'],
    ['<p class="gm__rest" data-reveal>Στους ανθρώπους που συναντάμε στην πορεία. Στις μικρές περιπέτειες, στις αυθόρμητες στιγμές και στις ιστορίες που συνεχίζουμε να διηγούμαστε όταν επιστρέφουμε.</p>',
     '<p class="gm__rest" data-reveal>In the people we meet along the way. In little adventures, spontaneous moments and the stories we keep telling long after we’ve returned home.</p>'],
    ['<p class="gm__lead2" data-reveal>Πιστεύουμε στη μαγεία της ανακάλυψης. <span class="gm__soft">Στο να</span></p>', '<p class="gm__lead2" data-reveal>We believe in the magic of discovery. <span class="gm__soft">In</span></p>'],
    ['<span class="gm__t">παρατηρούμε φάλαινες στα ανοιχτά του ωκεανού,</span>', '<span class="gm__t">watching whales out on the open ocean,</span>'],
    ['<span class="gm__t">να περπατάμε ανάμεσα σε επιβλητικές βουνοκορφές,</span>', '<span class="gm__t">walking among magnificent mountain peaks,</span>'],
    ['<span class="gm__t">να εξερευνούμε ηφαιστειακά τοπία,</span>', '<span class="gm__t">exploring volcanic landscapes,</span>'],
    ['<span class="gm__t">να γνωρίζουμε διαφορετικούς πολιτισμούς</span>', '<span class="gm__t">getting to know different cultures</span>'],
    ['<span class="gm__t">και να δοκιμάζουμε πράγματα που ίσως δεν είχαμε φανταστεί ποτέ.</span>', '<span class="gm__t">and trying things we might never have imagined ourselves doing.</span>'],
    ['<p class="gm__text">Γιατί ένα ταξίδι δεν είναι μόνο ένας νέος προορισμός. Είναι όλα όσα ανακαλύπτουμε, αισθανόμαστε και ζούμε στη διαδρομή.</p>',
     '<p class="gm__text">Because travel is about more than reaching a new destination. It’s about everything we discover, feel and experience along the way.</p>'],
    ['<p class="gm__cap meta">Ηλιοβασίλεμα στις ακτές του Ατλαντικού · Μαρόκο</p>', '<p class="gm__cap meta">Sunset on the Atlantic coast · Morocco</p>'],
    ['data-gm-lines>Είτε ξεκινάς μόνος είτε με την παρέα σου, υπάρχει πάντα χώρος για σένα στην επόμενη εμπειρία <span class="b-nowrap">μας<span', 'data-gm-lines>Whether you set off on your own or with friends, there’s always room for you in our next <span class="b-nowrap">adventure<span'],
    /* 04 Konstantinos · The Portrait Letter (same photo; name, role and alt also come from shared/together.js → i18n.en) */
    ['alt="Ο Κωνσταντίνος Μάης, ιδρυτής του along., καθισμένος σε δρόμο της Τενερίφης με τα χέρια ανοιχτά, μπροστά στο Τέιδε"', 'alt="Konstantinos Mais, founder of along., sitting on a road in Tenerife with his arms wide open, Mount Teide behind him"'],
    ['<span class="gk__tag gk__tag--a meta">η κίνηση</span><span class="gk__tag gk__tag--b meta">τα ταξίδια</span>', '<span class="gk__tag gk__tag--a meta">movement</span><span class="gk__tag gk__tag--b meta">travel</span>'],
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Ο ιδρυτής</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>The founder</p>'],
    ['id="gk-title" data-reveal style="--d:1">πίσω από κάθε <span class="b-nowrap">διαδρομή<span', 'id="gk-title" data-reveal style="--d:1">behind every <span class="b-nowrap">journey<span'],
    ['<p>«Δεν χρειάζεται να διαλέξω ανάμεσα στη δουλειά μου και στο να βλέπω τον κόσμο.»</p>', '<p>“I don’t have to choose between my work and seeing the world.”</p>'],
    ['<span class="gk__name" data-gk-name>Κωνσταντίνος Μάης</span><span class="gk__role meta" data-gk-role>Ιδρυτής &amp; Διοργανωτής</span>', '<span class="gk__name" data-gk-name>Konstantinos Mais</span><span class="gk__role meta" data-gk-role>Founder &amp; Tour Leader</span>'],
    ['<p>Η αγάπη του για την κίνηση τον οδήγησε στον χώρο της άσκησης, ως γυμναστή και εκπαιδευτή Pilates. Η αγάπη του για τα ταξίδια τού έδωσε έναν διαφορετικό τρόπο να βλέπει τον κόσμο.</p>',
     '<p>His love of movement led him to a career as a fitness trainer and Pilates instructor. His passion for travel gave him a different way of looking at the world.</p>'],
    ['<p>Μέσα από το along. συνδυάζει αυτές τις δύο πλευρές της ζωής του, δημιουργώντας εμπειρίες που ξεπερνούν τα όρια ενός συνηθισμένου ταξιδιού.</p>',
     '<p>Through along., Konstantinos brings these two sides of his life together, creating experiences that go beyond an ordinary trip.</p>'],
    ['<p>Αυτό που τον ενδιαφέρει περισσότερο δεν είναι πόσα μέρη θα επισκεφθεί μια ομάδα, αλλά ο τρόπος με τον οποίο θα τα γνωρίσει. Με χρόνο για εξερεύνηση, δραστηριότητες, ξεκούραση, νέες γνωριμίες και αυθόρμητες στιγμές.</p>',
     '<p>What matters most to him isn’t how many places a group visits, but how they get to know them. With time to explore, try new activities, unwind, meet new people and enjoy the unexpected.</p>'],
    ['<p class="gk__joy">Η μεγαλύτερη χαρά του είναι να βλέπει ανθρώπους που ξεκίνησαν ως άγνωστοι να συνδέονται μέσα από τις εμπειρίες που μοιράζονται.</p>',
     '<p class="gk__joy">His greatest joy is seeing people who started out as strangers form genuine connections through the moments they share.</p>'],
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Οι άνθρωποί μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Our people</p>'],
    /* 05 community · The Open Place: «σένα» becomes «you», three letters, three moments (the fourth print stays on the Greek page) */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Η κοινότητά μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Our community</p>'],
    ['id="gr-title" data-reveal style="--d:1">δεν χρειάζεται να έχεις παρέα για να <span class="b-nowrap">ξεκινήσεις<span', 'id="gr-title" data-reveal style="--d:1">you don’t need a travel companion to <span class="b-nowrap">set off<span'],
    ['<p class="gr__second" data-reveal style="--d:3">μπορείς να τη συναντήσεις στη <span class="b-nowrap">διαδρομή<span', '<p class="gr__second" data-reveal style="--d:3">you might just find one along the <span class="b-nowrap">way<span'],
    ['<p class="gr__note" data-reveal style="--d:2">Είτε ταξιδεύεις μόνος, είτε με τον άνθρωπό σου, είτε με την παρέα σου, στο along. υπάρχει χώρος για σένα.</p>',
     '<p class="gr__note" data-reveal style="--d:2">Whether you’re travelling solo, with your partner or with friends, there’s room for you at along.</p>'],
    ['<p class="gr__note" data-reveal style="--d:3">Άνθρωποι με διαφορετικές αφετηρίες, διαφορετικές ιστορίες και μια κοινή επιθυμία: να ανακαλύψουν κάτι καινούργιο.</p>',
     '<p class="gr__note" data-reveal style="--d:3">People from different backgrounds, each with a story of their own and a shared curiosity for something new.</p>'],
    ['<div class="gr__row">', '<div class="gr__row gr__row--3">'],
    ['aria-label="Χειροκρότημα και κέφι στο δείπνο, στο Μαρακές"', 'aria-label="Applause and laughter over dinner in Marrakech"'],
    ['<text x="50%" y="50%" text-anchor="middle" dominant-baseline="central">σ</text>', '<text x="50%" y="36%" text-anchor="middle" dominant-baseline="central">y</text>'],
    ['<figcaption class="meta">Μαρακές</figcaption>', '<figcaption class="meta">Marrakech</figcaption>'],
    ['aria-label="Με κράνη στο μονοπάτι του φαραγγιού, στη Σλοβενία"', 'aria-label="Helmets on, on the gorge trail in Slovenia"'],
    ['dominant-baseline="central">έ</text>', 'dominant-baseline="central">o</text>'],
    ['<figcaption class="meta">Σλοβενία</figcaption>', '<figcaption class="meta">Slovenia</figcaption>'],
    ['aria-label="Με στολές σέρφινγκ, καθ\' οδόν για την παραλία, στο Μαρόκο"', 'aria-label="In wetsuits, on the way to the beach in Morocco"'],
    ['dominant-baseline="central">ν</text>', 'dominant-baseline="central">u</text>'],
    ['<figcaption class="meta">Μαρόκο</figcaption>', '<figcaption class="meta">Morocco</figcaption>'],
    [/\n        <figure class="gr__p" style="--i:3">[\s\S]*?<\/figure>/, ''],
    ['<p class="gr__seatword">υπάρχει χώρος για <span class="b-nowrap">σένα<span', '<p class="gr__seatword">there’s room for <span class="b-nowrap">you<span'],
    ['<p class="gr__note gr__note--end">Δεν χρειάζεται να γνωριζόμαστε από πριν. Μερικές από τις πιο όμορφες γνωριμίες ξεκινούν ακριβώς έτσι, μέσα από μια κοινή εμπειρία.</p>',
     '<p class="gr__note gr__note--end">We don’t have to know each other before we set off. Some of the most meaningful connections begin with a shared experience.</p>'],
    /* 06 final invitation · The Path Continues: one CTA, «Come along» → contact (footer Contact column until /en/contact/ ships) */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Το επόμενο κεφάλαιο</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>The next chapter</p>'],
    ['id="gi-title" data-reveal style="--d:1">η ιστορία μας γράφεται <span class="b-nowrap">μαζί<span', 'id="gi-title" data-reveal style="--d:1">we write our story <span class="b-nowrap">together<span'],
    ['<p class="gi__copy" data-reveal style="--d:2">Κάθε νέος άνθρωπος, κάθε προορισμός και κάθε εμπειρία προσθέτει κάτι διαφορετικό στην κοινή μας διαδρομή.</p>',
     '<p class="gi__copy" data-reveal style="--d:2">Every new face, every destination and every shared moment brings something different to our unfolding story.</p>'],
    ['<!-- Goes to the footer\'s contact column until the Contact page (/contact/) ships; then href="/contact/". -->\n      ', ''],
    ['<div class="gi__act" data-reveal style="--d:3"><a class="btn btn--light" href="/contact/"><span>Έλα μαζί μας</span><span class="btn__dot" aria-hidden="true"></span></a></div>',
     '<div class="gi__act" data-reveal style="--d:3"><a class="btn btn--light" href="#contact" data-route="/contact/"><span>Come along</span><span class="btn__dot" aria-hidden="true"></span></a></div>'],
  ] },

  /* ==================== /en/stories/ (Stage 12.3) · «Along Stories» stays as it is ==================== */
  { src: "stories/index.html", out: "en/stories/index.html", pairs: [
    ...head("/stories/", "Ιστορίες", "Along Stories",
      "Along Stories: το φωτογραφικό αρχείο των ταξιδιών και των δράσεων του along., οι άνθρωποι και οι στιγμές τους. Prototype.",
      "Along Stories: the photo archive of along. trips and events, and the people and moments behind them. Prototype preview."),
    ...chrome("stories"),
    ['<a href="/stories/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/stories/" lang="en" hreflang="en" title="English version">EN</a>',
     '<a href="/stories/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/stories/" aria-current="true" lang="en">EN</a>'],
    ['<a class="btn btn--sm b-header__cta" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="#contact" data-route="/contact/" data-query="?type=trip"><span>Register interest</span>'],
    ['<a class="btn btn--light" href="/trips/#upcoming"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="/en/trips/#upcoming"><span>Next trip</span>'],
    /* 01 Memory Wall (static no-JS prints; stories.js rebuilds them in English from the shared data) */
    ['Τενερίφη · Δεκ 2026', 'Tenerife · Dec 2026', 3],
    ['Μαρόκο · Οκτ 2026', 'Morocco · Oct 2026', 3],
    ['Σλοβενία · Απρ – Μάι 2026', 'Slovenia · Apr – May 2026', 3],
    ['<span class="sw-l"><span>κάποιες στιγμές</span></span> <span class="sw-l"><span>ταξιδεύουν για πάντα</span></span> <span class="sw-l"><span class="b-nowrap">μαζί μας<span',
     '<span class="sw-l"><span>some moments</span></span> <span class="sw-l"><span>travel with us</span></span> <span class="sw-l"><span class="b-nowrap">forever<span'],
    ['<p class="sw-copy">Ταξίδια που έγιναν ιστορίες, άνθρωποι που έγιναν παρέα και στιγμές που συνεχίζουν να μας συντροφεύουν.</p>',
     '<p class="sw-copy">Trips that became stories, strangers who became friends, and moments that have stayed with us ever since.</p>'],
    ['<span>Ξαναζήσε τις εμπειρίες μας</span>', '<span>Relive our experiences</span>'],
    /* 02 the collection */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Το αρχείο μας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>The collection</p>'],
    ['id="sc-title" data-reveal style="--d:1">όσα ζήσαμε <span class="b-nowrap">μαζί<span', 'id="sc-title" data-reveal style="--d:1">what we’ve <span class="b-nowrap">shared<span'],
    ['<p class="sc-copy" data-reveal style="--d:2">Κάθε διαδρομή έχει τη δική της ιστορία. Ανακάλυψε τις εμπειρίες που έγιναν μέρος της δικής μας.</p>',
     '<p class="sc-copy" data-reveal style="--d:2">Every adventure has a story of its own. Explore the moments that have become part of ours.</p>'],
    ['aria-label="Είδος εμπειρίας"', 'aria-label="Type of experience"'],
    ['aria-pressed="true">Όλες<sup', 'aria-pressed="true">All<sup'],
    ['aria-pressed="false">Ταξίδια<sup', 'aria-pressed="false">Trips<sup'],
    ['aria-pressed="false">Δράσεις<sup', 'aria-pressed="false">Events<sup'],
    ['role="group" aria-label="Έτος"', 'role="group" aria-label="Year"'],
    ['data-sc-preview hidden>Προεπισκόπηση · οι καταχωρίσεις με την ένδειξη «Ενδεικτική» δεν είναι πραγματικές ιστορίες</p>', 'data-sc-preview hidden>Preview · entries marked “Illustrative” are not real stories</p>'],
    ['<p class="sc-kicker meta">Η πιο πρόσφατη ιστορία</p>', '<p class="sc-kicker meta">Latest story</p>'],
    ['<span class="sc-qm" aria-hidden="true">«</span>', '<span class="sc-qm" aria-hidden="true">“</span>', 3],
    ['<span class="sc-qm" aria-hidden="true">»</span>', '<span class="sc-qm" aria-hidden="true">”</span>', 3],
    ['href="/trips/morocco/"', 'href="/en/trips/morocco/"', 6],
    ['href="/events/foinikounta/"', 'href="/en/events/foinikounta/"', 3],
    ['href="/trips/slovenia/"', 'href="/en/trips/slovenia/"', 5],
    ['<dt class="meta">Πού</dt>', '<dt class="meta">Where</dt>', 3],
    ['<dt class="meta">Πότε</dt>', '<dt class="meta">When</dt>', 3],
    ['Ξαναζήσε το ταξίδι<svg', 'Relive the trip<svg', 2],
    ['Ξαναζήσε τη δράση<svg', 'Relive the event<svg'],
    ['Εσαουίρα &amp; Μαρακές', 'Essaouira &amp; Marrakech', 2],
    ['Μπλεντ, Βίντγκαρ &amp; Λιουμπλιάνα', 'Bled, Vintgar &amp; Ljubljana', 2],
    ['<span class="sc-no">Ιστορία 01</span><span class="sc-cat">Φωτογραφικό ημερολόγιο</span>', '<span class="sc-no">Story 01</span><span class="sc-cat">Photo journal</span>'],
    ['Ένας κόσμος γεμάτος χρώματα.', 'A world full of colour.'],
    ['<dd>Μαρόκο<span', '<dd>Morocco<span'],
    ['<time datetime="2026-10-06">6–11 Οκτωβρίου 2026</time></dd></div><div><dt class="meta">Ταξίδι</dt><dd>6 ημέρες</dd>', '<time datetime="2026-10-06">6–11 October 2026</time></dd></div><div><dt class="meta">Trip</dt><dd>6 days</dd>'],
    ['<span class="sc-key__n meta">2</span>Δύο άλογα στην παραλία</li>', '<span class="sc-key__n meta">2</span>Two horses on the beach</li>'],
    ['<span class="sc-key__n meta">3</span>Σανίδες σέρφινγκ στην άμμο</li>', '<span class="sc-key__n meta">3</span>Surfboards on the sand</li>'],
    ['<span class="sc-key__n meta">4</span>Φοίνικες στην αυλή του ριάντ</li>', '<span class="sc-key__n meta">4</span>Palm trees in the riad courtyard</li>'],
    ['<span class="sc-no">Ιστορία 02</span><span class="sc-cat">Άνθρωποι &amp; στιγμές</span>', '<span class="sc-no">Story 02</span><span class="sc-cat">People &amp; moments</span>'],
    ['Η χαρά του να είμαστε μαζί.', 'The joy of being together.'],
    ['<span class="sc-credit">Φωτογραφία: Nikos Tsiak</span>', '<span class="sc-credit">Photo: Nikos Tsiak</span>'],
    ['<dd>Φοινικούντα<span class="sc-reg">Παραλία Μαυροβούνι · Μεσσηνία</span>', '<dd>Finikounda<span class="sc-reg">Mavrovouni Beach · Messinia</span>'],
    ['<time datetime="2026-08-28">28–29 Αυγούστου 2026</time></dd></div><div><dt class="meta">Δράση</dt><dd>2 ημέρες</dd>', '<time datetime="2026-08-28">28–29 August 2026</time></dd></div><div><dt class="meta">Event</dt><dd>2 days</dd>'],
    ['<p class="sc-key sc-key--one">Σανίδες SUP σε σχήμα λουλουδιού πάνω στο νερό, από ψηλά</p>', '<p class="sc-key sc-key--one">SUP boards arranged in a flower shape on the water, seen from above</p>'],
    ['<p class="sc-ex">Δύο μέρες με θάλασσα, κίνηση και σύνδεση κάτω από την Πανσέληνο. SUP yoga πάνω στο νερό, beach yoga στην άμμο το ηλιοβασίλεμα, floating relaxation και διαλογισμός με το φως του φεγγαριού.</p>',
     '<p class="sc-ex">Two days of sea, movement and connection under the full moon. SUP yoga on the water, beach yoga on the sand at sunset, floating relaxation and meditation by moonlight.</p>'],
    ['<span class="sc-no">Ιστορία 03</span><span class="sc-cat">Ταξιδιωτικό ημερολόγιο</span>', '<span class="sc-no">Story 03</span><span class="sc-cat">Travel journal</span>'],
    ['Εκεί που η φύση ορίζει τον ρυθμό.', 'Where nature sets the pace.'],
    ['<dd>Σλοβενία<span', '<dd>Slovenia<span'],
    ['<time datetime="2026-04-28">28 Απριλίου – 2 Μαΐου 2026</time></dd></div><div><dt class="meta">Ταξίδι</dt><dd>5 ημέρες</dd>', '<time datetime="2026-04-28">28 April – 2 May 2026</time></dd></div><div><dt class="meta">Trip</dt><dd>5 days</dd>'],
    ['<span class="sc-key__n meta">2</span>Η ομάδα κάνει γιόγκα στο λιβάδι</li>', '<span class="sc-key__n meta">2</span>The group doing yoga in the meadow</li>'],
    ['<span class="sc-key__n meta">3</span>Η ομάδα περπατά μαζί</li>', '<span class="sc-key__n meta">3</span>The group walking together</li>'],
    ['<p class="sc-ex">Ένα ταξίδι ανάμεσα σε βουνά, λίμνες και νέους ορίζοντες.</p>', '<p class="sc-ex">A trip through mountains, lakes and new horizons.</p>'],
    ['<p class="sc-empty__t">δεν υπάρχει ακόμη ιστορία εδώ<span', '<p class="sc-empty__t">no story here yet<span'],
    ['data-sc-empty-copy>Δοκίμασε έναν άλλο συνδυασμό ή δες όλες τις ιστορίες.</p>', 'data-sc-empty-copy>Try a different combination, or see all our stories.</p>'],
    ['<span>Όλες οι ιστορίες</span>', '<span>All stories</span>'],
    ['<span>Περισσότερες ιστορίες</span>', '<span>Load more stories</span>'],
    /* 03 the moments in between · Light Table */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Μικρές αναμνήσεις</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Little memories</p>'],
    ['id="sm-title" data-reveal style="--d:1">για όλα εκείνα που δεν χωρούν σε μια <span class="b-nowrap">περιγραφή<span', 'id="sm-title" data-reveal style="--d:1">for everything words can’t <span class="b-nowrap">capture<span'],
    ['<p class="sm-copy" data-reveal style="--d:2">Ένα βλέμμα, ένα γέλιο, μια αυθόρμητη στιγμή. Συχνά, αυτά είναι που θυμόμαστε περισσότερο όταν επιστρέφουμε.</p>',
     '<p class="sm-copy" data-reveal style="--d:2">A glance, a laugh, an unexpected moment. Often, these are the things we remember most when we return home.</p>'],
    ['aria-label="Στιγμές από τα ταξίδια μας"', 'aria-label="Moments from our travels"'],
    /* 04 final invitation · The Next Story */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Μια νέα αρχή</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>A new beginning</p>'],
    ['id="sn-title" data-reveal style="--d:1">η επόμενη ιστορία μπορεί να είναι και δική <span class="b-nowrap">σου<span', 'id="sn-title" data-reveal style="--d:1">the next story could be <span class="b-nowrap">yours<span'],
    ['<p class="sn-copy" data-reveal style="--d:2">Κάπου εκεί έξω μάς περιμένουν νέοι προορισμοί, νέοι άνθρωποι και ακόμη περισσότερες στιγμές να μοιραστούμε.</p>',
     '<p class="sn-copy" data-reveal style="--d:2">Somewhere out there, new places, new faces and more moments to share are waiting for us.</p>'],
    ['<div class="sn-act" data-reveal style="--d:3"><a class="btn btn--light" href="/contact/"><span>Έλα μαζί μας</span><span class="btn__dot" aria-hidden="true"></span></a></div>',
     '<div class="sn-act" data-reveal style="--d:3"><a class="btn btn--light" href="#contact" data-route="/contact/"><span>Come along</span><span class="btn__dot" aria-hidden="true"></span></a></div>'],
    ['<span class="sn-cap__t">η επόμενη ιστορία</span>', '<span class="sn-cap__t">the next story</span>'],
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
    ['<a href="/" aria-current="true" lang="el" data-keep-href>ΕΛ</a><span aria-hidden="true">/</span><a href="/en/" lang="en" hreflang="en" data-keep-href title="English version">EN</a>',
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
  /* ==================== /en/contact/ (Stage 12.4) ==================== */
  { src: "contact/index.html", out: "en/contact/index.html", pairs: [
    ...head("/contact/", "Επικοινωνία", "Contact",
      "Επικοινωνία με το along.: γενικές ερωτήσεις και εκδήλωση ενδιαφέροντος για ταξίδια και δράσεις. Prototype.",
      "Get in touch with along.: general enquiries and registering your interest in our trips and events. Prototype preview."),
    ...chrome("contact", 3),
    ['<a href="/contact/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/contact/" lang="en" hreflang="en" title="English version">EN</a>',
     '<a href="/contact/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/contact/" aria-current="true" lang="en">EN</a>'],
    ['<a class="btn btn--sm b-header__cta" href="#form" data-cf-head><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="#form" data-cf-head><span>Register interest</span>'],
    ['<a class="btn btn--light" href="/trips/#upcoming"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="/en/trips/#upcoming"><span>Next trip</span>'],
    /* 01 introduction */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Επικοινωνία</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Contact</p>'],
    ['<span class="ci-l"><span>κάθε διαδρομή</span></span> <span class="ci-l"><span>ξεκινά με μια</span></span> <span class="ci-l"><span class="b-nowrap">κουβέντα<span',
     '<span class="ci-l"><span>every journey</span></span> <span class="ci-l"><span>begins with a</span></span> <span class="ci-l"><span class="b-nowrap">conversation<span'],
    ['<p class="ci-copy">Έχεις κάποια απορία, ενδιαφέρεσαι για μια εμπειρία μας ή απλώς θέλεις να μας γνωρίσεις καλύτερα; Θα χαρούμε να ακούσουμε νέα σου.</p>',
     '<p class="ci-copy">Whether you’re curious about an upcoming trip, interested in an event or simply want to get to know us better, this is a good place to start.</p>'],
    ['href="#form">Στείλε μήνυμα<svg', 'href="#form">Send us a message<svg'],
    ['alt="Ομάδα ταξιδιωτών κάτω από μια ηλιόλουστη πέτρινη καμάρα στη μεδίνα του Μαρακές, ακούνε κάποιον από την παρέα να εξηγεί κάτι"',
     'alt="A group of travellers under a sunlit stone archway in the medina of Marrakech, listening to one of the group explain something"'],
    ['alt="Δύο φίλοι περπατούν δίπλα δίπλα κάτω από μία ομπρέλα σε μονοπάτι πάρκου στη Σλοβενία, μια βροχερή μέρα"',
     'alt="Two friends walking side by side under one umbrella on a park path in Slovenia on a rainy day"'],
    ['alt="Δύο φίλοι αγκαλιασμένοι γελάνε στο τραπέζι σε βραδινό δείπνο στο Μαρακές"', 'alt="Two friends with their arms around each other, laughing at the table over dinner in Marrakech"'],
    ['alt="Κοινό τραπέζι με spritz, πίτσα και σαλάτα με μπουράτα, χέρια που απλώνονται για να μοιραστούν το φαγητό"',
     'alt="A shared table with spritz, pizza and a burrata salad, hands reaching across to share the food"'],
    /* 02 form + other ways to connect */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Το μήνυμά σου</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Your message</p>'],
    ['id="gt-title">θα χαρούμε να σε <span class="b-nowrap">γνωρίσουμε<span', 'id="gt-title">we’d love to hear <span class="b-nowrap">from you<span'],
    ['<p class="gt-copy">Πες μας λίγα λόγια και θα επικοινωνήσουμε μαζί σου.</p>', '<p class="gt-copy">Tell us how we can help.</p>'],
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Τρόποι επικοινωνίας</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Get in touch</p>'],
    ['id="oc-title">πιο άμεσα, πιο <span class="b-nowrap">προσωπικά<span', 'id="oc-title">a more personal way <span class="b-nowrap">to connect<span'],
    ['<span class="oc-k meta">Τηλέφωνο</span>', '<span class="oc-k meta">Phone</span>'],
    ['<span class="oc-v">θα ανακοινωθεί σύντομα</span><span class="oc-tag meta">Preview · αναμένεται επιβεβαίωση</span>', '<span class="oc-v">coming soon</span><span class="oc-tag meta">Preview · awaiting confirmation</span>'],
    ['<p class="cf-req meta" id="cf-req">Τα πεδία με την ένδειξη «υποχρεωτικό» χρειάζονται για να σου απαντήσουμε.</p>', '<p class="cf-req meta" id="cf-req">We need the fields marked “required” to reply to you.</p>'],
    ['<legend class="cf-legend">Λόγος επικοινωνίας</legend>', '<legend class="cf-legend">Reason for contacting us</legend>'],
    ['<span class="cf-chip__t">Γενική επικοινωνία</span>', '<span class="cf-chip__t">General enquiry</span>'],
    ['<span class="cf-chip__t">Με ενδιαφέρει ένα ταξίδι</span>', '<span class="cf-chip__t">I’m interested in a trip</span>'],
    ['<span class="cf-chip__t">Με ενδιαφέρει μια δράση</span>', '<span class="cf-chip__t">I’m interested in an event</span>'],
    ['<span data-exp-legend>Επιλογή ταξιδιού</span>', '<span data-exp-legend>Select a trip</span>'],
    ['<span class="cf-flag">υποχρεωτικό</span>', '<span class="cf-flag">required</span>', 3],
    ['<span class="cf-flag" data-msg-flag>υποχρεωτικό</span>', '<span class="cf-flag" data-msg-flag>required</span>'],
    ['<span class="cf-flag">προαιρετικό</span>', '<span class="cf-flag">optional</span>', 2],
    ['<legend class="cf-legend">Αριθμός ατόμων ', '<legend class="cf-legend">Number of participants '],
    ['for="cf-name">Ονοματεπώνυμο ', 'for="cf-name">Full name '],
    ['for="cf-email">Email ', 'for="cf-email">Email address '],
    ['for="cf-phone">Τηλέφωνο ', 'for="cf-phone">Phone number '],
    ['for="cf-message">Μήνυμα ', 'for="cf-message">Your message '],
    ['<p class="cf-note cf-note--booking" data-cf-booking hidden>Η εκδήλωση ενδιαφέροντος δεν αποτελεί κράτηση ούτε επιβεβαίωση συμμετοχής.</p>',
     '<p class="cf-note cf-note--booking" data-cf-booking hidden>Registering your interest is not a booking or a confirmation of participation.</p>'],
    ['<p class="cf-note">Χρησιμοποιούμε τα στοιχεία σου για να απαντήσουμε στο αίτημά σου και να επικοινωνήσουμε μαζί σου σχετικά με αυτό. Περισσότερες πληροφορίες θα βρεις στην <a class="cf-privacy" href="/privacy-policy/">Πολιτική Απορρήτου</a>.</p>',
     '<p class="cf-note">We use your information to respond to your enquiry and contact you about it. For more information, please see our <a class="cf-privacy" href="/en/privacy-policy/">Privacy Policy</a>.</p>'],
    ['<span data-cf-btn-label>Αποστολή μηνύματος</span>', '<span data-cf-btn-label>Send your message</span>'],
    ['<span class="cf-demo__dot" aria-hidden="true"></span>Preview · δεν αποστέλλεται μήνυμα</p>', '<span class="cf-demo__dot" aria-hidden="true"></span>Preview · no message is sent</p>'],
    /* 03 good to know */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Χρήσιμες πληροφορίες</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Useful information</p>'],
    ['id="gk-title" data-reveal style="--d:1">μήπως έχουμε ήδη την απάντηση;</h2>', 'id="gk-title" data-reveal style="--d:1">perhaps we already have the answer.</h2>'],
    ['<p class="gk-copy" data-reveal style="--d:2">Συγκεντρώσαμε μερικές από τις πιο συχνές ερωτήσεις σχετικά με τα ταξίδια, τις δράσεις και τη συμμετοχή σου στις εμπειρίες μας.</p>',
     '<p class="gk-copy" data-reveal style="--d:2">We’ve gathered some of the questions we’re asked most often about our trips, our events and taking part in our experiences.</p>'],
    ['<a class="btn btn--light" href="/faq/"><span>Συχνές ερωτήσεις</span>', '<a class="btn btn--light" href="/en/faq/"><span>Frequently asked questions</span>'],
    ['aria-label="Μερικές από τις συχνές ερωτήσεις"', 'aria-label="Some of our frequently asked questions"'],
    ['<span class="gk-qt">Μπορώ να συμμετάσχω αν ταξιδεύω μόνος;</span>', '<span class="gk-qt">Can I join if I’m travelling on my own?</span>'],
    ['<span class="gk-qt">Χρειάζεται να έχω καλή φυσική κατάσταση;</span>', '<span class="gk-qt">Do I need to be particularly fit?</span>'],
    ['<span class="gk-qt">Πώς είναι ο ρυθμός των ταξιδιών σας;</span>', '<span class="gk-qt">What’s the pace of your trips like?</span>'],
  ] },

  /* ==================== /en/faq/ (Stage 12.4) — questions rendered from shared/faq.js → i18n.en ==================== */
  { src: "faq/index.html", out: "en/faq/index.html", swap: [["<!-- faq:nav -->\n", "\n<!-- /faq:nav -->", FAQ_EN.nav], ["<!-- faq:body -->\n", "\n<!-- /faq:body -->", FAQ_EN.body]], pairs: [
    ...head("/faq/", "Συχνές ερωτήσεις", "Frequently asked questions",
      FAQ_DESC_EL,
      "Answers to the most common questions about along. trips and events: how we travel, practical preparation and how to register your interest. Prototype preview."),
    ...chrome("faq"),
    ['<a href="/faq/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/faq/" lang="en" hreflang="en" title="English version">EN</a>',
     '<a href="/faq/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/faq/" aria-current="true" lang="en">EN</a>'],
    ['<a class="btn btn--sm b-header__cta" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="/en/contact/?type=trip"><span>Register interest</span>'],
    ['<a class="btn btn--light" href="/trips/#upcoming"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="/en/trips/#upcoming"><span>Next trip</span>'],
    /* 01 introduction */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Συχνές ερωτήσεις</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Frequently asked questions</p>'],
    ['<span class="fi-l"><span>πριν ξεκινήσουμε</span></span> <span class="fi-l"><span class="b-nowrap">μαζί<span', '<span class="fi-l"><span>before we set off</span></span> <span class="fi-l"><span class="b-nowrap">together<span'],
    ['<p class="fi-copy">Είναι φυσικό να έχεις απορίες πριν από μια νέα εμπειρία. Εδώ θα βρεις απαντήσεις που θα σε βοηθήσουν να γνωρίσεις καλύτερα τον τρόπο που ταξιδεύουμε και να κάνεις το επόμενο βήμα με μεγαλύτερη σιγουριά.</p>',
     '<p class="fi-copy">It’s natural to have questions before trying something new. Here you’ll find answers to help you understand how we travel and take the next step with greater confidence.</p>'],
    ['href="#questions">Δες τις ερωτήσεις<svg', 'href="#questions">See the questions<svg'],
    ['alt="Το δάσος και οι κορυφές των Άλπεων της Σλοβενίας, καθαρά μέσα από τον φακό ενός ζευγαριού γυαλιών ηλίου"', 'alt="The forest and the peaks of the Slovenian Alps, seen clearly through the lens of a pair of sunglasses"'],
    /* 02 questions */
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Οι απορίες σου</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Your questions</p>'],
    ['id="fx-title">λίγο περισσότερη <span class="b-nowrap">σιγουριά<span', 'id="fx-title">a little more <span class="b-nowrap">peace of mind<span'],
    ['<p class="fx-copy">Από την πρώτη σκέψη μέχρι τη στιγμή της αναχώρησης.</p>', '<p class="fx-copy">From the first thought of joining us to the moment we set off.</p>'],
    ['aria-label="Θεματικές κατηγορίες ερωτήσεων"', 'aria-label="Question categories"'],
    /* 03 closing */
    ['alt="Δύο φίλοι περπατούν χέρι χέρι σε χωμάτινο μονοπάτι προς το δάσος, πίσω από την υπόλοιπη παρέα"', 'alt="Two friends walking hand in hand along a dirt path towards the forest, behind the rest of the group"'],
    ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Είμαστε εδώ για σένα</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>We’re here for you</p>'],
    ['id="fc-title">κάποιες ερωτήσεις αξίζουν μια <span class="b-nowrap">κουβέντα<span', 'id="fc-title">some questions are worth a <span class="b-nowrap">conversation<span'],
    ['<p class="fc-copy">Δεν βρήκες αυτό που αναζητούσες; Κάθε άνθρωπος και κάθε εμπειρία είναι διαφορετικά. Μίλησέ μας για όσα σε απασχολούν και θα χαρούμε να σε βοηθήσουμε.</p>',
     '<p class="fc-copy">If there’s anything else you’d like to know, we’d be happy to hear from you.</p>'],
    ['<a class="btn fc-cta" href="/contact/"><span>Επικοινώνησε μαζί μας</span>', '<a class="btn fc-cta" href="/en/contact/"><span>Get in touch</span>'],
  ] },

  /* ==================== /en/participation-terms/ and /en/privacy-policy/ (Stage 12.4) — Legal Page Template ====================
     The document body comes from tools/i18n/legal-en/{page}.html (faithful draft translation); the build checks that it keeps the
     Greek structure exactly (same h2 ids, same order and number of headings, paragraphs, lists, pending notes and links). */
  ...["participation-terms", "privacy-policy"].map((pg) => {
    const T = pg === "participation-terms";
    const n = T ? 15 : 17;
    return { src: pg + "/index.html", out: "en/" + pg + "/index.html", legal: true,
      swap: [['data-legal-body aria-labelledby="lg-title">\n', "  </article>", readFileSync(join(root, "tools/i18n/legal-en", pg + ".html"), "utf8")]], pairs: [
      ...head("/" + pg + "/", T ? "Όροι συμμετοχής" : "Πολιτική απορρήτου", T ? "Participation terms" : "Privacy policy",
        T ? "Οι όροι συμμετοχής στα ταξίδια και τις δράσεις του along.: εκδήλωση ενδιαφέροντος, επιβεβαίωση, κόστος, ακύρωση, ασφάλεια και επικοινωνία. Προσχέδιο."
          : "Πώς το along. συλλέγει, χρησιμοποιεί και προστατεύει τα προσωπικά σου δεδομένα: υπεύθυνος επεξεργασίας, σκοποί, αποδέκτες, cookies και τα δικαιώματά σου. Προσχέδιο.",
        T ? "The terms of participation in along. trips and events: expression of interest, booking confirmation, cost, cancellation, safety and contact. Draft."
          : "How along. collects, uses and protects your personal data: data controller, purposes, recipients, cookies and your rights. Draft."),
      ...chrome(pg),
      ['<a href="/' + pg + '/" aria-current="true" lang="el">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/' + pg + '/" lang="en" hreflang="en" title="English version">EN</a>',
       '<a href="/' + pg + '/" lang="el" hreflang="el" title="Ελληνική έκδοση">ΕΛ</a><span aria-hidden="true">/</span><a href="/en/' + pg + '/" aria-current="true" lang="en">EN</a>'],
      ['<a class="btn btn--sm b-header__cta" href="/contact/?type=trip"><span>Δήλωσε ενδιαφέρον</span>', '<a class="btn btn--sm b-header__cta" href="/en/contact/?type=trip"><span>Register interest</span>'],
      ['<a class="btn btn--light" href="/trips/#upcoming"><span>Επόμενο ταξίδι</span>', '<a class="btn btn--light" href="/en/trips/#upcoming"><span>Next trip</span>'],
      /* 01 introduction */
      ...(T ? [
        ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Χρήσιμες πληροφορίες</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Useful information</p>'],
        ['<span class="lg-l"><span>όροι</span></span> <span class="lg-l"><span class="b-nowrap">συμμετοχής<span', '<span class="lg-l"><span>participation</span></span> <span class="lg-l"><span class="b-nowrap">terms<span'],
        ['<p class="lg-copy">Η βάση για κάθε όμορφη εμπειρία είναι η αμοιβαία εμπιστοσύνη. Εδώ θα βρεις τις βασικές πληροφορίες και τους όρους που αφορούν τη συμμετοχή σου στα ταξίδια και τις δράσεις μας.</p>',
         '<p class="lg-copy">Every meaningful experience begins with mutual trust. Here you’ll find the essential information and terms relating to participation in our trips and events.</p>'],
        ['<p><strong>Τα κείμενα αυτής της σελίδας είναι προσχέδιο προς έγκριση και νομικό έλεγχο.</strong> Δεν αποτελούν οριστικούς όρους συμμετοχής. Η τελική έκδοση και η ημερομηνία ισχύος της θα δημοσιευτούν μετά την έγκριση.</p>',
         '<p><strong>The text on this page is a draft awaiting approval and legal review.</strong> It does not constitute final terms of participation. The final version and its effective date will be published after approval.</p>'],
        ['<span class="b-nowrap">διευκρίνιση;</span>', '<span class="b-nowrap">clarification?</span>'],
        ['id="lg-close-title">θέλεις κάποια ', 'id="lg-close-title">need any '],
        ['<p class="lg-close__copy">Αν υπάρχει κάτι που θα ήθελες να συζητήσουμε σχετικά με τη συμμετοχή σου, μη διστάσεις να επικοινωνήσεις μαζί μας. Θέλουμε κάθε νέα εμπειρία να ξεκινά με σαφήνεια και εμπιστοσύνη.</p>',
         '<p class="lg-close__copy">If there’s anything you’d like to talk through about your participation, please don’t hesitate to get in touch. We want every new experience to begin with clarity and trust.</p>'],
        ['<a class="tline" href="/faq/">Συχνές ερωτήσεις<svg', '<a class="tline" href="/en/faq/">Frequently asked questions<svg'],
        ['<span class="lg-toc__bar-t" data-legal-bar-t>Γενικές πληροφορίες</span>', '<span class="lg-toc__bar-t" data-legal-bar-t>General information</span>'],
      ] : [
        ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Προστασία προσωπικών δεδομένων</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>Personal data protection</p>'],
        ['<span class="lg-l"><span>πολιτική</span></span> <span class="lg-l"><span class="b-nowrap">απορρήτου<span', '<span class="lg-l"><span>privacy</span></span> <span class="lg-l"><span class="b-nowrap">policy<span'],
        ['<p class="lg-copy">Η εμπιστοσύνη σου έχει σημασία για εμάς. Σεβόμαστε την ιδιωτικότητά σου και θέλουμε να γνωρίζεις με σαφήνεια πώς συλλέγουμε, χρησιμοποιούμε και προστατεύουμε τα προσωπικά σου δεδομένα.</p>',
         '<p class="lg-copy">Your trust matters to us. We respect your privacy and want you to understand how we collect, use and protect your personal data.</p>'],
        ['<p><strong>Η Πολιτική Απορρήτου είναι προσχέδιο προς έγκριση και τεχνική και νομική επαλήθευση.</strong> Οι σημειωμένες εκκρεμότητες θα συμπληρωθούν πριν από την επίσημη δημοσίευση. Η τελική έκδοση και η ημερομηνία ισχύος της θα δημοσιευτούν μετά την έγκριση.</p>',
         '<p><strong>This Privacy Policy is a draft awaiting approval and technical and legal verification.</strong> The pending items marked in the text will be completed before official publication. The final version and its effective date will be published after approval.</p>'],
        ['id="lg-close-title">η εμπιστοσύνη ξεκινά <span class="b-nowrap">με τη διαφάνεια<span', 'id="lg-close-title">trust begins <span class="b-nowrap">with transparency<span'],
        ['<p class="lg-close__copy">Αν έχεις κάποια απορία σχετικά με την προστασία των προσωπικών σου δεδομένων ή επιθυμείς να ασκήσεις κάποιο από τα δικαιώματά σου, μπορείς να επικοινωνήσεις μαζί μας.</p>',
         '<p class="lg-close__copy">If you have any questions about the protection of your personal data, or would like to exercise any of your rights, you can contact us.</p>'],
        ['<span class="lg-toc__bar-t" data-legal-bar-t>Υπεύθυνος επεξεργασίας προσωπικών δεδομένων</span>', '<span class="lg-toc__bar-t" data-legal-bar-t>Data controller</span>'],
      ]),
      /* template UI (EDITORIAL-COPY-SYSTEM §9b) */
      ['<aside class="lg-facts" aria-label="Στοιχεία εγγράφου">', '<aside class="lg-facts" aria-label="Document details">'],
      ['<dt class="meta">Κατάσταση</dt><dd><span class="lg-status">Προσχέδιο προς έγκριση</span>', '<dt class="meta">Status</dt><dd><span class="lg-status">Draft for approval</span>'],
      ['<dt class="meta">Τελευταία ενημέρωση</dt><dd><time data-legal-updated datetime=""><span class="is-empty">Συμπληρώνεται κατά την έγκριση</span>', '<dt class="meta">Last updated</dt><dd><time data-legal-updated datetime=""><span class="is-empty">Added on approval</span>'],
      ['<dt class="meta">Ενότητες</dt>', '<dt class="meta">Sections</dt>'],
      ['<dt class="meta">Ανάγνωση</dt><dd data-legal-read>περίπου ' + (T ? 7 : 10) + ' λεπτά</dd>', '<dt class="meta">Reading time</dt><dd data-legal-read>about ' + (T ? 7 : 11) + ' minutes</dd>'],
      ['stroke-linejoin="round"/></svg>Εκτύπωση</button>', 'stroke-linejoin="round"/></svg>Print</button>'],
      ['<p class="meta lg-draft__tag">Προσχέδιο</p>', '<p class="meta lg-draft__tag">Draft</p>'],
      ['<nav class="lg-toc" aria-label="Περιεχόμενα" data-legal-toc hidden>', '<nav class="lg-toc" aria-label="Contents" data-legal-toc hidden>'],
      ['id="lg-toc-label">Περιεχόμενα</p>', 'id="lg-toc-label">Contents</p>'],
      ['<span class="meta lg-toc__bar-k">Περιεχόμενα<svg', '<span class="meta lg-toc__bar-k">Contents<svg'],
      ['<p class="lg-end meta">Προσχέδιο προς έγκριση · Τελευταία ενημέρωση: συμπληρώνεται κατά την έγκριση</p>', '<p class="lg-end meta">Draft for approval · Last updated: added on approval</p>'],
      ['<span class="b-eyebrow__dot" aria-hidden="true"></span>Στη διάθεσή σου</p>', '<span class="b-eyebrow__dot" aria-hidden="true"></span>We’re here to help</p>'],
      ['<a class="btn" href="/contact/"><span>Επικοινώνησε μαζί μας</span>', '<a class="btn" href="/en/contact/"><span>Get in touch</span>'],
    ] };
  }),
];

let failed = false;
for (const page of PAGES) {
  let html = readFileSync(join(root, page.src), "utf8");
  /* Stage 12.4: blocks replaced as a whole (FAQ markup from the data; legal document bodies), before the pairs */
  for (const [a, z, content] of page.swap || []) {
    const i = html.indexOf(a), j = i < 0 ? -1 : html.indexOf(z, i + a.length);
    if (i < 0 || j < 0) { console.error(`✗ ${page.src}: swap markers not found: ${a.trim()}`); failed = true; continue; }
    if (page.legal) {
      const shape = (t) => (t.match(/<(\w+)(?:\s+(?:id|class)="[^"]*")?/g) || []).join(" ");
      if (shape(html.slice(i + a.length, j)) !== shape(content)) { console.error(`✗ ${page.src}: the English body no longer matches the Greek structure (headings, ids, paragraphs, lists, links)`); failed = true; continue; }
    }
    html = html.slice(0, i + a.length) + content.trim() + "\n" + html.slice(j);
  }
  for (const [el, en, n = 1] of page.pairs) {
    const count = el instanceof RegExp ? (html.match(el.global ? el : new RegExp(el.source, "g")) || []).length : html.split(el).length - 1;
    if (count !== n) { console.error(`✗ ${page.src}: expected ${n}, found ${count}:\n  ${String(el).slice(0, 150)}`); failed = true; continue; }
    html = el instanceof RegExp ? html.replace(el, en) : html.split(el).join(en);
  }
  html = resolveRoutes(html);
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
