/* along. — /together/ content model (Stage 08).
   Static brand storytelling: the copy lives in /together/index.html today and maps 1:1 onto the fields below
   (future WordPress: one "Together" page with grouped fields, no page builder). The page script reads `team`
   so a confirmed portrait or a new member appears without touching the layout. Full field list: docs/TOGETHER-PAGE-SCHEMA.md

   team[]: people of along.
     id, status ("publish" | "draft"), order, kind ("founder" | "team" | "partner"),
     name, role, quote, bio[] (paragraphs),
     portrait: { src, srcset, alt, credit } | null  → null keeps the designed placeholder (never an AI portrait),
     links: [{ label, url }] (optional),
     i18n.en: { name, role, quote, portrait: { alt } } — the English page reads only these (missing = keep the page's own English copy).
   Only the founder is published today. Members with kind "team" or "partner" render in a quiet list under the founder
   only when at least one is published, so no empty section ever shows. */
window.ALONG_TOGETHER = {
  team: [
    {
      id: "konstantinos-mais",
      status: "publish",
      order: 1,
      kind: "founder",
      name: "Κωνσταντίνος Μάης",
      role: "Ιδρυτής & Διοργανωτής",
      quote: "«Δεν χρειάζεται να διαλέξω ανάμεσα στη δουλειά μου και στο να βλέπω τον κόσμο.»",
      /* Stage 12.3 · English (shared/i18n.js → tx): same shape, never a Greek fallback on /en/together/ */
      i18n: { en: {
        name: "Konstantinos Mais",
        role: "Founder & Tour Leader",
        quote: "“I don’t have to choose between my work and seeing the world.”",
        portrait: { alt: "Konstantinos Mais, founder of along., sitting on a road in Tenerife with his arms wide open, Mount Teide behind him" }
      } },
      portrait: { src: "/shared/media/together/founder/founder-tenerife-800.webp", srcset: "/shared/media/together/founder/founder-tenerife-800.webp 800w, /shared/media/together/founder/founder-tenerife-1600.webp 1600w", alt: "Ο Κωνσταντίνος Μάης, ιδρυτής του along., καθισμένος σε δρόμο της Τενερίφης με τα χέρια ανοιχτά, μπροστά στο Τέιδε", credit: null }
    }
    /* Example of a future, confirmed collaborator (keep as draft until confirmed):
    , { id: "name-surname", status: "draft", order: 2, kind: "partner", name: "…", role: "Yoga & Pilates instructor", portrait: null } */
  ]
};
