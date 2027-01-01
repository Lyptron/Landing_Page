// The money rules, in one place, so Finance, Founder, Reports and the project pages always agree.
// Payments and invoices are both counted: record any one amount as one or the other, never both.

interface Entry {
  amount?: number | string | null
  status?: string | null
  due_date?: string | null
  created_at?: string | null
}
interface Invoice extends Entry { paid_date?: string | null; issued_date?: string | null }
interface Payment extends Entry { paid_at?: string | null }
interface Subscription {
  id?: string
  status?: string | null
  billing_cycle?: string | null
  monthly_cost?: number | string | null
  yearly_cost?: number | string | null
}
interface Expense { amount?: number | string | null; expense_date?: string | null; subscription_id?: string | null }
interface Member { monthly_salary?: number | string | null }

const sum = <T>(rows: T[], amount: (row: T) => number) => rows.reduce((total, row) => total + amount(row), 0)
const amountOf = (row: { amount?: number | string | null }) => Number(row.amount) || 0

// sv-SE writes dates as YYYY-MM-DD.
const indianDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' })

/** The calendar day in India, as YYYY-MM-DD. toISOString() would give yesterday until 5:30 in the morning. */
export const dayInIndia = (when = new Date()) => indianDay.format(when)

/** The day of a stored value, which is either a plain date or a UTC timestamp. */
const dayOf = (stored: string) => (stored.length <= 10 ? stored : dayInIndia(new Date(stored)))

/** Invoices store "Paid", payments store "paid". */
export const isPaid = (row: Entry) => row.status?.toLowerCase() === 'paid'

export const isOverdue = (row: Entry, today = dayInIndia()) =>
  !isPaid(row) && (row.status?.toLowerCase() === 'overdue' || (!!row.due_date && dayOf(row.due_date) < today))

export function moneyIn(invoices: Invoice[], payments: Payment[]) {
  const rows: Entry[] = [...invoices, ...payments]
  const total = sum(rows, amountOf)
  const received = sum(rows.filter(isPaid), amountOf)
  return { total, received, outstanding: total - received }
}

/** What a tool costs per month. A yearly bill is spread over 12 months; a one-time purchase is not a running cost. */
export function monthlyCost(sub: Subscription) {
  const monthly = Number(sub.monthly_cost) || 0
  if (sub.billing_cycle === 'one_time') return 0
  if (sub.billing_cycle === 'yearly') return (Number(sub.yearly_cost) || 0) / 12 || monthly
  return monthly
}

export const isRunning = (sub: Subscription) => sub.status === 'active' || sub.status === 'expiring'

export interface Month {
  /** YYYY-MM */
  key: string
  name: string
  revenue: number
  expenses: number
  /** False when nothing was recorded that month, so it only holds today's salaries and tools. */
  recorded: boolean
}

/** Money in and out for the last `count` months, oldest first. Salaries and tools are today's figures for every month. */
export function monthlyMoney(
  { invoices, payments, expenses = [], members = [], subscriptions = [] }:
    { invoices: Invoice[]; payments: Payment[]; expenses?: Expense[]; members?: Member[]; subscriptions?: Subscription[] },
  count: number,
  today = dayInIndia(),
): Month[] {
  const running = subscriptions.filter((sub) => isRunning(sub) && monthlyCost(sub) > 0)
  const fixed = sum(members, (member) => Number(member.monthly_salary) || 0) + sum(running, monthlyCost)
  // An expense logged against a running tool is already in `fixed`.
  const counted = new Set(running.map((sub) => sub.id))

  const revenue = new Map<string, number>()
  const logged = new Map<string, number>()
  const add = (to: Map<string, number>, stored: string | null | undefined, amount: number) => {
    if (!stored) return
    const key = dayOf(stored).slice(0, 7)
    to.set(key, (to.get(key) ?? 0) + amount)
  }
  for (const row of invoices) if (isPaid(row)) add(revenue, row.paid_date || row.issued_date || row.created_at, amountOf(row))
  for (const row of payments) if (isPaid(row)) add(revenue, row.paid_at || row.created_at, amountOf(row))
  for (const row of expenses) if (!row.subscription_id || !counted.has(row.subscription_id)) add(logged, row.expense_date, amountOf(row))

  const [year, month] = today.split('-').map(Number)
  return Array.from({ length: count }, (_, i) => {
    const first = new Date(Date.UTC(year, month - count + i, 1))
    const key = first.toISOString().slice(0, 7)
    return {
      key,
      name: first.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
      revenue: revenue.get(key) ?? 0,
      expenses: (logged.get(key) ?? 0) + fixed,
      recorded: revenue.has(key) || logged.has(key),
    }
  })
}
