// All visitor-facing copy lives here, so the site can be translated later
// (EN today; EL and RU are natural next languages in Cyprus).

export const CONTACT_EMAIL = 'kerasma.studio@gmail.com'
export const INSTAGRAM_URL = 'https://instagram.com/' // placeholder until the account exists
export const INSTAGRAM_HANDLE = '@kerasma.studio'

export const CTA = 'Get your free mockup'
export const CTA_SECONDARY = 'Explore our work'

export const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Our work', href: '#work' },
  { label: 'How it works', href: '#how' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO = {
  eyebrow: 'Web design for hospitality',
  sub: 'Your future website, designed before you commit.',
  body: "We create beautiful, personalized website mockups for cafés, bars and restaurants, so you can see exactly what your online presence could look like.",
  reassurance: 'Free personalized mockup · No obligation',
  band2: {
    kicker: 'Concept · fictional café',
    line: 'This is what a Kerasma mockup feels like.',
  },
  band3: {
    title: 'This could be your homepage.',
    line: 'We design it around your place first. Free, no obligation.',
  },
}

export const BIG_IDEA = {
  title: "Don't imagine your website. See it.",
  lede: "Choosing a website for your business shouldn't be a guessing game. That's why we create a personalized mockup before you commit.",
  points: [
    { n: '01', title: 'Your business, your identity.', text: 'We take the time to understand your place, your atmosphere and your customers.' },
    { n: '02', title: 'A website designed around you.', text: 'We create a visual direction tailored to your business, not a generic template.' },
    { n: '03', title: 'See the possibilities.', text: 'Explore your future online presence before deciding to move forward.' },
  ],
  tryKicker: 'Try it',
  tryTitle: 'Type your name. Watch it appear.',
  tryHint: 'A tiny taste of the real thing. Your actual mockup is built around your place, your photos and your menu.',
  tryLabel: 'Your business name',
  tryPlaceholder: 'e.g. Café Nefeli',
  tryTypeLabel: 'Type of place',
  tryCta: 'Get the real one, free',
}

export const HOW = {
  title: 'From your place to your screen.',
  lede: 'Getting a beautiful website starts with a simple conversation.',
  steps: [
    { n: '01', title: 'Tell us about your place.', text: 'Share your business, your style and what makes it special.' },
    { n: '02', title: 'Receive your free mockup.', text: 'We design a personalized visual concept so you can see what your website could look like.' },
    { n: '03', title: 'Make it a reality.', text: 'If you love the direction, we can discuss turning your mockup into a fully functional website.' },
  ],
}

export type ConceptId = 'lino' | 'alati' | 'nyxta'

export const WORK = {
  title: 'Different places. Different personalities.',
  lede: 'Every hospitality business has its own atmosphere. Its website should reflect it.',
  note: 'These are demonstration concepts for fictional businesses, designed to show our range. No real clients, no invented results.',
  concepts: [
    {
      id: 'lino' as ConceptId,
      n: '01',
      label: 'The Coffee House',
      category: 'Specialty Coffee',
      name: 'Lino Coffee House',
      description: 'Morning light, warm oak and slow pours. A calm, minimal site that puts the coffee first and the opening hours one tap away.',
      direction: ['Cream backgrounds', 'Warm wood', 'Minimal typography', 'Natural daylight'],
    },
    {
      id: 'alati' as ConceptId,
      n: '02',
      label: 'The Restaurant',
      category: 'Modern Restaurant',
      name: 'Alati Kitchen',
      description: 'An editorial layout built like a magazine spread. Refined plates, a seasonal menu that reads well on a phone, and reservations always in reach.',
      direction: ['Elegant composition', 'Editorial typography', 'Refined food photography', 'Sophisticated atmosphere'],
    },
    {
      id: 'nyxta' as ConceptId,
      n: '03',
      label: 'The Cocktail Bar',
      category: 'Cocktail Bar',
      name: 'Nyxta Bar',
      description: 'Low light, bold type and a drinks list that feels like the room. Built for the people deciding where tonight starts.',
      direction: ['Atmospheric photography', 'Dark visual identity', 'Strong typography', 'Contemporary nightlife'],
    },
  ],
}

export const DIFFERENT = {
  kicker: 'About Kerasma',
  title: 'More than just another website.',
  lede: 'Kerasma is a small, independent studio that only designs for hospitality. Cafés, bars and restaurants are not one client type among many. They are the whole job.',
  items: [
    { n: '01', title: 'A design made for your place.', text: 'Your website should feel like an extension of your physical business.' },
    { n: '02', title: 'See before you commit.', text: "Start with a free personalized mockup. Know what you're getting before moving forward." },
    { n: '03', title: 'Designed for real customers.', text: 'Make it easy for visitors to discover your menu, location, opening hours and reservation options.' },
    { n: '04', title: 'Made for every screen.', text: 'A beautiful and intuitive experience on desktop, tablet and mobile.' },
  ],
}

export const FEATURES = {
  title: "Everything your customers need. Nothing they don't.",
  lede: 'Every project is different. Here is what we can build in, depending on what your place needs.',
  items: [
    { icon: 'palette', title: 'Custom visual design', text: 'Made from your place, never a template.' },
    { icon: 'smartphone', title: 'Responsive mobile experience', text: 'Most of your visitors arrive on a phone.' },
    { icon: 'menu', title: 'Digital menu', text: 'A real, readable page. Not a PDF to pinch and zoom.' },
    { icon: 'calendar', title: 'Online reservation integration', text: 'Connected to the booking tool you already use.' },
    { icon: 'mail', title: 'Contact information', text: 'Call, email or message in one tap.' },
    { icon: 'map', title: 'Location and maps', text: 'So nobody walks past your door.' },
    { icon: 'clock', title: 'Opening hours', text: 'Clear, current and easy to find.' },
    { icon: 'images', title: 'Photo galleries', text: 'Your room, your plates, your people.' },
    { icon: 'search', title: 'SEO foundations', text: 'Set up so Google understands what you are.' },
    { icon: 'instagram', title: 'Social media integration', text: 'Your Instagram, working with your site.' },
    { icon: 'zap', title: 'Fast and accessible', text: 'Quick to load, easy for everyone to use.' },
  ],
  footnote: 'Features are agreed project by project. Not every feature is included in every website.',
}

export const STATEMENT = {
  title: 'Good places deserve to be found.',
  body: 'Behind every great café, bar or restaurant is an experience worth discovering. We help bring that experience online.',
}

export const FAQ = {
  title: 'Before we get started.',
  items: [
    {
      q: 'Is the website mockup really free?',
      a: 'Yes. We design a personalized visual mockup of your homepage at no cost. You do not need to buy the complete website to receive it.',
    },
    {
      q: 'What do I receive in the free mockup?',
      a: 'A personalized homepage design concept for your business: the look, the layout and the feel, shown on desktop and mobile. It is a visual design, not a working website. Hosting, development and the other pages come later, only if you decide to go ahead.',
    },
    {
      q: 'Am I obligated to purchase the website afterward?',
      a: 'No. The mockup is there to help you see the possibilities before you decide. If it is not for you, you simply say no.',
    },
    {
      q: 'How long does the process take?',
      a: 'It depends on your project. After a first conversation about your place, we tell you when to expect your mockup, and later the full website if you choose to continue.',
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
      q: 'Will my website work on mobile?',
      a: 'Yes. We design for the phone first, because that is where most people look for a place to eat or drink. Then we make sure it looks just as good on tablet and desktop.',
    },
    {
      q: 'I already have Instagram. Do I need a website?',
      a: 'Instagram is great for showing your atmosphere. A website is where people check your menu, opening hours and location, and it is what Google and Maps can read and show. The two work best together.',
    },
    {
      q: 'How much does a complete website cost?',
      a: 'It depends on what your place needs. Tell us about your business and we will send you a clear quote based on your requirements, with no surprises.',
    },
  ],
}

export const FINAL = {
  title: 'Your place deserves to be seen.',
  body: "Let's show you what your business could look like online. Your personalized mockup starts here.",
  reassurance: 'Free. Personalized. No obligation.',
}

export const FORM = {
  title: "Let's bring your future website to life.",
  lede: "Tell us a little about your business and we'll use it to create your personalized mockup.",
  submit: 'Request my free mockup',
  sending: 'Sending your request…',
  privacy: 'We only use your details to prepare your mockup and reply to you. No newsletter, no sharing, no spam.',
  types: ['Café', 'Restaurant', 'Bar', 'Other'],
  success: {
    title: 'Thank you. Your request is in.',
    body: "We'll look at your place and get back to you by email to talk about your mockup.",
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
  description: 'A small independent web design studio for cafés, coffee shops, bars and restaurants. Every project starts with a free personalized mockup.',
  disclaimer: 'Lino Coffee House, Alati Kitchen and Nyxta Bar are fictional businesses created as design concepts. Imagery is AI generated.',
}
