import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiCode, FiLayout, FiSmartphone, FiZap, FiMonitor, FiPackage } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'
import Container from '../components/layout/Container'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: FiCode,
    title: 'Frontend Development',
    desc: 'Building high-performance React and Next.js applications with clean, maintainable code and modern architecture.',
    color: '#00FFD1',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: FiLayout,
    title: 'UI Implementation',
    desc: 'Pixel-perfect translation of Figma designs into responsive, interactive interfaces with smooth animations.',
    color: '#7B2FFF',
    tags: ['Figma', 'Tailwind', 'GSAP'],
  },
  {
    icon: FiSmartphone,
    title: 'Responsive Design',
    desc: 'Mobile-first, cross-browser compatible interfaces that look exceptional on every screen size and device.',
    color: '#FF3CAC',
    tags: ['Mobile-first', 'CSS Grid', 'Flexbox'],
  },
  {
    icon: FiZap,
    title: 'Performance Optimization',
    desc: 'Auditing and improving Core Web Vitals, bundle sizes, and load times for better user experience and SEO.',
    color: '#FFD700',
    tags: ['Lighthouse', 'Core Web Vitals', 'Webpack'],
  },
  {
    icon: FiMonitor,
    title: 'Landing Page Development',
    desc: 'Conversion-focused, visually stunning landing pages with compelling animations and smooth interactions.',
    color: '#00FFD1',
    tags: ['Conversion', 'Animation', 'SEO'],
  },
  {
    icon: FiPackage,
    title: 'Component Libraries',
    desc: 'Design systems and reusable component libraries that scale with your product and maintain consistency.',
    color: '#7B2FFF',
    tags: ['Storybook', 'Design Systems', 'React'],
  },
]

const Services = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.service-card')
    if (!cards) return

    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full bg-accent-cyan/4 blur-3xl" />
      </div>

      <Container>
        <div className="text-center mb-16">
          <SectionTitle
            label="Services"
            title={<>What I <span className="text-gradient-pink">Offer</span></>}
            subtitle="End-to-end frontend solutions tailored to your needs."
            align="center"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="service-card group glass-card rounded-2xl p-7 border border-white/5 hover:border-white/10 transition-all duration-400 hover:-translate-y-2 relative overflow-hidden cursor-default"
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse 80% 60% at 0% 100%, ${service.color}06, transparent)`,
                  }}
                />

                {/* Animated border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}15, transparent, transparent)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${service.color}12`,
                    border: `1px solid ${service.color}25`,
                    boxShadow: `0 0 0 0 ${service.color}30`,
                  }}
                >
                  <Icon size={20} style={{ color: service.color }} />
                </div>

                <h3 className="font-display font-bold text-text-primary text-lg mb-3">
                  {service.title}
                </h3>
                <p className="text-text-muted font-body text-sm leading-relaxed mb-5">
                  {service.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2 py-1 rounded-md"
                      style={{
                        backgroundColor: `${service.color}10`,
                        color: service.color,
                        border: `1px solid ${service.color}20`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Number */}
                <div className="absolute top-6 right-6 font-mono text-3xl font-bold text-white/[0.04] group-hover:text-white/[0.07] transition-colors duration-300">
                  0{i + 1}
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Services
