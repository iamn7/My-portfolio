import { useRef, useEffect, useState } from 'react'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { FiCode, FiLayers, FiClock, FiSmile } from 'react-icons/fi'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Container from '../components/layout/Container'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { icon: FiCode, value: 48, suffix: '+', label: 'Projects Completed', color: '#00FFD1' },
  { icon: FiLayers, value: 20, suffix: '+', label: 'Technologies Mastered', color: '#7B2FFF' },
  { icon: FiClock, value: 4, suffix: '+', label: 'Years Experience', color: '#FF3CAC' },
  { icon: FiSmile, value: 35, suffix: '+', label: 'Happy Clients', color: '#FFD700' },
]

const StatCard = ({ icon: Icon, value, suffix, label, color, index }) => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <div
      ref={ref}
      data-animate="scale-in"
      data-delay={index * 0.1}
      className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 hover:border-white/10 transition-all duration-400 group hover:-translate-y-1 relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${color}08, transparent)`,
        }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 border"
        style={{
          backgroundColor: `${color}12`,
          borderColor: `${color}25`,
        }}
      >
        <Icon size={22} style={{ color }} />
      </div>

      {/* Number */}
      <div className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mb-2">
        {inView ? (
          <CountUp end={value} duration={2.5} delay={index * 0.15} />
        ) : (
          '0'
        )}
        <span style={{ color }}>{suffix}</span>
      </div>

      {/* Label */}
      <p className="text-text-muted font-body text-sm">{label}</p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </div>
  )
}

const Stats = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('[data-animate="scale-in"]')
    if (!cards) return

    gsap.fromTo(
      cards,
      { y: 40, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  return (
    <section id="stats" ref={sectionRef} className="py-24 relative">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent" />

      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Stats
