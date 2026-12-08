export default function Card({
  children,
  variant = 'white',
  hoverable = false,
  className = '',
  ...props
}) {
  const baseStyles = 'rounded-2xl overflow-hidden transition-all duration-300 border'

  const variants = {
    white: 'bg-white border-slate-200/70 shadow-sm text-slate-900',
    navy: 'bg-navy border-slate-800 shadow-xl text-white',
    outline: 'border-slate-200 bg-transparent text-slate-900',
    flat: 'bg-slate-50 border-slate-200/60 text-slate-900',
  }

  const hoverStyles = hoverable
    ? 'hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
    : ''

  return (
    <div className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${className}`} {...props}>
      {children}
    </div>
  )
}
