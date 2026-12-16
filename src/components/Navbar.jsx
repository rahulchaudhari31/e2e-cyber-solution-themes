import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import GradientButton from './GradientButton'
import { serviceCategories, getServicesByCategory } from '../data/services'

export default function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const menuId = useId()
  const mobileId = useId()
  const servicesRef = useRef(null)

  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="navbar" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMegaOpen(false) }}>
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/" aria-label="E2E Cyber Solutions home">
          E2E <span>Cyber Solutions</span>
        </Link>

        <nav className="navbar__nav" aria-label="Main navigation">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>

          <div
            className="navbar__services"
            ref={servicesRef}
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={() => setMegaOpen((value) => !value)}
              onKeyDown={(e) => { if (e.key === 'ArrowDown') setMegaOpen(true) }}
            >
              Services <span aria-hidden="true" className={`navbar__caret${megaOpen ? ' is-open' : ''}`}>▾</span>
            </button>

            {megaOpen ? (
              <div className="mega-menu" id={menuId} role="menu" aria-label="Services menu">
                <Link className="mega-menu__hub" role="menuitem" to="/services">
                  <strong>All services</strong>
                  <span>See the full picture →</span>
                </Link>

                <div className="mega-menu__grid">
                  {serviceCategories.map((category) => (
                    <div className="mega-menu__column" key={category.slug}>
                      <Link role="menuitem" to={`/services/${category.slug}`}>{category.title} →</Link>
                      {getServicesByCategory(category.slug).map((service) => (
                        <NavLink role="menuitem" key={service.slug} to={`/services/${service.slug}`}>
                          {service.title}
                        </NavLink>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <GradientButton className="navbar__cta" to="/contact">
          Let’s talk
        </GradientButton>

        <button
          type="button"
          className="navbar__mobile-toggle"
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileOpen ? (
        <nav className="mobile-nav" id={mobileId} aria-label="Mobile navigation">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">All services</NavLink>
          {serviceCategories.map((category) => (
            <div className="mobile-nav__group" key={category.slug}>
              <NavLink to={`/services/${category.slug}`}>{category.title}</NavLink>
              {getServicesByCategory(category.slug).map((service) => (
                <NavLink key={service.slug} to={`/services/${service.slug}`}>
                  {service.title}
                </NavLink>
              ))}
            </div>
          ))}
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      ) : null}
    </header>
  )
}
