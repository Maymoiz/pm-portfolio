import SectionHeading from './SectionHeading.jsx'
import GlassCard from './GlassCard.jsx'
import { education, certifications } from '../data/portfolio.js'

export default function Education() {
  return (
    <section id="education" className="section container" aria-labelledby="edu-title">
      <SectionHeading id="edu-title" title="Education and certifications" />
      <div className="edu">
        <GlassCard className="edu__col">
          <h3>Education</h3>
          <ul className="edu__list">
            {education.map((e) => (
              <li key={e.title}>
                <p className="edu__period">{e.period}</p>
                <h4>{e.title}</h4>
                <p className="edu__place">{e.place}</p>
                <p>{e.note}</p>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="edu__col">
          <h3>Certifications</h3>
          <ul className="edu__list">
            {certifications.map((c, i) => (
              <li key={c.name + i}>
                <p className="edu__period">{c.year}</p>
                <h4>{c.name}</h4>
                <p className="edu__place">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </section>
  )
}
