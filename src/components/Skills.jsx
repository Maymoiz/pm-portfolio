import SectionHeading from './SectionHeading.jsx'
import GlassCard from './GlassCard.jsx'
import { skills } from '../data/portfolio.js'

export default function Skills() {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title="Skills" />
      <div className="skills">
        {skills.map((g) => (
          <GlassCard key={g.group} className="skills__group">
            <h3>{g.group}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
