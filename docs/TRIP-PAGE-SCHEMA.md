# Single trip page · template & data schema (Stage 06.1)

Ένα κοινό template για κάθε `/trips/{slug}/`: `trips/_trip/` (index.html, trip-head.js, trip.js, trip.css).
- Netlify rewrite: `/trips/*` → `/trips/_trip/index.html` (200). Τα υπάρχοντα αρχεία (π.χ. `/trips/index.html`) έχουν προτεραιότητα.
- Το slug διαβάζεται από το URL. Άγνωστο ή μη δημοσιευμένο slug δείχνει «το ταξίδι δεν βρέθηκε».
- Αγγλικά: `/en/trips/{slug}/`, ίδιο slug, ίδια media, μεταφρασμένα κείμενα (WPML/Polylang). Το template το αναγνωρίζει ήδη.
- Στο WordPress: CPT `trip` + ACF field groups A–E. Το single template αντιστοιχεί σε `single-trip.php`. Δεν υπάρχει page builder.
- Πεδία που λείπουν κρύβουν το αντίστοιχο στοιχείο ή section. Τίποτα δεν συμπληρώνεται με επινοημένο περιεχόμενο.

## Πεδία (shared/experiences.js)
| Ομάδα | Πεδίο | ACF / WP | Σημείωση |
|---|---|---|---|
| **A · Βασικά** | `title`, `slug`, `status` | title, slug, post status | Μόνο `publish` εμφανίζεται. `page: true` = έχει single σελίδα και τα links γίνονται πραγματικά. |
| | `place` (χώρα), `region` | text | Στο hero: «Χώρα · Περιοχή». |
| | `start`, `end`, `timezone` | date, select | Η διάρκεια υπολογίζεται (ημέρες, inclusive). Το «σήμερα» μετριέται στη ζώνη ώρας του ταξιδιού (default Europe/Athens). |
| | `locations[]` | repeater: name, lat, lon, precision | Χάρτης + συντεταγμένες στο viewfinder. |
| | `statusOverride` | select: postponed, cancelled, … | Υπερισχύει της χρονικής κατάστασης. |
| | `availability` | select: open, few, waitlist, full | Ανεξάρτητο από τον χρόνο. Εμφανίζεται μόνο όταν ορίζεται και η συμμετοχή είναι ανοιχτή. |
| | `interest` | true/false | Επιτρέπεται «Δήλωσε ενδιαφέρον». |
| **B · Περιγραφή** | `heroCopy` | textarea | Προαιρετικό. |
| | `summary` | excerpt | Short description. |
| | `journeyTitle`, `journeyText[]` | text, wysiwyg | «Η εμπειρία». Fallback: recap → storyTitle → title, και summary → destinationText. |
| | `destinationText[]` | wysiwyg | Πραγματολογική περιγραφή προορισμού, χωρίς αφήγηση. |
| | `highlights[]` | repeater: title, text, media (image ή video), kind | `kind: "destination"` = στοιχείο προορισμού. Μετά το ταξίδι δεν εμφανίζεται ποτέ ως «όσα ζήσαμε». Δουλεύει με οποιονδήποτε αριθμό, με ή χωρίς media. |
| **C · Media** | `image` | featured image | Κάρτες, χάρτης. |
| | `hero` {image, portrait, video, alt, widths} | image, image, file | Φωτογραφία ή βίντεο. Αρκεί μία φωτογραφία. Το `portrait` είναι προαιρετικό art direction για κινητό. |
| | `mediaKind` | select: destination / trip | `destination` → ετικέτα «Εικόνα προορισμού» στο hero και στο κλείσιμο. |
| | `journeyMedia[]` | gallery (2) | {src, ratio, alt} |
| | `destinationGallery[]` | gallery | Φωτογραφίες προορισμού, με σαφή ετικέτα. |
| | `gallery[]` | gallery (bulk επιλογή, drag & drop σειρά) | Αυθεντικό υλικό ταξιδιού: {src \| video, ratio, alt}. Όταν υπάρχει, αντικαθιστά το destinationGallery. |
| | `closeImage` | image | Κλείσιμο σελίδας. |
| | `sequence` {frames, count, ratio, posterFrame, eyebrow, title, alt} | προαιρετικό | Βλ. παρακάτω. |
| **D · Πρακτικά** | `practical` {price, included[], excluded[], requirements[], equipment[], notes} | group | Εμφανίζονται μόνο τα επιβεβαιωμένα. Όλο το section εμφανίζεται μόνο όσο η συμμετοχή είναι ανοιχτή. |
| **E · Μετά το ταξίδι** | `recap` {title, text[]} | group | Αντικαθιστά το κείμενο της «εμπειρίας» μετά το ταξίδι. |
| | `storyTitle`, `storyExcerpt`, `storyCategory`, `storyImage` | βλ. ALONG-STORIES-RULES.md | |

Media: διαδρομή χωρίς κατάληξη (`folder/name` → `-800.webp`, `-1600.webp`, `-2400.webp` για hero). Videos: `.mp4` + `.webp` poster. Το `ratio` (πλάτος/ύψος) στο WP προκύπτει από τα attachment metadata.

## Lifecycle (ίδιο URL πάντα)
| Κατάσταση | Hero badge | Highlights / Moments | Essentials | CTA |
|---|---|---|---|---|
| upcoming | Επερχόμενο | όσα μας περιμένουν. / μια πρώτη ματιά στον προορισμό. | ναι | Δήλωσε ενδιαφέρον (hero, κλείσιμο) |
| postponed | Αναβλήθηκε | όπως upcoming | ναι | Δήλωσε ενδιαφέρον |
| ongoing | Σε εξέλιξη | όπως upcoming | όχι | Ανακάλυψε τα επόμενα ταξίδια |
| completed | Ολοκληρώθηκε | όσα ζήσαμε. / στιγμές μιας διαδρομής. (μόνο με αυθεντικό gallery) | όχι | Ανακάλυψε τα επόμενα ταξίδια → /trips/#upcoming |
| cancelled | Ακυρώθηκε | όπως upcoming, ποτέ ως completed | όχι | Ανακάλυψε τα επόμενα ταξίδια |

- Η αρχική, τα archives, ο χάρτης και τα Stories διαβάζουν την ίδια κατάσταση και ενημερώνονται αυτόματα.
- QA: με `?asof=YYYY-MM-DD` η σελίδα δείχνει πώς θα είναι εκείνη την ημερομηνία.
- Η φόρμα ενδιαφέροντος (επόμενη φάση) θα δέχεται `/endiaferon/?trip={slug}`. Προς το παρόν ισχύει η preview πολιτική (μήνυμα «Prototype»).

## Scroll sequence (προαιρετικό)
- Καρέ WebP σε φάκελο (`00.webp`…), 720px πλάτος, ≈20KB το καθένα. Φορτώνουν όταν το section πλησιάζει (πρώτα κάθε 16ο, μετά κάθε 4ο, μετά όλα). Το canvas δείχνει το πλησιέστερο καρέ που έχει φορτώσει.
- Static fallback: ένα καρέ, για reduced motion, Save-Data και χωρίς JS.
- Ο Κωνσταντίνος δεν φτιάχνει τίποτα: ανεβάζει ένα βίντεο και τα καρέ βγαίνουν αυτόματα (`ffmpeg … -vf "select=not(mod(n\,3))"` → WebP, βλ. DEVELOPMENT-LOG 06.1). Στο WP μπορεί να γίνει με ένα script στο upload ή χειροκίνητα από εμάς.
