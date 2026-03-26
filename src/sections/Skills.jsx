import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useInView } from 'react-intersection-observer'
import {
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiTailwindcss,
  SiNextdotjs, SiNodedotjs, SiGit, SiFigma, SiVite, SiGraphql,
  SiPostgresql, SiMongodb, SiDocker, SiVercel
} from 'react-icons/si'
import { TbBrandCss3 as SiCss3 } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'
import SectionTitle from '../components/ui/SectionTitle'
import Container from '../components/layout/Container'

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', level: 95, icon: SiReact, color: '#61DAFB' },
      { name: 'JavaScript', level: 92, icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', level: 85, icon: SiTypescript, color: '#3178C6' },
      { name: 'Next.js', level: 88, icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'HTML5', level: 98, icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', level: 95, icon: SiCss3, color: '#1572B6' },
      { name: 'Tailwind', level: 93, icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    label: 'Backend & DB',
    skills: [
      { name: 'Node.js', level: 72, icon: SiNodedotjs, color: '#68A063' },
      { name: 'GraphQL', level: 68, icon: SiGraphql, color: '#E535AB' },
      { name: 'PostgreSQL', level: 65, icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', level: 70, icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git', level: 90, icon: SiGit, color: '#F05032' },
      { name: 'Figma', level: 82, icon: SiFigma, color: '#F24E1E' },
      { name: 'VS Code', level: 95, icon: VscVscode, color: '#007ACC' },
      { name: 'Vite', level: 88, icon: SiVite, color: '#646CFF' },
      { name: 'Docker', level: 60, icon: SiDocker, color: '#2496ED' },
      { name: 'Vercel', level: 85, icon: SiVercel, color: '#FFFFFF' },
    ],
  },
]

const SkillBar = ({ name, level, icon: Icon, color, index }) => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const barRef = useRef(null)

  useEffect(() => {
    if (inView && barRef.current) {
      gsap.fromTo(
        barRef.current,
        { width: '0%' },
        {
          width: `${level}%`,
          duration: 1.2,
          delay: index * 0.08,
          ease: 'power3.out',
        }
      )
    }
  }, [inView, level, index])

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon size={14} style={{ color }} />
          <span className="font-body text-sm text-text-muted group-hover:text-text-primary transition-colors duration-300">
            {name}
          </span>
        </div>
        <span className="font-mono text-xs text-text-dim">{level}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}80)`,
            width: 0,
          }}
        />
      </div>
    </div>
  )
}

const techStack = [
  { icon: SiReact, color: '#61DAFB', name: 'React' },
  { icon: SiTypescript, color: '#3178C6', name: 'TypeScript' },
  { icon: SiNextdotjs, color: '#FFFFFF', name: 'Next.js' },
  { icon: SiTailwindcss, color: '#38BDF8', name: 'Tailwind' },
  { icon: SiNodedotjs, color: '#68A063', name: 'Node.js' },
  { icon: SiGraphql, color: '#E535AB', name: 'GraphQL' },
  { icon: SiGit, color: '#F05032', name: 'Git' },
  { icon: SiFigma, color: '#F24E1E', name: 'Figma' },
  { icon: SiDocker, color: '#2496ED', name: 'Docker' },
  { icon: SiVercel, color: '#FFFFFF', name: 'Vercel' },
  { icon: SiMongodb, color: '#47A248', name: 'MongoDB' },
  { icon: SiVite, color: '#646CFF', name: 'Vite' },
]

const Skills = () => {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('Frontend')

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  const currentSkills = skillCategories.find((c) => c.label === activeCategory)?.skills || []

  return (
    <section id="skills" ref={sectionRef} className="py-28 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 w-96 h-96 rounded-full bg-accent-purple/5 blur-3xl" />
      </div>

      <Container>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left */}
          <div className="lg:w-2/5" data-animate="fade-right">
            <SectionTitle
              label="Skills"
              title={<>My Tech<br /><span className="text-gradient-cyan">Arsenal</span></>}
              subtitle="Constantly learning and expanding. Here's what I currently work with most."
              className="mb-10"
            />

            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {skillCategories.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => setActiveCategory(cat.label)}
                  className={`px-4 py-2 rounded-lg text-sm font-display font-medium transition-all duration-300 ${
                    activeCategory === cat.label
                      ? 'bg-accent-cyan text-bg-primary'
                      : 'border border-white/10 text-text-muted hover:text-text-primary hover:border-white/20'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Skill bars */}
            <div className="space-y-5">
              {currentSkills.map((skill, i) => (
                <SkillBar key={`${activeCategory}-${skill.name}`} {...skill} index={i} />
              ))}
            </div>
          </div>

          {/* Right — Tech icon cloud */}
          <div className="lg:w-3/5">
            <div className="glass-card rounded-3xl p-8 border border-white/5">
              <h3 className="font-display font-bold text-text-primary mb-6 text-lg">
                Full Stack
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {techStack.map(({ icon: Icon, color, name }, i) => (
                  <div
                    key={name}
                    className="group flex flex-col items-center gap-3 p-4 rounded-xl border border-white/5 hover:border-white/15 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1 cursor-default"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <Icon
                      size={28}
                      style={{ color }}
                      className="group-hover:scale-110 transition-transform duration-300"
                    />
                    <span className="text-text-dim text-xs font-mono group-hover:text-text-muted transition-colors duration-300">
                      {name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-text-dim text-sm font-mono italic">
                  "The best tool is the one that solves the problem elegantly."
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Skills
