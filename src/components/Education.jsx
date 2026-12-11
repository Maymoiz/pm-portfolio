import SectionHeading from './SectionHeading.jsx'
import { education, certifications } from '../data/portfolio.js'

export default function Education() {
  return (
    <section id="education" className="featured-section page-container" aria-label="Education and certifications">
      <SectionHeading eyebrow="EDUCATION" title="Education and certifications." />
      <div className="edu-grid">
        <article className="edu-card reveal">
          <h3>Education</h3>
          <ul className="edu-list">
            {education.map((e) => (
              <li key={e.title}>
                <span className="edu-period">{e.period}</span>
                <h4>{e.title}</h4>
                <span className="edu-place">{e.place}</span>
                <p>{e.note}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="edu-card reveal" style={{ '--d': '0.12s' }}>
          <h3>Certifications</h3>
          <ul className="edu-list">
            {certifications.map((c, i) => (
              <li key={c.name + i}>
                <span className="edu-period">{c.year}</span>
                <h4>{c.name}</h4>
                <span className="edu-place">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
