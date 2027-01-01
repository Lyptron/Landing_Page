import { services } from '@/data/services'
import ServicePage from '@/components/sections/ServicePage'
import { pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === 'ui-ux-design')!

const PATH = '/ui-ux-design'
const DESCRIPTION = 'Lyptron designs detailed user journeys and robust Figma design systems that map directly to developer-ready Tailwind configurations.'

export const metadata = pageMetadata({
  title: 'UI/UX Design Services in Bengaluru',
  description: DESCRIPTION,
  path: PATH,
})

const faqs = [
  {
    q: 'Do you design in Figma?',
    a: 'Yes — every project starts with a Figma design system that maps directly to a developer-ready Tailwind configuration, so nothing gets lost in handoff.',
  },
  {
    q: 'Can you redesign my existing product without a full rebuild?',
    a: 'Yes — we audit your current UI, identify the highest-impact changes, and ship incremental redesigns that do not require a ground-up rebuild.',
  },
  {
    q: 'Do you do user research?',
    a: 'We run lightweight user validation — interviews, click tests, and journey mapping — scoped to fit your timeline and budget.',
  },
]

export default function UiUxDesignPage() {
  return <ServicePage service={service} path={PATH} heading="UI/UX Design Services" description={DESCRIPTION} faqs={faqs} />
}
