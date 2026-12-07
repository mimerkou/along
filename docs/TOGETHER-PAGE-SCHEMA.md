# /together/ · πεδία περιεχομένου (Stage 08)

Σταθερή σελίδα brand storytelling. Μελλοντικά στο WordPress: μία σελίδα «Μαζί» με ομαδοποιημένα πεδία, χωρίς page builder. Ελληνικά: `/together/`, αγγλικά: `/en/together/` (ίδιο template).

| Ομάδα | Πεδία |
|---|---|
| hero | eyebrow, title, lead, ctaLabel (→ #story), people[] (εικόνα ή video, alt, πηγή), sourceNote |
| story | eyebrow, title, question, loves[2] { word, media, place }, paragraphsBefore[], turn, bothMedia, paragraphsAfter[], wideMedia, today |
| manifesto | eyebrow, title, scenes[4] { text, inlineImages[] { afterWord, image } }, openingImage { landscape, portrait, caption } |
| founder | από `team[]` με kind "founder": name, role, quote, bio[], portrait { src, srcset, alt, credit } ή null (placeholder) |
| team | `team[]` (shared/together.js): id, status, order, kind ("founder", "team", "partner"), name, role, quote, bio[], portrait, links[]. Τα μη-founder εμφανίζονται μόνο όταν υπάρχει τουλάχιστον ένα δημοσιευμένο. |
| community | eyebrow, title, secondary, notes[3], moments[] { image ή video, alt, place }, openPlaceLabel |
| invitation | eyebrow, title, copy, ways[2] { kicker, label, url } |

Κανόνες: μόνο επιβεβαιωμένα πρόσωπα στο `team[]`, κανένα AI πορτραίτο, κανένα testimonial ή στατιστικό χωρίς πηγή. Το brand editorial υλικό (C) δεν παρουσιάζεται ως μέλη της κοινότητας.
