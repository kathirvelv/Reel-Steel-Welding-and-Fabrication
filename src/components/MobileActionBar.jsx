import { Phone, MessageSquare } from 'lucide-react'
import { BUSINESS } from '../data/siteData'

export default function MobileActionBar() {
  return (
    <div className="mobile-action-bar" role="region" aria-label="Quick Contact Actions">
      <a href={BUSINESS.phoneHref} className="mobile-action-btn primary">
        <Phone size={17} />
        <span>Call {BUSINESS.phoneDisplay}</span>
      </a>
      <a href={BUSINESS.smsHref} className="mobile-action-btn">
        <MessageSquare size={17} />
        <span>Text Us</span>
      </a>
    </div>
  )
}
