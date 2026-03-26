import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Fade up animation with scroll trigger
export const fadeUpOnScroll = (element, options = {}) => {
  return gsap.fromTo(
    element,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: options.duration || 0.9,
      ease: 'power3.out',
      delay: options.delay || 0,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play none none none',
        ...options.scrollTrigger,
      },
    }
  )
}

// Staggered children animation
export const staggerFadeUp = (parent, children, options = {}) => {
  return gsap.fromTo(
    children,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: options.duration || 0.7,
      stagger: options.stagger || 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: parent,
        start: 'top 80%',
        toggleActions: 'play none none none',
        ...options.scrollTrigger,
      },
    }
  )
}

// Text reveal line by line
export const textReveal = (element, options = {}) => {
  return gsap.fromTo(
    element,
    { y: '100%', opacity: 0 },
    {
      y: '0%',
      opacity: 1,
      duration: options.duration || 1,
      ease: 'power4.out',
      delay: options.delay || 0,
      ...options,
    }
  )
}

// Scale in animation
export const scaleIn = (element, options = {}) => {
  return gsap.fromTo(
    element,
    { scale: 0.85, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: options.duration || 0.8,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none none',
        ...options.scrollTrigger,
      },
    }
  )
}

// Horizontal slide
export const slideIn = (element, direction = 'left', options = {}) => {
  const xFrom = direction === 'left' ? -80 : 80
  return gsap.fromTo(
    element,
    { x: xFrom, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: options.duration || 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none none',
        ...options.scrollTrigger,
      },
    }
  )
}

// Draw line animation
export const drawLine = (element, options = {}) => {
  return gsap.fromTo(
    element,
    { scaleX: 0, transformOrigin: 'left center' },
    {
      scaleX: 1,
      duration: options.duration || 1.2,
      ease: 'power3.inOut',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none none',
        ...options.scrollTrigger,
      },
    }
  )
}

// Parallax effect
export const parallax = (element, speed = 0.5) => {
  return gsap.to(element, {
    yPercent: -100 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}

export { gsap, ScrollTrigger }
