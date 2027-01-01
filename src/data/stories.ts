import type { ArticleSection } from '@/components/sections/ArticlePage'
import type { ProjectType } from '@/lib/contact'

/** A picture shown under a section. Give the file's own size. */
interface Shot {
  src: string
  alt: string
  width: number
  height: number
}

export interface Story {
  slug: string
  name: string
  title: string
  metaTitle: string
  description: string
  intro: string
  image: string
  /** 16:10 picture the case study opens with. */
  cover: string
  url: string
  /** For `url`. "Visit live site" when left out. */
  linkLabel?: string
  facts: { label: string; value: string }[]
  sections: (ArticleSection & { shot?: Shot })[]
  related: { href: string; label: string }[]
  contactType: ProjectType
}

const shot = (name: string, alt: string): Shot => ({ src: `/images/work/case/${name}.webp`, alt, width: 1600, height: 1000 })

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
    cover: '/images/work/case/nirmaan.webp',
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
        shot: shot('nirmaan-1', 'Nirmaan website showing materials logged at the gate'),
      },
      {
        heading: 'What we built',
        points: [
          'Labour attendance: tap a counter for each type of worker, full day or half day. Wages are worked out from the rate set for that site.',
          'Materials: log quantity, rate and supplier when a delivery arrives, and the site’s material cost adds up.',
          'Team view: see which engineers have logged their day and which sites are behind.',
          'Daily report: labour, spending and materials totalled, ready to send on WhatsApp or save as a PDF. Attendance and materials export to Excel.',
        ],
        shot: shot('nirmaan-2', 'Nirmaan website showing the team view'),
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
        shot: shot('nirmaan-3', 'Nirmaan website showing the daily report'),
      },
    ],
    related: [
      { href: '/mobile-development', label: 'Mobile app development' },
      { href: '/construction-websites-and-apps', label: 'For construction companies' },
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
    cover: '/images/work/case/manidhay.webp',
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
        shot: shot('manidhay-2', 'Manidhay website showing its seven services'),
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
        shot: shot('manidhay-1', 'Manidhay website showing the finished floor plan at handover'),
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
    ],
    contactType: 'web',
  },
  {
    slug: 'vriddhi-vastra',
    name: 'Vriddhi Vastra',
    title: 'Vriddhi Vastra: a silk saree store you shop by eye',
    metaTitle: 'Vriddhi Vastra: Online Saree Store Case Study',
    description: 'How Lyptron designed and built Vriddhi Vastra, an online store for premium silk sarees, with large pictures and shopping by silk or by occasion.',
    intro: 'Vriddhi Vastra is an online store for premium silk sarees. We designed and built it, from the first screen to the shopping bag.',
    image: '/images/previews/vriddhi-vastra.png',
    cover: '/images/work/case/vriddhi.webp',
    url: 'https://www.vriddhivastra.com/',
    facts: [
      { label: 'Client', value: 'Vriddhi Vastra' },
      { label: 'What we built', value: 'Online store' },
      { label: 'Built with', value: 'Next.js' },
      { label: 'Status', value: 'Live' },
    ],
    sections: [
      {
        heading: 'The idea',
        paragraphs: [
          'A silk saree is chosen by eye: the weave, the colour, the way it falls. So the store leads with large pictures and keeps everything around them quiet.',
          'Cream backgrounds, gold lines and lotus drawings give it the feel of a saree shop. The home page greets visitors in English and Kannada.',
        ],
        shot: shot('vriddhi-1', 'Vriddhi Vastra store showing four silk collections in arched frames'),
      },
      {
        heading: 'What we built',
        points: [
          'Shop by silk: Kanchipuram, Banarasi, Mysore and a bridal collection, each in its own arched frame.',
          'A look book for shopping by occasion, from bridal and ceremony to festive.',
          'New arrivals and deals, with the price, details and an add to cart button on every saree.',
          'Search and the shopping bag at the top of the page.',
        ],
        shot: shot('vriddhi-2', 'Vriddhi Vastra look book for shopping by occasion'),
      },
    ],
    related: [
      { href: '/web-development', label: 'Website development' },
      { href: '/ui-ux-design', label: 'UI/UX design' },
    ],
    contactType: 'web',
  },
  {
    slug: 'iydani',
    name: 'IYDANI Scorer',
    title: 'IYDANI Scorer: write Carnatic music, hear it, print it',
    metaTitle: 'IYDANI Scorer: Music Desktop App Case Study',
    description: 'How DNG Studios and Lyptron built IYDANI Scorer, a Windows and Mac app to write Carnatic music on a DNG staff, hear it played back and print it.',
    intro: 'IYDANI Scorer is a desktop app for musicians. They write music on a DNG staff, hear it played back, and print it as a finished sheet. DNG Studios and Lyptron built it together.',
    image: '/images/previews/iydani.png',
    cover: '/images/previews/iydani.png',
    url: 'https://github.com/iamarjun23/IYDANI-SCORER/releases/latest',
    linkLabel: 'Download the app',
    facts: [
      { label: 'Built by', value: 'DNG Studios × Lyptron' },
      { label: 'What we built', value: 'Desktop app' },
      { label: 'Runs on', value: 'Windows and Mac' },
      { label: 'Status', value: 'v0.24.1, ready for testing' },
    ],
    sections: [
      {
        heading: 'Writing',
        paragraphs: [
          'A musician can write in whichever way suits them: click the piano on screen, type on the computer keyboard, or play a connected MIDI keyboard.',
          'How long a key is held sets the length of the note, so there is no symbol to choose first.',
        ],
        shot: { src: '/images/work/case/iydani-score.webp', alt: 'A score open in IYDANI Scorer', width: 680, height: 330 },
      },
      {
        heading: 'Hearing',
        points: [
          'Playback uses recorded instrument samples, and the note that is sounding lights up on the sheet.',
          'A metronome follows the tala and accents the start of each group.',
          'It covers all twelve tones across three octaves.',
        ],
      },
      {
        heading: 'Printing and sharing',
        points: [
          'Export as a true-size A4 PDF, SVG, MP3 or MIDI, or print directly.',
          'Open scores save themselves and come back when the app reopens.',
          'Note names can be shown in English, Kannada, Hindi, Telugu and Tamil.',
        ],
        shot: { src: '/images/work/case/iydani-piano.webp', alt: 'The IYDANI Scorer piano', width: 1440, height: 210 },
      },
    ],
    related: [
      { href: '/custom-software-development', label: 'Custom software' },
      { href: '/ui-ux-design', label: 'UI/UX design' },
    ],
    contactType: 'software',
  },
  {
    slug: 'madhu-kumar',
    name: 'N. Madhu Kumar',
    title: 'N. Madhu Kumar: a portfolio as sharp as his edits',
    metaTitle: 'N. Madhu Kumar: Portfolio Website Case Study',
    description: 'How Lyptron designed and built a portfolio for video editor N. Madhu Kumar, around 54 of his real videos and the way an editor works.',
    intro: 'N. Madhu Kumar is a video editor in Bengaluru. We designed and built his portfolio around 54 of his real videos.',
    image: '/images/previews/madhu-kumar.png',
    cover: '/images/work/case/madhu.webp',
    url: 'https://nmadhukumar.com/',
    facts: [
      { label: 'Client', value: 'N. Madhu Kumar' },
      { label: 'What we built', value: 'Portfolio website' },
      { label: 'Real videos', value: '54' },
      { label: 'Status', value: 'Live' },
    ],
    sections: [
      {
        heading: 'The idea',
        paragraphs: [
          'People hire an editor on the strength of the edit. So the site behaves like his work: a full-screen opening reel, a running timecode, and dark rooms that let the videos carry the colour.',
        ],
      },
      {
        heading: 'What we built',
        points: [
          'A wall of his real videos. Visitors can rearrange the cards and click any one to watch it.',
          'His career told as scenes, on a strip that works like a timeline.',
          'Words from people he has worked with, shown on clapperboards.',
          'The Drawing Room, a separate space for his bike rides, thoughts and frames worth keeping.',
        ],
        shot: shot('madhu-1', 'The wall of videos on N. Madhu Kumar’s portfolio'),
      },
      {
        heading: 'Made for one person',
        paragraphs: ['Nothing here is a template. The film slates, the timecode and the cutting-room names all come from how he works.'],
        shot: shot('madhu-2', 'Career scenes on N. Madhu Kumar’s portfolio'),
      },
    ],
    related: [
      { href: '/web-development', label: 'Website development' },
      { href: '/ui-ux-design', label: 'UI/UX design' },
    ],
    contactType: 'web',
  },
]
