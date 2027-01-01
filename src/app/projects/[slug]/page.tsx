import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/layout/Footer'
import Quote from '@/components/sections/Quote'
import CaseStudy from '@/components/sections/work/CaseStudy'
import s from '@/components/sections/work/work.module.css'
import { stories } from '@/data/stories'
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const story = stories.find((story) => story.slug === slug)
  if (!story) return {}
  return pageMetadata({ title: story.metaTitle, description: story.description, path: `/projects/${slug}` })
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params
  const story = stories.find((story) => story.slug === slug)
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
      <main className={s.base}>
        <article className={s.page}>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#work">Our work</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{story.name}</span>
          </nav>
          <CaseStudy
            story={story}
            heading="h1"
            picture={
              <div className={s.picture}>
                <Image src={story.cover} alt={`${story.name}: the first screen`} fill preload sizes="(max-width: 1180px) 100vw, 1080px" className="object-cover" />
              </div>
            }
          />
          <nav className={s.related} aria-label="Related pages">
            {story.related.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </article>
        <div id="cta" className="border-t border-white/8"><Quote defaultType={story.contactType} /></div>
      </main>
      <Footer />
    </>
  )
}
