import { Project } from '../types'

export const projects: Project[] = [
  {
    "id": "nirmaan",
    "name": "Nirmaan",
    "type": "App and website",
    "desc": "A construction site app and its website. Attendance, materials and daily reports, in 5 languages.",
    "result": "Coming soon on Google Play",
    "url": "https://nirmaansite.com/",
    "story": "/projects/nirmaan",
    "image": "/images/previews/nirmaan.png"
  },
  {
    "id": "manidhay",
    "name": "Manidhay Business Services",
    "type": "Company website",
    "desc": "The website of a construction firm in Chikkamagaluru. A home comes together as you scroll.",
    "result": "Live",
    "url": "https://manidhay-site.web.app/",
    "story": "/projects/manidhay",
    "image": "/images/previews/manidhay.png"
  },
  {
    "id": "vriddhi-vastra",
    "name": "Vriddhi Vastra",
    "type": "Online store",
    "desc": "Premium silk sarees, to shop by silk or by occasion.",
    "result": "Live",
    "url": "https://www.vriddhivastra.com/",
    "story": "/projects/vriddhi-vastra",
    "image": "/images/previews/vriddhi-vastra.png"
  },
  {
    "id": "iydani",
    "name": "IYDANI Scorer",
    "type": "Desktop app",
    "desc": "Write, hear and print Carnatic music. Built by DNG Studios × Lyptron.",
    "result": "v0.24.1, ready for testing",
    "story": "/projects/iydani",
    "image": "/images/previews/iydani.png"
  },
  {
    "id": "madhu-kumar",
    "name": "N. Madhu Kumar",
    "type": "Portfolio website",
    "desc": "A video editor’s portfolio, built around 54 of his real videos.",
    "result": "Live",
    "url": "https://nmadhukumar.com/",
    "story": "/projects/madhu-kumar",
    "image": "/images/previews/madhu-kumar.png"
  }
]

/** Picture (and live link) for each project name used in services.ts `works`. */
export const workMedia: Record<string, { image: string; url?: string }> = {
  ...Object.fromEntries(projects.filter((p) => p.image).map((p) => [p.name, { image: p.image!, url: p.url }])),
  Manidhay: { image: '/images/previews/manidhay.png', url: 'https://manidhay-site.web.app/' },
  'Blocking device': { image: '/images/previews/blocking-device.png' },
}
