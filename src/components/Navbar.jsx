import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, MessageSquare, Menu, X, ArrowRight } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { BUSINESS } from '../data/siteData'

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/fabrication', label: 'Fabrication & Handrails', end: false },
  { to: '/quote', label: 'Request Quote', end: false },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" aria-label="Reel Steel Welding and Fabrication Home">
            <BrandLogo variant="image" />
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={BUSINESS.phoneHref}
              className="nav-phone"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
              title={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone size={15} />
              <span className="nav-phone-text">{BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS.smsHref}
              className="nav-icon-btn"
              aria-label={`Text ${BUSINESS.phoneDisplay}`}
              title="Send a text message"
            >
              <MessageSquare size={16} />
            </a>
            <Link to="/quote" className="btn btn-primary btn-sm">
              <span>Get Quote</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="nav-mobile-controls">
            <a
              href={BUSINESS.phoneHref}
              className="nav-icon-btn"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone size={17} />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `mobile-nav-link${isActive ? ' active' : ''}`
                }
              >
                <span>{item.label}</span>
                <ArrowRight size={16} />
              </NavLink>
            ))}

            <div className="mobile-drawer-actions">
              <a href={BUSINESS.phoneHref} className="btn btn-outline-light btn-sm">
                <Phone size={15} />
                <span>Call Now</span>
              </a>
              <a href={BUSINESS.smsHref} className="btn btn-outline-light btn-sm">
                <MessageSquare size={15} />
                <span>Text Us</span>
              </a>
              <Link
                to="/quote"
                className="btn btn-primary btn-sm mobile-drawer-cta"
              >
                <span>Upload Drawing &amp; Request Quote</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
