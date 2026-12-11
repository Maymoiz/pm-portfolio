import { useEffect, useState } from 'react'
import { hero } from '../data/extras.js'

const LINES = hero.terminal
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Typewriter line: "$ delivering projects on scope and on budget▌"
export default function Terminal() {
  const [line, setLine] = useState(0)
  const [count, setCount] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const full = LINES[line]
    const atEnd = !deleting && count === full.length
    const t = setTimeout(
      () => {
        if (atEnd) setDeleting(true)
        else if (!deleting) setCount(count + 1)
        else if (count > 0) setCount(count - 1)
        else {
          setDeleting(false)
          setLine((line + 1) % LINES.length)
        }
      },
      atEnd ? 1400 : deleting ? 25 : 55
    )
    return () => clearTimeout(t)
  }, [count, deleting, line])

  const text = reduce ? LINES[0] : LINES[line].slice(0, count)

  return (
    <p className="terminal">
      <span className="sr-only">{LINES.join(', ')}</span>
      <span aria-hidden="true">
        <span className="prompt">$</span>
        {text}
        <span className="caret" />
      </span>
    </p>
  )
}
