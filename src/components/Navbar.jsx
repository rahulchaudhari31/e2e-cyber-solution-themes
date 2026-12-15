import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import GradientButton from './GradientButton'
import { serviceCategories, getServicesByCategory } from '../data/services'

export default function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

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
    <header className="navbar" onMouseLeave={() => setMegaOpen(false)}>
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/">
          E2E <span>Cyber Solutions</span>
        </Link>

        <nav className="navbar__nav" aria-label="Main navigation">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>

          <div
            className="navbar__services"
            onMouseEnter={() => setMegaOpen(true)}
            onFocus={() => setMegaOpen(true)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((value) => !value)}
            >
              Services <span aria-hidden="true">⌄</span>
            </button>

            {megaOpen ? (
              <div className="mega-menu">
                <Link className="mega-menu__hub" to="/services">
                  <strong>All services</strong>
                  <span>See the full picture ↗</span>
                </Link>

                <div className="mega-menu__grid">
                  {serviceCategories.map((category) => (
                    <div className="mega-menu__column" key={category.slug}>
                      <Link to={`/services/${category.slug}`}>{category.title} ↗</Link>
                      {getServicesByCategory(category.slug).map((service) => (
                        <NavLink key={service.slug} to={`/services/${service.slug}`}>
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
          Let’s talk!
        </GradientButton>

        <button
          type="button"
          className="navbar__mobile-toggle"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileOpen ? (
        <nav className="mobile-nav" aria-label="Mobile navigation">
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
