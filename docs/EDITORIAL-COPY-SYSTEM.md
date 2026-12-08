# along. — Editorial Copy System

Σημείο αναφοράς για κάθε λεκτικό eyebrow και τίτλου ενότητας, από το Stage 10.1 και μετά.
Η ελληνική στήλη είναι εφαρμοσμένη στον κώδικα. Η αγγλική στήλη είναι η εγκεκριμένη απόδοση. Από το Stage 12.1 είναι εφαρμοσμένη στην αγγλική αρχική /en/ (§2, §2a)· οι υπόλοιπες σελίδες ακολουθούν στο Stage 12.2.

## 1. Μόνιμοι κανόνες

- Ελληνική έκδοση: όλα τα περιγραφικά eyebrows στα ελληνικά. Αγγλική έκδοση: όλα στα αγγλικά. Ποτέ μείξη μέσα στην ίδια γλώσσα.
- Το **eyebrow** ονομάζει τη θεματολογία της ενότητας (ουδέτερο, σύντομο, 1–4 λέξεις).
- Ο **τίτλος** μεταφέρει το συναίσθημα ή το βασικό μήνυμα.
- Το **supporting copy** εμπλουτίζει τον τίτλο. Δεν επαναλαμβάνει λέξεις ή νοήματα του eyebrow ή του τίτλου.
- Τυπογραφία: eyebrow σε uppercase (CSS `text-transform`, το `lang="el"` αφαιρεί αυτόματα τους τόνους), με την τελεία `b-eyebrow__dot` μπροστά. Ο τίτλος σε πεζά, με τη χρωματιστή τελεία `b-dot` στη θέση της τελείας (+ `sr-only` «.» για screen readers).
- Το eyebrow γράφεται στο HTML/δεδομένα σε πεζά με κεφαλαίο το πρώτο γράμμα (π.χ. «Το επόμενο ταξίδι»), ποτέ σε κεφαλαία στην πηγή.
- Ερώτηση στον τίτλο: κρατά το «;» αντί για τελεία.
- Δεν μεταφράζονται υποχρεωτικά επίσημες ονομασίες ταξιδιών ή δράσεων (π.χ. Full Moon SUP Yoga Retreat).

### Brand expressions (πάντα στην πρωτότυπη μορφή)

| Έκφραση | Χρήση |
|---|---|
| along. | όνομα brand |
| travel & beyond | descriptor του λογότυπου |
| Along Stories | όνομα ενότητας/σελίδας, ίδιο και στα δύο eyebrows |
| come along. | τίτλος κλεισίματος αρχικής |
| More experiences together. | μόνο στο επίσημο brand lockup (footer tagline) |

Ελληνική επικοινωνιακή εκδοχή του tagline: «Περισσότερες εμπειρίες μαζί.» (τίτλος hero αρχικής σε πεζά).

### Ημερομηνίες εμπειριών (Stage 12.5)

- Η παρουσίαση είναι ανεξάρτητη από την ταξινόμηση. Όπου ένα template δείχνει μήνα και έτος, δείχνει όλο το διάστημα της εμπειρίας: «Απρίλιος – Μάιος 2026» / «April – May 2026», σύντομα «Απρ – Μάι 2026» / «Apr – May 2026», σε δύο έτη «Δεκέμβριος 2026 – Ιανουάριος 2027». Ίδιος μήνας: «Οκτώβριος 2026».
- Πηγή: `AlongData.month(x)` / `monthShort(x)` (`shared/along-data.js`). Η ταξινόμηση των ολοκληρωμένων και των Along Stories μένει στην ημερομηνία λήξης (`endOf`).
- Terminology (εγκεκριμένο): «Register interest» / «Δήλωσε ενδιαφέρον» στα CTAs· «express interest» / «εκδήλωση ενδιαφέροντος» στα επεξηγηματικά και νομικά κείμενα.

## 2. Αρχική — /

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Hero (kicker) | Ταξίδια & δράσεις · Ελλάδα και εξωτερικό | περισσότερες εμπειρίες μαζί. | Trips & events · Greece and beyond | more experiences together. |
| Next Journey | Το επόμενο ταξίδι | δυναμικός τίτλος ταξιδιού | Our next trip | dynamic trip title |
| Character Reels | Ο τρόπος που ταξιδεύουμε | κάθε προορισμός έχει τον δικό του χαρακτήρα. | The way we travel | every destination has a character of its own. |
| Founder | Η ιστορία μας | όλα ξεκίνησαν από δύο μεγάλες αγάπες. | Our story | it all began with two passions. |
| Next Chapter | Το επόμενο κεφάλαιο | ο κόσμος μας μεγαλώνει. | The next chapter | our world is growing. |
| Along Stories | Along Stories | οι στιγμές που παίρνουμε μαζί μας. | Along Stories | the moments we carry with us. |
| FAQ | Πριν ξεκινήσουμε μαζί | όσα θέλεις να γνωρίζεις. | Before you join us | what you need to know. |
| Closing | (χωρίς eyebrow) | come along. | (no eyebrow) | come along. |

- Reels: οι τίτλοι Ανακάλυψε / Ζήσε / Μοιράσου μένουν. Τα μικρά labels πάνω τους είναι μόνο αρίθμηση (01, 02, 03) και η μπάρα προόδου γράφει «Ανακάλυψε · Ζήσε · Μοιράσου» (EN, Stage 12.1: «Discover · Experience · Connect»).
- «Solo / Ζευγάρια / Παρέες» μένουν χωρίς eyebrow.
- FAQ supporting copy (σταθερό): «Κάθε ταξίδι ξεκινά με μια ερώτηση. Συγκεντρώσαμε μερικές από τις πιο συχνές, για να κάνεις το επόμενο βήμα με μεγαλύτερη σιγουριά.»
- Υπογραφή founder: «Κωνσταντίνος Μάης · Ιδρυτής & Διοργανωτής» (EN: Founder & Tour Leader).

## 2a. Αγγλική αρχική — /en/ (Stage 12.1, εφαρμοσμένο)

International English, βρετανική ορθογραφία (travellers, organised, programme, colour). Τυπογραφικά ’ “ ”.
Πηγή: `tools/i18n/build-home-en.mjs` (στατικά λεκτικά) + `shared/experiences.js` / `shared/faq.js` → `i18n.en` (δυναμικά) + `shared/i18n.js` (UI strings).

| Ενότητα | Τελικό EN copy |
|---|---|
| Hero | Trips & events · Greece and beyond / more experiences together. / Group journeys and unique experiences, with the freedom to explore the world beyond the ordinary. · CTAs: Our next trip, The way we travel · cue: Scroll to explore · film: Pause / Play · τέλος βουτιάς: «Whether you set off solo or with friends, / there’s always room for you.» |
| Next journey | Our next trip / dolomites – venice (δυναμικό) / summary από τα δεδομένα · Dates, Duration, Format, Programme & price → 3–8 June 2027, 6 days, Group trip, Coming soon · captions Mountains, Water & city · CTAs Discover more, Register interest · empty state: «something beautiful is on its way.» + «Our next trips will be announced soon.» + See the trips |
| Character Reels | The way we travel / every destination has a character of its own. / «Some lean towards adventure, others towards culture, local food and the people who live there. We choose fewer places, and choose them well, so we can experience them more fully.» (12.2) · Discover: Curiosity for new places, cultures and landscapes. · Experience: Movement, adventure, local food and activities with real character. · Connect: New friendships and shared memories. A community that keeps growing. |
| Founder | Our story / it all began with two passions. / “I don’t have to choose between my work and seeing the world.” / bio: Konstantinos Mais, a fitness coach and Pilates instructor, brought his love of movement together with his passion for travel. That is how the idea was born: trips and events that combine exploration, wellbeing and the joy of real human connection. / Konstantinos Mais · Founder & Tour Leader / CTA Get to know us |
| Audience | solo. couples. friends. / «Everyone joins the same organised group trips and events. You don’t need a travel companion to set off. You might just find one along the way.» |
| Next chapter | The next chapter / our world is growing. / Each new route is a reason to wander a little further, discover something different and meet again. · trips.: Beyond the familiar. / Group trips in Greece and abroad: new destinations, different cultures, striking landscapes and small adventures. We explore at our own pace, getting to know each place properly. / Discover our trips · events.: A break from the everyday. / Standalone activities and shorter escapes: hikes, time in nature, movement and special gatherings. Good reasons to step away from routine for a while and share something new. / Discover our events · status: 01 upcoming trip · June 2027 · 02 upcoming trips · from … · New trips / New events will be announced soon. |
| Along Stories | Along Stories / the moments we carry with us. / Some journeys don’t end when we return home. They live on in our memories, new friendships and the stories we continue to tell. / All stories · Slovenia: Travel journal · Where nature sets the pace. · A trip through mountains, lakes and new horizons. · Morocco: Photo journal · A world full of colour. · Finikounda: People & moments · The joy of being together. · See more · fallback κατηγορίες Trip / Event |
| FAQ | Before you join us / what you need to know. / Every journey begins with a question. We’ve gathered some of the most common ones to help you take the next step with confidence. · 5 Q&A στο `shared/faq.js` (ίδια ids/σειρά) · CTA See all questions |
| Closing | come along. / More experiences together. / Register interest |
| Header & menu | Trips, Events, Together, Stories, Contact · Register interest · Menu / Close · Next trip · Skip to content · Main navigation · Language |
| Footer | Explore · Information (Frequently asked questions, Participation terms, Privacy policy) · Contact: «Have a question, or want to travel with us? Get in touch.» · Email coming soon · Phone · (opens in a new tab) · tagline, descriptor και υπογραφή αμετάβλητα |
| Preview σημείωμα | Prototype · The English {trip / event / Trips / Events / Together / Stories / FAQ / …} page is coming in the next phase. |

Stage 12.2: FAQ EN «You don’t need someone to travel with to join us.» (στο `shared/faq.js`). Ελληνικό meta description αρχικής: «Ανακάλυψε το along. Ομαδικά ταξίδια και ξεχωριστές δράσεις στην Ελλάδα και το εξωτερικό, με περιπέτεια, εξερεύνηση και περισσότερες εμπειρίες μαζί.»

Meta: description «along. travel & beyond: group trips and events in Greece and beyond, for solo travellers, couples and friends. Prototype preview.», og:description «Group trips and events in Greece and beyond, with the freedom to explore the world beyond the ordinary.», og:locale en_GB.

## 2c. Αγγλικά Ταξίδια & Δράσεις (Stage 12.2, εφαρμοσμένο)

- **Σελίδες**: `/en/trips/`, `/en/events/`, `/en/trips/{slug}/`, `/en/events/{slug}/`, `/en/404.html`. Στατικά λεκτικά: `tools/i18n/build-pages-en.mjs` (παράγει τα `en/…` από τα ελληνικά templates). Δυναμικά: `i18n.en` στο `shared/experiences.js` (πλήρες για τις 4 εμπειρίες, έλεγχος `node tools/i18n/check-data.mjs`) και labels `TL(ελληνικό, αγγλικό)` στα `trips.js`, `events.js`, `trip.js`. Ημερομηνίες, μήνες, διάρκεια, ώρες, states και availability στο `along-data.js`.
- **Archives**: τα EN ζεύγη eyebrow/τίτλου των §3 και §5. Supporting copy και CTAs όπως στο brief του 12.2 (Explore our upcoming trips/events, Get in touch, Explore past events). Χάρτης: Our map, Zoom in/out, All points, Whole world, Upcoming / Completed / Other years / Places on the same trip, View the trip, «Points mark the area of each destination, not the route of the trip. Cartography: Natural Earth.» Tally: «01 upcoming trip · 02 past trips».
- **Single**: K labels της §4/§6 στα αγγλικά. Storytelling: between mountain peaks and winding canals. / where nature sets the pace. / a world full of colour. / in rhythm with the sea. Closing trip upcoming copy: «Be part of what comes next.» (12.3, αντί του «Come and be part of what we do next.»), completed: «Somewhere out there, our next adventure is waiting.» Event closing: «let’s make new memories.» + «There’s always a new reason to meet up, try something different and make new memories together.» → Explore our upcoming events. Essentials completed: «Completed · registration closed».
- **Σημάνσεις υλικού**: Illustrative image · AI, Destination image, «Illustrative images created with AI · not photographs of the event», «Photos of the destination · not from an along. trip», Photo: Nikos Tsiak.
- **Ονόματα**: Finikounda, Mavrovouni Beach · Messinia, Despoina Chronopoulou, Bled, Vintgar, Ljubljana, Essaouira, Marrakech. Οι 6 δραστηριότητες της δράσης μένουν με τα αρχικά τους ονόματα.
- **404 EN**: Off the path / we took a wrong turn. / «The page you’re looking for doesn’t exist or has moved. Let’s find our way back together.» / Back to homepage → /en/ · See the trips → /en/trips/ · Error 404.
- **Register interest** (EN): οδηγεί στη στήλη Contact του footer και κρατά `data-route="/contact/"` + `data-query="?type=…&experience={slug}"`, ώστε να ενεργοποιηθεί μόνο του με το `/en/contact/`.

## 2d. Αγγλικά Μαζί & Along Stories (Stage 12.3, εφαρμοσμένο)

- **Πηγή**: `tools/i18n/build-pages-en.mjs` (στατικά, από `together/` και `stories/`), `shared/together.js` → `i18n.en` (όνομα, ρόλος, quote, alt πορτραίτου), `L(ελληνικό, αγγλικό)` στο `stories/stories.js`, `altEn` / `en` στο `shared/stories-page.js` (demo pool, preview samples). Τα story fields (storyTitle, storyCategory, storyExcerpt, alt) έρχονται από το ίδιο `i18n.en` της αρχικής, χωρίς δεύτερη μετάφραση.
- **/en/together/**: Together / the world is more beautiful when we share it. / «An idea born from a love of travel and movement. One that continues to grow through the people we meet along the way.» / Get to know our story · Real moments · Slovenia & Morocco, 2026.
  Our story / it all started with an idea. / What happens when two great passions meet? / movement · travel / «Until he realised he didn’t have to choose between the two.» / Today: «Today, along. continues that story, opening the door to even more experiences together.»
  Our values / we believe in the magic of discovery. Manifesto στις ίδιες 4 σκηνές: 01 «We believe in travelling beyond the familiar.» + «In the people we meet along the way…» · 02 «We believe in the magic of discovery. In» + watching whales out on the open ocean, / walking among magnificent mountain peaks, / exploring volcanic landscapes, / getting to know different cultures / and trying things we might never have imagined ourselves doing. · 03 «Because travel is about more than reaching a new destination. It’s about everything we discover, feel and experience along the way.» · 04 «Whether you set off on your own or with friends, there’s always room for you in our next adventure.»
  The founder / behind every journey. / “I don’t have to choose between my work and seeing the world.” / Konstantinos Mais · Founder & Tour Leader · bio σε 4 παραγράφους (μόνο ό,τι λέει το ελληνικό). Our people (κρυφό).
  Our community / you don’t need a travel companion to set off. / you might just find one along the way. Σκηνή «σένα» → **«you»**: 3 γράμματα, 3 στιγμές (Marrakech, Slovenia, Morocco· η 4η φωτογραφία μένει μόνο στα ελληνικά) → «there’s room for you.»
  The next chapter / we write our story together. / «Every new face, every destination and every shared moment brings something different to our unfolding story.» / Come along → contact (μέχρι το `/en/contact/`: στήλη Contact του footer, `data-route`).
- **/en/stories/**: Along Stories / some moments travel with us forever. / Relive our experiences · The collection / what we’ve shared. · All / Trips / Events / All years · Latest story · Story 01 · Where / When / Trip / Event · Relive the trip / Relive the event · Load more stories · «5 of 14» · «Showing 9 of 14 stories.» · «No stories match this selection.» · no story here yet. / «Try a different combination, or see all our stories.» / All stories · our first stories, coming soon · Little memories / for everything words can’t capture. · A new beginning / the next story could be yours. / Come along (→ contact, όπως παραπάνω) · the next story · Illustrative photo / Illustrative entry / Destination photo / Photo: Nikos Tsiak. Τίτλοι ιστοριών σε “ ” (αντί για « »). Μήνες: Jan… Dec.

## 2e. Αγγλικά Επικοινωνία, FAQ & νομικές σελίδες (Stage 12.4, εφαρμοσμένο)

- **Πηγή**: `tools/i18n/build-pages-en.mjs` (στατικά από `contact/`, `faq/`, `participation-terms/`, `privacy-policy/`). Φόρμα: `L(ελληνικό, αγγλικό)` στο `contact/contact.js`. FAQ: `shared/faq.js → i18n.en` (και κατηγορίες), ίδιο `faq-render.js`. Νομικά σώματα: `tools/i18n/legal-en/{page}.html` (το build ελέγχει ότι κρατούν ακριβώς τη δομή του ελληνικού).
- **/en/contact/**: Contact / every journey begins with a conversation. / «Whether you’re curious about an upcoming trip, interested in an event or simply want to get to know us better, this is a good place to start.» / Send us a message.
  Your message / we’d love to hear from you. / «Tell us how we can help.» · Get in touch / a more personal way to connect. (Phone, Instagram, Email: coming soon · Preview · awaiting confirmation).
  Φόρμα: Reason for contacting us (General enquiry · I’m interested in a trip · I’m interested in an event) · Select a trip / Select an event · I’m interested in future trips / events · Number of participants · Full name · Email address · Phone number · Your message · flags required / optional · Send your message / Sending… · «Registering your interest is not a booking or a confirmation of participation.» · Privacy: «We use your information to respond to your enquiry and contact you about it. For more information, please see our Privacy Policy.» (→ /en/privacy-policy/) · Preview · no message is sent. Demo: «Demo · Your message was not sent» / this is how your message will reach us. Validation: «Please enter your full name.» κ.λπ. (contact.js).
  Useful information / perhaps we already have the answer. / Frequently asked questions (→ /en/faq/).
- **/en/faq/**: Frequently asked questions / before we set off together. · Your questions / a little more peace of mind. / «From the first thought of joining us to the moment we set off.» · Κατηγορίες A–C: The along. experience (The experience) · Preparation & practical information (Practical) · Enquiries & participation (Participation). Κλείσιμο: We’re here for you / some questions are worth a conversation. / «If there’s anything else you’d like to know, we’d be happy to hear from you.» / Get in touch. Οι 5 ερωτήσεις της αρχικής έχουν την ίδια διατύπωση παντού (μία εγγραφή).
- **/en/participation-terms/**: Useful information / participation terms. · We’re here to help / need any clarification? / Get in touch + Frequently asked questions. **/en/privacy-policy/**: Personal data protection / privacy policy. · We’re here to help / trust begins with transparency. / Get in touch. Template UI: Contents, Status, Last updated, Sections, Reading time («about N minutes»), Print, Draft, Draft for approval, Added on approval, Pending, Legal basis:. Data controller: Konstantinos Mais (όχι DPO).
- Τα αγγλικά νομικά κείμενα είναι **μετάφραση προσχεδίου**: αλλάζουν μαζί με το ελληνικό, μετά την έγκριση και τον νομικό έλεγχο. Χωρίς ημερομηνία ενημέρωσης.

## 2b. Δίγλωσση αρχιτεκτονική (Stage 12.1)

- **Routing**: ελληνικά `/…` (προεπιλογή), αγγλικά `/en/…`, ίδια English slugs και experience ids. Η γλώσσα ορίζεται μόνο από το URL (χωρίς redirect από browser language ή τοποθεσία).
- **Μία πηγή δεδομένων**: κάθε εμπειρία/ερώτηση έχει τα κοινά πεδία μία φορά (id, slug, type, ημερομηνίες, locations, media, status, availability, order) και τα μεταφράσιμα σε `i18n.en { … }`. Χωρίς αγγλικό title (ή question) μια εγγραφή δεν εμφανίζεται στα αγγλικά· ένα προαιρετικό πεδίο που λείπει κρύβεται. Ποτέ ελληνικό κείμενο ως fallback στην αγγλική σελίδα, ποτέ αλλαγή στην ελληνική.
- **`shared/i18n.js`**: `lang`, `t()` (UI strings, ελληνικό default στον κώδικα), `tx()` (μεταφράσιμα πεδία), ημερομηνίες ανά γλώσσα, `LIVE_EN` (λίστα αγγλικών σελίδων που υπάρχουν· από 12.2: `/`, trips, events και τα single τους, εφόσον η εγγραφή είναι μεταφρασμένη).
- **Language switcher** (ίδιο component, ίδιο look): τρέχουσα γλώσσα από το URL (`aria-current`). Η άλλη γλώσσα δείχνει στην ίδια σελίδα στην άλλη γλώσσα, με το ίδιο slug και το ίδιο query string (π.χ. `/contact/?type=trip&experience={slug}` κρατά το context). Αν η αγγλική σελίδα δεν υπάρχει ακόμη: ορατό αλλά ανενεργό (χωρίς href, `aria-disabled`, title «English version coming soon»).
- **Αγγλικά links προς σελίδες που δεν υπάρχουν ακόμη**: preview policy (in-page anchor ή σημείωμα Prototype), ποτέ προς την ελληνική σελίδα. Κουβαλούν `data-route`, οπότε ενεργοποιούνται αυτόματα όταν η σελίδα προστεθεί στο `LIVE_EN`. Από το Stage 12.4 όλα τα ζεύγη υπάρχουν: τα builders γράφουν απευθείας `/en/…` (`tools/i18n/resolve-routes.mjs`) και το `AlongData.contactUrl/contactAttrs` δίνει `/en/contact/?type=…&experience={id}`.
- **SEO**: `lang`, canonical ανά γλώσσα, αμοιβαίο hreflang el/en + x-default → ελληνικά, μόνο για ζεύγη που υπάρχουν (αρχική, trips, events, single pages· στις single από το `trip-head.js`), og:locale + og:locale:alternate. Origin: το preview domain, που αντικαθίσταται στο launch. noindex παραμένει.
- **WordPress**: WPML ή Polylang (ζεύγη μεταφράσεων = `LIVE_EN`, switcher από `pll_the_languages`/`icl_get_languages`), `t()` → `__()` + `wp_localize_script`, `i18n.en` → τα πεδία της μεταφρασμένης ανάρτησης, κοινά πεδία συγχρονισμένα (copy/sync fields).

## 3. Ταξίδια — /trips/

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Hero | Ταξίδια | ο κόσμος είναι εκεί έξω. | Trips | the world is out there. |
| Upcoming | Επερχόμενα ταξίδια | οι επόμενοι ορίζοντες. | Upcoming trips | new horizons await. |
| Interactive Map | Ο χάρτης μας | ο κόσμος, μέσα από τις διαδρομές μας. | Our map | the world through our journeys. |
| Completed | Προηγούμενα ταξίδια | εκεί που ταξιδέψαμε. | Past trips | places we've explored. |
| Closing | Η επόμενη περιπέτεια | πού θα μας βρει η επόμενη διαδρομή; | Your next adventure | where will the road take us next? |

## 4. Single Trip — /trips/{slug}/ (`trips/_trip/trip.js`, K labels)

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Hero | Ταξίδι · [Χώρα] | δυναμικός τίτλος | Trip · [Country] | dynamic trip title |
| Storytelling | Η εμπειρία | δυναμικός editorial τίτλος | The experience | dynamic editorial title |
| Highlights (upcoming) | Δραστηριότητες | όσα μας περιμένουν. | Highlights | what awaits us. |
| Highlights (completed) | Δραστηριότητες | όσα ζήσαμε. | Highlights | what we experienced. |
| Gallery (upcoming / preview) | Φωτογραφικό ημερολόγιο | μια πρώτη ματιά στον προορισμό. | Photo journal | a first glimpse of the destination. |
| Gallery (completed) | Φωτογραφικό ημερολόγιο | στιγμές μιας διαδρομής. | Photo journal | moments from the journey. |
| Essentials (μόνο όσο δέχεται συμμετοχές) | Πρακτικές πληροφορίες | όσα χρειάζεται να γνωρίζεις. | Practical information | everything you need to know. |
| Closing (upcoming) | Πρόσκληση συμμετοχής | η επόμενη διαδρομή μάς περιμένει. | Join us | our next journey awaits. |
| Closing (completed) | Νέοι ορίζοντες | η ιστορία συνεχίζεται. | New horizons | the story continues. |

Gallery με μόνο ενδεικτικές AI εικόνες: eyebrow «Φωτογραφικό ημερολόγιο», τίτλος «ενδεικτικές εικόνες.» (EN: illustrative images.), ώστε να μη δηλώνεται ως αυθεντικό υλικό.

## 5. Δράσεις — /events/

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Hero | Δράσεις | πέρα από την καθημερινότητα. | Events | beyond the everyday. |
| Upcoming | Επερχόμενες δράσεις | νέες αφορμές να βρεθούμε. | Upcoming events | new reasons to get together. |
| The Along Spirit | Η φιλοσοφία μας | δεν χρειάζεται να πας μακριά. | Our philosophy | you don't have to go far. |
| Completed | Προηγούμενες δράσεις | όμορφες στιγμές, κοινές αναμνήσεις. | Past events | beautiful moments, shared memories. |
| Closing | Μια ανοιχτή πρόσκληση | ας κάνουμε κάτι διαφορετικό. | An open invitation | let's do something different. |

Empty state (σταθερό): «κάτι όμορφο ετοιμάζεται.»

## 6. Single Event — /events/{slug}/ (ίδιο template, K labels για events)

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Hero | Δράση · [Τοποθεσία] | δυναμικός τίτλος | Event · [Location] | dynamic event title |
| Storytelling | Η εμπειρία | δυναμικός editorial τίτλος | The experience | dynamic editorial title |
| Highlights | Δραστηριότητες | η εμπειρία με μια ματιά. | Highlights | the experience at a glance. |
| Gallery | Φωτογραφικό ημερολόγιο | δυναμικός τίτλος gallery | Photo journal | dynamic gallery title |
| Essentials (upcoming) | Πρακτικές πληροφορίες | όσα χρειάζεται να γνωρίζεις. | Practical information | everything you need to know. |
| Essentials (completed) | Χρήσιμα στοιχεία | τα βασικά της δράσης. | Event details | the essentials. |
| Closing (upcoming) | Πρόσκληση συμμετοχής | η επόμενη στιγμή μάς περιμένει. | Join us | more moments await. |
| Closing (completed) | Νέες εμπειρίες | η επόμενη στιγμή μάς περιμένει. | More experiences | let's make new memories. |

Full Moon SUP Yoga Retreat (Φοινικούντα), τελικά ζεύγη:
Δράση · Φοινικούντα / Full Moon SUP Yoga Retreat · Η εμπειρία / στον ρυθμό της θάλασσας. (in rhythm with the sea.) · Δραστηριότητες / η εμπειρία με μια ματιά. (the experience at a glance.) · Φωτογραφικό ημερολόγιο / ανάμεσα στο φως και το νερό. (between light and water.) · Χρήσιμα στοιχεία / τα βασικά της δράσης. (the essentials.) · Νέες εμπειρίες / η επόμενη στιγμή μάς περιμένει. (let's make new memories.)

## 7. Μαζί — /together/

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Hero | Μαζί | ο κόσμος είναι πιο όμορφος όταν τον μοιραζόμαστε. | Together | the world is more beautiful when we share it. |
| Brand Story | Η ιστορία μας | όλα ξεκίνησαν από μια ιδέα. | Our story | it all started with an idea. |
| Manifesto | Οι αξίες μας | πιστεύουμε στη μαγεία της ανακάλυψης. | Our values | we believe in the magic of discovery. |
| Founder | Ο ιδρυτής | πίσω από κάθε διαδρομή. | The founder | behind every journey. |
| Συνεργάτες (κρυφή) | Οι άνθρωποί μας | — | Our people | — |
| Community | Η κοινότητά μας | δεν χρειάζεται να έχεις παρέα για να ξεκινήσεις. | Our community | you don't have to set off with friends. |
| Closing | Το επόμενο κεφάλαιο | η ιστορία μας γράφεται μαζί. | The next chapter | we write our story together. |

- Ρόλος founder: «Ιδρυτής & Διοργανωτής» / «Founder & Tour Leader» (`shared/together.js → team[].role`).
- Η ενότητα «Οι άνθρωποί μας» εμφανίζεται μόνο όταν υπάρχει δημοσιευμένο μέλος `kind: team | partner`.

## 8. Along Stories — /stories/

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Memory Wall | Along Stories | κάποιες στιγμές ταξιδεύουν για πάντα μαζί μας. | Along Stories | some moments travel with us forever. |
| Stories Collection | Το αρχείο μας | όσα ζήσαμε μαζί. | The collection | what we've shared. |
| Moments In Between | Μικρές αναμνήσεις | για όλα εκείνα που δεν χωρούν σε μια περιγραφή. | Little memories | for everything words can't capture. |
| Closing | Μια νέα αρχή | η επόμενη ιστορία μπορεί να είναι και δική σου. | A new beginning | the next story could be yours. |

Δυναμικές editorial κατηγορίες (`storyCategory` στα δεδομένα): Ταξιδιωτικό ημερολόγιο / Travel journal · Φωτογραφικό ημερολόγιο / Photo journal · Άνθρωποι & στιγμές / People & moments · Η πιο πρόσφατη ιστορία / Latest story (kicker του feature).

## 9. Επικοινωνία — /contact/

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Introduction | Επικοινωνία | κάθε διαδρομή ξεκινά με μια κουβέντα. | Contact | every journey begins with a conversation. |
| Contact Form | Το μήνυμά σου | θα χαρούμε να σε γνωρίσουμε. | Your message | we'd love to hear from you. |
| Contact Information | Τρόποι επικοινωνίας | πιο άμεσα, πιο προσωπικά. | Other ways to connect | a more personal approach. |
| FAQ Invitation | Χρήσιμες πληροφορίες | μήπως έχουμε ήδη την απάντηση; | Good to know | perhaps we already have the answer. |

## 9a. Συχνές ερωτήσεις — /faq/ (Stage 11.1)

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Introduction | Συχνές ερωτήσεις | πριν ξεκινήσουμε μαζί. | Frequently asked questions | before we set off together. |
| Questions & Answers | Οι απορίες σου | λίγο περισσότερη σιγουριά. | Your questions | a little more clarity. |
| Still Curious? | Είμαστε εδώ για σένα | κάποιες ερωτήσεις αξίζουν μια κουβέντα. | We're here for you | some questions deserve a conversation. |

- Supporting copy Q&A: «Από την πρώτη σκέψη μέχρι τη στιγμή της αναχώρησης.» CTA κλεισίματος: «Επικοινώνησε μαζί μας» → /contact/.
- Θεματικές κατηγορίες (`shared/faq.js → ALONG_FAQ_CATEGORIES`, label / short): Η εμπειρία του along. / Η εμπειρία · Προετοιμασία & πρακτικά / Πρακτικά · Ενδιαφέρον & συμμετοχή / Συμμετοχή. Γράμματα Α, Β, Γ με τη σειρά. Το EN θα χρειαστεί δικές του αποδόσεις στο English stage.
- Ερωτήσεις και απαντήσεις μένουν όπως εγκρίθηκαν. Τα inline links (`links`) δεν αλλάζουν λέξη.

## 9b. Όροι συμμετοχής — /participation-terms/ (Stage 11.2, προσχέδιο)

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Introduction | Χρήσιμες πληροφορίες | όροι συμμετοχής. | Useful information | participation terms. |
| Closing | Στη διάθεσή σου | θέλεις κάποια διευκρίνιση; | Here to help | need some clarification? |

- Supporting copy intro: «Η βάση για κάθε όμορφη εμπειρία είναι η αμοιβαία εμπιστοσύνη. Εδώ θα βρεις τις βασικές πληροφορίες και τους όρους που αφορούν τη συμμετοχή σου στα ταξίδια και τις δράσεις μας.»
- Supporting copy closing: «Αν υπάρχει κάτι που θα ήθελες να συζητήσουμε σχετικά με τη συμμετοχή σου, μη διστάσεις να επικοινωνήσεις μαζί μας. Θέλουμε κάθε νέα εμπειρία να ξεκινά με σαφήνεια και εμπιστοσύνη.» CTAs: «Επικοινώνησε μαζί μας» → /contact/, «Συχνές ερωτήσεις» → /faq/.
- Οι 15 ενότητες είναι **προσχέδιο** προς έγκριση από τον Κωνσταντίνο και νομικό έλεγχο (εκκρεμότητες: `docs/PARTICIPATION-TERMS-PENDING.md`). Δεν αλλάζει λέξη χωρίς έγκριση. Τα inline links (φόρμα, κανάλια επικοινωνίας, Πολιτική Απορρήτου) δεν προσθέτουν λέξεις.
- UI copy του Legal Template (όχι eyebrows): «Περιεχόμενα», «Κατάσταση», «Τελευταία ενημέρωση», «Ενότητες», «Ανάγνωση», «Εκτύπωση», «Προσχέδιο προς έγκριση» / «Ισχύουσα έκδοση», «Συμπληρώνεται κατά την έγκριση». EN: Contents, Status, Last updated, Sections, Reading time, Print, Draft for approval / Current version, Added on approval.
- Η πλήρης αγγλική μετάφραση (/en/participation-terms/) γίνεται μετά την έγκριση των τελικών ελληνικών όρων.

## 9c. Πολιτική απορρήτου — /privacy-policy/ (Stage 11.3, προσχέδιο)

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Introduction | Προστασία προσωπικών δεδομένων | πολιτική απορρήτου. | Data protection | privacy policy. |
| Closing | Στη διάθεσή σου | η εμπιστοσύνη ξεκινά με τη διαφάνεια. | Here to help | trust begins with transparency. |

- Supporting copy intro: «Η εμπιστοσύνη σου έχει σημασία για εμάς. Σεβόμαστε την ιδιωτικότητά σου και θέλουμε να γνωρίζεις με σαφήνεια πώς συλλέγουμε, χρησιμοποιούμε και προστατεύουμε τα προσωπικά σου δεδομένα.»
- Supporting copy closing: «Αν έχεις κάποια απορία σχετικά με την προστασία των προσωπικών σου δεδομένων ή επιθυμείς να ασκήσεις κάποιο από τα δικαιώματά σου, μπορείς να επικοινωνήσεις μαζί μας.» CTA: «Επικοινώνησε μαζί μας» → /contact/.
- Οι 17 ενότητες είναι **προσχέδιο** προς έγκριση και τεχνική/νομική επαλήθευση (εκκρεμότητες: `docs/PRIVACY-POLICY-PENDING.md`). Δεν αλλάζει λέξη χωρίς έγκριση.
- Σημάνσεις «Εκκρεμότητα» μέσα στο κείμενο (`p.lg-pending`): επιτρέπονται στο preview, είναι launch blockers. EN label: Pending.
- «Νομική βάση:» (`p.lg-basis`) κάτω από κάθε σκοπό. EN: Legal basis:
- Ενημέρωση φόρμας επικοινωνίας (πριν το submit, χωρίς checkbox): «Χρησιμοποιούμε τα στοιχεία σου για να απαντήσουμε στο αίτημά σου και να επικοινωνήσουμε μαζί σου σχετικά με αυτό. Περισσότερες πληροφορίες θα βρεις στην Πολιτική Απορρήτου.» Το «Πολιτική Απορρήτου» είναι link → /privacy-policy/.
- Η πλήρης αγγλική μετάφραση (/en/privacy-policy/) γίνεται μετά την τελική έγκριση του ελληνικού κειμένου.

## 9d. Σελίδα 404 — /404.html (Stage 11.5)

| Ενότητα | Eyebrow EL | Τίτλος EL | Eyebrow EN | Τίτλος EN |
|---|---|---|---|---|
| Not found | Εκτός διαδρομής | πήραμε λάθος στροφή. | Off the path | we took a wrong turn. |

- Supporting copy: «Η σελίδα που αναζητάς δεν υπάρχει ή έχει μετακινηθεί. Ας επιστρέψουμε μαζί στη διαδρομή.» EN: «The page you're looking for doesn't exist or has moved. Let's find our way back together.»
- CTAs: «Επιστροφή στην αρχική» → / (EN Back to home), tline «Δες τα ταξίδια» → /trips/ (EN See the trips). Meta λεζάντα σχεδίου: «Σφάλμα 404» (EN Error 404).

## 10. Σελίδες footer

Όλα τα συμφωνημένα links του footer οδηγούν πλέον σε πραγματικές σελίδες (Συχνές ερωτήσεις, Όροι συμμετοχής, Πολιτική απορρήτου). Δεν προστίθεται προς το παρόν link «Πολιτική Cookies».

## 11. Δυναμικοί κανόνες Single Experience (trip & event)

- **Hero eyebrow**: `[Ταξίδι|Δράση] · [place]`. Όταν ο τίτλος (`pageTitle || title`) περιέχει ήδη το `place` (σύγκριση χωρίς τόνους και πεζά), το place παραλείπεται: «Ταξίδι» / σλοβενία., «Ταξίδι» / μαρόκο., αλλά «Ταξίδι · Ιταλία» / δολομίτες – βενετία. Ο ίδιος κανόνας ισχύει στα αγγλικά (Trip / Event).
- **Lifecycle**: Highlights, Gallery, Essentials και Closing αλλάζουν τίτλο ή eyebrow ανάλογα με την κατάσταση (upcoming ↔ completed) από τα K labels του template. Οι κανόνες εμφάνισης ενοτήτων δεν αλλάζουν.
- **Overrides ανά εμπειρία** (`experiences.js → sections.{hero|journey|highlights|moments|final}.{eyebrow,title,previewTitle,copy,cta}`): χρησιμοποιούνται μόνο όταν το λεκτικό πρέπει να διαφέρει από το default. Ένα eyebrow override ισχύει σε όλες τις καταστάσεις, γι' αυτό τα lifecycle eyebrows (π.χ. Closing) μένουν στα defaults.
- **Cinematic sections** (`sequence.eyebrow`, `sequence.title`): ελεύθερα ανά εμπειρία, με τους ίδιους γλωσσικούς κανόνες.
- Οι εξατομικευμένοι editorial τίτλοι (journeyTitle, recap.title, storyTitle) μένουν όπως γράφτηκαν.
- **SEO description** (Stage 12.5): `metaDescription` ανά εμπειρία, μεταφράσιμο (`i18n.en.metaDescription`). Περιεχόμενο της εμπειρίας + ημερομηνία ή εποχή + «Prototype» / «Prototype preview» όσο είναι preview. WordPress: το description πεδίο του SEO plugin ανά γλώσσα.

## 12. Μελλοντικές ενότητες & WordPress

- Κάθε νέα ενότητα παίρνει ζεύγος eyebrow/τίτλου με τους κανόνες της §1 και καταγράφεται εδώ πριν την υλοποίηση.
- WordPress: eyebrow και τίτλος είναι απλά text fields ανά ενότητα (ACF ή block attributes), ένα ζεύγος ανά γλώσσα (WPML/Polylang). Το uppercase και οι τελείες είναι μόνο CSS/markup, ποτέ μέρος του κειμένου. Ο editor γράφει τον τίτλο χωρίς τελική τελεία ή με «.», και το template τη μετατρέπει σε `b-dot`.
- Τα defaults των templates (K labels στο `trip.js`) γίνονται translatable strings (`__()` / `_x()` με context «eyebrow»). Δεν δημιουργείται δεύτερη πηγή δεδομένων.
- Status tags (Επερχόμενο, Ολοκληρώθηκε, Preview) δεν είναι eyebrows και ακολουθούν το UI copy.
