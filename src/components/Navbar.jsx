import { useEffect, useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'
import { IconArrowRight, IconArrowUpRight, IconClose, IconMenu } from './Icons'

const DESKTOP_NAV = NAV_ITEMS.filter((item) => item.id !== 'home')

export function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="wordmark" onClick={closeMenu}>
            S<span className="wordmark-accent">A</span>CHIN
            <span className="wordmark-accent">.</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <ul className="nav-links">
              {DESKTOP_NAV.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <a href="#contact" className="btn-split">
              <span className="btn-split-icon" aria-hidden="true">
                <IconArrowRight size={16} />
              </span>
              <span className="btn-split-label">Let&apos;s Talk</span>
            </a>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id} className="mobile-nav-item">
                  <a
                    href={`#${item.id}`}
                    className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={closeMenu}
                  >
                    <span>{item.label}</span>
                    <span className="mobile-nav-idx">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mobile-menu-footer">
            <a
              href="#contact"
              className="btn-primary"
              onClick={closeMenu}
            >
              Let&apos;s Talk
              <IconArrowUpRight size={15} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link"
              style={{ justifySelf: 'start', fontSize: '0.9rem' }}
            >
              {PROFILE.email}
            </a>
          </div>
        </nav>
      )}
    </>
  )
}
