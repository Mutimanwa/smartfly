import { ChevronDown } from 'lucide-react'

export default function Select({ label, id, className = '', children, ...props }) {
  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-bold text-slate-600 tracking-wide">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold rounded-xl py-3 pl-4 pr-10 focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand/10 focus:outline-none transition-all cursor-pointer"
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      </div>
    </div>
  )
}
