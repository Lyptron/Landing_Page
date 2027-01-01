import { services } from '@/data/services'
import ServicePage from '@/components/sections/ServicePage'
import { pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === '3d-modelling')!

const PATH = '/3d-modelling'
const DESCRIPTION = 'Lyptron turns your 2D drawings into 3D models you can share as a link. Anyone can turn, measure and cut open the part. Gauges and fixtures designed too.'

export const metadata = pageMetadata({
  title: '3D Modelling from 2D Drawings, Bengaluru',
  description: DESCRIPTION,
  path: PATH,
})

const faqs = [
  {
    q: 'What do you need from us to start?',
    a: 'Your 2D drawings of the part or product. We build the 3D model from those.',
  },
  {
    q: 'How will we see the finished model?',
    a: 'We send you a link. You, your team and your customers can open it to turn the part, measure it and cut a section through it.',
  },
  {
    q: 'Do you design tooling as well?',
    a: 'Yes. We design checking gauges and coining fixtures around the model. For one metal injection moulded part in 17-4 PH stainless steel, we delivered the 3D model and 4 tooling designs.',
  },
  {
    q: 'Can the 3D model go on our website?',
    a: 'Yes. We also build 3D websites, so visitors can explore your product instead of reading a description of it.',
  },
]

export default function ThreeDModellingPage() {
  return <ServicePage service={service} path={PATH} heading="3D Modelling Services" description={DESCRIPTION} faqs={faqs} />
}
