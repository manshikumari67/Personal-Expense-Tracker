import { Pencil, Trash2, Inbox } from 'lucide-react'
import { card, inr } from '../utils'

export default function ExpenseTable({ expenses, loading, onEdit, onDelete, compact }) {
  const cols = compact ? ['ID', 'Title', 'Amount', 'Category', 'Date'] : ['ID', 'Title', 'Amount', 'Category', 'Date', 'Description', 'Actions']
  return (
    <div className={`${card} overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
            <tr>{cols.map((c) => <th key={c} className={`px-5 py-3 font-medium ${c === 'Actions' ? 'text-right' : ''}`}>{c}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && Array.from({ length: 5 }).map((_, i) => (
              <tr key={i}>{cols.map((c) => <td key={c} className="px-5 py-4"><div className="h-4 animate-pulse rounded bg-slate-100" /></td>)}</tr>
            ))}
            {!loading && expenses.map((e) => (
              <tr key={e.id} className="transition hover:bg-indigo-50/40">
                <td className="px-5 py-3.5 text-slate-400">#{e.id}</td>
                <td className="px-5 py-3.5 font-medium">{e.title}</td>
                <td className="px-5 py-3.5 font-semibold">{inr(e.amount)}</td>
                <td className="px-5 py-3.5"><span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">{e.category}</span></td>
                <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">{e.date}</td>
                {!compact && <td className="max-w-[220px] truncate px-5 py-3.5 text-slate-500" title={e.description}>{e.description || '—'}</td>}
                {!compact && (
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => onEdit(e)} className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600" aria-label="Edit"><Pencil size={16} /></button>
                      <button onClick={() => onDelete(e)} className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600" aria-label="Delete"><Trash2 size={16} /></button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!loading && !expenses.length && (
        <div className="flex flex-col items-center gap-2 py-14 text-slate-400"><Inbox size={36} /><p className="text-sm">No expenses found</p></div>
      )}
    </div>
  )
}
