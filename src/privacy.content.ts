// Privacy policy text, English and Greek. Keep both in step, and change `updated` when the text changes.
// Facts it relies on: requests go through Formspree to a Gmail inbox, the site is hosted on GitHub Pages,
// no analytics, no cookies, nothing stored in the browser. If one of these changes, update this file.

type Block = { p: string } | { ul: string[] }
type Section = { id: string; title: string; body: Block[] }
type Policy = {
  title: string
  metaDescription: string
  intro: string
  updatedLabel: string
  updated: string
  tocLabel: string
  back: string
  homeAria: string
  langAria: string
  otherLang: { short: string; label: string }
  sections: Section[]
}

const EMAIL = 'kerasma.studio@gmail.com'

const en: Policy = {
  title: 'Privacy policy',
  metaDescription: 'How Kerasma Studio handles the details you share when you request a free website mockup or contact us.',
  intro: 'How Kerasma Studio handles the personal details you share when you request a free mockup or contact us. We collect as little as possible and we never sell it.',
  updatedLabel: 'Last updated:',
  updated: '26 December 2026',
  tocLabel: 'On this page',
  back: 'Back to the website',
  homeAria: 'Kerasma Studio, back to the website',
  langAria: 'Language',
  otherLang: { short: 'ΕΛ', label: 'Ελληνικά' },
  sections: [
    {
      id: 'responsible',
      title: 'Who is responsible',
      body: [{ p: `Kerasma Studio, an independent web design studio based in Nicosia, Cyprus, is responsible for your data. For any question about it, email ${EMAIL}.` }],
    },
    {
      id: 'collect',
      title: 'What we collect',
      body: [
        {
          ul: [
            'Mockup requests on this website: the name and city of your business, your email address or WhatsApp number, the type of business if you chose one in our “Try it” preview, your website or Instagram and what makes your place special if you add them, the language of the page you used, and which of our ads or links brought you here, if you came through one.',
            'Forms on Facebook or Instagram: the answers you give in our form there, which Meta passes on to us.',
            'Emails and WhatsApp messages: the information you choose to send us.',
            'Technical data: when a page loads, the website host receives your IP address and browser details. The form service receives them too when you send a request.',
          ],
        },
        { p: 'We do not use analytics, advertising or tracking cookies on this website.' },
      ],
    },
    {
      id: 'why',
      title: 'Why we use it, and on what basis',
      body: [
        {
          ul: [
            'To prepare your free mockup and reply to you, then to discuss a website project if you want one: steps taken at your request before a possible contract.',
            'To keep the website and the form working and protected against spam: our legitimate interest.',
          ],
        },
        { p: 'We never add you to a newsletter or a mailing list, and we never use your details for advertising.' },
      ],
    },
    {
      id: 'who',
      title: 'Who receives it',
      body: [
        { p: 'Only Kerasma Studio. A few service providers handle data on our behalf:' },
        {
          ul: [
            'Formspree (Formspree, Inc.), which delivers the requests sent from this website to our inbox.',
            'Google (Gmail), where requests and emails arrive.',
            'GitHub (GitHub, Inc.), which hosts this website.',
            'Meta (WhatsApp, Facebook, Instagram), if you contact us there or use one of our forms there. Meta’s own privacy policy applies to what it collects.',
          ],
        },
        { p: 'Some of these providers may process data outside the European Union. They rely on safeguards provided for by the GDPR, such as the European Commission’s standard contractual clauses. We never sell your data.' },
      ],
    },
    {
      id: 'keep',
      title: 'How long we keep it',
      body: [{ p: 'Requests and messages are kept as long as needed to prepare your mockup and discuss a project, and at most 12 months if no project follows. If we work together, we keep what the project and the law require (invoices, for example) for the period the law sets.' }],
    },
    {
      id: 'rights',
      title: 'Your rights',
      body: [
        { p: `You can ask to access, correct or delete your data, to restrict or object to its use, and to receive it in a portable format. Email ${EMAIL}: we reply within one month.` },
        { p: 'You can also complain to the Office of the Commissioner for Personal Data Protection in Cyprus (dataprotection.gov.cy).' },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      body: [{ p: 'This website does not set cookies and does not store anything in your browser.' }],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: [{ p: 'We may update this policy. The date at the top of the page shows the latest version.' }],
    },
  ],
}

const el: Policy = {
  title: 'Πολιτική απορρήτου',
  metaDescription: 'Πώς η Kerasma Studio χειρίζεται τα στοιχεία που μας δίνετε όταν ζητάτε δωρεάν μακέτα ιστοσελίδας ή επικοινωνείτε μαζί μας.',
  intro: 'Πώς η Kerasma Studio χειρίζεται τα προσωπικά στοιχεία που μας δίνετε όταν ζητάτε δωρεάν μακέτα ή επικοινωνείτε μαζί μας. Συλλέγουμε όσο το δυνατόν λιγότερα και δεν τα πουλάμε ποτέ.',
  updatedLabel: 'Τελευταία ενημέρωση:',
  updated: '26 Δεκεμβρίου 2026',
  tocLabel: 'Σε αυτή τη σελίδα',
  back: 'Επιστροφή στην ιστοσελίδα',
  homeAria: 'Kerasma Studio, επιστροφή στην ιστοσελίδα',
  langAria: 'Γλώσσα',
  otherLang: { short: 'EN', label: 'English' },
  sections: [
    {
      id: 'responsible',
      title: 'Ποιος είναι υπεύθυνος',
      body: [{ p: `Υπεύθυνη για τα δεδομένα σας είναι η Kerasma Studio, ένα ανεξάρτητο στούντιο σχεδιασμού ιστοσελίδων με έδρα τη Λευκωσία, Κύπρος. Για οποιαδήποτε ερώτηση, γράψτε μας στο ${EMAIL}.` }],
    },
    {
      id: 'collect',
      title: 'Τι συλλέγουμε',
      body: [
        {
          ul: [
            'Αιτήματα μακέτας σε αυτή την ιστοσελίδα: το όνομα και την πόλη της επιχείρησής σας, το email ή τον αριθμό WhatsApp σας, το είδος της επιχείρησης αν το επιλέξατε στη δοκιμή της αρχικής σελίδας, την ιστοσελίδα ή το Instagram σας και τι κάνει τον χώρο σας ξεχωριστό αν τα προσθέσετε, τη γλώσσα της σελίδας που χρησιμοποιήσατε, καθώς και ποια διαφήμιση ή ποιος σύνδεσμός μας σας έφερε εδώ, αν ήρθατε από εκεί.',
            'Φόρμες στο Facebook ή στο Instagram: τις απαντήσεις που δίνετε στη φόρμα μας εκεί, τις οποίες μας διαβιβάζει η Meta.',
            'Email και μηνύματα WhatsApp: τις πληροφορίες που επιλέγετε να μας στείλετε.',
            'Τεχνικά δεδομένα: όταν φορτώνει μια σελίδα, ο πάροχος φιλοξενίας λαμβάνει τη διεύθυνση IP σας και στοιχεία του προγράμματος περιήγησης. Τα λαμβάνει και η υπηρεσία της φόρμας όταν στέλνετε αίτημα.',
          ],
        },
        { p: 'Δεν χρησιμοποιούμε analytics ούτε cookies διαφήμισης ή παρακολούθησης σε αυτή την ιστοσελίδα.' },
      ],
    },
    {
      id: 'why',
      title: 'Γιατί τα χρησιμοποιούμε και σε ποια βάση',
      body: [
        {
          ul: [
            'Για να ετοιμάσουμε τη δωρεάν μακέτα σας και να σας απαντήσουμε, και στη συνέχεια για να συζητήσουμε ένα έργο ιστοσελίδας αν το θέλετε: ενέργειες κατόπιν αιτήματός σας πριν από ενδεχόμενη σύμβαση.',
            'Για να λειτουργούν η ιστοσελίδα και η φόρμα και να προστατεύονται από spam: έννομο συμφέρον μας.',
          ],
        },
        { p: 'Δεν σας προσθέτουμε ποτέ σε newsletter ή λίστα αλληλογραφίας και δεν χρησιμοποιούμε ποτέ τα στοιχεία σας για διαφήμιση.' },
      ],
    },
    {
      id: 'who',
      title: 'Ποιος τα λαμβάνει',
      body: [
        { p: 'Μόνο η Kerasma Studio. Ορισμένοι πάροχοι υπηρεσιών επεξεργάζονται δεδομένα για λογαριασμό μας:' },
        {
          ul: [
            'Formspree (Formspree, Inc.), που παραδίδει στα εισερχόμενά μας τα αιτήματα που στέλνονται από αυτή την ιστοσελίδα.',
            'Google (Gmail), όπου φτάνουν τα αιτήματα και τα email.',
            'GitHub (GitHub, Inc.), που φιλοξενεί αυτή την ιστοσελίδα.',
            'Meta (WhatsApp, Facebook, Instagram), αν επικοινωνήσετε μαζί μας εκεί ή χρησιμοποιήσετε μια φόρμα μας εκεί. Για όσα συλλέγει η ίδια η Meta ισχύει η δική της πολιτική απορρήτου.',
          ],
        },
        { p: 'Ορισμένοι από αυτούς τους παρόχους ενδέχεται να επεξεργάζονται δεδομένα εκτός Ευρωπαϊκής Ένωσης, με εγγυήσεις που προβλέπει ο ΓΚΠΔ, όπως οι τυποποιημένες συμβατικές ρήτρες της Ευρωπαϊκής Επιτροπής. Δεν πουλάμε ποτέ τα δεδομένα σας.' },
      ],
    },
    {
      id: 'keep',
      title: 'Πόσο καιρό τα κρατάμε',
      body: [{ p: 'Τα αιτήματα και τα μηνύματα φυλάσσονται όσο χρειάζεται για να ετοιμάσουμε τη μακέτα σας και να συζητήσουμε ένα έργο, και το πολύ 12 μήνες αν δεν ακολουθήσει συνεργασία. Αν συνεργαστούμε, κρατάμε ό,τι απαιτούν το έργο και ο νόμος (για παράδειγμα τιμολόγια) για το διάστημα που ορίζει ο νόμος.' }],
    },
    {
      id: 'rights',
      title: 'Τα δικαιώματά σας',
      body: [
        { p: `Μπορείτε να ζητήσετε πρόσβαση, διόρθωση ή διαγραφή των δεδομένων σας, περιορισμό ή αντίρρηση στη χρήση τους, καθώς και να τα λάβετε σε φορητή μορφή. Γράψτε μας στο ${EMAIL}: απαντάμε μέσα σε έναν μήνα.` },
        { p: 'Μπορείτε επίσης να υποβάλετε καταγγελία στο Γραφείο του Επιτρόπου Προστασίας Δεδομένων Προσωπικού Χαρακτήρα στην Κύπρο (dataprotection.gov.cy).' },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      body: [{ p: 'Αυτή η ιστοσελίδα δεν χρησιμοποιεί cookies και δεν αποθηκεύει τίποτα στο πρόγραμμα περιήγησής σας.' }],
    },
    {
      id: 'changes',
      title: 'Αλλαγές σε αυτή την πολιτική',
      body: [{ p: 'Μπορεί να ενημερώσουμε αυτή την πολιτική. Η ημερομηνία στην αρχή της σελίδας δείχνει την πιο πρόσφατη έκδοση.' }],
    },
  ],
}

export const POLICY = { en, el }
export const POLICY_EMAIL = EMAIL
