import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiExternalLink, FiX, FiCode } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'
import Container from '../components/layout/Container'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'ERG fitness',
    desc: 'ERG Fitness is a modern fitness platform focused on strength, performance, and consistency. It offers structured workouts, training programs, and a seamless user experience to help you achieve your fitness goals and push beyond your limits.',
    longDesc: 'Built from scratch with React, TypeScript, and Recharts. Features real-time WebSocket data, custom chart components, role-based access control, and a fully customizable widget system. Achieved 97 Lighthouse performance score.',
    image: "/public/ERG fitness.webp",
    gradient: 'from-cyan-500/20 to-purple-500/20',
    accentColor: '#00FFD1',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets'],
    github: 'https://github.com/test000555786-droid',
    live: 'https://erg-fitness.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    title: 'Train 2 Infinity',
    desc: 'Train 2 Infinity is a modern gym website focused on strength, performance, and helping you push beyond your limits.',
    longDesc: 'A complete gym website with server-side rendering, Stripe checkout, inventory management, and an admin dashboard. Optimized performance with faster load times using image optimization and code splitting.',
    image: null,
    gradient: 'from-pink-500/20 to-orange-500/20',
    accentColor: '#FF3CAC',
    tech: ['Next.js', 'Stripe', 'Prisma', 'Tailwind', 'Vercel'],
    github: 'https://github.com/test000555786-droid',
    live: 'https://train2infinity.vercel.app/',
    featured: true,
  },
  {
    id: 3,
    title: 'True Friend AI',
    desc: 'True Friend AI is an intelligent companion designed to help students improve in their weak subjects through personalized guidance, smart explanations, and continuous support',
    longDesc: 'Developed a fully accessible, themeable AI companion using GrocAPI, featuring smart subject assistance, personalized guidance, and a clean, scalable interface. Designed for real-time support to help students improve in their weak areas.',
    image: null,
    gradient: 'from-violet-500/20 to-cyan-500/20',
    accentColor: '#7B2FFF',
    tech: ['React', 'Storybook', 'Radix UI', 'CSS Variables'],
    github: 'https://github.com/test000555786-droid',
    live: 'https://true-friend-ai-new.vercel.app/',
    featured: false,
  },
  {
    id: 4,
    title: 'Gaadiyaan',
    desc: 'Gaadiyaan is a modern vehicle booking platform for searching, comparing, and booking rides with a simple and user-friendly experience',
    longDesc: 'Gaadiyaan is a modern vehicle booking platform that allows users to easily search, compare, and book rides with transparent pricing and a user-friendly interface. It focuses on convenience, reliability, and a seamless digital experience for everyday travel needs',
    image: null,
    gradient: 'from-amber-500/20 to-red-500/20',
    accentColor: '#FFD700',
    tech: ['React', 'OpenAI API', 'Tailwind', 'Zustand'],
    github: 'https://github.com/test000555786-droid',
    live: 'https://gaadiyaan-new.vercel.app/',
    featured: false,
  },
  {
    id: 5,
    title: 'Pulse Fitness App',
    desc: 'A workout tracking PWA with offline support, progress charts, and personalized training programs.',
    longDesc: 'Progressive Web App with full offline functionality, IndexedDB for local storage, workout tracking with progressive overload calculations, and beautiful progress visualizations.',
    image: null,
    gradient: 'from-green-500/20 to-teal-500/20',
    accentColor: '#00FFD1',
    tech: ['React', 'PWA', 'IndexedDB', 'Chart.js'],
    github: 'https://github.com/test000555786-droid',
    live: 'https://example.com',
    featured: false,
  },
  {
    id: 6,
    title: 'Nexus Blog Platform',
    desc: 'A developer-focused blogging platform with MDX support, syntax highlighting, and SEO optimization.',
    longDesc: 'Built with Next.js 14, featuring MDX content, advanced SEO, RSS feeds, newsletter integration, and a custom CMS. Achieved perfect Lighthouse score across all metrics.',
    image: null,
    gradient: 'from-blue-500/20 to-indigo-500/20',
    accentColor: '#3178C6',
    tech: ['Next.js 14', 'MDX', 'TypeScript', 'Contentlayer'],
    github: 'https://github.com/test000555786-droid',
    live: 'https://example.com',
    featured: false,
  },
]

const ProjectModal = ({ project, onClose }) => {
  const modalRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      modalRef.current,
      { scale: 0.92, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.4)' }
    )

    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-bg-primary/90 backdrop-blur-md" onClick={onClose} />
      <div
        ref={modalRef}
        className="relative glass-card rounded-3xl border border-white/10 w-full max-w-2xl overflow-hidden"
      >
        {/* Header gradient */}
        <div
          className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
        >
          <div className="w-16 h-16 rounded-2xl glass-card border border-white/20 flex items-center justify-center">
            <FiCode size={28} style={{ color: project.accentColor }} />
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-display font-bold text-2xl text-text-primary">{project.title}</h3>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-text-muted hover:text-text-primary hover:border-white/20 transition-all"
            >
              <FiX size={16} />
            </button>
          </div>

          <p className="text-text-muted font-body leading-relaxed mb-6">{project.longDesc}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs font-mono px-3 py-1.5 rounded-lg"
                style={{
                  backgroundColor: `${project.accentColor}12`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}25`,
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-display font-semibold text-sm bg-accent-cyan text-bg-primary hover:bg-accent-cyan/90 transition-all duration-300"
            >
              <FiExternalLink size={14} />
              Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-display font-semibold text-sm border border-white/10 text-text-muted hover:text-text-primary hover:border-white/20 transition-all duration-300"
            >
              <FiGithub size={14} />
              Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

const ProjectCard = ({ project, onOpen }) => {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(cardRef.current, {
      rotateY: x * 8,
      rotateX: -y * 8,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    })
  }

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)',
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpen(project)}
      className="group glass-card rounded-2xl border border-white/5 overflow-hidden cursor-pointer hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Project image / gradient */}
      <div
        className={`h-44 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center overflow-hidden`}
      >
        <div className="w-14 h-14 rounded-2xl glass-card border border-white/20 flex items-center justify-center">
          <FiCode size={24} style={{ color: project.accentColor }} />
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span
            className="font-display font-bold text-sm px-4 py-2 rounded-lg"
            style={{
              backgroundColor: `${project.accentColor}20`,
              color: project.accentColor,
              border: `1px solid ${project.accentColor}40`,
            }}
          >
            View Details →
          </span>
        </div>

        {project.featured && (
          <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-accent-cyan/20 border border-accent-cyan/30 text-accent-cyan text-xs font-mono">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-bold text-text-primary text-lg mb-2">{project.title}</h3>
        <p className="text-text-muted font-body text-sm leading-relaxed mb-4 line-clamp-2">
          {project.desc}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="text-xs font-mono text-text-dim px-2 py-0.5 rounded bg-white/[0.04]">
              {t}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-xs font-mono text-text-dim px-2 py-0.5 rounded bg-white/[0.04]">
              +{project.tech.length - 3}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300"
          >
            <FiGithub size={13} />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300"
          >
            <FiExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  )
}

const Projects = () => {
  const sectionRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.project-card')
    if (!cards) return

    gsap.fromTo(
      sectionRef.current.querySelectorAll('.project-card'),
      { y: 60, opacity: 0 },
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
    <>
      <section id="projects" ref={sectionRef} className="py-28 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-1/3 w-80 h-80 rounded-full bg-accent-pink/4 blur-3xl" />
        </div>

        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <SectionTitle
              label="Projects"
              title={<>Featured <span className="text-gradient-pink">Work</span></>}
              subtitle="Selected projects that showcase my skills and passion for web development."
            />
            <a
              href="https://github.com/test000555786-droid"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-text-muted text-sm font-display font-medium hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300 whitespace-nowrap"
            >
              <FiGithub size={14} />
              All on GitHub
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <div key={project.id} className="project-card opacity-0">
                <ProjectCard project={project} onOpen={setSelectedProject} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  )
}

export default Projects
