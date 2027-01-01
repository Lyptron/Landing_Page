import type { Service } from '@/types'
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/seo'
import ServicePageBody from './ServicePageBody'

interface ServicePageProps {
  service: Service
  path: string
  heading: string
  /** The name search engines see, where it differs from the heading. */
  serviceName?: string
  description: string
  faqs: { q: string; a: string }[]
}

/** A service page with the structured data search engines read: breadcrumb, service and FAQ. */
export default function ServicePage({ service, path, heading, serviceName = heading, description, faqs }: ServicePageProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbJsonLd(heading, path), serviceJsonLd({ name: serviceName, description, path }), faqJsonLd(faqs)],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageBody service={service} heading={heading} faqs={faqs} />
    </>
  )
}
