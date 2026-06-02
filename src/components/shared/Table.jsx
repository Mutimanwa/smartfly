export default function Table({ headers = [], children, className = '' }) {
  return (
    <div className={`w-full overflow-hidden border border-slate-100 rounded-2xl bg-white shadow-sm shadow-slate-200/50 ${className}`}>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* En-tête du tableau */}
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100">
              {headers.map((header, index) => (
                <th 
                  key={index} 
                  className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          
          {/* Corps du tableau */}
          <tbody className="divide-y divide-slate-50 text-sm font-medium text-slate-700">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
}