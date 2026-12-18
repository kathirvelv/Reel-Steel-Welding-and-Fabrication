import { Link } from 'react-router-dom'
import {
  Phone,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Truck,
  Ruler,
  MapPin,
  Wrench,
  Sparkles,
} from 'lucide-react'
import {
  BUSINESS,
  CORE_SERVICES,
  MOBILE_CAPABILITIES,
  CREDENTIALS,
  PROCESS_STEPS,
} from '../data/siteData'

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <img src="/images/hero-welding.jpg" alt="" />
        </div>
        <div className="hero-overlay" aria-hidden="true" />

        <div className="container hero-content">
          <div>
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>{BUSINESS.city} &bull; Shop &amp; Mobile Welding</span>
            </div>

            <h1 className="hero-title">
              Forged Steel.
              <br />
              <span className="hero-title-accent">Built To Outlast</span>
              <br />
              The Structure.
            </h1>

            <p className="hero-subtitle">
              Custom ornamental iron driveway gates, code-compliant commercial
              handrails, steel staircases, and heavy farm equipment repairs —
              fabricated in Smithfield, NC or welded directly on your jobsite.
            </p>

            <div className="hero-ctas">
              <Link to="/quote" className="btn btn-primary btn-lg">
                <span>Upload Drawings &amp; Get Quote</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/fabrication" className="btn btn-outline-light btn-lg">
                <span>Explore Metalcraft Portfolio</span>
              </Link>
            </div>

            <div className="hero-quick-contact">
              <a href={BUSINESS.phoneHref} className="hero-contact-link">
                <Phone size={15} />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <a href={BUSINESS.smsHref} className="hero-contact-link">
                <MessageSquare size={15} />
                <span>Text Photo for Estimate</span>
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Reel Steel Quick Credentials">
            <div className="hero-card-top">
              <div className="hero-card-emblem">
                <img src="/images/reel-steel-logo.jpg" alt="Reel Steel RS emblem" />
              </div>
              <div>
                <div className="hero-card-title">{BUSINESS.name}</div>
                <div className="hero-card-meta">AWS D1.1 &bull; Johnston County NC</div>
              </div>
            </div>

            <div className="hero-card-stats">
              <div>
                <div className="hero-stat-value">50 MI</div>
                <div className="hero-stat-label">Mobile weld radius</div>
              </div>
              <div>
                <div className="hero-stat-value">1-TAP</div>
                <div className="hero-stat-label">Direct fabricator line</div>
              </div>
              <div>
                <div className="hero-stat-value">MIG/TIG</div>
                <div className="hero-stat-label">&amp; 7018 Stick field rig</div>
              </div>
              <div>
                <div className="hero-stat-value">ADA/IBC</div>
                <div className="hero-stat-label">Code-built handrails</div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip" aria-label="Key Service Highlights">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <div className="trust-icon">
                <ShieldCheck size={18} />
              </div>
              <div>
                <div className="trust-title">Commercial Ready</div>
                <div className="trust-desc">Structural weld quality &amp; clean inspections</div>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <Truck size={18} />
              </div>
              <div>
                <div className="trust-title">Mobile On-Site Rig</div>
                <div className="trust-desc">Self-powered field welding &amp; farm dispatch</div>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <Ruler size={18} />
              </div>
              <div>
                <div className="trust-title">Custom Drawings</div>
                <div className="trust-desc">Submit CAD, sketches, or phone measurements</div>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <Wrench size={18} />
              </div>
              <div>
                <div className="trust-title">Shop &amp; Field Repair</div>
                <div className="trust-desc">Gates, railings, trailers &amp; heavy buckets</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES (Warm Stone Editorial Contrast) */}
      <section className="section section-stone">
        <div className="container">
          <div className="section-header">
            <div className="section-header-text">
              <div className="eyebrow">Metalcraft Capabilities</div>
              <h2 className="section-title">
                Custom Steelwork Engineered For Estates, Farms &amp; Commercial Sites
              </h2>
              <p className="section-lead">
                From arched ornamental iron driveway gates to heavy-duty structural
                staircases and field equipment repairs, every piece is cut, fit,
                welded, and finished for long-term durability.
              </p>
            </div>
            <Link to="/fabrication" className="btn btn-ghost-dark">
              <span>View Full Portfolio</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="services-grid">
            {CORE_SERVICES.map((service) => (
              <article key={service.id} className="service-card">
                <div className="service-card-media">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="service-num-badge">{service.number}</span>
                </div>
                <div className="service-card-body">
                  <div className="service-card-sub">{service.subtitle}</div>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-desc">{service.description}</p>
                  <div className="spec-chip-row">
                    {service.specs.map((spec) => (
                      <span key={spec} className="spec-chip">
                        {spec}
                      </span>
                    ))}
                  </div>
                  <div className="service-card-footer">
                    <Link to="/fabrication#portfolio" className="inline-link">
                      <span>See Related Builds</span>
                      <ArrowRight size={15} />
                    </Link>
                    <Link
                      to={`/quote?project=${encodeURIComponent(service.title)}`}
                      className="btn btn-outline-dark btn-sm"
                    >
                      Quote This
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE ON-SITE WELDING OVERVIEW */}
      <section className="section section-charcoal">
        <div className="container">
          <div className="split-grid">
            <div className="split-media">
              <img
                src="/images/welder-sparks.jpg"
                alt="Welder wearing protective Speedglas helmet executing sparks-flying structural weld"
                loading="lazy"
              />
              <div className="split-media-tag">
                <div>
                  <div className="split-media-tag-title">On-Site Field Dispatch</div>
                  <div className="split-media-tag-sub">
                    Smithfield &bull; Selma &bull; Clayton &bull; Benson &bull; Four Oaks
                  </div>
                </div>
                <Sparkles size={20} color="#F2994A" aria-hidden="true" />
              </div>
            </div>

            <div>
              <div className="eyebrow">Mobile Welding Service</div>
              <h2 className="section-title">
                Can&rsquo;t Haul It To The Shop? We Bring The Arc To You.
              </h2>
              <p className="section-lead">
                Downtime on a farm implement, commercial loading dock, or steel
                trailer frame costs real money. Our self-contained mobile welding
                rig rolls straight to your property or jobsite ready for heavy
                structural repair.
              </p>

              <div className="capability-list">
                {MOBILE_CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="capability-item">
                    <h3>{cap.title}</h3>
                    <p>{cap.detail}</p>
                  </div>
                ))}
              </div>

              <div className="split-actions">
                <a href={BUSINESS.phoneHref} className="btn btn-primary">
                  <Phone size={16} />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <a href={BUSINESS.smsHref} className="btn btn-outline-light">
                  <MessageSquare size={16} />
                  <span>Text Repair Photo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMERCIAL WELDING CREDENTIALS */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div className="section-header-text">
              <div className="eyebrow">Commercial Contractor Credentials</div>
              <h2 className="section-title">
                Built For General Contractors, Property Managers &amp; Inspectors
              </h2>
              <p className="section-lead">
                Clear scope documentation, structural weld discipline, and dependable
                field coordination across commercial builds and custom residential
                installations.
              </p>
            </div>
          </div>

          <div className="credentials-grid">
            {CREDENTIALS.map((item) => (
              <div key={item.code} className="credential-card">
                <div className="credential-code">{item.code}</div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section section-stone">
        <div className="container">
          <div className="section-header">
            <div className="section-header-text">
              <div className="eyebrow">How We Work</div>
              <h2 className="section-title">From Sketch To Installed Steel</h2>
              <p className="section-lead">
                Skip chasing social media DMs. Submit drawings or dimensions once,
                review a clear quote, and track clean fabrication through final
                anchor installation.
              </p>
            </div>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process-card">
                <div className="process-num">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA + CTA BANNER */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div className="section-header-text">
              <div className="eyebrow">Local North Carolina Service Area</div>
              <h2 className="section-title">Proudly Serving Johnston County &amp; Beyond</h2>
              <p className="section-lead">
                Based in Smithfield, NC with mobile welding coverage and custom
                gate/handrail installation throughout Eastern NC and the Triangle.
              </p>
              <div className="area-pills">
                {BUSINESS.serviceAreas.map((town) => (
                  <span key={town} className="area-pill">
                    <MapPin size={12} color="#F2994A" />
                    <span>{town}, NC</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="cta-banner">
            <div className="cta-banner-copy">
              <h2>Have A Drawing, Spec Sheet, Or Repair Photo?</h2>
              <p>
                Upload files directly through our quote form for custom gates,
                handrails, staircases, or commercial fabrication — or tap to call
                or text {BUSINESS.phoneDisplay} right now.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Link to="/quote" className="btn btn-primary btn-lg">
                <span>Request Custom Quote</span>
                <ArrowRight size={17} />
              </Link>
              <a href={BUSINESS.phoneHref} className="btn btn-outline-light btn-lg">
                <Phone size={16} />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
