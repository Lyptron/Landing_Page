import { after, before, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { resolve } from 'node:path'

const PORT = 3199
const BASE = `http://localhost:${PORT}`
const SITE = 'https://lyptron.com'

let site
let database
let whatsapp
let databaseDown = false
let whatsappStatus = 200
let saved = []
let alerts = []

const listen = (port, handler) =>
  new Promise((done) => {
    const server = createServer((req, res) => {
      let body = ''
      req.on('data', (chunk) => (body += chunk))
      req.on('end', () => handler(JSON.parse(body || 'null'), res))
    })
    server.listen(port, '127.0.0.1', () => done(server))
  })
const wait = (ms) => new Promise((done) => setTimeout(done, ms))

before(async () => {
  database = await listen(54999, (body, res) => {
    if (databaseDown) return res.writeHead(500, { 'content-type': 'application/json' }).end('{"message":"down"}')
    saved.push(body?.[0])
    res.writeHead(201).end()
  })
  whatsapp = await listen(55001, (body, res) => {
    alerts.push(body)
    res.writeHead(whatsappStatus).end('{}')
  })
  site = spawn(process.execPath, ['--require', resolve('tests/fake-whatsapp.cjs'), 'node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
    stdio: 'ignore',
    env: {
      ...process.env,
      // next start may hand over to a child process, which needs the stand-in too.
      NODE_OPTIONS: `--require "${resolve('tests/fake-whatsapp.cjs').replaceAll('\\', '/')}"`,
      NO_PROXY: '127.0.0.1,localhost',
      WHATSAPP_TOKEN: 'test',
      WHATSAPP_PHONE_NUMBER_ID: '1',
      WHATSAPP_ALERT_TO: '910000000001',
    },
  })
  for (let i = 0; i < 60; i++) {
    if (await fetch(`${BASE}/robots.txt`).then((r) => r.ok, () => false)) return
    await wait(250)
  }
  throw new Error('The site did not start. Run "npm test" without --skip-build.')
})

after(() => {
  site?.kill()
  database?.close()
  whatsapp?.close()
})

beforeEach(() => {
  databaseDown = false
  whatsappStatus = 200
  saved = []
  alerts = []
})

let visitor = 0
const enquiry = { firstName: 'Asha', lastName: 'Rao', email: 'asha@example.com', phone: '+91 1', type: 'web', description: 'Private note', website: '' }
const send = (changes = {}, ip = `10.0.0.${++visitor}`) =>
  fetch(`${BASE}/api/inquiry`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify({ ...enquiry, ...changes }),
  })

const sitemapPaths = async () =>
  [...(await (await fetch(`${BASE}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace(SITE, '') || '/')

test('every page in the sitemap is ready for Google', async () => {
  const paths = await sitemapPaths()
  assert.ok(paths.length >= 16, `only ${paths.length} pages in the sitemap`)
  const titles = new Set()
  for (const path of paths) {
    const res = await fetch(BASE + path)
    const html = await res.text()
    assert.equal(res.status, 200, path)
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${path} needs exactly one h1`)
    const title = html.match(/<title>([^<]*)/)?.[1].replaceAll('&amp;', '&') ?? ''
    assert.ok(title.length > 10 && title.length <= 60, `${path} title is ${title.length} characters: ${title}`)
    assert.ok(!titles.has(title), `${path} repeats the title "${title}"`)
    titles.add(title)
    const description = html.match(/name="description" content="([^"]*)/)?.[1] ?? ''
    assert.ok(description.length >= 50 && description.length <= 165, `${path} description is ${description.length} characters`)
    assert.equal(html.match(/rel="canonical" href="([^"]*)/)?.[1], (SITE + path).replace(/\/$/, ''), `${path} canonical`)
    assert.match(html, /property="og:image" content="[^"]+og\.png"/, `${path} has no share image`)
    assert.doesNotMatch(html, /name="robots" content="noindex/, `${path} is hidden from Google`)
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json)
  }
})

test('no internal link is broken', async () => {
  const links = new Set()
  for (const path of await sitemapPaths()) {
    const html = await (await fetch(BASE + path)).text()
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.add(href)
  }
  for (const href of links) assert.equal((await fetch(BASE + href)).status, 200, href)
})

test('the homepage sends its full content to Google', async () => {
  const html = await (await fetch(BASE)).text()
  for (const text of ['What we do', 'Our work', 'The people behind', 'Pricing built around your project', 'Book your free call']) {
    assert.ok(html.includes(text), `missing "${text}"`)
  }
  // Only one service is on show at a time, so the rest are easy to lose from the HTML.
  const section = html.slice(html.indexOf('id="services"'), html.indexOf('id="work"'))
  for (const path of ['mobile-development', 'web-app-development', 'web-development', 'custom-software-development', 'ai-automation', 'ui-ux-design', '3d-modelling', 'cloud-infrastructure', 'seo-services']) {
    assert.ok(section.includes(`href="/${path}"`), `What we do is missing a link to /${path}`)
  }
  assert.ok(section.includes('example café'), 'What we do must say the café is an example')
})

test('admin and client portal stay out of Google', async () => {
  for (const path of ['/admin/login', '/client']) {
    assert.match(await (await fetch(BASE + path)).text(), /name="robots" content="noindex/, path)
  }
})

test('an enquiry is saved and the team is alerted, without the private message', async () => {
  const res = await send({ type: 'marketing' })
  assert.equal(res.status, 200)
  await wait(400)
  assert.equal(saved.length, 1)
  assert.equal(saved[0].email, 'asha@example.com')
  assert.equal(saved[0].project_type, 'other')
  assert.equal(saved[0].description, 'Phone: +91 1\nService: SEO & Marketing\nPrivate note')
  assert.equal(alerts.length, 1)
  assert.deepEqual(alerts[0].template.components[0].parameters.map((p) => p.text), ['Asha Rao', 'SEO & Marketing', '+91 1', 'asha@example.com'])
})

test('a WhatsApp failure does not affect the visitor', async () => {
  whatsappStatus = 401
  assert.equal((await send()).status, 200)
  await wait(400) // let the alert land here, not in the next test
  assert.equal(saved.length, 1)
  assert.equal(alerts.length, 1)
})

test('the visitor is told when an enquiry could not be saved', async () => {
  databaseDown = true
  assert.equal((await send()).status, 502)
  await wait(300)
  assert.equal(alerts.length, 0)
})

test('bad and automated enquiries are not saved', async () => {
  assert.equal((await send({ email: 'nope' })).status, 400)
  assert.equal((await send({ type: 'unknown' })).status, 400)
  assert.equal((await send({ website: 'spam' })).status, 200)
  assert.equal(saved.length, 0)
})

test('repeated enquiries from one address are slowed down', async () => {
  const statuses = []
  for (let i = 0; i < 10; i++) statuses.push((await send({}, '10.9.9.9')).status)
  assert.deepEqual(statuses, [...Array(8).fill(200), 429, 429])
  assert.equal((await send()).status, 200, 'other visitors must not be blocked')
})
