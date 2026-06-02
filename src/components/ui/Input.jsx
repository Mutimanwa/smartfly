

export default function Input({
  label,
  error,
  icon: Icon,
  className = '',
  id,
  ...props
}) {
  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-slate-700 tracking-wide">
          {label}
        </label>
      )}
      
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 text-slate-400 pointer-events-none">
            <Icon className="w-5 h-5" />
          </div>
        )}
        
        <input
          id={id}
          className={`w-full bg-slate-50 text-slate-900 placeholder-slate-400 text-sm rounded-xl border border-slate-200 py-3 px-4 transition-all duration-200
            focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand/10 focus:outline-none
            ${Icon ? 'pl-11' : ''} 
            ${error ? 'border-status-danger focus:border-status-danger focus:ring-status-danger/10' : ''}
          `}
          {...props}
        />
      </div>
      
      {error && (
        <span className="text-xs font-medium text-status-danger mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
}