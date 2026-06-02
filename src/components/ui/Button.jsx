export default function Button({ 
  children, 
  variant = 'brand', 
  size = 'md', 
  className = '', 
  icon: Icon,
  ...props 
}) {
  // Définition des styles de base et des variantes conformes à Tailwind v4
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 cursor-pointer focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    brand: 'bg-brand hover:bg-brand-hover text-white shadow-sm shadow-brand/20',
    gold: 'bg-gold hover:bg-gold-light text-white shadow-sm shadow-gold/20',
    light: 'bg-brand-light text-brand hover:bg-brand/10',
    ghost: 'bg-transparent hover:bg-slate-100 text-slate-700',
    danger: 'bg-status-danger text-white hover:bg-status-danger/90',
    outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      {children}
    </button>
  );
}