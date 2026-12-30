import { services } from '@/data/services'
import ServicePageBody from '@/components/sections/ServicePageBody'
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === 'custom-software')!

export const metadata = pageMetadata({
  title: 'Custom Software Development in Bengaluru',
  description: 'Lyptron builds desktop and business software around how you already work, for Windows and Mac, including offline use. Scope and price agreed in writing.',
  path: '/custom-software-development',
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbJsonLd('Custom Software Development', '/custom-software-development'),
    {
      '@type': 'Service',
      name: 'Custom Software Development',
      provider: { '@type': 'Organization', name: 'Lyptron', url: SITE_URL },
      areaServed: 'Worldwide',
      description: metadata.description,
      url: `${SITE_URL}/custom-software-development`,
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function CustomSoftwareDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageBody service={service} heading="Custom Software Development" faqs={faqs} />
    </>
  )
}
