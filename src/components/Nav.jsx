import { profile } from '../data/portfolio.js'

export const SECTION_IDS = ['about', 'experience', 'projects', 'process', 'skills', 'education', 'contact']

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
]

const initials = (name) =>
  name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')

export default function Nav({ active }) {
  return (
    <header className="navbar">
      <a href="#top" className="brand" aria-label={`${profile.name}, back to top`}>
        {initials(profile.name)}<span>.</span>
      </a>

      <nav className="nav-links" aria-label="Main">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'nav-link active' : 'nav-link'}>
            {l.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-contact">Let’s talk ↗</a>
    </header>
  )
}
