export default function Tabs({ tabs, value, onChange, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl ${className}`}>
      {tabs.map((tab) => {
        const active = tab.value === value
        const Icon = tab.icon
        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              active ? 'bg-brand text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {Icon && <Icon className="w-3.5 h-3.5" />}
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
