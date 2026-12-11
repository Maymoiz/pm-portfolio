import SectionHeading from './SectionHeading.jsx'
import { skills } from '../data/portfolio.js'

export default function Skills() {
  return (
    <section id="skills" className="section-light" aria-label="Tools and skills">
      <div className="page-container section-inner">
        <SectionHeading eyebrow="TOOLKIT" title="What I work with." />
        <div className="skill-card reveal">
          {skills.map((g) => (
            <div className="skill-group" key={g.group}>
              <h3>{g.group}</h3>
              <div className="skill-tags">
                {g.items.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
