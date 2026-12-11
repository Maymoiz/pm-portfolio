import Background from './components/Background.jsx'
import Nav, { SECTION_IDS } from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Process from './components/Process.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useSpotlight from './hooks/useSpotlight.js'
import useReveal from './hooks/useReveal.js'
import useActiveSection from './hooks/useActiveSection.js'

export default function App() {
  useSpotlight()
  useReveal()
  const active = useActiveSection(SECTION_IDS)

  return (
    <>
      <Background />
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Process />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
