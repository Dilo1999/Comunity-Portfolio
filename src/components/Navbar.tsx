import { useEffect, useState } from 'react'
import { scrollToSection } from '../utils/helpers'
import { CloseIcon, MenuIcon } from './Icons'

const links = [
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contributions', label: 'Community' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link for the section currently in view
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <nav className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-container">
        <button className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="logo-mark">DS</span>
          <span className="logo-text">Dilshan Senanayaka</span>
        </button>

        <div className="nav-links">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={active === l.id ? 'is-active' : ''}
            >
              {l.label}
            </button>
          ))}
        </div>

        <a href="mailto:nimeshdilshan440@gmail.com" className="btn btn-primary btn-sm nav-cta">
          Hire me
        </a>

        <button
          className="nav-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div className="nav-mobile">
        {links.map((l) => (
          <button key={l.id} onClick={() => go(l.id)}>
            {l.label}
          </button>
        ))}
        <a href="mailto:nimeshdilshan440@gmail.com" className="btn btn-primary">
          Hire me
        </a>
      </div>
    </nav>
  )
}

export default Navbar
