import SectionHeading from './SectionHeading.jsx'
import { Target, Shield, Users } from './Icons.jsx'
import { about } from '../data/portfolio.js'

const icons = [Target, Shield, Users]

export default function About() {
  return (
    <section id="about" className="section-light" aria-label="About me">
      <div className="page-container section-inner">
        <SectionHeading eyebrow="ABOUT ME" title="How I approach delivery." />
        <div className="about-text">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="expertise-grid">
          {about.principles.map((p, i) => {
            const Icon = icons[i % icons.length]
            return (
              <article className="expertise-card reveal" key={p.title} style={{ '--d': `${i * 0.12}s` }}>
                <Icon width={26} height={26} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
