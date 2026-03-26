import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiDownload, FiExternalLink } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'
import Container from '../components/layout/Container'
import MagneticButton from '../components/ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

const timeline = [
  { year: '2020', title: 'Started Coding', desc: 'Fell in love with HTML/CSS and built my first websites', color: '#00FFD1' },
  { year: '2021', title: 'JavaScript Mastery', desc: 'Dove deep into JS, ES6+, and async programming', color: '#7B2FFF' },
  { year: '2022', title: 'React & Ecosystem', desc: 'Mastered React, Next.js, and the modern frontend stack', color: '#FF3CAC' },
  { year: '2023', title: 'First Freelance Projects', desc: 'Landed first clients and delivered production apps', color: '#FFD700' },
  { year: '2024+', title: 'Going Full Stack', desc: 'Expanding into backend, APIs, and full-stack solutions', color: '#00FFD1' },
]

const About = () => {
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const timelineRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      leftRef.current,
      { x: -60, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: leftRef.current, start: 'top 80%', toggleActions: 'play none none none' },
      }
    )

    gsap.fromTo(
      rightRef.current,
      { x: 60, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: rightRef.current, start: 'top 80%', toggleActions: 'play none none none' },
      }
    )

    const items = timelineRef.current?.querySelectorAll('.timeline-item')
    if (items) {
      gsap.fromTo(
        items,
        { x: -30, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: timelineRef.current, start: 'top 75%', toggleActions: 'play none none none' },
        }
      )
    }
  }, [])

  return (
    <section id="about" className="py-28 relative">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Avatar visual */}
          <div ref={leftRef} className="relative opacity-0">
            {/* Main image placeholder */}
            <div className="relative mx-auto lg:mx-0 w-80 h-96 max-w-full">
              {/* Card bg */}
              <div className="absolute inset-0 rounded-3xl glass-card border border-white/10 overflow-hidden">
                {/* Gradient avatar */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 via-accent-purple/10 to-accent-pink/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Code/dev illustration */}
                  <div className="text-center">
                    <div className="w-28 h-28 rounded-full mx-auto mb-4 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30 border-2 border-accent-cyan/40 flex items-center justify-center text-4xl">
                      👨‍💻
                    </div>
                    <div className="font-display font-bold text-text-primary text-xl">amn</div>
                    <div className="text-accent-cyan text-sm font-mono mt-1">Frontend Developer</div>
                  </div>
                </div>

                {/* Code snippet overlay */}
                <div className="absolute bottom-6 left-6 right-6 glass-card rounded-xl p-3 border border-white/10">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-500/70" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
                    <div className="w-2 h-2 rounded-full bg-green-500/70" />
                  </div>
                  <code className="text-xs font-mono text-text-muted leading-relaxed">
                    <span className="text-accent-pink">const</span>{' '}
                    <span className="text-accent-cyan">developer</span>{' '}
                    <span className="text-white">=</span>{' '}
                    {'{'}<br />
                    &nbsp;&nbsp;<span className="text-yellow-300">passion</span>: <span className="text-green-400">"∞"</span><br />
                    {'}'}<span className="text-white">;</span>
                  </code>
                </div>
              </div>

              {/* Decorative frame */}
              <div className="absolute -inset-3 rounded-3xl border border-accent-cyan/10" />
              <div className="absolute -inset-6 rounded-3xl border border-accent-cyan/5" />

              {/* Float badge */}
              <div className="absolute -top-4 -right-4 glass-card rounded-2xl p-3 border border-white/10 animate-float-delayed">
                <div className="text-2xl">⚡</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl p-3 border border-white/10 animate-float">
                <div className="text-2xl">🎨</div>
              </div>
            </div>
          </div>

          {/* Right — Text content */}
          <div ref={rightRef} className="opacity-0">
            <SectionTitle
              label="About Me"
              title={<>Passionate about<br /><span className="text-gradient-cyan">beautiful code</span></>}
              className="mb-8"
            />

            <div className="space-y-4 text-text-muted font-body leading-relaxed text-[15px]">
              <p>
                I'm a frontend developer with a deep passion for crafting exceptional digital experiences.
                I believe great code is like great design — elegant, purposeful, and delightful to use.
              </p>
              <p>
                My philosophy centers around three principles:{' '}
                <span className="text-accent-cyan font-medium">performance</span> that respects users' time,{' '}
                <span className="text-accent-pink font-medium">accessibility</span> that includes everyone, and{' '}
                <span className="text-text-primary font-medium">aesthetics</span> that create emotional connection.
              </p>
              <p>
                When I'm not coding, I'm studying design systems, exploring new animation techniques,
                or contributing to open-source projects.
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-display font-semibold text-sm hover:bg-accent-cyan hover:text-bg-primary transition-all duration-300"
                >
                  <FiExternalLink size={14} />
                  Work Together
                </a>
              </MagneticButton>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-text-muted font-display font-semibold text-sm hover:border-white/20 hover:text-text-primary transition-all duration-300"
              >
                <FiDownload size={14} />
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Learning timeline */}
        <div className="mt-24">
          <h3 className="font-display font-bold text-2xl text-text-primary mb-12 text-center">
            My <span className="text-gradient-cyan">Journey</span>
          </h3>
          <div ref={timelineRef} className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/50 via-accent-purple/30 to-transparent" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`timeline-item relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 pl-12 md:pl-0 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="glass-card rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all duration-300 inline-block w-full md:max-w-xs">
                      <span
                        className="text-xs font-mono font-bold"
                        style={{ color: item.color }}
                      >
                        {item.year}
                      </span>
                      <h4 className="font-display font-bold text-text-primary mt-1">{item.title}</h4>
                      <p className="text-text-muted text-sm mt-1 font-body leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-4 md:left-1/2 top-5 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div
                      className="w-3 h-3 rounded-full ring-4 ring-bg-primary"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>

                  {/* Empty flex side for layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
