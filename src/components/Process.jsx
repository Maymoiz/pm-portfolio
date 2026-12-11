import SectionHeading from './SectionHeading.jsx'
import { process } from '../data/extras.js'

export default function Process() {
  return (
    <section id="process" className="featured-section page-container" aria-label="How I deliver">
      <SectionHeading eyebrow="HOW I DELIVER" title="From first idea to final handover." />
      <div className="project-grid process-grid">
        {process.map((s, i) => (
          <article className="project-card reveal" key={s.step} style={{ '--d': `${i * 0.1}s` }}>
            <div className="project-top">
              <span>{s.step} / STEP</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
