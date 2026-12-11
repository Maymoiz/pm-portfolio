import { ArrowRight, External, Mail, Phone, Linkedin, Pin } from './Icons.jsx'
import { profile } from '../data/portfolio.js'
import { closing } from '../data/extras.js'
import { gmailCompose } from '../utils/gmail.js'

export default function Contact() {
  return (
    <section id="contact" className="closing-section" aria-label="Contact">
      <div className="page-container closing-inner">
        <span className="eyebrow">{closing.eyebrow}</span>
        <h2>{closing.title}</h2>

        <div className="contact-links">
          <a href={gmailCompose(profile.email)} target="_blank" rel="noopener noreferrer">
            <Mail width={18} height={18} /> {profile.email} <External width={15} height={15} />
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <Phone width={18} height={18} /> {profile.phone}
          </a>
         
          <span className="contact-item">
            <Pin width={18} height={18} /> {profile.location}
          </span>
        </div>

        <a href={gmailCompose(profile.email)} target="_blank" rel="noopener noreferrer" className="button button-light">
          Start a conversation <ArrowRight width={17} height={17} />
        </a>
      </div>
    </section>
  )
}
