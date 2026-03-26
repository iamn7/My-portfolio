import { useState, useEffect, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useScrollProgress } from './hooks/useGSAPAnimations'

gsap.registerPlugin(ScrollTrigger)

// Page Loader
const PageLoader = ({ onComplete }) => {
  const loaderRef = useRef(null)
  const progressRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete,
        })
      },
    })

    tl.to(progressRef.current, { width: '100%', duration: 1.5, ease: 'power2.inOut' })
      .to(textRef.current, { opacity: 0, duration: 0.3 }, '-=0.2')
  }, [onComplete])

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] bg-bg-primary flex flex-col items-center justify-center"
    >
      <div className="text-center mb-12">
        <div className="font-display font-extrabold text-5xl text-text-primary mb-2">
          amn<span className="text-accent-cyan">.</span>
        </div>
        <div ref={textRef} className="text-text-dim text-sm font-mono">
          Loading portfolio...
        </div>
      </div>

      <div className="w-48 h-0.5 bg-white/5 rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
          style={{ width: 0 }}
        />
      </div>
    </div>
  )
}

// Custom cursor
const CustomCursor = () => {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      gsap.to(dotRef.current, {
        x: mouseX,
        y: mouseY,
        duration: 0.08,
        ease: 'none',
      })
    }

    // Lerp ring towards cursor
    const tick = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15

      gsap.set(ringRef.current, { x: ringX, y: ringY })
      requestAnimationFrame(tick)
    }

    const raf = requestAnimationFrame(tick)
    window.addEventListener('mousemove', onMouseMove)

    // Hover states
    const handleHoverIn = () => {
      dotRef.current?.classList.add('cursor-hover')
      ringRef.current?.classList.add('cursor-hover')
    }
    const handleHoverOut = () => {
      dotRef.current?.classList.remove('cursor-hover')
      ringRef.current?.classList.remove('cursor-hover')
    }

    const interactives = document.querySelectorAll('a, button, [role="button"]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverIn)
      el.addEventListener('mouseleave', handleHoverOut)
    })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}

const AppContent = () => {
  const { scrollTo } = useSmoothScroll()
  const progressRef = useScrollProgress()
  const [darkMode, setDarkMode] = useState(true)

  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* Scroll progress bar */}
      <div ref={progressRef} className="scroll-progress" />

      {/* Custom cursor — desktop only */}
      <div className="hidden lg:block">
        <CustomCursor />
      </div>

      {/* Navbar */}
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      {/* Main content */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <Router>
      {!loaded && <PageLoader onComplete={() => setLoaded(true)} />}
      <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s' }}>
        <AppContent />
      </div>
    </Router>
  )
}

export default App
