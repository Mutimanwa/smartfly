import { ChevronRight } from 'lucide-react'

export default function PageHeader({ title, subtitle, breadcrumb = [], actions }) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        {breadcrumb.length > 0 && (
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 mb-1">
            {breadcrumb.map((item, index) => (
              <span key={item} className="flex items-center gap-1.5">
                {index === breadcrumb.length - 1 ? (
                  <span className="text-brand">{item}</span>
                ) : (
                  <>
                    <span>{item}</span>
                    <ChevronRight className="w-3 h-3" />
                  </>
                )}
              </span>
            ))}
          </div>
        )}
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-xs font-semibold text-slate-400 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  )
}
