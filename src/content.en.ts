// English copy. Every visitor-facing string lives here; content.el.ts mirrors it in Greek
// (TypeScript checks that the Greek file has every key). content.ts picks one per page.

export const CONTACT_EMAIL = 'kerasma.studio@gmail.com'
// Leave empty until the account exists: every Instagram link stays hidden while it is ''.
export const INSTAGRAM_URL: string = 'https://www.instagram.com/kerasmastudio.cy'
export const INSTAGRAM_HANDLE = '@kerasmastudio.cy'
// WhatsApp: Thomas's number, international format without + or spaces (e.g. '357XXXXXXXX').
// Leave both empty to hide every WhatsApp link (footer and under the form).
export const WHATSAPP_NUMBER: string = ''
export const WHATSAPP_DISPLAY: string = ''
export const whatsappUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export const CTA: string = 'Get your free mockup'
export const CTA_SECONDARY: string = 'Explore our work'

export const UI = {
  skip: 'Skip to content',
  navAria: 'Main',
  homeAria: 'Kerasma Studio, back to top',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  menuAria: 'Menu',
  langAria: 'Language',
  /** Shown on the switch that leads to the other language. */
  otherLang: { short: 'ΕΛ', label: 'Ελληνικά' },
}

export const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Our work', href: '#work' },
  { label: 'How it works', href: '#how' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO = {
  eyebrow: 'Websites for cafés, bars & restaurants',
  sub: 'Your future website, designed before you commit.',
  body: 'We create beautiful, personalized website mockups for cafés, bars and restaurants, so you can see exactly what your online presence could look like before investing.',
  reassurance: 'Free mockup within 48 hours · No obligation',
  srTitle: 'Kerasma Studio: web design for hospitality',
  mockAria: 'Homepage concept for Lino Coffee House, a fictional café',
  mockSr: 'Homepage concept for Lino Coffee House, a fictional café, shown on a laptop and a phone.',
  mockCaption: 'Concept for a fictional café · designed by Kerasma Studio',
  band2: {
    kicker: 'Concept · fictional café',
    line: 'This is what a Kerasma mockup feels like.',
  },
  band3: {
    title: 'This could be your homepage.',
    line: 'We design it around your place first. Free, no obligation.',
  },
}

export const PROOF = {
  title: 'Guests look before they book.',
  stats: [
    { value: '83%', text: "check a restaurant's website before going, at least sometimes.", src: 1 },
    { value: '68%', text: 'of those who look have been put off a restaurant by its website.', src: 2 },
    { value: '30%', text: 'have been put off by a menu that was hard to read.', src: 2 },
  ],
  sourceLabel: 'US diner surveys:',
  sources: [
    { n: 1, label: 'Toast, 2023', url: 'https://pos.toasttab.com/blog/on-the-line/restaurant-reviews-and-ratings-data' },
    { n: 2, label: 'MGH, 2019', url: 'https://www.prnewswire.com/news-releases/survey-nearly-70-of-us-diners-say-a-restaurants-website-has-discouraged-them-from-visiting-300909229.html' },
  ],
}

/** The interactive preview: the visitor puts their own name into a mockup. */
export const BIG_IDEA = {
  tryTypes: [
    { id: 'lino', label: 'Café', form: 'Café' },
    { id: 'alati', label: 'Restaurant', form: 'Restaurant' },
    { id: 'nyxta', label: 'Bar', form: 'Bar' },
  ] as { id: ConceptId; label: string; form: string }[],
  tryShowing: (type: string, name: string) => `Showing a ${type.toLowerCase()} concept with the name ${name}.`,
  tryKicker: 'Try it',
  tryTitle: 'Type your name. Watch it appear.',
  tryHint: 'A tiny taste of the real thing. Your actual mockup is built around your place, your photos and your menu.',
  tryLabel: 'Your business name',
  tryPlaceholder: 'e.g. Café Nefeli',
  tryTypeLabel: 'Type of place',
  tryCta: 'Get the real one, free',
}

export const OFFER = {
  kicker: 'How it works',
  title: 'Your future website. Before you spend a cent.',
  titleLight: 'Your future website.',
  items: [
    { n: '01', title: 'Tell us about your place.', text: 'Its name, its city and how to reach you. That is enough to start.' },
    { n: '02', title: 'We design your homepage.', text: 'Inspired by your place, on desktop and mobile, within 48 hours.' },
    { n: '03', title: 'You decide.', text: 'Like it? We talk about the complete website. Not for you? You simply say no.' },
  ],
  note: 'The mockup is a design of your homepage, not a working website. Building, hosting and the other pages come later, only if you choose to go ahead.',
  price: {
    title: 'The complete website.',
    from: 'From',
    amount: '€349',
    aria: 'From 349 euros',
    text: 'Professional, mobile-friendly websites designed for cafés, bars and restaurants.',
    note: 'Final pricing depends on your website’s needs and features.',
  },
}

export type ConceptId = 'lino' | 'alati' | 'nyxta'

export const WORK = {
  title: 'Different places. Different personalities.',
  titleLight: 'Different places.',
  kicker: 'Our work · Website concepts',
  chip: 'Concept',
  fictional: 'fictional business',
  viewAria: (name: string) => `View the ${name} concept`,
  viewButton: 'View concept',
  close: 'Close',
  dialogNote: 'A demonstration concept for a fictional business. Imagery is AI generated.',
  exploreHint: 'Scroll inside the site or use its menu to look around.',
  siteAria: (name: string, device: string) => `${name} concept website, ${device} version. Scroll to explore.`,
  desktop: 'desktop',
  mobile: 'mobile',
  dialogCta: 'Want one for your place?',
  closing: 'Your place has its own personality too.',
  note: 'Three concepts for fictional businesses, designed to show our range.',
  /** The café comes last: the hero above already shows it. */
  concepts: [
    {
      id: 'alati' as ConceptId,
      n: '01',
      label: 'The Restaurant',
      category: 'Modern Restaurant',
      name: 'Alati Kitchen',
      description: 'An editorial layout built like a magazine spread. Refined plates, a seasonal menu that reads well on a phone, and reservations always in reach.',
      backdrop: '#CBCDB6',
    },
    {
      id: 'nyxta' as ConceptId,
      n: '02',
      label: 'The Cocktail Bar',
      category: 'Cocktail Bar',
      name: 'Nyxta Bar',
      description: 'Low light, bold type and a drinks list that feels like the room. Built for the people deciding where tonight starts.',
      backdrop: '#14282D',
    },
    {
      id: 'lino' as ConceptId,
      n: '03',
      label: 'The Coffee House',
      category: 'Specialty Coffee',
      name: 'Lino Coffee House',
      description: 'Morning light, warm oak and slow pours. A calm, minimal site that puts the coffee first and the opening hours one tap away.',
      backdrop: '#E6D7BE',
    },
  ],
}

/**
 * Optional founder introduction for the About section. It stays hidden while
 * this is null. To show it, fill in real details, for example:
 * { name: 'Your name', role: 'Founder & designer', text: 'Two or three honest sentences.', photo: 'founder.jpg' }
 * (photo: a real portrait placed in public/assets/, or leave it out).
 */
export const FOUNDER: { name: string; role: string; text: string; photo?: string } | null = null

export const FEATURES = {
  title: "Everything your customers need. Nothing they don't.",
  titleLight: "Nothing they don't.",
  kicker: 'Features',
  alsoLabel: 'Also built in, when it fits:',
  lede: 'What a guest looks for on their phone, found in seconds. Shown here on Lino, one of our fictional concepts.',
  /** y = vertical position of the matching zone on the phone screen, in % of its height. */
  callouts: [
    { n: 1, side: 'left', y: 15, title: 'Custom visual design', text: 'Made from your place, never a template.' },
    { n: 2, side: 'right', y: 35, title: 'Opening hours', text: 'Clear, current and easy to find.' },
    { n: 3, side: 'left', y: 50, title: 'Digital menu', text: 'A real, readable page. Not a PDF to pinch and zoom.' },
    { n: 4, side: 'right', y: 70, title: 'Location and maps', text: 'So nobody walks past your door.' },
    { n: 5, side: 'left', y: 87, title: 'Online reservations', text: 'Connected to the booking tool you already use.' },
    { n: 6, side: 'right', y: 87, title: 'Contact in one tap', text: 'Call, email or message without searching.' },
  ],
  also: ['Photo galleries', 'Instagram integration', 'SEO foundations', 'Fast and accessible', 'Built for every screen'],
  footnote: 'Features are agreed project by project. Not every feature is included in every website.',
}

/** About Kerasma, next to the one full photograph outside the portfolio. */
export const ABOUT = {
  kicker: 'About Kerasma',
  title: 'Good places deserve to be found.',
  alt: 'A small café with its door open onto a stone lane, chairs and tables outside',
  body: 'Kerasma is an independent design studio in Nicosia, dedicated to cafés, bars and restaurants. Every place has its own personality. Its website should reflect it.',
}

export const FAQ = {
  title: 'Before we get started.',
  titleLight: 'Before we',
  kicker: 'FAQ',
  ask: 'Another question? Write to',
  items: [
    {
      q: 'What exactly is the free mockup?',
      a: 'A personalized design of your homepage: the look, the layout and the feel of your future website, shown on desktop and mobile. It is a visual concept, not a working website. Building, hosting and the other pages come later, only if you decide to go ahead.',
    },
    {
      q: 'How much does a complete website cost?',
      a: 'Complete websites start from €349. The final price depends on the pages and features your place needs. After the mockup, we send you a clear quote, with no surprises.',
    },
    {
      q: 'Can you redesign an existing website?',
      a: 'Yes. Share your current website with your request and your mockup will show a new direction for it.',
    },
    {
      q: 'Can the website reflect my existing brand?',
      a: 'Yes. We can build the visual direction from your existing logo, colors, photos and preferences. If you do not have a brand yet, we propose one that fits your place.',
    },
    {
      q: 'Can you integrate an online menu and reservations?',
      a: 'Yes, depending on the project. We can design a real menu page that is easy to read on a phone and connect the reservation system you already use. We agree on this together before anything is built.',
    },
    {
      q: 'I already have Instagram. Do I need a website?',
      a: 'Instagram is great for showing your atmosphere. A website is where people check your menu, opening hours and location, and it is what Google and Maps can read and show. The two work best together.',
    },
  ],
}

export const FORM = {
  title: "Let's bring your future website to life.",
  titleLight: "Let's bring",
  kicker: 'Free mockup request',
  /** The three answers the request needs. Anything else is asked after it is sent (see `more`). */
  labels: {
    business: 'Name of your place',
    location: 'City',
    contact: 'Email or WhatsApp',
    honeypot: 'Leave this field empty',
  },
  placeholders: {
    business: 'e.g. Café Nefeli',
    location: 'e.g. Nicosia',
    contact: 'Where we send your mockup',
  },
  errors: {
    business: 'Please add the name of your place.',
    location: 'Please add the city.',
    contactMissing: 'Please add an email or a WhatsApp number so we can reply.',
    contactInvalid: 'This looks incomplete. Please check your email or number.',
    tooFast: 'That was very fast. Please wait a second and send it again.',
  },
  notice: {
    bold: 'Online requests are being set up.',
    rest: 'You can fill this in now: when you press the button, your email app opens with everything ready to send to us.',
  },
  emailInstead: (email: string) => `Email ${email} instead`,
  /** Lines of the prefilled email used when online sending is unavailable. */
  mail: {
    subject: 'Free mockup request',
    fallbackName: 'my place',
    business: 'Place',
    location: 'City',
    contact: 'Email or WhatsApp',
  },
  lede: 'Three quick answers. Your mockup within 48 hours, with no obligation.',
  submit: 'Request my free mockup',
  sending: 'Sending your request…',
  privacy: 'Only used to prepare your mockup and reply to you.',
  privacyLink: 'Privacy policy',
  whatsapp: {
    lead: 'No time for a form?',
    link: 'Message us on WhatsApp',
    text: (business: string, city: string) =>
      `Hi Kerasma Studio, I'd like a free mockup for ${business || 'my place'}${city ? ` in ${city}` : ''}.`,
  },
  success: {
    title: 'Thank you. Your request is in.',
    body: "We'll send your mockup within 48 hours.",
  },
  /** Asked once the request is already safe with us, so skipping it costs nothing. */
  more: {
    title: 'Anything to add? (optional)',
    link: 'Website or Instagram',
    linkPlaceholder: 'yourplace.com or @yourplace',
    special: 'What makes your place special?',
    specialPlaceholder: 'Your atmosphere, your regulars, your signature dish.',
    submit: 'Add to my request',
    sending: 'Sending…',
    done: 'Added to your request. Thank you.',
    error: 'This was not sent. Your request itself is safe. Please try again.',
  },
  notConnected: {
    title: 'Our request form is not connected yet.',
    body: 'Nothing was sent. Please email us your details directly and we will reply personally.',
    button: 'Email my request instead',
  },
  error: {
    title: 'Something went wrong. Your request was not sent.',
    body: 'Please try again in a moment, or email us directly.',
  },
}

export const FOOTER = {
  navAria: 'Footer',
  explore: 'Explore',
  contact: 'Contact',
  based: 'Based in Nicosia, Cyprus',
  rights: 'All rights reserved.',
  privacy: 'Privacy policy',
  whatsapp: 'WhatsApp',
  description: 'A small independent web design studio for cafés, coffee shops, bars and restaurants. Every project starts with a free personalized mockup.',
  disclaimer: 'Lino Coffee House, Alati Kitchen and Nyxta Bar are fictional businesses created as design concepts. Imagery is AI generated.',
}
