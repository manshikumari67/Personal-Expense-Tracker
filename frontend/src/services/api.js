import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000', timeout: 10000 })

export const errMsg = (e) => {
  if (!e.response) return e.request ? 'Cannot reach the API. Is FastAPI running on http://127.0.0.1:8000 (and CORS enabled)?' : e.message
  const d = e.response.data?.detail
  if (Array.isArray(d)) return d.map((x) => `${x.loc?.slice(-1)[0] ?? ''}: ${x.msg}`).join('; ')
  return d || e.response.data?.message || e.message
}

const list = (d) => {
  if (Array.isArray(d)) return d
  const result = d?.expenses ?? d?.data ?? d?.results
  if (Array.isArray(result)) return result
  throw new Error('Unexpected API response: expected an expense list.')
}
const norm = (e) => ({ id: e.id, title: e.title, amount: Number(e.amount), category: e.category, date: e.date, description: e.description ?? '' })
const pick = (o, ...keys) => { for (const k of keys) if (o && o[k] != null) return o[k] }
const pairs = (v, key) =>
  !v ? [] : Array.isArray(v)
    ? v.map((i) => ({ name: i[key] ?? i.name ?? i.category, value: Number(i.total ?? i.amount ?? i.value) }))
    : Object.entries(v).map(([name, value]) => ({ name, value: Number(value) }))
const normExp = (x) => (x && typeof x === 'object' ? norm(x) : x)

export const normAnalysis = (a = {}) => ({
  total: pick(a, 'total_expenses', 'total', 'total_expense'),
  average: pick(a, 'average_expense', 'average', 'avg_expense'),
  highest: normExp(pick(a, 'highest_expense', 'highest')),
  lowest: normExp(pick(a, 'lowest_expense', 'lowest')),
  categories: pairs(pick(a, 'category_wise_total', 'category_totals', 'category_wise', 'categories'), 'category'),
  daily: pairs(pick(a, 'daily_expense_total', 'daily_totals', 'daily_expenses', 'daily'), 'date').map((d) => ({ date: d.name, value: d.value })),
})

const safeList = (p) => p.then((r) => list(r.data).map(norm)).catch((e) => { if (e.response?.status === 404) return []; throw e })

export const getExpenses = () => safeList(api.get('/expenses'))
export const getExpense = (id) => api.get(`/expenses/${id}`).then((r) => norm(r.data?.expense ?? r.data))
export const createExpense = (b) => api.post('/expenses', b).then((r) => r.data)
export const updateExpense = (id, b) => api.put(`/expenses/${id}`, b).then((r) => r.data)
export const deleteExpense = (id) => api.delete(`/expenses/${id}`).then((r) => r.data)
export const byCategory = (c) => safeList(api.get(`/expenses/filter/category/${encodeURIComponent(c)}`))
export const byDate = (d) => safeList(api.get(`/expenses/filter/date/${d}`))
export const sorted = (key, asc) => safeList(api.get(`/expenses/sort/${key}`, { params: { ascending: asc } }))
export const getAnalysis = () => api.get('/analysis').then((r) => normAnalysis(r.data))
