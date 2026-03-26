import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi'
import { SiReact, SiTypescript, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiFigma } from 'react-icons/si'
import MagneticButton from '../components/ui/MagneticButton'
import Button from '../components/ui/Button'

const techIcons = [
  { Icon: SiReact, color: '#61DAFB', delay: 0, x: '75%', y: '20%', size: 36 },
  { Icon: SiTypescript, color: '#3178C6', delay: 0.5, x: '85%', y: '50%', size: 28 },
  { Icon: SiNextdotjs, color: '#FFFFFF', delay: 1, x: '70%', y: '75%', size: 32 },
  { Icon: SiTailwindcss, color: '#38BDF8', delay: 1.5, x: '88%', y: '30%', size: 26 },
  { Icon: SiNodedotjs, color: '#68A063', delay: 0.8, x: '65%', y: '45%', size: 30 },
  { Icon: SiFigma, color: '#F24E1E', delay: 1.2, x: '80%', y: '65%', size: 26 },
]

const roles = ['Frontend Developer', 'UI/UX Enthusiast', 'React Specialist', 'Creative Coder']

const ParticleCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const count = 80

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 255, 209, ${p.opacity})`
        ctx.fill()
      })

      // Draw connecting lines
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(0, 255, 209, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(draw)
    }

    draw()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-60" />
}

const Hero = () => {
  const heroRef = useRef(null)
  const headlineRef = useRef(null)
  const subRef = useRef(null)
  const buttonsRef = useRef(null)
  const socialsRef = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // GSAP entry animations
  useEffect(() => {
    const tl = gsap.timeline({ delay: 1 })

    tl.fromTo(headlineRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
    )
    .fromTo(subRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
      '-=0.7'
    )
    .fromTo(buttonsRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(socialsRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
  }, [])

  // Typing animation
  useEffect(() => {
    const currentRole = roles[roleIndex]
    const typingSpeed = isDeleting ? 50 : 80
    const pauseTime = isDeleting ? 0 : 2000

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), pauseTime)
        return
      }
      if (isDeleting && displayText === '') {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
        return
      }
      setDisplayText(
        isDeleting
          ? currentRole.slice(0, displayText.length - 1)
          : currentRole.slice(0, displayText.length + 1)
      )
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center gradient-mesh overflow-hidden"
    >
      {/* Particle background */}
      <ParticleCanvas />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent-cyan/5 blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-accent-purple/5 blur-3xl pointer-events-none animate-float-delayed" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,255,209,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,209,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">
          {/* Left content */}
          <div className="flex-1 max-w-2xl">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              <span className="text-accent-cyan text-xs font-mono">Available for work</span>
            </div>

            {/* Main headline */}
            <div ref={headlineRef} className="opacity-0">
              <h1 className="font-display font-extrabold text-5xl md:text-6xl xl:text-7xl text-text-primary leading-[1.05] tracking-tight">
                Crafting{' '}
                <span className="text-gradient-cyan">Modern</span>
                <br />
                Web{' '}
                <span className="relative">
                  Experiences
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 6C50 2 100 1 150 3.5C200 6 250 5.5 298 3"
                      stroke="url(#gradient)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="300" y2="0">
                        <stop stopColor="#00FFD1" />
                        <stop offset="1" stopColor="#7B2FFF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle with typing effect */}
            <div ref={subRef} className="mt-8 opacity-0">
              <p className="text-text-muted font-body text-lg md:text-xl leading-relaxed mb-3">
                Frontend Developer specializing in
              </p>
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl md:text-3xl font-bold text-text-primary">
                  {displayText}
                </span>
                <span className="w-0.5 h-8 bg-accent-cyan animate-cursor-blink" />
              </div>
              <p className="mt-4 text-text-muted font-body leading-relaxed max-w-lg">
                I build performant, accessible, and visually stunning web applications
                that delight users and drive results.
              </p>
            </div>

            {/* Buttons */}
            <div ref={buttonsRef} className="flex flex-wrap items-center gap-4 mt-10 opacity-0">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent-cyan text-bg-primary font-display font-bold text-sm hover:shadow-[0_0_30px_rgba(0,255,209,0.5)] transition-all duration-300 hover:scale-105"
                >
                  View Projects
                  <FiArrowDown size={16} className="rotate-[-45deg]" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="https://drive.google.com/file/d/1xlmmzVb-xBUcjwkyRRu-S5tCy4dmHEEM/view?usp=sharing"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 text-text-primary font-display font-semibold text-sm hover:border-accent-cyan/40 hover:text-accent-cyan transition-all duration-300"
                >
                  <FiDownload size={15} />
                  Download CV
                </a>
              </MagneticButton>
            </div>

            {/* Social links */}
            <div ref={socialsRef} className="flex items-center gap-4 mt-8 opacity-0">
              <span className="text-text-dim text-xs font-mono">FIND ME ON</span>
              <div className="w-12 h-px bg-text-dim" />
              {[
                { Icon: FiGithub, href: 'https://github.com/test000555786-droid', label: 'GitHub' },
                { Icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-accent-cyan transition-colors duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Right — floating tech icons visual */}
          <div className="relative hidden lg:flex items-center justify-center w-[420px] h-[420px]">
            {/* Central element */}
            <div className="relative w-52 h-52 rounded-3xl glass-card border border-accent-cyan/20 flex items-center justify-center animate-float shadow-[0_0_40px_rgba(0,255,209,0.1)]">
              <div className="text-center">
                <div className="font-mono text-accent-cyan text-3xl font-bold">{'<amn/>'}</div>
                <div className="text-text-dim text-xs font-mono mt-1">v2.0.26</div>
              </div>
              {/* Rotating ring */}
              <div className="absolute inset-[-12px] rounded-[2rem] border border-dashed border-accent-cyan/15 animate-spin-slow" />
            </div>

            {/* Floating tech icons */}
            {techIcons.map(({ Icon, color, delay, x, y, size }, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  left: x,
                  top: y,
                  transform: 'translate(-50%, -50%)',
                  animation: `float ${5 + i}s ease-in-out ${delay}s infinite`,
                }}
              >
                <div className="w-12 h-12 rounded-xl glass-card border border-white/10 flex items-center justify-center hover:border-white/25 transition-all duration-300 hover:scale-110">
                  <Icon size={size} color={color} />
                </div>
              </div>
            ))}

            {/* Orbital dots */}
            <div className="absolute inset-0 rounded-full border border-white/[0.03]">
              <div className="w-3 h-3 rounded-full bg-accent-cyan/40 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-text-dim text-xs font-mono">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-text-dim to-transparent" />
        </div>
      </div>
    </section>
  )
}

export default Hero
