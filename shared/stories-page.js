/* along. — /stories/ page settings (Stage 09). Prototype stand-in for a few OPTIONAL page-level fields in WordPress.
   The page works with all of these empty: every story, every hero print and every moment is picked automatically from the
   published, completed trips and events in shared/experiences.js (rules: docs/ALONG-STORIES-RULES.md, «/stories/»).

   - hero.media / moments.media: optional editorial overrides, [{ src | video, alt, altEn }]. Empty = automatic selection.
     Both also take `exp` (id of a completed experience) or place / placeEn / start / end for the caption.
   - demoPool: DEMO images supplied by along. (shared/media/stories/demo-*). Never presented as memories: they only fill
     the hero when there is too little authentic material, or stand in for «the next story», and always carry a visible label.
   - previewSamples: fictional entries for ?preview=many (review aid only: shows the archive with many entries, two years,
     Load More). Every sample is labelled «Ενδεικτική καταχώριση» and links nowhere. Never used without the query string.
   - Stage 12.3 · English: altEn on images, `en` on samples (the English page reads only these, never the Greek). */
window.ALONG_STORIES_PAGE = {
  /* Editorial selection of the Memory Wall (final media update, 2026-12-23), in slot order 1–9; the first five also show on phones.
     TEMPORARY for Tenerife: the trip has no record yet (it will be entered through the WordPress administration), so its prints
     carry their own place and dates. In WordPress: a page-level ordered gallery (attachment + optional related trip).
     Once Tenerife is published, replace place/placeEn/start/end with its `exp`, or empty the list for the automatic selection. */
  hero: { media: [
    { src: "tenerife/van-laughs", alt: "Γέλια μέσα στο βανάκι, στον δρόμο", altEn: "Laughter in the van, on the road", place: "Τενερίφη", placeEn: "Tenerife", start: "2026-12-10", end: "2026-12-14" },
    { src: "tenerife/cliffs-from-the-boat", alt: "Τα βράχια της ακτής μέσα από τις σταγόνες της θάλασσας", altEn: "The coastal cliffs through the sea spray", place: "Τενερίφη", placeEn: "Tenerife", start: "2026-12-10", end: "2026-12-14" },
    { src: "morocco/beach-horses", alt: "Η ομάδα με άλογα στην παραλία", altEn: "The group on horseback along the beach", exp: "maroko" },
    { video: "morocco/v-quads-dusk", alt: "Με γουρούνες στους αμμόλοφους το σούρουπο", altEn: "Quad bikes in the dunes at dusk", exp: "maroko" },
    { video: "slovenia/v-pletna", alt: "Με την πλέτνα στη λίμνη του Μπλεντ", altEn: "On a pletna boat on Lake Bled", exp: "slovenia" },
    { src: "tenerife/surfer-shore", alt: "Με τη σανίδα στο χέρι, μπροστά στα κύματα", altEn: "Board in hand, facing the waves", place: "Τενερίφη", placeEn: "Tenerife", start: "2026-12-10", end: "2026-12-14" },
    { src: "slovenia/meadow-yoga", alt: "Yoga στο λιβάδι", altEn: "Yoga in the meadow", exp: "slovenia" },
    { src: "slovenia/vintgar-waterfall", alt: "Μπροστά στον καταρράκτη, στο φαράγγι Vintgar", altEn: "In front of the waterfall in the Vintgar gorge", exp: "slovenia" },
    { src: "morocco/argan-cooperative", alt: "Γυναίκες σε συνεταιρισμό αργκάν", altEn: "Women at an argan cooperative", exp: "maroko" }
  ] },
  /* moments.extra: single moments ADDED to the automatic selection, at 1-based position `at`. TEMPORARY for Tenerife, like the
     hero above: once the trip is published, use its own storyMoments and empty this list. */
  moments: { media: [], extra: [
    { at: 3, src: "tenerife/open-arms", alt: "Με τα χέρια ανοιχτά, πάνω από τα βουνά", altEn: "Arms wide open, above the mountains", place: "Τενερίφη", placeEn: "Tenerife", start: "2026-12-10", end: "2026-12-14" },
    { at: 5, video: "tenerife/v-pilot-whales", alt: "Μαυροδέλφινα δίπλα στο σκάφος", altEn: "Pilot whales alongside the boat", place: "Τενερίφη", placeEn: "Tenerife", start: "2026-12-10", end: "2026-12-14" }
  ] },
  demoPool: [
    { src: "stories/demo-alpine-lake", alt: "Αλπική λίμνη με κορυφές", altEn: "An alpine lake beneath the peaks" },
    { src: "stories/demo-atlas-valley", alt: "Κοιλάδα ανάμεσα σε χιονισμένα βουνά", altEn: "A valley between snow-capped mountains" },
    { src: "stories/demo-sunset-sup", alt: "Σανίδα SUP στη θάλασσα την ώρα του ηλιοβασιλέματος", altEn: "A paddleboard on the sea at sunset" },
    { src: "stories/demo-coast-sunset", alt: "Ακτή στο ηλιοβασίλεμα", altEn: "The coast at sunset" },
    { src: "stories/demo-medina-arches", alt: "Καμάρες σε σοκάκι μεδίνας", altEn: "Arches in a medina alley" }
  ],
  /* «the next story» falls back to this when no upcoming experience is published */
  nextFallback: { src: "stories/demo-sunset-sup", alt: "Σανίδα SUP στη θάλασσα την ώρα του ηλιοβασιλέματος", altEn: "A paddleboard on the sea at sunset" },
  previewSamples: [
    { type: "trip", title: "Άλπεις", place: "Σλοβενία", start: "2025-09-12", end: "2025-09-16", storyCategory: "Ταξιδιωτικό ημερολόγιο", storyTitle: "Ψηλά, εκεί που ο αέρας είναι πιο καθαρός.", storyExcerpt: "Μονοπάτια, καταφύγια και μια παρέα που περπάτησε μαζί.", storyImage: "stories/demo-hikers", en: { title: "Alps", place: "Slovenia", storyCategory: "Travel journal", storyTitle: "High up, where the air is clearer.", storyExcerpt: "Trails, mountain huts and a group that walked side by side." } },
    { type: "event", title: "Sunset SUP", place: "Πελοπόννησος", start: "2025-08-02", storyCategory: "Άνθρωποι & στιγμές", storyTitle: "Πάνω στο νερό, μέχρι να δύσει ο ήλιος.", storyImage: "stories/demo-sunset-sup", en: { place: "Peloponnese", storyCategory: "People & moments", storyTitle: "On the water until the sun went down." } },
    { type: "trip", title: "Ατλαντικός", place: "Μαρόκο", start: "2025-06-10", end: "2025-06-15", storyCategory: "Φωτογραφικό ημερολόγιο", storyTitle: "Η ακτή, το φως και το αλάτι.", storyExcerpt: "Ένα ταξίδι στον ρυθμό του Ατλαντικού.", storyImage: "stories/demo-coast-sunset", en: { title: "Atlantic", place: "Morocco", storyCategory: "Photo journal", storyTitle: "The coast, the light and the salt.", storyExcerpt: "A trip in rhythm with the Atlantic." } },
    { type: "trip", title: "Μαρακές", place: "Μαρόκο", start: "2025-04-04", end: "2025-04-08", storyCategory: "Ταξιδιωτικό ημερολόγιο", storyTitle: "Σοκάκια που μυρίζουν μπαχαρικά.", storyImage: "stories/demo-medina-arches", en: { title: "Marrakech", place: "Morocco", storyCategory: "Travel journal", storyTitle: "Alleys that smell of spices." } },
    { type: "event", title: "Full Moon Paddle", place: "Μεσσηνία", start: "2024-09-17", storyCategory: "Άνθρωποι & στιγμές", storyTitle: "Όταν το φεγγάρι έγινε ο οδηγός μας.", storyImage: "stories/demo-moon-sup", en: { place: "Messinia", storyCategory: "People & moments", storyTitle: "When the moon became our guide." } },
    { type: "trip", title: "Ιουλιανές Άλπεις", place: "Σλοβενία", start: "2024-07-01", end: "2024-07-05", storyCategory: "Ταξιδιωτικό ημερολόγιο", storyTitle: "Νερά τόσο καθαρά που καθρεφτίζουν τα βουνά.", storyExcerpt: "Λίμνες, κορυφές και μεγάλες βόλτες.", storyImage: "stories/demo-alpine-lake", en: { title: "Julian Alps", place: "Slovenia", storyCategory: "Travel journal", storyTitle: "Water so clear it mirrors the mountains.", storyExcerpt: "Lakes, peaks and long walks." } },
    { type: "trip", title: "Άτλας", place: "Μαρόκο", start: "2024-05-20", end: "2024-05-24", storyCategory: "Φωτογραφικό ημερολόγιο", storyTitle: "Ένας δρόμος ανάμεσα σε κοιλάδες.", storyImage: "stories/demo-atlas-valley", en: { title: "Atlas", place: "Morocco", storyCategory: "Photo journal", storyTitle: "A road between the valleys." } },
    { type: "event", title: "Rooftop dinner", place: "Αθήνα", start: "2024-04-12", storyCategory: "Άνθρωποι & στιγμές", storyTitle: "Ένα τραπέζι, πολλές καινούριες φιλίες.", storyImage: "stories/demo-rooftop-dinner", en: { place: "Athens", storyCategory: "People & moments", storyTitle: "One table, many new friendships." } },
    { type: "trip", title: "Ακτές", place: "Μεσσηνία", start: "2024-03-08", end: "2024-03-10", storyCategory: "Ταξιδιωτικό ημερολόγιο", storyTitle: "Πρώτο φως πάνω από τη θάλασσα.", storyImage: "stories/demo-coast-sunset", en: { title: "Coastline", place: "Messinia", storyCategory: "Travel journal", storyTitle: "First light over the sea." } },
    { type: "trip", title: "Βουνά", place: "Σλοβενία", start: "2024-02-02", end: "2024-02-05", storyCategory: "Ταξιδιωτικό ημερολόγιο", storyTitle: "Πρωινά με ομίχλη και ζεστό τσάι.", storyImage: "stories/demo-hikers", en: { title: "Mountains", place: "Slovenia", storyCategory: "Travel journal", storyTitle: "Misty mornings and hot tea." } },
    { type: "event", title: "Yoga στην άμμο", place: "Κορινθία", start: "2024-01-20", storyCategory: "Άνθρωποι & στιγμές", storyTitle: "Αναπνοή στον ρυθμό του κύματος.", storyImage: "stories/demo-sunset-sup", en: { title: "Yoga on the sand", place: "Corinthia", storyCategory: "People & moments", storyTitle: "Breathing in time with the waves." } }
  ]
};
