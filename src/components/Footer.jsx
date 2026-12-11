import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="footer page-container">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#top">BACK TO TOP ↑</a>
    </footer>
  )
}
