export const CONTACT_EMAIL = 'hello@lyptron.com'
export const CONTACT_PHONE = '+91 90365 80019'
export const CONTACT_PHONE_HREF = 'tel:+919036580019'
export const WHATSAPP_HREF = `https://wa.me/919036580019?text=${encodeURIComponent("Hi Lyptron, I'd like to talk about a project.")}`
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * The services people can ask for, in the order they are shown. `service` is the id in data/services.ts.
 * `stored` is what goes into inquiries.project_type. Some are saved as 'other' (the names are always kept
 * in the description), so they can't be rejected if the column only accepts the original values.
 */
export const PROJECT_TYPES = [
  { value: 'mobile', label: 'Mobile apps', service: 'mobile-dev', stored: 'mobile' },
  { value: 'webapp', label: 'Web apps', service: 'web-apps', stored: 'web' },
  { value: 'web', label: 'Websites', service: 'web-dev', stored: 'web' },
  { value: 'software', label: 'Custom software', service: 'custom-software', stored: 'other' },
  { value: 'ai', label: 'AI integration', service: 'ai-automation', stored: 'ai' },
  { value: 'design', label: 'UI/UX design', service: 'ui-ux-design', stored: 'design' },
  { value: '3d', label: '3D modelling', service: '3d-modelling', stored: 'other' },
  { value: 'cloud', label: 'Cloud', service: 'cloud-devops', stored: 'other' },
  { value: 'marketing', label: 'Marketing', service: 'marketing', stored: 'other' },
] as const

export type ProjectType = (typeof PROJECT_TYPES)[number]['value']

/** Scrolls to the contact form on this page. */
export function scrollToContactForm() {
  document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })
}
