import type { Metadata } from 'next'

export const SITE_URL = 'https://lyptron.com'

export const OG_IMAGE = {
  url: '/images/og.png',
  width: 1200,
  height: 630,
  alt: 'Lyptron — apps, websites, 3D and marketing studio in Bengaluru',
}

/**
 * Next replaces (not merges) `openGraph` and inherits `twitter` from the root
 * layout, so a page that sets only some of these loses its share image and
 * shows the homepage title on X. Build all of them from one place.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const shareTitle = `${title} — Lyptron`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: `${SITE_URL}${path}`,
      siteName: 'Lyptron',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [OG_IMAGE.url] },
  }
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  }
}

export function serviceJsonLd({ name, description, path, areaServed = 'Worldwide' }: { name: string; description: string; path: string; areaServed?: string }) {
  return {
    '@type': 'Service',
    name,
    provider: { '@type': 'Organization', name: 'Lyptron', url: SITE_URL },
    areaServed,
    description,
    url: `${SITE_URL}${path}`,
  }
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}
