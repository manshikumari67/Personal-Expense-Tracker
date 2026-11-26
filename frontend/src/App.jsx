import { useCallback, useEffect, useMemo, useState } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import ExpenseForm from './components/ExpenseForm'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import Analytics from './pages/Analytics'
import * as api from './services/api'
import { buildStats, card } from './utils'

const TITLES = {
  dashboard: ['Dashboard', 'Your spending at a glance'],
  expenses: ['All Expenses', 'Search, filter, sort and manage'],
  analytics: ['Analytics', 'Understand your spending patterns'],
  settings: ['Settings', 'Preferences (coming soon)'],
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [menu, setMenu] = useState(false)
  const [expenses, setExpenses] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)
  const [modal, setModal] = useState(null) // { expense?: Expense }
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    try {
      const [expenseResult, analysisResult] = await Promise.allSettled([api.getExpenses(), api.getAnalysis()])
      if (expenseResult.status === 'rejected') throw expenseResult.reason
      setExpenses(expenseResult.value)
      if (analysisResult.status === 'rejected') {
        setAnalysis(null)
        setError(`Analysis unavailable; showing values derived from expenses. ${api.errMsg(analysisResult.reason)}`)
      } else {
        setAnalysis(analysisResult.value)
        setError('')
      }
    } catch (err) { setError(api.errMsg(err)) }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { load() }, [load])

  const refresh = async () => { await load(); setVersion((v) => v + 1) }
  const stats = useMemo(() => buildStats(analysis, expenses), [analysis, expenses])
  const nextId = expenses.reduce((m, e) => Math.max(m, Number(e.id) || 0), 0) + 1

  const save = async (body) => {
    setSaving(true)
    try {
      if (modal.expense) await api.updateExpense(modal.expense.id, body)
      else await api.createExpense(body)
      toast.success(modal.expense ? 'Expense updated' : 'Expense added')
      setModal(null); await refresh()
    } catch (e) { toast.error(api.errMsg(e)) }
    finally { setSaving(false) }
  }

  const remove = async (e) => {
    if (!window.confirm(`Delete "${e.title}" (#${e.id})?`)) return
    try { await api.deleteExpense(e.id); toast.success('Expense deleted'); await refresh() }
    catch (err) { toast.error(api.errMsg(err)) }
  }

  const openAdd = () => setModal({})
  const [title, subtitle] = TITLES[page]

  return (
    <div className="min-h-screen">
      <Toaster position="top-right" toastOptions={{ style: { borderRadius: 12, fontSize: 14 } }} />
      <Sidebar page={page} setPage={setPage} onAdd={openAdd} open={menu} onClose={() => setMenu(false)} />
      <div className="lg:pl-64">
        <Header title={title} subtitle={subtitle} onMenu={() => setMenu(true)} onAdd={openAdd} />
        <main className="mx-auto w-full max-w-[1800px] p-4 md:p-8">
          {error && (
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              <AlertTriangle size={18} className="shrink-0" /><p className="flex-1">{error}</p>
              <button onClick={() => { setLoading(true); load() }} className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-medium shadow-sm"><RefreshCw size={14} />Retry</button>
            </div>
          )}
          {page === 'dashboard' && <Dashboard stats={stats} expenses={expenses} loading={loading} onAdd={openAdd} goExpenses={() => setPage('expenses')} />}
          {page === 'expenses' && <Expenses allExpenses={expenses} version={version} onEdit={(expense) => setModal({ expense })} onDelete={remove} />}
          {page === 'analytics' && <Analytics stats={stats} loading={loading} />}
          {page === 'settings' && (
            <div className={`${card} max-w-xl space-y-4 p-6`}>
              {['Currency: INR (₹)', 'Theme: Light', 'Date format: DD-MM-YYYY'].map((s) => (
                <div key={s} className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm last:border-0"><span>{s}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-400">UI only</span></div>
              ))}
            </div>
          )}
        </main>
      </div>
      {modal && <ExpenseForm initial={modal.expense} nextId={nextId} categories={[...new Set(expenses.map((e) => e.category))]} saving={saving} onSubmit={save} onClose={() => setModal(null)} />}
    </div>
  )
}
