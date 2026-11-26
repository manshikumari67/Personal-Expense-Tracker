import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Search, X } from 'lucide-react'
import ExpenseTable from '../components/ExpenseTable'
import * as api from '../services/api'
import { card, flipDate, parseDMY } from '../utils'

const inp = 'rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100'
const EMPTY = { id: '', category: '', date: '', sort: '' }

export default function Expenses({ allExpenses, version, onEdit, onDelete }) {
  const [f, setF] = useState(EMPTY)
  const [idInput, setIdInput] = useState('')
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const cats = [...new Set(allExpenses.map((e) => e.category))].sort()

  useEffect(() => {
    let off = false
    ;(async () => {
      setLoading(true)
      try {
        let r
        if (f.id) { try { r = [await api.getExpense(f.id)] } catch (e) { if (e.response?.status === 404) r = []; else throw e } }
        else if (f.category) r = await api.byCategory(f.category)
        else if (f.date) r = await api.byDate(flipDate(f.date))
        else if (f.sort) { const [k, dir] = f.sort.split('-'); r = await api.sorted(k, dir === 'asc') }
        else r = await api.getExpenses()
        if (f.category) r = r.filter((e) => e.category === f.category)
        if (f.date) r = r.filter((e) => e.date === flipDate(f.date))
        if (f.sort) {
          const [k, dir] = f.sort.split('-')
          const key = k === 'amount' ? (e) => e.amount : (e) => parseDMY(e.date)
          r = [...r].sort((a, b) => (dir === 'asc' ? key(a) - key(b) : key(b) - key(a)))
        }
        if (!off) setRows(r)
      } catch (e) { if (!off) { setRows([]); toast.error(api.errMsg(e)) } }
      finally { if (!off) setLoading(false) }
    })()
    return () => { off = true }
  }, [f, version])

  const upd = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const active = Object.values(f).some(Boolean)

  return (
    <div className="space-y-4">
      <div className={`${card} flex flex-wrap items-center gap-3 p-4`}>
        <form className="relative" onSubmit={(e) => { e.preventDefault(); setF({ ...f, id: idInput.trim() }) }}>
          <Search size={15} className="absolute left-3.5 top-3.5 text-slate-400" />
          <input className={`${inp} w-40 pl-9`} placeholder="Search by ID" value={idInput} onChange={(e) => setIdInput(e.target.value)} />
        </form>
        <select className={inp} value={f.category} onChange={upd('category')}>
          <option value="">All categories</option>{cats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="date" className={inp} value={f.date} onChange={upd('date')} />
        <select className={inp} value={f.sort} onChange={upd('sort')}>
          <option value="">Sort by…</option>
          <option value="amount-desc">Amount: high → low</option><option value="amount-asc">Amount: low → high</option>
          <option value="date-desc">Date: newest first</option><option value="date-asc">Date: oldest first</option>
        </select>
        {active && <button onClick={() => { setF(EMPTY); setIdInput('') }} className="flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-100"><X size={15} />Clear</button>}
        <span className="ml-auto text-sm text-slate-400">{rows.length} result{rows.length === 1 ? '' : 's'}</span>
      </div>
      <ExpenseTable expenses={rows} loading={loading} onEdit={onEdit} onDelete={onDelete} />
    </div>
  )
}
