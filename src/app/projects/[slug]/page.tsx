import { notFound } from 'next/navigation'
import ArticlePage from '@/components/sections/ArticlePage'
import { stories } from '@/data/stories'
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const story = stories.find((s) => s.slug === slug)
  if (!story) return {}
  return pageMetadata({ title: story.metaTitle, description: story.description, path: `/projects/${slug}` })
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params
  const story = stories.find((s) => s.slug === slug)
  if (!story) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbJsonLd(story.name, `/projects/${slug}`),
      {
        '@type': 'Article',
        headline: story.title,
        description: story.description,
        image: `${SITE_URL}${story.image}`,
        author: { '@type': 'Organization', name: 'Lyptron', url: SITE_URL },
        mainEntityOfPage: `${SITE_URL}/projects/${slug}`,
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticlePage
        crumb={story.name}
        title={story.title}
        intro={story.intro}
        image={{ src: story.image, alt: `${story.name} website`, href: story.url }}
        facts={story.facts}
        sections={story.sections}
        related={story.related}
        contactType={story.contactType}
      />
    </>
  )
}
