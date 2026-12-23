# along. — Frontend Reference

Stage 13 · 2026-12-23. Η τεχνική αναφορά του εγκεκριμένου frontend, βάση για την αρχιτεκτονική WordPress και για τη σύγκριση του μελλοντικού staging με το σημερινό site.

Ενδείξεις κατάστασης: [BRAND-GUIDELINES](BRAND-GUIDELINES.md). Οπτικό σύστημα και motion: [DESIGN-SYSTEM](DESIGN-SYSTEM.md). Αν δεν σημειώνεται κάτι άλλο, ό,τι ακολουθεί είναι **Approved · Implemented**. Το έγγραφο **δεν** σχεδιάζει πεδία, CPT ή plugins του WordPress. Εγκρίθηκε από τον Michalis στις 2026-12-23 ως βάση για το Stage 14.

---

## 1. Baseline

| | |
|---|---|
| **Τελικό baseline** | Git tag `frontend-final-v1.0` · commit `eecc9a351a1debbab6d1994afa6662b245972639` (2026-12-23) |
| Κατάσταση | **Frontend freeze.** Το Netlify είναι αποκλειστικά design reference για το WordPress Integration |
| Design reference | https://along-travel.netlify.app/ |
| WordPress staging | https://staging.along.gr/ |
| Production | https://along.gr/ (δεν έχει αλλάξει) |
| Τεχνολογία | Στατικό HTML, CSS με custom properties, vanilla JS. Χωρίς framework, βιβλιοθήκη ή build στο deploy |

Το tag διαφέρει από το `58d1223` μόνο στα έγγραφα και στη διόρθωση του language switcher (C1). Τα commits μετά το tag αφορούν μόνο έγγραφα.

### 1.1 Δομή repository

```
index.html, b.css, b.js        αρχική και κέλυφος (header, menu, footer)
trips/                         archive · _trip/ = template κάθε ταξιδιού και δράσης
events/                        archive · _event/ = HTML κέλυφος, ίδιο JS/CSS με το _trip/
together/ stories/ contact/ faq/ participation-terms/ privacy-policy/
en/                            αγγλικές σελίδες, παράγονται από τα tools/i18n
404.html, en/404.html
shared/                        tokens, engine, δεδομένα, i18n, νομικά, χάρτης, fonts, brand, media
tools/                         builders (i18n, FAQ, χάρτης, media). Δεν τρέχουν στο deploy
docs/                          τεκμηρίωση
netlify.toml, robots.txt
```

### 1.2 Σελίδες και ζεύγη URL

| Σελίδα | Ελληνικά | English |
|---|---|---|
| Αρχική | `/` | `/en/` |
| Ταξίδια | `/trips/` | `/en/trips/` |
| Single ταξίδι | `/trips/{slug}/` | `/en/trips/{slug}/` |
| Δράσεις | `/events/` | `/en/events/` |
| Single δράση | `/events/{slug}/` | `/en/events/{slug}/` |
| Μαζί | `/together/` | `/en/together/` |
| Along Stories | `/stories/` | `/en/stories/` |
| Επικοινωνία | `/contact/` | `/en/contact/` |
| Συχνές ερωτήσεις | `/faq/` | `/en/faq/` |
| Όροι συμμετοχής | `/participation-terms/` | `/en/participation-terms/` |
| Πολιτική απορρήτου | `/privacy-policy/` | `/en/privacy-policy/` |
| 404 | κάθε άγνωστο URL | κάθε άγνωστο `/en/…` |

Σημερινά slugs: `dolomites-venice-2027`, `slovenia`, `morocco` (ταξίδια), `foinikounta` (δράση). Slugs στα αγγλικά και **ίδια** στις δύο γλώσσες.

### 1.3 CSS και JavaScript

Σειρά φόρτωσης CSS: `shared/base.css` → `b.css` → CSS σελίδας. Τα `/events/` και `/together/` φορτώνουν ενδιάμεσα και το `trips/trips.css`.

| Αρχείο | Ρόλος |
|---|---|
| `shared/experiences.js` | `ALONG_EXPERIENCES`, η μία πηγή ταξιδιών και δράσεων |
| `shared/along-data.js` | `AlongData`: lifecycle, ημερομηνίες, επιλογές, URLs επικοινωνίας, αγγλική προβολή |
| `shared/i18n.js` | `AlongI18n`: γλώσσα από το URL, switcher, UI strings |
| `shared/engine.js` | `Along`: σκηνές, reveals, video, header, menu |
| `shared/faq.js` | `ALONG_FAQ`, `ALONG_FAQ_CATEGORIES` |
| `shared/together.js` | `ALONG_TOGETHER.team[]` |
| `shared/stories-page.js` | `ALONG_STORIES_PAGE`: editorial επιλογές του `/stories/` |
| `shared/world.js` | Χαρτογραφία (Natural Earth, Equal Earth), παράγεται, δεν γράφεται με το χέρι |
| `shared/legal.js` | TOC και scrollspy νομικών |
| `b.js` | Αρχική, footer, preview links. Καλεί το `Along.start()` |
| `trips/trips.js`, `events/events.js`, `stories/stories.js`, `together/together.js`, `contact/contact.js`, `faq/faq.js` | Σελίδες |
| `faq/faq-render.js` | Κοινός renderer για build και browser |
| `trips/_trip/trip-head.js`, `trip.js` | Head και σώμα των single σελίδων |

Εξαρτήσεις σειράς: δεδομένα → `along-data` → (page script ή `i18n` → `engine` → page script) → `b.js`. Στις single σελίδες το `trip.js` κάνει render πριν από το engine και το `motion()` τρέχει μετά.

**Εξωτερικές εξαρτήσεις runtime: καμία.** Χωρίς CDN, analytics, cookies ή embeds. Εξωτερικά μόνο links (Instagram, credit, dpa.gr).

### 1.4 Media

| Φάκελος `shared/media/` | Περιεχόμενο |
|---|---|
| `video/` | Brand film και poster |
| `brand/` | Hero φωτογραφία αρχικής |
| `slovenia/`, `morocco/`, `tenerife/` | Αυθεντικό υλικό ταξιδιών |
| `dolomites-venice/` | Εικόνες προορισμού |
| `foinikounta/` | Προσωρινό AI υλικό και φωτογραφία με πίστωση |
| `events/`, `together/`, `contact/`, `stories/` | Υλικό σελίδων |
| ρίζα | Παλιά placeholders, λίγα ακόμη σε χρήση |

Σύμβαση: στα δεδομένα το path γράφεται χωρίς κατάληξη (`slovenia/bled-island`) και γίνεται `-800.webp`, `-1600.webp` και, για ορισμένα hero, `-2400.webp`. Video: `όνομα.mp4` με poster `όνομα.webp`. Προέλευση: [MEDIA-REGISTER](MEDIA-REGISTER.md).

### 1.5 Netlify routing

| Κανόνας | Κωδικός |
|---|---|
| `/trips/*` → `trips/_trip/index.html` | 200 (rewrite) |
| `/events/*` → `events/_event/index.html` | 200 |
| `/en/trips/*`, `/en/events/*` → αγγλικά κελύφη | 200 |
| `/en/*` → `en/404.html` | 404 |
| Άγνωστο ελληνικό URL → `404.html` | 404 |
| `/taxidia/*` → `/trips/:splat`, `/draseis/*` → `/events/:splat` | 301 |
| `/b`, `/b/*`, `/design-lab/*` → `/` | 301 |
| Header `X-Robots-Tag: noindex, nofollow` σε όλα | |

Υπάρχοντα αρχεία κερδίζουν τα rewrites. Τα 301 `/b` και `/design-lab` αφορούν μόνο το preview.

### 1.6 SEO metadata

| Στοιχείο | Σήμερα |
|---|---|
| `title`, `description` | Σε κάθε σελίδα και γλώσσα. Single: από `metaDescription` μέσω JS |
| `canonical` | Σε όλες εκτός 404. Origin του Netlify |
| `hreflang` | `el`, `en`, `x-default` = ελληνικά, αμοιβαία. Στα single μόνο όταν υπάρχει μετάφραση |
| Open Graph, Twitter | Κοινή εικόνα 1200×630, `og:locale` `el_GR` / `en_GB` |
| `robots` | `noindex, nofollow` παντού (meta, header, `robots.txt` Disallow) |
| JSON-LD, sitemap | Δεν υπάρχουν. **Pending** |

Το origin είναι γραμμένο στα HTML, στα build scripts και στο `trip-head.js`: αλλάζει στο launch.

### 1.7 Accessibility foundations

Skip link, landmarks, ένα `h1`, `aria-labelledby` ανά ενότητα, ορατό focus, πλήρες πληκτρολόγιο σε menu, accordions, lightbox και χάρτη (λίστα), `prefers-reduced-motion`, live regions σε φίλτρα και φόρμα, targets τουλάχιστον 40–48px στα κύρια στοιχεία. Αναλυτικός έλεγχος WCAG: **Pending** (Final QA).

---

## 2. Experience System

Πηγή: `shared/experiences.js`. Τα τέσσερα σημερινά records είναι τρία ταξίδια και μία δράση. Αναλυτικές σημειώσεις σύνταξης: [TRIPS-DATA-MODEL](TRIPS-DATA-MODEL.md), [TRIP-PAGE-SCHEMA](TRIP-PAGE-SCHEMA.md), [EVENT-PAGE-SCHEMA](EVENT-PAGE-SCHEMA.md).

### 2.1 Ταυτότητα

| `id` | `slug` | `type` |
|---|---|---|
| `dolomites-venetia-2027` | `dolomites-venice-2027` | trip |
| `slovenia` | `slovenia` | trip |
| `maroko` | `morocco` | trip |
| `foinikounta` | `foinikounta` | event |

**`id` και `slug` δεν ταυτίζονται.** Το `slug` χρησιμοποιείται σε URLs, στη φόρμα και στην εύρεση (`bySlug`). Το `id` χρησιμοποιείται σε αναφορές του `stories-page.js` (`exp`) και στην αποφυγή διπλών στην αρχική.

### 2.2 Lifecycle

Το «σήμερα» υπολογίζεται στη `timezone` της εμπειρίας (προεπιλογή `Europe/Athens`).

| Συνθήκη | Κατάσταση | Ετικέτα EL | EN |
|---|---|---|---|
| υπάρχει `statusOverride` | η τιμή του | | |
| `start` > σήμερα | `upcoming` | Επερχόμενο / Επερχόμενη | Upcoming |
| `end` (ή `start`) < σήμερα | `completed` | Ολοκληρώθηκε | Completed |
| αλλιώς | `ongoing` | Σε εξέλιξη | Happening now |
| μόνο με override | `postponed` | Αναβλήθηκε | Postponed |
| μόνο με override | `cancelled` | Ακυρώθηκε | Cancelled |

Και οι πέντε καταστάσεις υποστηρίζονται από τον κώδικα. Σήμερα κανένα record δεν έχει override. Το URL δεν αλλάζει ποτέ με την κατάσταση.

**Διαθεσιμότητα** (`availability`, ανεξάρτητη από τον χρόνο, `null` = δεν εμφανίζεται):

| Τιμή | EL | EN |
|---|---|---|
| `open` | Διαθέσιμες θέσεις | Places available |
| `few` | Λίγες διαθέσιμες θέσεις | Only a few places left |
| `waitlist` | Λίστα αναμονής | Waiting list |
| `full` | Ολοκληρώθηκαν οι θέσεις | Fully booked |

**Συμμετοχή:**
- `interestOpen`: `interest !== false` και κατάσταση `upcoming` ή `postponed`. Ελέγχει το CTA της single σελίδας.
- `acceptsRequests`: `publish`, `interest !== false`, όχι `full`, **μόνο** `upcoming`. Ελέγχει τη φόρμα.

### 2.3 Ημερομηνίες και ταξινόμηση

| Μορφή | Παράδειγμα EL | EN |
|---|---|---|
| Ίδιος μήνας | 3–8 Ιουνίου 2027 | 3–8 June 2027 |
| Δύο μήνες | 28 Απριλίου – 2 Μαΐου 2026 | 28 April – 2 May 2026 |
| Δύο έτη | πλήρεις ημερομηνίες και στα δύο άκρα | ίδια |
| Μήνας | Απρίλιος – Μάιος 2026 | April – May 2026 |
| Διάρκεια | 6 ημέρες, με τις δύο άκρες μέσα | 6 days |
| Ώρες | Διάρκεια σε ώρες μόνο σε μονοήμερη με `startTime` και `endTime` | |

Η διάρκεια **υπολογίζεται**, δεν γράφεται. Επερχόμενα: αύξουσα `start`. Ολοκληρωμένα: φθίνουσα `end`.

### 2.4 Πίνακας πεδίων

Στήλη Υ/Π: **Υ** = χρειάζεται για σωστή εμφάνιση, **Π** = προαιρετικό. Στήλη Κ/Μ: **Κ** = κοινό στις δύο γλώσσες, **Μ** = μεταφράσιμο (`i18n.en`). «Όλες» = αρχική, archives, single, Stories, φόρμα, ανάλογα με το lifecycle.

| Field name | Data type | Purpose | Υ/Π | Κ/Μ | Pages & sections |
|---|---|---|---|---|---|
| `id` | string | Εσωτερικό αναγνωριστικό | Υ | Κ | Αρχική Stories, `stories-page.js` |
| `type` | `trip` / `event` | Είδος | Υ | Κ | Όλες |
| `status` | `publish` / άλλο | Δημοσίευση | Υ | Κ | Όλες |
| `page` | boolean | Υπάρχει single σελίδα | Υ | Κ | Όλα τα links, single |
| `slug` | string | URL και παράμετρος φόρμας | Υ | Κ | Routing, φόρμα |
| `url` | string | Ελληνικό path, το αγγλικό προκύπτει | Υ | Κ | Όλα τα links |
| `title` | string | Όνομα. Χωρίς αγγλικό τίτλο δεν εμφανίζεται στα αγγλικά | Υ | Μ | Όλες |
| `subtitle` | string | Δεύτερο όνομα | Π | Μ | Αρχείο Δράσεων |
| `pageTitle` | string | Επίσημο όνομα στη single, κρατά κεφαλαία | Π | Μ | Single hero, `title` |
| `place` | string | Χώρα ή τόπος | Υ | Μ | Κάρτες, eyebrow, Stories, φόρμα |
| `region` | string | Περιοχή | Π | Μ | Archives, single, Stories |
| `locationLabel` | string | Πλήρης γραμμή τοποθεσίας | Π | Μ | Single |
| `start` | `YYYY-MM-DD` | Έναρξη | Υ | Κ | Παντού, lifecycle |
| `end` | `YYYY-MM-DD` | Λήξη, κενό = μονοήμερη | Π | Κ | Παντού, lifecycle |
| `timezone` | IANA string | Ζώνη για το «σήμερα» | Π | Κ | Lifecycle |
| `startTime`, `endTime` | `HH:MM` / null | Ώρες | Π | Κ | Δράσεις, single |
| `timeNote` | string | Ώρες σε κείμενο, υπερισχύει | Π | Μ | Single πρακτικά |
| `locations[]` | array {`name`, `lat`, `lon`, `precision`} | Σημεία | Υ για χάρτη | `name` Μ, λοιπά Κ | Χάρτης, viewfinder, κάρτες |
| `meetingPoint` | object {`name`, `note`, `lat`, `lon`} | Σημείο συνάντησης | Π | κείμενα Μ | Single πρακτικά |
| `availability` | enum / null | Θέσεις | Π | Κ | Archives, χάρτης, single, φόρμα |
| `statusOverride` | enum / null | Χειροκίνητη κατάσταση | Π | Κ | Lifecycle |
| `interest` | boolean | Δέχεται ενδιαφέρον | Π, προεπιλογή ναι | Κ | Single CTA, φόρμα |
| `metaDescription` | string | SEO description | Υ | Μ | Single head |
| `summary` | string | Σύντομη περιγραφή | Υ | Μ | Αρχική, archives, single, Stories fallback |
| `heroCopy` | string | Κείμενο hero | Π | Μ | Single hero |
| `destinationText[]` | string[] | Περιγραφή προορισμού | Π | Μ | Single εμπειρία, fallback |
| `journeyTitle` | string | Τίτλος εμπειρίας | Π | Μ | Single εμπειρία |
| `journeyText[]` | string[] | Κείμενο εμπειρίας | Π | Μ | Single εμπειρία |
| `highlights[]` | array {`kind`, `title`, `text`, `media`} | Δραστηριότητες. `kind: "destination"` κρύβεται μετά το τέλος | Π | κείμενα Μ | Single postcards, Memory Wall |
| `highlights[].media` | object {`src` ή `video`, `alt`, `source`, `credit`} | Υλικό κάρτας | Π | `alt`, `credit` Μ | Single |
| `partners[]` | array {`name`, `role`} | Συνεργάτες | Π | Μ | Single δράση, αρχείο Δράσεων |
| `sections` | object ανά ενότητα {`eyebrow`, `title`, `previewTitle`, `copy`, `cta`} | Ειδικά λεκτικά αντί των προεπιλογών | Π | Μ | Single: `hero`, `journey`, `highlights`, `moments`, `final` |
| `mediaKind` | `trip` / `event` / `destination` | Είδος υλικού, δίνει ετικέτα | Υ | Κ | Single, archives, Stories |
| `image` | path | Κύρια εικόνα | Υ | Κ | Όλες |
| `imageAlt` | string | Εναλλακτικό κείμενο | Π | Μ | **Δεν διαβάζεται σήμερα** |
| `imageCredit` | string | Πίστωση κύριας εικόνας | Π | Μ | Αρχείο Δράσεων, Stories |
| `hero` | object {`image`, `portrait`, `video`, `alt`, `source`, `credit`, `widths`} | Hero | Υ για single | `alt`, `credit` Μ | Single, preload, αρχική fallback |
| `journeyMedia[]` | array {`src`, `ratio`, `alt`, `source`} | Έως 2 εικόνες εμπειρίας | Π | `alt` Μ | Single |
| `destinationGallery[]` | array {`src`, `ratio`, `alt`} | Εικόνες προορισμού πριν το ταξίδι | Π | `alt` Μ | Single gallery |
| `gallery[]` | array {`src` ή `video`, `ratio`, `alt`} | Αυθεντικό υλικό, προηγείται όλων | Π | `alt` Μ | Single gallery, Stories |
| `illustrativeGallery[]` | array {`src`, `ratio`, `alt`, `source`} | Προσωρινό ενδεικτικό υλικό | Π | `alt` Μ | Single gallery |
| `closeImage`, `closeSource` | path, object {`source`, `credit`} | Εικόνα κλεισίματος και ένδειξη | Π | `credit` Μ | Single τέλος |
| `homeNext[]` | array {`src`, `alt`, `cap`} (2) | Δίπτυχο επόμενου ταξιδιού | Π | `alt`, `cap` Μ | Αρχική |
| `practical` | object / null | Πρακτικά, `null` κρύβει την ενότητα | Π | κείμενα Μ | Single |
| `practical.price` | string / null | Τιμή, `null` = «Σύντομα» στην αρχική | Π | Μ | Αρχική, single |
| `practical.included[]`, `excluded[]`, `requirements[]`, `equipment[]` | string[] | Λίστες | Π | Μ | Single |
| `practical.notes`, `difficulty`, `participation` | string / null | Σημειώσεις, δυσκολία, συμμετοχή | Π | Μ | Single |
| `recap` | object {`title`, `text[]`} / null | Απολογισμός, αντικαθιστά την εμπειρία μετά το τέλος | Π | Μ | Single, αρχείο Δράσεων |
| `storyCategory` | string | Κατηγορία ιστορίας | Π | Μ | Αρχική, αρχείο Ταξιδιών, Stories |
| `storyTitle` | string | Τίτλος ιστορίας, fallback `title` | Π | Μ | Αρχική, Stories, single fallback |
| `storyExcerpt` | string | Απόσπασμα, fallback `summary` | Π | Μ | Αρχική, Stories |
| `storyImage` | path | Εικόνα ιστορίας, fallback `image` | Π | Κ | Αρχική, αρχείο Ταξιδιών, Stories |
| `storyImageSource` | `demo` | Σημαίνει μη αυθεντική εικόνα | Π | Κ | Stories |
| `storyMoments[]` | path[] | Επιλεγμένες στιγμές | Π | Κ | Light Table |
| `sequence` | object / null | Scroll sequence, σήμερα πάντα κενό | Π | κείμενα Μ | Single |
| `i18n.en` | object | Αγγλικές τιμές με ίδιο σχήμα | Π | Μ | Όλες οι `/en/` |

Ο κώδικας διαβάζει επίσης `imageSource` και `storyImageCredit`, που δεν υπάρχουν σήμερα σε κανένα record. Στο `i18n.en` τα objects συγχωνεύονται ανά κλειδί και οι πίνακες **ανά θέση**: ίδια σειρά στις δύο γλώσσες.

---

## 3. Κοινά δεδομένα εκτός εμπειριών

| Πηγή | Πεδία |
|---|---|
| `ALONG_FAQ[]` (10 ερωτήσεις) | `id`, `question`, `answer`, `order`, `showOnHomepage`, `status`, `category`, `categoryOrder`, `links[]`, `i18n.en` |
| `ALONG_FAQ_CATEGORIES[]` (3) | `id`, `label`, `short`, `order`, `i18n.en` |
| `ALONG_TOGETHER.team[]` | `id`, `status`, `order`, `kind`, `name`, `role`, `quote`, `portrait`, `i18n.en` · [TOGETHER-PAGE-SCHEMA](TOGETHER-PAGE-SCHEMA.md) |
| `ALONG_STORIES_PAGE` | `hero.media[]`, `moments.media[]`, `moments.extra[]`, `demoPool[]`, `nextFallback`, `previewSamples[]` |

---

## 4. Automatic Content Distribution

> **Μία εμπειρία καταχωρίζεται μία φορά.** Όλες οι παρακάτω εμφανίσεις είναι προβολές της ίδιας εγγραφής. Δεν υπάρχει και δεν δημιουργείται ξεχωριστή εγγραφή Story για κάθε ολοκληρωμένο ταξίδι ή δράση.

| Σημείο | Επιλογή | Ταξινόμηση | Όρια και κενή κατάσταση |
|---|---|---|---|
| **Homepage · Next Journey** | Δημοσιευμένο ταξίδι με `start` ≥ σήμερα, όχι cancelled ή completed | Πλησιέστερη έναρξη | 1. Κενό: «κάτι όμορφο ετοιμάζεται.» |
| **Homepage · Trips & Events** | Πλήθος ανά τύπο με `start` ≥ σήμερα, όχι cancelled ή postponed | Πρώτος μήνας | Κενό: ανακοίνωση ανά τύπο |
| **Homepage · Along Stories** | Τελευταίο και προτελευταίο ολοκληρωμένο ταξίδι, τελευταία ολοκληρωμένη δράση. Τα κενά γεμίζουν χωρίς διπλά | `end` φθίνουσα | 3, 2, 1. Στο 0 κρύβεται |
| **Trips · επερχόμενα** | upcoming, ongoing, postponed | `start` αύξουσα | 1 feature · 2 κάρτες · 3+ feature και λίστα ανά 4 |
| **Trips · προηγούμενα** | completed | `end` φθίνουσα | Ανά 6, έτος όταν >1. Στο 0 κρύβεται |
| **Events · επερχόμενες** | Ίδιοι κανόνες, `event` | `start` αύξουσα | 1 · 2 · 3+ rail με «Δες όλες» |
| **Events · προηγούμενες** | completed | `end` φθίνουσα | 7 αρχικά (1 + 6), μετά ανά 6, έτος όταν >1 |
| **Single pages** | `slug`, σωστός `type`, `page: true`, `publish` | | Αλλιώς «δεν βρέθηκε» |
| **Stories Archive** | Όλα τα completed, και οι δύο τύποι | `end` φθίνουσα | 5 αρχικά, μετά ανά 4. Φίλτρα τύπου και έτους |
| **Stories · Next Story** | Πλησιέστερη επερχόμενη εμπειρία οποιουδήποτε τύπου | `start` | Fallback εικόνα με ένδειξη |
| **Interactive Map** | **Μόνο ταξίδια**, επερχόμενα και ολοκληρωμένα με συντεταγμένες | Ανά έτος. Αρχικό το έτος του επόμενου ταξιδιού | Ένα pin ανά τόπο, μετρητής για πολλά |
| **Contact · επιλογή** | `requestable(type)` | `start` αύξουσα | Πάντα και «μελλοντικά ταξίδια / δράσεις» |

**Memory Wall:** πρώτα `hero.media`. Αν είναι κενό, αυτόματα από αυθεντικά highlights και galleries. **Light Table:** `storyMoments` → αυτόματη συμπλήρωση έως 6 → προσθήκες `moments.extra`. Οι εγγραφές Τενερίφης εκεί είναι **προσωρινές**, χωρίς ταξίδι, link ή φίλτρο. Κανόνες: [ALONG-STORIES-RULES](ALONG-STORIES-RULES.md).

**Context-aware CTAs:**

| Θέση | Προορισμός |
|---|---|
| Header, γενικές σελίδες | `/contact/?type=trip` |
| Header, Δράσεις | `/contact/?type=event` |
| Header, single ανοιχτή | `/contact/?type=…&experience={slug}` |
| Header και τέλος, single κλειστή | `/trips/#upcoming` ή `/events/#upcoming` |
| Header, Επικοινωνία | `#form`, ανοίγει το «ταξίδι» |
| Κάρτα επόμενου ταξιδιού | Με το `slug` του |
| Κενή κατάσταση Ταξιδιών | `?type=trip&experience=future` |

---

## 5. Bilingual Architecture

- **Γλώσσα μόνο από το URL.** Ελληνικά στη ρίζα, αγγλικά στο `/en/`. Καμία ανίχνευση browser ή τοποθεσίας, καμία αυτόματη ανακατεύθυνση.
- **Κοινά:** ids, slugs, media, ημερομηνίες, συντεταγμένες, κατάσταση, layout, CSS, JS. **Μεταφράσιμα:** όσα έχουν Μ στο §2.4, UI strings, στατικά κείμενα, alt.
- **Διαθεσιμότητα μετάφρασης:** εμπειρία χωρίς `i18n.en.title` και ερώτηση χωρίς αγγλικό `question` **λείπουν** από τα αγγλικά. Ποτέ ελληνικό fallback.
- **Switcher:** ίδια σελίδα, ίδιο slug, ίδιο query string. Αν δεν υπάρχει μετάφραση, η επιλογή μένει ορατή και ανενεργή. Στο 404 οδηγεί στην αρχική της άλλης γλώσσας.
- **Contact context:** το `type` και το `experience` διατηρούνται στην αλλαγή γλώσσας, και όταν ο επισκέπτης αλλάζει επιλογή στη φόρμα. Τα πεδία της φόρμας **δεν** μεταφέρονται.
- **Ημερομηνίες:** ίδιοι κανόνες, μήνες ανά γλώσσα, en-GB μορφή.
- **Canonical, hreflang:** §1.6.
- **FAQ:** ίδια ids, κατηγορίες και σειρά. Η ίδια διατύπωση παντού.
- **Παραγωγή αγγλικών σελίδων:** `tools/i18n/build-home-en.mjs` και `build-pages-en.mjs` από τα ελληνικά templates. Έλεγχος δεδομένων: `node tools/i18n/check-data.mjs`. Σήμερα 4/4 εμπειρίες πλήρεις.
- **Εξαίρεση layout:** η σκηνή «σένα» έχει 4 γράμματα και εικόνες, η «you» 3.

---

## 6. Contact & Conversion

### 6.1 Πεδία

| Πεδίο | Τύπος | Υποχρεωτικό | Κανόνας |
|---|---|---|---|
| `reason` | radio `general` / `trip` / `event` | Ναι | Προεπιλογή `general` |
| `experience` | radio, δυναμική λίστα | Για trip / event | `slug` ή `future-trips` / `future-events` |
| `people` | radio 1, 2, 3, 4, 5+ | Όχι | Μόνο για trip / event |
| `name` | text, έως 120 | Ναι | Τουλάχιστον 2 χαρακτήρες |
| `email` | email, έως 160 | Ναι | Έλεγχος μορφής |
| `phone` | tel, έως 24 | Όχι | 7–15 ψηφία αν συμπληρωθεί |
| `message` | textarea, έως 3000 | Μόνο για `general` | Τουλάχιστον 2 χαρακτήρες |
| `website` | honeypot | | Πρέπει να μείνει κενό |

### 6.2 Λογική

- **Conditional:** «ταξίδι» ή «δράση» ανοίγει επιλογή εμπειρίας και άτομα, κάνει το μήνυμα προαιρετικό και δείχνει ότι δεν πρόκειται για κράτηση.
- **Validation:** στο blur και στο submit. Σύνοψη σφαλμάτων με links και focus στο πρώτο.
- **Preselection:** `?type=trip|event&experience={slug}`. Έγκυρη εμπειρία: επιλεγμένη, με εισιτήριο τίτλου και ημερομηνιών.
- **Μη διαθέσιμη εμπειρία:** ειδοποίηση με τον λόγο (ολοκληρωμένη, σε εξέλιξη, ακυρωμένη, σε αναβολή, πλήρης, άγνωστη) και δύο διέξοδοι: άλλες επιλογές ή γενική επικοινωνία.
- **Privacy:** ενημέρωση πριν από την αποστολή, link στην Πολιτική, χωρίς checkbox. Καμία τιμή δεν γράφεται σε URL, cookie ή localStorage.
- **Θέμα μηνύματος:** παράγεται αυτόματα από λόγο και εμπειρία.
- **Preview:** τίποτα δεν στέλνεται. Το αποτέλεσμα γράφει καθαρά «Demo · Το μήνυμα δεν στάλθηκε».
- **Σημείο σύνδεσης:** `AlongContact.setTransport(fn)`. **Pending** για WordPress: πραγματική αποστολή, server validation, nonce, spam protection, επιβεβαίωση, διατήρηση δεδομένων.

### 6.3 QA παράμετροι

| Παράμετρος | Σελίδες |
|---|---|
| `?asof=YYYY-MM-DD` | Δράσεις, single, Επικοινωνία |
| `?up=N`, `?done=N` | Δράσεις |
| `?preview=0..3`, `many` | Stories |
| `?demo=error` | Επικοινωνία |

---

## 7. WordPress Migration Acceptance Criteria

Σύγκριση του staging με το εγκεκριμένο Netlify, και στις δύο γλώσσες, στα 1440×900, 768×1024 και 390×844. Ένα σημείο περνά μόνο αν ελεγχθεί, όχι αν υποτεθεί.

**Visual**
- [ ] Tokens, Manrope και βάρη ίδια, χωρίς παρεμβολή CSS του theme ή plugin.
- [ ] Τίτλοι με ίδιες αλλαγές γραμμής, tracking και τελείες.
- [ ] Global Header Rule στις τέσσερις καταστάσεις (αρχική / scroll × ανοιχτό / σκούρο).
- [ ] Crops, overlays και grading ίδια. Οι ενδείξεις υλικού στη θέση τους.
- [ ] Κάθε template κρατά τη δική του σύνθεση ([DESIGN-SYSTEM §5](DESIGN-SYSTEM.md#5-page-templates)).

**Responsive**
- [ ] Συνθέσεις σωστές στα 899/900 και στα ενδιάμεσα όρια.
- [ ] Κανένα οριζόντιο overflow. Μακριές ελληνικές λέξεις χωρούν.
- [ ] Κάθετο film και `hero.portrait` σε portrait.

**Motion**
- [ ] Κάθε σκηνή του [DESIGN-SYSTEM §4.2](DESIGN-SYSTEM.md#42-κατάλογος) με ίδιο trigger και ρυθμό.
- [ ] Pinned σκηνές χωρίς σπασμένο `sticky` ή άλματα.
- [ ] Reduced motion και no-JS: όλο το περιεχόμενο αναγνώσιμο.
- [ ] Videos: autoplay βουβά, παύση, χωρίς ορατή ένωση στο loop.

**Functional**
- [ ] Menu, accordions, φίλτρα, Load More, lightbox, χάρτης και TOC, με ποντίκι, αφή και πληκτρολόγιο.
- [ ] Φόρμα: όλα τα conditional, σφάλματα, preselection, μη διαθέσιμη εμπειρία.
- [ ] Πραγματική αποστολή και παραλαβή, επιτυχία, αποτυχία, spam protection.
- [ ] Καμία ένδειξη «Prototype», «Demo» ή «Preview» που δεν ισχύει πια.

**Content**
- [ ] Τα εγκεκριμένα κείμενα ίδια λέξη προς λέξη με το [EDITORIAL-COPY-SYSTEM](EDITORIAL-COPY-SYSTEM.md) και το site.
- [ ] Κενά πεδία κρύβουν το στοιχείο τους, χωρίς κενούς τίτλους.
- [ ] Alt, λεζάντες και πιστώσεις μεταφέρθηκαν.

**Bilingual parity**
- [ ] Ίδιες σελίδες και slugs. Ο switcher κρατά σελίδα και query.
- [ ] Αμετάφραστη ή μη εγκεκριμένη αγγλική εγγραφή δεν εμφανίζεται σε archives, μετρητές, κάρτες, χάρτη και φόρμα, χωρίς fallback ή νεκρό link.
- [ ] «σένα» με 4 και «you» με 3 εικόνες.

**Experience lifecycle**
- [ ] Ενιαία lifecycle και date logic σε όλες τις σελίδες (§8.3).
- [ ] upcoming → ongoing → completed αυτόματα, στη ζώνη ώρας της εμπειρίας, στο ίδιο URL.
- [ ] postponed, cancelled και οι τέσσερις διαθεσιμότητες, με το CTA του πίνακα §8.3. Κανένα CTA για εμπειρία που η φόρμα δεν δέχεται.
- [ ] Next Journey: μόνο `upcoming`.
- [ ] Η cache δεν κρατά παλιά κατάσταση μετά τα μεσάνυχτα.

**Automatic content distribution**
- [ ] Κάθε γραμμή του §4 με 0, 1, 2 και 3+ εμπειρίες.
- [ ] Μία καταχώριση ενημερώνει όλα τα σημεία, χωρίς χειροκίνητη αλλαγή σελίδας.
- [ ] Καμία αυτόνομη εγγραφή Story.

**SEO & routing**
- [ ] `title`, `description`, `canonical`, `hreflang`, OG σε κάθε σελίδα, server-side, με το τελικό domain. OG εικόνα της εμπειρίας στις single, branded στις γενικές.
- [ ] Πραγματικό HTTP 404 και για άγνωστα slugs εμπειριών.
- [ ] 301 από `/taxidia/*` και `/draseis/*`, όπου χρειάζεται.
- [ ] Sitemap και structured data. Το `noindex` μένει στο staging και αφαιρείται μόνο στο launch.

**Accessibility**
- [ ] Ένα `h1`, σωστά landmarks, ορατό focus σε κάθε επιφάνεια.
- [ ] Αντιθέσεις κειμένου ≥4,5:1. Καμία πληροφορία μόνο με χρώμα.
- [ ] Focus loop και επιστροφή σε menu και lightbox. Λίστα ισοδύναμη με τον χάρτη.
- [ ] Πλήρης έλεγχος WCAG 2.2 AA.

---

## 8. Pending Tasks & Future Test Cases

Οι αποφάσεις είναι **Approved**, η υλοποίηση **Pending**. Δεν γίνονται με το χέρι στο σημερινό frontend.

### 8.1 Test cases

**Τενερίφη** · δημιουργία από το νέο WordPress Administration ως **ολοκληρωμένο ταξίδι**. Αναμενόμενο:
- [ ] Δημιουργείται μόνη της η single σελίδα.
- [ ] Εμφανίζεται στα προηγούμενα ταξίδια, πρώτη ως πιο πρόσφατη.
- [ ] Στα Stories της αρχικής μπαίνει πρώτη, το Μαρόκο δεύτερο, η Φοινικούντα μένει στη θέση δράσης και η Σλοβενία βγαίνει από την τριάδα.
- [ ] Εμφανίζεται πρώτη στο `/stories/` και στον χάρτη, στο έτος της.
- [ ] Τα προσωρινά prints και οι στιγμές του `stories-page.js` συνδέονται με την εγγραφή ή αφαιρούνται, χωρίς διπλά.

**Μπαλί** · νέο επερχόμενο ταξίδι, **14–23 Μαΐου 2027** (10 ημέρες), από το WordPress Administration. Αναμενόμενο:
- [ ] Γίνεται Next Journey, **πριν** από Δολομίτες – Βενετία.
- [ ] Τα επερχόμενα ταξίδια περνούν από τη σύνθεση του ενός στη σύνθεση των δύο.
- [ ] Εμφανίζεται στον χάρτη του 2027 και πρώτο στη φόρμα.
- [ ] Το CTA του ανοίγει τη φόρμα με επιλεγμένο το Μπαλί. Το Δίπτυχο μετρά δύο ταξίδια.

**Φοινικούντα** · οι υπάρχουσες AI εικόνες μένουν **προσωρινές και σημασμένες**. Αντικαθίστανται με αυθεντικές μέσω WordPress. Αναμενόμενο:
- [ ] Αυθεντική `gallery` αντικαθιστά την ενδεικτική και αλλάζουν οι τίτλοι της ενότητας.
- [ ] Οι ενδείξεις AI φεύγουν μαζί με τις εικόνες, χωρίς αλλαγή κώδικα.

**Administration Experience** · ο Κωνσταντίνος δημιουργεί και επεξεργάζεται ταξίδια και δράσεις εύκολα. Αναμενόμενο:
- [ ] Συμπληρώνει μόνο περιεχόμενο. Δεν αγγίζει layouts, κώδικα ή animations.
- [ ] Δεν ενημερώνει με το χέρι καμία άλλη σελίδα.
- [ ] Μια ελλιπής εγγραφή δεν χαλά το layout.

**Newsletter** · **εκτός scope** μέχρι νεότερη απόφαση.

### 8.2 Production launch

| Θέμα | Τι μένει |
|---|---|
| **Νομικά** | Έγκριση και νομικός έλεγχος EL και EN, ημερομηνία ενημέρωσης: [Όροι](PARTICIPATION-TERMS-PENDING.md), [Απόρρητο](PRIVACY-POLICY-PENDING.md) |
| **Επικοινωνία** | Επίσημο email. Επαγγελματικά στοιχεία |
| **Instagram** | Νέος λογαριασμός και αλλαγή link |
| **Φόρμα** | Πραγματική αποστολή, παραλήπτες, spam protection, διατήρηση |
| **SEO** | Domain σε canonical, hreflang, OG. Αφαίρεση noindex από meta, header και `robots.txt`. Sitemap, JSON-LD. Νέο scrape στο Facebook |
| **Media** | Άδειες εικόνων προορισμού και συμμετεχόντων. Originals για 4K film. Μεγαλύτερη φωτογραφία φαλαινών |
| **Performance** | Core Web Vitals, βάρος film και εικόνων |
| **Cross-browser** | Πραγματικά iOS και Android, Safari, Firefox |
| **Security, cookies** | Έλεγχος εγκατάστασης, απογραφή cookies και τρίτων |
| **Κείμενα** | Τελική επιβεβαίωση των αγγλικών από τον Κωνσταντίνο, αν ζητηθεί: το log του 12.5 την κρατά ανοιχτή |

### 8.3 Αποφάσεις για το Stage 14

**Approved** (Michalis, 2026-12-23), **Pending** η υλοποίηση. Όπου διαφέρουν από τη σημερινή συμπεριφορά των §2 και §4, για το WordPress ισχύουν αυτές. Η τεχνική λύση σχεδιάζεται στο Stage 14.

**Διαθεσιμότητα και CTA** · ένας κοινός μηχανισμός καθορίζει και αν δέχεται ενδιαφέρον η εμπειρία και ποιο CTA εμφανίζεται. Δεν εμφανίζεται CTA για εμπειρία που η φόρμα δεν επιτρέπει να επιλεγεί. Ίδια λογική για ταξίδια και δράσεις, σε EL και EN.

| Κατάσταση | CTA |
|---|---|
| Διαθέσιμες ή λίγες θέσεις | Δήλωσε ενδιαφέρον |
| Λίστα αναμονής | Σαφής εκδήλωση ενδιαφέροντος για τη λίστα αναμονής |
| Πλήρες, σε εξέλιξη, ολοκληρωμένο, ακυρωμένο | Πρόσκληση προς άλλες εμπειρίες |
| Αναβλήθηκε | Γενική επικοινωνία |

**Next Journey** · το πλησιέστερο χρονικά δημοσιευμένο ταξίδι με κατάσταση `upcoming`. Εξαιρούνται ongoing, completed, postponed, cancelled. Ενιαία lifecycle και date logic σε όλες τις σελίδες.

**SEO και social previews** · server-side metadata για κάθε εμπειρία και γλώσσα: title, meta description, canonical, hreflang, OG title, OG description, OG image από την εμπειρία ή κατάλληλο fallback. Η branded OG εικόνα μένει για τις γενικές σελίδες. Άγνωστη διεύθυνση εμπειρίας επιστρέφει πραγματικό HTTP 404.

**Ετοιμότητα μετάφρασης** · ο αγγλικός τίτλος μόνος του δεν αρκεί. Το WordPress Administration δείχνει καθαρά την πληρότητα της μετάφρασης και επιτρέπει ανεξάρτητη έγκριση της αγγλικής έκδοσης. Archives, μετρητές, κάρτες, χάρτης και φόρμες ακολουθούν τους ίδιους κανόνες ανά γλώσσα.

---

## 9. Αποκλίσεις και ευρήματα

Το C1 διορθώθηκε στο closeout του Stage 13. Τα υπόλοιπα **δεν** διορθώνονται στο στατικό frontend: μεταφέρονται σε WordPress Architecture, Integration και Production QA.

### 9.1 Στον κώδικα

| # | Εύρημα | Επίδραση |
|---|---|---|
| C1 | **Διορθώθηκε (2026-12-23).** Ο language switcher κρυβόταν στα 900–1099px | Ορατός πλέον σε όλα τα πλάτη |
| C2 | Εμπειρία σε **αναβολή** ή **πλήρης** κρατά το «Δήλωσε ενδιαφέρον», αλλά η φόρμα δεν τη δέχεται (`interestOpen` ≠ `acceptsRequests`). Στα επερχόμενα Ταξίδια το CTA εμφανίζεται επίσης σε εξέλιξη και με `interest: false` | Ο επισκέπτης φτάνει σε ειδοποίηση. Σήμερα δεν προκύπτει με τα υπάρχοντα δεδομένα |
| C3 | Η αρχική έχει **δική της** λογική ημερομηνιών: τοπική ώρα επισκέπτη, και UTC στο Δίπτυχο, αντί για τη ζώνη της εμπειρίας | Πιθανή διαφορά λίγων ωρών από τα archives |
| C4 | Ταξίδι σε εξέλιξη δεν εμφανίζεται στο Next Journey, ενώ ένα σε αναβολή μπορεί να εμφανιστεί | Αποφασίστηκε: §8.3 |
| C5 | Το Δίπτυχο δεν ελέγχει αγγλική μετάφραση στο πλήθος | Λάθος αριθμός στο `/en/` αν υπάρξει αμετάφραστη εμπειρία |
| C6 | Με δύο ή περισσότερα επερχόμενα, το Δίπτυχο γράφει «από **Μάιος** 2027» αντί για «Μάιο» | Θα εμφανιστεί μόλις μπει το Μπαλί |
| C7 | Άγνωστο slug σε `/trips/` ή `/events/` δείχνει «δεν βρέθηκε» με HTTP **200** | Soft 404 |
| C8 | Στις single σελίδες canonical, hreflang και περιγραφές γράφονται με JS. Το στατικό HTML έχει γενικό τίτλο και κοινή OG εικόνα | Τα social previews δεν δείχνουν την εμπειρία |
| C9 | Λείπει το `og:description` από τις ελληνικές σελίδες, υπάρχει στις αγγλικές | Ασυμμετρία SEO |
| C10 | `.gk` σε δύο CSS, και `trips.css` ως εξάρτηση των Δράσεων και του Μαζί | Κίνδυνος σε bundling |
| C11 | Η εικόνα κλεισίματος της αρχικής φέρει ακόμη την ετικέτα «Placeholder» | Απόφαση πριν το launch |
| C12 | Αγγλικά: «fitness coach» στην αρχική, «fitness trainer» στο Together | Ασυνέπεια κειμένου |
| C13 | Αχρησιμοποίητα: `imageAlt`, `film-1280.mp4`, `founder-home`, `d-ocean`, `c-rider`, `g-horses-shore`, παλιά placeholders ρίζας, legacy CSS στο `b.css` | Δεν μεταφέρονται |
| C14 | Το `along-wordmark-olive` έχει viewBox 968×362, τα άλλα δύο 968×359 | Αμελητέα οπτική διαφορά, προς ευθυγράμμιση στα τελικά logos |
| C15 | Ελληνική αρχική, περίπου **900–935px**: η σημείωση `.b-who__note` στο `#together` ξεπερνά το πλάτος έως 12px και επιτρέπει μικρή οριζόντια κύλιση. Υπήρχε πριν από το closeout | Μικρή, σε στενό εύρος. Στα 899, 1024, 1099 και 1100 δεν υπάρχει |

### 9.2 Στα υπάρχοντα έγγραφα

Ισχύει ο κώδικας. Τα έγγραφα διατηρούνται ως έχουν.

| Έγγραφο | Απόκλιση |
|---|---|
| `README.md` | Περιγράφει «Stage 02 prototypes» και μόνο placeholder υλικό |
| `TRIP-PAGE-SCHEMA` | Αναφέρει `/endiaferon/?trip={slug}`. Ισχύει `/contact/?type=…&experience={slug}` |
| `TRIPS-DATA-MODEL` | Single, Stories και φόρμα «σε επόμενη φάση». Υπάρχουν |
| `EVENT-PAGE-SCHEMA` | `page: false` μέχρι τη single. Είναι ενεργή |
| `ALONG-STORIES-RULES` | Load More ανά 6 και ρυθμός wide → pair → tall. Ισχύει 5 και μετά ανά 4, ως φωτογραφικά δοκίμια. Το `/en/stories/` υπάρχει |
| `EDITORIAL-COPY-SYSTEM` | Η εισαγωγή και τα §9b–9c γράφουν ότι λείπουν αγγλικά. Ορισμένα EN κελιά των §7–9d διαφέρουν από τα εφαρμοσμένα §2c–2e, που ισχύουν |
| `PHOTOGRAPHY-GUIDELINES` | Φάκελοι `destinations`, `finikounda`, `founder` και film 1280×720, 25fps. Ισχύουν `dolomites-venice`, `foinikounta`, `together/founder` και 1080p, 30fps |
| `DEVELOPMENT-LOG` | Ο αριθμός 12.6 χρησιμοποιήθηκε δύο φορές: OG εικόνα στο `main`, προετοιμασία staging σε χωριστό branch που δεν έχει ενσωματωθεί |

### 9.3 Not verified

Πραγματικές συσκευές, Safari και Firefox, Core Web Vitals, πλήρες WCAG audit, άδειες χρήσης φωτογραφιών, εμπορικό σήμα, το αρχικό Brand Guidelines v1.
