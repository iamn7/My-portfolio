import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp } from 'react-icons/fi'
import Container from './Container'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative py-12 border-t border-white/5 bg-bg-secondary">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-accent-cyan/30">
              <span className="font-display font-bold text-accent-cyan text-sm">a</span>
            </div>
            <span className="font-display font-bold text-text-primary text-lg tracking-tight">
              amn<span className="text-accent-cyan">.</span>
            </span>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-text-muted text-sm hover:text-accent-cyan transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { Icon: FiGithub, href: 'https://github.com/test000555786-droid', label: 'GitHub' },
              { Icon: FiLinkedin, href: 'www.linkedin.com/in/aman-arshad-1037ba324', label: 'LinkedIn' },
              { Icon: FiTwitter, href: 'https://twitter.com', label: 'Twitter' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}  
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-text-muted text-sm font-body">
            © 2026 <span className="text-text-primary">amn</span> — All Rights Reserved
          </p>
          <p className="text-text-dim text-xs font-mono">
            Built with React + GSAP + Tailwind
          </p>
        </div>
      </Container>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        className="absolute right-8 -top-5 w-10 h-10 rounded-full bg-accent-cyan flex items-center justify-center text-bg-primary hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(0,255,209,0.4)]"
      >
        <FiArrowUp size={18} />
      </button>
    </footer>
  )
}

export default Footer
