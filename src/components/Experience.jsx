import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import GlassCard from './GlassCard.jsx'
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

  const roles = experience.map((r) => ({
    ...r,
    s: toYear(r.start),
    e: r.end ? toYear(r.end) : nowYear,
  }))

  const first = Math.floor(Math.min(...roles.map((r) => r.s)))
  const last = Math.ceil(Math.max(...roles.map((r) => r.e)))
  const span = last - first
  const step = span > 12 ? 2 : 1
  const ticks = []
  for (let y = first; y <= last; y += step) ticks.push(y)

  const pos = (v) => `${((v - first) / span) * 100}%`
  const selected = roles[active]

  return (
    <section id="experience" className="section container" aria-labelledby="exp-title">
      <SectionHeading
        id="exp-title"
        title="Experience"
        intro="My career laid out as a project schedule. Select a bar to see what I delivered in that role."
      />

      <GlassCard className="gantt">
        <div className="gantt__row gantt__row--axis" aria-hidden="true">
          <span />
          <span className="gantt__track gantt__track--axis">
            {ticks.map((y) => (
              <span key={y} className="gantt__tick" style={{ left: pos(y) }}>{y}</span>
            ))}
          </span>
        </div>

        {roles.map((r, i) => (
          <button
            key={r.role + r.start}
            type="button"
            className={`gantt__row gantt__row--role${i === active ? ' is-active' : ''}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <span className="gantt__label">{r.role}</span>
            <span className="gantt__track">
              {ticks.map((y) => (
                <span key={y} className="gantt__grid" style={{ left: pos(y) }} />
              ))}
              <span
                className="gantt__bar"
                style={{ left: pos(r.s), width: `calc(${pos(r.e)} - ${pos(r.s)})` }}
              >
                {!r.end && <span className="gantt__now">Present</span>}
              </span>
            </span>
          </button>
        ))}
      </GlassCard>

      <GlassCard className="role" aria-live="polite">
        <div className="role__head">
          <h3>{selected.role}</h3>
          <p>
            {selected.company} · {label(selected.start)} to {selected.end ? label(selected.end) : 'present'}
          </p>
        </div>
        <p className="role__summary">{selected.summary}</p>
        <ul className="role__list">
          {selected.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </GlassCard>
    </section>
  )
}
