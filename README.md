# Lyptron

The source of [lyptron.com](https://lyptron.com). Lyptron is a digital studio that designs and builds websites, web apps, mobile apps and custom software for growing businesses.

To work with us, visit [lyptron.com](https://lyptron.com) or email [hello@lyptron.com](mailto:hello@lyptron.com).

## What's in here

- **Public site**: the home page, service pages and project stories
- **Admin** (`/admin`): leads, clients, projects and finance for the team
- **Client portal** (`/client`): where clients follow their project

Built with Next.js, React, TypeScript, Tailwind CSS, Three.js and Supabase.

## Run it locally

You need Node.js 20.9 or newer.

1. Install the packages: `npm install`
2. Create `.env.local` with the variables below.
3. Start the site: `npm run dev`, then open http://localhost:3000

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Database |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Database |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin actions on the server. Keep it secret. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics (optional) |
| `WHATSAPP_*` | WhatsApp alerts for new enquiries (optional). Listed in `src/lib/whatsappAlert.ts`. |

The contact form saves to whichever database `.env.local` points to, even when you run the site locally.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Builds with stand-in services, then checks the pages, the enquiry form and the money rules |

## Folders

| Folder | Contents |
|---|---|
| `src/app` | Pages and API routes |
| `src/components` | Page sections, layout and shared UI |
| `src/data` | Site text: services, projects, stories and team |
| `src/hooks`, `src/lib` | Shared hooks and helpers |
| `public` | Images, videos, fonts and 3D models |
