// English copy. Plain, confident English for experienced international readers.
// Indonesian lives in ./id.ts and must match this shape.
// Rule: no invented testimonials, client names, logos, credentials or results.

/** `figure` is what the price dialog animates when there is no public price to show. */
export type Plan = { name: string; price: string; unit: string; detail: string; figure?: string; featured?: boolean }
type Service = {
  nav: string
  number: string
  eyebrow: string
  title: string
  titleAccent: string
  summary: string
  audience: string[]
  problems: string[]
  outcome: string
  scope: { title: string; text: string }[]
  scopeTitle: string
  cardScope: string[]
  pricing: { title: string; note: string; plans: Plan[]; terms: string[] }
  upsell: { eyebrow: string; title: string; text: string; link?: string }
  faqTitle: string
  faq: { q: string; a: string }[]
  closing: { title: string; accent: string; text: string }
  seo: { title: string; description: string }
}

const va: Service = {
  nav: 'Executive Virtual Assistant',
  number: '01',
  eyebrow: 'Executive Virtual Assistant & Jakarta Operations',
  title: 'Your executive office in Jakarta,',
  titleAccent: 'without opening one.',
  summary:
    'An executive assistant based in Jakarta for your inbox, calendar, research, vendors and visits. You work with one person, and that person is Happy.',
  audience: ['Foreign founders and CEOs', 'Regional directors', 'Executives who travel to Indonesia'],
  problems: [
    'Your inbox and calendar span three time zones and never quite catch up.',
    'Jakarta vendors are hard to reach, slow to confirm or need follow-up in Indonesian.',
    'Every visit to Indonesia means hours of travel planning and last-minute changes.',
    'Small local tasks keep landing on you — or on nobody.',
  ],
  outcome:
    'You start each day with a clear inbox, a confirmed schedule and local tasks already moving. You spend your hours on decisions, not admin.',
  scope: [
    { title: 'Inbox & calendar management', text: 'Daily triage, replies to routine mail, meeting scheduling across European and Asian hours.' },
    { title: 'Market research', text: 'Suppliers, venues, partners and competitors — compared on one clear page so you can decide quickly.' },
    { title: 'SOP documentation', text: 'Your recurring processes written down step by step, so tasks run the same way every time.' },
    { title: 'Jakarta vendor coordination', text: 'Quotes, bookings, follow-ups and confirmations with local vendors, in Indonesian.' },
    { title: 'Executive visit & travel', text: 'Flights, hotels, drivers, meeting venues and a day-by-day plan for your time in Indonesia.' },
  ],
  scopeTitle: 'What your executive assistant can take on',
  cardScope: ['Inbox & calendar management', 'Jakarta vendor coordination', 'Executive visit & travel planning'],
  pricing: {
    title: 'Clear packages. No lock-in.',
    note: 'Start with the Trial Pack. If it works for you, move to a monthly retainer and keep the same assistant.',
    plans: [
      { name: 'Trial Pack', price: '$300', unit: '10 hours, one time', detail: 'Try the way we work on real tasks before you commit.' },
      { name: 'Starter', price: '$550', unit: 'per month · 20 hours', detail: 'Steady weekly support for inbox, calendar and local tasks.', featured: true },
      { name: 'Growth', price: '$1,050', unit: 'per month · 40 hours', detail: 'Daily support for busy executives, projects and visits.' },
    ],
    terms: ['Monthly plans can be changed or stopped with notice', 'NDA available on request'],
  },
  upsell: {
    eyebrow: 'After the Trial Pack',
    title: 'Keep the momentum with a monthly retainer.',
    text: 'Most of the setup work — learning your tools, contacts and preferences — happens in the trial. A retainer keeps that knowledge working for you every week.',
  },
  faqTitle: 'Before you hire an executive assistant in Jakarta',
  faq: [
    { q: 'How does the time difference work?', a: 'Jakarta (WIB, UTC+7) is five to six hours ahead of Central Europe. Much of your routine work is done before your morning starts, and there is a shared window for calls in your morning. Singapore is one hour ahead of Jakarta and Sydney three to four, so calls fit into the same working day.' },
    { q: 'Which tools do you use?', a: 'Yours. Gmail, Outlook, Google Workspace, Microsoft 365, Notion, Slack and WhatsApp are all fine. We agree on access and permissions before starting.' },
    { q: 'How is my information protected?', a: 'Your emails, files and contacts stay private. An NDA can be signed before any work begins.' },
    { q: 'What happens to unused hours?', a: 'We agree on this when you start. The aim is simple: you pay for support you actually use.' },
  ],
  closing: { title: 'Tell me what is', accent: 'on your plate.', text: 'In 15 minutes we can work out what to hand over first, and whether I am the right person for it.' },
  seo: {
    title: 'Executive Virtual Assistant in Jakarta',
    description:
      'An executive virtual assistant in Jakarta for foreign founders and CEOs: inbox, calendar, research, vendor coordination and executive travel.',
  },
}

const b2b: Service = {
  nav: 'B2B Sales & Market Entry',
  number: '02',
  eyebrow: 'B2B Sales & Market-Entry Support',
  title: 'Open the right doors',
  titleAccent: 'in Indonesia.',
  summary:
    'Stakeholder mapping, bilingual outreach and meeting setup for companies testing or entering the Indonesian market.',
  audience: ['Export directors', 'VP Commercial and sales leaders', 'International expansion leads', 'Hospitality technology companies'],
  problems: [
    'Interest in Indonesia is high, but local traction is slow.',
    'Cold outreach in English gets polite silence.',
    'You do not yet know who really decides inside local companies.',
    'Building trust with Indonesian stakeholders takes time you do not have on the ground.',
  ],
  outcome:
    'You get a clear view of who matters in your market, conversations in the right language and tone, and real meetings in your calendar — before you commit to a local hire.',
  scope: [
    { title: 'Curated stakeholder mapping', text: 'A researched list of the companies and decision-makers that fit your offer.' },
    { title: 'Bilingual outreach', text: 'First messages written and sent in English or Indonesian, matched to local business tone.' },
    { title: 'LinkedIn & WhatsApp follow-ups', text: 'Patient, polite follow-up in the channels Indonesian professionals actually use.' },
    { title: 'Meeting setup', text: 'Calls and in-person meetings confirmed, briefed and added to your calendar.' },
    { title: 'Market-entry validation', text: 'Honest feedback from the market on your offer, pricing and fit.' },
  ],
  scopeTitle: 'What market-entry support includes',
  cardScope: ['Stakeholder mapping', 'Bilingual outreach & follow-up', 'Meeting setup'],
  pricing: {
    title: 'Start with a sprint. Scale with a retainer.',
    note: 'Every market is different, so pricing is agreed after a short call about your offer and goals. You receive a written scope and fixed fee before any work starts.',
    plans: [
      { name: '72-Hour Validation Sprint', price: 'Fixed fee', figure: '72 hours', unit: 'quoted after your call', detail: 'A focused first look: stakeholder map, sample outreach and early market signals in three working days.', featured: true },
      { name: 'Monthly Retainer', price: 'Custom', unit: 'scoped to your targets', detail: 'Ongoing outreach, follow-up and meeting setup, reported every week.' },
    ],
    terms: ['Quoted in USD', 'Written scope before work starts', 'Weekly progress updates'],
  },
  upsell: {
    eyebrow: 'Prefer to run outreach yourself?',
    title: 'Use the B2B Outreach Template Vault.',
    text: 'The same structure behind our outreach — an editable playbook and a pipeline tracker — ready for your team.',
    link: 'See the Template Vault',
  },
  faqTitle: 'Before you start selling in Indonesia',
  faq: [
    { q: 'Which industries do you work with?', a: 'B2B companies selling into Indonesia, including hospitality technology. If your buyers are businesses in Indonesia, a short call will show quickly whether there is a fit.' },
    { q: 'Do you guarantee meetings or sales?', a: 'No honest partner can. What you get is careful targeting, outreach in the right language and tone, persistent follow-up and clear weekly reporting.' },
    { q: 'Who speaks for my company?', a: 'We agree on the messaging and how your company is introduced before any outreach starts. Nothing goes out in your name without your approval.' },
  ],
  closing: { title: 'Tell me what you sell,', accent: 'and to whom.', text: 'A short call is enough to see whether your buyers are here and how best to reach them.' },
  seo: {
    title: 'B2B Sales & Market-Entry Support in Indonesia',
    description:
      'Stakeholder mapping, bilingual English/Indonesian outreach and meeting setup for foreign companies entering Indonesia. Start with a 72-hour sprint.',
  },
}

const bahasa: Service = {
  nav: 'Bahasa Indonesia Tutoring',
  number: '03',
  eyebrow: 'Bahasa Indonesia Tutoring',
  title: 'Speak to Indonesia',
  titleAccent: 'in its own language.',
  summary:
    'One-to-one and corporate Bahasa Indonesia lessons for business: meetings, polite negotiation, etiquette and everyday life in Jakarta and Bali.',
  audience: ['Expat country managers', 'Relocating directors', 'Frequent business travellers'],
  problems: [
    'You lead a team in Indonesia but still rely on others to translate.',
    'Meetings feel formal until someone switches to Indonesian.',
    'You are unsure how to disagree, negotiate or say no politely.',
    'Daily life — drivers, restaurants, offices — is harder than it should be.',
  ],
  outcome:
    'You speak with more confidence in meetings and daily life, understand the etiquette behind the words, and build trust faster with Indonesian colleagues and partners.',
  scope: [
    { title: 'One-to-one online sessions', text: 'Lessons built around your role, your meetings and your goals.' },
    { title: 'Corporate language sessions', text: 'Sessions for managers and teams relocating to or working with Indonesia.' },
    { title: 'Flexible schedules', text: 'Times that work for European and Asian calendars.' },
    { title: 'Workplace etiquette coaching', text: 'Hierarchy, forms of address and polite negotiation — the culture behind the language.' },
  ],
  scopeTitle: 'What the lessons include',
  cardScope: ['One-to-one online sessions', 'Business & negotiation language', 'Workplace etiquette coaching'],
  pricing: {
    title: 'Simple hourly pricing.',
    note: 'Book a trial session first. We will agree on a plan and schedule that fits your goals.',
    plans: [
      { name: 'Weekday session', price: 'From $10', unit: 'per hour', detail: 'Monday to Friday, online.', featured: true },
      { name: 'Weekend session', price: 'From $20', unit: 'per hour', detail: 'Saturday and Sunday, online.' },
    ],
    terms: ['Payment is due three days before each session', 'Corporate group pricing on request'],
  },
  upsell: {
    eyebrow: 'For companies relocating staff',
    title: 'Corporate Expat Onboarding Bundle.',
    text: 'Language sessions and etiquette coaching for directors and managers moving to Indonesia, planned around their first months. Ask for a proposal.',
  },
  faqTitle: 'Before your first lesson',
  faq: [
    { q: 'I am a complete beginner. Is that fine?', a: 'Yes. Lessons start from where you are and focus on what you need first for work and daily life.' },
    { q: 'When do I pay?', a: 'Payment is made three days before each session. This keeps your time slot reserved.' },
    { q: 'Can my company pay for lessons for our team?', a: 'Yes. Corporate sessions and the Expat Onboarding Bundle can be invoiced to your company.' },
  ],
  closing: { title: 'Start with one lesson,', accent: 'and see how it feels.', text: 'Tell me about your work and your level, even if that level is zero. We will plan from there.' },
  seo: {
    title: 'Business Indonesian Lessons for Expats',
    description:
      'Online Bahasa Indonesia lessons for expat directors and business travellers: meetings, negotiation and workplace etiquette.',
  },
}

export const en = {
  meta: {
    siteName: 'Work With Happy',
    homeTitle: 'Executive Assistant & Jakarta Local Support | Work With Happy',
    description:
      'Navigate Jakarta and Indonesia with confidence. Get trusted executive assistance, local coordination and personal support from Happy Gultom.',
    /** Describes the business as a whole, in structured data. */
    organization:
      'Executive virtual assistance, B2B market-entry support and Bahasa Indonesia tutoring from Jakarta. Helping international professionals navigate Indonesia with confidence.',
  },

  common: {
    skip: 'Skip to content',
    learnMore: 'Learn more',
    readMore: 'Read more',
    viewAll: 'View all insights',
    whoFor: 'Who it’s for',
    included: 'What’s included',
    problem: 'The challenge',
    outcome: 'The outcome',
    pricing: 'Pricing',
    faq: 'Questions',
    inPreparation: 'In preparation',
    minRead: 'Planned guide',
    home: 'Home',
    services: 'Services',
    resources: 'Resources',
  },

  cta: {
    discovery: 'Book a 15-Minute Discovery Call',
    discoveryShort: 'Book a Discovery Call',
    marketEntry: 'Book a Market-Entry Call',
    language: 'Book a Trial Language Session',
    vault: 'Download Instant Bundle',
    vaultManual: 'Request the Bundle',
    contact: 'Contact Happy',
    explore: 'Explore Our Services',
    final: 'Book Your Discovery Call',
  },

  /** Price buttons and the price dialog. The invitation to talk matters more than the figure. */
  price: {
    show: 'Show me the price',
    showQuoted: 'See how pricing works',
    choose: 'Choose a package',
    currency: 'Price in US dollars',
    orCall: 'Or call Happy on',
    close: 'Close price',
    invite: {
      va: { title: 'Talk to Happy before you decide.', text: 'A 15-minute call is enough to see whether this package fits your work, or whether another one does.' },
      b2b: { title: 'Your quote starts with a short call.', text: 'Tell Happy about your offer and goals. You receive a written scope and a fixed fee before any work starts.' },
      bahasa: { title: 'Meet Happy in a trial session.', text: 'See how the lessons feel, then agree on a plan and schedule that fits your goals.' },
      vault: { title: 'Ask Happy before you buy.', text: 'Not sure the Vault suits your team? Send a message or call, and talk it through first.' },
    },
  },

  /** Prefilled WhatsApp / email messages, one per intent. */
  messages: {
    discovery: "Hi Happy, I'd like to book a 15-minute discovery call about executive support in Jakarta.",
    marketEntry: "Hi Happy, I'd like to book a market-entry call about doing business in Indonesia.",
    language: "Hi Happy, I'd like to book a trial Bahasa Indonesia session.",
    vault: "Hi Happy, I'd like to buy the B2B Outreach Template Vault ($29).",
    contact: "Hi Happy, I'd like to talk about working together.",
    /** Added when the visitor was looking at a specific package. */
    plan: "I'm looking at: {plan}.",
  },

  nav: {
    main: 'Main',
    homeLabel: 'Work With Happy — home',
    services: 'Services',
    servicesOverview: 'All services',
    resources: 'Resources',
    insights: 'Insights',
    insightsDesc: 'Guides for doing business in Indonesia',
    vault: 'B2B Template Vault',
    vaultDesc: 'Outreach playbook & pipeline tracker',
    about: 'About Happy',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close menu',
    language: 'Language',
    serviceDesc: {
      va: 'Inbox, calendar, vendors & visits',
      b2b: 'Stakeholder mapping & outreach',
      bahasa: 'Business Indonesian & etiquette',
    },
  },

  footer: {
    tagline: 'Your trusted assistant and local partner in Indonesia.',
    bridge: 'Jakarta · Europe · Asia-Pacific',
    explore: 'Explore',
    connect: 'Connect',
    based: 'Based in Jakarta, Indonesia (WIB, UTC+7)',
    rights: 'All rights reserved.',
  },

  home: {
    hero: {
      eyebrow: 'Executive assistance & Jakarta local support',
      title: 'Your trusted assistant and local partner',
      titleAccent: 'in Indonesia.',
      text: 'Happy helps international executives and founders work in Jakarta with confidence: calendars, vendors, visits, and the local customs nobody explains.',
      caption: 'Happy Gultom, Founder',
      clockLabel: 'Working across time zones',
    },
    intro: {
      eyebrow: 'Why we exist',
      statement: 'Indonesia rewards people who arrive',
      statementAccent: 'prepared, patient and well connected.',
      paragraphs: [
        'If you are new to Jakarta, small things take longer than they should. A vendor goes quiet. A “yes” turns out to mean “maybe”. Nobody tells you who to ask.',
        'You do not have to work it all out alone. Happy is one reliable person in Jakarta who understands how you work and how Indonesia works, and who you can ask about either.',
      ],
      link: 'How local support in Jakarta works',
      pillars: [
        { title: 'Language', text: 'Native Indonesian, fluent English. Nothing lost between the two.' },
        { title: 'Time', text: 'Jakarta starts its day before Europe, and shares working hours with Singapore and Australia.' },
        { title: 'Culture', text: 'Local etiquette and relationships, handled with care.' },
      ],
    },
    services: {
      eyebrow: 'Services',
      title: 'Three ways we help you',
      titleAccent: 'work in Indonesia.',
      lede: 'Separate services, one standard of care. Start with the one you need today — they work well together as you grow.',
    },
    why: {
      eyebrow: 'Why Work With Happy',
      title: 'Local knowledge.',
      titleAccent: 'International standards.',
      items: [
        { title: 'Indonesia-based expertise', text: 'On the ground in Jakarta, with first-hand knowledge of how local business really works.' },
        { title: 'Bilingual communication', text: 'Clear English for you, natural Indonesian for your partners, vendors and teams.' },
        { title: 'Hours that fit yours', text: 'Work moves forward before Europe wakes up, and within the same day for Singapore and Australia.' },
        { title: 'Cultural fluency', text: 'Hierarchy, tone and timing handled correctly — so trust builds faster.' },
        { title: 'Personal, accountable support', text: 'You work directly with Happy. No call centre, no anonymous handovers.' },
      ],
    },
    founder: {
      eyebrow: 'Meet the founder',
      title: 'Hello, I’m Happy.',
      paragraphs: [
        'I spent 13 years in sales at five-star hotels, looking after guests who notice every detail — where nothing can be late and everything must be right the first time.',
        'Today I bring that same standard to international professionals working with Indonesia. When you work with me, you work with me directly: one trusted person who knows your business and knows Jakarta.',
      ],
      signature: 'Happy Gultom',
      role: 'Founder, Work With Happy',
      link: 'Read Happy’s story',
    },
    vault: {
      eyebrow: 'Digital product',
      title: 'The B2B Outreach',
      titleAccent: 'Template Vault.',
      text: 'A ready-to-use outreach system for international sales teams and founders. Edit it, brand it and start your next campaign today.',
      link: 'See what’s inside',
    },
    insights: {
      eyebrow: 'Insights',
      title: 'Practical guides for',
      titleAccent: 'doing business in Indonesia.',
      lede: 'Clear, experience-based guides on operations, market entry, culture and language.',
    },
    final: {
      title: 'Let’s make Jakarta',
      titleAccent: 'easier.',
      text: 'A short, no-obligation call is the best way to start. Tell me what you need, and I will tell you honestly how I can help.',
    },
  },

  servicesPage: {
    eyebrow: 'Services',
    title: 'Support for every stage of',
    titleAccent: 'your work in Indonesia.',
    lede: 'Run your operations, grow your network and speak the language. Three focused services, delivered personally from Jakarta.',
    seo: {
      title: 'Services for Executives in Indonesia',
      description:
        'Executive assistance, Jakarta local support, B2B market entry and business Indonesian lessons, delivered personally by Happy Gultom in Jakarta.',
    },
    jakarta: {
      title: 'Mainly need someone on the ground?',
      text: 'Vendors, visits and everyday practical matters in Jakarta are part of executive support. See what that looks like day to day.',
    },
    process: {
      eyebrow: 'How we start',
      title: 'A clear start,',
      titleAccent: 'in three steps.',
      steps: [
        { title: 'Short call', text: 'A 15-minute call about your goals, timeline and what you need first.' },
        { title: 'Written proposal', text: 'A clear scope and price in writing, usually within 24 hours.' },
        { title: 'Work begins', text: 'We set up access, agree on how we communicate, and get to work.' },
      ],
    },
    unsure: {
      title: 'Not sure which service fits?',
      text: 'Tell me what you are trying to achieve in Indonesia. I will point you to the right starting point — even if it is not one of my services.',
    },
  },

  services: { va, b2b, bahasa },

  // The on-the-ground side of executive support. Same packages and prices as `services.va`.
  jakarta: {
    nav: 'Jakarta Local Support',
    navDesc: 'Vendors, visits & practical help',
    eyebrow: 'Jakarta local support',
    title: 'Someone in Jakarta',
    titleAccent: 'you can ask.',
    lede: 'Local support for foreign executives, founders and business travellers. Happy deals with vendors, prepares your visits and explains how things work here, in clear English.',
    audience: ['Foreign founders', 'Regional directors', 'Executives relocating to Jakarta', 'Business travellers'],
    linkFromVa: 'More about local support in Jakarta',
    situations: {
      title: 'When Jakarta gets complicated',
      lede: 'You may recognise a few of these.',
      items: [
        { when: 'A vendor has stopped replying to your emails.', then: 'Happy follows up in Indonesian, through the channel the vendor actually uses, and tells you plainly where things stand.' },
        { when: 'You land on Monday with four meetings across the city.', then: 'Your hotel, driver and venues are arranged around the meetings, with Jakarta traffic in mind. You receive a plan for each day.' },
        { when: 'You have three quotes and no idea which is reasonable.', then: 'You get the quotes compared on one page in English, with the questions worth asking before you choose.' },
        { when: 'Someone said yes, but nothing is happening.', then: 'Happy can help you read the answer, and suggest a polite way to find out what is really going on.' },
      ],
    },
    scope: {
      title: 'What Happy can do for you locally',
      items: [
        'Contact, brief and follow up with Jakarta vendors, in Indonesian',
        'Collect quotes and compare them in English',
        'Plan your visits: flights, hotels, drivers, venues and a daily schedule',
        'Research suppliers, venues and local services',
        'Explain local customs, forms of address and business etiquette',
      ],
    },
    limits: {
      title: 'What needs a specialist',
      text: 'Legal, tax, immigration and visa advice is not part of this service. Those questions belong with a licensed professional.',
    },
    booking: {
      title: 'Booked as part of executive support',
      text: 'Local support uses the same hours and packages as the executive assistant service. Start with the Trial Pack, and use it on one visit or one stubborn vendor.',
      link: 'See the executive assistant service',
    },
    faqTitle: 'Before you get in touch',
    faq: [
      { q: 'Do I need to live in Jakarta?', a: 'No. Local support works whether you live here, visit regularly or manage things from abroad.' },
      { q: 'Can you help me relocate to Jakarta?', a: 'Happy can help with research, vendors and practical questions around your move. Visas, work permits and shipping need a specialist company.' },
      { q: 'Can I also hand over my inbox and calendar?', a: 'Yes. It is the same service and the same person, so you can use your hours for both.' },
    ],
    closing: { title: 'Let’s make Jakarta', accent: 'easier.', text: 'Tell me what you are trying to get done. I will tell you honestly whether I can help.' },
    seo: {
      title: 'Jakarta Local Support for Executives',
      description:
        'A trusted local assistant in Jakarta for foreign executives and business travellers: vendors, visits, quotes and clear answers about how things work.',
    },
  },

  vaMorning: {
    eyebrow: 'What it looks like',
    title: 'Your morning,',
    titleAccent: 'already handled.',
    lede: 'An example day. Jakarta is five to six hours ahead of Central Europe, so this is done before you open your laptop.',
    timeSub: 'Jakarta',
    awaySub: 'Berlin',
    timeline: [
      { wib: '07:00', away: '01:00', task: 'Inbox sorted', detail: 'Routine emails answered. Three flagged for your decision.' },
      { wib: '09:30', away: '03:30', task: 'Meetings confirmed', detail: 'Tuesday’s calls confirmed, agendas sent.' },
      { wib: '11:00', away: '05:00', task: 'Vendor follow-up', detail: 'Two Jakarta quotes received and compared, in Indonesian.' },
      { wib: '13:00', away: '07:00', task: 'Visit planned', detail: 'Hotel, driver and meeting venue for your Jakarta trip booked.' },
      { wib: '14:30', away: '08:30', task: 'Daily summary sent', detail: 'One short message: done, pending, and what needs you.' },
    ],
  },

  vault: {
    eyebrow: 'Digital product · B2B Outreach Template Vault',
    title: 'Outreach that sounds right,',
    titleAccent: 'from the first message.',
    lede: 'An editable outreach system for international B2B sales teams, founders and expansion managers. Everything you need to plan, write and track your next outreach campaign.',
    priceLabel: 'Launch price',
    referenceLabel: 'Reference value',
    price: '$29',
    reference: '$49',
    priceNote: 'One-time payment · USD',
    manualNote: 'Send a message and you will receive payment details and the files directly.',
    audienceTitle: 'Built for',
    audience: ['International B2B sales teams', 'Founders doing their own outreach', 'Expansion and partnership managers'],
    insideTitle: 'What you receive',
    inside: [
      { count: '7', title: 'Playbook modules in Word', text: 'An editable playbook in seven modules, ready to adapt to your product, market and voice.', format: '.docx' },
      { count: '4', title: 'Animated visuals', text: 'Four animated visuals to make your outreach and presentations stand out.', format: 'Visual files' },
      { count: '4', title: 'Tracker tabs in Excel', text: 'A four-tab tracker to follow every contact from first message to meeting.', format: '.xlsx' },
    ],
    valueTitle: 'Why it helps',
    value: [
      'Start a campaign in hours instead of building templates from zero.',
      'Give your whole team one consistent structure and tone.',
      'See your pipeline clearly and never lose a follow-up.',
    ],
    upsell: {
      eyebrow: 'Included with your purchase',
      title: 'A complimentary 15-minute review.',
      text: 'Once you have used the Vault, book a free 15-minute review of your outreach. If you want hands-on help afterwards, we can talk about a monthly retainer.',
    },
    faq: [
      { q: 'Which software do I need?', a: 'Microsoft Word and Excel, or any program that opens .docx and .xlsx files, such as Google Docs and Google Sheets.' },
      { q: 'Can I edit and brand the templates?', a: 'Yes. Everything is fully editable for use inside your company.' },
      { q: 'Is it only for Indonesia?', a: 'No. The structure works for any B2B outreach. It is shaped by experience in Indonesian and Southeast Asian markets.' },
    ],
    seo: {
      title: 'B2B Outreach Template Vault',
      description:
        'An editable B2B outreach system: a seven-module Word playbook, four animated visual assets and a four-tab Excel pipeline tracker.',
    },
  },

  insights: {
    eyebrow: 'Insights',
    title: 'Doing business in Indonesia,',
    titleAccent: 'explained clearly.',
    lede: 'Practical guides for founders, executives and market-entry teams. New guides are being prepared — each one links to the service that puts it into practice.',
    all: 'All topics',
    seo: {
      title: 'Doing Business in Indonesia: Guides',
      description:
        'Practical guides on operations, market entry, business etiquette and Bahasa Indonesia for international professionals working with Indonesia.',
    },
  },

  article: {
    covers: 'What this guide covers',
    statusTitle: 'This guide is being written.',
    statusText: 'Want it when it is ready — or need the answer sooner? Send Happy a message.',
    statusCta: 'Ask Happy now',
    relatedEyebrow: 'Put it into practice',
    more: 'More insights',
  },

  // Short first-person notes signed by Happy. They restate commitments made elsewhere on the site.
  notes: {
    va: { title: 'What you share stays with me.', text: 'Your emails, files and contacts stay private. If you would like an NDA, we sign it before any work begins.' },
    jakarta: { title: 'No question is too small.', text: 'If something here puzzles you, ask me. It is usually simple once someone explains it.' },
    b2b: { title: 'You will always know where we stand.', text: 'Clear scope, clear prices and clear updates. No surprises.' },
    bahasa: { title: 'We start from your real life.', text: 'Your role, your meetings, your goals. I plan each lesson around them.' },
    contact: { title: 'Your message comes to me.', text: 'You work with me directly. No call centre, no anonymous handovers.' },
    price: { title: 'No surprises, I promise.', text: 'Clear scope and clear prices, agreed before we begin.' },
  },

  about: {
    eyebrow: 'About Happy',
    title: 'Five-star standards,',
    titleAccent: 'for your business in Indonesia.',
    lede: 'Work With Happy was founded by Happy Gultom to give international professionals one trusted, capable person on the ground in Indonesia.',
    photoAlt: 'Happy Gultom sitting on a white cube in a white blazer, smiling at you',
    story: {
      eyebrow: 'The story',
      paragraphs: [
        'For 13 years, I worked in sales at five-star hotels. My guests included government and embassy delegations — people for whom every detail matters and nothing can be late.',
        'That work taught me what international professionals need when they come to Indonesia: someone who understands their standards, speaks their language, and knows how things really get done locally.',
        'Work With Happy brings that experience to founders, executives and teams working with Indonesia — through executive support, market-entry work and language coaching.',
        'A new country raises a lot of small questions: who to call, what to wear, what that silence meant. You can ask me those too.',
      ],
    },
    facts: {
      title: 'At a glance',
      items: [
        { label: 'Experience', value: '13 years in five-star hotel sales' },
        { label: 'Languages', value: 'Indonesian (native), English (fluent)' },
        { label: 'Based in', value: 'Jakarta, Indonesia' },
        { label: 'Works with', value: 'Clients in Europe and Asia' },
      ],
    },
    values: {
      eyebrow: 'How I work',
      title: 'Three promises',
      titleAccent: 'to every client.',
      photoAlt: 'Happy laughing and looking up',
      items: [
        { title: 'Discretion', text: 'Your information stays private. NDAs are welcome.' },
        { title: 'Clarity', text: 'Clear scope, clear prices and clear updates. No surprises.' },
        { title: 'Care', text: 'Every client is treated like the most important guest in the hotel.' },
      ],
    },
    seo: {
      title: 'About Happy Gultom',
      description:
        'Meet Happy Gultom, founder of Work With Happy. Her story, how she works, and what international executives can expect from her in Jakarta.',
    },
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk about',
    titleAccent: 'your plans in Indonesia.',
    lede: 'Choose what you need below, or send a message directly. You will receive a reply within 24 hours.',
    routesTitle: 'What can I help you with?',
    routes: [
      { intent: 'discovery', title: 'Executive support', text: 'Inbox, calendar, vendors and visits in Jakarta.' },
      { intent: 'marketEntry', title: 'Entering Indonesia', text: 'Stakeholder mapping, outreach and meetings.' },
      { intent: 'language', title: 'Learning Indonesian', text: 'Business language and etiquette lessons.' },
      { intent: 'vault', title: 'Outreach resources', text: 'The B2B Outreach Template Vault.' },
      { intent: 'contact', title: 'Partnerships', text: 'Collaborations, referrals and other ideas.' },
    ],
    direct: 'Direct contact',
    whatsapp: 'WhatsApp',
    email: 'Email',
    linkedin: 'LinkedIn',
    hours: 'Monday to Friday, Jakarta time (WIB, UTC+7). Weekend language sessions by appointment.',
    form: {
      title: 'Write a message',
      intro: 'This form prepares your message. You choose to send it by WhatsApp or email — nothing is stored on this website.',
      name: 'Your name',
      company: 'Company',
      topic: 'Topic',
      message: 'Message',
      messagePlaceholder: 'A few lines about what you need and your timeline.',
      sendWhatsapp: 'Send via WhatsApp',
      sendEmail: 'Send via email',
      required: 'Please add your name and a short message.',
      from: 'From',
    },
    seo: {
      title: 'Contact Happy in Jakarta',
      description:
        'Book a discovery call, a market-entry call or a trial Bahasa Indonesia session. Reply within 24 hours, from Jakarta.',
    },
  },

  notFound: {
    title: 'This page could not be found.',
    text: 'The link may be old or mistyped. These pages may help:',
    home: 'Back to the homepage',
  },
}

export type Messages = typeof en
