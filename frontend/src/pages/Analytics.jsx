import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import StatCard from '../components/StatCard'
import { ChartCard, CategoryChart, DailyChart } from '../components/Charts'
import { card, inr } from '../utils'

const Extreme = ({ label, s, tone }) => (
  <div className={`${card} p-5`}>
    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
    {s.expense ? (
      <div className="mt-2 flex items-end justify-between gap-3">
        <div className="min-w-0"><p className="truncate font-semibold">{s.expense.title}</p><p className="text-xs text-slate-400">{s.expense.category} · {s.expense.date}</p></div>
        <p className={`text-xl font-bold ${tone}`}>{inr(s.amount)}</p>
      </div>
    ) : <p className="mt-2 text-sm text-slate-400">No data</p>}
  </div>
)

export default function Analytics({ stats, loading }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard loading={loading} icon={Wallet} label="Total Spending" value={inr(stats.total)} hint={`${stats.count} transactions`} />
        <StatCard loading={loading} icon={TrendingUp} label="Average Expense" value={inr(stats.average)} hint="Per transaction" />
        <StatCard loading={loading} icon={ArrowUpRight} label="Highest" value={inr(stats.highest.amount)} />
        <StatCard loading={loading} icon={ArrowDownRight} label="Lowest" value={inr(stats.lowest.amount)} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Category-wise spending" subtitle="Where your money goes"><CategoryChart data={stats.categories} /></ChartCard>
        <ChartCard title="Daily spending" subtitle="Total per day"><DailyChart data={stats.daily} /></ChartCard>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Extreme label="Highest expense" s={stats.highest} tone="text-rose-600" />
        <Extreme label="Lowest expense" s={stats.lowest} tone="text-emerald-600" />
      </div>
      <div className={`${card} p-5`}>
        <h3 className="mb-4 font-semibold">Category breakdown</h3>
        {!stats.categories.length && <p className="text-sm text-slate-400">No data yet</p>}
        <div className="space-y-4">
          {stats.categories.map((c) => {
            const pct = stats.total ? (c.value / stats.total) * 100 : 0
            return (
              <div key={c.name}>
                <div className="mb-1.5 flex justify-between text-sm"><span className="font-medium">{c.name}</span><span className="text-slate-500">{inr(c.value)} · {pct.toFixed(1)}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700" style={{ width: `${pct}%` }} /></div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
