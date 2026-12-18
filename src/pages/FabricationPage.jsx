import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  X,
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageSquare,
  Truck,
} from 'lucide-react'
import {
  BUSINESS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  MOBILE_CAPABILITIES,
  CREDENTIALS,
} from '../data/siteData'

export default function FabricationPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredItems =
    activeCategory === 'All Projects'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <>
      {/* PAGE HEADER */}
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Portfolio &amp; Fabrication Specs</div>
          <h1 className="page-hero-title">Custom Fabrication &amp; Handrails</h1>
          <p className="page-hero-lead">
            Explore completed ornamental iron driveway gates, commercial handrails,
            floating steel staircases, and heavy farm equipment repairs built across
            Smithfield, NC and Johnston County. Click any project to inspect weld
            specifications and finishes.
          </p>
        </div>
      </section>

      {/* FILTERABLE PORTFOLIO */}
      <section className="section section-stone" id="portfolio">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter metalcraft projects">
              {PORTFOLIO_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-tab${activeCategory === category ? ' active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="filter-count">
              Showing {filteredItems.length} of {PORTFOLIO_ITEMS.length} projects
            </div>
          </div>

          <div className="portfolio-grid">
            {filteredItems.map((project) => (
              <button
                key={project.id}
                type="button"
                className="portfolio-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="portfolio-media">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={
                      project.image.includes('welder-sparks')
                        ? 'is-portrait-subject'
                        : ''
                    }
                    loading="lazy"
                  />
                  <span className="portfolio-cat-badge">{project.category}</span>
                </div>
                <div className="portfolio-body">
                  <span className="portfolio-loc">
                    <MapPin size={12} />
                    <span>{project.location}</span>
                  </span>
                  <h2 className="portfolio-title">{project.title}</h2>
                  <p className="portfolio-desc">{project.summary}</p>
                  <div className="portfolio-meta">
                    <span className="portfolio-meta-spec">{project.material}</span>
                    <span className="portfolio-view-label">View Specs &rarr;</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE ON-SITE WELDING SECTION */}
      <section className="section section-charcoal" id="mobile">
        <div className="container">
          <div className="split-grid">
            <div>
              <div className="eyebrow">Mobile On-Site Service</div>
              <h2 className="section-title">
                Field Welding Across Farms, Estates &amp; Active Jobsites
              </h2>
              <p className="section-lead">
                Our portable rig handles structural tie-ins, gate hinge rebuilds,
                heavy bucket crack repairs, trailer axles, and commercial emergency
                fixes anywhere within roughly 50 miles of Smithfield, NC.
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
                  <span>Dispatch: {BUSINESS.phoneDisplay}</span>
                </a>
                <a href={BUSINESS.smsHref} className="btn btn-outline-light">
                  <MessageSquare size={16} />
                  <span>Text Equipment Photo</span>
                </a>
              </div>
            </div>

            <div className="split-media">
              <img
                src="/images/farm-repair.jpg"
                alt="Close-up oxy-fuel torch flame heating heavy steel frame during equipment repair"
                loading="lazy"
              />
              <div className="split-media-tag">
                <div>
                  <div className="split-media-tag-title">Heavy Steel &amp; Torch Work</div>
                  <div className="split-media-tag-sub">
                    AR400 Plate &bull; 7018 Stick &bull; Oxy-Fuel &amp; Plasma
                  </div>
                </div>
                <Truck size={20} color="#F2994A" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS + CTA */}
      <section className="section section-dark" id="credentials">
        <div className="container">
          <div className="section-header">
            <div className="section-header-text">
              <div className="eyebrow">Commercial Welding Credentials</div>
              <h2 className="section-title">Standards Behind Every Weld</h2>
            </div>
            <Link to="/quote" className="btn btn-primary">
              <span>Upload Drawings for Estimate</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="credentials-grid" style={{ marginBottom: '3.25rem' }}>
            {CREDENTIALS.map((item) => (
              <div key={item.code} className="credential-card">
                <div className="credential-code">{item.code}</div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="cta-banner">
            <div className="cta-banner-copy">
              <h2>Need A Custom Gate, Handrail, Or Stair Quote?</h2>
              <p>
                Attach architectural drawings, rough sketches, or site photos and
                we&rsquo;ll follow up with clear pricing, steel specs, and lead time.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Link to="/quote" className="btn btn-primary btn-lg">
                <span>Start Quote Request</span>
                <ArrowRight size={17} />
              </Link>
              <a href={BUSINESS.smsHref} className="btn btn-outline-light btn-lg">
                <MessageSquare size={16} />
                <span>Text {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DETAIL LIGHTBOX MODAL */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="modal-media">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={
                  selectedProject.image.includes('welder-sparks')
                    ? { objectPosition: 'center 20%' }
                    : undefined
                }
              />
            </div>

            <div className="modal-body">
              <div className="eyebrow" style={{ marginBottom: '0.2rem' }}>
                {selectedProject.category} &bull; {selectedProject.location}
              </div>
              <h2 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h2>
              <p className="modal-summary">{selectedProject.summary}</p>

              <div className="modal-spec-table">
                <div className="modal-spec-row">
                  <span className="modal-spec-key">Material</span>
                  <span className="modal-spec-val">{selectedProject.material}</span>
                </div>
                <div className="modal-spec-row">
                  <span className="modal-spec-key">Finish</span>
                  <span className="modal-spec-val">{selectedProject.finish}</span>
                </div>
                <div className="modal-spec-row">
                  <span className="modal-spec-key">Dimensions</span>
                  <span className="modal-spec-val">{selectedProject.dimensions}</span>
                </div>
                <div className="modal-spec-row">
                  <span className="modal-spec-key">Weld Spec</span>
                  <span className="modal-spec-val">{selectedProject.weldSpec}</span>
                </div>
              </div>

              <ul className="modal-highlights">
                {selectedProject.highlights.map((bullet) => (
                  <li key={bullet}>
                    <CheckCircle2 size={15} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="modal-actions">
                <Link
                  to={`/quote?project=${encodeURIComponent(selectedProject.category)}`}
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedProject(null)}
                >
                  <span>Request Similar Build</span>
                  <ArrowRight size={15} />
                </Link>
                <a href={BUSINESS.phoneHref} className="btn btn-outline-light btn-sm">
                  <Phone size={14} />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
