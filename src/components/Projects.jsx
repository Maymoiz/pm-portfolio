import SectionHeading from './SectionHeading.jsx'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  return (
    <section id="projects" className="section-light" aria-label="Selected work">
      <div className="page-container section-inner">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects delivered."
          intro="A few projects that show how I plan, deliver and close."
        />
        <div className="project-grid">
          {projects.map((p, i) => (
            <article className="project-card reveal" key={p.title} style={{ '--d': `${i * 0.12}s` }}>
              <div className="project-top">
                <span>{String(i + 1).padStart(2, '0')} / PROJECT</span>
                <span className="project-category">{p.sector}</span>
              </div>
              <h3>{p.title}</h3>
              <dl className="project-facts">
                <div><dt>ROLE</dt><dd>{p.role}</dd></div>
                <div><dt>BUDGET</dt><dd>{p.budget}</dd></div>
                <div><dt>DURATION</dt><dd>{p.duration}</dd></div>
              </dl>
              <p>{p.outcome}</p>
              <div className="skill-tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
