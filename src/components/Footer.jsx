import { Link } from 'react-router-dom'
import { Phone, MessageSquare, MapPin, ShieldCheck } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { BUSINESS } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="Reel Steel Home">
              <BrandLogo variant="image" />
            </Link>
            <p className="footer-brand-desc">
              Precision custom metal fabrication, ornamental iron driveway gates,
              commercial handrails, staircases, farm equipment repairs, and mobile
              on-site welding serving {BUSINESS.region}.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
              <a href={BUSINESS.phoneHref} className="btn btn-primary btn-sm">
                <Phone size={14} />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <a href={BUSINESS.smsHref} className="btn btn-outline-light btn-sm">
                <MessageSquare size={14} />
                <span>Text Us</span>
              </a>
            </div>
          </div>

          <div>
            <div className="footer-heading">Pages</div>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/fabrication">Custom Fabrication &amp; Handrails</Link></li>
              <li><Link to="/quote">Request a Quote</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Capabilities</div>
            <ul className="footer-links">
              <li><Link to="/fabrication#portfolio">Ornamental Driveway Gates</Link></li>
              <li><Link to="/fabrication#portfolio">Commercial Handrails</Link></li>
              <li><Link to="/fabrication#portfolio">Steel Staircases</Link></li>
              <li><Link to="/fabrication#mobile">Mobile On-Site Welding</Link></li>
              <li><Link to="/fabrication#portfolio">Farm Equipment Repair</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Direct Contact</div>
            <div className="footer-contact-list">
              <a href={BUSINESS.phoneHref}>
                <Phone size={15} />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a href={BUSINESS.smsHref}>
                <MessageSquare size={15} />
                <span>SMS / Photo Estimates</span>
              </a>
              <span className="footer-contact-item">
                <MapPin size={15} />
                <span>{BUSINESS.city}</span>
              </span>
              <span className="footer-contact-item">
                <ShieldCheck size={15} />
                <span>AWS D1.1 Structural Standards</span>
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {BUSINESS.fullName}. All rights reserved.
          </span>
          <span>Serving {BUSINESS.region}</span>
        </div>
      </div>
    </footer>
  )
}
