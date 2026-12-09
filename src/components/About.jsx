import SectionHeading from './SectionHeading.jsx'
import GlassCard from './GlassCard.jsx'
import { about } from '../data/portfolio.js'

export default function About() {
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <SectionHeading id="about-title" title="About me" />
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <GlassCard as="ul" className="about__principles">
          {about.principles.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </GlassCard>
      </div>
    </section>
  )
}
