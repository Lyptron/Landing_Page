import { after, NextResponse, type NextRequest } from 'next/server'
import { EMAIL_REGEX, PROJECT_TYPES } from '@/lib/contact'
import { supabase } from '@/lib/supabase'
import { sendWhatsAppAlert } from '@/lib/whatsappAlert'

/** Saves a contact-form enquiry, then alerts the team on WhatsApp. */
export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  const input = body as Record<string, unknown>
  const field = (key: string, max: number) => (typeof input[key] === 'string' ? input[key].trim().slice(0, max) : '')

  // Honeypot: people never see this field. Look successful so bots move on.
  if (field('website', 10)) return NextResponse.json({ ok: true })

  const firstName = field('firstName', 100)
  const lastName = field('lastName', 100)
  const email = field('email', 200)
  const phone = field('phone', 40)
  const details = field('description', 5000)
  const projectType = PROJECT_TYPES.find((t) => t.value === input.type)
  if (!firstName || !projectType || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: 'Please check your name, email and project type.' }, { status: 400 })
  }

  // Phone and the exact service go in the description, so this needs no new
  // database columns.
  const description = [
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(projectType.stored !== projectType.value ? [`Service: ${projectType.label}`] : []),
    ...(details ? [details] : []),
  ].join('\n')

  const { error } = await supabase.from('inquiries').insert([{
    first_name: firstName,
    last_name: lastName,
    email,
    project_type: projectType.stored,
    description: description || null,
  }])
  if (error) {
    console.error('Inquiry insert failed:', error.message)
    return NextResponse.json({ error: 'Could not save the enquiry.' }, { status: 502 })
  }

  // Runs after the reply, so a slow or failing alert never affects the visitor.
  after(() => sendWhatsAppAlert({ name: `${firstName} ${lastName}`, service: projectType.label, phone, email }))
  return NextResponse.json({ ok: true })
}
