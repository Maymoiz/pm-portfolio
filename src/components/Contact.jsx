import { ArrowRight, External, Mail, Phone, Linkedin, Pin } from './Icons.jsx'
import { profile } from '../data/portfolio.js'
import { closing } from '../data/extras.js'

export default function Contact() {
  return (
    <section id="contact" className="closing-section" aria-label="Contact">
      <div className="page-container closing-inner">
        <span className="eyebrow">{closing.eyebrow}</span>
        <h2>{closing.title}</h2>

        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <Mail width={18} height={18} /> {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <Phone width={18} height={18} /> {profile.phone}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin width={18} height={18} /> LinkedIn <External width={15} height={15} />
          </a>
          <span className="contact-item">
            <Pin width={18} height={18} /> {profile.location}
          </span>
        </div>

        <a href={`mailto:${profile.email}`} className="button button-light">
          Start a conversation <ArrowRight width={17} height={17} />
        </a>
      </div>
    </section>
  )
}
