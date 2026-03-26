import clsx from 'clsx'

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-lg transition-all duration-300 relative overflow-hidden group cursor-none'

  const variants = {
    primary:
      'bg-accent-cyan text-bg-primary hover:bg-accent-cyan/90 hover:shadow-[0_0_30px_rgba(0,255,209,0.4)] active:scale-95',
    outline:
      'border border-accent-cyan/40 text-accent-cyan hover:bg-accent-cyan hover:text-bg-primary hover:border-transparent hover:shadow-[0_0_20px_rgba(0,255,209,0.3)]',
    ghost:
      'text-text-muted hover:text-text-primary border border-white/10 hover:border-white/20',
    pink:
      'bg-accent-pink text-white hover:bg-accent-pink/90 hover:shadow-[0_0_30px_rgba(255,60,172,0.4)] active:scale-95',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const classes = clsx(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
