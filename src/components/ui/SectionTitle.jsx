import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SectionTitle = ({ label, title, subtitle, align = 'left', className = '' }) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.children
    gsap.fromTo(
      children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  return (
    <div
      ref={ref}
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {label && (
        <span className="inline-flex items-center gap-2 text-accent-cyan text-xs font-mono font-medium uppercase tracking-widest mb-4">
          <span className="w-8 h-px bg-accent-cyan" />
          {label}
          <span className="w-8 h-px bg-accent-cyan" />
        </span>
      )}
      <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-text-primary leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-text-muted font-body text-base md:text-lg leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
