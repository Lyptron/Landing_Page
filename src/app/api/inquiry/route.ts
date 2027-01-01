import { after, NextResponse, type NextRequest } from 'next/server'
import { EMAIL_REGEX, PROJECT_TYPES } from '@/lib/contact'
import { supabase } from '@/lib/supabase'
import { sendWhatsAppAlert } from '@/lib/whatsappAlert'

// Slows down scripted spam. Counts live in this server instance's memory, so
// it is a speed bump, not a guarantee. The limit is generous because many
// people on one mobile network can share an address.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 8
const recent = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  if (recent.size > 5000) recent.clear()
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(ip, hits)
  return hits.length > MAX_PER_WINDOW
}

/** Saves a contact-form enquiry, then alerts the team on WhatsApp. */
export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  const input = body as Record<string, unknown>
  const field = (key: string, max: number) => (typeof input[key] === 'string' ? input[key].trim().slice(0, max) : '')

  // Honeypot: people never see this field. Look successful so bots move on.
  if (field('website', 10)) return NextResponse.json({ ok: true })

  const name = field('name', 100)
  const email = field('email', 200)
  const phone = field('phone', 40)
  const details = field('description', 5000)
  // An empty list is fine: the visitor isn't sure yet. Unknown services are not.
  const types: unknown[] | null = Array.isArray(input.types) ? input.types : null
  const chosen = PROJECT_TYPES.filter((t) => types?.includes(t.value))
  if (!name || !types || chosen.length !== types.length || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: 'Please check your name, email and services.' }, { status: 400 })
  }

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim()
  if (ip && isRateLimited(ip)) return NextResponse.json({ error: 'Too many enquiries. Please try again later.' }, { status: 429 })

  const [firstName, ...otherNames] = name.split(/\s+/)
  const services = chosen.map((t) => t.label).join(', ')

  // Phone and the services go in the description, so this needs no new
  // database columns.
  const description = [
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(services ? [`Services: ${services}`] : []),
    ...(details ? [details] : []),
  ].join('\n')

  const { error } = await supabase.from('inquiries').insert([{
    first_name: firstName,
    last_name: otherNames.join(' '),
    email,
    project_type: chosen[0]?.stored ?? 'other',
    description: description || null,
  }])
  if (error) {
    console.error('Inquiry insert failed:', error.message)
    return NextResponse.json({ error: 'Could not save the enquiry.' }, { status: 502 })
  }

  // Runs after the reply, so a slow or failing alert never affects the visitor.
  after(() => sendWhatsAppAlert({ name, service: services || 'Not sure yet', phone, email }))
  return NextResponse.json({ ok: true })
}
