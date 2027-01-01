import { seoServiceContent } from '@/data/seoServiceContent'
import ServicePage from '@/components/sections/ServicePage'
import { pageMetadata } from '@/lib/seo'

const service = seoServiceContent

const PATH = '/seo-services'
const DESCRIPTION = 'Lyptron runs technical SEO audits, on-page optimization, and content strategy to get your site indexed, ranked, and converting on Google.'

export const metadata = pageMetadata({
  title: 'SEO Services in Bengaluru — Technical Audits',
  description: DESCRIPTION,
  path: PATH,
})

const faqs = [
  {
    q: 'How long until I see SEO results?',
    a: 'Technical fixes can move rankings within weeks; competitive keyword rankings typically take 3 to 6 months of sustained content and authority building.',
  },
  {
    q: 'Do you guarantee first-page rankings?',
    a: 'No one ethically can — we focus on measurable technical and content improvements, with transparent monthly reporting on rankings, traffic, and conversions.',
  },
  {
    q: 'Do you handle both technical and content SEO?',
    a: 'Yes — technical audits covering Core Web Vitals, indexing, and schema, plus content strategy covering keyword research and on-page optimization, are both part of every engagement.',
  },
]

export default function SeoServicesPage() {
  return <ServicePage service={service} path={PATH} heading="SEO Services" description={DESCRIPTION} faqs={faqs} />
}
