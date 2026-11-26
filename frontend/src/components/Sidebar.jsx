import { LayoutDashboard, Receipt, PlusCircle, BarChart3, Settings, Wallet, X } from 'lucide-react'

const items = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'expenses', label: 'All Expenses', icon: Receipt },
  { id: 'add', label: 'Add Expense', icon: PlusCircle },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ page, setPage, onAdd, open, onClose }) {
  const go = (id) => { id === 'add' ? onAdd() : setPage(id); onClose() }
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/30"><Wallet size={18} /></span>
            <span className="text-lg font-bold tracking-tight">Spendly</span>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"><X size={18} /></button>
        </div>
        <nav className="mt-4 flex-1 space-y-1 px-3">
          {items.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => go(id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${page === id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <div className="m-3 flex items-center gap-3 rounded-xl border border-slate-200 p-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 text-sm font-semibold text-white">YN</div>
          <div className="min-w-0"><p className="truncate text-sm font-semibold">Your Name</p><p className="truncate text-xs text-slate-400">you@example.com</p></div>
        </div>
      </aside>
    </>
  )
}
