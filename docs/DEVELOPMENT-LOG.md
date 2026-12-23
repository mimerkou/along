# along. — Development log

## Stage 02 · Visual prototypes B & D (2026-12-06)
- **Built:** two isolated static prototypes on a shared base (`/shared`: official logo kit SVGs, self-hosted Manrope 200–800, placeholder media, `base.css`, `engine.js` scroll engine). Chooser at `/`.
- **B · Beyond the Ordinary:** dark cinematic. Dot Aperture hero (the dot of "μαζί." opens into the film), Connection Mask for Δολομίτες – Βενετία, pinned horizontal Character Reels, ink-reveal statement with founder, Cocoa programme list with lens preview, "come along." close.
- **D · Beyond the Shared Journey:** Parchment-led, human. Letterbox hero that widens into the film with manifesto subtitles, the Dot travels a "Σήμερα → Ιούνιος 2027" path and opens into the next-trip diptych, pinned chapters Ανακάλυψε/Ζήσε/Μοιράσου with Connection reveals, founder story + Solo/Ζευγάρι/Παρέα tabs, horizontal timeline of past/upcoming trips, "Come along." close.
- **Decisions:** no libraries; CSS custom properties driven by one rAF engine; Travelling Line only on secondary links; separate mobile layouts (bottom-sheet menu in D, native swipe instead of pins in B); reduced motion and no-JS fall back to static compositions; every image/video labelled Placeholder; no invented prices, seats, programmes or testimonials (Dolomites programme & price "Ανακοινώνονται σύντομα"; "Ενδεικτικό κείμενο" flags).
- **Checks:** screenshots at 1440×900, 768×1024, 390×844 and reduced motion (1440) for both; no console errors. Fixed: chip overlap, B mobile hero size, D story stacking/mobile width, portrait opening of the Dot, B/D reduced-motion hero order.
- **Pending:** real photos/video and founder portrait, final copy and EN version, Netlify site (set up by the client, publish dir = root), full a11y/performance audit in Final QA.
- **Commit:** see git history (`Stage 02: B & D visual prototypes`).

## Stage 02.1 · Prototype B targeted refinement (2026-12-07)
- **Founder · The Human Reveal:** replaced the «Γιατί along.» statement + credit with the founder composition (portrait left, eyebrow «Μαζί», «Όλα ξεκίνησαν από δύο μεγάλες αγάπες.», quote, bio, signature) rebuilt in B's type scale and spacing, not copied from D. Bio rewritten without calisthenics (γυμναστής & εκπαιδευτής Pilates; movement + travel as the two loves). One-shot reveal on entry: portrait mask opens from below with monogram settle, headline lines rise staggered, then quote → bio → signature; gentle parallax on the placeholder via a pass scene. No pin, no extra scroll. b-who untouched. Dead ink/credit CSS/JS removed.
- **Trips · Editorial Preview Index:** removed the floating lens. ≥1280px with hover: reserved sticky preview column on the right with a circular aperture (two layers cross-open), caption with date/title and a Placeholder tag, resting Sienna dot when idle; hover and keyboard focus drive it, closes on leave/focus-out and when the filter hides the previewed row. Row grid regrouped (place over status) so titles stay on one line. 900–1279px or no hover: each row opens its own small aperture in a reserved slot (no overlay). Mobile thumbnails unchanged. Reduced motion: simple opacity swap.
- **Checks:** 1440/768/390 plus 1280, 1200, 1100, 1000, 900; scripted overlap test preview vs all index text = 0; titles single-line from 900 up; reduced motion at 1440; no page errors.
- **Pending:** real portrait; Netlify auto-deploy needs the repo linked to the along-travel project (direct upload blocked from this environment).

## Stage 02.1b · Prototype B Olive Grove edition + founder bio (2026-12-07)
- **Bio:** founder text replaced with the client's wording (γυμναστής & εκπαιδευτής Pilates · κίνηση + ταξίδια · εξερεύνηση, ευεξία, ανθρώπινη σύνδεση).
- **Olive Grove:** new B-only tokens `--b-immersive` (#66724E) and `--b-immersive-deep` (#535D3F) replace Cocoa on every large dark surface: page base (no dark flash behind apertures/pins), hero + Dot Aperture, reels, programme, close, mobile menu, scrolled dark header, reel detail mats, founder portrait placeholder; theme-color updated. Photo/video overlays kept. D and shared/base untouched.
- **Contrast (WCAG AA):** Parchment on Olive = 4.54:1, so on Olive all text is full Parchment (muted tokens remapped in dark-tone scope); Sienna on Olive is 1.26:1, so dots, progress marker, nav hover dot, travelling-line dot and preview dot switch to Parchment there; Sienna kept on Parchment surfaces. Index hover no longer dims rows by opacity; the active row deepens to #535D3F (higher contrast). Lang switch on Olive at full opacity with underline for current.
- **Checks:** 1440 full scroll, 768, 390; preview overlap test still 0.
- **Follow-up:** reels «ανακάλυψε» display word reduced to the «μοιράσου» scale (clamp(4rem, 10vw, 10rem)) on desktop; mobile unchanged. Its caption (01 · Discover) moved from over the photo to the right of the word, top-aligned; mobile unchanged.

## Stage 02.2 · Final prototype refinements — Creative Direction locked (2026-12-07)
- **Direction:** B · Beyond the Ordinary / Olive Grove locked. Prototype D removed from the repo (kept in git history); `/` now redirects to `/b/` (netlify.toml 302 + meta refresh); prototype switcher chip removed.
- **Next journey:** four even fact cells (shared hairlines, equal padding, no wraps; «Ανακοινώνονται σύντομα» → «Σύντομα» under «Πρόγραμμα & τιμή»). CTAs: «Δες περισσότερα» (secondary, ghost) and «Δήλωσε ενδιαφέρον» (primary). Future targets kept in `data-future` (`/taxidia/dolomites-venetia-2027/`, `/endiaferon/?trip=dolomites-venetia-2027`); clicks show a polite live note instead of navigating.
- **Reels:** «μοιράσου» in Parchment like the others; added on mobile at the same 18vw scale/overlap as «ανακάλυψε».
- **Hero:** «Πώς ταξιδεύουμε» smooth-scrolls to the reels start (instant under reduced motion) and moves focus to the reels heading. Film control hidden (visibility + opacity, not focusable) until the film fills ~62% of its opening, re-hides on reverse scroll; label/aria mirror the real play/pause events. Mobile hero text lifted into a balanced upper-middle position.
- **Trips:** Φοινικούντα → `data-kind="event"` («Μεσσηνία · Δράση»), filters verified. Gap trips → come along reduced locally (trips bottom padding, close min-height/padding); close's sign bar removed since the footer now carries the brand.
- **Footer:** Parchment editorial footer (primary logo, «More experiences together.», Instagram/FAQ/terms/privacy/email/phone as disabled placeholders until confirmed, real anchors for Ανακάλυψε, dynamic ©year, credit «Branding & Digital Experience by Michalis Merkouris» → michalismerkouris.com with underline-draw hover). Separate tablet and mobile compositions.
- **Selection:** `::selection` Sienna #B56A4D / #17120F, B only.
- **Root:** B now lives at the site root (index.html, b.css, b.js; asset paths updated); `/b/` removed with a 301 to `/`.
- **Follow-up:** come along keeps only «Δήλωσε ενδιαφέρον» (future target `/epikoinonia/`, prototype note on click); footer Instagram → instagram.com/soma.retreatlab, phone +30 697 462 2417 (tel link), «Επικοινώνησε μαζί μας.», copyright «© year along. / travel & beyond». Email still pending.
- **Follow-up:** mobile hero scroll cue «Κύλισε για περισσότερα» (same animated line + fade-out on scroll as the desktop cue; hidden under reduced motion like before). Footer invite → «…ταξιδέψουμε παρέα;».
- **Follow-up:** mobile menu v2 — «Μενού/Κλείσιμο» label with a two-line burger that morphs into an X; header stays above the open menu as the close control (kept in the focus loop, Esc closes, focus returns); ΕΛ / EN moved into the mobile header next to the toggle and removed from the panel; panel CTA now just «Επόμενο ταξίδι». Old dots/close-button CSS removed.
- **Checks:** 1440/768/390 scripted: toggle hidden at start, visible + «Παύση» at film, «Αναπαραγωγή» after pause, hidden again on reverse; CTA lands at reels top with focus; facts equal height; Δράσεις = δράσεις στην ελλάδα + φοινικούντα; no console errors.

## Stage 03.2 · Interactive Visual Exploration · Design Lab (2026-12-07)
- **What:** temporary, isolated `/design-lab/` (index.html, lab.css, lab.js, trips.js) built on the existing assets, tokens, ../b.css and ../shared/engine.js. Root index.html, b.css, b.js and shared/ are untouched. noindex meta + global X-Robots-Tag stay.
- **Selector:** a discreet «Design Lab» pill (bottom-left) chooses Hero (Existing · Living Dot · Συνάντηση), Trips & Events (Existing · Η Διαδρομή · Κοντά / Μακριά · Εποχές) and a content scenario (Ένα ταξίδι · Ταξίδια & δράσεις · Πολλές · Καμία) independently, via URL params (`?hero=h1&te=b&s=many`). Each choice reloads the page so the scroll scenes measure cleanly, then returns you to the hero or to the section.
- **Hero:** H0 is the live Dot Aperture. H1 Living Dot: the Dot of «μαζί.» is an open film window at load (≈.9em desktop, ≈26vw mobile) with a slow breathing ring, and the same scroll expansion from the larger radius. H2 Συνάντηση: three moments (sea, mountain, table) around the title converge one after another into the Dot (first ~34% of the scroll), which then opens into the film. On mobile and tablet they wait in the open field under the CTAs. Reduced motion: H1 shows the poster in the Dot; H2 falls back to the static film.
- **Trips & Events:** rendered by trips.js from one dataset; the type always comes from the item's own taxonomy (a 4-day Zagori trip = Ταξίδι, a 3-day Pelion retreat = Δράση). A: chronological Shared Path, trips above the line (4:5 images) and events below (date-led type), a scroll-driven runner, max 6 stops plus a brand shared-path ending, vertical on mobile. B: Parchment events agenda vs deep-Olive trips lane split by the Travelling Line; hover, focus or the switch gives a lane 62%; mobile = switch + swipe, one lane at a time. C: next 3 seasons with content, sticky season word on rotating Olive / deep Olive / Cocoa bands, ≤3 items per season (one image-led trip), sticky season chips on mobile. Every concept has an empty state and archive links (future /taxidia/, /draseis/).
- **Fixtures:** the only real item is Δολομίτες – Βενετία. Every other experience is fictional, tagged «Test», with a dashed scenario note.
- **Checks:** 1440×900, 768×1024, 390×844 for the hero first frame and mid-reveal for all three, plus the concepts in mixed/many/none. Reduced motion (1440) for each variant; no page errors; root page has no lab elements. Fixed: panel overlapping hero CTAs, H2 circles over the mobile title, C season length, B lead title overflow, mobile A grid placement.
- **Pending:** creative decision; then port the chosen hero/concept into the root and remove /design-lab/.
- **Commit:** `Stage 03.2: isolated Design Lab for hero and Trips & Events concepts`.

## Stage 03.3 · Premium Design Lab refinement (2026-12-07)
- **Scope:** Design Lab only (`/design-lab/`: new heroes.js, lab.js, lab.css, trips.js, index.html). Root page untouched; noindex kept.
- **Four new heroes (H3–H6)** share one copy set (new lead «Ομαδικά ταξίδια και ξεχωριστές δραστηριότητες…») and are injected by heroes.js before the engine starts, so each is a normal pin scene with one progress value `--k`. The existing H0–H2 are still available for comparison.
  - **H3 Ορίζοντας:** a full-bleed cinematic horizon band of film splits the headline; on scroll the two lines part and the band opens to full frame.
  - **H4 Πέρασμα:** a tall arched doorway of film stands on the floor of the frame, the headline steps into it, and scrolling opens the doorway until you have walked through.
  - **H5 Μονοπάτι:** the Shared Path leaves «μαζί» as a tapered brand stroke and leads to a monumental Dot. Both are an SVG clip computed from the real type position. On scroll the mark scales from the Dot until the film fills the frame.
  - **H6 Βουτιά:** the whole frame is a duotone Olive photograph, and the camera dives through the period of «μαζί.» (type scale and colour circle in sync) into the full-colour film.
- **Common to all four:** the film/photo is visible in the first frame, film control in the HUD (H6 after the dive), dedicated mobile compositions, and reduced motion shows the first frame without a pin. The lab selector became a slim left-edge tab so it never covers hero copy.
- **Trips & Events B (selected):** trips lane first (left on desktop, first option on mobile; swipe direction updated). New hierarchy: eyebrow «Το επόμενο κεφάλαιο», title «ο κόσμος μας μεγαλώνει.», supporting copy, category titles «ταξίδια.» «δράσεις.». CTAs to /taxidia/ and /draseis/ kept. Composed empty state for events («κάτι νέο ετοιμάζεται.» + «Οι επόμενες δράσεις μας θα ανακοινωθούν σύντομα.», Shared Path mark, «Θέλω να ενημερωθώ») and the matching empty state for trips. Defaults: te=b, s=one.
- **Checks:** 1440/768/390 first frame plus mid-reveal for H3–H6; B in one/many (1440), one (390), none (768); reduced motion; no page errors; root has no lab elements. Fixed: lab tab overlapping CTAs, H3 lead clipping, H4 title/lead spacing, dots invisible on the Parchment lane (dark-tone remap) and wrapping.
- **Pending:** hero decision; then port the chosen hero + B into the root and remove /design-lab/.

## Stage 03.4 · The Dive refinement · H7 Βουτιά / Refined (2026-12-07)
- **Scope:** Design Lab only (heroes.js, lab.js, lab.css, index.html). H6 kept for comparison. Root untouched, noindex kept, Trips & Events B untouched. Lab defaults are now hero=h7, te=b, s=one, so `/design-lab/` opens on the refined Dive.
- **Typography:** H0's asymmetric composition is rebuilt inside the Dive: title bottom-left at the Cinematic tier (17vh cap on short screens), «εμπειρίες» stepped .9em and «μαζί.» .45em, lead and CTAs in the right column. On mobile the steps are .55em / .28em with the H0 balanced vertical position. No overlaps.
- **Directional mask exit:** each line is its own clip-path mask and the words translate out through one edge while staying solid (no opacity). The order runs outward from the Dot: «μαζί» drops first, then «εμπειρίες» and «περισσότερες» rise with a slight lateral drift, staggered on one eased timeline. The kicker and the lead/CTAs leave through their own masks on the same clock. The Dot stays fixed as the point of the dive and dissolves into the film as the circle passes it.
- **Visual treatment:** the washed look came from H6's treatment, not the media (luminosity blend at 58% over Olive, contrast/brightness filters, an Olive vignette). H7 shows a natural photograph (coast-1600: dark cliffs under the type, teal sea, warm light) with no filters. Only two soft gradients remain (top for the header, bottom for the lead), plus a slightly stronger one on mobile. There is a gentle camera push-in on the photo during the dive. Olive #66724E remains the base surface and the scrolled header.
- **Film line:** «Είτε ξεκινάς μόνος είτε με την παρέα σου, υπάρχει πάντα χώρος για σένα.» rises through the same masks once the film has filled (p .70–.82) and holds for the rest of the 290vh pin (240vh on mobile). It sits bottom-centre, clear of the HUD controls, with a soft shadow for legibility.
- **Video:** the Dot is a live film window from the first frame (playback resumes unless the visitor paused it). The control appears only once the film covers the frame and hides again on reverse scroll. Labels mirror the real play/pause state.
- **Checks:** 1440/768/390 for the first frame, the exit stages and the final state; scripted forward/reverse plus pause/play; reduced motion (static composition, poster in the Dot, no film line); no page errors.
- **Pending:** final approval, then port H7 + B into the root and remove /design-lab/.

## Stage 03.5 — H7 + Trips & Events B στην αρχική (root)
- **Χτίστηκε:** η αρχική σελίδα (root) παίρνει πλέον το H7 «Βουτιά / Refined» και το Trips & Events B «Κοντά / Μακριά» (σενάριο: ένα πραγματικό ταξίδι, άδεια κατάσταση για τις δράσεις). Τα δύο sections είναι static markup βγαλμένο από το lab, χωρίς fixtures ή chips «Test».
- **Δολομίτες – Βενετία μέσα στο B:** η λωρίδα των ταξιδιών δείχνει το επόμενο ταξίδι με τα facts (Ημερομηνίες 3–8 Ιουνίου 2027, Διάρκεια, Μορφή, Πρόγραμμα & τιμή) και τα CTA «Δες περισσότερα» / «Δήλωσε ενδιαφέρον». Η ίδια αλλαγή έγινε και στο lab (trips.js `leadTrip`).
- **Παραμένει:** η ενότητα #next με τους Δολομίτες κάτω από το hero.
- **CSS:** στο τέλος του b.css μπήκαν το κοινό frame `.lx-*`, το H7, τα κοινά Trips, το B και η refinement του, και τα lead/facts. Το `.lab-te` έγινε `.b-trips`.
- **JS:** στο b.js το hero είναι μόνο H7 (dot measure, mask exit, βουτιά, film HUD, delayed play). Το παλιό programme filter αντικαταστάθηκε από το lane switching του B (hover, focus, switch, swipe). Τα data-future links χωρίς δικό τους note γράφουν στο note του section.
- **Preload:** πλέον φορτώνει πρώτα τη φωτογραφία coast (LCP) αντί για το poster του film.
- **/design-lab/:** μένει online και αμετάβλητο ως εργαλείο σύγκρισης.
- **Έλεγχοι:**
  - Screenshots στα 1440/768/390 (hero στην αρχή, trips).
  - H7 forward/reverse, toggle (κρυφό στην αρχή, Παύση/Αναπαραγωγή στο τέλος), reduced motion.
  - Το video παίζει (paused:false).
  - Κανένα JS error.
- **Εκκρεμεί:** πραγματικές σελίδες ταξιδιού και φόρμας ενδιαφέροντος. Final QA.

## Stage 03.5b — Μικροδιορθώσεις αρχικής
- **Hero:**
  - Νέα αρχική εικόνα: τοπίο Teide (teide-800/1600) στη θέση της coast. Το preload ενημερώθηκε. Το λευκό κείμενο διαβάζεται καθαρά στα 1440/768/390.
  - Το cue γράφει πλέον «Κύλισε για περισσότερα» σε όλα τα μεγέθη.
- **Δράσεις (άδεια κατάσταση):** αφαιρέθηκε το «Θέλω να ενημερωθώ». Μένει μόνο το «Όλες οι δράσεις», με το ίδιο tline στυλ με το «Όλα τα ταξίδια».
- **Copy κάτω από «δολομίτες – βενετία»:** ελέγχθηκε όλο το git history. Η ενότητα #next δεν είχε ποτέ κείμενο κάτω από τον τίτλο. Η μόνη περιγραφή του ταξιδιού είναι η γραμμή «Ιταλία · Βουνό, νερό και πόλη σε έξι ημέρες.», η οποία υπάρχει στην κάρτα του B. Αναμένεται το κείμενο από τον Μιχάλη.
- **Lab:** οι ίδιες αλλαγές πέρασαν και στο /design-lab/ (heroes.js, trips.js).

## Stage 03.5c — Overlay hero, θέση τίτλου, copy Δολομιτών, CTA δράσεων, χωρίς φίλτρο
- **Hero, overlay:**
  - Η αρχική φωτογραφία έχει πλέον ομοιόμορφο ελαφρύ veil: .24 στο desktop και .16 στο mobile, πάνω από τα υπάρχοντα gradients.
  - Το παράθυρο του film στην τελεία ξεκινά με το ίδιο veil, ώστε το πέρασμα από τη φωτογραφία στο βίντεο να είναι ομαλό. Το veil σβήνει με το `--k` όσο ολοκληρώνεται η βουτιά, άρα το βίντεο καταλήγει φυσικό.
- **Hero, τίτλος:** κατέβηκε λίγο. Στο desktop με `margin-bottom: -7vh` στο `.lx-zoom`. Στο tablet και στο mobile με τις γραμμές του grid 1.25fr/.75fr.
- **Δολομίτες – Βενετία:** το copy του Μιχάλη μπήκε κάτω από τον τίτλο στο #next (`.b-next__lede`) και στη θέση της σύντομης γραμμής στην κάρτα του B.
- **«Όλες οι δράσεις»:** η κινούμενη τελεία ήταν Parchment πάνω σε Parchment (από το dark-tone remap). Τώρα είναι Sienna, ίδια συμπεριφορά με το «Όλα τα ταξίδια».
- **Φίλτρο Ταξίδια/Δράσεις:**
  - Αφαιρέθηκε.
  - Στο mobile οι δύο λωρίδες εμφανίζονται η μία κάτω από την άλλη.
  - Στο desktop μένει η εναλλαγή πλάτους στο hover και στο focus.
- **Lab:** οι αλλαγές αυτού του βήματος έγιναν μόνο στην αρχική. Το lab έμεινε ως έχει.
- **Έλεγχοι:**
  - Screenshots hero στα 1440/768/390.
  - Βουτιά στα 1440 σε p=.12/.25/.5.
  - Trips στα 1440 και 390.
  - Κεφαλίδα #next.
  - Κανένα JS error.

## Stage 03.5d — Mobile: reels intro και burger
- **«Ο χαρακτήρας του ταξιδιού» (mobile):**
  - Το intro δεν είναι πλέον ψηλό slide με κενό από πάνω.
  - Γίνεται header πάνω από τα 01–03, μέσω grid στο track.
  - Μένει sticky όσο κάνεις swipe στα κεφάλαια από κάτω.
  - Μια λεπτή hairline το δένει με τα κεφάλαια.
  - Το desktop δεν αλλάζει.
- **Burger:**
  - Από την αρχή δείχνει δύο άνισες γραμμές: πάνω 100%, κάτω 60% με δεξιά στοίχιση.
  - Στο άνοιγμα γίνονται ομαλά Χ, με transition σε width και rotate.
  - Στο hover γίνονται ίσες, μόνο σε συσκευές με hover, άρα δεν «κολλάει» το hover στο touch.
- **Έλεγχοι στα 390:** intro και swipe στο τέλος του track, burger κλειστό/ανοιχτό, κανένα error.

## Stage 03.5 — Next Chapter Creative Enhancement (Design Lab)
- **Χτίστηκε:** απομονωμένο lab στο /design-lab/chapter/. Είναι αντίγραφο της αρχικής, όπου μόνο το #trips αντικαθίσταται από το chapter.js. Επιλογές στο panel:
  - Υπάρχον (B)
  - 1 · Δίπτυχο
  - 2 · Ευρετήριο
  - 3 · Ημερολόγιο φωτός
  - Σενάρια 0 / 1 / 5 / 20
  - Default: Δίπτυχο με ένα ταξίδι και 0 δράσεις.
- **Δίπτυχο (εξέλιξη του B):**
  - Δύο φωτογραφικοί κόσμοι που ανταλλάσσουν πλάτος.
  - Δεύτερη σκηνή με κάθετο mask από κάτω προς τα πάνω.
  - Το πρόγραμμα φαίνεται ως 12 μηνιαία ticks.
  - Στο touch η αλλαγή σκηνής γίνεται μία φορά, όταν μπαίνει στο view.
- **Ευρετήριο:**
  - Φωτεινό editorial index με δύο τεράστιες λέξεις.
  - Σε ηρεμία η φωτογραφία είναι μέσα στη λέξη (background-clip: text).
  - Στο hover επιστρέφει το μελάνι και ανοίγει ένα contact strip τριών φωτογραφιών που ακολουθεί τον κέρσορα.
  - Στο mobile το strip είναι μόνιμο, με staggered mask reveal.
- **Ημερολόγιο φωτός:**
  - Κάθε κατηγορία είναι μία φωτογραφία κομμένη στους επόμενους 12 μήνες.
  - Οι μήνες με εμπειρίες «ανοίγουν» το φως και είναι links προς φιλτραρισμένη λίστα.
  - Στην είσοδο του section το πέπλο σηκώνεται μήνα-μήνα.
  - Στο mobile οι μήνες γίνονται 12 οριζόντιες λωρίδες.
- **Κανόνες περιεχομένου:**
  - Πουθενά τίτλοι προορισμών ή copy του Next Journey. Μόνο πλήθος και μήνας.
  - Με 0 δράσεις η φωτογραφική επιφάνεια μένει πλήρης.
  - Χρησιμοποιήθηκαν φωτογραφίες που δεν εμφανίζονται αλλού στην αρχική.
- **Έλεγχοι:**
  - Screenshots στα 1440/768/390 για όλες τις προτάσεις.
  - Σενάρια 0/1/5/20.
  - Hover states.
  - Reduced motion.
  - CTA notes.
  - Κανένα JS error.
- **Root:** ανέπαφο σε αυτό το stage.
- **Εκκρεμεί:** επιλογή πρότασης από τον Μιχάλη και μετά port στην αρχική.

## Stage 03.5a — Το lab μόνο για Ταξίδια & Δράσεις
- **/design-lab/:** πλέον είναι το lab του «Το επόμενο κεφάλαιο». Οι παλιές επιλογές (heroes H0–H7, concepts A/B/C, σενάρια hero) είναι πια εγκεκριμένες και αφαιρέθηκαν. Τα αρχεία τους μένουν στο git history.
- **/design-lab/chapter/:** κάνει 301 redirect στο /design-lab/.
- **Άνοιγμα:** η σελίδα ανοίγει κατευθείαν στο section.
- **Root:** ο τίτλος του browser έγινε «along. — travel & beyond» (έφυγε το «Prototype B»).
- **Έλεγχοι:** τρεις προτάσεις + υπάρχον στα 1440 και 390, panel, CTA notes, reduced motion. Κανένα error.

## Stage 03.6 — Next Chapter: Final Design Integration (N1 · Δίπτυχο)
- **Χτίστηκε:** το εγκεκριμένο N1 αντικαθιστά το παλιό section B στην αρχική (#trips). Μένουν η σύνθεση, η art direction και τα interactions:
  - ανταλλαγή πλάτους στο hover/focus
  - δεύτερη σκηνή με κάθετο mask
  - reveal στο touch όταν μπαίνει στο view
- **Τελικά κείμενα του Μιχάλη:** eyebrow, τίτλος, supporting copy, και για κάθε κατηγορία headline, περιγραφή και CTA («Ανακάλυψε τα ταξίδια μας» / «Ανακάλυψε τις δράσεις μας»).
- **Image treatment:**
  - Το veil του hero (ομοιόμορφο .24 και top gradient .38→0 στο 22%).
  - Το bottom gradient βαθαίνει (.62→.3→0 στο 56%), μόνο όσο χρειάζεται για το περισσότερο copy.
  - Στο mobile: .2 ομοιόμορφο και bottom .74→.46→0 στο 68%.
  - Τα χρώματα μένουν φυσικά.
- **Δυναμικό πρόγραμμα:** κάθε μισό έχει `data-upcoming="YYYY-MM,…"`. Από αυτό το b.js γράφει το status και τα 12 ticks για τον κυλιόμενο χρόνο που ξεκινά από τον τρέχοντα μήνα. Με 0 εμπειρίες εμφανίζεται μήνυμα «ανακοινώνονται σύντομα» και η φωτογραφία μένει πλήρης. Το markup κρατά static fallback.
- **Design Lab:** αφαιρέθηκε. Το /design-lab/* κάνει 301 redirect στο /. Όλα τα αρχεία του μένουν στο git history.
- **Εκκρεμεί για Final QA:** οι παλιοί κανόνες CSS του B (`.te-*`) στο b.css δεν χρησιμοποιούνται πλέον. Καθαρίζονται στο Final QA.
- **Έλεγχοι:**
  - Screenshots στα 1440 (και hover), 768 και 390.
  - Status και ticks από τα δεδομένα.
  - Κανένα JS error.

## Stage 03.6a — Καθαρισμός Δίπτυχου
- **Διόρθωση λάθους της ενσωμάτωσης:** η αντικατάσταση του παλιού B είχε σταματήσει στο πρώτο εσωτερικό `</section>`. Αυτό άφηνε κάτω από το Δίπτυχο τον άξονα και τη λωρίδα «δράσεις» του B. Αφαιρέθηκαν, με επιβεβαίωση του Μιχάλη.
- **Λωρίδα 12 μηνών:** αφαιρέθηκε κατά αίτημα, μαζί με το markup και τον κώδικα στο b.js. Η δυναμική γραμμή status (πλήθος και πρώτος μήνας, ή «ανακοινώνονται σύντομα») μένει.
- **Έλεγχοι:** 1440 και 390, status από τα δεδομένα, κανένα error. Το section κλείνει σωστά πριν το Closing CTA.

## Stage 04.1 — Along Stories / The Featured Journal
- **Χτίστηκε:** νέα ενότητα #stories ανάμεσα στο «Το επόμενο κεφάλαιο» και το come along. Είναι editorial spread σε Parchment:
  - **Featured:** ψηλό κάδρο 4:4.25 σε 7 στήλες, meta (αριθμός, κατηγορία, προορισμός), μεγάλος τίτλος, excerpt, CTA.
  - **Ιστορία 02:** κάθετο κάδρο 3:4 στις στήλες 10–12.
  - **Ιστορία 03:** οριζόντιο κάδρο 3:2 στις στήλες 8–12, στο κάτω μέρος της στήλης.
  - Hairlines Cocoa 14%, λεπτομέρειες σε Sienna (αριθμοί, τελείες).
  - Τα κείμενα της ενότητας και οι τρεις ιστορίες είναι ακριβώς του Μιχάλη, ως editorial placeholders. Δεν προστέθηκαν μαρτυρίες ή περιστατικά.
- **Motion (ήρεμο):**
  - Τα κάδρα ανοίγουν από πάνω προς τα κάτω με mask, ενώ η εικόνα κάνει settle από 1.14 σε 1.02.
  - Οι λεζάντες και το head εμφανίζονται με stagger.
  - Αργό parallax της εικόνας μέσα στο κάδρο (±5%).
  - Στο hover: zoom της εικόνας, υπογράμμιση του τίτλου, τελεία στο CTA.
  - Χωρίς pin. Με JS off ή reduced motion η σύνθεση εμφανίζεται κανονικά.
- **Video:** το `.st-media` δέχεται `<video muted loop playsinline data-autoplay>` στη θέση της εικόνας. Το autoplay και η παύση εκτός οθόνης γίνονται από το engine.
- **Δυναμικό:** έως 3 `[data-story]` (με data-date). Το b.js ορίζει `data-count` σε 1, 2 ή 3:
  - **3:** το spread.
  - **2:** η δεύτερη ιστορία πιάνει όλη τη δεξιά στήλη.
  - **1:** οριζόντιο spread.
  - **0:** η ενότητα κρύβεται.
  - Στο WordPress: title, category, image/video, excerpt, date, σύνδεση με ταξίδι/δράση, featured on homepage, single URL.
- **Mobile/tablet:** μία μεγάλη featured και δύο compact previews (thumbnail 4:5 + κατηγορία + τίτλος) με hairlines.
- **Links:** preview navigation policy (data-future και note). Μελλοντικά /istories/ και /istories/{slug}/.
- **Έλεγχοι:**
  - Screenshots στα 1440/768/390.
  - Σενάρια 3/2/1/0 στα 1440 και 1 στα 390.
  - Hover.
  - Κανένα JS error.
- **Επόμενο:** Συχνές ερωτήσεις, ανάμεσα στο Stories και το come along.

## Stage 04.1b — Along Stories: πιο κομψή σύνθεση με χαρακτήρα
- **Featured ιστορία:**
  - Φαρδύ κάδρο 16:11, σε 8 από τις 9 στήλες.
  - Ο προορισμός («σλοβενία.») τρέχει κάθετα δίπλα στο κάδρο, σε Olive, σαν ράχη περιοδικού, με reveal μέσω mask.
  - Η λεζάντα κάθεται σε Parchment plate που «κόβει» το κάτω μέρος της φωτογραφίας.
- **Στήλη δεξιά:** δύο ιστορίες κλιμακωτά. Η 02 σε κάδρο 4:5, η 03 σε 5:4 με στοίχιση δεξιά.
- **Προσαρμογή:**
  - Με 2 ιστορίες, η 02 κάθεται μόνη της στη στήλη, στοιχισμένη κάτω.
  - Με 1, το spread ανοίγει σε όλο το πλάτος (2:1).
  - Με 0, το section κρύβεται.
- **Mobile:** ίδια ιδέα. Κάδρο με ράχη δίπλα και plate που μπαίνει μέσα στη φωτογραφία, και από κάτω δύο compact previews.
- **Hover:** αφαιρέθηκε το underline των τίτλων. Τώρα ο τίτλος αλλάζει απαλά σε Olive και η εικόνα κάνει ελαφρύ zoom.
- **Φωτογραφία Σλοβενίας:** έγινε group-rest.
- **ASSET BLOCKLIST:** το `shared/media/lake-jump-*` δεν χρησιμοποιείται πουθενά στο site, ούτε ως demo, κατά οδηγία του Μιχάλη.
- **Το CSS** του 04.1 αντικαταστάθηκε πλήρως από αυτό το block.
- **Έλεγχοι:**
  - Screenshots 1440/768/390.
  - Σενάρια 3/2/1, και 1 στα 390.
  - Hover.
  - Κανένα error.

## Stage 04.2 — Along Stories: αυτόματο αρχείο εμπειριών
- **Αλλαγή αρχιτεκτονικής:** το Along Stories δεν έχει πια δικές του ιστορίες. Διαβάζει τα κοινά Ταξίδια και τις Δράσεις από το `shared/experiences.js`, την ίδια πηγή που δίνει πλέον και τους επερχόμενους μήνες στο «Το επόμενο κεφάλαιο».
- **Επιλογή:**
  - Featured: τελευταίο ολοκληρωμένο ταξίδι.
  - Θέση 02: προτελευταίο ταξίδι.
  - Θέση 03: τελευταία δράση.
  - Οι κενές θέσεις συμπληρώνονται με τις πιο πρόσφατες υπόλοιπες ολοκληρωμένες εμπειρίες, χωρίς διπλά.
  - Ταξινόμηση κατά ημερομηνία ολοκλήρωσης.
  - Με 0 εμπειρίες η ενότητα κρύβεται.
  - Επερχόμενα, ακυρωμένα και draft δεν εμφανίζονται ποτέ.
- **Editorial πεδία** (storyTitle, storyExcerpt, storyCategory, storyImage): είναι προαιρετικά, με fallback στα βασικά. Τα εγκεκριμένα κείμενα, οι κατηγορίες και οι φωτογραφίες των τριών παρουσιάσεων μεταφέρθηκαν αυτούσια ως αρχικές τιμές.
- **Δεδομένα:** η Σλοβενία, το Μαρόκο και η Φοινικούντα έχουν placeholder ημερομηνίες (σημειωμένες ως `placeholder` στο αρχείο).
- **Links:** οδηγούν στις single σελίδες των εμπειριών (/taxidia/…, /draseis/…), με την preview policy. Το «Όλες οι ιστορίες» οδηγεί στο /istories/.
- **Design, copy, animations:** ίδια. Το static markup μένει ως fallback χωρίς JS.
- **Κανόνες για WordPress:** docs/ALONG-STORIES-RULES.md.
- **Έλεγχοι:**
  - Screenshots 1440/390, ίδια με πριν.
  - Σενάρια: default, χωρίς δράσεις, 1 ταξίδι + 2 δράσεις, ακυρωμένο/draft, καμία ολοκληρωμένη (κρυφό).
  - Κανένα error.

## Stage 04.2a — Along Stories: χωρίς κάθετο spine, νέο CTA

- **Built:** αφαιρέθηκε το μεγάλο κάθετο όνομα προορισμού (`.st-place`) από markup, JS render και CSS. Ο προορισμός μένει μόνο στο meta line.
- **Rebalance:** desktop: το featured frame πιάνει όλο το πλάτος της στήλης του (16:10.5) και η caption plate κόβει μέσα στο κάδρο από τη στήλη 4 και μετά. Με 1 ιστορία το frame γίνεται 2.2:1 και η plate ξεκινά από τη στήλη 7.
- **Mobile/tablet:** η plate πατάει πάνω στο κάδρο (−3.5rem, εσοχή 12% στο mobile και 30% στο tablet). Frame 4:4.6 στα 390 και 3:2.1 στα 768.
- **Copy:** το CTA του featured story άλλαξε από «Διάβασε την ιστορία» σε «Δείτε περισσότερα» (static fallback + render στο b.js).
- **Checks:** στιγμιότυπα του #stories σε 1440/768/390. Τα scn.js data scenarios περνούν (def, noEvents, oneTrip2Ev, cancelledDraft, none).
- **Pending:** καθαρισμός των υπολειμμάτων `.st-place` και `.te-*` στο Final QA. Επόμενο: FAQ ανάμεσα στο Stories και το come along.

## Stage 04.3 — Before you join us (FAQ)

- **Built:** νέα ενότητα `.fq#faq` ανάμεσα στο Along Stories και το «come along.». Χρησιμοποιεί το εγκεκριμένο copy αυτούσιο και τις πέντε ερωτήσεις του brief.
- **Σύνθεση:** στο desktop, ασύμμετρο 12-column grid: intro και CTA στις στήλες 1–5, accordion στις στήλες 7–12. Στο mobile/tablet η σειρά είναι intro → accordion → CTA. Χρησιμοποιούνται μόνο λεπτές hairlines, χωρίς κάρτες, σκιές ή φωτογραφίες. Μια hairline στην κορυφή χωρίζει την ενότητα από το Stories, που είναι επίσης Parchment.
- **Accordion:** single-open, όλες μπορούν να κλείσουν, η 01 είναι ανοιχτή από προεπιλογή. Το ύψος κινείται με `grid-template-rows` 0fr→1fr σε 520ms με `--ease-io`. Η απάντηση εμφανίζεται με opacity και vertical reveal. Το plus γίνεται minus με περιστροφή. Η ενεργή ερώτηση παίρνει Olive, το νούμερο Sienna, και η επάνω hairline γεμίζει με Olive. Οι CSS transitions αντιστρέφονται από την τρέχουσα θέση, οπότε τα γρήγορα κλικ δεν κάνουν flicker. Όταν κλείνει ένα item πιο πάνω, ένα rAF κρατά σταθερή την ερώτηση που πατήθηκε (drift 0px).
- **A11y:** κάθε ερώτηση είναι button μέσα σε h3, με `aria-expanded` και `aria-controls`. Κάθε απάντηση είναι region με `aria-labelledby`. Τα κλειστά panels έχουν `visibility: hidden`. Πλοήγηση με ↑ ↓ Home End. Χωρίς JS όλες οι απαντήσεις είναι ανοιχτές, και σε reduced motion οι αλλαγές γίνονται χωρίς κίνηση.
- **Data:** το `shared/faq.js` (`window.ALONG_FAQ`) περιέχει για κάθε ερώτηση: question, answer, order, showOnHomepage, status. Η αρχική δείχνει έως 5 ερωτήσεις με status publish και showOnHomepage, ταξινομημένες κατά order. Αν δεν υπάρχει καμία, η ενότητα κρύβεται. Στο WordPress: CPT faq + menu_order + ACF true/false. Το FAQPage schema θα το αναλάβει το SEO plugin.
- **CTA:** το «Όλες οι συχνές ερωτήσεις» οδηγεί στο /syxnes-erotiseis/ με την preview navigation policy.
- **Checks:** 1440/768/390. Ελέγχθηκαν: άνοιγμα και κλείσιμο, όλες κλειστές, 5 γρήγορα κλικ, πλήκτρα, Enter, CTA note, σειρά ενοτήτων. Κανένα console error.
- **Pending:** αυτόνομη σελίδα FAQ και WordPress integration σε επόμενη φάση.

## Stage 04.3a — Along Stories CTA copy

- Το CTA του featured story (Σλοβενία) άλλαξε από «Δείτε περισσότερα» σε «Δες περισσότερα» (static fallback + render στο b.js). Δεν άλλαξε τίποτα άλλο.

## Stage 04.3b — Reels: «ζήσε» στην κορυφή της εικόνας (mobile/tablet)

- Στο mobile και στο tablet (≤899px) το «ζήσε» δεν είναι πια κάθετο. Κάθεται οριζόντια στην πάνω άκρη της εικόνας, όπως το «ανακάλυψε» και το «μοιράσου».
- Και οι τρεις λέξεις έχουν πλέον το ίδιο μέγεθος (16.4vw αντί για 18vw). Έτσι το «ανακάλυψε» χωρά στην κάρτα του: πριν ξεχείλιζε 28px και ακουμπούσε το «ζήσε».
- Το desktop έμεινε όπως ήταν. Checks: 390 και 768. Τα πλάτη των λέξεων μετρήθηκαν ίσα με το πλάτος της κάρτας.

## Stage 05.1 — Ταξίδια / Beyond Horizons (/trips/)

- **Built:** η σελίδα `/trips/` (ελληνικά) με το εγκεκριμένο copy αυτούσιο. Header, menu και footer είναι κοινά με την αρχική, με active state στα «Ταξίδια».
- **Page voice:** η γραμμή του ορίζοντα.
  - **Hero:** το κάδρο ανοίγει από μια λεπτή οριζόντια ζώνη. Ο τίτλος βγαίνει πάνω και κάτω από τη γραμμή και η Dot ταξιδεύει «πέρα από τον ορίζοντα». Η κίνηση γίνεται μία φορά στο load, χωρίς pin.
  - Οι φωτογραφίες ανοίγουν από την ίδια ζώνη.
  - Ρυθμός ενοτήτων: hero → Parchment → Cocoa (χάρτης) → Parchment (index) → Olive (ήρεμο κλείσιμο με Shared Path).
- **Upcoming:** αποδίδει σενάρια 0 (empty state + επικοινωνία), 1 (featured), 2 (ασύμμετρο ζεύγος) και 3+ (featured + editorial rows με «Περισσότερα ταξίδια»).
  - Τα ταξίδια εμφανίζονται κατά πλησιέστερη έναρξη.
  - Το stamp ημερομηνιών, οι ημερομηνίες και η διάρκεια υπολογίζονται από τα δεδομένα.
  - Η διαθεσιμότητα εμφανίζεται μόνο όταν έχει οριστεί.
- **Χάρτης (signature):**
  - **Χαρτογραφία:** Natural Earth 1:50m, απλοποιημένη, Equal Earth (`shared/world.js`, generator στο `tools/map/`).
  - **Pins:** HTML buttons. Επερχόμενο = Sienna dot σε Parchment δαχτυλίδι με halo. Ολοκληρωμένο = ανοιχτό δαχτυλίδι. Η διάκριση γίνεται με σχήμα, όχι μόνο με χρώμα.
  - **Ομαδοποίηση:** όταν ένας τόπος έχει πολλά ταξίδια, το pin δείχνει μετρητή και η κάρτα δείχνει ‹ ›. Τα ταξίδια με πολλές τοποθεσίες ενώνονται με dotted Shared Path, που δεν είναι διαδρομή.
  - **Κίνηση:** fly-to, zoom ±, «Όλα τα σημεία», «Όλος ο κόσμος» και drag. Στο touch το drag είναι μόνο οριζόντιο, ώστε το scroll της σελίδας να μένει native.
  - **Εναλλακτική επιλογή:** λίστα προορισμών με keyboard και aria-pressed.
  - **Χωρίς συντεταγμένες:** η καταχώριση εμφανίζεται μόνο στη λίστα.
- **Completed:** το Editorial Preview Index του 02.1 εξελιγμένο.
  - Σε fine pointer και ≥1100px υπάρχει reserved preview column με reveal από τον ορίζοντα, χωρίς επικάλυψη του κειμένου.
  - Στο mobile/touch κάθε row έχει thumbnail.
  - Φίλτρο ανά έτος όταν υπάρχουν πάνω από ένα έτη, και 6 rows ανά σελίδα. Μόνο ταξίδια, χωρίς δράσεις.
- **Data:** στο `shared/experiences.js` προστέθηκαν slug, locations, availability και statusOverride, και τα URLs έγιναν /trips/{slug}/ και /events/{slug}/.
  - Νέος helper `shared/along-data.js`.
  - Η αρχική αγνοεί πλέον τις ακυρώσεις και τις αναβολές.
  - Κανόνες στο docs/TRIPS-DATA-MODEL.md. Τα 301 `/taxidia/*` και `/draseis/*` είναι στο netlify.toml.
- **Αρχική:** άλλαξαν μόνο links. Το Ταξίδια (nav, menu, footer, μισό του Δίπτυχου) πηγαίνει στο /trips/, και τα data-future στα νέα αγγλικά slugs (/stories/, /faq/, /events/).
- **Checks:** 1440/768/390.
  - Σενάρια δεδομένων: 0, 1, 2 και πολλά (8 επερχόμενα, ακυρωμένο, αναβολή, χωρίς συντεταγμένες, 2 ταξίδια στο ίδιο σημείο, 4 έτη).
  - Χάρτης: pin, λίστα, zoom, κόσμος, fit, πλήκτρα, drag.
  - Index: hover preview χωρίς επικάλυψη, φίλτρο έτους.
  - Hero CTA: smooth scroll και focus.
  - Κανένα console error και κανένα οριζόντιο overflow. Τα scenarios του Along Stories στην αρχική περνούν.
- **Pending:** αγγλικές σελίδες (/en/), single trip template, φόρμα ενδιαφέροντος, WordPress. Οι συντεταγμένες της Σλοβενίας και του Μαρόκου είναι σε επίπεδο χώρας (placeholder ταξίδια).

## Stage 05.1a — Χάρτης σε όλο το section

- Αφαιρέθηκε η σταθερή δεξιά στήλη (κάρτα επόμενου ταξιδιού + λίστα). Ο χάρτης απλώνεται πλέον edge-to-edge σε όλο το πλάτος (16:7.4, min 520px).
- Η προεπισκόπηση δεν ανοίγει από μόνη της. Εμφανίζεται ως κάρτα πάνω στον χάρτη (κάτω δεξιά) όταν πατηθεί pin ή προορισμός, και κλείνει με × ή Esc (το focus επιστρέφει στο σημείο). Στο mobile η κάρτα μπαίνει κάτω από τον χάρτη.
- Η λίστα «Όλοι οι προορισμοί» μεταφέρθηκε κάτω από τον χάρτη, σε δύο στήλες (Επερχόμενα / Ολοκληρωμένα) στο desktop και tablet και σε μία στο mobile. Παραμένει η εναλλακτική επιλογή χωρίς χάρτη.
- Checks: 1440/768/390. Ελέγχθηκαν άνοιγμα από pin και λίστα, ‹ › όπου υπάρχουν πολλά ταξίδια ανά σημείο, Esc και ×, zoom, fit και κόσμος, drag. Κανένα error.

## Stage 05.1b — Χάρτης: φίλτρο ανά έτος

- Τη λίστα «Όλοι οι προορισμοί» αντικατέστησε φίλτρο έτους. Τα έτη υπολογίζονται από τα δεδομένα (σήμερα 2027 · 2026) και ταξινομούνται φθίνουσα.
- Προεπιλογή είναι το έτος του πλησιέστερου επερχόμενου ταξιδιού. Αν δεν υπάρχει, το πιο πρόσφατο έτος.
- Το επιλεγμένο έτος φιλτράρει μαζί τη λίστα, τα pins, το μετρητή ανά σημείο, το Shared Path και το υπόμνημα. Ο χάρτης κάνει fly-to στα σημεία του έτους και η ανοιχτή κάρτα κλείνει.
- Με ένα μόνο έτος, το φίλτρο κρύβεται.
- Checks: 1440/768/390 και τα σενάρια default, πολλά έτη (5) και χωρίς επερχόμενα. Η εναλλαγή έτους δοκιμάστηκε με pin και κάρτα. Κανένα error.

## Stage 05.1c — Χάρτης: όλες οι χρονιές πάντα ορατές

- Ο χάρτης δείχνει πλέον τα σημεία από όλες τις χρονιές. Του επιλεγμένου έτους είναι πλήρη. Των άλλων ετών είναι μικρότερα, αχνά, χωρίς halo και χωρίς μετρητή, και το υπόμνημα τα εξηγεί ως «Άλλες χρονιές».
- Η διάκριση επερχόμενο/ολοκληρωμένο με σχήμα παραμένει. Τα ίδια σημεία ενώνονται ανά τόπο, ώστε ο χάρτης να μη γεμίζει.
- Η αρχική προβολή χωράει όλα τα σημεία. Η αλλαγή έτους μετακινεί τον χάρτη μόνο αν κάποιο σημείο του έτους είναι εκτός οθόνης.
- Ένα κλικ σε αχνό σημείο αλλάζει πρώτα το έτος και μετά ανοίγει την κάρτα.
- Checks: 1440/768/390 και το σενάριο με 5 έτη. Κανένα error.

## Stage 05.1d — Εκεί που ταξιδέψαμε: αρχείο ανά έτος

- Η λίστα δείχνει τα 6 πιο πρόσφατα ολοκληρωμένα ταξίδια. Το κουμπί «Περισσότερα ταξίδια (N)» φέρνει τα επόμενα 6 κάθε φορά.
- Ευρετήριο ετών «Αρχείο»: Όλα · 2026 · 2025 … ως μεγάλες λέξεις (800) με μικρό αριθμό ως εκθέτη και sienna τελεία κάτω από το ενεργό. Το στυλ είναι editorial, διαφορετικό από τα pills του χάρτη.
- Το ευρετήριο εμφανίζεται μόνο από 3 έτη και πάνω. Σήμερα, με 2 έτη, μένει κρυφό. Προεπιλογή είναι το «Όλα» και η αλλαγή έτους επαναφέρει τη σελιδοποίηση.
- Στο mobile το ευρετήριο είναι μία γραμμή με οριζόντιο scroll.
- Checks: 1440/768/390 με mock δεδομένα 4 ετών (12 ταξίδια) και με τα default. Δοκιμάστηκαν τα «Όλα», 6+6 με load more και το φίλτρο 2024 (3). Κανένα error.
- Pending: τα ίδια με το 05.1.

## Stage 05.2 — Photography & media integration (αρχική, /trips/)

- Αξιολογήθηκε όλο το αυθεντικό υλικό: 88 φωτογραφίες και 48 videos, με ανάλυση, EXIF/GPS και contact sheets. Τα χύμα αρχεία και 4 clips του φακέλου Σλοβενία είναι Μαρόκο. Όλα τα videos είναι κάθετα.
- Hero: μπήκε η home-hero-proposition04 (μπλε ουρανός, πράσινη κορυφογραμμή, 4 άτομα) μετά από δοκιμή των 03/04/06 στο πραγματικό hero. Οι 02/05 είναι 1040/720px, πολύ μικρές για full-bleed. Η προέλευση της 04 θέλει επιβεβαίωση. Τα AI prompts για την τελική εικόνα είναι στο MEDIA-REGISTER.
- Hero film: νέο μοντάζ 25″ από 12 αυθεντικές λήψεις (Σλοβενία και Μαρόκο) με ενιαίο grade και dissolves. Desktop 16:9 από λωρίδα κάθε κάθετου κάδρου, κινητό/tablet portrait με το πλήρες κάθετο καρέ (`<source media>`). Περίπου 3MB το καθένα.
- Αυθεντικές φωτογραφίες: reels (Vintgar / γουρούνες στο ηλιοβασίλεμα / πρωινό και τσάι μέντας), Δίπτυχο «ταξίδια» (Bled / ριάντ), Stories και αρχείο /trips/ (Σλοβενία, Μαρόκο), κάρτες χάρτη.
- Αφαιρέθηκαν οι ετικέτες placeholder μόνο από αυθεντικό υλικό. Στον χάρτη η ετικέτα μπαίνει πλέον μόνο σε εικόνες της ρίζας του `shared/media/`.
- Νέα: `docs/PHOTOGRAPHY-GUIDELINES.md` (μόνιμη στρατηγική), `docs/MEDIA-REGISTER.md` (χρήση, προέλευση, κρατημένα για single, prompts, scroll-sequence), `tools/media/build-photos.py`, `tools/media/build-film.py`.
- Checks: 1440/768/390 για hero film (σωστή πηγή ανά συσκευή, autoplay), reels, Δίπτυχο, Stories, /trips/ (χάρτης και κάρτα, αρχείο). Κανένα 404 και κανένα console error.
- Pending: φωτογραφίες Δολομιτών/Βενετίας (licensed), Δίπτυχο «δράσεις», Φοινικούντα, founder, τελική AI εικόνα hero. Επίσης οι ημερομηνίες και τοποθεσίες Σλοβενίας/Μαρόκου στα δεδομένα είναι placeholders, ενώ τα EXIF δίνουν τις πραγματικές.

## Stage 05.2a — Πιο δυνατές φωτογραφίες Σλοβενίας και Μαρόκου

- Άλλαξαν οι φωτογραφίες στα Along Stories και στο αρχείο και preview του /trips/. Σλοβενία: λίμνη Bled με το νησί και την εκκλησία (SI 6360) στη θέση του μονοπατιού στο λιβάδι. Μαρόκο: φανάρια στο σουκ του Μαρακές (1603) στη θέση του στενού της μεδίνας.
- Οι προηγούμενες επιστρέφουν στα κρατημένα για τις single σελίδες. Το MEDIA-REGISTER ενημερώθηκε.
- Checks: Stories στα 1440/390, αρχείο /trips/ στα 1440. Κανένα error.

## Stage 05.2b — FAQ heading, come along aperture

- FAQ: το eyebrow έγινε «Πριν ξεκινήσουμε μαζί» και ο τίτλος «όσα θέλεις να γνωρίζεις.». Το copy έμεινε ίδιο.
- Come along: ο κύκλος ανοίγει από την τελεία και, όσο μεγαλώνει, κατεβαίνει στο κάθετο κέντρο του section, στο ίδιο ύψος με το copy. Ο οριζόντιος άξονας μένει ως είχε.
- Checks: 1440/768/390. Το κέντρο του κύκλου και του copy συμπίπτουν (269/269, 248/248, 217/217 px). Κανένα error.

## Stage 05.2c — FAQ τίτλος χωρίς μοναχική τελεία

- Ο τίτλος «όσα θέλεις να γνωρίζεις.» έσπαγε σε 3 γραμμές στο desktop και η τελεία έμενε μόνη της. Το max-width έγινε 12ch (από 9ch) και η τελευταία λέξη δένει με την τελεία (b-nowrap).
- Checks: 1024/1280/1366/1440/1920 → 2 γραμμές, 768 → 1 γραμμή, 390 → 2 γραμμές.

## Stage 05.2d — Δίπτυχο: smooth hover

- Διάγνωση: όταν αλλάζει το πλάτος των δύο μισών, το overlay με τα gradients ξαναζωγραφιζόταν σε κάθε frame. Γι' αυτό ~1 στα 3 frames ξεπερνούσε τα 25ms. Επιπλέον η δεύτερη εικόνα (lazy και κρυμμένη με clip-path) φορτωνόταν και αποκωδικοποιούνταν πάνω στο πρώτο hover.
- Fix: το overlay μένει σταθερό σε πλάτος viewport. Τα gradients είναι μόνο κάθετα, οπότε το αποτέλεσμα είναι ίδιο. Οι εικόνες προφορτώνονται και αποκωδικοποιούνται 800px πριν φτάσει το section, και τα layers τους έγιναν compositor layers.
- Checks: πρώτο hover στα 1440: από 19–21 αργά frames σε 0–1. Σύγκριση στιγμιότυπων rest/hover πριν και μετά: οπτικά ίδια.

## Stage 06.1 — Single Trip Experience «Inside the Journey»

- Ένα κοινό template για κάθε `/trips/{slug}/` στο `trips/_trip/`, με Netlify rewrite. Υλοποιήθηκαν τρία ταξίδια: δολομίτες – βενετία (επερχόμενο), Σλοβενία και Μαρόκο (ολοκληρωμένα). Schema και lifecycle: `docs/TRIP-PAGE-SCHEMA.md`.
- Signature: το viewfinder. Ο προορισμός φαίνεται σε olive duotone και ένα κάδρο κάμερας δείχνει το αληθινό χρώμα. Το κάδρο ακολουθεί λίγο τον δείκτη και με το scroll ανοίγει σε full bleed. Στο κλείσιμο η εικόνα ξαναμαζεύεται στο κάδρο, σαν bookend.
- Sections: η εμπειρία (ασύμμετρο editorial με parallax), highlights (sticky stacked postcards, με ή χωρίς media), moments (justified gallery που δείχνει μόνο ολόκληρες σειρές, «Δες όλο το υλικό», lightbox με FLIP, πλήκτρα, swipe και video), essentials (μόνο επιβεβαιωμένα πεδία), τελική πρόσκληση.
- Scroll sequence στη Σλοβενία: η Μπλεντ από ψηλά, 64 καρέ από το IMG_6007 (≈1.3MB, lazy). Static fallback για reduced motion και Save-Data.
- Lifecycle με ζώνη ώρας. Μετά το ταξίδι τα CTA και τα πρακτικά κρύβονται και οι τίτλοι αλλάζουν. Τα στοιχεία προορισμού δεν εμφανίζονται ποτέ ως «όσα ζήσαμε».
- Δεδομένα: οι ημερομηνίες και οι τοποθεσίες Σλοβενίας (28/4–2/5/2026, Μπλεντ, Λιουμπλιάνα) και Μαρόκου (6–11/10/2026, Εσαουίρα, Μαρακές) πάρθηκαν από τα EXIF/GPS. Θέλουν επιβεβαίωση. Τα κείμενα είναι πραγματολογικά και τα highlights μόνο όσα δείχνει το υλικό.
- Αρχική «Το επόμενο ταξίδι»: μία φωτογραφία Δολομίτες και μία Βενετία. Στο /trips/ Upcoming και στον χάρτη: Cadini. Πραγματικά links προς τις 3 σελίδες από αρχική (Next Journey, Stories), Upcoming, χάρτη και Completed. Η φόρμα παραμένει preview (`/endiaferon/?trip={slug}`).
- Media: `tools/media/build-photos.py` (+ φάκελος dolomites-venice), 7 video loops 720p. Η χρήση καταγράφηκε στο MEDIA-REGISTER.
- Checks: 1440/768/390 για όλα τα sections και των 3 σελίδων. Lightbox: άνοιγμα, πλήκτρα, Esc, επιστροφή focus, view all. Lifecycle με `?asof`, 404 slug. Αρχική και /trips/ χωρίς errors. Χωρίς οριζόντιο overflow.
- Pending: επιβεβαίωση ημερομηνιών/τοποθεσιών και άδειας των demo φωτογραφιών Δολομιτών, recap κείμενα (ομάδα E), πρακτικά Δολομιτών, φόρμα ενδιαφέροντος, αγγλική έκδοση.

## Stage 06.2 — Feedback στις single σελίδες και στο αρχείο του /trips/

- Δολομίτες – Βενετία: τα Experience highlights έχουν πλέον εικόνα. Δολομίτες: κορυφές (04), Βενετία: κανάλι με τη σκουόλα (10). Οι δύο εικόνες έφυγαν από το gallery, που τώρα έχει 3, ώστε να μην επαναλαμβάνονται.
- Σλοβενία: αφαιρέθηκε το scroll sequence της Μπλεντ (δεδομένα και καρέ). Το template εξακολουθεί να το υποστηρίζει ως προαιρετικό.
- /trips/ «Journeys we've shared»: η εικόνα του hover μπορούσε να «κολλήσει» ή να δείξει λάθος ταξίδι σε γρήγορες εναλλαγές, γιατί ένα καθυστερημένο cleanup από προηγούμενο hover έκρυβε το τρέχον layer. Τώρα κάθε εναλλαγή έχει token και η εικόνα αποκαλύπτεται μετά το decode. Οι εικόνες προφορτώνονται στο πρώτο hover.
- Checks: γρήγορες εναλλαγές hover A→B→A στα 1440 δείχνουν πάντα το σωστό ταξίδι, ενώ το mouse leave και η επιστροφή λειτουργούν σωστά. Highlights Δολομιτών στα 1440/390, Σλοβενία χωρίς errors.

## Stage 06.3 — Hero copy των trip pages: σβήνει ενώ κυλά η σελίδα

- Το hero μένει pinned μόνο όσο ανοίγει το κάδρο (150svh, 140svh στο κινητό) και μετά φεύγει μαζί με τη σελίδα. Το κείμενο αρχίζει να σβήνει περίπου 160px (~2 βήματα ροδέλας) αφού ξεκινήσει να κινείται και σβήνει ενώ ανεβαίνει. Δεν υπάρχει πια στάσιμη φάση.
- Checks: μέτρηση opacity και θέσης του τίτλου ανά 100px scroll στα 1440 και 390.

## Stage 07.1 — Δράσεις «Beyond the Everyday» (/events/)

- Νέα σελίδα `events/` (index, events.css, events.js), με δική της φωνή: ορμή. Η Τελεία πηδά, περιμένει, πλησιάζει και συναντά.
- Hero «The Leap»: φωτεινό Parchment hero. Τρεις στιγμές μπαίνουν με ελατήριο και κινούνται σε διαφορετικό βάθος με τον δείκτη και το scroll. Η Τελεία φεύγει από το άλμα και προσγειώνεται ως τελεία του «καθημερινότητα.». Χωρίς pin, το CTA πάει στο Upcoming.
- Upcoming: «passes» με διάτρηση (Shared Path). 1 = φαρδύ, 2 = ασύμμετρο ζεύγος, 3+ = λωρίδα με drag, βέλη, πρόοδο και «Δες όλες» (grid). Επιμελημένο empty state: ημερολόγιο έξι μηνών με την Τελεία να περιμένει. Το CTA πάει στο αρχείο και κρύβεται χωρίς ολοκληρωμένες δράσεις.
- The Along Spirit «Closer»: pinned σκηνή σε Olive. Οι φωτογραφίες ξεκινούν μακριά, στο σημείο φυγής, και έρχονται δίπλα σου με τις τέσσερις θεματικές. Στο reduced motion μένει στατικό μωσαϊκό.
- Αρχείο «Album»: εκτυπώσεις που «εμφανίζονται» (χρώμα) και ισιώνουν στο hover. Η νεότερη είναι μεγάλη. Φίλτρο έτους όταν υπάρχουν πάνω από ένα έτη, load more ανά 6. Χωρίς ολοκληρωμένες δράσεις το section κρύβεται.
- Κλείσιμο: δύο τελείες ακολουθούν το Shared Path από αντίθετες πλευρές και γίνονται η τελεία του τίτλου.
- Δεδομένα: η Φοινικούντα επεκτάθηκε (Μεσσηνία, ώρες, σημείο συνάντησης, practical, recap, `page: false`), `AlongData.time/hours`, «Επερχόμενη» για τις δράσεις. Schema: `docs/EVENT-PAGE-SCHEMA.md`. Media: MEDIA-REGISTER (07.1).
- Πλοήγηση: το «Δράσεις» (header, menu, footer, μισό Δίπτυχου) πάει πλέον στο /events/ από αρχική, /trips/ και trip pages. Τα single event links κρατούν την preview πολιτική. Noindex παραμένει.
- QA aids: `?asof=`, `?up=N`, `?done=N` (δοκιμαστικές καταχωρίσεις με ένδειξη Test, μόνο με παράμετρο).
- Checks: 1440/768/390 για όλα τα sections. Σενάρια 0/1/2/5 επερχόμενες και 1/9 ολοκληρωμένες (φίλτρο έτους, load more). Κανένα console error και κανένα 404 σε /, /trips/, /events/, χωρίς οριζόντιο overflow.
- Pending: αυθεντικές φωτογραφίες και επιβεβαιωμένες ημερομηνίες της Φοινικούντας. Η 08 είναι 702px και θέλει επιβεβαίωση ότι δείχνει τη Φοινικούντα. Single Event Template (Stage 08).

## Stage 07.1a — Δράσεις: τυπογραφική συνοχή, «events», νέο The Along Spirit

- Τίτλοι ίδιοι με τους αντίστοιχους των /trips/ και single trip: hero = `.th__title` (και οι δύο γραμμές, κινητό 12.4vw, με το «καθημερινότητα.» να μικραίνει μόνο όσο χρειάζεται για να χωρέσει), section titles = `.t-title`, κλείσιμο = `.tn__title`, τίτλοι δράσεων = `.tu-title` / `.tu-card .tu-title`.
- Eyebrows: Along Events, Upcoming Events, Events we’ve shared.
- The Along Spirit «The Path Nearby»: αντί για το collage, ήρεμο editorial split σε Olive. Το κείμενο μένει sticky αριστερά, οι φωτογραφίες περνούν δεξιά (ανοίγουν από μια κάθετη γραμμή, ήπιο parallax) και κάτω από το copy ένα λεπτό Shared Path με τις τέσσερις θεματικές. Η Τελεία περπατά πάνω του και σταματά στη θεματική της φωτογραφίας που βλέπεις. Στο κινητό: απλή ροή με captions. Το copy έμεινε ίδιο.
- Ο τίτλος της δράσης στο αρχείο (π.χ. φοινικούντα) δεν έχει πλέον underline στο hover.
- Hero: το tracking (−.05em) και το line-height (.86) υπολογίζονται πλέον στο μέγεθος κάθε γραμμής, όπως στο /trips/. Πριν υπολογίζονταν στο μέγεθος του h1, άρα τα γράμματα απείχαν περισσότερο και ο τίτλος έδειχνε μεγαλύτερος.
- Checks: 1024/1280/1440/1920 (το hero copy δεν ακουμπά τον τίτλο), 1440 και 390 για το Spirit, κανένα error.

## Stage 07.1b — Φοινικούντα: Full Moon SUP Yoga

- Η καταχώριση πήρε το πραγματικό περιεχόμενο της δράσης από την ανακοίνωση στο `soma-old/text/` και στο `retreats.json`: Full Moon SUP Yoga, παραλία Μαυροβούνι, 28–29/8/2026, έναρξη 19:30. Το copy προέρχεται από το πρόγραμμα (SUP yoga, beach yoga, floating relaxation, διαλογισμός της Πανσελήνου).
- Φωτογραφία: η αεροφωτογραφία με τις σανίδες SUP του Nikos Tsiak (`soma-old/images/snapgram.io_download-file-0xf8d7us.jpg`, `foinikounta/full-moon-sup`), με credit στην εκτύπωση. Η 08 (`foinikounta/bay`) μένει διαθέσιμη για τη single σελίδα.
- Νέα πεδία `subtitle`, `partners[]`, `imageCredit`. Το «Σε συνεργασία με» δείχνει τη Δέσποινα Χρονοπούλου, Yoga & Pilates instructor, που αναφέρεται στην ανακοίνωση μαζί με τον Κωνσταντίνο. Θέλει επιβεβαίωση.
- Το «Παραθαλάσσιο χωριό…» κρατήθηκε στο `destinationText` για τη single event page και δεν εμφανίζεται πλέον στην κάρτα.
- Checks: αρχείο στα 1440/390, κανένα error.

## Stage 07.2 — Single Event Experience (/events/{slug}/)

- Ένα κοινό template για όλες τις single experience σελίδες: το εγκεκριμένο Single Trip Template (`trips/_trip/*`) σερβίρει πλέον και τις δράσεις. Νέο κέλυφος `events/_event/index.html` και Netlify rewrite `/events/*`. Ίδιο Viewfinder hero, stacked postcards, justified gallery, lightbox, motion. Μόνο οι ετικέτες και οι διαδρομές αλλάζουν ανά είδος (`K` στο trip.js). Το `/en/events/{slug}/` αναγνωρίζεται ήδη από τον resolver.
- Ενότητες: Hero, Η εμπειρία, Highlights, Moments, The Essentials, Final Invitation. Όσες δεν έχουν περιεχόμενο κρύβονται. Το copy κάθε ενότητας μπορεί να έρθει από τα δεδομένα (`sections.*`, απλά πεδία για WordPress).
- Essentials για δράσεις: ημερομηνίες, διάρκεια (ώρες σε μονοήμερη), ώρες, τοποθεσία, σημείο συνάντησης, δυσκολία, συμμετοχή, τιμή, παροχές, προϋποθέσεις, εξοπλισμός. Μετά την ολοκλήρωση μένουν μόνο ημερομηνίες, διάρκεια, ώρες και τοποθεσία, χωρίς CTA συμμετοχής.
- Πρώτη εφαρμογή: Full Moon SUP Yoga Retreat, Φοινικούντα (`page: true`), με το copy του brief και τα έξι highlights της ανακοίνωσης. Δεν εμφανίζεται ο παλιός αριθμός κρατήσεων ούτε το «limited spots».
- Media: 8 AI-generated illustrations (`foinikounta/ai-*`, `tools/media/build-foinikounta.py`) με ορατή σήμανση «Ενδεικτική εικόνα · AI» σε hero, εμπειρία, κάρτες, gallery, lightbox και κλείσιμο. Η αεροφωτογραφία του Nikos Tsiak (με credit) και η 08 του κόλπου («Εικόνα προορισμού»). Οι πηγές δηλώνονται ανά εικόνα (`source`, `credit`): η αντικατάσταση με το υλικό του Κωνσταντίνου είναι αλλαγή μόνο στα δεδομένα. Το `illustrativeGallery` μένει χωριστό από το αυθεντικό `gallery[]`, που το αντικαθιστά αυτόματα.
- Links: /events/ και Along Stories της αρχικής δείχνουν πλέον στη σελίδα (μέσω `page: true`). Τα λεκτικά των archives δεν άλλαξαν.
- Trip pages: ίδια εμφάνιση. Μικρό fix: η σελίδα «δεν βρέθηκε» δεν πετά πλέον JS error.
- Checks: 1440/768/390 για όλα τα sections, lightbox (άνοιγμα, βέλη, Esc), `?asof=2026-08-01` (επερχόμενη: CTA και πλήρη Essentials), /events/nope/, regression σε Σλοβενία και Δολομίτες, /events/, αρχική. Κανένα console error ή 404, χωρίς οριζόντιο overflow.
- Pending: αυθεντικές φωτογραφίες/videos της δράσης, ο φάκελος `finikounda-demo-media` (δεν βρέθηκε στον υπολογιστή), άδεια της `mavrovouni-beach-peloponnesos.jpg` (δεν χρησιμοποιήθηκε), επιβεβαίωση συνεργάτιδας, αγγλική έκδοση, WordPress.

## Stage 07.2a — «Η εμπειρία» των δράσεων, συνεργασία, links

- «Η εμπειρία» στις δράσεις (`tp-j--ev`, «The Tide»): ο τίτλος ανοίγει το section χωρίς κενό από πάνω, δίπλα το «Σε συνεργασία με» (Δέσποινα Χρονοπούλου, Yoga & Pilates instructor), ημερομηνίες και τόπος. Από κάτω μια γραμμή θάλασσας που φουσκώνει με το scroll, με την Τελεία να την ακολουθεί. Ύστερα το κείμενο σε δύο στήλες και ένα πανόραμα που ανοίγει από τον ορίζοντα, με μια κάρτα-φωτογραφία που ανεβαίνει πάνω του. Reduced motion: στατική γραμμή και Τελεία. Τα trip pages κρατούν την εγκεκριμένη σύνθεση.
- Media: μόνο ό,τι υπάρχει στο «full moon sup yoga». Η `mavrovouni-beach-peloponnesos.jpg` μένει εκτός.
- Links: τα στατικά (pre-JS) links της Φοινικούντας στην αρχική και στο /events/ δείχνουν πλέον στη σελίδα. Τα «Επικοινώνησε μαζί μας» (/trips/, /events/, empty state) και το «Δήλωσε ενδιαφέρον» του come along πάνε στη στήλη Επικοινωνία του footer (`#contact`) αντί για σημείωμα preview. Έλεγχος όλων των links σε 7 σελίδες: κανένα 404 και κανένα anchor που λείπει. Ως preview μένουν μόνο οι σελίδες που δεν υπάρχουν ακόμη: φόρμα ενδιαφέροντος, Stories, FAQ, EN.
- Checks: 1440/768/390 στο νέο section, reduced motion, click στα CTA επικοινωνίας, κανένα error ή overflow σε 7 σελίδες × 3 πλάτη.

## Stage 08 — Μαζί «The People Along the Way» (/together/)

- Νέα σελίδα `together/` (index, together.css, together.js) και `shared/together.js` (δεδομένα ομάδας). Φωνή της σελίδας: σύνδεση. Το Shared Path γίνεται κλωστή ανάμεσα σε ανθρώπους.
- Hero «The Thread»: Cocoa, επτά αυθεντικά πρόσωπα (Σλοβενία, Μαρόκο, ένα μικρό loop video) ως τελείες γύρω από τον τίτλο. Η κλωστή σχεδιάζεται μέσα από αυτούς, η Τελεία την ακολουθεί και γίνεται η τελεία του «μοιραζόμαστε.». Τα πρόσωπα πλησιάζουν τον δείκτη και η κλωστή λυγίζει ζωντανά. Με το scroll μαζεύονται πιο κοντά. Το CTA πάει στην ιστορία.
- How It All Began «Two Loves»: η ερώτηση σε Manrope 300, «η κίνηση» (olive) και «τα ταξίδια» (terracotta) με δική τους εικόνα/video. Δύο γραμμές κατεβαίνουν με την ανάγνωση και συναντιούνται στο «Μέχρι που συνειδητοποίησε…». Μετά συνεχίζουν ως μία μέχρι τη φωτογραφία της ομάδας («Σήμερα…»). Χωρίς ημερομηνίες.
- Manifesto «Read Together»: τέσσερις σκηνές με το εγκεκριμένο κείμενο. Οι λέξεις φωτίζονται καθώς διαβάζεις και η Τελεία ανοίγει μικρά παράθυρα μέσα στις προτάσεις (φάλαινες, βουνοκορφές, ηφαιστειακά τοπία, πολιτισμοί). Στην τρίτη σκηνή ένα παράθυρο ανοίγει σε όλη την οθόνη (ηλιοβασίλεμα στον Ατλαντικό, pin 230svh).
- Meet Konstantinos «Portrait Letter»: Olive, placeholder πορτραίτου (monogram, «σύντομα»), δύο γραμμές σχεδιάζουν το κάδρο από την κορυφή και συναντιούνται κάτω, στο «η κίνηση / τα ταξίδια». Quote, όνομα, ρόλος, bio σε δύο στήλες. Η ομάδα/συνεργάτες εμφανίζονται μόνο αν υπάρχει δημοσιευμένο μέλος (`team[]`).
- There Is Room for You «The Open Place»: τοίχος με αυθεντικές στιγμές (2 videos, 3 φωτογραφίες) και το copy σε τρεις στήλες με διαφορετικό ρυθμό. Μία θέση μένει ελεύθερη: «υπάρχει χώρος για σένα.». Χωρίς testimonials ή αριθμούς.
- Κλείσιμο «The Path Continues»: η τελεία του «μαζί.» γίνεται ξανά διαδρομή, μαζεύει τελείες-ανθρώπους και διχάζεται προς τα δύο CTA (/trips/, /events/). Hover τονίζει τον αντίστοιχο κλάδο.
- Πλοήγηση: το «Μαζί» (header, menu, footer) πάει στο /together/ από όλες τις σελίδες. Η αρχική δεν έχει founder CTA, οπότε δεν άλλαξε τίποτα στο design της. Noindex παραμένει.
- Media: `tools/media/build-together.py`, φάκελος `shared/media/together/` (≈6.4MB). Λεπτομέρειες στο MEDIA-REGISTER (Stage 08). Schema: `docs/TOGETHER-PAGE-SCHEMA.md`.
- Checks: 1440/768/390 για όλα τα sections, reduced motion (όλο το κείμενο ορατό, στατική σκηνή), CTA hero (scroll και focus), nav σε 4 σελίδες, κανένα console error, κανένα 404, χωρίς οριζόντιο overflow.
- Pending: πραγματικό πορτραίτο του Κωνσταντίνου (αλλαγή μόνο στο `team[0].portrait`), αγγλική έκδοση /en/together/, WordPress.

## Stage 08.1 — Μαζί: βελτιώσεις μετά το review

- Hero: background σε Olive (ήπιο radial φως στο κέντρο), η κλωστή σε Parchment, τα πρόσωπα με λεπτό Parchment δαχτυλίδι. Στον δείκτη τα δαχτυλίδια γίνονται terracotta.
- Manifesto: το word-by-word reveal έφυγε από τις πεποιθήσεις 01, 02 και 04. Οι εικόνες μέσα στο κείμενο αφαιρέθηκαν.
  - 01 «Spread»: η πρώτη πρόταση σε μεγάλο μέγεθος ανεβαίνει μία φορά, γραμμή-γραμμή. Δίπλα της μια αυθεντική φωτογραφία ανοίγει από κάτω, και το υπόλοιπο κείμενο ακολουθεί σε lead.
  - 02 «Discovery index»: το εισαγωγικό κείμενο και πέντε γραμμές, μία για κάθε ανακάλυψη, με λατινική αρίθμηση. Η γραμμή στην οποία βρίσκεσαι (με scroll ή hover) ανοίγει τη φωτογραφία της σε μεγάλο sticky κάδρο 4:5 με wipe. Στο κινητό το κάδρο κολλάει πάνω (16:10, έως 36svh). Το εγκεκριμένο κείμενο παραμένει αυτούσιο.
  - 03: η σκηνή που ανοίγει έμεινε ίδια, η αρχική εικόνα είναι μεγαλύτερη (48vw έως 680px, 78vw στο κινητό).
  - 04: η πρόταση ανεβαίνει γραμμή-γραμμή, χωρίς reading effect.
- Κλείσιμο: ένα CTA, «Έλα μαζί μας». Μέχρι να υπάρξει η σελίδα /contact/ οδηγεί στη στήλη Επικοινωνία του footer (`#contact`). Η διαδρομή φεύγει από την τελεία του «μαζί.», μαζεύει τελείες και μπαίνει στο CTA. Δεξιά υπάρχει brand editorial φωτογραφία (together-13) σε αψίδα, που αποκαλύπτεται με ήπιο parallax.
- Media: νέα `b-people`, `d-ocean`, `d-peaks` (together-14), `d-volcanic`, `d-cultures`, `d-new` (together-15), `i-together` (together-13). Αφαιρέθηκαν τα `m-*` των inline εικόνων.
- Checks: 1440/768/390 στα sections που άλλαξαν, reduced motion, nav, κανένα error ή overflow.

## Stage 08.2 — Μαζί: δεύτερος γύρος βελτιώσεων

- What We Believe In 01: ίδιο μέγεθος και βάρος με το 02 (clamp 1.7–3.1rem, 700), χωρίς lowercase.
- 02 «Discovery index»: στο desktop γίνεται pinned σκηνή (420svh). Η πρόοδος του scroll περνάει τις πέντε γραμμές μία-μία, οπότε το κάδρο δεν φεύγει πια πριν από τις δύο τελευταίες. Το κάδρο μεγάλωσε (όλο το ύψος της οθόνης, 4:5) με μεγάλο αριθμό 01–05 που κυλάει, πέντε μπάρες προόδου και ήπιο Ken Burns. Αριστερά της λίστας μια λεπτή ράγα (Shared Path) γεμίζει και η Τελεία στέκεται στη γραμμή που διαβάζεις. Οι ανενεργές γραμμές σβήνουν στο 30%.
- Hover: προεπισκόπηση της γραμμής, και όταν ο δείκτης φύγει από τη λίστα (όχι από κάθε γραμμή) επιστρέφει στη θέση του scroll. Έτσι δεν τρεμοπαίζει πια. Διορθώθηκε και μια σύγκρουση ονομάτων στο JS που κρατούσε την Τελεία ακίνητη. Στο κινητό μένει η sticky λύση με το κάδρο λίγο μεγαλύτερο (16:11, 40svh).
- You Belong Here «The Circle»: ο τίτλος και δύο notes επάνω. Από κάτω μια pinned σκηνή (300svh), όπου πέντε αυθεντικές στιγμές (2 φωτογραφίες, 3 videos) έρχονται από τις άκρες, κλείνουν σε κύκλο πάνω σε μια διακεκομμένη τροχιά και αφήνουν μία θέση ανοιχτή. Εκεί προσγειώνεται η Τελεία. Στο κέντρο εμφανίζονται το «υπάρχει χώρος για σένα.» και το τρίτο note. Η φωτογραφία με τους ξαπλωμένους στο λιβάδι (c-meadow) έφυγε, μπήκαν τα videos v-wetsuits (Μαρόκο) και v-helmets (Σλοβενία). Σε κινητό, reduced motion και χωρίς JS: απλό grid με τη θέση στο τέλος.
- Our Story Continues: έφυγε η διακεκομμένη διαδρομή με τις τελείες, και το CTA «Έλα μαζί μας» είναι πλέον το κοινό `btn btn--light` (όπως στο /events/). Έμεινε η φωτογραφία σε αψίδα.
- Αρχική: στο section «Μαζί» προστέθηκε το CTA «Γνώρισέ μας» (`btn btn--ghost`) προς /together/, κάτω από την υπογραφή, με την ίδια σειρά εμφάνισης.
- Checks: 1440/768/390 στα sections που άλλαξαν, hover στη λίστα, reduced motion, κανένα console error ή 404, χωρίς οριζόντιο overflow.
- Pending: σελίδα /contact/ (το CTA δείχνει προσωρινά στο `#contact`), πραγματικό πορτραίτο Κωνσταντίνου.

## Stage 08.3 — You Belong Here «σένα» + ροή στο 02

- You Belong Here: ο κύκλος αντικαταστάθηκε από τη σκηνή «σένα». Η λέξη είναι γραμμένη σε τεράστια Manrope 800 και κάθε γράμμα είναι παράθυρο σε μια αυθεντική στιγμή (σ: δείπνο στο Μαρακές, έ: κράνη στη Σλοβενία, ν: στολές στο Μαρόκο, α: χαλάρωση στην Εσαουίρα). Τα γράμματα είναι SVG mask, ένα ανά panel.
- Στο scroll (pin 320svh) τα γράμματα μεγαλώνουν και διαλύονται, και ανοίγουν τέσσερα portrait panels με ήπιο κλιμακωτό ρυθμό και captions. Ακολουθούν το «υπάρχει χώρος για σένα.» και το τρίτο note. Ο τίτλος και τα δύο notes μένουν πάνω, όπως πριν.
- Reduced motion και χωρίς JS: τα τέσσερα panels και το κείμενο εμφανίζονται κατευθείαν, χωρίς mask. Στο κινητό η ίδια σκηνή, σε τέσσερις στενές λωρίδες.
- What We Believe In 02: το pin μίκρυνε (420→270svh) και οι γραμμές μοιράζονται σχεδόν όλη τη διαδρομή. Όταν ο δείκτης ακουμπά τη λίστα, το scroll κερδίζει πάντα, οπότε η εικόνα δεν «κολλάει» πια σε μια γραμμή.
- Fix: το base `svg { max-width: 100% }` έκοβε το mask και άφηνε λεπτές γραμμές video στις άκρες. Λύθηκε με `max-width: none`.
- Checks: 1440/768/390 στη νέα σκηνή και στο 02, reduced motion, κανένα console error ή overflow.

## Stage 08.4 — Footer tagline

- Το «travel & beyond» κάτω από το logo στο footer ήταν μέρος του SVG. Στα 168px (και 120px στο κινητό) γινόταν πολύ λεπτό και σχεδόν δεν φαινόταν. Τώρα το footer χρησιμοποιεί `shared/brand/along-wordmark-olive-trace.svg`, δηλαδή το ίδιο trace κομμένο πάνω από το tagline. Το tagline είναι πλέον πραγματικό κείμενο σε Olive, Manrope 600, με αραιό letter-spacing και κεντραρισμένο κάτω από το σήμα.
- Ισχύει και στις 6 σελίδες (αρχική, trips, trip, events, event, together). Το αρχικό SVG του logo δεν άλλαξε.
- Checks: 1440 και 390, χωρίς overflow ή errors.

## Stage 09 — Along Stories «A Collection of Memories» (/stories/)

- Νέα σελίδα `stories/` (index, stories.css, stories.js) και `shared/stories-page.js` (προαιρετικά overrides, demo pool, preview samples). Φωνή της σελίδας: μνήμη, με τη φωτογραφία ως μονάδα.
- Hero «The Memory Wall»: εννέα αυθεντικές εκτυπώσεις (Σλοβενία, Μαρόκο, 2 σύντομα videos) εμφανίζονται σαν φωτογραφίες που εμφανίζονται στο χαρτί, αναπνέουν με τον δείκτη και με σύντομο pin (172svh) τακτοποιούνται σε μία χρονολογική σειρά. Κινητό: κολάζ 5 εκτυπώσεων χωρίς pin.
- The Stories Collection: featured «εξώφυλλο» με τον προορισμό ως κάθετη ράχη, μετά ρυθμός wide → pair → tall. Τυπογραφικά φίλτρα με την Τελεία, έτος μόνο με >1 έτη, Load More, empty state. Hover: ξεφυλλίζει 2–3 ακόμη αυθεντικές φωτογραφίες της ίδιας εμπειρίας.
- The Moments In Between «The Light Table»: contact sheet από τις galleries, ένας μεγεθυντικός φακός περνά με το scroll (pin 250svh) από έξι στιγμές, παίζει ένα clip τη φορά και τις σημειώνει με «μολύβι» Terracotta.
- The Next Story: μια εκτύπωση που εμφανίζεται μόνο μέχρι τη μέση (το επόμενο ταξίδι, με ένδειξη «Φωτογραφία προορισμού»), δίπλα σε δύο άδεια κάδρα. CTAs: `btn btn--light` / `btn btn--ghost-light`.
- Δεδομένα: `AlongData.completed()` (κοινός resolver). Φοινικούντα: `storyImageSource: "demo"`, οπότε εδώ φαίνεται η αυθεντική αεροφωτογραφία (Nikos Tsiak). Οι AI εικόνες δεν μπαίνουν πουθενά στη σελίδα. Demo εικόνες (`shared/media/stories/`) μόνο ως επισημασμένο fallback και στο `?preview=many`.
- Nav: «Ιστορίες» → /stories/ σε header, mobile menu και footer όλων των σελίδων. Αρχική: «Όλες οι ιστορίες» → /stories/.
- Checks: 1440/768/390, φίλτρα και συνδυασμοί, `?preview=0|1|2|3|many` (0, 1, 2, 3, 14 εμπειρίες, Load More, έτη), reduced motion, χωρίς JS, ένα video τη φορά στο Moments, κανένα console error ή οριζόντιο overflow.
- Header (όλες οι σελίδες): η ενεργή γλώσσα στο ΕΛ / EN έχει πλέον μια μικρή τελεία από κάτω αντί για υπογράμμιση (Terracotta στο ανοιχτό, Parchment στο σκούρο και στο μενού).
- Pending: αυθεντικό υλικό Φοινικούντας, αγγλική έκδοση, WordPress.


## Stage 09.1 — Ιστορίες: δεύτερος γύρος

- The Stories Collection: δεν μοιάζει πια με λίστα ταξιδιών. Κάθε εμπειρία γίνεται ένα σύντομο φωτογραφικό δοκίμιο. Πρώτα η ιστορία σε εισαγωγικά «…» (storyTitle), ύστερα 3–4 αυθεντικές στιγμές από τη gallery σε κλιμακωτή σύνθεση με αριθμημένες λεζάντες (τα alt). Στο τέλος τα στοιχεία (πού, πότε, διάρκεια), το excerpt και το «Ξαναζήσε το ταξίδι / τη δράση». Hover σε φωτογραφία ή λεζάντα: οι υπόλοιπες υποχωρούν. Οι ιστορίες εναλλάσσονται καθρεφτικά, Load More ανά 4. Τα storyMoments μένουν για το Moments, χωρίς επανάληψη.
- Τίτλοι χωρίς underline στο hover. Το «Ιστορίες» στο nav έχει πλέον την τελεία της ενεργής σελίδας. Οι εκτυπώσεις του hero ξεκινούν κάτω από το header.
- The Moments In Between: ο φακός ακολουθεί το scroll με ήπια αδράνεια, οπότε το wheel δεν «πηδάει». Το contact sheet φορτώνει 1,5 οθόνη νωρίτερα και όχι πια μέσα στο pin. Δεν υπάρχουν πια φίλτρα (grayscale) σε 32 εικόνες ούτε layout reads ανά frame, και το sheet έχει μόνο γεμάτες σειρές.
- The Next Story: ένα CTA, «Έλα μαζί μας», προς `#contact` μέχρι να γίνει η σελίδα /contact/ (όπως στο /together/).
- Checks: 1440/768/390, φίλτρα και `?preview=0|1|2|3|many`, reduced motion, ένα video τη φορά, χωρίς errors ή overflow.

## Stage 09.2 — Ιστορίες: hero και τυπογραφική συνοχή

- Hero σε Olive (ίδια διαβάθμιση με το hero του /together/). Στο desktop το wall τελειώνει πάνω από το κείμενο (μετριέται από το JS) και οι εκτυπώσεις κλιμακώνονται στον διαθέσιμο χώρο, οπότε δεν καλύπτουν ούτε τον τίτλο, ούτε το copy, ούτε το μενού. Η χρονολογική σειρά του scroll κεντράρεται στο ίδιο πεδίο.
- Τυπογραφία: οι τίτλοι ενοτήτων ακολουθούν την κλίμακα του site (`clamp(2.5rem, 1rem + 4.2vw, 5.5rem)`, όπως τα t-title / gr__title, το κλείσιμο 5.75rem όπως τα tn/ef). Ο τίτλος του hero μένει ο μεγαλύτερος της σελίδας. Οι τίτλοι των ιστοριών μίκρυναν αναλογικά.
- Checks: 1440×900, 1366×768, 390, χωρίς errors ή overflow.
- Fix κινητό: η 4η φωτογραφία της πρώτης ιστορίας κρυβόταν ενώ η λεζάντα της έμενε. Τώρα οι φωτογραφίες 2–4 μπαίνουν σε μία σειρά τριών, οπότε κάθε λεζάντα έχει την εικόνα της.
- Fix κινητό: στο The Next Story το «η επόμενη ιστορία» και η ημερομηνία μένουν σε μία γραμμή, με αέρα από τη φωτογραφία (μεγαλύτερο κάτω περιθώριο της εκτύπωσης) και line-height 1.1–1.2.
- Moments (desktop): οι έξι στάσεις του φακού ήταν μαζεμένες στην αριστερή στήλη, οπότε οι στιγμές εμφανίζονταν η μία κάτω από την άλλη. Τώρα ο φακός διασχίζει το contact sheet από αριστερά προς τα δεξιά σε ήπιο κύμα (πάνω, κάτω, μέση), και τα σημάδια «μολυβιού» είναι κύκλοι. Στο κινητό μένει η κάθετη ροή.

## Stage 10 — Επικοινωνία «Every Journey Begins Somewhere» (/contact/)

- Νέα σελίδα `contact/` (index, contact.css, contact.js). Ήρεμη, φωτεινή σελίδα χωρίς pin: η φόρμα είναι ορατή από την πρώτη οθόνη στο desktop.
- Contact Introduction: τίτλος «κάθε διαδρομή ξεκινά με μια κουβέντα.» και αψίδα με αυθεντική, αχρησιμοποίητη λήψη (`morocco/g-horses-shore`, δύο άλογα μύτη με μύτη στην Εσαουίρα). Η διακεκομμένη Shared Path φεύγει από την τελεία του τίτλου και καταλήγει στο σημείο που «συναντιούνται» (Τελεία με παλμό). Tablet: δύο στήλες, κινητό: λωρίδα 16:10.
- Get in Touch: custom φόρμα. Λόγος επικοινωνίας σε τρία τυπογραφικά tiles (native radios). Στα «ταξίδι / δράση» ανοίγουν ομαλά (grid rows, `inert` όσο είναι κλειστά) η επιλογή εμπειρίας (κάρτες με φωτογραφία, ημερομηνίες, και «μελλοντικά ταξίδια / δράσεις») και ο αριθμός ατόμων (1–5+ πάνω σε διακεκομμένη διαδρομή). Το μήνυμα είναι υποχρεωτικό μόνο στη γενική επικοινωνία. Labels πάντα πάνω από το πεδίο. Στο focus η γραμμή του πεδίου γίνεται Terracotta με την Τελεία στην άκρη. Στο σφάλμα η γραμμή «σπάει» (dashed) και μια σύντομη πρόταση εξηγεί τι χρειάζεται. Υπάρχει και error summary με links.
- Δεδομένα: νέα `AlongData.acceptsRequests / requestable / contactUrl` στον κοινό resolver (δημοσιευμένη, upcoming, `interest !== false`, όχι full). Δεν υπάρχει δεύτερη πηγή. URL: `/contact/?type=trip|event&experience={slug}` (`experience=future` για «μελλοντικά»). Ticket με τίτλο, ημερομηνίες και διάρκεια. Για ολοκληρωμένη, σε εξέλιξη, ακυρωμένη, αναβληθείσα ή άγνωστη εμπειρία εμφανίζεται notice με «Δες τις διαθέσιμες επιλογές» και «Γενική επικοινωνία».
- Υποβολή: client validation, loading, error (`?demo=error`), demo αποτέλεσμα με σαφή ένδειξη «Demo · Το μήνυμα δεν στάλθηκε», δυναμικό subject και payload. Τα πεδία μένουν μετά από σφάλμα ή επιστροφή. Το `transport` είναι stub (`AlongContact.setTransport`) για το WordPress stage. Χωρίς localStorage, παραλήπτες ή credentials. Honeypot πεδίο.
- Other ways to connect: τηλέφωνο και Instagram (τα επιβεβαιωμένα του footer). Το email μένει preview placeholder χωρίς link. Good to Know (Olive): 3 ερωτήσεις από το `shared/faq.js` και CTA «Συχνές ερωτήσεις» → /faq/ με το preview policy.
- Integration: «Επικοινωνία» → /contact/ σε header, menu και footer (+ «Φόρμα · Στείλε μήνυμα»), με την τελεία ενεργής σελίδας. Όλα τα «Δήλωσε ενδιαφέρον» οδηγούν στο /contact/ με context: header (trip ή event), αρχική (επόμενο ταξίδι, come along), trips (κάρτες, empty state → future, κλείσιμο), single trip/event (hero, final, header), events (header, κλείσιμο), Μαζί και Ιστορίες «Έλα μαζί μας» → /contact/.
- Checks: 1440/768/390, conditional fields, όλα τα URL σενάρια (διαθέσιμη, ολοκληρωμένη, άγνωστη, future, `asof`), validation, loading/error/demo, διατήρηση πεδίων, κανένα console error, 404 ή οριζόντιο overflow, CTA links σε όλες τις σελίδες.
- Pending: επιβεβαιωμένο email, πραγματική αποστολή (WordPress: server-side validation, sanitization, spam, GDPR), σελίδες FAQ και Πολιτική Απορρήτου, αγγλική έκδοση.

## Stage 10.1 — Επικοινωνία: input boxes

- Τα πεδία κειμένου έγιναν κομψά boxes αντί για υπογράμμιση: 1.5px Cocoa 56%, radius 6px (όπως τα tiles), πολύ απαλό γέμισμα από Cocoa. Hover: Cocoa περίγραμμα.
- Focus: Cocoa περίγραμμα, ζεστό δαχτυλίδι Terracotta 20% και η Τελεία στη γωνία του πεδίου. Σφάλμα: το περίγραμμα γίνεται διακεκομμένο Terracotta, με το ίδιο μήνυμα από κάτω.
- Checks: 1440 και 390 (focus, error, συμπληρωμένο πεδίο), χωρίς errors ή overflow.
- Intro: αφαιρέθηκε η διακεκομμένη γραμμή από την τελεία του τίτλου προς την εικόνα, μαζί με την τελεία πάνω στη φωτογραφία (SVG, JS μέτρησης, CSS). Μένουν ο τίτλος και η αψίδα με την ήπια είσοδο.

## Stage 10.2 — Επικοινωνία: πιο γεμάτο hero, νέες φωτογραφίες

- Το hero κρατά το ίδιο copy. Δεξιά υπάρχει πλέον κολάζ: μια μεγάλη αψίδα (μεδίνα Μαρακές) και τρεις εκτυπώσεις με λευκό περιθώριο (δύο στιγμές από τη Σλοβενία με ομπρέλες, ένα κοινό τραπέζι), όλα πάνω σε μια Olive αψίδα. Η είσοδος είναι κλιμακωτή (≤ 1,6s). Στο desktop οι εκτυπώσεις κινούνται λίγα pixels με τον δείκτη, σε διαφορετικό βάθος η καθεμία (όχι με reduced motion).
- Οι φωτογραφίες είναι νέες και αυθεντικές: stills από αχρησιμοποίητα videos των ταξιδιών (βλ. MEDIA-REGISTER, Stage 10.2). Η φωτογραφία με τα άλογα αφαιρέθηκε.
- Τίτλος hero λίγο μικρότερος (έως 6rem), ώστε να μένει σε τρεις γραμμές δίπλα στο κολάζ. Η φόρμα αρχίζει ακριβώς μετά.
- Checks: 1440/768/390, χωρίς errors ή overflow.
- Stage 10.3: το Ονοματεπώνυμο πιάνει πλέον όλη τη γραμμή, με Email και Τηλέφωνο δίπλα δίπλα από κάτω (στο κινητό το ένα κάτω από το άλλο). Αφαιρέθηκε η λεζάντα «Μαρακές · Σλοβενία · 2026» από το hero. Checks: 1440 και 390.
- Stage 10.4: Instagram με το ίδιο βελάκι όπως το τηλέφωνο. Το hero δεν έχει πια CTA στο desktop (στο κινητό μόνο «Στείλε μήνυμα ↓»), και το κείμενο είναι κεντραρισμένο δίπλα στο κολάζ. Η δεύτερη λήψη με ομπρέλα (c-b) άλλαξε σε αυθεντικό καρέ από το δείπνο στο Μαρακές (βλ. MEDIA-REGISTER).

## Stage 10.1 — Editorial Language & Copy Consistency

- Νέο `docs/EDITORIAL-COPY-SYSTEM.md`: μόνιμοι κανόνες, ζεύγη eyebrow/τίτλου ανά σελίδα (EL εφαρμοσμένα, EN για το English stage), brand expressions, δυναμικοί κανόνες, μελλοντικές σελίδες footer και WordPress.
- Όλα τα αγγλικά eyebrows έγιναν ελληνικά: Ταξίδια, Δράσεις, Μαζί, Ιστορίες, Επικοινωνία (5+5+7+3+4). Αρχική: «Ο τρόπος που ταξιδεύουμε», founder «Η ιστορία μας» και τίτλος σε πεζά («όλα ξεκίνησαν…»).
- Reels: τα «01 · Discover» κ.λπ. έμειναν μόνο αρίθμηση (το ελληνικό θα επαναλάμβανε τον τίτλο h3). Μπάρα προόδου: «Ανακάλυψε · Ζήσε · Μοιράσου».
- Ρόλος founder «Ιδρυτής & Διοργανωτής» (αρχική, Μαζί, `shared/together.js`). Κρυφή ενότητα συνεργατών: «Οι άνθρωποί μας».
- Single template (`trip.js`): hero eyebrow παραλείπει το place όταν ο τίτλος το περιέχει (Σλοβενία, Μαρόκο → «Ταξίδι»), override `sections.hero.eyebrow`. Δραστηριότητες, Φωτογραφικό ημερολόγιο, Πρακτικές πληροφορίες / Χρήσιμα στοιχεία, Closing eyebrow ανά κατάσταση (Πρόσκληση συμμετοχής / Νέοι ορίζοντες / Νέες εμπειρίες). Αφαιρέθηκαν τα αγγλικά eyebrow overrides της Φοινικούντας ώστε να ισχύουν τα defaults.
- Τίτλοι, supporting copy, CTAs, layouts, animations και lifecycle κανόνες αμετάβλητοι. Οι τίτλοι των πινάκων ταίριαζαν ήδη με τον κώδικα.
- Διαφορές: ο πίνακας EN για Single Event closing έχει διαφορετικούς τίτλους ανά κατάσταση, ενώ στα ελληνικά ο τίτλος είναι ίδιος (καταγράφηκε). Το tag «Preview · αναμένεται επιβεβαίωση» στην Επικοινωνία είναι status, όχι eyebrow, και έμεινε.
- Checks: 1440/768/390 σε όλες τις σελίδες και στα 3 trips + Φοινικούντα. Όλα τα eyebrows σε μία γραμμή, σωστά ελληνικά κεφαλαία χωρίς τόνους, τελεία παρούσα, χωρίς overflow ή console errors.
- Pending: English Version Stage (αποδόσεις έτοιμες στο EDITORIAL-COPY-SYSTEM), σελίδες FAQ / Όροι / Απόρρητο.

## Stage 10.5 — Footer καθαρισμός, clickable logo, φωτογραφίες Κωνσταντίνου (2026-12-08)

- Footer, Επικοινωνία: αφαιρέθηκε η γραμμή «Φόρμα · Στείλε μήνυμα» σε όλες τις σελίδες (8 templates). Μένουν Email και Τηλέφωνο.
- Το logo του footer είναι πλέον link προς την αρχική (`a.b-footer__mark`, aria-label «along. — αρχική», ήπιο hover opacity, focus outline). Το header logo ήταν ήδη link.
- Φωτογραφίες Κωνσταντίνου (πηγή: together/konstantinos, 9 λήψεις κινητού). Επιλογή: αρχική = 03 (λίμνη Μπλεντ, συννεφιά, πιο κοντινό crop 4:5), Μαζί = 08 (γέφυρα στη Λιουμπλιάνα, crop 4:5). Διαφορετική εικόνα σε κάθε σελίδα, όπως ζητήθηκε.
- Grade Natural Cinematic: ήπια S-καμπύλη, ελαφρώς ανασηκωμένα μαύρα, -14% κορεσμός, ζεστά mids/highlights, ελαφρύ vignette, ήπιο sharpen. Χωρίς αλλαγή προσώπου ή retouch δέρματος.
- Αρχεία: `shared/media/together/founder/founder-home-{800,1000}.webp`, `founder-portrait-{800,1179}.webp`.
- Αρχική: το placeholder του `.b-founder__ph` αντικαταστάθηκε από `img.b-founder__photo` (cover, κρατά το υπάρχον mask reveal και parallax). Μαζί: στατικό `img.gk__photo` στο HTML και `portrait` στο `shared/together.js` (το data πεδίο παραμένει η πηγή για WordPress). Η εσωτερική hairline του πλαισίου μένει πάνω από τη φωτογραφία.
- Checks: 1440 και 390 για founder ενότητες και footer, χωρίς console errors.
- Pending: αν έρθει επαγγελματικό πορτραίτο, αλλάζει μόνο το `portrait` και τα αρχεία.

## Stage 11 — Είσοδος hero αρχικής (2026-12-08)

- Νέο on-load entrance στο hero (H7 Βουτιά), μόνο CSS στο τέλος του `b.css` (μπλοκ «Stage 11 · Hero entrance»). Layout και copy αμετάβλητα.
- Σειρά (~1.9s συνολικά, το κείμενο ξεκινά στα 120ms και είναι πλήρες στα ~1.2s): το φως «κάθεται» (Olive veil σβήνει, η φωτογραφία από scale 1.07 σε 1) · header και kicker μπαίνουν από τις μάσκες τους · μια λεπτή Shared Path hairline σχεδιάζεται κάτω από το kicker και σβήνει · «περισσότερες / εμπειρίες / μαζί» ανεβαίνουν κλιμακωτά μέσα από τις ίδιες μάσκες που φεύγουν στο scroll · lead και κουμπιά ανεβαίνουν · το Dot προσγειώνεται τελευταίο (scale με ελαφρύ overshoot, Terracotta παλμός) και ανοίγει το παράθυρο του film.
- Χρησιμοποιούνται οι ανεξάρτητες ιδιότητες `translate`/`scale` και `@property --lx-in`, ώστε να μη συγκρούονται με τα scroll-driven transforms. `animation-fill-mode: backwards`, χωρίς υπόλοιπο style μετά το τέλος.
- `b.js`: το r0 του Dot μετριέται από το layout width (όχι από το rect), γιατί το entrance το κάνει scale.
- prefers-reduced-motion (`.rm`) και no-JS: στατική σύνθεση, κανένα animation. Η φωτογραφία (LCP) δεν γίνεται ποτέ opacity 0, το veil είναι ξεχωριστό pseudo-element.
- Checks: 1440, 768, 390 σε ενδιάμεσα καρέ και τελική κατάσταση (ίδια με πριν), reduced motion, χωρίς console errors.
- Pending: τίποτα.

## Stage 11.1 — Mobile λεπτομέρειες: Ταξίδια, Φοινικούντα, Μαζί, menu (2026-12-08)

- Ταξίδια hero: το tag «Placeholder» κάτω δεξιά αφαιρέθηκε εντελώς, σε όλα τα πλάτη (αφαιρέθηκε η κλάση `ph` από το `.th__media` και οι σχετικοί κανόνες στο `trips.css`).
- Φοινικούντα, «Η εμπειρία» (The Tide): νέα καμπύλη. Ένα καθαρό ημιτονικό κύμα σε πραγματικά pixels (το viewBox ακολουθεί το πλάτος, όχι πια `preserveAspectRatio="none"` 1200×80), χωρίς τη δεύτερη αρμονική που έκανε τη γραμμή να τρεμοπαίζει. ~1 κορυφή στο κινητό, ~2 στο desktop, τα άκρα «ηρεμούν» προς τον ορίζοντα. Η Τελεία κινείται πάνω στην ίδια συνάρτηση (`waveY`). Reduced motion: στατική καμπύλη, η Τελεία κάθεται πάνω της. Ισχύει σε όλα τα πλάτη.
- Μαζί, «Η κοινότητά μας»: οι δύο παράγραφοι έχουν πλέον το ίδιο styling (αυτό της δεύτερης). Αφαιρέθηκε το `.gr__note--lead`. Ισχύει και στο desktop.
- Μαζί, «Το επόμενο κεφάλαιο»: φόντο Olive (με ήπια φωτεινότερη Olive λάμψη πάνω αριστερά και ελάχιστη Terracotta ζεστασιά κάτω δεξιά), αντί για Cocoa.
- Mobile menu: η λέξη τυλίχθηκε σε `span.b-menu__w` σε όλα τα templates (8). Η υπογράμμιση του ενεργού link πέφτει μόνο στη λέξη, όχι στον αριθμό (Ταξίδια, Ιστορίες, Επικοινωνία).
- Checks: 1440/768/390 για τα παραπάνω, χωρίς console errors.
- Pending: τίποτα.

## Stage 11.1 — Συχνές ερωτήσεις /faq/ «A Little More Clarity» (2026-12-08)

- Νέα σελίδα `/faq/` (`faq/index.html`, `faq.css`, `faq.js`, `faq-render.js`), noindex, κοινό header/menu/footer, όχι στο κύριο navigation.
- 01 Intro: compact, φωτεινό. Τίτλος με μάσκες όπως στην Επικοινωνία, αυθεντική λήψη «μέσα από γυαλιά ηλίου» (Σλοβενία) σε μαλακό «φακό» που εστιάζει μία φορά στο load (blur → καθαρό, ≤1.6s). tline «Δες τις ερωτήσεις ↓».
- 02 Q&A: αριστερά sticky ευρετήριο κατηγοριών (Α/Β/Γ, πλήθος) με μία λεπτή γραμμή και την Τελεία στην κατηγορία που διαβάζεις. Δεξιά ομάδες με μεγάλο λεπτό γράμμα, συνεχής αρίθμηση 01–10, ανεξάρτητα accordions (χωρίς scroll jumps), η ανοιχτή απάντηση γίνεται απαλή κάρτα. Mobile: το ευρετήριο γίνεται sticky λωρίδα με chips κάτω από το header.
- 03 Κλείσιμο: φωτεινό (όλα τα άλλα κλεισίματα είναι σκούρα), κάρτα σημειώματος πάνω σε φαρδιά φωτογραφία με μονοπάτι στο δάσος (Σλοβενία). CTA «Επικοινώνησε μαζί μας» → /contact/.
- Δεδομένα: `shared/faq.js` επεκτάθηκε (`ALONG_FAQ_CATEGORIES`, `category`, `categoryOrder`, προαιρετικά `links`). Τα 5 της αρχικής αμετάβλητα (ίδια ids, κείμενα, order 1–5). 5 νέες με `showOnHomepage: false`, order 6–10. Κενές κατηγορίες κρύβονται.
- Στατικό HTML: παράγεται από την ίδια πηγή με `node tools/faq/build.mjs`. Στο browser γίνεται re-render μόνο αν άλλαξαν τα δεδομένα (signature).
- Links προς /faq/: αρχική (το «Όλες οι συχνές ερωτήσεις» δεν δείχνει πια το μήνυμα Prototype), Επικοινωνία (κουμπί, χωρίς μήνυμα Prototype), footer σε όλα τα templates. Όροι και Απόρρητο μένουν preview.
- Deep links `/faq/#{id}` ανοίγουν την ερώτηση. Πληκτρολόγιο: ↑ ↓ Home End ανάμεσα στις ερωτήσεις, aria-expanded/controls, region, aria-current στο ευρετήριο. Reduced motion: στατικό.
- `docs/EDITORIAL-COPY-SYSTEM.md`: νέα ενότητα 9a με τα ζεύγη EL/EN.
- Checks: 1440/768/390 (intro, Q&A, κλείσιμο), αρχική 5 ερωτήσεις ίδια σειρά, Επικοινωνία ίδιες 3, deep link, πληκτρολόγιο, χωρίς overflow ή console errors.
- Pending: FAQPage JSON-LD στο WordPress stage, αγγλική έκδοση /en/faq/, Όροι συμμετοχής, Πολιτική απορρήτου.
- Stage 11.1b: το accordion του /faq/ έγινε single-open (ανοίγει μία ερώτηση, κλείνει η προηγούμενη, σε όλη τη σελίδα). Όταν η ανοιχτή είναι πιο πάνω, η ερώτηση που πατήθηκε μένει ακίνητη όσο κλείνει η άλλη (instant scroll compensation, όπως στην αρχική). Check: 1440 και 390, μετατόπιση 0px, χωρίς errors.
- Stage 11.1c: οι ερωτήσεις της αρχικής («Πριν ξεκινήσουμε μαζί») πήραν το styling του /faq/: λεπτοί αριθμοί, στρογγυλό toggle (Olive όταν ανοίγει), η ανοιχτή απάντηση σε απαλή κάρτα. Μόνο CSS στο `b.css` (μπλοκ Stage 04.3). Ίδιες 5 ερωτήσεις, ίδια σειρά, ίδιο layout ενότητας και single-open συμπεριφορά. Check: 1440 και 390, χωρίς overflow ή errors.

## Stage 11.2 — Όροι συμμετοχής /participation-terms/ «Clear & Considered» (2026-12-08)

- Νέο επαναχρησιμοποιήσιμο **Legal Page Template**: `shared/legal.css` + `shared/legal.js` (prefix `lg-`). Θα το χρησιμοποιήσει και η Πολιτική Απορρήτου.
- Σελίδα `participation-terms/index.html`, noindex, κοινό header/menu/footer, όχι στο κύριο navigation. Χωρίς φωτογραφίες, μόνο η μάσκα του τίτλου στο load.
- 01 Intro: τίτλος «όροι συμμετοχής.» με τις γνωστές μάσκες, δεξιά στοιχεία εγγράφου (Κατάσταση, Τελευταία ενημέρωση με κενό πεδίο, Ενότητες, Ανάγνωση) και Εκτύπωση. Ήπια Terracotta ειδοποίηση «Προσχέδιο» σε όλο το πλάτος (τυπώνεται κι αυτή).
- 02 Έγγραφο: 15 αριθμημένες ενότητες με κρεμαστούς λεπτούς αριθμούς (CSS counter, ο αριθμός της τρέχουσας γίνεται Terracotta), στήλη ανάγνωσης ~68ch. Αριστερά sticky «Περιεχόμενα» (01 / 15 και μία hairline προόδου ανάγνωσης, χωρίς track/τελεία όπως στο FAQ). Mobile/tablet (<1000px): sticky μπάρα με την τρέχουσα ενότητα που ανοίγει τη λίστα (Esc/εκτός/επιλογή κλείνει).
- Το περιεχόμενο είναι επίπεδο HTML (h2[id] + p/ul/a), δηλαδή ό,τι δίνει το WordPress `the_content()` από core blocks. Ο πίνακας περιεχομένων, η αρίθμηση, το πλήθος ενοτήτων και ο χρόνος ανάγνωσης παράγονται από τις πραγματικές ενότητες. Σταθερά English ids (`#cancellation`, `#photos-video` κ.λπ.), scroll offset για header + μπάρα.
- 03 Κλείσιμο: compact πάνελ σε λίγο βαθύτερο Parchment, «θέλεις κάποια διευκρίνιση;», CTA Επικοινωνία + tline Συχνές ερωτήσεις.
- Print stylesheet: μόνο το έγγραφο (χωρίς header, TOC, κλείσιμο, footer, animations).
- Inline links Πολιτικής Απορρήτου: preview policy (`data-future="/privacy/"`, σημείωμα Prototype κάτω από την παράγραφο).
- Footer: «Όροι συμμετοχής» ενεργό link σε όλα τα templates (9). Νέα αρχεία: `docs/PARTICIPATION-TERMS-PENDING.md`, ενότητα 9b στο `EDITORIAL-COPY-SYSTEM.md`.
- WordPress (επόμενο stage): page template `page-legal.php`, πεδία eyebrow / title / intro / legal_status (draft|approved) / last_updated / closing, περιεχόμενο σε core Heading (HTML anchor) + Paragraph + List. Ανεξάρτητη κατάσταση έγκρισης ανά σελίδα. EN: /en/participation-terms/.
- Checks: 1440/768/390 (intro, TOC + scroll spy, mobile μπάρα ανοιχτή/κλειστή, deep link `#conduct`, κλείσιμο), print PDF, 1 H1 + 15 H2, χωρίς overflow ή console errors.
- Pending: έγκριση κειμένων και νομικός έλεγχος (βλ. PENDING), ημερομηνία ενημέρωσης, Πολιτική Απορρήτου, αγγλική έκδοση.

## Stage 11.3 — Πολιτική Απορρήτου /privacy-policy/ (2026-12-08)

- Νέα σελίδα `privacy-policy/index.html` με το Legal Page Template του 11.2 (`shared/legal.css` + `legal.js`) χωρίς νέο design ή animations. noindex, κοινό header/menu/footer, όχι στο κύριο navigation.
- 01 Intro: «Προστασία προσωπικών δεδομένων» / «πολιτική απορρήτου.», κενό πεδίο τελευταίας ενημέρωσης, ειδοποίηση «Προσχέδιο» (έγκριση + τεχνική/νομική επαλήθευση).
- 02 Έγγραφο: 17 ενότητες, σταθερά English ids (`#controller`, `#purposes`, `#cookies`, `#rights` κ.λπ.). Σκοποί και δικαιώματα ως H3, «Νομική βάση:» ως `p.lg-basis`.
- Μόνη προσθήκη στο template: `p.lg-pending` (σήμανση «Εκκρεμότητα», ήπιο Terracotta με γραμμή αριστερά, τυπώνεται με διακεκομμένο πλαίσιο). 8 σημάνσεις, όπως στο κείμενο του Michalis. Κανένα στοιχείο δεν επινοήθηκε.
- 03 Κλείσιμο: compact πάνελ όπως στους Όρους, «η εμπιστοσύνη ξεκινά με τη διαφάνεια.», CTA → /contact/.
- Links: footer «Πολιτική απορρήτου» ενεργό σε όλα τα templates (10). Όροι συμμετοχής: τα 2 inline links → /privacy-policy/ (#photos-video, γενικό). Φόρμα επικοινωνίας: νέα ενημέρωση πριν το submit με link, χωρίς checkbox, χωρίς αλλαγή σε fields/validation.
- Χωρίς analytics, pixels, tracking, τρίτες υπηρεσίες ή cookie banner.
- Docs: νέο `docs/PRIVACY-POLICY-PENDING.md` (18 launch blockers), `EDITORIAL-COPY-SYSTEM.md` ενότητα 9c + 10, σημείωση στο `PARTICIPATION-TERMS-PENDING.md`.
- Checks: 1440/768/390 (intro, TOC + scroll spy 07/17 με deep link, mobile μπάρα, pending note, κλείσιμο), φόρμα επικοινωνίας 1440/390, 1 H1 + 17 H2, χωρίς overflow ή console errors.
- Pending: έγκριση και νομικός έλεγχος (βλ. PENDING), ημερομηνία ενημέρωσης, /en/privacy-policy/, έλεγχος cookies στο WordPress/Final QA.

## Stage 11.4 — Social share image (og-image) (2026-12-08)

- Νέα εικόνα κοινοποίησης `shared/brand/og-image.jpg` από το `along-social.png` (1731×909) του Michalis: 1200×630 (σχεδόν ίδιος λόγος, κεντρικό fit χωρίς ουσιαστικό κόψιμο), progressive JPG q86 με 4:4:4 chroma για καθαρό κείμενο, ~78 KB. Αντικαθιστά τις παλιές προτάσεις A/B/C.
- Logo, «travel & beyond» και «More experiences together.» μένουν μέσα και στο κεντρικό τετράγωνο crop (WhatsApp/iMessage).
- Meta σε όλα τα templates (11, μαζί με `_trip` και `_event`): og:type, og:site_name, og:title (= <title> της σελίδας), og:locale el_GR, og:image (απόλυτο URL με `?v=2026-12-08` για cache-busting), og:image:type/width/height/alt, twitter:card summary_large_image, twitter:title, twitter:image, twitter:image:alt.
- Checks: διαστάσεις/μέγεθος αρχείου, 1 σετ meta ανά σελίδα, το αρχείο σερβίρεται από το live deploy.
- Pending: og:description και og:url ανά σελίδα όταν οριστικοποιηθούν τα meta descriptions (τώρα placeholder). Το site είναι ακόμη noindex. Στο WordPress τα meta θα τα δίνει το SEO plugin με αυτή την εικόνα ως default. Για WhatsApp/Facebook cache: Facebook Sharing Debugger → «Scrape again».

## Stage 11.5 — Σελίδα 404 (2026-12-08)

- Δεν υπήρχε 404. Νέο `404.html` στη ρίζα (το Netlify το σερβίρει αυτόματα με status 404 σε κάθε άγνωστο URL) + `shared/not-found.css` (prefix `nf-`).
- Κοινό header/menu/footer, Parchment, χωρίς φωτογραφία. noindex (meta + το γενικό X-Robots-Tag). Όλα τα asset paths απόλυτα, ώστε να λειτουργεί σε οποιοδήποτε βάθος URL.
- Copy: «Εκτός διαδρομής» / «πήραμε λάθος στροφή.», CTA «Επιστροφή στην αρχική» + tline «Δες τα ταξίδια». Καταγραφή στο `EDITORIAL-COPY-SYSTEM.md` §9d (EL + EN).
- Path & Dot: SVG «404» σε Manrope 200, όπου το 0 είναι το Shared Path που κάνει μία θηλιά, συνεχίζει, σβήνει σε διάστικτο ίχνος, και η Terracotta τελεία στέκεται λίγο πιο πέρα (εκτός διαδρομής). Είσοδος ≤ 2.4s (λέξεις, σχεδίαση γραμμής, προσγείωση τελείας), μετά μόνο ήπια «αναπνοή» της τελείας. Reduced motion: στατικό.
- Desktop: κείμενο αριστερά, σχέδιο δεξιά. <900px: σχέδιο πάνω, κείμενο κάτω.
- WordPress: `404.php` με το ίδιο markup, τα λεκτικά ως translatable strings.
- Checks: 1440/768/390, χωρίς overflow ή console errors, 1 H1.
- Pending: /en/ εκδοχή (το EN copy είναι ήδη καταγεγραμμένο).
- 11.5 follow-up: στο 404 το header CTA «Δήλωσε ενδιαφέρον» σε Olive (ταιριάζει με το logo). Μόνο σε αυτή τη σελίδα, Parchment κείμενο (~4.6:1).

## Stage 12.1 — Δίγλωσση αρχιτεκτονική & αγγλική αρχική /en/ (2026-12-08)

- Μία εμπειρία, δύο γλώσσες: `/` (ελληνικά, προεπιλογή) και `/en/`, ίδια slugs, ids, CSS, JS, media. Κανένα αντίγραφο CSS/JS/φωτογραφιών.
- Νέο `shared/i18n.js` (γλώσσα από το URL, UI strings, μεταφράσιμα πεδία, ημερομηνίες ανά γλώσσα, `LIVE_EN`, switcher). Φορτώνεται σε όλα τα templates (12). `engine.js` / `b.js` διαβάζουν τα λεκτικά μέσω `T()` με ελληνικό default.
- Δεδομένα: `i18n.en` στις 4 εμπειρίες (title, place, summary, story πεδία, `homeNext`) και στις 5 ερωτήσεις της αρχικής. Χωρίς αγγλική μετάφραση μια εγγραφή δεν εμφανίζεται στα αγγλικά (ποτέ ελληνικό fallback).
- Next Journey: πλέον δυναμικό από τα δεδομένα και στις δύο γλώσσες (επόμενο δημοσιευμένο ταξίδι, ημερομηνίες/διάρκεια υπολογισμένες, νέο πεδίο `homeNext` για τις δύο φωτογραφίες), με empty state. Η ελληνική αρχική αποδίδεται ίδια.
- `en/index.html` παράγεται από το `index.html` με `node tools/i18n/build-home-en.mjs` (107 ζεύγη, σταματά αν κάποιο δεν ταιριάζει ή αν μείνει ελληνικό κείμενο). Το copy στο `EDITORIAL-COPY-SYSTEM.md` §2a, η αρχιτεκτονική στο §2b. Reels: Discover · Experience · Connect.
- Language switcher (ίδιο look): ενεργή γλώσσα από το URL, ΕΛ ↔ EN στην αρχική, EN ανενεργό (χωρίς href, aria-disabled) σε όλες τις σελίδες που δεν έχουν ακόμη αγγλική έκδοση. Κρατά το query string (context επικοινωνίας). `trip.js` δεν ορίζει πια το EN link.
- Αγγλικά links προς μελλοντικές σελίδες: in-page anchors (nav, footer, interest → #contact) ή σημείωμα Prototype (CTAs), ποτέ προς ελληνική σελίδα· `data-route` τα ενεργοποιεί αυτόματα. Το σημείωμα βρίσκει πλέον το πλησιέστερο `data-future-out`.
- SEO: canonical, hreflang el/en/x-default (μόνο αρχική), og:locale(+alternate), og:url, αγγλικά meta. noindex παραμένει.
- Checks: /en/ σε 1440/768/390 (όλες οι ενότητες, menu, sticky header), κανένα ελληνικό κείμενο ή alt εκτός του «ΕΛ», χωρίς overflow / console errors / 404. Ελληνική αρχική: ίδιο κείμενο, ίδιες εικόνες, ίδιο ύψος με πριν (1440, 390). Switcher σε 11 σελίδες, click ΕΛ↔EN σε desktop και mobile menu, σημειώματα preview.
- Pending (12.2): /en/trips/, /en/events/, single pages, together, stories, contact, faq, legal· κατηγορίες FAQ EN· ελληνικό meta description αρχικής (ακόμη placeholder)· /en/ 404.


## Stage 12.2 — Αγγλικά Ταξίδια & Δράσεις (2026-12-08)

- Νέες σελίδες: `/en/trips/`, `/en/events/`, `/en/trips/{slug}/` (dolomites-venice-2027, slovenia, morocco), `/en/events/foinikounta/`, `/en/404.html`. Ίδια templates, CSS, JS, media και slugs· κανένα δεύτερο record ή δεύτερη υποδομή χάρτη.
- Στατικά: `node tools/i18n/build-pages-en.mjs` γράφει τα `en/…` από τα ελληνικά templates (ζεύγη με ακριβή έλεγχο, σταματά αν μείνει ελληνικό κείμενο). Netlify: `/en/trips/*`, `/en/events/*` → αγγλικά shells (200), κάθε άλλο άγνωστο `/en/…` → `/en/404.html` με πραγματικό 404.
- Δεδομένα: πλήρες `i18n.en` στις 4 εμπειρίες (κείμενα, highlights, alt όλων των εικόνων/βίντεο, τοποθεσίες χάρτη, practical, meta descriptions). `along-data.js` δίνει στις αγγλικές σελίδες έτοιμες τοπικοποιημένες εγγραφές (merge ανά θέση), αγγλικά states/availability/μήνες/διάρκειες/ώρες και `/en/` URLs. Νέο `tools/i18n/check-data.mjs`: 4/4 χωρίς ελληνικό.
- Scripts: labels `TL(el, en)` στα `trips.js`, `events.js`, `trip.js`· `trip-head.js` ορίζει canonical, αμοιβαίο hreflang, og:url/locale και description ανά slug. `i18n.js`: `LIVE_EN` με trips/events/single (μόνο μεταφρασμένα slugs), φορτώνεται στο head των EN single shells.
- Register interest στα αγγλικά → footer Contact με `data-route` + `data-query` (experience context), ενεργοποιείται μόνο του με το `/en/contact/`. Together, Stories, FAQ, Legal: preview policy όπως στο 12.1.
- Αρχική EN: ενεργά links προς Trips/Events/single pages, οι δύο διορθώσεις copy (η FAQ στο `shared/faq.js`). Ελληνική αρχική: νέο meta description. Ελληνικά archives: canonical + hreflang.
- Τυπογραφία: μόνο `html[lang="en"] .ef__title` λίγο μικρότερο <480px («something different.» δεν χωρούσε στα 390).
- Checks: 1440/768/390 στα archives, single, Tide, postcards, κλείσιμο και 404, χωρίς οριζόντιο overflow. Κανένα ελληνικό κείμενο ή alt/aria σε 6 EN σελίδες. Switcher ΕΛ↔EN στην ίδια εμπειρία (πριν: EN ανενεργό). Χάρτης, card, φίλτρα έτους, lightbox, gallery, lifecycle (`?asof`), empty state/fixtures. Ελληνικές σελίδες: ίδιο κείμενο, alt και ύψος με πριν (11 σελίδες). Βρέθηκε και διορθώθηκε πριν το commit ένα σφάλμα στο map card.
- Pending: `/en/together/`, `/en/stories/`, `/en/contact/`, `/en/faq/`, legal EN· έγκριση των αγγλικών κειμένων από το along.· Final QA.

## Stage 12.3 — Αγγλικά Μαζί & Along Stories + κανόνας χρώματος header (2026-12-08)

- Νέες σελίδες `/en/together/`, `/en/stories/`, παραγόμενες από τα ελληνικά templates με `node tools/i18n/build-pages-en.mjs` (103 + 94 ζεύγη). Ίδια CSS/JS/media/interactions. Copy στο `EDITORIAL-COPY-SYSTEM.md` §2d.
- Together: ίδιο πορτραίτο (Ljubljana), όνομα/ρόλος/quote/alt από `shared/together.js → i18n.en` (κανένα μέλος χωρίς αγγλικό όνομα στα αγγλικά). Σκηνή «σένα» → «you»: 3 γράμματα σε 3 στήλες (`.gr__row--3`), το «y» λίγο ψηλότερα για να διαβάζεται η ουρά.
- Stories: ίδια κοινή πηγή (`AlongData.completed()`), `L(el, en)` για labels, counts, status, μήνες και εισαγωγικά· `altEn` / `en` για demo pool και `?preview=many`. Καμία νέα πηγή δεδομένων.
- Κλεισίματα EN: ένα CTA «Come along» προς την επικοινωνία, όπως στα ελληνικά (follow-up του Michalis). Μέχρι το `/en/contact/` οδηγεί στη στήλη Contact του footer (`data-route`, ενεργοποιείται μόνο του).
- Links: header, menu, footer σε όλες τις EN σελίδες, founder CTA και «All stories» της αρχικής → `/en/together/`, `/en/stories/`. `LIVE_EN` + switcher ζεύγη. Ελληνικά together/stories: canonical, hreflang el/en/x-default, og:url/locale:alternate. noindex παραμένει.
- 12.2 copy: «Be part of what comes next.» στο `trip.js`.
- Header (κανόνας): όταν το logo είναι Olive (`data-over="light"`, αρχικά και sticky) το CTA είναι Olive με Parchment κείμενο (~4.6:1)· σε dark tone μένει Parchment. Ένας κανόνας στο `b.css`, αφαιρέθηκε το override της 404. Ίδιες μεταβάσεις (.btn transition).
- Checks: EN σελίδες 1440/768/390 χωρίς ελληνικό κείμενο/alt/aria, overflow ή console errors· φίλτρα τύπου×έτους, Load more, empty state, preview=many, Light Table, Next Story, switcher και links σε single pages. Ελληνικά together/stories: ίδιο ύψος και κείμενο με πριν. Header: logo↔CTA σε 10 σελίδες (EL/EN, events), 1440/1024.
- Σημείωση: δεν υπάρχει Design System doc για το along. στο repo (το DESIGN-SYSTEM.md των project files είναι του Soma), ο κανόνας τεκμηριώνεται εδώ και στο `b.css`.
- Pending: `/en/contact/`, `/en/faq/`, legal EN (12.4)· έγκριση αγγλικών κειμένων· Final QA.

## Stage 12.4 — Αγγλικά Επικοινωνία, FAQ & νομικές σελίδες (2026-12-08)

- Νέες σελίδες `/en/contact/`, `/en/faq/`, `/en/participation-terms/`, `/en/privacy-policy/` από τα ελληνικά templates (`node tools/i18n/build-pages-en.mjs`). Ίδια CSS/JS/media/animations. Copy στο `EDITORIAL-COPY-SYSTEM.md` §2e.
- Φόρμα: ίδιο `contact.js` με `L(el, en)` (labels, validation, notices, demo state, θέμα μηνύματος). Εμπειρίες από το ίδιο `AlongData` (αγγλικοί τίτλοι, ίδια ids, ίδιοι κανόνες διαθεσιμότητας). Παραμένει preview: κανένα «επιτυχές» μήνυμα, μόνο Demo.
- Context: `/en/contact/?type=trip|event&experience={id}` προεπιλέγει την εμπειρία· ο switcher ακολουθεί και την επιλογή μέσα στη φόρμα (μόνο type + id, ποτέ τιμές πεδίων).
- FAQ: `i18n.en` στις 5 υπόλοιπες ερωτήσεις και στις 3 κατηγορίες, `faq-render.js` αποδίδει ανά γλώσσα. Αρχική, Επικοινωνία και FAQ διαβάζουν την ίδια εγγραφή.
- Νομικά: σώματα σε `tools/i18n/legal-en/`, το build σταματά αν η δομή (h2 ids, παράγραφοι, λίστες, εκκρεμότητες, links) διαφέρει από το ελληνικό. Παραμένουν προσχέδια, χωρίς ημερομηνία. `legal.js`: «about N minutes».
- Links: `LIVE_EN` + όλα τα ζεύγη· τα προσωρινά fallbacks (`#contact`, `#footer-info`, σημειώματα) αντικαταστάθηκαν με πραγματικά `/en/…` links στο build (`resolve-routes.mjs`) και στα `contactAttrs`/`trip.js`. Together/Stories: ένα «Come along» → `/en/contact/`.
- Ελληνικές contact/faq/legal: canonical, hreflang el/en/x-default, og:url/locale:alternate, ενεργό EN στον switcher. noindex παραμένει.
- Checks (τοπικά, Playwright 1440/768/390): 12 EN σελίδες χωρίς ελληνικό κείμενο/alt/aria, overflow ή console errors· φόρμα (conditional πεδία, προεπιλογή, μη διαθέσιμο/άκυρο id, validation, demo), switcher με context, accordions/deep link, TOC/scroll spy/offset, CTAs σε όλες τις EN σελίδες. Ελληνικές 13 σελίδες: ίδιο κείμενο, ύψος και links με πριν.
- Pending: έγκριση αγγλικών κειμένων· νομικός έλεγχος (EL+EN)· email επικοινωνίας· Final QA.

## Stage 12.5 — Final Bilingual Frontend QA (2026-12-08)

- Scope: έλεγχος, διορθώσεις μόνο σε τεκμηριωμένα προβλήματα. Κανένα redesign, νέα σελίδα, feature ή animation. noindex παραμένει.
- Contact EN (εγκεκριμένα): «Have a question? Interested in one of our experiences, …» και «Tell us how we can help.» (build-pages-en.mjs → en/contact, EDITORIAL-COPY-SYSTEM §2e).
- Fix: ελληνική 404 → ο switcher EN οδηγεί στο `/en/` (πριν: ανενεργό με «English version coming soon», υπόλοιπο fallback). `i18n.js`: το `data-keep-href` κρατά το link και όταν η σελίδα δεν έχει ζεύγος.
- Fix: στατικό markup του switcher στα `/trips/`, `/events/` → πραγματικό `/en/…` link (το JS το διόρθωνε ήδη· τώρα σωστό και χωρίς JS / για το WordPress handoff). Build pairs ενημερωμένα, τα αγγλικά αρχεία βγαίνουν ίδια.
- Checks (τοπικά, Playwright, server με τους κανόνες του netlify.toml): 14 ζεύγη EL/EN × 1440/768/390: status (πραγματικό 404), lang, title, description, canonical, αμοιβαίο hreflang + x-default, OG, noindex, ένα h1, alt, labels, console/network, overflow, ελληνικό κείμενο/alt/aria στα EN: όλα καθαρά. 0 broken εσωτερικά links.
- Header: logo Olive ↔ CTA Olive σε 20 σελίδες (αρχικά, ενότητες, sticky), 1440/390· mobile menu (Esc, focus, links ανά γλώσσα)· switcher με context.
- Φόρμα EL/EN: προεπιλογή, ολοκληρωμένη/άκυρη εμπειρία (notice), conditional πεδία, validation, demo «not sent», privacy link· «Έλα μαζί μας / Come along» → contact. Fixtures (`?up/done`, `?preview=0|1|many`, `?asof`) χωρίς δημοσίευση.
- Keyboard: 30 Tab ανά σελίδα σε 22 σελίδες, ορατό focus παντού· accordions, φίλτρα, TOC (ίδιος αριθμός EL/EN).
- Live (along-travel.netlify.app, commit d40ea31, μέσω του built-in browser): 22 σελίδες (αρχική, δράσεις, Dolomites, Φοινικούντα, together, stories, contact με context, faq, όροι, απόρρητο, 404 EL/EN): 200 / πραγματικό 404, X-Robots-Tag noindex, lang, title, canonical, 3 hreflang, switcher, header CTA, χωρίς ελληνικό στα EN, χωρίς overflow ή broken εικόνες, fonts loaded. 301 `/trips` και `/taxidia/*`. Header Olive κανόνας σε events/404/αρχική 1440 και 390. Φόρμα: προεπιλογή, notice «not a booking», preview, Morocco «already taken place». Ίδια συμπεριφορά με το local.
- Requires approval: ελληνικά meta descriptions στα single pages (γενικό κείμενο, τα EN είναι ανά εμπειρία)· «express interest» (νομικά EN) / «Register interest» (UI)· Instagram @soma.retreatlab στο along.· Σλοβενία Απρ (Trips) / Μάι (Stories, ημ. λήξης).
- Pending: έγκριση αγγλικών κειμένων· νομικός έλεγχος EL+EN· email επικοινωνίας· production domain (ORIGIN στα build scripts και στο trip-head.js)· backend φόρμας· WordPress.


## Stage 12.5 — Closeout (2026-12-08)

- Η αναφορά του 12.5 εγκρίθηκε. Κλείσιμο με τις αποφάσεις του Michalis, μόνο στοχευμένο QA.
- SEO: ελληνικό `metaDescription` ανά εμπειρία (Dolomites, Σλοβενία, Μαρόκο, Φοινικούντα) στο `shared/experiences.js`, μεταφράσιμο μέσω `i18n.en.metaDescription` (τα αγγλικά έμειναν ίδια). Το `trip-head.js` τα γράφει σε description και og:description. WordPress: πεδίο description του SEO plugin ανά γλώσσα.
- Ημερομηνίες: `AlongData.month(x)` / `monthShort(x)` δείχνουν όλο το διάστημα (Απρίλιος – Μάιος 2026 / April – May 2026, Απρ – Μάι 2026). Χρήση σε χάρτη, archive και captions των Ταξιδιών, polaroids/captions/hero range του Stories, Little Memories, Next Story. Tile επερχόμενου ταξιδιού όπως στις Δράσεις (Απρ–Μάι). Ταξινόμηση και lifecycle αμετάβλητα (endOf).
- Στατικά no-JS fallbacks του `/trips/` και του Stories ευθυγραμμίστηκαν με τα πραγματικά δεδομένα (Σλοβενία Απρ – Μάι 2026 / 5 ημέρες, Μαρόκο Οκτ 2026 / 6 ημέρες).
- Contact EN hero: «Whether you’re curious about an upcoming trip, interested in an event or simply want to get to know us better, this is a good place to start.» Η φόρμα κρατά Your message / we’d love to hear from you. / Tell us how we can help.
- Terminology εγκεκριμένη: Register interest (CTAs), express interest (επεξηγηματικά/νομικά). Χωρίς αλλαγή.
- Checks: meta EL/EN στα 8 single pages, ημερομηνίες σε trips/stories EL/EN (και `?preview=many`), contact EN 1440/768/390, overflow 390, console. EDITORIAL-COPY-SYSTEM §1 (ημερομηνίες, terminology), §2e, §11.
- Production launch pending (διατηρούνται): Instagram link → νέος λογαριασμός μετά το rebranding (τώρα @soma.retreatlab)· νομικός έλεγχος EL+EN· email· production domain· αφαίρεση noindex· backend φόρμας· έγκριση αγγλικών κειμένων. Not verified: πραγματικές συσκευές iOS/Android, Safari/Firefox, Core Web Vitals.
- Status: Stage 12.5 completed. Bilingual frontend approved, έτοιμο για τη φάση αρχιτεκτονικής WordPress (χωρίς plugins και χωρίς οριστική επιλογή multilingual). Επόμενο: Stage 13 — Brand Guidelines & Digital Design System.

## Stage 12.6 — Νέα social share image (og-image v2) (2026-12-08)

- Το `shared/brand/og-image.jpg` αντικαταστάθηκε από το νέο `new-og.png` του Michalis (1731×909, με βουνό, ήλιο και αεροπλάνο πάνω από το logo). Ίδια επεξεργασία με το 11.4: 1200×630 κεντρικό fit χωρίς ουσιαστικό κόψιμο, progressive JPG q86 4:4:4, ~87 KB.
- Ίδιο όνομα αρχείου, οπότε δεν άλλαξε κανένα meta tag. Μόνο το cache-busting έγινε `?v=2026-12-08b` σε og:image και twitter:image σε όλες τις σελίδες EL και EN (22 σελίδες, 44 αναφορές). Το alt ισχύει όπως είναι.
- Checks: διαστάσεις και μέγεθος αρχείου, οπτικός έλεγχος crop (logo, tagline και αεροπλάνο μέσα), ένα URL εικόνας σε όλο το site, Netlify deploy ready.
- Pending: «Scrape again» στο Facebook Sharing Debugger για links που έχουν ήδη μοιραστεί.

## Final Media Update / Pre-WordPress — Brand film, πορτραίτο ιδρυτή, Memory Wall (2026-12-23)

- Βάση: το `along-main.zip` είναι ίδιο με το `main` (443b8d1), καμία μεταγενέστερη αλλαγή δεν χάθηκε. Scope: μόνο τα τρία sections.
- Παλιό hero film, αιτία θολότητας: οριζόντια λωρίδα 1080×608 από κάθετα clips, μεγεθυμένη στα 1280×720 (H.264 25fps, ≈0,96 Mbps, 25,6″). Σε Full HD προβαλλόταν ≈1,8× πάνω από την πραγματική ανάλυση, με συμπίεση ορατή στις κινήσεις. `object-fit: cover` και `scale(1.12 → 1)` είναι σωστά: στο πλήρες άνοιγμα η κλίμακα είναι 1. Δεν άλλαξαν.
- Νέο film «Life Along the Way»: 13 αυθεντικές φωτογραφίες (Τενερίφη 4, Μαρόκο 6, Σλοβενία 3), Discover → Experience → Connect, 23,8″, 30fps, loop χωρίς ραφή (το τελευταίο crossfade καταλήγει στο πρώτο πλάνο). Διαφορετική κίνηση ανά πλάνο, δύο clean cuts, ενιαίο ήπιο grading, ελαφρύ σκούρωμα χαμηλά σε 4 φωτεινά πλάνα για το κείμενο. Χωρίς 2.5D (θα ήθελε τεχνητό φόντο πίσω από ανθρώπους).
- Αρχεία: `shared/media/video/along-film-1920.mp4`, `along-film-portrait-1080.mp4` (κινητό/tablet portrait: ξεχωριστό κάδρο, όπως και πριν, αλλιώς το 16:9 χάνει ≈3/4 του πλάτους), `along-film-poster.webp`. Builder: `tools/media/build-brand-film.py`. Μόνο `src`, `poster` και `aria-label` άλλαξαν στο hero.
- Όριο: τα originals Σλοβενίας/Μαρόκου δεν ήταν στον φάκελο, οπότε αυτά τα πλάνα βγαίνουν από τις εκδόσεις 1600px (μεγέθυνση έως 1,29× στο desktop). Γι' αυτό master 1080p και όχι 4K. Με τα originals: `--originals <φάκελος> --height 2160`.
- Rollback: τα προηγούμενα videos στο git (443b8d1, `shared/media/video/film-*`) και στα Project files (`media-update/previous-hero-film/`).
- Μαζί: `founder-tenerife-{800,1600}.webp` (IMG_3033, επιλογή και επιβεβαίωση ταυτότητας από τον Michalis), νέα alt EL/EN στο `shared/together.js`. Μόνο crop, έκθεση, χρώμα.
- Memory Wall: 9 θέσεις όπως πριν (3 Τενερίφη, 3 Μαρόκο, 3 Σλοβενία). Νέες: van-laughs, cliffs-from-the-boat, surfer-shore. Βγήκαν από το wall: surf-crew, yoga-studio, ljubljana-evening (μένουν στις σελίδες των ταξιδιών). Τα δύο videos άλλαξαν θέση μεταξύ τους για σωστό crop.
- Προσωρινή editorial επιλογή στο `shared/stories-page.js → hero.media` (βλ. ALONG-STORIES-RULES): η Τενερίφη δίνει μόνο λεζάντα, χωρίς εγγραφή, link, φίλτρο ή χάρτη. Το εύρος ημερομηνιών του wall ακολουθεί τα prints (Απρ 2026 — Δεκ 2026).
- Checks (τοπικά, 1920×1080, 1440×900, 768×1024, 390×844, έξι σελίδες): άνοιγμα τελείας, autoplay/pause/loop, σωστό αρχείο ανά συσκευή, crops, εικόνες, console, overflow, switcher: καθαρά. Archive και Moments του Stories ίδια με πριν.
- Pending για WordPress: gallery πεδίο για το wall, video/poster πεδία hero, εγγραφή Τενερίφης. Προτάσεις: `founder-home` της αρχικής. Not verified: πραγματικές συσκευές, Safari/Firefox.
- Commit 6c0a3e0. Live (along-travel.netlify.app, built-in browser): έξι σελίδες 200, noindex, νέα assets, film σε αναπαραγωγή, wall και πορτραίτο EL/EN, χωρίς broken εικόνες, console errors ή overflow.

## Final Media Update, διορθώσεις Michalis — φωτογραφία αρχικής, στιγμές Τενερίφης (2026-12-23)

- Αρχική, «Η ιστορία μας» (EL/EN): η φωτογραφία της Λιουμπλιάνας που ήταν στο Μαζί (`founder-portrait-{800,1179}.webp`, ήδη στο repo) στη θέση του `founder-home`. Νέα alt. Χωρίς αλλαγή σε layout ή CSS.
- Ιστορίες, «Μικρές αναμνήσεις»: δύο νέες στιγμές από την Τενερίφη, `open-arms` (φωτογραφία, θέση 3) και `v-pilot-whales` (βίντεο, θέση 5). Οι έξι προηγούμενες μένουν όλες (6 → 8).
- Βίντεο: IMG_3345.MOV (SDR, 720×1280), crop 720×900, 4″, 30fps, βουβό, ≈1,1 MB, με dissolve στο σημείο του loop.
- Νέο προαιρετικό `moments.extra` στο `shared/stories-page.js`: προσθέτει στιγμές στη θέση `at` με δική τους λεζάντα τόπου/ημερομηνίας. Προσωρινό, χωρίς εγγραφή ταξιδιού, link ή φίλτρο. Διορθώθηκε και η λεζάντα τόπου του `moments.media`.
- Το ύψος του pinned scene ακολουθεί πλέον τον αριθμό των στιγμών, ώστε ο ρυθμός του scroll να μένει ίδιος (με 6 στιγμές ίδιο ύψος με πριν).
- Checks (τοπικά, 1440×900, 768×1024, 390×844, EL/EN): crops, σειρά και λεζάντες, αναπαραγωγή βίντεο, console, 404, overflow: καθαρά. Not verified: πραγματικές συσκευές, Safari/Firefox.
- Pending: έγκριση επιλογών από τον Michalis. Στο WordPress οι στιγμές περνούν στην εγγραφή της Τενερίφης.
- Μαζί, «Οι αξίες μας» 02, πρώτη γραμμή (φάλαινες): νέα φωτογραφία `d-whales-780.webp` στη θέση του `d-ocean`, EL/EN, με `object-position` ώστε να φαίνονται τα πτερύγια στο κάθετο κάδρο. Το αρχείο που δόθηκε είναι 780×521, άρα στο desktop μεγεθύνεται ≈1,4×: αν υπάρχει μεγαλύτερο, αντικαθίσταται.

## Stage 13 — Brand Guidelines & Digital Design System (2026-12-23)

- Μόνο τεκμηρίωση. Εγκεκριμένο frontend: `58d1223`. Κανένα αρχείο HTML, CSS, JS ή media δεν άλλαξε.
- Νέα έγγραφα: `docs/BRAND-GUIDELINES.md` (στρατηγική, φωνή, οπτική ταυτότητα, φωτογραφία, εφαρμογή), `docs/DESIGN-SYSTEM.md` (foundations, components, motion, page templates), `docs/FRONTEND-REFERENCE.md` (baseline, πεδία εμπειριών, αυτόματη διανομή, δίγλωσση αρχιτεκτονική, φόρμα, acceptance checklist, pending).
- Ενδείξεις κατάστασης σε όλα: Approved, Implemented, Pending, Proposed, Not verified. Τα παλιά έγγραφα διατηρούνται, οι αποκλίσεις τους γράφονται στο FRONTEND-REFERENCE §9.
- Global Header Rule: το CTA ακολουθεί το χρώμα του λογοτύπου. Επιβεβαιώθηκε σε browser στα 1440px, σε αρχική θέση και scroll, σε 10 ελληνικές και 4 αγγλικές σελίδες.
- Ευρήματα χωρίς διόρθωση (§9.1): χωρίς language switcher στα 900–1099px, CTA σε αναβολή ή πλήρη εμπειρία που η φόρμα δεν δέχεται, ξεχωριστή λογική ημερομηνιών στην αρχική, HTTP 200 σε άγνωστα slugs, SEO των single σελίδων μέσω JS.
- Εγκεκριμένα test cases για το WordPress: Τενερίφη (ολοκληρωμένο), Μπαλί 14–23 Μαΐου 2027 (επερχόμενο), αυθεντικές φωτογραφίες Φοινικούντας, εύκολη διαχείριση από τον Κωνσταντίνο. Newsletter εκτός scope.
- Checks: paths, κλάσεις, μεταβλητές, tokens, πεδία και εσωτερικά links των τριών εγγράφων με script, `check-data.mjs` 4/4. Not verified: πραγματικές συσκευές, Safari/Firefox, Core Web Vitals.
- Pending: έγκριση των εγγράφων από τον Michalis, απόφαση για τα ευρήματα. Το Stage 14 δεν ξεκινά χωρίς έγκριση.
- Commit 657fc34.

## Stage 13 — Final Closeout & Frontend Freeze (2026-12-23)

- Τα BRAND-GUIDELINES, DESIGN-SYSTEM και FRONTEND-REFERENCE εγκρίθηκαν από τον Michalis ως βάση για το WordPress.
- C1: ο υπάρχων language switcher είναι ορατός σε όλα τα πλάτη. Αφαιρέθηκε ο κανόνας του `b.css` που τον έκρυβε κάτω από 1100px. Καμία άλλη αλλαγή στο frontend, κανένα δεύτερο switcher.
- Checks (τοπικά, Chromium): 11 σελίδες × EL/EN × 9 πλάτη (390, 768, 899, 900, 1024, 1099, 1100, 1280, 1440). Ένας ορατός switcher, καμία επικάλυψη, ελάχιστη απόσταση 18px. Αλλαγή γλώσσας EL ↔ EN στα 900 και 1024 με διατήρηση σελίδας και query.
- Νέο εύρημα C15, υπήρχε ήδη: στην ελληνική αρχική στα 900–935px περίπου, σημείωση του `#together` ξεπερνά το πλάτος έως 12px. Δεν διορθώθηκε λόγω scope lock.
- C2–C15 μεταφέρονται σε WordPress Architecture, Integration και Production QA.
- Αποφάσεις για το Stage 14 (FRONTEND-REFERENCE §8.3): κοινός μηχανισμός διαθεσιμότητας και CTA, Next Journey μόνο με upcoming, server-side SEO ανά εμπειρία και γλώσσα, πραγματικό 404, ένδειξη πληρότητας και ανεξάρτητη έγκριση μετάφρασης.
- Repository σε private: δεν έγινε ακόμη. Το Netlify είναι σε Free plan με ένα μέλος και τα commits έχουν author «Claude», οπότε τα αυτόματα deploys από private repo μπορεί να μπλοκαριστούν. Περιμένει απόφαση.
- Frontend freeze: το Netlify είναι πλέον μόνο design reference για το WordPress Integration.
- Status: Stage 13 Approved & Completed. Επόμενο, μετά από έγκριση: Stage 14 — WordPress Architecture & Technical Planning.
- Τελικό baseline: tag `frontend-final-v1.0`, commit `eecc9a351a1debbab6d1994afa6662b245972639`.
