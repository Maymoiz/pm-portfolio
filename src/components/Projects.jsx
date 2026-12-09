import SectionHeading from './SectionHeading.jsx'
import GlassCard from './GlassCard.jsx'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  return (
    <section id="projects" className="section container" aria-labelledby="proj-title">
      <SectionHeading
        id="proj-title"
        title="Selected projects"
        intro="A few projects that show how I plan, deliver and close."
      />
      <div className="projects">
        {projects.map((p) => (
          <GlassCard as="article" className="project" key={p.title}>
            <p className="project__sector">{p.sector}</p>
            <h3>{p.title}</h3>
            <dl className="project__facts">
              <div><dt>Role</dt><dd>{p.role}</dd></div>
              <div><dt>Budget</dt><dd>{p.budget}</dd></div>
              <div><dt>Duration</dt><dd>{p.duration}</dd></div>
            </dl>
            <p className="project__outcome">{p.outcome}</p>
            <ul className="chips">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
