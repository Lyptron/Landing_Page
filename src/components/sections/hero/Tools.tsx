import Image from 'next/image'
import s from './hero.module.css'

/** What we build apps (0), websites (1) and software (2) with. Follows the stacks in data/services.ts. */
const TOOLS: [name: string, file: string, uses: number[]][] = [
  ['Flutter', 'flutter', [0]],
  ['React Native', 'react', [0]],
  ['Firebase', 'firebase', [0]],
  ['Next.js', 'nextjs', [1]],
  ['React', 'react', [1, 2]],
  ['TypeScript', 'typescript', [1, 2]],
  ['Tailwind CSS', 'tailwindcss', [1]],
  ['Three.js', 'threejs', [1]],
  ['Vercel', 'vercel', [1]],
  ['Supabase', 'supabase', [1, 2]],
  ['Electron', 'electron', [2]],
  ['Node.js', 'nodejs', [2]],
  ['OpenAI', 'openai', [2]],
]

export default function Tools({ front }: { front: number }) {
  return (
    <div className={s.tools}>
      <h2>Built with</h2>
      <ul>
        {TOOLS.map(([name, file, uses]) => (
          <li key={name} data-lit={uses.includes(front)}>
            <Image src={`/images/tools/${file}.svg`} alt="" width={30} height={30} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
