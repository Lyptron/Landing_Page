import { services } from '@/data/services'
import ServicePage from '@/components/sections/ServicePage'
import { pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === 'cloud-devops')!

const PATH = '/cloud-infrastructure'
const DESCRIPTION = 'Lyptron builds resilient, auto-scaling cloud infrastructure with Docker, Kubernetes, and Terraform — wired to zero-downtime CI/CD pipelines.'

export const metadata = pageMetadata({
  title: 'Cloud & DevOps Services — AWS, Docker',
  description: DESCRIPTION,
  path: PATH,
})

const faqs = [
  {
    q: 'Which cloud providers do you work with?',
    a: 'We primarily work with AWS, though we also build on GCP and Azure. We use Terraform to keep infrastructure definitions provider-agnostic where possible.',
  },
  {
    q: 'Do you handle CI/CD setup end to end?',
    a: 'Yes — we configure full CI/CD pipelines using GitHub Actions, including automated testing, staging deployments, and zero-downtime production releases.',
  },
  {
    q: 'Can you take over an existing infrastructure that is already live?',
    a: 'Yes — we start with a thorough audit of your current setup, identify risks and cost optimisations, then incrementally migrate or improve without disrupting your live environment.',
  },
]

export default function CloudInfrastructurePage() {
  return <ServicePage service={service} path={PATH} heading="Cloud Infrastructure &amp; DevOps" serviceName="Cloud Infrastructure &amp; DevOps Services" description={DESCRIPTION} faqs={faqs} />
}
