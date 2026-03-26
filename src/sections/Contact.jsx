import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter, FiSend, FiCheck } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'
import Container from '../components/layout/Container'
import MagneticButton from '../components/ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'amn@example.com', href: 'mailto:amn@example.com', color: '#00FFD1' },
  { icon: FiMapPin, label: 'Location', value: 'San Francisco, CA', href: null, color: '#FF3CAC' },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/amn', href: 'https://github.com', color: '#7B2FFF' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/amn', href: 'https://linkedin.com', color: '#3178C6' },
]

const Contact = () => {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const leftRef = useRef(null)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  useEffect(() => {
    gsap.fromTo(leftRef.current,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' }
      }
    )
    gsap.fromTo(formRef.current,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' }
      }
    )
  }, [])

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    // Simulate sending
    await new Promise((res) => setTimeout(res, 1500))
    setStatus('success')

    gsap.fromTo(
      '.success-anim',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.4)' }
    )

    setTimeout(() => {
      setStatus('idle')
      setFormState({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-cyan/3 blur-3xl" />
      </div>

      <Container>
        <div className="text-center mb-16">
          <SectionTitle
            label="Contact"
            title={<>Let's Work <span className="text-gradient-cyan">Together</span></>}
            subtitle="Have a project in mind? I'd love to hear about it. Send me a message and let's create something great."
            align="center"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — Contact info */}
          <div ref={leftRef} className="opacity-0">
            <div className="glass-card rounded-3xl p-8 border border-white/5 h-full">
              <h3 className="font-display font-bold text-xl text-text-primary mb-2">
                Get in touch
              </h3>
              <p className="text-text-muted font-body text-sm leading-relaxed mb-8">
                I'm always open to new opportunities, interesting projects, or just a chat about frontend development. Response time is usually within 24 hours.
              </p>

              {/* Contact items */}
              <div className="space-y-5 mb-10">
                {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                  <div key={label} className="flex items-center gap-4 group">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${color}12`, border: `1px solid ${color}25` }}
                    >
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-text-dim text-xs font-mono uppercase tracking-wide">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : '_self'}
                          rel="noopener noreferrer"
                          className="text-text-muted text-sm font-body hover:text-text-primary transition-colors duration-300"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-text-muted text-sm font-body">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div>
                <p className="text-text-dim text-xs font-mono uppercase tracking-wide mb-4">
                  Social
                </p>
                <div className="flex gap-3">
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
                      className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300 hover:scale-110"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div ref={formRef} className="opacity-0">
            <div className="glass-card rounded-3xl p-8 border border-white/5">
              {status === 'success' ? (
                <div className="success-anim flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-accent-cyan/20 border border-accent-cyan/40 flex items-center justify-center mb-6">
                    <FiCheck size={28} className="text-accent-cyan" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-text-primary mb-2">Message Sent!</h3>
                  <p className="text-text-muted font-body text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-text-dim text-xs font-mono uppercase tracking-wide mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="amn"
                        required
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-text-dim text-xs font-mono uppercase tracking-wide mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-text-dim text-xs font-mono uppercase tracking-wide mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={6}
                      required
                      className="form-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                    />
                  </div>

                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-accent-cyan text-bg-primary font-display font-bold text-sm hover:bg-accent-cyan/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,209,0.4)] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-bg-primary border-t-transparent animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FiSend size={15} />
                          Send Message
                        </>
                      )}
                    </button>
                  </MagneticButton>

                  <p className="text-text-dim text-xs font-body text-center">
                    I'll respond within 24 hours. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Contact
