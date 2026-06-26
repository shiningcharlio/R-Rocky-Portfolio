import { useState, useEffect } from 'react'

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80)

      // Track active section
      const sections = ['hero', 'about', 'projects', 'advantages', 'contact']
      const scrollPos = window.scrollY + 120
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { id: 'hero', label: '首页', num: '01' },
    { id: 'about', label: '关于', num: '02' },
    { id: 'projects', label: '作品', num: '03' },
    { id: 'advantages', label: '优势', num: '04' },
    { id: 'contact', label: '联系', num: '05' },
  ]

  const handleNav = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-inner">
          <button className="nav-logo" onClick={() => handleNav('hero')}>
            R.rocky
          </button>

          <div className="nav-menu">
            {links.map((l) => (
              <button
                key={l.id}
                className={`nav-link ${activeSection === l.id ? 'is-active' : ''}`}
                onClick={() => handleNav(l.id)}
              >
                <span className="nav-link-num">{l.num}</span>
                <span className="nav-link-text">{l.label}</span>
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="切换主题">
              <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
              <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </button>

            <button className="nav-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="菜单">
              <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
              <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
              <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-menu-inner">
          {links.map((l, i) => (
            <button
              key={l.id}
              className="mobile-menu-item"
              onClick={() => handleNav(l.id)}
              style={{ transitionDelay: menuOpen ? `${i * 60 + 100}ms` : '0ms' }}
            >
              <span className="mobile-menu-num">{l.num}</span>
              <span className="mobile-menu-label">{l.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
