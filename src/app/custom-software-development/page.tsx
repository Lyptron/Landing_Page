import { services } from '@/data/services'
import ServicePage from '@/components/sections/ServicePage'
import { pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === 'custom-software')!

const PATH = '/custom-software-development'
const DESCRIPTION = 'Lyptron builds desktop and business software around how you already work, for Windows and Mac, including offline use. Scope and price agreed in writing.'

export const metadata = pageMetadata({
  title: 'Custom Software Development in Bengaluru',
  description: DESCRIPTION,
  path: PATH,
})

const faqs = [
  {
    q: 'When does custom software make sense?',
    a: 'When you are bending your process to fit an off-the-shelf tool, or running the business on notebooks and spreadsheets because nothing on the market fits.',
  },
  {
    q: 'Can the software work without internet?',
    a: 'Yes. We build offline-first where a connection cannot be relied on. Nirmaan, our construction site app, works offline because site engineers often have no signal.',
  },
  {
    q: 'Which computers do you build for?',
    a: 'Windows and Mac. IYDANI Scorer, a desktop app for writing, hearing and printing Carnatic music, runs on both.',
  },
  {
    q: 'How do payments work?',
    a: 'Payments are tied to milestones, for example 30 / 40 / 30. We sign the scope and an NDA before work begins.',
  },
]

export default function CustomSoftwareDevelopmentPage() {
  return <ServicePage service={service} path={PATH} heading="Custom Software Development" description={DESCRIPTION} faqs={faqs} />
}
