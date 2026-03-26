import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiBriefcase, FiBook, FiStar, FiCode, FiAward } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'
import Container from '../components/layout/Container'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    type: 'work',
    icon: FiBriefcase,
    period: '2026',
    role: 'Senior Frontend Developer',
    company: 'TechVentures Studio',
    location: 'Remote',
    desc: 'Lead frontend development for 3 concurrent client projects. Architected a shared component library that reduced development time by 40%. Mentored 2 junior developers.',
    tech: ['React', 'Next.js', 'TypeScript', 'GraphQL'],
    color: '#00FFD1',
    highlight: true,
  },
  {
    type: 'work',
    icon: FiBriefcase,
    period: '2025',
    role: 'Frontend Developer',
    company: 'Freelance',
    location: 'Remote',
    desc: 'Delivered 12+ projects for clients across SaaS, e-commerce, and agency verticals. Specialized in performance optimization and motion design.',
    tech: ['React', 'Tailwind', 'GSAP', 'Framer Motion'],
    color: '#7B2FFF',
    highlight: false,
  },
  {
    type: 'work',
    icon: FiCode,
    period: '2025',
    role: 'Frontend Intern',
    company: 'Pixel Labs Agency',
    location: 'San Francisco, CA',
    desc: 'Contributed to 5 client websites. Built reusable React components, implemented animations, and improved site performance scores by an average of 25 points.',
    tech: ['React', 'JavaScript', 'CSS3', 'Figma'],
    color: '#FF3CAC',
    highlight: false,
  },
  {
    type: 'education',
    icon: FiBook,
    period: '2024',
    role: 'Self-Taught Developer',
    company: 'Online Courses & Projects',
    location: 'Worldwide',
    desc: 'Completed 500+ hours of structured learning through freeCodeCamp, The Odin Project, and Udemy. Built 20+ personal projects to apply concepts.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    color: '#FFD700',
    highlight: false,
  },
  {
    type: 'achievement',
    icon: FiAward,
    period: '2024',
    role: 'Open Source Contribution',
    company: 'Various Projects',
    location: 'GitHub',
    desc: 'Contributed to React ecosystem open source projects. Merged 8 pull requests to popular component libraries and developer tools.',
    tech: ['React', 'TypeScript', 'Testing'],
    color: '#00FFD1',
    highlight: false,
  },
]

const TimelineItem = ({ exp, index, isLeft }) => {
  const itemRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      itemRef.current,
      { x: isLeft ? -50 : 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: index * 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: itemRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [index, isLeft])

  const Icon = exp.icon

  return (
    <div
      ref={itemRef}
      className={`relative flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col gap-0 md:gap-12`}
    >
      {/* Card */}
      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0 pb-10`}>
        <div
          className={`glass-card rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
            exp.highlight
              ? 'border-accent-cyan/25 hover:border-accent-cyan/40'
              : 'border-white/5 hover:border-white/10'
          }`}
        >
          {exp.highlight && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-mono mb-3">
              <FiStar size={10} />
              Current Role
            </div>
          )}

          <div className={`flex items-start gap-3 mb-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${exp.color}15`, border: `1px solid ${exp.color}30` }}
            >
              <Icon size={15} style={{ color: exp.color }} />
            </div>
            <div className={isLeft ? 'md:text-right' : 'text-left'}>
              <h3 className="font-display font-bold text-text-primary text-base leading-tight">
                {exp.role}
              </h3>
              <p style={{ color: exp.color }} className="text-sm font-medium font-body">
                {exp.company}
              </p>
            </div>
          </div>

          <p className="text-text-muted font-body text-sm leading-relaxed mb-4">{exp.desc}</p>

          <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : ''}`}>
            {exp.tech.map((t) => (
              <span
                key={t}
                className="text-xs font-mono px-2 py-0.5 rounded"
                style={{
                  backgroundColor: `${exp.color}10`,
                  color: exp.color,
                  border: `1px solid ${exp.color}20`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Center dot & period */}
      <div className="absolute left-0 top-5 md:left-1/2 md:-translate-x-1/2 flex flex-col items-center">
        <div
          className="w-4 h-4 rounded-full ring-4 ring-bg-primary z-10 flex-shrink-0"
          style={{ backgroundColor: exp.color }}
        />
        <div className="mt-2 text-text-dim text-xs font-mono whitespace-nowrap hidden md:block">
          {exp.period}
        </div>
      </div>

      {/* Empty side */}
      <div className="hidden md:block flex-1" />
    </div>
  )
}

const Experience = () => {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0, transformOrigin: 'top center' },
      {
        scaleY: 1,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 80%',
          scrub: 1,
        },
      }
    )
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-1/4 w-96 h-96 rounded-full bg-accent-purple/4 blur-3xl" />
      </div>

      <Container>
        <div className="text-center mb-16">
          <SectionTitle
            label="Experience"
            title={<>My <span className="text-gradient-cyan">Journey</span></>}
            subtitle="From curious beginner to building production apps for real clients."
            align="center"
          />
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            ref={lineRef}
            className="absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/60 via-accent-purple/40 to-accent-pink/20 timeline-line"
          />

          <div className="space-y-4">
            {experiences.map((exp, i) => (
              <TimelineItem key={i} exp={exp} index={i} isLeft={i % 2 === 0} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Experience
