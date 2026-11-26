export const inr = (n) =>
  n == null || isNaN(n) ? '—' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n)
// DD-MM-YYYY <-> YYYY-MM-DD (same swap both ways)
export const flipDate = (v) => (v ? v.split('-').reverse().join('-') : '')
export const parseDMY = (s) => { const [d, m, y] = (s || '').split('-').map(Number); return new Date(y, m - 1, d).getTime() || 0 }
export const today = () => {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
export const card = 'rounded-2xl bg-white border border-slate-200/70 shadow-sm'

const num = (x) => (x == null || x === '' || isNaN(Number(x)) ? null : Number(x))
const amountOf = (x) => (x && typeof x === 'object' ? num(x.amount) : num(x))

// Prefer backend /analysis values; fall back to the loaded list only if a field is missing.
export function buildStats(a, expenses) {
  const amts = expenses.map((e) => e.amount)
  const total = num(a?.total) ?? amts.reduce((s, x) => s + x, 0)
  const average = num(a?.average) ?? (amts.length ? total / amts.length : 0)
  const pickExp = (v, cmp) => (v && typeof v === 'object' ? v : expenses.reduce((m, e) => (!m || cmp(e.amount, m.amount) ? e : m), null))
  const hi = pickExp(a?.highest, (x, y) => x > y)
  const lo = pickExp(a?.lowest, (x, y) => x < y)
  let categories = a?.categories?.length ? a.categories : []
  if (!categories.length) { const m = {}; expenses.forEach((e) => (m[e.category] = (m[e.category] || 0) + e.amount)); categories = Object.entries(m).map(([name, value]) => ({ name, value })) }
  let daily = a?.daily?.length ? a.daily : []
  if (!daily.length) { const m = {}; expenses.forEach((e) => (m[e.date] = (m[e.date] || 0) + e.amount)); daily = Object.entries(m).map(([date, value]) => ({ date, value })) }
  daily = [...daily].sort((x, y) => parseDMY(x.date) - parseDMY(y.date))
  categories = [...categories].sort((x, y) => y.value - x.value)
  return {
    total, average, count: expenses.length, categories, daily,
    highest: { amount: amountOf(a?.highest) ?? hi?.amount ?? null, expense: hi },
    lowest: { amount: amountOf(a?.lowest) ?? lo?.amount ?? null, expense: lo },
  }
}
