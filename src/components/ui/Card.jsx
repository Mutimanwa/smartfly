

export default function Card({
  children,
  variant = 'white',
  hoverable = false,
  className = '',
  ...props
}) {
  // Styles de structure de base
  const baseStyles = 'rounded-2xl overflow-hidden transition-all duration-300 border';

  // Variantes de design adaptées à Tailwind v4
  const variants = {
    white: 'bg-white border-slate-100 shadow-sm shadow-slate-200/50 text-slate-900',
    navy: 'bg-navy border-slate-800 shadow-xl text-white',
    outline: 'border-slate-200 bg-transparent text-slate-900',
    flat: 'bg-slate-50 border-transparent text-slate-900'
  };

  // Effet d'élévation fluide au survol (utilisé pour les listes cliquables)
  const hoverStyles = hoverable
    ? 'hover:shadow-md hover:border-slate-200/80 hover:-translate-y-1 cursor-pointer'
    : '';

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}