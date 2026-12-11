import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { experience } from '../data/portfolio.js'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const toYear = (s) => {
  const [y, m] = s.split('-').map(Number)
  return y + (m - 1) / 12
}
const label = (s) => {
  const [y, m] = s.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}

export default function Experience() {
  const [active, setActive] = useState(0)

  const now = new Date()
  const nowYear = now.getFullYear() + now.getMonth() / 12

  const roles = experience.map((r) => ({ ...r, s: toYear(r.start), e: r.end ? toYear(r.end) : nowYear }))

  const first = Math.floor(Math.min(...roles.map((r) => r.s)))
  const last = Math.ceil(Math.max(...roles.map((r) => r.e)))
  const span = last - first
  const step = span > 12 ? 2 : 1
  const ticks = []
  for (let y = first; y <= last; y += step) ticks.push(y)

  const pos = (v) => `${((v - first) / span) * 100}%`
  const selected = roles[active]

  return (
    <section id="experience" className="featured-section page-container" aria-label="Experience">
      <SectionHeading
        eyebrow="EXPERIENCE"
        title="A career laid out as a schedule."
        intro="Each bar is a role on the timeline. Select one to see what I delivered."
      />

      <div className="gantt reveal">
        <div className="gantt-row gantt-row--axis" aria-hidden="true">
          <span />
          <span className="gantt-track gantt-track--axis">
            {ticks.map((y) => (
              <span key={y} className="gantt-tick" style={{ left: pos(y) }}>{y}</span>
            ))}
          </span>
        </div>

        {roles.map((r, i) => (
          <button
            key={r.role + r.start}
            type="button"
            className={`gantt-row gantt-row--role${i === active ? ' is-active' : ''}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <span className="gantt-label">{r.role}</span>
            <span className="gantt-track">
              {ticks.map((y) => (
                <span key={y} className="gantt-grid" style={{ left: pos(y) }} />
              ))}
              <span className="gantt-bar" style={{ left: pos(r.s), width: `calc(${pos(r.e)} - ${pos(r.s)})` }}>
                {!r.end && <span className="gantt-now">PRESENT</span>}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="role reveal" aria-live="polite">
        <div className="project-top">
          <span>{selected.company}</span>
          <span className="project-category">
            {label(selected.start)} – {selected.end ? label(selected.end) : 'PRESENT'}
          </span>
        </div>
        <h3>{selected.role}</h3>
        <p className="role-summary">{selected.summary}</p>
        <ul className="role-list">
          {selected.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
