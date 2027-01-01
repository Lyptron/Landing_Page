export interface Entry {
  id: number
  letters: string
  name: string
  line: string
  time: string
  /** A miscellaneous payment, not a delivery. */
  misc?: true
}
export interface SiteLog {
  /** Rupees spent today, as the site screen shows it. */
  spent: number
  /** Rupees of material so far. */
  cost: number
  entries: Entry[]
}

export const CEMENT_RATE = 380

/** The example day on nirmaansite.com, just before the cement arrives at 11:38. */
export const MORNING: SiteLog = {
  spent: 12400,
  cost: 67250,
  entries: [
    { id: 3, letters: 'SA', name: 'River sand', line: '2 load  •  Hosur Road Suppliers', time: '10:15' },
    { id: 2, letters: 'SH', name: 'Shuttering hire', line: 'Miscellaneous payment', time: '09:52', misc: true },
    { id: 1, letters: 'ST', name: 'TMT steel 12mm', line: '0.85 tonne  •  Lakshmi Steels', time: '09:20' },
  ],
}

const add = (log: SiteLog, rupees: number, entry: Omit<Entry, 'id' | 'time'>): SiteLog => ({
  spent: log.spent + rupees,
  cost: log.cost + rupees,
  entries: [{ ...entry, id: log.entries.length + 1, time: '11:38' }, ...log.entries],
})

export const logCement = (log: SiteLog, bags: number) =>
  add(log, bags * CEMENT_RATE, { letters: 'CE', name: 'Cement', line: `${bags} bag  •  Sri Balaji Traders` })

export const logPay = (log: SiteLog, rupees: number) =>
  add(log, rupees, { letters: 'SC', name: 'Site cleaning', line: 'Miscellaneous payment', misc: true })
