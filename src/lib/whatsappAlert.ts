const GRAPH_URL = 'https://graph.facebook.com/v27.0'

/** WhatsApp rejects template values that are empty or contain line breaks, tabs or long runs of spaces. */
function templateText(value: string) {
  return value.replace(/\s+/g, ' ').trim().slice(0, 200) || 'Not given'
}

/**
 * Sends "new enquiry" to the team on WhatsApp through Meta's Cloud API, using an
 * approved template whose body has four variables: name, service, phone, email.
 * The visitor's own message is left out; it stays on the admin Leads page.
 *
 * Does nothing until these server-only variables are set on the host:
 *   WHATSAPP_TOKEN            access token
 *   WHATSAPP_PHONE_NUMBER_ID  id of the sending number (not the number itself)
 *   WHATSAPP_ALERT_TO         who gets alerts, e.g. "919036580019,919800000000"
 *   WHATSAPP_TEMPLATE         template name (default new_enquiry)
 *   WHATSAPP_TEMPLATE_LANG    template language (default en)
 */
export async function sendWhatsAppAlert(inquiry: { name: string; service: string; phone: string; email: string }) {
  const token = process.env.WHATSAPP_TOKEN
  const senderId = process.env.WHATSAPP_PHONE_NUMBER_ID
  const recipients = (process.env.WHATSAPP_ALERT_TO || '').split(',').map((n) => n.replace(/\D/g, '')).filter(Boolean)
  if (!token || !senderId || !recipients.length) return

  const parameters = [inquiry.name, inquiry.service, inquiry.phone, inquiry.email]
    .map((value) => ({ type: 'text', text: templateText(value) }))

  await Promise.all(recipients.map(async (to) => {
    try {
      const res = await fetch(`${GRAPH_URL}/${senderId}/messages`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to,
          type: 'template',
          template: {
            name: process.env.WHATSAPP_TEMPLATE || 'new_enquiry',
            language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
            components: [{ type: 'body', parameters }],
          },
        }),
        signal: AbortSignal.timeout(10_000),
      })
      if (!res.ok) console.error(`WhatsApp alert to …${to.slice(-4)} failed (${res.status}):`, await res.text())
    } catch (error) {
      console.error(`WhatsApp alert to …${to.slice(-4)} failed:`, error)
    }
  }))
}
