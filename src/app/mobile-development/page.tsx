import { services } from '@/data/services'
import ServicePage from '@/components/sections/ServicePage'
import { pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === 'mobile-dev')!

const PATH = '/mobile-development'
const DESCRIPTION = 'Lyptron builds iOS and Android apps with Flutter or React Native from one shared codebase, including offline use, and handles App Store and Play Store launch.'

export const metadata = pageMetadata({
  title: 'Mobile App Development in Bengaluru',
  description: DESCRIPTION,
  path: PATH,
})

const faqs = [
  {
    q: 'Do you build for both iOS and Android?',
    a: 'Yes. We build one shared codebase for both, in Flutter or React Native depending on what suits your app, so the two versions stay in sync.',
  },
  {
    q: 'How long does it take to build a mobile app?',
    a: 'It depends on what the app needs to do. We agree the features with you first, then confirm the timeline and price in writing before work begins.',
  },
  {
    q: 'Do you handle App Store and Play Store submission?',
    a: 'Yes — we manage the full submission process including provisioning profiles, app review preparation, and resolving any store rejections that arise.',
  },
]

export default function MobileDevelopmentPage() {
  return <ServicePage service={service} path={PATH} heading="Mobile App Development" serviceName="Mobile App Development Services" description={DESCRIPTION} faqs={faqs} />
}
