# Δράσεις · schema (Stage 07.1, για το Single Event Template του Stage 08)

Οι δράσεις ζουν στην ίδια πηγή με τα ταξίδια (`shared/experiences.js`, `type: "event"`) και ακολουθούν το ίδιο lifecycle (`shared/along-data.js`): upcoming, ongoing, completed, postponed, cancelled. Η δημοσίευση (`status`) και η διαθεσιμότητα (`availability`) μένουν ανεξάρτητες από τον χρόνο. Βασικά πεδία και κανόνες: `TRIPS-DATA-MODEL.md`.

| Πεδίο | Σημείωση |
|---|---|
| `start`, `end` | Μονοήμερη: ίδια τιμή ή χωρίς `end`. Η διάρκεια υπολογίζεται. |
| `startTime`, `endTime` | Προαιρετικά, "HH:MM" τοπική ώρα. Σε μονοήμερη με ώρες, η διάρκεια δείχνεται σε ώρες (`AlongData.hours`). |
| `region`, `locations[]`, `meetingPoint` | Τοποθεσία, συντεταγμένες, σημείο συνάντησης `{ name, note, lat, lon }`. |
| `practical.difficulty`, `.requirements[]`, `.equipment[]`, `.price`, `.included[]`, `.excluded[]`, `.notes` | Μόνο ό,τι επιβεβαιώνει το along. |
| `highlights[]`, `gallery[]`, `hero` | Ίδια μορφή με τα ταξίδια (`TRIP-PAGE-SCHEMA.md`). |
| `mediaKind` | `event` (αυθεντικό υλικό της δράσης) ή `destination` (εικόνα του τόπου, με την ένδειξη «Εικόνα προορισμού»). |
| `recap` | Προαιρετικός απολογισμός μετά την ολοκλήρωση `{ text[], media[] }`. Δεν δημιουργούνται ξεχωριστά άρθρα. |
| `page` | `false` μέχρι να υπάρξει η single σελίδα. Τα links κρατούν την preview πολιτική. |
| `pageTitle`, `locationLabel`, `heroCopy`, `timeNote` | Stage 07.2: όνομα της δράσης στη σελίδα (κρατά τα κεφαλαία), γραμμή τοποθεσίας, hero copy, ώρες σε κείμενο. |
| `journeyText[]`, `sections.{journey,highlights,moments,final}` | Copy της σελίδας ανά ενότητα (eyebrow, title, copy, cta). Χωρίς τιμή → προεπιλογές του template. |
| `practical.participation` | Π.χ. «Ολόκληρο το διήμερο ή μία ημέρα». Μόνο όσο η δράση δέχεται συμμετοχές. |
| media `source`, `credit` | `ai` → «Ενδεικτική εικόνα · AI», `destination` → «Εικόνα προορισμού», `credit` → πίστωση. Αλλαγή εικόνας = αλλαγή δεδομένων. |
| `illustrativeGallery[]`, `closeImage`, `closeSource` | Προσωρινή, σημασμένη gallery μέχρι να υπάρξει `gallery[]`, και εικόνα κλεισίματος. |

Δεν υπάρχει πρόγραμμα ανά ημέρα. URLs: `/events/`, `/events/{slug}/`, `/en/events/`, `/en/events/{slug}/`.
Όταν μια δράση ολοκληρώνεται, περνά μόνη της στο αρχείο του `/events/` και στο Along Stories της αρχικής.
