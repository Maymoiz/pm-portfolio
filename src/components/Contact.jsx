import SectionHeading from './SectionHeading.jsx'
import GlassCard from './GlassCard.jsx'
import { profile } from '../data/portfolio.js'

export default function Contact() {
  return (
    <section id="contact" className="section container" aria-labelledby="contact-title">
      <GlassCard className="contact">
        <SectionHeading
          id="contact-title"
          title="Let’s talk about your next project"
          intro="I am open to project and program management opportunities and to conversations about delivery."
        />
        <ul className="contact__list">
          <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><span>Phone</span><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
          <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">View profile</a></li>
          <li><span>Location</span><p>{profile.location}</p></li>
        </ul>
        <a className="btn btn--gold" href={`mailto:${profile.email}`}>Send an email</a>
      </GlassCard>
    </section>
  )
}
