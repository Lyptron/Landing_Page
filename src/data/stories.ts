import type { ArticleSection } from '@/components/sections/ArticlePage'
import type { ProjectType } from '@/lib/contact'

export interface Story {
  slug: string
  name: string
  title: string
  metaTitle: string
  description: string
  intro: string
  image: string
  url: string
  facts: { label: string; value: string }[]
  sections: ArticleSection[]
  related: { href: string; label: string }[]
  contactType: ProjectType
}

// Every claim here is something a visitor can check on the live site. Add
// results (downloads, enquiries, savings) only when the client confirms them.
export const stories: Story[] = [
  {
    slug: 'nirmaan',
    name: 'Nirmaan',
    title: 'Nirmaan: a construction site’s day, on one phone',
    metaTitle: 'Nirmaan: Construction Site App Case Study',
    description: 'How Lyptron designed and built Nirmaan, a construction site app for labour attendance, materials and daily reports in 5 languages that works offline.',
    intro: 'Nirmaan is a site management app for builders and contractors in India. Engineers log attendance, materials and spending on site, and the owner sees it from anywhere. We designed and built the app and its website.',
    image: '/images/previews/nirmaan.png',
    url: 'https://nirmaansite.com/',
    facts: [
      { label: 'Client', value: 'Manidhay Business' },
      { label: 'What we built', value: 'App and website' },
      { label: 'Built with', value: 'Flutter, Firebase' },
      { label: 'Status', value: 'Coming soon on Google Play' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'A building site produces numbers all day: who came in, how much cement arrived, what was paid out. An owner running several sites can’t be at each one, so they need those numbers written down where the work happens.',
          'The people doing the writing are site engineers. They are busy, often without signal, and don’t all work in English.',
        ],
      },
      {
        heading: 'What we built',
        points: [
          'Labour attendance: tap a counter for each type of worker, full day or half day. Wages are worked out from the rate set for that site.',
          'Materials: log quantity, rate and supplier when a delivery arrives, and the site’s material cost adds up.',
          'Team view: see which engineers have logged their day and which sites are behind.',
          'Daily report: labour, spending and materials totalled, ready to send on WhatsApp or save as a PDF. Attendance and materials export to Excel.',
        ],
      },
      {
        heading: 'Decisions that shaped it',
        points: [
          'It works offline, because a site often has no signal.',
          'It runs in English, Hindi, Kannada, Tamil and Telugu.',
          'Engineers join with a code and see only the sites they are added to.',
          'Every screen was approved as a mockup before we wrote code.',
        ],
      },
      {
        heading: 'The website',
        paragraphs: [
          'The website follows one working day, from the morning’s attendance to the evening report, with the app’s screens shown at each step. Attendance, materials and daily reports also have their own pages, so people searching for one of those jobs can find it.',
        ],
      },
    ],
    related: [
      { href: '/mobile-development', label: 'Mobile app development' },
      { href: '/construction-websites-and-apps', label: 'For construction companies' },
      { href: '/projects/manidhay', label: 'Next project: Manidhay' },
    ],
    contactType: 'mobile',
  },
  {
    slug: 'manidhay',
    name: 'Manidhay Business Services',
    title: 'Manidhay: seven building services, explained as one',
    metaTitle: 'Manidhay: Construction Website Case Study',
    description: 'How Lyptron designed and built the Manidhay website: seven construction services shown as one journey, from choosing a plot to the housewarming.',
    intro: 'Manidhay Business Services is a civil engineering and construction firm in Chikkamagaluru, Karnataka. We designed and built a website that explains everything they do as one simple journey.',
    image: '/images/previews/manidhay.png',
    url: 'https://manidhay-site.web.app/',
    facts: [
      { label: 'Client', value: 'Manidhay Business Services' },
      { label: 'What we built', value: 'Company website' },
      { label: 'Industry', value: 'Construction' },
      { label: 'Status', value: 'Live' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Manidhay offers seven services: engineering design, architecture, approvals, loans, construction, compound walls and training. Listed on a page, that reads like seven different businesses.',
          'The real advantage is that a family building a home deals with one team, not a separate architect, structural designer, approvals agent and contractor. The website had to make that clear quickly.',
        ],
      },
      {
        heading: 'What we built',
        points: [
          'A home page that opens with one promise: your home, built by one team.',
          'A six-step story from choosing the site to handover. A home comes together as you scroll.',
          'A page for services, where each one can be booked alone or as a complete project.',
          'A projects page showing temples, resorts, homes and commercial buildings.',
          'An academy section for their training courses.',
        ],
      },
      {
        heading: 'Made for local families',
        paragraphs: [
          'The steps carry names people building a home here already know, from bhoomi puja to griha pravesha, next to plain explanations of soil tests, approvals and bank loans.',
          'A phone number, a quote request and a site visit are never far away, because most people planning a home want to talk to someone.',
        ],
      },
    ],
    related: [
      { href: '/web-development', label: 'Website development' },
      { href: '/construction-websites-and-apps', label: 'For construction companies' },
      { href: '/projects/nirmaan', label: 'Next project: Nirmaan' },
    ],
    contactType: 'web',
  },
]
