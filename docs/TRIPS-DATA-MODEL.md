# Ταξίδια & δράσεις · data model (Stage 05.1)

Μία καταχώριση ανά ταξίδι ή δράση. Στο prototype βρίσκεται στο `shared/experiences.js` και οι helpers στο `shared/along-data.js`.

Η ίδια καταχώριση τροφοδοτεί όλα τα παρακάτω:
- Homepage: «Το επόμενο κεφάλαιο» και Along Stories.
- /trips/: Upcoming, χάρτης και Completed.
- Σε επόμενη φάση: single page, σελίδα Stories και φόρμα ενδιαφέροντος.

## URLs (δίγλωσση αρχιτεκτονική)
Τα slugs είναι αγγλικά και ίδια και στις δύο γλώσσες. Ο language switcher πηγαίνει στην ίδια διαδρομή με ή χωρίς το `/en/`.

| ΕΛ | EN |
|---|---|
| `/` | `/en/` |
| `/trips/` | `/en/trips/` |
| `/events/` | `/en/events/` |
| `/together/` | `/en/together/` |
| `/stories/` | `/en/stories/` |
| `/contact/` | `/en/contact/` |
| `/faq/` | `/en/faq/` |
| `/participation-terms/` | `/en/participation-terms/` |
| `/privacy-policy/` | `/en/privacy-policy/` |
| `/trips/{slug}/` | `/en/trips/{slug}/` |
| `/events/{slug}/` | `/en/events/{slug}/` |

- Η μετάφραση είναι ξεχωριστή καταχώριση με το ίδιο `slug` (π.χ. WPML/Polylang, translation group).
- Το URL μένει ίδιο πριν και μετά το ταξίδι.
- Οι παλιές διαδρομές `/taxidia/*` και `/draseis/*` κάνουν 301 στη νέα αρχιτεκτονική.

## Πεδία
| Πεδίο | WordPress | Σημείωση |
|---|---|---|
| `type` | CPT `trip` / `event` | |
| `slug` | post slug (αγγλικό, σταθερό) | |
| `status` | post status | Μόνο το `publish` εμφανίζεται. |
| `title`, `place`, `summary`, `image` | title, προορισμός, excerpt, featured image | |
| `start`, `end` | ACF date | Η διάρκεια υπολογίζεται (ημέρες, inclusive). |
| `locations[]` | ACF repeater: name, lat, lon, precision | Μόνο πραγματικές συντεταγμένες του ονομαζόμενου τόπου. Χωρίς συντεταγμένες, η καταχώριση εμφανίζεται μόνο στη λίστα δίπλα στον χάρτη. |
| `availability` | ACF select: open, few, waitlist, full, ή κενό | Εμφανίζεται μόνο όταν έχει οριστεί. Ανεξάρτητο από τον χρόνο. |
| `statusOverride` | ACF select: cancelled, postponed, upcoming, ongoing, completed, ή κενό | Υπερισχύει της χρονικής κατάστασης. |
| `story*` | βλ. ALONG-STORIES-RULES.md | |

## Χρονική κατάσταση
Ισχύει το `statusOverride`, αν έχει οριστεί. Αλλιώς:
- **upcoming:** η έναρξη είναι μετά από σήμερα.
- **completed:** η λήξη είναι πριν από σήμερα.
- **ongoing:** όλες οι άλλες περιπτώσεις.

## Πού εμφανίζεται κάθε κατάσταση
- **Upcoming Journeys:** upcoming, ongoing και postponed. Ταξινόμηση από την πλησιέστερη έναρξη.
- **Completed:** μόνο completed ταξίδια, από το πιο πρόσφατο. Οι δράσεις δεν εμφανίζονται.
- **Cancelled:** δεν εμφανίζεται πουθενά.
- **Χάρτης:** επερχόμενα και ολοκληρωμένα ταξίδια.
  - Τα σημεία ομαδοποιούνται ανά τόπο (πολλά ταξίδια σε ένα σημείο, με μετρητή).
  - Τα ταξίδια με πολλές τοποθεσίες συνδέονται με Shared Path. Η σύνδεση δεν είναι διαδρομή.
