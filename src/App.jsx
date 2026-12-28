import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LampToggle } from './components/LampToggle'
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

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = window.localStorage.getItem('sachin-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage access issues
  }
  return 'dark'
}

export function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#F5F4EF' : '#1B1B1B')
    }
    try {
      window.localStorage.setItem('sachin-theme', theme)
    } catch {
      // ignore storage access issues
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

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

      <LampToggle theme={theme} onToggle={toggleTheme} />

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
