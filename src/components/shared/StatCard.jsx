import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import Card from '../ui/Card'

const TRENDS = {
  up: { Icon: TrendingUp, className: 'text-status-success' },
  down: { Icon: TrendingDown, className: 'text-status-danger' },
  none: { Icon: Minus, className: 'text-slate-400' },
}

export default function StatCard({ title, value, icon: Icon, trend, trendDirection = 'none', iconBg, description, className = '' }) {
  const trendStyle = TRENDS[trendDirection] || TRENDS.none
  const TrendIcon = trendStyle.Icon

  return (
    <Card className={`p-5 flex flex-col justify-between min-h-[132px] ${className}`}>
      <div className="flex items-start justify-between">
        {Icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg || 'bg-brand-light text-brand'}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
        {trend && (
          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg bg-slate-50 ${trendStyle.className}`}>
            <TrendIcon className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>

      <div className="mt-4">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">{value}</p>
        {description && <p className="text-[11px] font-semibold text-slate-400 mt-1">{description}</p>}
      </div>
    </Card>
  )
}
