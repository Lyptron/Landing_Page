import Link from 'next/link'
import ArticlePage from '@/components/sections/ArticlePage'
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

const PATH = '/construction-websites-and-apps'

export const metadata = pageMetadata({
  title: 'Websites & Apps for Construction Companies',
  description: 'Lyptron builds websites and site management apps for builders, contractors and civil engineers in Karnataka. See Nirmaan and Manidhay, both built by us.',
  path: PATH,
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbJsonLd('Construction', PATH),
    {
      '@type': 'Service',
      name: 'Websites and apps for construction companies',
      provider: { '@type': 'Organization', name: 'Lyptron', url: SITE_URL },
      areaServed: 'IN',
      description: metadata.description,
      url: `${SITE_URL}${PATH}`,
    },
  ],
}

export default function ConstructionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticlePage
        crumb="Construction"
        title="Websites and apps for construction companies"
        intro="We have built both sides of a construction business: the website that brings in enquiries, and the app that keeps track of the site. If you are a builder, contractor or civil engineer, we already know the work."
        image={{ src: '/images/previews/manidhay.png', alt: 'Manidhay, a construction company website built by Lyptron' }}
        sections={[
          {
            heading: 'A website that wins enquiries',
            paragraphs: [<>For <Link href="/projects/manidhay">Manidhay</Link>, a civil engineering firm in Chikkamagaluru, we turned seven services into one clear journey from plot to handover.</>],
            points: [
              'Your finished and ongoing projects, with photos and locations',
              'Each service explained in plain words, so clients know what to ask for',
              'Call, quote and site visit buttons that are easy to reach on a phone',
              'Pages set up for the services and places people search for',
            ],
          },
          {
            heading: 'An app that runs the site',
            paragraphs: [<><Link href="/projects/nirmaan">Nirmaan</Link> records labour attendance, material deliveries and daily spending on site, in 5 languages, and works without signal. We can build something shaped to your own process.</>],
            points: [
              'Attendance and wages worked out from your own rates',
              'Materials logged when they arrive, with quantity and supplier',
              'Daily reports your office can read without calling the site',
            ],
          },
          {
            heading: '3D for plans and parts',
            paragraphs: [<>We also build <Link href="/3d-modelling">3D models from 2D drawings</Link> that clients can turn and cut open from a link, and 3D websites that show a project before it exists.</>],
          },
          {
            heading: 'How we work',
            points: [
              'Scope, timeline and price agreed in writing before work begins',
              'Every screen approved by you before we build it',
              'Payments tied to milestones, for example 30 / 40 / 30',
              'Code, designs and IP are yours after the final payment',
            ],
          },
        ]}
        related={[
          { href: '/projects/nirmaan', label: 'Nirmaan story' },
          { href: '/projects/manidhay', label: 'Manidhay story' },
          { href: '/website-cost-in-bengaluru', label: 'What a website costs' },
        ]}
        contactType="web"
      />
    </>
  )
}
