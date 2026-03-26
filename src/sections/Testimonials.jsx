import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'
import Container from '../components/layout/Container'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Product Manager',
    company: 'TechVentures Inc.',
    avatar: 'SC',
    avatarColor: '#00FFD1',
    text: "amn transformed our product dashboard from a cluttered mess into a beautiful, intuitive interface. The attention to detail and performance improvements exceeded all expectations. Our user satisfaction scores jumped 40%.",
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    role: 'CTO',
    company: 'StartupFlow',
    avatar: 'MR',
    avatarColor: '#FF3CAC',
    text: "Working with amn was a game-changer for our startup. The landing page they built drove a 60% increase in conversions. The animations and polish gave us a credibility boost we desperately needed for our Series A pitch.",
  },
  {
    id: 3,
    name: 'Emma Zhao',
    role: 'Design Lead',
    company: 'Pixel Agency',
    avatar: 'EZ',
    avatarColor: '#7B2FFF',
    text: "amn is that rare developer who truly understands design. They didn't just implement our Figma mockups — they elevated them. Micro-interactions and transitions that we hadn't even considered made the final product shine.",
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'Founder',
    company: 'E-Comm Pro',
    avatar: 'JW',
    avatarColor: '#FFD700',
    text: "The e-commerce platform amn built for us performs flawlessly. Load times are under 1 second, mobile experience is perfect, and the admin dashboard is so clean our non-technical team loves using it daily.",
  },
]

const StarRating = () => (
  <div className="flex gap-1 mb-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FFD700">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
)

const Testimonials = () => {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const cardRef = useRef(null)
  const sectionRef = useRef(null)
  const autoRef = useRef(null)

  const navigate = (dir) => {
    if (isAnimating) return
    setIsAnimating(true)

    gsap.to(cardRef.current, {
      x: dir === 'next' ? -40 : 40,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        setCurrent((prev) =>
          dir === 'next'
            ? (prev + 1) % testimonials.length
            : (prev - 1 + testimonials.length) % testimonials.length
        )
        gsap.fromTo(
          cardRef.current,
          { x: dir === 'next' ? 40 : -40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.4, ease: 'power2.out',
            onComplete: () => setIsAnimating(false),
          }
        )
      },
    })
  }

  // Auto-slide
  useEffect(() => {
    autoRef.current = setInterval(() => navigate('next'), 5000)
    return () => clearInterval(autoRef.current)
  }, [current])

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  const t = testimonials[current]

  return (
    <section id="testimonials" ref={sectionRef} className="py-28 relative opacity-0">
      <Container size="small">
        <div className="text-center mb-12">
          <SectionTitle
            label="Testimonials"
            title={<>What Clients <span className="text-gradient-cyan">Say</span></>}
            align="center"
          />
        </div>

        <div className="relative">
          {/* Main card */}
          <div
            ref={cardRef}
            className="glass-card rounded-3xl p-8 md:p-12 border border-white/8 text-center relative overflow-hidden"
          >
            {/* Background quote mark */}
            <div className="absolute top-6 left-8 text-8xl font-display text-accent-cyan/5 leading-none select-none">
              "
            </div>

            <StarRating />

            <blockquote className="font-body text-text-muted text-lg leading-relaxed mb-8 max-w-2xl mx-auto italic">
              "{t.text}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-sm"
                style={{
                  backgroundColor: `${t.avatarColor}20`,
                  border: `2px solid ${t.avatarColor}40`,
                  color: t.avatarColor,
                }}
              >
                {t.avatar}
              </div>
              <div className="text-left">
                <p className="font-display font-bold text-text-primary">{t.name}</p>
                <p className="text-text-dim text-sm font-body">{t.role} @ {t.company}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => navigate('prev')}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300"
            >
              <FiChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (!isAnimating) {
                      const dir = i > current ? 'next' : 'prev'
                      setCurrent(i)
                    }
                  }}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? '24px' : '6px',
                    backgroundColor: i === current ? '#00FFD1' : 'rgba(255,255,255,0.15)',
                  }}
                />
              ))}
            </div>

            <button
              onClick={() => navigate('next')}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
