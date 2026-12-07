export default function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div className={`bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center ${className}`}>
      {Icon && (
        <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center mx-auto text-brand mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-base font-black text-slate-900">{title}</h3>
      {description && (
        <p className="text-xs font-semibold text-slate-400 max-w-sm mx-auto mt-2 leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  )
}
