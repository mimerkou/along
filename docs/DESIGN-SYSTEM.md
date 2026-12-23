# along. — Digital Design System

Stage 13 · 2026-12-23 · βάση: τελικό frontend `frontend-final-v1.0`.

Περιγράφει **ό,τι υπάρχει στον κώδικα**, όχι γενικές προδιαγραφές. Εκτός αν σημειώνεται αλλιώς, κάθε στοιχείο εδώ είναι **Approved · Implemented**. Ενδείξεις κατάστασης: [BRAND-GUIDELINES](BRAND-GUIDELINES.md). Δεδομένα, routing και κριτήρια migration: [FRONTEND-REFERENCE](FRONTEND-REFERENCE.md).

Αρχεία: `shared/base.css` (tokens, βάση, κοινά στοιχεία), `b.css` (κέλυφος site και αρχική), ένα CSS ανά σελίδα. Αν μια τιμή εδώ διαφωνεί με το CSS, ισχύει το CSS και διορθώνεται το έγγραφο.

---

## 1. Foundations

### 1.1 Χρώμα

Tokens στο `:root` του `shared/base.css`:

| Token | Τιμή | Ρόλος |
|---|---|---|
| `--olive` | `#66724E` | Immersive επιφάνειες |
| `--sienna` | `#B56A4D` | Accent, τελεία, focus |
| `--parchment` | `#F7F0E5` | Βασικό φόντο |
| `--cocoa` | `#3A302C` | Κείμενο, σκούρες επιφάνειες |
| `--cocoa-72` `-56` `-14` `-08` | Cocoa με διαφάνεια | Δευτερεύον κείμενο, γραμμές, ήπια γεμίσματα |
| `--parch-80` `-64` `-24` `-12` | Parchment με διαφάνεια | Το ίδιο πάνω σε σκούρα |

Στο `b.css`, στο `.proto-b` (κλάση του `body`):

| Token | Τιμή | Ρόλος |
|---|---|---|
| `--b-immersive` | `var(--olive)` | Η immersive επιφάνεια της κατεύθυνσης |
| `--b-immersive-deep` | `#535D3F` | Βαθύτερο Olive για hover και πλαίσια |

**Κανόνας Olive:** μέσα σε `[data-tone="dark"]` τα `--parch-80` και `--parch-64` γίνονται πλήρες Parchment, και οι τελείες γίνονται Parchment. Η ιεραρχία εκεί προκύπτει από μέγεθος και βάρος, όχι από διαφάνεια (4,54:1).

**Τεχνικές τιμές εκτός tokens.** Υπάρχουν λίγες τοπικές αποχρώσεις για χαρτογραφία, χαρτί φωτογραφιών και πολύ σκούρα overlays, π.χ. `#75825B`, `#332A26` (χάρτης), `#2F2724`, `#17120F`, `#E4A487`. Δεν είναι χρώματα brand και δεν επαναχρησιμοποιούνται σε νέα στοιχεία.

### 1.2 Τυπογραφία

**Manrope variable 200–800**, self-hosted σε τρία subsets (`shared/fonts/manrope-{greek,latin-ext,latin}.woff2`), `font-display: swap`. Fallback `"Manrope Fallback"` = Arial με `size-adjust: 103%` για μικρό layout shift. Preload: greek και latin.

| Token | Τιμή | Χρήση |
|---|---|---|
| `--fs-cine` | `clamp(3.4rem, 1.1rem + 9.4vw, 11rem)` | Hero αρχικής |
| `--fs-display` | `clamp(2.6rem, 1.2rem + 5.6vw, 7rem)` | Μεγάλοι τίτλοι |
| `--fs-h1` | `clamp(2.25rem, 1.5rem + 2.9vw, 4.5rem)` | |
| `--fs-h2` | `clamp(1.75rem, 1.3rem + 1.8vw, 3rem)` | |
| `--fs-h3` | `clamp(1.375rem, 1.2rem + .6vw, 1.75rem)` | |
| `--fs-lead` | `clamp(1.0625rem, 1rem + .3vw, 1.25rem)` | Εισαγωγικό κείμενο |
| `--fs-body` | `1rem`, line-height 1.6 | Σώμα |
| `--fs-ui` | `.9375rem` | Κουμπιά, links, nav |
| `--fs-meta` | `.75rem`, tracking `--track-meta .14em` | Eyebrows, labels |

Αρκετοί τίτλοι σελίδων έχουν **δικό τους** `clamp()` στο CSS της σελίδας (π.χ. `.nf__title`, `.gr__title`). Είναι σκόπιμη σκηνοθεσία ανά σελίδα: στο migration αντιγράφονται, δεν στρογγυλοποιούνται στα tokens.

| Βάρος | Χρήση |
|---|---|
| 800 | Τίτλοι: πεζά, tracking περίπου −.045em, line-height από .86 έως περίπου 1 |
| 700 | Έμφαση, υπότιτλος hero |
| 600 | Nav, κουμπιά, links, `.meta` |
| 400–500 | Σώμα |
| 200–300 | Δεύτερη φωνή: quotes, δεύτερη γραμμή τίτλου, 404 |

**Ιεραρχία επικεφαλίδων:** ένα `h1` ανά σελίδα στο hero, `h2` ανά ενότητα συνδεδεμένο με `aria-labelledby`, `h3` σε κάρτες και υποενότητες. Το οπτικό μέγεθος είναι ανεξάρτητο από το επίπεδο. Το uppercase και τα πεζά είναι CSS: στα δεδομένα γράφεται κανονικό κείμενο.

### 1.3 Διαστήματα, πλέγμα, container

| Token | Τιμή |
|---|---|
| `--s-1` … `--s-5` | `.5rem` · `1rem` · `1.5rem` · `2.5rem` · `4rem` |
| `--s-6` | `clamp(5rem, 3rem + 7vw, 10rem)`, κάθετη ανάσα ενοτήτων |
| `--gutter` | `clamp(1.25rem, .6rem + 2.6vw, 3rem)`, πλαϊνό περιθώριο |
| `--max` | `1440px` |
| `--header-h` | `72px`, `60px` έως 899px |

Οι editorial συνθέσεις στηρίζονται συνήθως σε πλέγμα 12 στηλών (`repeat(12, minmax(0, 1fr))`). Κάτω από 900px οι ενότητες ανασυντίθενται, δεν μικραίνουν απλώς. Τα full-bleed στοιχεία αγνοούν το `--max` σκόπιμα.

### 1.4 Breakpoints

| Σημείο | Ρόλος |
|---|---|
| **899 / 900px** | Κύριο όριο: mobile/tablet ↔ desktop (layout, menu, pinned σκηνές) |
| 1099 / 1100px | Συμπίεση desktop, preview αρχείου Ταξιδιών από 1100 |
| 1199 / 1200, 1279 / 1280px | Λεπτομέρειες συγκεκριμένων συνθέσεων |
| 999 / 1000px | Legal TOC: μπάρα ↔ sidebar |
| 699 / 700, 599 / 600px | Tablet ↔ κινητό. Portrait κάδρα έως 699 + `orientation: portrait` |
| 479, 420px | Μικρά κινητά |
| Ύψος: 640, 700, 760px | Χαμηλές οθόνες σε pinned συνθέσεις |

Επιπλέον: `(hover: hover)`, `(pointer: fine)`, `prefers-reduced-motion`, `print` (νομικά), `forced-colors`.

### 1.5 Περιγράμματα και ακτίνες

- Γραμμές: 1px `--cocoa-14` ή `--parch-24`. Πεδία και tiles: inset 1,5px.
- `999px`: κουμπιά, pills. `50%`: τελεία, κύκλοι.
- `2–6px`: φωτογραφίες, prints, πεδία. Μεγαλύτερες ακτίνες (`1rem` έως `2.75rem`) μόνο σε συγκεκριμένες επιφάνειες.
- Σκιές μόνο όπου το αντικείμενο είναι φυσικό (print, κάρτα), όχι σε containers.

### 1.6 Overlays

- Σκούρα κλιμάκωση `rgb(23 18 15 / …)` ή Cocoa, στο πάνω και κάτω άκρο της εικόνας, για αναγνωσιμότητα. Όχι ενιαίο βαρύ φίλτρο.
- Το hero αρχικής έχει ήπιο επίπεδο veil (.24 desktop, .16 mobile) που σβήνει όσο ανοίγει το film (`--k`).
- Header πάνω από σκούρο: `rgb(102 114 78 / .94)` με blur 10px.

### 1.7 z-index

| Τιμή | Στοιχείο |
|---|---|
| −1 έως 6 | Εσωτερική στρώση ενοτήτων |
| 20 | Sticky μπάρες FAQ και νομικών |
| 100 | Header |
| 120 | Mobile menu |
| 130 | Header όσο το menu είναι ανοιχτό |
| 150 | `.proto-chip`, υπόλειμμα review, δεν χρησιμοποιείται σε εγκεκριμένη σελίδα |
| 200 | Skip link |
| 300 | Lightbox |

### 1.8 Selection και focus

- `::selection`: φόντο Sienna, κείμενο `#17120F` (4,54:1).
- `:focus-visible`: outline 2px Sienna, offset 3px. Μέσα σε `[data-tone="dark"]` ή `.on-dark`: Parchment.
- Native radios της φόρμας: το outline μεταφέρεται στο tile με `:has(input:focus-visible)`.

### 1.9 Motion tokens

`--ease-out cubic-bezier(.22,.9,.24,1)` · `--ease-io cubic-bezier(.62,.04,.26,1)` · `--t-fast 220ms` · `--t-mid 520ms` · `--t-slow 900ms`.

---

## 2. Κλάσεις και prefixes

| Prefix | Περιοχή | Αρχείο |
|---|---|---|
| `b-` | Κέλυφος (header, menu, footer) και αρχική | `b.css`, `b.js` |
| `lx-` | Hero αρχικής | `b.css`, `b.js` |
| `nc` / `st-` / `fq-` | Δίπτυχο / Stories / FAQ αρχικής | `b.css`, `b.js` |
| `th- tu- tw- tc- tn` | Ταξίδια | `trips/trips.css` |
| `tp-` | Single εμπειρίες | `trips/_trip/trip.css` |
| `eh- eu- ep- es- ea- em- ef-` | Δράσεις | `events/events.css` |
| `gh- gs- gm- gk- gr- gi-` | Μαζί | `together/together.css` |
| `sw- sc- sm- sn-` | Stories | `stories/stories.css` |
| `ci- gt- cf- oc- gk-` | Επικοινωνία | `contact/contact.css` |
| `fi- fx- fc-` | FAQ | `faq/faq.css` |
| `lg-` / `nf-` | Νομικά / 404 | `shared/legal.css` / `shared/not-found.css` |

> **Προσοχή migration:** το `.gk` ορίζεται και στο `together.css` (Ιδρυτής) και στο `contact.css` (Good to know). Δεν συγκρούονται επειδή φορτώνουν σε διαφορετικές σελίδες. Αν το WordPress ενώσει όλα τα CSS σε ένα αρχείο, θα συγκρουστούν. Φόρτωση ανά template ή scoping.

> Τα `/events/` και `/together/` φορτώνουν και το `trips/trips.css` (κοινές `.t-title`, `.t-copy` κ.ά.). Η εξάρτηση πρέπει να διατηρηθεί ή να εξαχθεί συνειδητά σε κοινό αρχείο.

---

## 3. Shared Components

### 3.1 Global Header Rule

**Approved · Implemented** (`b.css`, «Header colour rule 12.3»). Ισχύει **παντού και στις δύο γλώσσες**.

> **Το CTA «Δήλωσε ενδιαφέρον» / «Register interest» ακολουθεί πάντα τη χρωματική κατεύθυνση του λογοτύπου.**

| Κατάσταση | Λογότυπο | CTA | Κείμενο CTA | Header |
|---|---|---|---|---|
| Ανοιχτό φόντο, αρχική θέση | Olive | **Olive** | Parchment | Διάφανο |
| Ανοιχτό φόντο, κατά το scroll | Olive | **Olive** | Parchment | Parchment + γραμμή 1px |
| Σκούρο φόντο, αρχική θέση | Parchment | **Parchment** | Cocoa | Διάφανο |
| Σκούρο φόντο, κατά το scroll | Parchment | **Parchment** | Cocoa | Olive .94 + blur |

- Μηχανισμός: το `engine.js` γράφει `data-over="light|dark"` στο header από το `data-tone` της ενότητας κάτω από αυτό, και `is-scrolled` μετά τα 24px.
- Λογότυπο, CTA, nav και τελείες αλλάζουν μαζί, με μετάβαση. Ποτέ Olive λογότυπο με Cocoa ή Parchment CTA.
- Ισχύει και όταν αλλάζει το λεκτικό του CTA (π.χ. «Επόμενα ταξίδια» σε ολοκληρωμένο ταξίδι).
- **Κάθε νέα ενότητα πρέπει να έχει `data-tone`.** Χωρίς αυτό ο κανόνας σπάει.

### 3.2 Πλοήγηση

| Component | Σχεδίαση | Συμπεριφορά | Αρχεία |
|---|---|---|---|
| **Header** | Fixed, 72/60px, grid λογότυπο · nav · end | Βλ. §3.1. Link λογοτύπου προς την αρχική της γλώσσας | `b.css`, `engine.js` |
| **Sticky header** | Ίδιο στοιχείο με φόντο ανά τόνο | Δεν κρύβεται και δεν αλλάζει ύψος στο scroll | `b.css` |
| **Desktop nav** (≥900) | Ταξίδια, Δράσεις, Μαζί, Ιστορίες, Επικοινωνία. 600, τελεία 5px από κάτω | Η τελεία μεγαλώνει σε hover και focus | `b.css` |
| **Mobile menu** (<900) | Πλήρης Olive οθόνη, μεγάλα πεζά με αρίθμηση, stagger 50ms | Focus loop μαζί με το κουμπί, Esc, κλείνει σε link και στα ≥900, κλείδωμα scroll | `b.css`, `engine.js` |
| **Burger** | Δύο γραμμές που γίνονται X, με label «Μενού / Κλείσιμο» | `aria-expanded` | `b.css` |
| **Language switcher** | `EL / EN`, τελεία κάτω από την ενεργή | Ίδια σελίδα, ίδιο slug, ίδιο query. Μη διαθέσιμη γλώσσα: ορατή, χωρίς `href`, `aria-disabled` | `shared/i18n.js` |

Ο switcher είναι **ένα** στοιχείο, ορατό σε όλα τα πλάτη: ανάμεσα σε nav και CTA από 900px, δίπλα στο κουμπί μενού κάτω από 900px. Στο στενότερο σημείο (900px, ελληνικά) μένουν 24px από το nav και 18px από το CTA: νέο στοιχείο nav ή μακρύτερο λεκτικό θέλει έλεγχο εκεί.

### 3.3 Footer

Parchment, τέσσερις ομάδες: brand (wordmark olive, travel & beyond, More experiences together., Instagram), **Ανακάλυψε**, **Πληροφορίες**, **Επικοινωνία**. Κάτω μπάρα με έτος και credit. Το email μένει «αναμένεται», χωρίς link. Ίδιο markup σε όλες τις σελίδες.

### 3.4 Ενέργειες

| Component | Σχεδίαση | Hover / focus |
|---|---|---|
| **Primary `.btn`** | Pill, min-height 48px, 600, Cocoa με Parchment κείμενο, τελεία Sienna | Η τελεία μεγεθύνεται ×1,6. Χωρίς ανύψωση ή σκιά |
| `.btn--light` | Parchment με Cocoa κείμενο, σε σκούρα | Ίδιο |
| `.btn--ghost` | Διάφανο, inset 1,5px Cocoa | Γέμισμα `--cocoa-08` |
| `.btn--sm` | 40px, header | Ίδιο |
| **Secondary `.tline`** (Travelling Line) | Κείμενο με γραμμή, τελεία 7px και βέλος | Η τελεία ταξιδεύει ως το τέλος, το βέλος +4px |
| `.film-toggle` | Pill Cocoa .5 με blur | Παύση / Αναπαραγωγή, `aria-pressed` |

Ένα κύριο CTA ανά ενότητα. Το `.tline` χρησιμοποιείται με μέτρο.

### 3.5 Editorial headings

`p.meta.b-eyebrow` (με `.b-eyebrow__dot`) → `h1/h2` πεζά 800 με `.b-dot` στη θέση της τελείας και `.sr-only` «.» → supporting copy `--fs-lead`. Η τελευταία λέξη μένει με την τελεία μέσα σε `.b-nowrap`. Κανόνες κειμένου: [EDITORIAL-COPY-SYSTEM §1](EDITORIAL-COPY-SYSTEM.md).

### 3.6 Κάρτες εμπειριών

Δεν υπάρχει μία γενική κάρτα. Κάθε πλαίσιο έχει τη δική του μορφή πάνω στα ίδια δεδομένα.

| Μορφή | Πού | Χαρακτήρας |
|---|---|---|
| `tu-feat`, `tu-card`, `tu-row` | Επερχόμενα Ταξίδια | 1 μεγάλο, 2 κάρτες, 3+ ένα feature και λίστα |
| `tc-row` | Προηγούμενα ταξίδια | Γραμμή αρχείου, preview φωτογραφίας στο hover |
| `ep` | Επερχόμενες Δράσεις | Εισιτήριο με διάτρηση: wide, tall, rail |
| `em` | Προηγούμενες δράσεις | Print σε άλμπουμ, πρώτο μεγάλο |
| `sc-story` | Along Stories | Φωτογραφικό δοκίμιο με έως 4 λήψεις |
| `st-story` | Stories αρχικής | 1 feature και 2 side |
| `tw-card` | Χάρτης | Μικρή κάρτα preview |

### 3.7 Λοιπά components

| Component | Σχεδίαση και συμπεριφορά | Αρχεία |
|---|---|---|
| **Status badges** | Κείμενο `.meta` με την κατάσταση και, αν ορίζεται, τη διαθεσιμότητα. Λέξη, όχι μόνο χρώμα | `along-data.js`, `tp-state`, `tu-kicker`, `ep__kicker` |
| **Media labels** | «Ενδεικτική εικόνα · AI», «Εικόνα προορισμού», πίστωση | `trip.js` `srcTag`, `tp-tag`, `em__src`, `sc-label` |
| **Filters** | Κουμπιά με `aria-pressed`. Τύπος και έτος στα Stories, έτος στα αρχεία. Έτος μόνο όταν υπάρχουν πάνω από ένα | `stories.js`, `trips.js`, `events.js` |
| **Load More** | `.tline` ή κουμπί με υπόλοιπο. Focus στο πρώτο νέο στοιχείο | Αριθμοί: [FRONTEND-REFERENCE §4](FRONTEND-REFERENCE.md#4-automatic-content-distribution) |
| **FAQ accordion** | Αρίθμηση, γραμμές, `grid-template-rows 0fr → 1fr`. Μία ανοιχτή, η επιλεγμένη ερώτηση μένει ακίνητη. ↑ ↓ Home End. Στο `/faq/` και deep link `#id` | `b.js` (`fq-`), `faq/faq.js` (`fx-`) |
| **Φόρμα επικοινωνίας** | Τρία tiles λόγου, λίστα εμπειριών με εικόνα, άτομα 1–5+, πεδία σε πλαίσιο, inline σφάλματα και σύνοψη | `contact/` · [§6](FRONTEND-REFERENCE.md#6-contact--conversion) |
| **Legal TOC** | ≥1000px sticky sidebar με πρόοδο. <1000px sticky μπάρα που ανοίγει λίστα. Χτίζεται από τα `h2` | `shared/legal.js`, `legal.css` |
| **Gallery** | Justified σειρές βάσει `ratio`. Έως 2 σειρές desktop, 3 κινητό, μετά «Δες όλο το υλικό» | `trip.js`, `tp-mo` |
| **Lightbox** | `role="dialog"`, FLIP από το thumbnail, βελάκια, swipe, Esc, focus loop, επιστροφή focus | `trip.js`, `tp-lb` |
| **Interactive map** | SVG Equal Earth, HTML pins, zoom, drag, κάρτα, φίλτρο έτους, λίστα προορισμών ως πλήρης εναλλακτική | `trips.js`, `shared/world.js`, `tw-` |
| **Empty states** | Πάντα συνθεμένα, με μία πρόταση και ένα CTA, χωρίς επινοημένο περιεχόμενο | Κάθε archive, αρχική |
| **404** | «Off the path»: το Shared Path γίνεται το 0 του 404 | `404.html`, `not-found.css` |

---

## 4. Motion Design System

### 4.1 Αρχές και μηχανή

- **Λόγος πριν από την κίνηση:** κάθε κίνηση προέρχεται από την τελεία, τη διαδρομή ή τη σύνδεση.
- **Native scroll.** Καμία βιβλιοθήκη, κανένα scroll hijack. Pinned σκηνή = ψηλό section με `position: sticky` εσωτερικό.
- **`shared/engine.js` (`window.Along`)**: `data-scene="pin"` ή `"pass"` δίνει πρόοδο 0–1 (`--p`). `onScene(el, fn)` καταχωρίζει, `Along.start()` ξεκινά. Οι σκηνές καταχωρίζονται **πριν** το `start()` που καλεί το `b.js`, άρα η **σειρά των scripts έχει σημασία**.
- **Reduced motion:** κλάση `rm` στο `html` από inline script στο `<head>`. Οι σκηνές γίνονται στατικές και πλήρως αναγνώσιμες, χωρίς autoplay.
- **Χωρίς JS:** κάθε σελίδα κρατά στατικό HTML fallback, εκτός από τις single σελίδες που έχουν μήνυμα.
- **Videos:** παίζουν μόνο όταν φαίνονται. Η χειροκίνητη παύση του hero υπερισχύει.

**Γενικές προσοχές WordPress** (ισχύουν για όλες τις σκηνές):

1. Κανένας πρόγονος με `overflow: hidden/auto` ή `transform`: σπάει το `sticky`.
2. Διατήρηση `data-scene`, `data-tone`, `data-*` hooks και σειράς scripts. Προσοχή σε defer, delay και combine plugins.
3. Τα ύψη των pinned sections είναι μέρος του ρυθμού.
4. Εικόνες με σωστό `srcset` και διαστάσεις. Lazy loading όχι στο hero.
5. Server-side render του ίδιου markup, ώστε το JS να ενισχύει και όχι να δημιουργεί περιεχόμενο.

### 4.2 Κατάλογος

Σε όλες: εξάρτηση από `engine.js` εκτός αν γράφεται «IO» (IntersectionObserver). «RM» = συμπεριφορά σε reduced motion.

#### Homepage cinematic hero και dot expansion
| | |
|---|---|
| Σελίδα · ενότητα | Αρχική · `.lx-hero--h7` |
| Σκοπός | Η τελεία του «μαζί.» ανοίγει και μπαίνουμε στον κόσμο του brand |
| Αρχεία | `index.html`, `b.css` (`lx-`), `b.js` |
| Trigger | CSS είσοδος περίπου 1,9″ στο load, μετά scroll (pin 290vh, 240vh <900) |
| Τεχνική | `clip-path: circle(--r at --cx --cy)` στο κέντρο της τελείας, `--dive`, `--k`, `--q1..q3` για τις λέξεις, `--sub` για τον υπότιτλο |
| Responsive | Άλλη σύνθεση κειμένου, κάθετο film σε portrait |
| RM | Στατική σύνθεση, χωρίς βουτιά και autoplay |
| Media | `brand/horizon-ridge`, `video/along-film-*`, poster |
| WordPress | Η θέση της τελείας μετριέται ζωντανά: ξαναμετριέται μετά τα fonts. Το κείμενο του τίτλου μένει σε τρεις γραμμές `lx-l1..l3`. `@property --lx-in` |

#### Connection Mask (επόμενο ταξίδι)
| | |
|---|---|
| Σελίδα · ενότητα | Αρχική · `.b-connect` στο `#next` |
| Σκοπός | Δύο κύκλοι, δύο πλευρές ενός προορισμού, γίνονται ένα δίπτυχο |
| Αρχεία · trigger | `b.css`, `b.js` · scroll pass, πρόοδος .16–.5 |
| Responsive · RM | Μικρότερη διάμετρος σε desktop, 92% σε κινητό · πλήρεις εικόνες |
| Media · WordPress | `homeNext[]` (2 εικόνες), fallback `hero.image` + `image` · το crop πρέπει να αντέχει κύκλο και ορθογώνιο |

#### Character Reels
| | |
|---|---|
| Σελίδα · ενότητα | Αρχική · `#reels` |
| Σκοπός | Discover, Experience, Connect ως οριζόντιο ταξίδι |
| Αρχεία · trigger | `b.css` (`b-reel`), `b.js` · κάθετο scroll κινεί οριζόντιο track |
| Responsive | ≥900 pinned, ύψος = μήκος track + viewport. <900 swipe με scroll-snap και sticky intro |
| RM | Οριζόντια λίστα χωρίς pin |
| Media · WordPress | Στατικές εικόνες σελίδας · επανυπολογισμός ύψους μετά από fonts και resize, ακριβώς τρία κεφάλαια |

#### Beyond Horizons
| | |
|---|---|
| Σελίδα · ενότητα | Ταξίδια · hero `.th` |
| Σκοπός | Το κάδρο ανοίγει από τη γραμμή του ορίζοντα |
| Αρχεία · trigger | `trips/trips.css`, `trips/trips.js` · load εικόνας (`is-ready`), ελαφρύ parallax ×.18 |
| Responsive · RM | Ύψος 100svh με όρια 620–1100px · άμεσα ανοιχτό |
| Media · WordPress | Hero σελίδας · timeout 1,6″ ώστε το περιεχόμενο να μη μείνει κρυφό. Το tally μετρά από τα δεδομένα |

#### Viewfinder
| | |
|---|---|
| Σελίδα · ενότητα | Single ταξίδι και δράση · `.tp-hero` και `.tp-fin` |
| Σκοπός | Το κάδρο της μηχανής ανοίγει στον προορισμό και κλείνει στο τέλος |
| Αρχεία · trigger | `trips/_trip/trip.js`, `trip.css` · pin 150svh hero, 190svh τέλος, και δείκτης στο hero |
| Responsive | Τρία διαφορετικά ορθογώνια: desktop, tablet, κινητό portrait. Προαιρετικό `hero.portrait` |
| RM | Hero ανοιχτό, τέλος με στατικό κάδρο |
| Media · WordPress | `hero`, `closeImage`, `locations[0]` για τις συντεταγμένες · `T.motion()` καλείται **μετά** τη φόρτωση του engine |

#### Stacked Postcards
| | |
|---|---|
| Σελίδα · ενότητα | Single · `.tp-hl` |
| Σκοπός | Κάθε δραστηριότητα ως κάρτα που στοιβάζεται |
| Αρχεία · trigger | `trip.js`, `trip.css` · sticky cards, η προηγούμενη μικραίνει 6% και σκουραίνει |
| Responsive · RM | Ίδια αρχή σε κινητό · απλή λίστα |
| Media · WordPress | `highlights[]`, εικόνα ή video, ή κάρτα μόνο κειμένου · μεταβλητό πλήθος, `--i` ανά κάρτα |

#### The Tide
| | |
|---|---|
| Σελίδα · ενότητα | Single δράση · `.tp-jx` |
| Σκοπός | Η γραμμή της θάλασσας φουσκώνει και η τελεία την ακολουθεί. Το πανόραμα ανοίγει από τον ορίζοντα |
| Αρχεία · trigger | `trip.js` (`wave`, `waveY`), `trip.css` · scroll pass |
| Responsive · RM | Το SVG σχεδιάζεται σε πραγματικά pixels, οι κορυφές ακολουθούν το πλάτος · ήρεμη στατική καμπύλη |
| Media · WordPress | `journeyMedia[0..1]`, `partners[]` · σήμερα εμφανίζεται σε **κάθε** δράση, όχι μόνο θαλάσσια |

#### The Leap και The Path Nearby
| | |
|---|---|
| Σελίδα · ενότητα | Δράσεις · hero `.eh`, φιλοσοφία `.es`, κλείσιμο `.ef` |
| Σκοπός | Η τελεία πηδά από τη φωτογραφία στον τίτλο. Μετά περπατά το ευρετήριο. Στο τέλος δύο τελείες γίνονται μία |
| Αρχεία · trigger | `events/events.js`, `events.css` · load, scroll, scroll pass |
| Responsive · RM | Βάθος με δείκτη μόνο σε fine pointer · όλα στη θέση τους |
| WordPress | Οι θέσεις μετριούνται από το DOM: αλλαγή τίτλου αλλάζει την τροχιά, χωρίς ρύθμιση |

#### The Thread
| | |
|---|---|
| Σελίδα · ενότητα | Μαζί · hero `.gh` |
| Σκοπός | Μια γραμμή περνά από κάθε πρόσωπο και καταλήγει στην τελεία του τίτλου |
| Αρχεία · trigger | `together/together.js`, `together.css` · load 2,6″, δείκτης έλκει τους κόμβους, scroll τους μαζεύει |
| Responsive · RM | Λιγότεροι κόμβοι και άλλη αφετηρία <900 · γραμμή ήδη σχεδιασμένη |
| Media · WordPress | Έως 7 μικρές αυθεντικές λήψεις · η σειρά `ORDER` είναι σκηνοθεσία |

Στην ίδια σελίδα, το «όλα ξεκίνησαν από μια ιδέα» (`.gs`) ενώνει δύο γραμμές, κίνηση και ταξίδια, σε μία.

#### Manifesto scenes
| | |
|---|---|
| Σελίδα · ενότητα | Μαζί · `.gm`, τέσσερις σκηνές |
| Σκοπός | Το manifesto διαβάζεται μαζί, όχι ως μπλοκ κειμένου |
| Σκηνές | 01 και 04 γραμμές που ανεβαίνουν (IO) · 02 ευρετήριο πέντε ανακαλύψεων με μεγάλο κάδρο (pin 270svh ≥900) · 03 παράθυρο που ανοίγει σε όλη την οθόνη και λέξεις που φωτίζονται (pin 230svh) |
| Responsive | Στο 02 κάτω από 900 το κάδρο μένει sticky και ενεργή είναι η γραμμή κοντά στο σημείο ανάγνωσης |
| RM | Πλήρες κείμενο, στατικές εικόνες |
| WordPress | Το 02 θέλει ίσο αριθμό γραμμών και εικόνων. Το JS τυλίγει λέξεις σε spans: απλό κείμενο, χωρίς inline HTML από editor |

#### Community scene · σένα / you
| | |
|---|---|
| Σελίδα · ενότητα | Μαζί · `[data-gr-word]` |
| Σκοπός | Η λέξη είναι φτιαγμένη από ανθρώπους. Τα γράμματα διαλύονται και μένουν οι στιγμές |
| Αρχεία · trigger | `together.js`, `together.css`, SVG `gr__k` · pin 320svh |
| Responsive | **EL: 4 γράμματα, 4 στιγμές. EN: 3 γράμματα, 3 στιγμές** (`gr__row--3`). Ξεχωριστή σύνθεση σε κινητό |
| RM | Οι φωτογραφίες ανοιχτές, χωρίς γράμματα |
| WordPress | Εικόνες = αριθμός γραμμάτων. Δεν μεταφράζεται αυτόματα. Χρειάζεται `container-type` και `cqw/cqh` |

#### Memory Wall
| | |
|---|---|
| Σελίδα · ενότητα | Along Stories · hero `.sw` |
| Σκοπός | Εννέα prints εμφανίζονται σαν φωτογραφίες και μπαίνουν σε χρονολογική σειρά |
| Αρχεία · trigger | `stories/stories.js`, `stories.css`, `shared/stories-page.js` · load (develop), δείκτης, scroll 172svh |
| Responsive | ≥900 τοίχος που γίνεται σειρά. <900 πέντε prints, χωρίς σειρά |
| RM | Στατικός τοίχος |
| Media · WordPress | `hero.media` ή αυτόματη επιλογή · έως 2 videos, σειρά θέσεων, λεζάντα τόπου και ημερομηνίας |

#### Light Table
| | |
|---|---|
| Σελίδα · ενότητα | Along Stories · `.sm` «Μικρές αναμνήσεις» |
| Σκοπός | Ένας φακός ταξιδεύει πάνω σε contact sheet |
| Αρχεία · trigger | Ίδια · pin, ύψος `100svh + --glides × 30svh` (26svh <900) |
| Responsive · RM | 8 στήλες desktop, 4 κινητό · απλή ακολουθία εικόνων με λεζάντες |
| Media · WordPress | `storyMoments`, αυτόματη συμπλήρωση έως 6, `moments.extra` · **κρύβεται** αν δεν υπάρχει αρκετό αυθεντικό υλικό. Ένα video τη φορά |

#### Closing interactions
| Σελίδα | Κίνηση | Αρχεία |
|---|---|---|
| Αρχική `.b-close` | Η τελεία του «come along.» ανοίγει τελευταία φορά (`--ccx --ccy --cr`) | `b.js` |
| Ταξίδια `.tn` | Το Shared Path σχεδιάζεται μία φορά (IO) | `trips.js` |
| Δράσεις `.ef` | Δύο τελείες συναντιούνται | `events.js` |
| Μαζί `.gi` | Ήπια μετατόπιση φωτογραφίας | `together.js` |
| Stories `.sn` | Φωτογραφία που εμφανίζεται μόνο εν μέρει: δεν έχει συμβεί ακόμη | `stories.js` |
| Single `.tp-fin` | Επιστροφή στο viewfinder | `trip.js` |

RM σε όλες: τελική ή στατική κατάσταση. WordPress: η εικόνα κλεισίματος είναι πεδίο, η κίνηση όχι.

#### Scroll reveals, hover και micro-interactions
| Τύπος | Κανόνας | Αρχεία |
|---|---|---|
| Reveals | `[data-reveal]`: opacity και 18px, 900ms, stagger `--d` × 90ms, μία φορά. Μόνο κάτω από το πρώτο viewport | `base.css`, `engine.js` |
| Founder reveal | Μάσκα, γραμμές, μετά λέξεις (IO .28) | `b.js` |
| Δίπτυχο | Στο hover εμφανίζεται δεύτερη σκηνή. Σε touch μία φορά κατά την είσοδο | `b.css`, `b.js` |
| Αρχείο Ταξιδιών | Preview σε δεσμευμένη στήλη, μόνο ≥1100 με fine pointer | `trips.js` |
| Δοκίμιο Stories | Λεζάντα και φωτογραφία φωτίζουν η μία την άλλη | `stories.js` |
| Κουμπί, `.tline`, nav | §3.4, §3.2 | `base.css`, `b.css` |
| Φόρμα | Tiles, γραμμή πεδίου, swap ένδειξης, loading | `contact.css`, `contact.js` |
| 404 | Σχεδίαση διαδρομής ≤2,4″, μετά μόνο η τελεία «αναπνέει» | `not-found.css` |

Καμία πληροφορία δεν υπάρχει **μόνο** στο hover. Κάθε hover έχει αντίστοιχο focus ή ισοδύναμο σε touch.

**Scroll sequence (`tp-seq`):** ο κώδικας υποστηρίζεται, αλλά καμία εμπειρία δεν τον χρησιμοποιεί σήμερα (`sequence: null`). Δεν είναι μέρος της ορατής εμπειρίας.

---

## 5. Page Templates

Κοινό σε όλες: skip link, header, `main`, footer, ένα `h1`, εναλλαγή `data-tone`. Κάθε σελίδα κρατά τη δική της προσωπικότητα και **δεν** ανάγεται σε κοινό hero ή κοινή κάρτα.

| Template | Προσωπικότητα | Δομή (τόνος) | Ιδιαίτερες απαιτήσεις |
|---|---|---|---|
| **Homepage** | Η βουτιά στην τελεία | Hero (σκούρο) · επόμενο ταξίδι (ανοιχτό) · Reels (σκούρο) · ιδρυτής και κοινό (ανοιχτό) · Δίπτυχο (σκούρο) · Stories · FAQ (ανοιχτό) · come along. (σκούρο) | Δυναμικό επόμενο ταξίδι με empty state. Stories 3, 2, 1 ή καθόλου |
| **Trips Archive** | Beyond Horizons | Hero · επερχόμενα · χάρτης · προηγούμενα · κλείσιμο | Συνθέσεις 0, 1, 2, 3+. Λίστα ισοδύναμη με τον χάρτη |
| **Single Trip** | Inside the Journey | Viewfinder · εμπειρία · postcards · gallery · πρακτικά · πρόσκληση | Αλλάζει με το lifecycle. Ό,τι λείπει κρύβεται |
| **Events Archive** | Beyond the Everyday | The Leap · επερχόμενες · φιλοσοφία · άλμπουμ · πρόσκληση | Εισιτήρια 0, 1, 2, rail 3+. Empty state με εξάμηνο ημερολόγιο |
| **Single Event** | Στον ρυθμό της δράσης | Ίδιο template με Single Trip, The Tide στην εμπειρία | Συνεργάτες, ώρες. Σύντομα πρακτικά και μετά το τέλος |
| **Together** | The People Along the Way | The Thread · ιστορία · αξίες · ιδρυτής · κοινότητα · πρόσκληση | Στατικό storytelling. Οι άνθρωποι από `shared/together.js` |
| **Along Stories** | A Collection of Memories | Memory Wall · συλλογή · Light Table · επόμενη ιστορία | Μόνο αυθεντικό υλικό. Χωρίς αυτόνομες ιστορίες |
| **Contact** | Every Journey Begins Somewhere | Εισαγωγή · φόρμα και τρόποι επικοινωνίας · FAQ πρόσκληση | Χωρίς pin: η φόρμα άμεσα προσβάσιμη |
| **FAQ** | A Little More Clarity | Εισαγωγή · ευρετήριο και ερωτήσεις · πρόσκληση | Στατικό, crawlable markup. Scrollspy, deep links |
| **Legal** | Clear & Considered | Εισαγωγή με στοιχεία εγγράφου · TOC και κείμενο · πρόσκληση | Ήσυχο, εκτυπώσιμο. Κατάσταση προσχεδίου ορατή |
| **404** | Off the path | Μία ενότητα | Χωρίς φωτογραφία. Επιστροφή στην αρχική ή στα ταξίδια |

---

## 6. Κατάσταση συστήματος

| Θέμα | Κατάσταση |
|---|---|
| Πραγματικές συσκευές iOS και Android, Safari, Firefox | Not verified |
| Πλήρες accessibility audit, Core Web Vitals | Pending (Final QA) |
| Legacy CSS στο `b.css` (παλιά heroes, `.b-row`, `.te-b`), `.proto-chip`, `.proto-b` | Implemented, ανενεργό ή παλιό όνομα. Δεν μεταφέρεται ως προδιαγραφή |
| Ετικέτα «Placeholder» (`.ph`) στην εικόνα κλεισίματος της αρχικής | Implemented. Απόφαση πριν το launch |
| Κάρτες, γραμμές και μηνύματα `data-future` («Prototype · …») | Implemented για preview. Αφαιρούνται όταν όλα τα links είναι πραγματικά |

Κάθε αλλαγή στο σύστημα γράφεται εδώ **μόνο** όταν αλλάζει το ίδιο το σύστημα. Το ιστορικό μένει στο [DEVELOPMENT-LOG](DEVELOPMENT-LOG.md).
