import { Menu, Plus } from 'lucide-react'

export default function Header({ title, subtitle, onMenu, onAdd }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200/70 bg-slate-50/80 px-4 backdrop-blur md:px-8">
      <button onClick={onMenu} className="rounded-lg p-2 text-slate-500 hover:bg-white lg:hidden"><Menu size={20} /></button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold leading-tight md:text-xl">{title}</h1>
        <p className="hidden truncate text-xs text-slate-400 sm:block">{subtitle}</p>
      </div>
      <button onClick={onAdd} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-700">
        <Plus size={16} /> <span className="hidden sm:inline">Quick Add</span>
      </button>
    </header>
  )
}
