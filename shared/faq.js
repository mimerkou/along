/* along. — shared FAQ data source (Stage 04.3, extended in Stage 11.1)
   One source for every FAQ surface:
   · Homepage FAQ ("Πριν ξεκινήσουμε μαζί"): published entries with showOnHomepage, sorted by `order`, max 5.
   · Contact «Χρήσιμες πληροφορίες»: first 3 published entries by `order`.
   · /faq/ page: every published entry, grouped by `category` (ALONG_FAQ_CATEGORIES, by `order`),
     sorted by `categoryOrder` inside each group. Categories without published entries are hidden.
     The static markup in faq/index.html is generated from this file: node tools/faq/build.mjs

   Fields
   · id, question, answer, order, showOnHomepage, status: unchanged since Stage 04.3.
     `order` is the homepage / global order. `answer` stays plain text (the homepage prints it as is).
   · category: id from ALONG_FAQ_CATEGORIES.
   · categoryOrder: position inside its category on /faq/.
   · links (optional, /faq/ only): [{ text, href }]. The first occurrence of `text` in the answer becomes
     an inline link; the wording of the answer never changes.

   WordPress mapping (future): CPT "faq" → question (title), answer (content, links inline in the editor),
   order (menu_order), showOnHomepage (ACF true/false), status (post_status), category (taxonomy
   "faq_category": name, slug, term order, ACF "short" label), categoryOrder (ACF number).
   EN (Stage 12.1, completed in 12.4): same ids, order, category, status and homepage flag; translated fields in
   i18n.en { question, answer, links } and, for categories, i18n.en { label, short }. The English homepage, /en/contact/
   and /en/faq/ read the same entries, so a question has one English wording everywhere. English links point to /en/ pages.
   WordPress: WPML / Polylang translation of each post and term. */
window.ALONG_FAQ_CATEGORIES = [
  { id: "experience", label: "Η εμπειρία του along.", short: "Η εμπειρία", order: 1,
    i18n: { en: { label: "The along. experience", short: "The experience" } } },
  { id: "practical", label: "Προετοιμασία & πρακτικά", short: "Πρακτικά", order: 2,
    i18n: { en: { label: "Preparation & practical information", short: "Practical" } } },
  { id: "joining", label: "Ενδιαφέρον & συμμετοχή", short: "Συμμετοχή", order: 3,
    i18n: { en: { label: "Enquiries & participation", short: "Participation" } } }
];

window.ALONG_FAQ = [
  {
    id: "solo",
    question: "Μπορώ να συμμετάσχω αν ταξιδεύω μόνος;",
    answer: "Φυσικά! Δεν χρειάζεται να έχεις ήδη παρέα για να ταξιδέψεις μαζί μας. Οι εμπειρίες του along. απευθύνονται σε solo travelers, ζευγάρια και παρέες φίλων.",
    order: 1, showOnHomepage: true, status: "publish",
    category: "experience", categoryOrder: 1,
    i18n: { en: { question: "Can I join if I’m travelling on my own?",
      answer: "Of course! You don’t need someone to travel with to join us. along. trips and events are for solo travellers, couples and groups of friends alike." } }
  },
  {
    id: "fitness",
    question: "Χρειάζεται να έχω καλή φυσική κατάσταση;",
    answer: "Κάθε ταξίδι και δράση έχει διαφορετικό χαρακτήρα και απαιτήσεις. Στη σελίδα κάθε εμπειρίας θα βρίσκεις τις απαραίτητες πληροφορίες, ώστε να επιλέξεις αυτό που σου ταιριάζει.",
    order: 2, showOnHomepage: true, status: "publish",
    category: "practical", categoryOrder: 1,
    i18n: { en: { question: "Do I need to be particularly fit?",
      answer: "Every trip and event has its own character and demands. You’ll find everything you need to know on each one’s page, so you can choose what suits you." } }
  },
  {
    id: "pace",
    question: "Πώς είναι ο ρυθμός των ταξιδιών σας;",
    answer: "Μας αρέσει να γνωρίζουμε κάθε προορισμό ουσιαστικά, χωρίς περιττή βιασύνη. Με χρόνο για εξερεύνηση, δραστηριότητες, ξεκούραση και αυθόρμητες στιγμές.",
    order: 3, showOnHomepage: true, status: "publish",
    category: "experience", categoryOrder: 2,
    i18n: { en: { question: "What’s the pace of your trips like?",
      answer: "We like to get to know each destination properly, without rushing. There’s time for exploring, activities, rest and the moments nobody planned." } }
  },
  {
    id: "included",
    question: "Τι περιλαμβάνει κάθε ταξίδι ή δράση;",
    answer: "Το πρόγραμμα, οι δραστηριότητες, οι παροχές και οι πρακτικές πληροφορίες παρουσιάζονται ξεχωριστά στη σελίδα κάθε ταξιδιού ή δράσης.",
    order: 4, showOnHomepage: true, status: "publish",
    category: "practical", categoryOrder: 2,
    i18n: { en: { question: "What does each trip or event include?",
      answer: "The programme, activities, inclusions and practical information are set out on the page of each trip or event." } }
  },
  {
    id: "interest",
    question: "Πώς μπορώ να δηλώσω ενδιαφέρον;",
    answer: "Επίλεξε το ταξίδι ή τη δράση που σε ενδιαφέρει και συμπλήρωσε τη φόρμα εκδήλωσης ενδιαφέροντος. Θα επικοινωνήσουμε μαζί σου για τα επόμενα βήματα.",
    order: 5, showOnHomepage: true, status: "publish",
    category: "joining", categoryOrder: 1,
    links: [{ text: "φόρμα εκδήλωσης ενδιαφέροντος", href: "/contact/?type=trip" }],
    i18n: { en: { question: "How do I register my interest?",
      answer: "Choose the trip or event you’d like to join and fill in the interest form. We’ll get in touch about the next steps.",
      links: [{ text: "interest form", href: "/en/contact/?type=trip" }] } }
  },
  {
    id: "trips-events",
    question: "Ποια είναι η διαφορά ανάμεσα στα ταξίδια και τις δράσεις;",
    answer: "Τα ταξίδια μάς οδηγούν σε νέους προορισμούς, στην Ελλάδα και στο εξωτερικό, συνδυάζοντας την εξερεύνηση με ξεχωριστές εμπειρίες. Οι δράσεις είναι μικρότερες αποδράσεις ή αυτόνομες δραστηριότητες, που μας δίνουν την ευκαιρία να ξεφύγουμε από την καθημερινότητα και να συναντηθούμε πιο συχνά.",
    order: 6, showOnHomepage: false, status: "publish",
    category: "experience", categoryOrder: 3,
    links: [{ text: "Τα ταξίδια", href: "/trips/" }, { text: "Οι δράσεις", href: "/events/" }],
    i18n: { en: { question: "What’s the difference between trips and events?",
      answer: "Trips take us to new destinations, in Greece and abroad, combining exploration with distinctive experiences. Events are shorter escapes or stand-alone activities that give us the chance to step away from everyday life and get together more often.",
      links: [{ text: "Trips", href: "/en/trips/" }, { text: "Events", href: "/en/events/" }] } }
  },
  {
    id: "activities",
    question: "Χρειάζεται να συμμετέχω σε όλες τις δραστηριότητες;",
    answer: "Κάθε εμπειρία έχει τον δικό της χαρακτήρα. Εάν κάποια δραστηριότητα δεν σου ταιριάζει, μπορείς να επικοινωνήσεις μαζί μας πριν δηλώσεις συμμετοχή, ώστε να συζητήσουμε τις δυνατότητες που προσφέρει το συγκεκριμένο ταξίδι ή η δράση.",
    order: 7, showOnHomepage: false, status: "publish",
    category: "experience", categoryOrder: 4,
    links: [{ text: "επικοινωνήσεις μαζί μας", href: "/contact/" }],
    i18n: { en: { question: "Do I have to take part in every activity?",
      answer: "Every experience has its own character. If an activity doesn’t feel right for you, you can get in touch with us before you confirm your participation, so we can talk through the options that particular trip or event offers.",
      links: [{ text: "get in touch with us", href: "/en/contact/" }] } }
  },
  {
    id: "equipment",
    question: "Χρειάζομαι ειδικό εξοπλισμό ή προηγούμενη εμπειρία;",
    answer: "Οι ανάγκες διαφέρουν ανάλογα με τον προορισμό και τις δραστηριότητες. Όπου απαιτείται συγκεκριμένος εξοπλισμός ή προηγούμενη εμπειρία, θα βρίσκεις σχετικές πληροφορίες στη σελίδα της εμπειρίας. Αν έχεις κάποια αμφιβολία, μπορείς πάντα να επικοινωνήσεις μαζί μας.",
    order: 8, showOnHomepage: false, status: "publish",
    category: "practical", categoryOrder: 3,
    links: [{ text: "επικοινωνήσεις μαζί μας", href: "/contact/" }],
    i18n: { en: { question: "Do I need special equipment or previous experience?",
      answer: "It depends on the destination and the activities. Where specific equipment or previous experience is needed, you’ll find the details on the experience’s page. If you’re unsure about anything, you can always get in touch with us.",
      links: [{ text: "get in touch with us", href: "/en/contact/" }] } }
  },
  {
    id: "confirmation",
    question: "Η εκδήλωση ενδιαφέροντος σημαίνει ότι έχω εξασφαλίσει τη θέση μου;",
    answer: "Όχι. Η εκδήλωση ενδιαφέροντος είναι το πρώτο βήμα για να έρθουμε σε επικοινωνία. Η διαθεσιμότητα, οι λεπτομέρειες και η διαδικασία επιβεβαίωσης της συμμετοχής σου θα διευκρινιστούν στη συνέχεια.",
    order: 9, showOnHomepage: false, status: "publish",
    category: "joining", categoryOrder: 2,
    i18n: { en: { question: "Does registering my interest mean my place is secured?",
      answer: "No. Registering your interest is the first step in getting in touch. Availability, the details and the process for confirming your participation will be clarified after that." } }
  },
  {
    id: "updates",
    question: "Πώς μπορώ να ενημερώνομαι για τις επόμενες εμπειρίες;",
    answer: "Μπορείς να επισκέπτεσαι τις ενότητες Ταξίδια και Δράσεις του website μας ή να μας ακολουθείς στο Instagram. Αν ενδιαφέρεσαι για κάποια μελλοντική εμπειρία, μπορείς επίσης να μας στείλεις ένα μήνυμα μέσω της σελίδας Επικοινωνία.",
    order: 10, showOnHomepage: false, status: "publish",
    category: "joining", categoryOrder: 3,
    links: [
      { text: "Ταξίδια", href: "/trips/" }, { text: "Δράσεις", href: "/events/" },
      { text: "Instagram", href: "https://www.instagram.com/soma.retreatlab/", external: true },
      { text: "Επικοινωνία", href: "/contact/" }
    ],
    i18n: { en: { question: "How can I stay up to date with upcoming experiences?",
      answer: "You can visit the Trips and Events sections of our website or follow us on Instagram. If you’re interested in a future experience, you can also send us a message through our Contact page.",
      links: [
        { text: "Trips", href: "/en/trips/" }, { text: "Events", href: "/en/events/" },
        { text: "Instagram", href: "https://www.instagram.com/soma.retreatlab/", external: true },
        { text: "Contact", href: "/en/contact/" }
      ] } }
  }
];

/* Node (tools/faq/build.mjs) reads the same file */
if (typeof module !== "undefined" && module.exports) module.exports = { categories: window.ALONG_FAQ_CATEGORIES, items: window.ALONG_FAQ };
