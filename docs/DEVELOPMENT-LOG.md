# along. — Development log

## Stage 02 · Visual prototypes B & D (2026-12-06)
- **Built:** two isolated static prototypes on a shared base (`/shared`: official logo kit SVGs, self-hosted Manrope 200–800, placeholder media, `base.css`, `engine.js` scroll engine). Chooser at `/`.
- **B · Beyond the Ordinary:** dark cinematic. Dot Aperture hero (the dot of "μαζί." opens into the film), Connection Mask for Δολομίτες – Βενετία, pinned horizontal Character Reels, ink-reveal statement with founder, Cocoa programme list with lens preview, "come along." close.
- **D · Beyond the Shared Journey:** Parchment-led, human. Letterbox hero that widens into the film with manifesto subtitles, the Dot travels a "Σήμερα → Ιούνιος 2027" path and opens into the next-trip diptych, pinned chapters Ανακάλυψε/Ζήσε/Μοιράσου with Connection reveals, founder story + Solo/Ζευγάρι/Παρέα tabs, horizontal timeline of past/upcoming trips, "Come along." close.
- **Decisions:** no libraries; CSS custom properties driven by one rAF engine; Travelling Line only on secondary links; separate mobile layouts (bottom-sheet menu in D, native swipe instead of pins in B); reduced motion and no-JS fall back to static compositions; every image/video labelled Placeholder; no invented prices, seats, programmes or testimonials (Dolomites programme & price "Ανακοινώνονται σύντομα"; "Ενδεικτικό κείμενο" flags).
- **Checks:** screenshots at 1440×900, 768×1024, 390×844 and reduced motion (1440) for both; no console errors. Fixed: chip overlap, B mobile hero size, D story stacking/mobile width, portrait opening of the Dot, B/D reduced-motion hero order.
- **Pending:** real photos/video and founder portrait, final copy and EN version, Netlify site (set up by the client, publish dir = root), full a11y/performance audit in Final QA.
- **Commit:** see git history (`Stage 02: B & D visual prototypes`).
