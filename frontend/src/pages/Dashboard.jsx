import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight, Plus } from 'lucide-react'
import StatCard from '../components/StatCard'
import ExpenseTable from '../components/ExpenseTable'
import { ChartCard, CategoryChart, DailyChart } from '../components/Charts'
import { inr, parseDMY } from '../utils'

export default function Dashboard({ stats, expenses, loading, onAdd, goExpenses }) {
  const recent = [...expenses].sort((a, b) => parseDMY(b.date) - parseDMY(a.date) || b.id - a.id).slice(0, 5)
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard loading={loading} icon={Wallet} label="Total Expenses" value={inr(stats.total)} hint={`${stats.count} transactions`} />
        <StatCard loading={loading} icon={TrendingUp} label="Average Expense" value={inr(stats.average)} hint="Per transaction" />
        <StatCard loading={loading} icon={ArrowUpRight} label="Highest Expense" value={inr(stats.highest.amount)} hint={stats.highest.expense?.title} />
        <StatCard loading={loading} icon={ArrowDownRight} label="Lowest Expense" value={inr(stats.lowest.amount)} hint={stats.lowest.expense?.title} />
      </div>
      <div className="grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-2"><ChartCard title="Spending by category" subtitle="Share of total spend"><CategoryChart data={stats.categories} /></ChartCard></div>
        <div className="xl:col-span-3"><ChartCard title="Daily expense analysis" subtitle="Total spent per day"><DailyChart data={stats.daily} /></ChartCard></div>
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Recent expenses</h2>
          <div className="flex gap-2">
            <button onClick={goExpenses} className="rounded-lg px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50">View all</button>
            <button onClick={onAdd} className="flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-100"><Plus size={15} />Add</button>
          </div>
        </div>
        <ExpenseTable compact expenses={recent} loading={loading} />
      </section>
    </div>
  )
}
