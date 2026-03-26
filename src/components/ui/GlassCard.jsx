import clsx from 'clsx'

const GlassCard = ({ children, className = '', hover = true, glow = false }) => {
  return (
    <div
      className={clsx(
        'glass-card rounded-xl p-6 transition-all duration-300',
        hover && 'hover:border-white/10 hover:translate-y-[-4px]',
        glow && 'hover:shadow-[0_0_30px_rgba(0,255,209,0.1)] hover:border-accent-cyan/20',
        className
      )}
    >
      {children}
    </div>
  )
}

export default GlassCard
