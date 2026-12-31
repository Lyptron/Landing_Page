// Builds the site against stand-in services, then runs site.test.mjs.
// Never touches the real database or WhatsApp. Usage: npm test
import { spawnSync } from 'node:child_process'

const env = {
  ...process.env,
  NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:54999',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: 'test-key',
  NEXT_PUBLIC_GA_ID: '',
  NEXT_TELEMETRY_DISABLED: '1',
}
const run = (args) => spawnSync(process.execPath, args, { stdio: 'inherit', env }).status ?? 1

if (!process.argv.includes('--skip-build')) {
  const status = run(['node_modules/next/dist/bin/next', 'build', '--webpack'])
  if (status) process.exit(status)
}
const status = run(['--test', 'tests/floor-plan.test.mjs', 'tests/site.test.mjs'])
console.log('\nNote: .next now holds a test build. Run "npm run build" before "npm start".')
process.exit(status)
