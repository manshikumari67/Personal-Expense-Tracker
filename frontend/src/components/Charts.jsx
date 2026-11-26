import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { card, inr } from '../utils'

const COLORS = ['#6366f1', '#8b5cf6', '#3b82f6', '#a78bfa', '#60a5fa', '#818cf8', '#c4b5fd', '#93c5fd']
const Empty = () => <div className="grid h-full place-items-center text-sm text-slate-400">No data to display yet</div>

export function ChartCard({ title, subtitle, children }) {
  return (
    <div className={`${card} fade-up p-5`}>
      <h3 className="font-semibold">{title}</h3>
      <p className="mb-3 text-xs text-slate-400">{subtitle}</p>
      <div className="h-72">{children}</div>
    </div>
  )
}

export function CategoryChart({ data }) {
  if (!data.length) return <Empty />
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="85%" paddingAngle={3} stroke="none">
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip formatter={(v) => inr(v)} />
        <Legend iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function DailyChart({ data }) {
  if (!data.length) return <Empty />
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}`} />
        <Tooltip formatter={(v) => [inr(v), 'Spent']} cursor={{ fill: '#eef2ff' }} />
        <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={40} />
      </BarChart>
    </ResponsiveContainer>
  )
}
