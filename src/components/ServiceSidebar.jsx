import { NavLink } from 'react-router-dom'
import { getCategoryBySlug, getServicesByCategory } from '../data/services'
import Icon from './ui/Icon'

export default function ServiceSidebar({ service }) {
  const category = getCategoryBySlug(service.category)
  const siblings = getServicesByCategory(service.category)

  return (
    <aside className="service-sidebar">
      <span className="section-eyebrow">{category?.title}</span>
      <h3 className="service-sidebar__title">Services</h3>
      <nav className="service-sidebar__nav" aria-label="Sibling services">
        {siblings.map((item) => (
          <NavLink
            className={({ isActive }) =>
              `service-sidebar__link${isActive ? ' is-active' : ''}`
            }
            key={item.slug}
            to={`/services/${item.slug}`}
          >
            <Icon name={item.icon} />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
