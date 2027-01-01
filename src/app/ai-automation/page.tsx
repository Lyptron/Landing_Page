import { services } from '@/data/services'
import ServicePage from '@/components/sections/ServicePage'
import { pageMetadata } from '@/lib/seo'

const service = services.find((s) => s.id === 'ai-automation')!

const PATH = '/ai-automation'
const DESCRIPTION = 'Lyptron deploys custom LLM-powered agents, semantic search, and automation pipelines into your existing platform to eliminate manual workloads.'

export const metadata = pageMetadata({
  title: 'AI Automation & LLM Integration Services',
  description: DESCRIPTION,
  path: PATH,
})

const faqs = [
  {
    q: 'What kinds of AI automation do you build?',
    a: 'Custom support agents, internal knowledge-base search, document processing pipelines, and workflow automation that plugs into your existing tools.',
  },
  {
    q: 'Which AI models or providers do you use?',
    a: 'We are provider-agnostic — OpenAI, Anthropic, or open-source models — chosen based on cost, latency, and accuracy requirements for your use case.',
  },
  {
    q: 'Is my data safe when you build with LLMs?',
    a: 'Yes. We architect around your existing data boundaries, use private endpoints where required, and never train models on your proprietary data.',
  },
]

export default function AiAutomationPage() {
  return <ServicePage service={service} path={PATH} heading="AI Automation &amp; Integration" serviceName="AI Automation &amp; Integration Services" description={DESCRIPTION} faqs={faqs} />
}
