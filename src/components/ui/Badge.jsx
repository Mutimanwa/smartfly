

export default function Badge({ variant = 'success', children, className = '' }) {
  const baseStyles = 'inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full uppercase tracking-wider';
  
  const variants = {
    // Statuts de réservation / vols
    success: 'bg-status-success/10 text-status-success',
    warning: 'bg-status-warning/10 text-status-warning',
    danger: 'bg-status-danger/10 text-status-danger',
    info: 'bg-brand-light text-brand',
    
    // Rangs de fidélité clients
    vip: 'bg-purple-100 text-purple-700 border border-purple-200',
    gold: 'bg-amber-50 text-amber-700 border border-amber-200',
    silver: 'bg-slate-100 text-slate-600 border border-slate-200',
    bronze: 'bg-orange-50 text-orange-700 border border-orange-200'
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}