import { CircleCheck, Clock, CircleX, Info, Crown } from 'lucide-react'

const ICONS = {
  success: CircleCheck,
  warning: Clock,
  danger: CircleX,
  info: Info,
  gold: Crown,
}

export default function Badge({ variant = 'info', children, className = '', showIcon = true }) {
  const baseStyles =
    'inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider'

  const variants = {
    success: 'bg-status-success/10 text-status-success',
    warning: 'bg-status-pending-bg text-status-pending-fg',
    danger: 'bg-status-danger/10 text-status-danger',
    info: 'bg-brand-light text-brand',
    neutral: 'bg-slate-100 text-slate-600',
    gold: 'bg-amber-50 text-amber-700 border border-amber-200',
    navy: 'bg-navy text-white',
  }

  const Icon = ICONS[variant]

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.info} ${className}`}>
      {showIcon && Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  )
}
