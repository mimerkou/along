/* along. — shared experiences data (prototype stand-in for the WordPress trips & events).
   One entry per trip/event feeds: homepage «Το επόμενο κεφάλαιο» and «Along Stories», /trips/ (Upcoming,
   World map, Completed), and later the single page, the Stories page and the interest form.
   Field map and status rules: docs/TRIPS-DATA-MODEL.md and docs/ALONG-STORIES-RULES.md.
   slug: stable, language-independent; Greek URL /trips/{slug}/, English /en/trips/{slug}/ (same slug).
   locations: real coordinates of the named place only; precision "region" or "country" when the
   itinerary is not confirmed. Entries with no coordinates are simply listed beside the map.
   availability / statusOverride: null unless confirmed by along. (never inferred).

   PLACEHOLDER CONTENT: apart from «δολομίτες – βενετία» (3–8 June 2027), every entry below is a demo
   stand-in with placeholder dates, kept only so the homepage has something to show. The story* values are
   the approved Along Stories copy, moved here unchanged as the initial content of the editorial fields. */
window.ALONG_EXPERIENCES = [
  {
    id: "dolomites-venetia-2027", type: "trip", status: "publish",
    slug: "dolomites-venice-2027",
    title: "δολομίτες – βενετία", place: "Ιταλία",
    start: "2027-06-03", end: "2027-06-08",
    summary: "Από τα επιβλητικά ορεινά τοπία των Δολομιτών μέχρι τα γραφικά κανάλια της Βενετίας. Ένα ταξίδι γεμάτο αντιθέσεις, ανακαλύψεις και νέες εμπειρίες, σε δύο από τις πιο ξεχωριστές πλευρές της Ιταλίας.",
    image: "peaks-group",
    locations: [
      { name: "Δολομίτες", lat: 46.41, lon: 11.84, precision: "region" },
      { name: "Βενετία", lat: 45.4408, lon: 12.3155, precision: "city" }
    ],
    availability: null, statusOverride: null,
    url: "/trips/dolomites-venice-2027/"
  },
  {
    id: "slovenia", type: "trip", status: "publish", placeholder: true,
    title: "Σλοβενία", place: "Σλοβενία",
    start: "2026-09-14", end: "2026-09-20",
    slug: "slovenia",
    summary: "", image: "slovenia/bled-island",
    locations: [{ name: "Σλοβενία", lat: 46.12, lon: 14.82, precision: "country" }],
    availability: null, statusOverride: null,
    url: "/trips/slovenia/",
    storyCategory: "Ταξιδιωτικό ημερολόγιο",
    storyTitle: "Εκεί που η φύση ορίζει τον ρυθμό.",
    storyExcerpt: "Ένα ταξίδι ανάμεσα σε βουνά, λίμνες και νέους ορίζοντες.",
    storyImage: "slovenia/bled-lake-church"
  },
  {
    id: "maroko", type: "trip", status: "publish", placeholder: true,
    title: "Μαρόκο", place: "Μαρόκο",
    start: "2026-04-10", end: "2026-04-16",
    slug: "morocco",
    summary: "", image: "morocco/riders-sunset",
    locations: [{ name: "Μαρόκο", lat: 31.79, lon: -7.09, precision: "country" }],
    availability: null, statusOverride: null,
    url: "/trips/morocco/",
    storyCategory: "Φωτογραφικό ημερολόγιο",
    storyTitle: "Ένας κόσμος γεμάτος χρώματα.",
    storyExcerpt: "",
    storyImage: "morocco/souk-lanterns"
  },
  {
    id: "foinikounta", type: "event", status: "publish", placeholder: true,
    title: "Φοινικούντα", place: "Φοινικούντα",
    start: "2026-08-28", end: "2026-08-29",
    slug: "foinikounta",
    summary: "", image: "surf-run",
    statusOverride: null,
    url: "/events/foinikounta/",
    storyCategory: "Άνθρωποι & στιγμές",
    storyTitle: "Η χαρά του να είμαστε μαζί.",
    storyExcerpt: "",
    storyImage: "surf-run"
  }
];
