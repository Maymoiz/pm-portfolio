import { profile } from '../data/portfolio.js'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
]

export default function Nav() {
  return (
    <nav className="nav glass" aria-label="Main">
      <a className="nav__brand" href="#top">{profile.name}</a>
      <ul className="nav__links">
        {links.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
      <a className="btn btn--gold btn--small" href="#contact">Contact me</a>
    </nav>
  )
}
