import Terminal from './Terminal.jsx'
import { ArrowRight, ArrowDown } from './Icons.jsx'
import { profile, currentStudy } from '../data/portfolio.js'
import { hero } from '../data/extras.js'
import { gmailCompose } from '../utils/gmail.js'

const initials = (name) =>
  name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')

export default function Hero() {
  const [first, second] = hero.headline
  const [top, right, bottom] = hero.focus

  return (
    <section id="top" className="hero page-container" aria-label="Introduction">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          {hero.eyebrow}
        </div>

        <h1>
          {first}
          <br />
          <span className="gradient-text">{second}</span>
        </h1>

        <Terminal />

        <p className="hero-description">
          I’m {profile.name}, a {profile.title.toLowerCase()} completing an {currentStudy.degree} at{' '}
          {currentStudy.school}. I plan, lead and deliver projects that stay on scope, on budget and on schedule.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="button button-primary">
            Work with me <ArrowRight width={17} height={17} />
          </a>
          <a href="#experience" className="button button-secondary">View my experience</a>
        </div>

        <div className="social-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href={gmailCompose(profile.email)} target="_blank" rel="noopener noreferrer">Email ↗</a>
          <a href="#about">About me →</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-orbit orbit-one" aria-hidden="true" />
        <div className="visual-orbit orbit-two" aria-hidden="true" />

        {profile.photo ? (
          <div className="visual-center has-photo">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="portrait" width={220} height={220} />
          </div>
        ) : (
          <div className="visual-center">
            <span>{initials(profile.name)}</span>
            <small>{profile.title.toUpperCase()}</small>
          </div>
        )}

        <div className="floating-label label-top">{top}</div>
        <div className="floating-label label-right">{right}</div>
        <div className="floating-label label-bottom">{bottom}</div>
      </div>

      <a href="#about" className="scroll-indicator">
        <ArrowDown width={16} height={16} /> SCROLL TO EXPLORE
      </a>
    </section>
  )
}
