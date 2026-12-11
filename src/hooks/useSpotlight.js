import { useEffect } from 'react'

const SELECTOR = '.expertise-card, .project-card, .skill-card, .gantt, .role, .edu-card'

// Moves the gold spotlight inside whichever card the pointer is over.
export default function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.(SELECTOR)
      if (!card) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - box.left}px`)
      card.style.setProperty('--my', `${e.clientY - box.top}px`)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}
