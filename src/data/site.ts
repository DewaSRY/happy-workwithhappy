// Content for Happy Gultom's virtual assistant website.
// Keep the copy short and in simple English.

const WHATSAPP_NUMBER = '6281113021551'

export function whatsappLink(message = "Hi Happy! I'd like to know more about your virtual assistant services.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const contact = {
  whatsappDisplay: '+62 811-1302-1551',
  email: 'happygultom@workwithhappy.com',
  linkedin: 'https://www.linkedin.com/in/happy-gultom-6b2bb064/',
}

export const images = {
  logo: '/logo_happy-removebg-preview-e1786027627166.png',
  hero: '/happy-3.jpeg',
  about: '/Happy-2.jpeg',
  banner: '/Pict-2.jpeg',
  seated: '/WhatsApp-Image-2026-07-28-at-10.21.40-AM.jpeg',
  portrait: '/Happy-Gultom.jpeg',
  standing: '/IMG-20260801-WA0000.jpg',
}

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]

export const stats = [
  { value: '13+', label: 'years in five-star hotel sales' },
  { value: '15+', label: 'hours back in your week' },
  { value: '24h', label: 'reply time, every time' },
  { value: '2', label: 'languages: English & Indonesian' },
]

/** A real day of work — shown, not described. Times in WIB and Central Europe. */
export const dayTimeline = [
  { wib: '07:00', away: '01:00', task: 'Sort your inbox', detail: 'Reply to the easy emails. Flag the three that need you.' },
  { wib: '09:30', away: '03:30', task: 'Confirm your meetings', detail: 'Send agendas and reminders for Tuesday.' },
  { wib: '11:00', away: '05:00', task: 'Research for you', detail: 'Compare five venues for your team offsite.' },
  { wib: '13:00', away: '07:00', task: 'Book your trip', detail: 'Flight and hotel for Singapore, added to your calendar.' },
  { wib: '14:30', away: '08:30', task: 'Send your daily summary', detail: 'One short message. Everything in one place.' },
]

export const todoList = [
  { text: 'Reply to 47 unread emails', handled: true },
  { text: 'Move Thursday call with the supplier', handled: true },
  { text: 'Book flights for the Singapore trip', handled: true },
  { text: 'Find a hotel near the conference', handled: true },
  { text: 'Prepare agenda for Monday meeting', handled: true },
  { text: 'Schedule this week’s social posts', handled: true },
  { text: 'Update client list in the spreadsheet', handled: true },
  { text: 'Research three new suppliers', handled: true },
  { text: 'Close the deal with the new client', handled: false },
  { text: 'Plan next quarter’s strategy', handled: false },
  { text: 'Dinner with family at 7', handled: false },
]

export const steps = [
  { title: 'Say hello', text: 'Send me a WhatsApp message. Tell me what takes up your time.' },
  { title: 'Free call', text: 'A short, free call. We agree on what I will take off your plate.' },
  { title: 'Clear proposal', text: 'You get a written plan and price within 24 hours. No hidden fees.' },
  { title: 'I get to work', text: 'I learn your tools and the way you like things done. Then I start.' },
]

export const testimonials = [
  {
    quote: 'Happy ran my inbox and calendar for months while I focused on my guests.',
    name: 'Anna K.',
    role: 'Boutique Hotel Owner',
    place: 'Germany',
  },
  {
    quote: 'Our delegation was treated exactly as promised — protocol perfect, warm and effortless.',
    name: 'Daniel R.',
    role: 'Trade Consultant',
    place: 'Netherlands',
  },
]

export const plans = [
  {
    name: 'One task',
    for: 'For a single project',
    examples: ['Clean up a messy inbox', 'Plan a business trip', 'Research a new market'],
    featured: false,
  },
  {
    name: 'Monthly support',
    for: 'For busy founders',
    examples: ['Inbox & calendar, every day', 'Set hours each month', 'Monthly check-in call'],
    featured: true,
  },
  {
    name: 'Your right hand',
    for: 'For executives & small teams',
    examples: ['Everything in Monthly', 'Travel & social media scheduling', 'Priority replies'],
    featured: false,
  },
]

export const faqs = [
  {
    q: 'You are in Indonesia. Will the time difference be a problem?',
    a: 'It is actually a benefit. I work on Indonesian time (WIB/WITA), so I overlap with Asia-Pacific and part of the European day. Much of your work is done before you wake up.',
  },
  {
    q: 'What tools do you use?',
    a: 'Yours. Gmail, Outlook, Google Calendar, Notion, Slack, WhatsApp — I learn the tools you already use before I start, so nothing changes for you.',
  },
  {
    q: 'Is my information safe?',
    a: 'Yes. Your emails, files and clients stay private. I am happy to sign an NDA before we start.',
  },
  {
    q: 'Do I need to sign up for a long time?',
    a: 'No. You can start with one task or one month. There is no minimum lock-in.',
  },
  {
    q: 'How do I pay?',
    a: 'You get a clear invoice for the agreed work. No hidden fees, no surprises.',
  },
]
