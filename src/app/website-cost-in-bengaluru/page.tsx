import Link from 'next/link'
import ArticlePage from '@/components/sections/ArticlePage'
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

const PATH = '/website-cost-in-bengaluru'

export const metadata = pageMetadata({
  title: 'Website Cost in Bengaluru: What You Pay For',
  description: 'What decides the cost of a website in Bengaluru, which costs come back every year, and what to ask before you accept a quote. A plain guide from Lyptron.',
  path: PATH,
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbJsonLd('Website cost', PATH),
    {
      '@type': 'Article',
      headline: 'How much does a website cost in Bengaluru?',
      description: metadata.description,
      image: `${SITE_URL}/images/og.png`,
      datePublished: '2026-12-30',
      author: { '@type': 'Organization', name: 'Lyptron', url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}${PATH}`,
    },
  ],
}

export default function WebsiteCostPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticlePage
        crumb="Website cost"
        title="How much does a website cost in Bengaluru?"
        intro="It depends on how much is made for you. A ready-made template with your logo costs little. A website designed around your business, with your own content and features, costs more. Here is what moves the price, and how to compare quotes."
        sections={[
          {
            heading: 'The low end',
            paragraphs: [
              <>In December 2026, <a href="https://m.indiamart.com/city/bengaluru/website-development-services.html" target="_blank" rel="noopener noreferrer nofollow">IndiaMART listings in Bengaluru</a> advertised basic business websites from around ₹10,000 to ₹20,000. Prices like these usually assume a ready-made design and a small number of pages.</>,
              'That can be enough if you only need to exist online. If the website has to bring in enquiries, check what is left out before you compare it with a higher quote.',
            ],
          },
          {
            heading: 'What moves the price',
            points: [
              'Design: a template is cheaper than screens designed for your business.',
              'Pages and content: someone has to write the words and take or choose the pictures. Ask who.',
              'Features: online payments, bookings, logins and dashboards each add design, building and testing.',
              'Languages: every extra language means more content to write and check.',
              '3D and animation: worth it when your product is better seen than described.',
              'Search setup: page titles, speed and structure are cheaper to do from the start than to fix later.',
            ],
          },
          {
            heading: 'Costs that come back',
            points: [
              'Domain name, renewed every year',
              'Hosting, paid monthly or yearly',
              'Business email, usually charged per person',
              'Updates and support after launch',
              'Payment gateway fees, if you sell online',
            ],
          },
          {
            heading: 'Ask before you accept a quote',
            points: [
              'Is every item listed, and is GST included?',
              'Will I see and approve the design before you build it?',
              'Who owns the code, the design and the domain name at the end?',
              'What happens if something breaks a week after launch?',
              'Can I open websites you have already built?',
            ],
          },
          {
            heading: 'How we price',
            paragraphs: [
              'We don’t have one fixed price, because no two projects need the same work. Tell us what you need on a free 30-minute call, and we send an itemised quote within 48 hours.',
              <>You approve every screen before we build. Payments follow milestones, for example 30 / 40 / 30. You get 30 days of support, and the code and designs are yours after the final payment. You can open <Link href="/#work">websites we have built</Link> before you decide.</>,
            ],
          },
        ]}
        related={[
          { href: '/web-development', label: 'Website development' },
          { href: '/web-app-development', label: 'Web app development' },
          { href: '/construction-websites-and-apps', label: 'For construction companies' },
        ]}
        contactType="web"
      />
    </>
  )
}
