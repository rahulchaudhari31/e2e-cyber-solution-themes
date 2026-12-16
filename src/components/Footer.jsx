import { Link } from 'react-router-dom'
import NewsletterForm from './NewsletterForm'
import { content } from '../data/content'

const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__mark">E2E <span>Cyber Solutions</span></div>
          <p className="site-footer__tag">{content.brand.tagline}</p>
          <div className="site-footer__contact">
            <a href="tel:01212710369">0121 271 0369</a>
            <a href="mailto:info@e2ecybersolutions.com">info@e2ecybersolutions.com</a>
            <p>1204b Stratford Road, Birmingham, B28 8HN</p>
          </div>
        </div>

        <div className="site-footer__nav">
          <p className="site-footer__heading">Navigate</p>
          <ul>
            {nav.map((item) => (
              <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="site-footer__newsletter">
          <p className="site-footer__heading">Stay in the loop</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} E2E Cyber Solutions. All rights reserved.</span>
        <span className="site-footer__bottom-note">Built with care in Birmingham, UK.</span>
      </div>
    </footer>
  )
}
