import { card } from '../utils'

export default function StatCard({ label, value, hint, icon: Icon, loading }) {
  return (
    <div className={`${card} fade-up p-5 transition hover:-translate-y-0.5 hover:shadow-md`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><Icon size={18} /></span>
      </div>
      {loading ? <div className="mt-3 h-8 w-32 animate-pulse rounded bg-slate-100" /> : <p className="mt-3 text-2xl font-bold tracking-tight">{value}</p>}
      <p className="mt-1 truncate text-xs text-slate-400">{hint || '\u00a0'}</p>
    </div>
  )
}
