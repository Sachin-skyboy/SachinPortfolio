import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

const TRACKED_SECTIONS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
]

export function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean)

    if (sections.length === 0) return

    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32
      let current = 'home'

      for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
          current = section.id
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      if (nearBottom) {
        current = 'contact'
      }

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
