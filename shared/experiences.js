/* along. — shared experiences data (prototype stand-in for the WordPress trips & events).
   One entry per trip/event feeds: homepage «Το επόμενο κεφάλαιο» and «Along Stories», /trips/ (Upcoming,
   World map, Completed), the single trip page /trips/{slug}/ (Stage 06.1), later the Stories page and the interest form.
   Field map, groups A–E and lifecycle rules: docs/TRIP-PAGE-SCHEMA.md, docs/TRIPS-DATA-MODEL.md, docs/ALONG-STORIES-RULES.md.
   slug: stable, language-independent; Greek URL /trips/{slug}/, English /en/trips/{slug}/ (same slug, same media).
   availability / statusOverride / practical.*: null unless confirmed by along. (never inferred).
   Media paths have no extension: "<folder>/<name>" → -800.webp / -1600.webp (-2400.webp for heroes), videos .mp4 + .webp poster.

   CONTENT STATUS
   - «δολομίτες – βενετία»: confirmed dates (3–8 June 2027). Photos are demo DESTINATION imagery supplied by along.,
     never presented as trip records (mediaKind: "destination").
   - Σλοβενία, Μαρόκο: dates and places read from the EXIF/GPS of Konstantinos' original material (to be confirmed
     by along.). Copy is factual: destination facts plus what the photos/videos show; no invented narrative.
   - Φοινικούντα: first event, Full Moon SUP Yoga (28–29 Aug 2026, Mavrovouni beach), dates/programme from the event's own
     announcement; authentic aerial photograph by Nikos Tsiak (credited). Events: /events/ (Stage 07.1). */
window.ALONG_EXPERIENCES = [
  {
    /* ---- A · Basics ---- */
    id: "dolomites-venetia-2027", type: "trip", status: "publish", page: true,
    slug: "dolomites-venice-2027",
    title: "δολομίτες – βενετία", place: "Ιταλία", region: "Δολομίτες & Βενετία",
    start: "2027-06-03", end: "2027-06-08", timezone: "Europe/Athens",
    locations: [
      { name: "Δολομίτες", lat: 46.41, lon: 11.84, precision: "region" },
      { name: "Βενετία", lat: 45.4408, lon: 12.3155, precision: "city" }
    ],
    availability: null, statusOverride: null, interest: true,
    url: "/trips/dolomites-venice-2027/",
    /* ---- B · Description & highlights ---- */
    heroCopy: "",
    summary: "Από τα επιβλητικά ορεινά τοπία των Δολομιτών μέχρι τα γραφικά κανάλια της Βενετίας. Ένα ταξίδι γεμάτο αντιθέσεις, ανακαλύψεις και νέες εμπειρίες, σε δύο από τις πιο ξεχωριστές πλευρές της Ιταλίας.",
    journeyTitle: "ανάμεσα σε κορυφές και κανάλια",
    journeyText: [],
    highlights: [
      { kind: "destination", title: "Οι Δολομίτες", text: "Οροσειρά των Ανατολικών Άλπεων, Μνημείο Παγκόσμιας Φυσικής Κληρονομιάς της UNESCO από το 2009, με κατακόρυφες κορυφές και αλπικά λιβάδια.", media: { src: "dolomites-venice/dolomites-peaks", alt: "Βραχώδεις κορυφές των Δολομιτών και μονοπάτι" } },
      { kind: "destination", title: "Η Βενετία", text: "Η πόλη πάνω στη λιμνοθάλασσα, με τα κανάλια, τις γέφυρες και τα παλάτσο της. Μνημείο Παγκόσμιας Κληρονομιάς της UNESCO από το 1987.", media: { src: "dolomites-venice/venice-campo", alt: "Κανάλι και πρόσοψη σκουόλας στη Βενετία" } }
    ],
    /* ---- C · Media ---- */
    mediaKind: "destination",
    image: "dolomites-venice/cadini-path",
    hero: { image: "dolomites-venice/tre-cime", portrait: "dolomites-venice/tre-cime-p", video: null, alt: "Οι Τρεις Κορυφές (Tre Cime di Lavaredo) στους Δολομίτες" },
    journeyMedia: [
      { src: "dolomites-venice/snow-ridge-dusk", ratio: 2.267, alt: "Χιονισμένες κορυφογραμμές των Δολομιτών στο σούρουπο" },
      { src: "dolomites-venice/venice-reflection", ratio: 0.8, alt: "Στενό κανάλι της Βενετίας με αντανακλάσεις" }
    ],
    destinationGallery: [
      { src: "dolomites-venice/venice-rio", ratio: 0.667, alt: "Κανάλι ανάμεσα σε χρωματιστά σπίτια στη Βενετία" },
      { src: "dolomites-venice/alpine-meadow", ratio: 2.575, alt: "Αλπικό λιβάδι και κορυφές των Δολομιτών στο ηλιοβασίλεμα" },
      { src: "dolomites-venice/venice-gondola", ratio: 1.5, alt: "Γόνδολα σε κανάλι της Βενετίας" }
    ],
    closeImage: "dolomites-venice/grand-canal",
    sequence: null,
    /* ---- D · Practical (only what along. has confirmed) ---- */
    practical: { price: null, included: [], excluded: [], requirements: [], equipment: [], notes: "Το αναλυτικό πρόγραμμα και η τιμή ανακοινώνονται σύντομα." },
    /* ---- E · After the trip ---- */
    recap: null,
    /* ---- Homepage «Το επόμενο ταξίδι» (Stage 12.1): the two apertures of the Connection Mask. Optional: without it the
       section uses hero.image + image. Captions and alt are translatable (i18n.en.homeNext, same order). ---- */
    homeNext: [
      { src: "dolomites-venice/dolomites-trail", alt: "Μονοπάτι κάτω από τις κορυφές των Δολομιτών", cap: "Βουνό" },
      { src: "dolomites-venice/venice-palazzo", alt: "Κανάλι και παλάτσο στη Βενετία", cap: "Νερό & πόλη" }
    ],
    /* ---- Translations (Stage 12.1). Language-neutral fields (id, slug, type, dates, locations, media, status,
       availability, order) stay above, once. Only translatable fields live here; the full copy follows in Stage 12.2. ---- */
    i18n: { en: {
      title: "dolomites – venice", place: "Italy",
      summary: "From the dramatic mountain landscapes of the Dolomites to the picturesque canals of Venice. A journey filled with contrasts, discoveries and new experiences, across two of Italy’s most remarkable destinations.",
      homeNext: [
        { alt: "A trail beneath the peaks of the Dolomites", cap: "Mountains" },
        { alt: "A canal and palazzo in Venice", cap: "Water & city" }
      ]
    } }
  },
  {
    id: "slovenia", type: "trip", status: "publish", page: true,
    slug: "slovenia",
    title: "Σλοβενία", place: "Σλοβενία", region: "Μπλεντ, Βίντγκαρ & Λιουμπλιάνα",
    start: "2026-04-28", end: "2026-05-02", timezone: "Europe/Athens",
    locations: [
      { name: "Μπλεντ", lat: 46.3683, lon: 14.1146, precision: "city" },
      { name: "Λιουμπλιάνα", lat: 46.0511, lon: 14.5051, precision: "city" }
    ],
    availability: null, statusOverride: null, interest: true,
    url: "/trips/slovenia/",
    summary: "",
    destinationText: [
      "Η λίμνη του Μπλεντ, στις Ιουλιανές Άλπεις, με το νησάκι και την εκκλησία της στο κέντρο και το κάστρο πάνω στον βράχο. Λίγο πιο πέρα, το φαράγγι Βίντγκαρ, όπου ο ποταμός Ράντοβνα κυλά ανάμεσα σε ξύλινους διαδρόμους.",
      "Και η Λιουμπλιάνα, η πρωτεύουσα, γύρω από τον ποταμό Λιουμπλιάνιτσα."
    ],
    highlights: [
      { title: "Το φαράγγι Βίντγκαρ", text: "Περπάτημα στους ξύλινους διαδρόμους, πάνω από τα νερά του Ράντοβνα, ως τον καταρράκτη.", media: { src: "slovenia/vintgar-waterfall", alt: "Μέλος της ομάδας με κράνος μπροστά στον καταρράκτη του Βίντγκαρ" } },
      { title: "Με την πλέτνα στη λίμνη", text: "Με την παραδοσιακή ξύλινη βάρκα του Μπλεντ, πάνω στα τιρκουάζ νερά της λίμνης.", media: { video: "slovenia/v-pletna", alt: "Πλέτνα με την ομάδα στη λίμνη του Μπλεντ" } },
      { title: "Γιόγκα στο λιβάδι", text: "Πρωινές ασκήσεις στο γρασίδι, κάτω από τα δέντρα.", media: { src: "slovenia/meadow-yoga", alt: "Άσκηση γιόγκα σε λιβάδι" } },
      { title: "Βράδυ στη Λιουμπλιάνα", text: "Ένα ποτό με θέα τα σπίτια δίπλα στο ποτάμι της πρωτεύουσας.", media: { src: "slovenia/ljubljana-evening", alt: "Ποτήρι σε μπαλκόνι με θέα σε σπίτια της Λιουμπλιάνα" } }
    ],
    mediaKind: "trip",
    image: "slovenia/bled-island",
    hero: { image: "slovenia/hero-pletna", portrait: "slovenia/hero-pletna-p", video: null, alt: "Πλέτνα στη λίμνη του Μπλεντ" },
    journeyMedia: [
      { src: "slovenia/vintgar-gorge", ratio: 0.8, alt: "Το ρέμα του φαραγγιού Βίντγκαρ ανάμεσα σε πράσινες πλαγιές" },
      { src: "slovenia/alpine-barn", ratio: 0.8, alt: "Ξύλινη καλύβα σε λιβάδι μπροστά σε χιονισμένες κορυφές" }
    ],
    gallery: [
      { video: "slovenia/v-vintgar-river", ratio: 0.5625, alt: "Ο ποταμός στο φαράγγι Βίντγκαρ" },
      { src: "slovenia/g-castle-cliff", ratio: 0.75, alt: "Το κάστρο του Μπλεντ πάνω στον βράχο" },
      { src: "slovenia/g-yoga-group", ratio: 0.75, alt: "Η ομάδα κάνει γιόγκα στο λιβάδι" },
      { src: "slovenia/g-lakeside", ratio: 0.75, alt: "Η όχθη της λίμνης του Μπλεντ" },
      { video: "slovenia/v-group-walk", ratio: 0.5625, alt: "Η ομάδα περπατά στον δρόμο" },
      { src: "slovenia/g-through-glasses", ratio: 0.75, alt: "Το δάσος και οι κορυφές μέσα από γυαλιά ηλίου" },
      { src: "slovenia/g-forest-trail", ratio: 0.75, alt: "Η ομάδα στο μονοπάτι του δάσους" },
      { src: "slovenia/g-handstand", ratio: 0.75, alt: "Κατακόρυφο στο λιβάδι" },
      { src: "slovenia/g-lake-view", ratio: 0.75, alt: "Η λίμνη ανάμεσα στα δέντρα" },
      { src: "slovenia/g-group-walk", ratio: 0.75, alt: "Η ομάδα περπατά μαζί" },
      { src: "slovenia/g-meadow-path", ratio: 0.75, alt: "Μονοπάτι στην άκρη του δάσους" },
      { src: "slovenia/g-yoga-stretch", ratio: 0.75, alt: "Διάταση στο λιβάδι" },
      { src: "slovenia/g-park-rest", ratio: 0.75, alt: "Ξεκούραση στο γρασίδι" },
      { src: "slovenia/g-dinner", ratio: 0.75, alt: "Πιάτο στο δείπνο" }
    ],
    closeImage: "slovenia/lake-boats",
    sequence: null, /* optional scroll-driven image sequence; the Bled test was removed in 06.2 (template support kept) */
    practical: null,
    recap: null,
    storyCategory: "Ταξιδιωτικό ημερολόγιο",
    storyTitle: "Εκεί που η φύση ορίζει τον ρυθμό.",
    storyExcerpt: "Ένα ταξίδι ανάμεσα σε βουνά, λίμνες και νέους ορίζοντες.",
    storyImage: "slovenia/bled-lake-church",
    /* optional (Stage 09): editorial pick for «The Moments In Between» on /stories/; empty = automatic from the gallery */
    storyMoments: ["slovenia/g-through-glasses", "slovenia/g-handstand", "slovenia/v-group-walk"],
    i18n: { en: {
      title: "Slovenia", place: "Slovenia",
      storyCategory: "Travel journal", storyTitle: "Where nature sets the pace.",
      storyExcerpt: "A trip through mountains, lakes and new horizons."
    } }
  },
  {
    id: "maroko", type: "trip", status: "publish", page: true,
    slug: "morocco",
    title: "Μαρόκο", place: "Μαρόκο", region: "Εσαουίρα & Μαρακές",
    start: "2026-10-06", end: "2026-10-11", timezone: "Europe/Athens",
    locations: [
      { name: "Εσαουίρα", lat: 31.5085, lon: -9.7595, precision: "city" },
      { name: "Μαρακές", lat: 31.6295, lon: -7.9811, precision: "city" }
    ],
    availability: null, statusOverride: null, interest: true,
    url: "/trips/morocco/",
    summary: "",
    destinationText: [
      "Η Εσαουίρα, στις ακτές του Ατλαντικού, με την οχυρωμένη μεδίνα της, Μνημείο Παγκόσμιας Κληρονομιάς της UNESCO, και τους ανέμους που την κάνουν σημείο αναφοράς για το σέρφινγκ.",
      "Και το Μαρακές, με τον μιναρέ της Κουτουμπιά, τα ριάντ και τα σοκάκια της μεδίνας του."
    ],
    highlights: [
      { title: "Σέρφινγκ στον Ατλαντικό", text: "Στις παραλίες γύρω από την Εσαουίρα, με τις σανίδες και τις στολές μας.", media: { src: "morocco/surf-crew", alt: "Η ομάδα με στολές και σανίδες σέρφινγκ στην παραλία" } },
      { title: "Ιππασία στην ακτή", text: "Με τα άλογα πάνω στην άμμο, δίπλα στο κύμα.", media: { src: "morocco/beach-horses", alt: "Ιππείς στην παραλία του Ατλαντικού" } },
      { title: "Γουρούνες στους αμμόλοφους", text: "Στους αμμόλοφους, την ώρα που έδυε ο ήλιος.", media: { video: "morocco/v-quads-dusk", alt: "Γουρούνα στους αμμόλοφους στο ηλιοβασίλεμα" } },
      { title: "Γιόγκα", text: "Στο στούντιο και στην άμμο, με τον ήχο της θάλασσας.", media: { src: "morocco/yoga-studio", alt: "Η ομάδα σε μάθημα γιόγκα σε πέτρινο στούντιο" } },
      { title: "Ένας συνεταιρισμός αργκάν", text: "Εκεί όπου οι γυναίκες σπάνε με το χέρι τους καρπούς της αργκάνιας.", media: { src: "morocco/argan-cooperative", alt: "Γυναίκες επεξεργάζονται καρπούς αργκάν σε συνεταιρισμό" } },
      { title: "Το Μαρακές", text: "Ο μιναρές της Κουτουμπιά, φωτισμένος μέσα στη νύχτα.", media: { src: "morocco/koutoubia-night", alt: "Ο μιναρές της Κουτουμπιά τη νύχτα" } }
    ],
    mediaKind: "trip",
    image: "morocco/riders-sunset",
    hero: { image: "morocco/hero-beach-riders", portrait: "morocco/hero-beach-riders-p", video: null, alt: "Ιππείς στην παραλία της Εσαουίρα στο ηλιοβασίλεμα" },
    journeyMedia: [
      { src: "morocco/riad-pool", ratio: 0.8, alt: "Αυλή ριάντ με πισίνα και καμάρες" },
      { src: "morocco/medina-gate", ratio: 0.8, alt: "Η ομάδα περνά την πύλη της μεδίνας" }
    ],
    gallery: [
      { video: "morocco/v-surf", ratio: 0.5625, alt: "Σέρφερ στα κύματα του Ατλαντικού" },
      { src: "morocco/g-surf-team", ratio: 1.333, alt: "Η ομάδα με στολές σέρφινγκ" },
      { src: "morocco/g-atlantic-sunset", ratio: 0.75, alt: "Ηλιοβασίλεμα στον Ατλαντικό" },
      { src: "morocco/g-two-horses", ratio: 0.75, alt: "Δύο άλογα στην παραλία" },
      { video: "morocco/v-horses", ratio: 0.5625, alt: "Ιππασία στην ακτή" },
      { src: "morocco/g-zellige-arch", ratio: 0.75, alt: "Σκαλιστή καμάρα με ζελίζ" },
      { src: "morocco/g-garden-group", ratio: 1.233, alt: "Η ομάδα σε κήπο στο Μαρακές" },
      { src: "morocco/g-beach-yoga", ratio: 0.75, alt: "Γιόγκα στην άμμο το σούρουπο" },
      { src: "morocco/g-surfboards", ratio: 0.75, alt: "Σανίδες σέρφινγκ στην άμμο" },
      { src: "morocco/g-camel", ratio: 0.75, alt: "Καμήλα στην παραλία" },
      { src: "morocco/g-seafood", ratio: 0.75, alt: "Πιατέλα με θαλασσινά" },
      { video: "morocco/v-dinner", ratio: 0.5625, alt: "Γέλια στο δείπνο" },
      { src: "morocco/g-dinner-room", ratio: 0.75, alt: "Η ομάδα στο τραπέζι" },
      { src: "morocco/g-riad-palms", ratio: 0.75, alt: "Φοίνικες στην αυλή του ριάντ" },
      { src: "morocco/g-helmet-sunset", ratio: 0.75, alt: "Με κράνος στο ηλιοβασίλεμα" },
      { src: "morocco/g-beach-selfie", ratio: 0.75, alt: "Selfie της ομάδας στην παραλία" },
      { src: "morocco/g-wetsuits", ratio: 0.75, alt: "Έτοιμοι για σέρφινγκ" },
      { src: "morocco/g-shop-crew", ratio: 0.75, alt: "Η ομάδα σε κατάστημα της μεδίνας" }
    ],
    closeImage: "morocco/quad-dusk",
    sequence: null,
    practical: null,
    recap: null,
    storyCategory: "Φωτογραφικό ημερολόγιο",
    storyTitle: "Ένας κόσμος γεμάτος χρώματα.",
    storyExcerpt: "",
    storyImage: "morocco/souk-lanterns",
    storyMoments: ["morocco/v-dinner", "morocco/g-beach-selfie", "morocco/g-helmet-sunset"],
    i18n: { en: {
      title: "Morocco", place: "Morocco",
      storyCategory: "Photo journal", storyTitle: "A world full of colour."
    } }
  },
  {
    /* ---- Event entry (Stage 07.1). Same lifecycle, publication and availability rules as the trips.
       Fields for the future single event page (/events/{slug}/, Stage 08) are optional and stay null/empty until
       along. confirms them: docs/EVENT-PAGE-SCHEMA.md. No day-by-day programme for events. ---- */
    id: "foinikounta", type: "event", status: "publish", page: true,   /* single event page live since Stage 07.2 */
    slug: "foinikounta",
    title: "Φοινικούντα", subtitle: "Full Moon SUP Yoga", place: "Φοινικούντα", region: "Παραλία Μαυροβούνι · Μεσσηνία",
    /* single event page (Stage 07.2): the event's own name and place line; archives keep title/subtitle */
    pageTitle: "Full Moon SUP Yoga Retreat", locationLabel: "Μαυροβούνι, Φοινικούντα",
    timeNote: "28/8 από τις 19:30 · 29/8 από τις 10:00",
    /* dates and times from the event's own announcement (soma-old/text/Mavrovouni Beach Foinikounta 28-29 August 2026) */
    start: "2026-08-28", end: "2026-08-29", timezone: "Europe/Athens",
    startTime: "19:30", endTime: null,         /* optional "HH:MM", local time; day 2 started 10:00 */
    locations: [{ name: "Παραλία Μαυροβούνι, Φοινικούντα", lat: 36.806, lon: 21.808, precision: "place" }],
    meetingPoint: { name: "Παραλία Μαυροβούνι", note: "", lat: null, lon: null },
    availability: null, statusOverride: null, interest: true,
    url: "/events/foinikounta/",
    summary: "Δύο μέρες με θάλασσα, κίνηση και σύνδεση κάτω από την Πανσέληνο. SUP yoga πάνω στο νερό, beach yoga στην άμμο το ηλιοβασίλεμα, floating relaxation και διαλογισμός με το φως του φεγγαριού.",
    /* partner(s): shown on /events/ and, since Stage 07.2, in «Η εμπειρία» of the event page (confirmed by along.) */
    partners: [{ name: "Δέσποινα Χρονοπούλου", role: "Yoga & Pilates instructor" }],
    /* kept for the single event page (Stage 08): destination facts, never presented as a record of the event */
    destinationText: ["Παραθαλάσσιο χωριό της νότιας Μεσσηνίας, ανάμεσα στη Μεθώνη και την Κορώνη."],
    mediaKind: "event",
    image: "foinikounta/full-moon-sup",
    imageAlt: "Σανίδες SUP σε σχήμα λουλουδιού πάνω στο νερό, από ψηλά",
    imageCredit: "Φωτογραφία: Nikos Tsiak",
    heroCopy: "Δύο ημέρες με τη θάλασσα, την κίνηση και τη μαγεία της πανσελήνου.",
    journeyText: [
      "Με φόντο την καλοκαιρινή ομορφιά της Φοινικούντας, το Full Moon SUP Yoga Retreat σχεδιάστηκε ως μια ξεχωριστή συνάντηση με τη φύση, τη θάλασσα και τον εαυτό μας.",
      "Δύο ημέρες αφιερωμένες στην κίνηση, την αναπνοή και τη χαλάρωση. Από τη yoga στην παραλία την ώρα του ηλιοβασιλέματος και την ισορροπία πάνω στο νερό κάτω από το φως της πανσελήνου, μέχρι την αναζωογονητική ενέργεια του επόμενου πρωινού.",
      "Μια όμορφη αφορμή να αφήσουμε για λίγο τους ρυθμούς της καθημερινότητας και να μοιραστούμε μια διαφορετική εμπειρία, εκεί όπου η στεριά συναντά τη θάλασσα."
    ],
    /* section copy from the Stage 07.2 brief (WordPress: plain text fields) */
    sections: {
      journey: { eyebrow: "Η εμπειρία", title: "στον ρυθμό της θάλασσας." },
      highlights: { title: "η εμπειρία με μια ματιά." },
      moments: { title: "ανάμεσα στο φως και το νερό.", previewTitle: "ανάμεσα στο φως και το νερό." },
      final: { title: "η επόμενη στιγμή μάς περιμένει.",
        copy: "Πάντα υπάρχει μια νέα αφορμή να βρεθούμε, να δοκιμάσουμε κάτι διαφορετικό και να δημιουργήσουμε νέες αναμνήσεις μαζί.",
        cta: "Ανακάλυψε τις επόμενες δράσεις" }
    },
    /* MEDIA · temporary. source: "ai" = AI-generated illustration of the theme, NOT a photograph of the event (labelled on the page).
       When Konstantinos' authentic photos/videos arrive: replace src (or use { video }) and drop source: "ai"; put the event's own
       photos in gallery[] (it replaces illustrativeGallery automatically). No template, layout or motion change needed. */
    hero: { image: "foinikounta/ai-moon-salute", portrait: "foinikounta/ai-moon-salute-p", video: null, source: "ai",
      alt: "Yoga πάνω σε σανίδες SUP στο σούρουπο, με την πανσέληνο πάνω από τη θάλασσα" },
    journeyMedia: [
      { src: "foinikounta/ai-sunset-board", ratio: 1.5, source: "ai", alt: "Σανίδα SUP και κουπί στο νερό την ώρα του ηλιοβασιλέματος" },
      { src: "foinikounta/ai-beach-circle", ratio: 0.8, source: "ai", alt: "Παρέα στην άμμο δίπλα στις σανίδες SUP, στο χρυσό φως του απογεύματος" }
    ],
    /* the six highlights of the event's announcement (no invented activities) */
    highlights: [
      { title: "Sunset Beach Yoga", text: "Κίνηση και συνειδητή αναπνοή στην παραλία, με φόντο τα χρώματα του ηλιοβασιλέματος.",
        media: { src: "foinikounta/ai-sunset-paddler", source: "ai", alt: "Ηλιοβασίλεμα πάνω από ήρεμη θάλασσα" } },
      { title: "Full Moon SUP Yoga", text: "Μια διαφορετική εμπειρία yoga πάνω στο νερό, κάτω από το φως της πανσελήνου.",
        media: { src: "foinikounta/ai-moon-sup", source: "ai", alt: "Yoga πάνω σε σανίδες SUP κάτω από την πανσέληνο" } },
      { title: "Floating Relaxation & Moon Meditation", text: "Στιγμές χαλάρωσης και διαλογισμού, με τον φυσικό ρυθμό της θάλασσας.",
        media: { src: "foinikounta/ai-moon-meditation", source: "ai", alt: "Διαλογισμός πάνω σε σανίδες SUP στο σούρουπο" } },
      { title: "Moon Gathering", text: "Μια στιγμή σύνδεσης και συντροφικότητας, με αφέψημα βοτάνων κάτω από τον νυχτερινό ουρανό.",
        media: { src: "foinikounta/ai-moon-sea", source: "ai", alt: "Η πανσέληνος πάνω από τη θάλασσα και τα βράχια της ακτής" } },
      { title: "Morning SUP Yoga", text: "Ένα αναζωογονητικό ξεκίνημα της ημέρας με κίνηση και ισορροπία πάνω στο νερό.",
        media: { src: "foinikounta/full-moon-sup", credit: "Φωτογραφία: Nikos Tsiak", alt: "Σανίδες SUP σε σχήμα λουλουδιού πάνω στο νερό, από ψηλά" } },
      { title: "Swim & Breakfast by the Sea", text: "Χρόνος για κολύμπι, χαλάρωση και ένα όμορφο πρωινό δίπλα στη θάλασσα.",
        media: { src: "foinikounta/ai-morning-paddle", source: "ai", alt: "Παρέα με σανίδες SUP σε καταγάλανα νερά, το πρωί" } }
    ],
    gallery: [],                               /* authentic photos/videos of the event: { src | video, ratio, alt } */
    /* temporary, labelled: sunset → moonlight → morning daylight */
    illustrativeGallery: [
      { src: "foinikounta/ai-sunset-board", ratio: 1.5, source: "ai", alt: "Σανίδα SUP και κουπί στο ηλιοβασίλεμα" },
      { src: "foinikounta/ai-moon-salute", ratio: 1.778, source: "ai", alt: "Yoga σε σανίδες SUP στο σούρουπο, με την πανσέληνο" },
      { src: "foinikounta/ai-moon-meditation", ratio: 1.778, source: "ai", alt: "Διαλογισμός πάνω στο νερό, στο φως του φεγγαριού" },
      { src: "foinikounta/ai-beach-circle", ratio: 0.8, source: "ai", alt: "Παρέα στην άμμο δίπλα στις σανίδες SUP" },
      { src: "foinikounta/bay", ratio: 1.6, source: "destination", alt: "Ο κόλπος και η παραλία της Φοινικούντας" }
    ],
    closeImage: "foinikounta/ai-moon-sea", closeSource: { source: "ai" },
    practical: { difficulty: null, requirements: [], equipment: [], price: null, included: [], excluded: [], notes: "",
      participation: "Ολόκληρο το διήμερο ή μία ημέρα" },
    recap: null,                               /* optional after completion: { text: [], media: [] } */
    storyCategory: "Άνθρωποι & στιγμές",
    storyTitle: "Η χαρά του να είμαστε μαζί.",
    storyExcerpt: "",
    storyImage: "surf-run",
    /* surf-run is a demo image, not of this event: /stories/ (Stage 09) prefers the authentic, credited «image» instead.
       Drop this line when an authentic storyImage arrives. The homepage keeps its approved choice. */
    storyImageSource: "demo",
    /* ---- Translations (Stage 12.1): only the fields the English homepage needs; full copy in Stage 12.2 ---- */
    i18n: { en: {
      title: "Finikounda", place: "Finikounda",
      storyCategory: "People & moments", storyTitle: "The joy of being together."
    } }
  }
];
