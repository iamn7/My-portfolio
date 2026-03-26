import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const AnimatedText = ({ text, className = '', delay = 0, as: Tag = 'span', splitBy = 'words' }) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const content = splitBy === 'words' ? text.split(' ') : text.split('')

    el.innerHTML = content
      .map(
        (unit) =>
          `<span class="inline-block overflow-hidden"><span class="inline-block word-unit">${
            splitBy === 'words' ? unit + '&nbsp;' : unit
          }</span></span>`
      )
      .join(splitBy === 'chars' ? '' : ' ')

    const units = el.querySelectorAll('.word-unit')

    gsap.fromTo(
      units,
      { y: '100%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 0.8,
        stagger: splitBy === 'words' ? 0.06 : 0.03,
        ease: 'power3.out',
        delay,
      }
    )
  }, [text, delay, splitBy])

  return <Tag ref={ref} className={className} />
}

export default AnimatedText
