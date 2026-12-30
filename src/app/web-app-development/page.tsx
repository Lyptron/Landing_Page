import { services } from '@/data/services'
import ServicePageBody from '@/components/sections/ServicePageBody'
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === 'web-apps')!

export const metadata = pageMetadata({
  title: 'Web App Development in Bengaluru',
  description: 'Lyptron builds dashboards, client portals and internal tools with Next.js and React. Every screen is approved before development, and you own the code.',
  path: '/web-app-development',
})

const faqs = [
  {
    q: 'What is the difference between a website and a web app?',
    a: 'A website mainly gives people information. A web app is something people log in to and use, such as a dashboard, a client portal or an internal tool that replaces spreadsheets.',
  },
  {
    q: 'Can you show a web app you have built?',
    a: 'Yes. We built the client portal our own clients use to follow their timeline, approve deliverables, and see documents, meetings and payments. Ask us for a walkthrough on the free call.',
  },
  {
    q: 'How long does a web app take?',
    a: 'Our Web / SaaS Build package runs 4 to 6 weeks. We confirm the scope, timeline and price for your project in writing before work begins.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. Code, designs and IP pass to you once the final payment is made, along with documentation so another team can take over.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbJsonLd('Web App Development', '/web-app-development'),
    {
      '@type': 'Service',
      name: 'Web App Development',
      provider: { '@type': 'Organization', name: 'Lyptron', url: SITE_URL },
      areaServed: 'Worldwide',
      description: metadata.description,
      url: `${SITE_URL}/web-app-development`,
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

export default function WebAppDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageBody service={service} heading="Web App Development" faqs={faqs} />
    </>
  )
}
