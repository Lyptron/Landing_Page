// An invented café, used as one running example across all nine services. It is not a client:
// keep it out of Our Work, and keep the "example café" line on the page. Names, prices and numbers are made up.
export const CAFE = 'Tumbler'

export const MENU: { name: string; price: number }[] = [
  { name: 'Filter coffee', price: 40 },
  { name: 'Masala dosa', price: 90 },
  { name: 'Idli vada', price: 70 },
  { name: 'Lemon tea', price: 30 },
  { name: 'Poori', price: 80 },
  { name: 'Kesari bath', price: 60 },
]

export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`
