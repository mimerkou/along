/* along. — shared FAQ data source (Stage 04.3)
   Used by the homepage FAQ ("Before you join us") and, later, the standalone
   FAQ page. WordPress mapping (future): CPT "faq" → question (title),
   answer (content), order (menu_order), showOnHomepage (ACF true/false),
   status (post_status). Homepage shows up to 5 published entries with
   showOnHomepage, sorted by order. */
window.ALONG_FAQ = [
  {
    id: "solo",
    question: "Μπορώ να συμμετάσχω αν ταξιδεύω μόνος;",
    answer: "Φυσικά! Δεν χρειάζεται να έχεις ήδη παρέα για να ταξιδέψεις μαζί μας. Οι εμπειρίες του along. απευθύνονται σε solo travelers, ζευγάρια και παρέες φίλων.",
    order: 1, showOnHomepage: true, status: "publish"
  },
  {
    id: "fitness",
    question: "Χρειάζεται να έχω καλή φυσική κατάσταση;",
    answer: "Κάθε ταξίδι και δράση έχει διαφορετικό χαρακτήρα και απαιτήσεις. Στη σελίδα κάθε εμπειρίας θα βρίσκεις τις απαραίτητες πληροφορίες, ώστε να επιλέξεις αυτό που σου ταιριάζει.",
    order: 2, showOnHomepage: true, status: "publish"
  },
  {
    id: "pace",
    question: "Πώς είναι ο ρυθμός των ταξιδιών σας;",
    answer: "Μας αρέσει να γνωρίζουμε κάθε προορισμό ουσιαστικά, χωρίς περιττή βιασύνη. Με χρόνο για εξερεύνηση, δραστηριότητες, ξεκούραση και αυθόρμητες στιγμές.",
    order: 3, showOnHomepage: true, status: "publish"
  },
  {
    id: "included",
    question: "Τι περιλαμβάνει κάθε ταξίδι ή δράση;",
    answer: "Το πρόγραμμα, οι δραστηριότητες, οι παροχές και οι πρακτικές πληροφορίες παρουσιάζονται ξεχωριστά στη σελίδα κάθε ταξιδιού ή δράσης.",
    order: 4, showOnHomepage: true, status: "publish"
  },
  {
    id: "interest",
    question: "Πώς μπορώ να δηλώσω ενδιαφέρον;",
    answer: "Επίλεξε το ταξίδι ή τη δράση που σε ενδιαφέρει και συμπλήρωσε τη φόρμα εκδήλωσης ενδιαφέροντος. Θα επικοινωνήσουμε μαζί σου για τα επόμενα βήματα.",
    order: 5, showOnHomepage: true, status: "publish"
  }
];
