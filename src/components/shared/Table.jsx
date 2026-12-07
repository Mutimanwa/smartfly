import { Inbox } from 'lucide-react'

export default function Table({ headers = [], children, empty, emptyLabel = 'Aucune donnée', className = '' }) {
  return (
    <div className={`w-full overflow-hidden border border-slate-200/70 rounded-2xl bg-white shadow-sm ${className}`}>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100">
              {headers.map((header, index) => (
                <th
                  key={index}
                  className="px-6 py-4 text-[11px] font-black uppercase tracking-wider text-slate-400"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-sm font-medium text-slate-700">
            {empty ? (
              <tr>
                <td colSpan={headers.length} className="px-6 py-14 text-center">
                  <Inbox className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <span className="text-xs font-bold text-slate-400">{emptyLabel}</span>
                </td>
              </tr>
            ) : (
              children
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
