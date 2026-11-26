import { useState } from 'react'
import { X, Loader2 } from 'lucide-react'
import { flipDate, today } from '../utils'

const inp = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100'

function Field({ label, error, children }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-500">{label}</span>{children}{error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}</label>
}

export default function ExpenseForm({ initial, nextId, categories, saving, onSubmit, onClose }) {
  const edit = !!initial
  const [v, setV] = useState({
    id: initial?.id ?? nextId, title: initial?.title ?? '', amount: initial?.amount ?? '', category: initial?.category ?? '',
    date: initial ? flipDate(initial.date) : today(), description: initial?.description ?? '',
  })
  const [err, setErr] = useState({})
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!v.title.trim()) er.title = 'Title is required'
    if (!(Number(v.amount) > 0)) er.amount = 'Amount must be greater than 0'
    if (!v.category.trim()) er.category = 'Category is required'
    if (!v.date) er.date = 'Date is required'
    setErr(er)
    if (Object.keys(er).length) return
    onSubmit({ title: v.title.trim(), amount: Number(v.amount), category: v.category.trim(), date: flipDate(v.date), description: v.description.trim() })
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={submit} className="fade-up max-h-[92vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{edit ? `Edit expense #${initial.id}` : 'Add expense'}</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><X size={18} /></button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Field label="ID (assigned automatically)"><input className={`${inp} disabled:bg-slate-50 disabled:text-slate-400`} type="number" value={v.id} readOnly /></Field>
          <div className="col-span-2"><Field label="Title" error={err.title}><input className={inp} value={v.title} onChange={set('title')} placeholder="e.g. Groceries" /></Field></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Amount (₹)" error={err.amount}><input className={inp} type="number" step="0.01" min="0" value={v.amount} onChange={set('amount')} placeholder="0.00" /></Field>
          <Field label="Date" error={err.date}><input className={inp} type="date" value={v.date} onChange={set('date')} /></Field>
        </div>
        <Field label="Category" error={err.category}>
          <input className={inp} list="cats" value={v.category} onChange={set('category')} placeholder="Food, Travel, Bills…" />
          <datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        </Field>
        <Field label="Description"><textarea className={inp} rows={3} value={v.description} onChange={set('description')} placeholder="Optional notes" /></Field>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-100">Cancel</button>
          <button disabled={saving} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-700 disabled:opacity-60">
            {saving && <Loader2 size={15} className="animate-spin" />}{edit ? 'Save changes' : 'Add expense'}
          </button>
        </div>
      </form>
    </div>
  )
}
