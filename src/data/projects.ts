import { Project } from '../types'

export const projects: Project[] = [
  {
    "id": "nirmaan",
    "number": "01",
    "name": "Nirmaan",
    "type": "App + Website",
    "desc": "Construction site app and its website. Attendance, materials and daily reports, in 5 languages.",
    "result": "Coming soon on Google Play",
    "tags": [
      "Flutter",
      "Firebase"
    ],
    "facts": [],
    "url": "https://nirmaansite.com/",
    "story": "/projects/nirmaan",
    "image": "/images/previews/nirmaan.png",
    "video": "/videos/previews/nirmaan.mp4"
  },
  {
    "id": "manidhay",
    "number": "02",
    "name": "Manidhay Business Services",
    "type": "Company Website",
    "desc": "Company website for a construction firm in Chikkamagaluru.",
    "result": "Live",
    "tags": [
      "Design",
      "Web"
    ],
    "facts": [],
    "url": "https://manidhay-site.web.app/",
    "story": "/projects/manidhay",
    "image": "/images/previews/manidhay.png",
    "video": "/videos/previews/manidhay.mp4"
  },
  {
    "id": "vriddhi-vastra",
    "number": "03",
    "name": "Vriddhi Vastra",
    "type": "Online Store",
    "desc": "Online store for premium silk sarees, designed and built by Lyptron.",
    "result": "Live",
    "tags": [
      "Next.js",
      "Design"
    ],
    "facts": [],
    "url": "https://www.vriddhivastra.com/",
    "image": "/images/previews/vriddhi-vastra.png",
    "video": "/videos/previews/vriddhi-vastra.mp4"
  },
  {
    "id": "iydani",
    "number": "04",
    "name": "IYDANI Scorer",
    "type": "Desktop App",
    "desc": "Desktop app to write, hear and print Carnatic music. Built by DNG Studios × Lyptron.",
    "result": "v0.24.1, ready for testing",
    "tags": [
      "Electron",
      "Windows",
      "Mac"
    ],
    "facts": [
      {
        "label": "Tones, 3 octaves",
        "value": "12"
      },
      {
        "label": "Languages",
        "value": "5"
      },
      {
        "label": "Export formats",
        "value": "4"
      }
    ],
    "image": "/images/previews/iydani.png",
    "links": [
      {
        "label": "Download",
        "href": "https://github.com/iamarjun23/IYDANI-SCORER/releases/latest"
      }
    ]
  },
  {
    "id": "madhu-kumar",
    "number": "05",
    "name": "A portfolio as sharp as his edits",
    "type": "Portfolio Website",
    "desc": "Portfolio for video editor N. Madhu Kumar, built around 54 of his real videos.",
    "result": "Design & build",
    "tags": [
      "Design",
      "Web"
    ],
    "facts": [
      {
        "label": "Real videos",
        "value": "54"
      }
    ],
    "url": "https://nmadhukumar.com/",
    "image": "/images/previews/madhu-kumar.png",
    "video": "/videos/previews/madhu-kumar.mp4"
  }
]

/** Picture (and live link) for each project name used in services.ts `works`. */
export const workMedia: Record<string, { image: string; url?: string }> = {
  ...Object.fromEntries(projects.filter((p) => p.image).map((p) => [p.name, { image: p.image!, url: p.url }])),
  Manidhay: { image: '/images/previews/manidhay.png', url: 'https://manidhay-site.web.app/' },
  'Blocking device': { image: '/images/previews/blocking-device.png' },
}
