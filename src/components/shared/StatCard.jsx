import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import Card from '../ui/Card'

const TRENDS = {
  up: { Icon: TrendingUp, className: 'text-status-success' },
  down: { Icon: TrendingDown, className: 'text-status-danger' },
  none: { Icon: Minus, className: 'text-slate-400' },
}

// Variante inversée : carte pleine couleur, trend clair (maquette, 1er KPI)
const TRENDS_INVERTED = {
  up: { Icon: TrendingUp, className: 'text-emerald-300' },
  down: { Icon: TrendingDown, className: 'text-rose-200' },
  none: { Icon: Minus, className: 'text-white/70' },
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendDirection = 'none',
  iconBg,
  description,
  className = '',
  variant = 'default',
}) {
  const isBrand = variant === 'brand'
  const trendStyle = (isBrand ? TRENDS_INVERTED : TRENDS)[trendDirection] || TRENDS.none
  const TrendIcon = trendStyle.Icon

  return (
    <Card
      className={`p-5 flex flex-col justify-between min-h-[140px] relative overflow-hidden ${
        isBrand ? 'bg-brand border-brand text-white shadow-md shadow-brand/20' : ''
      } ${className}`}
    >
      {isBrand && (
        <Icon
          className="absolute -right-3 -bottom-3 w-24 h-24 text-white/10"
          strokeWidth={1.2}
          aria-hidden="true"
        />
      )}

      <div className="relative flex items-start justify-between">
        {Icon && (
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              isBrand ? 'bg-white/15 text-white' : iconBg || 'bg-brand-light text-brand'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
        {trend && (
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg ${
              isBrand ? 'bg-white/15' : 'bg-slate-50'
            } ${trendStyle.className}`}
          >
            <TrendIcon className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>

      <div className="relative mt-4">
        <p
          className={`text-[11px] font-bold uppercase tracking-wider ${
            isBrand ? 'text-white/75' : 'text-slate-400'
          }`}
        >
          {title}
        </p>
        <p
          className={`text-2xl font-black tracking-tight mt-0.5 ${
            isBrand ? 'text-white' : 'text-slate-900'
          }`}
        >
          {value}
        </p>
        {description && (
          <p className={`text-[11px] font-semibold mt-1 ${isBrand ? 'text-white/75' : 'text-slate-400'}`}>
            {description}
          </p>
        )}
      </div>
    </Card>
  )
}
