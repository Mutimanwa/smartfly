import Card from '../ui/Card';

export default function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendType = 'up', // 'up' (vert), 'down' (rouge), 'neutral' (slate)
  description,
  className = '' 
}) {
  const trendColors = {
    up: 'text-status-success bg-status-success/10',
    down: 'text-status-danger bg-status-danger/10',
    neutral: 'text-slate-500 bg-slate-100'
  };

  return (
    <Card className={`p-6 flex flex-col justify-between ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-slate-400 tracking-wide">
          {title}
        </span>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600 border border-slate-100">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-black text-slate-900 tracking-tight">
          {value}
        </span>
        {trend && (
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${trendColors[trendType]}`}>
            {trendType === 'up' && '↑'}
            {trendType === 'down' && '↓'}
            {trend}
          </span>
        )}
      </div>

      {description && (
        <p className="text-xs font-medium text-slate-400 mt-2">
          {description}
        </p>
      )}
    </Card>
  );
}