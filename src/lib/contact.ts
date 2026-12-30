export const CONTACT_EMAIL = 'hello@lyptron.com'
export const CONTACT_PHONE = '+91 90365 80019'
export const CONTACT_PHONE_HREF = 'tel:+919036580019'
export const WHATSAPP_HREF = `https://wa.me/919036580019?text=${encodeURIComponent("Hi Lyptron, I'd like to talk about a project.")}`
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * `stored` is what goes into inquiries.project_type. The newer choices are
 * saved as 'other' (with the label kept in the description), so they can't be
 * rejected if the column only accepts the original values.
 */
export const PROJECT_TYPES = [
  { value: 'web', label: 'Website or Web App', stored: 'web' },
  { value: 'saas', label: 'SaaS Platform', stored: 'saas' },
  { value: 'mobile', label: 'Mobile App', stored: 'mobile' },
  { value: 'software', label: 'Custom / Desktop Software', stored: 'other' },
  { value: 'ai', label: 'AI / Automation', stored: 'ai' },
  { value: 'design', label: 'Design & Branding', stored: 'design' },
  { value: '3d', label: '3D Modelling', stored: 'other' },
  { value: 'cloud', label: 'Cloud & Infrastructure', stored: 'other' },
  { value: 'marketing', label: 'SEO & Marketing', stored: 'other' },
  { value: 'other', label: 'Something else', stored: 'other' },
] as const

export type ProjectType = (typeof PROJECT_TYPES)[number]['value']

export const CONTACT_EVENT = 'lyptron:contact'

/** Scrolls to the contact form on this page, optionally preselecting a project type. */
export function openContactForm(type?: ProjectType) {
  window.dispatchEvent(new CustomEvent(CONTACT_EVENT, { detail: type }))
  document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })
}
