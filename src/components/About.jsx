import SectionHeading from './SectionHeading.jsx'
import { Target, Shield, Users } from './Icons.jsx'
import { about, profile, currentStudy, experience } from '../data/portfolio.js'

const icons = [Target, Shield, Users]

export default function About() {
  const facts = [
    { label: 'BASED IN', value: profile.location },
    { label: 'STUDYING AT', value: currentStudy.school },
    { label: 'ROLE', value: profile.title },
    { label: 'LATEST EMPLOYER', value: experience[0].company },
  ]

  return (
    <section id="about" className="section-light" aria-label="About me">
      <div className="page-container section-inner">
        <div className={`about-top${profile.photo ? ' has-photo' : ''}`}>
          <div>
            <SectionHeading eyebrow="ABOUT ME" title="How I approach delivery." />
            <div className="about-text">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          {profile.photo && (
            <div className="glass-frame">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            </div>
          )}
        </div>

        <div className="about-facts">
          {facts.map((f) => (
            <div className="fact-card" key={f.label}>
              <span className="fact-label">{f.label}</span>
              <strong>{f.value}</strong>
            </div>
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