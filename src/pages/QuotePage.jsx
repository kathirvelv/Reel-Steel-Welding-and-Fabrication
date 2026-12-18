import { useMemo, useRef, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  X,
  CheckCircle2,
  Phone,
  MessageSquare,
  MapPin,
  ShieldCheck,
  Clock,
  ArrowRight,
} from 'lucide-react'
import { BUSINESS, MATERIAL_OPTIONS, PROJECT_TYPES } from '../data/siteData'

const ACCEPTED_EXTENSIONS = ['pdf', 'png', 'jpg', 'jpeg', 'webp', 'svg', 'dwg', 'dxf']
const MAX_FILE_SIZE_MB = 15
const MAX_FILES = 6

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function QuotePage() {
  const [searchParams] = useSearchParams()
  const preselected = searchParams.get('project') || ''

  const matchedProject = useMemo(() => {
    if (!preselected) return PROJECT_TYPES[0]
    const lower = preselected.toLowerCase()
    return (
      PROJECT_TYPES.find((p) => p.toLowerCase().includes(lower) || lower.includes(p.split(' ')[0].toLowerCase())) ||
      PROJECT_TYPES[0]
    )
  }, [preselected])

  const [form, setForm] = useState({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    location: 'Smithfield, NC',
    projectType: matchedProject,
    serviceLocation: 'Shop Fabrication + Install',
    material: MATERIAL_OPTIONS[0],
    dimensions: '',
    timeline: 'Flexible (2–4 weeks)',
    details: '',
  })
  const [files, setFiles] = useState([])
  const [fileError, setFileError] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const fileInputRef = useRef(null)

  const handleFieldChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const addFiles = (incomingList) => {
    setFileError('')
    const incoming = Array.from(incomingList || [])
    if (!incoming.length) return

    if (files.length + incoming.length > MAX_FILES) {
      setFileError(`You can attach up to ${MAX_FILES} drawings or photos.`)
      return
    }

    const accepted = []
    for (const file of incoming) {
      const ext = file.name.split('.').pop()?.toLowerCase() || ''
      if (!ACCEPTED_EXTENSIONS.includes(ext)) {
        setFileError(
          `Unsupported file "${file.name}". Allowed: ${ACCEPTED_EXTENSIONS.join(', ').toUpperCase()}.`
        )
        continue
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setFileError(`"${file.name}" exceeds the ${MAX_FILE_SIZE_MB} MB limit.`)
        continue
      }
      const duplicate = files.some((f) => f.name === file.name && f.size === file.size)
      if (!duplicate) {
        accepted.push({
          id: `${file.name}-${file.size}-${Date.now()}`,
          file,
          name: file.name,
          size: file.size,
          isImage: file.type.startsWith('image/'),
        })
      }
    }

    if (accepted.length) {
      setFiles((prev) => [...prev, ...accepted])
    }
  }

  const removeFile = (id) => {
    setFiles((prev) => prev.filter((item) => item.id !== id))
    setFileError('')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your name.'
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a phone number for follow-up.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter an email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.details.trim() || form.details.trim().length < 15) {
      nextErrors.details = 'Please briefly describe your project scope (at least 15 characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const referenceCode = `RS-${Math.floor(100000 + Math.random() * 900000)}`
    setSubmittedData({
      referenceCode,
      ...form,
      attachedFiles: files.map((f) => `${f.name} (${formatBytes(f.size)})`),
      submittedAt: new Date().toLocaleString(),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setSubmittedData(null)
    setFiles([])
    setFileError('')
    setErrors({})
    setForm((prev) => ({
      ...prev,
      dimensions: '',
      details: '',
    }))
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Custom Fabrication Estimate</div>
          <h1 className="page-hero-title">Request A Quote &amp; Upload Drawings</h1>
          <p className="page-hero-lead">
            Send measurements, hand sketches, CAD drawings (DWG/DXF/PDF), or jobsite
            photos directly. We reply with clear steel specs, finish options, and
            realistic turnaround — or call/text {BUSINESS.phoneDisplay} for rapid
            mobile welding dispatch.
          </p>
        </div>
      </section>

      <section className="section section-stone">
        <div className="container">
          <div className="quote-layout">
            {/* MAIN FORM CARD */}
            <div className="quote-card">
              {submittedData ? (
                <div className="success-panel" role="status" aria-live="polite">
                  <div className="success-icon">
                    <CheckCircle2 size={32} />
                  </div>
                  <h2>Quote Request Received</h2>
                  <p>
                    Thank you, <strong>{submittedData.fullName}</strong>. Your
                    fabrication request has been logged locally as reference{' '}
                    <strong style={{ fontFamily: 'var(--font-mono)' }}>
                      {submittedData.referenceCode}
                    </strong>
                    . For fastest confirmation, feel free to call or text{' '}
                    {BUSINESS.phoneDisplay} referencing that number.
                  </p>

                  <div className="success-summary">
                    <div>
                      <span>Project Type</span>
                      <strong>{submittedData.projectType}</strong>
                    </div>
                    <div>
                      <span>Service Option</span>
                      <strong>{submittedData.serviceLocation}</strong>
                    </div>
                    <div>
                      <span>Material</span>
                      <strong>{submittedData.material}</strong>
                    </div>
                    <div>
                      <span>Location</span>
                      <strong>{submittedData.location}</strong>
                    </div>
                    <div>
                      <span>Timeline</span>
                      <strong>{submittedData.timeline}</strong>
                    </div>
                    <div>
                      <span>Files Attached</span>
                      <strong>
                        {submittedData.attachedFiles.length > 0
                          ? `${submittedData.attachedFiles.length} file(s)`
                          : 'None'}
                      </strong>
                    </div>
                  </div>

                  <p
                    style={{
                      marginTop: '1rem',
                      fontSize: '0.8rem',
                      color: '#636b78',
                    }}
                  >
                    Note: This site is ready for backend form wiring (e.g., Formspree,
                    Resend, or Vercel Serverless Function) to email drawings directly
                    to the shop inbox.
                  </p>

                  <div className="success-actions">
                    <a href={BUSINESS.phoneHref} className="btn btn-primary">
                      <Phone size={16} />
                      <span>Call {BUSINESS.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline-dark"
                      onClick={resetForm}
                    >
                      Submit Another Request
                    </button>
                    <Link to="/fabrication" className="btn btn-ghost-dark">
                      <span>Browse Portfolio</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="quote-card-header">
                    <h2>Project &amp; Spec Details</h2>
                    <p>
                      Required fields are marked with{' '}
                      <span style={{ color: 'var(--accent-deep)', fontWeight: 700 }}>*</span>
                      . Drawings and jobsite photos help us quote accurately the first
                      time.
                    </p>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="fullName" className="form-label">
                        Full Name <span className="req">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        className={`form-control${errors.fullName ? ' has-error' : ''}`}
                        placeholder="e.g., Michael Carter"
                        value={form.fullName}
                        onChange={handleFieldChange}
                      />
                      {errors.fullName && (
                        <span className="form-error">{errors.fullName}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="company" className="form-label">
                        Company / Farm (Optional)
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        className="form-control"
                        placeholder="Residential, farm, or GC firm"
                        value={form.company}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        Phone Number <span className="req">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className={`form-control${errors.phone ? ' has-error' : ''}`}
                        placeholder="(919) 555-0148"
                        value={form.phone}
                        onChange={handleFieldChange}
                      />
                      {errors.phone && (
                        <span className="form-error">{errors.phone}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email Address <span className="req">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={`form-control${errors.email ? ' has-error' : ''}`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleFieldChange}
                      />
                      {errors.email && (
                        <span className="form-error">{errors.email}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="projectType" className="form-label">
                        Project Category
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        className="form-control"
                        value={form.projectType}
                        onChange={handleFieldChange}
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="location" className="form-label">
                        Project City / Area
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        className="form-control"
                        placeholder="Smithfield, NC"
                        value={form.location}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div className="form-group full">
                      <span className="form-label">Service Mode</span>
                      <div className="radio-row">
                        {[
                          'Shop Fabrication + Install',
                          'Mobile On-Site Welding',
                        ].map((option) => (
                          <label
                            key={option}
                            className={`radio-card${
                              form.serviceLocation === option ? ' selected' : ''
                            }`}
                          >
                            <input
                              type="radio"
                              name="serviceLocation"
                              value={option}
                              checked={form.serviceLocation === option}
                              onChange={handleFieldChange}
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="material" className="form-label">
                        Preferred Material / Finish
                      </label>
                      <select
                        id="material"
                        name="material"
                        className="form-control"
                        value={form.material}
                        onChange={handleFieldChange}
                      >
                        {MATERIAL_OPTIONS.map((mat) => (
                          <option key={mat} value={mat}>
                            {mat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="timeline" className="form-label">
                        Target Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        className="form-control"
                        value={form.timeline}
                        onChange={handleFieldChange}
                      >
                        <option value="Urgent / Emergency Repair">
                          Urgent / Emergency Repair
                        </option>
                        <option value="Within 1–2 weeks">Within 1–2 weeks</option>
                        <option value="Flexible (2–4 weeks)">
                          Flexible (2–4 weeks)
                        </option>
                        <option value="Planning / Commercial Bid">
                          Planning / Commercial Bid
                        </option>
                      </select>
                    </div>

                    <div className="form-group full">
                      <label htmlFor="dimensions" className="form-label">
                        Approx. Dimensions / Linear Footage (Optional)
                      </label>
                      <input
                        id="dimensions"
                        name="dimensions"
                        type="text"
                        className="form-control"
                        placeholder="e.g., 16 ft double swing gate, 6 ft center arch, or 24 ft step handrail"
                        value={form.dimensions}
                        onChange={handleFieldChange}
                      />
                    </div>

                    {/* DRAWING / SPEC UPLOAD */}
                    <div className="form-group full">
                      <span className="form-label">
                        Upload Drawings, Blueprints, or Jobsite Photos
                      </span>
                      <div
                        className={`dropzone${isDragging ? ' is-dragging' : ''}`}
                        onDragOver={(e) => {
                          e.preventDefault()
                          setIsDragging(true)
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.dwg,.dxf"
                          className="dropzone-input"
                          aria-label="Upload drawings or specification files"
                          onChange={(e) => {
                            addFiles(e.target.files)
                            if (fileInputRef.current) fileInputRef.current.value = ''
                          }}
                        />
                        <div className="dropzone-icon">
                          <UploadCloud size={22} />
                        </div>
                        <div className="dropzone-title">
                          Drag &amp; drop files here, or click to browse
                        </div>
                        <div className="dropzone-sub">
                          Attach sketches, gate elevation plans, CAD drawings, or photos
                        </div>
                        <div className="dropzone-hint">
                          PDF, PNG, JPG, SVG, DWG, DXF &bull; Max {MAX_FILES} files &bull; Up to{' '}
                          {MAX_FILE_SIZE_MB} MB each
                        </div>
                      </div>

                      {fileError && (
                        <span className="form-error" role="alert">
                          {fileError}
                        </span>
                      )}

                      {files.length > 0 && (
                        <ul className="file-list" aria-label="Attached files">
                          {files.map((item) => (
                            <li key={item.id} className="file-item">
                              <div className="file-item-info">
                                <span className="file-item-icon">
                                  {item.isImage ? (
                                    <ImageIcon size={17} />
                                  ) : (
                                    <FileText size={17} />
                                  )}
                                </span>
                                <div style={{ minWidth: 0 }}>
                                  <div className="file-item-name">{item.name}</div>
                                  <div className="file-item-size">
                                    {formatBytes(item.size)}
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                className="file-remove-btn"
                                onClick={() => removeFile(item.id)}
                                aria-label={`Remove ${item.name}`}
                              >
                                <X size={15} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="form-group full">
                      <label htmlFor="details" className="form-label">
                        Project Scope &amp; Notes <span className="req">*</span>
                      </label>
                      <textarea
                        id="details"
                        name="details"
                        className={`form-control${errors.details ? ' has-error' : ''}`}
                        placeholder="Tell us about pillar materials, gate opener needs, stair slope, equipment model, or commercial bid deadline..."
                        value={form.details}
                        onChange={handleFieldChange}
                      />
                      {errors.details && (
                        <span className="form-error">{errors.details}</span>
                      )}
                    </div>

                    <div className="form-group full" style={{ marginTop: '0.4rem' }}>
                      <button type="submit" className="btn btn-primary btn-lg">
                        <span>Submit Custom Quote Request</span>
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="quote-sidebar">
              <div className="sidebar-card">
                <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                  1-Tap Direct Line
                </div>
                <h3>Prefer To Talk Or Text?</h3>
                <p>
                  For urgent mobile equipment repair or a quick rough estimate,
                  reach out straight to the shop with a tap.
                </p>
                <div className="sidebar-action-stack">
                  <a href={BUSINESS.phoneHref} className="btn btn-primary">
                    <Phone size={16} />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                  <a href={BUSINESS.smsHref} className="btn btn-outline-light">
                    <MessageSquare size={16} />
                    <span>Text Photo for Quote</span>
                  </a>
                </div>
              </div>

              <div className="sidebar-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={18} color="#F2994A" />
                  <span>Shop &amp; Field Hours</span>
                </h3>
                <div className="hours-list">
                  {BUSINESS.hours.map((row) => (
                    <div key={row.label} className="hours-row">
                      <span className="hours-day">{row.label}</span>
                      <span className="hours-val">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sidebar-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={18} color="#F2994A" />
                  <span>Service Area</span>
                </h3>
                <p>
                  Operating from <strong>{BUSINESS.city}</strong> across Johnston
                  County, Clayton, Selma, Benson, Four Oaks, Garner, Raleigh &amp;
                  Goldsboro.
                </p>
                <div
                  style={{
                    marginTop: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.84rem',
                    color: '#cfd4dc',
                  }}
                >
                  <ShieldCheck size={16} color="#F2994A" />
                  <span>Commercial bids &amp; contractor scopes welcome</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
