import GlassCard from './GlassCard.jsx'
import { profile, currentStudy } from '../data/portfolio.js'

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')
}

export default function Hero() {
  return (
    <header id="top" className="hero container">
      <div className="hero__copy">
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__role">{profile.title}</p>
        <p className="hero__lead">{profile.tagline}</p>
        <div className="hero__actions">
          <a className="btn btn--gold" href="#experience">See my experience</a>
          <a className="btn btn--glass" href="#contact">Contact me</a>
        </div>
      </div>

      <GlassCard as="aside" className="hero__card" aria-label="Current studies">
        <div className="avatar">
          {profile.photo ? (
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
          ) : (
            <span>{initials(profile.name)}</span>
          )}
        </div>
        <p className="hero__card-label">Currently studying</p>
        <h2 className="hero__card-title">{currentStudy.degree}</h2>
        <p className="hero__card-meta">{currentStudy.school}</p>
        <p className="hero__card-meta">{currentStudy.period}</p>
        <p className="hero__card-meta hero__card-meta--loc">{profile.location}</p>
      </GlassCard>
    </header>
  )
}
