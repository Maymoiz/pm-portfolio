import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="footer container">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="#top">Back to top</a>
    </footer>
  )
}
