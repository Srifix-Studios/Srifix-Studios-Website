import React, { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, Upload, FileText, CheckCircle2, AlertCircle, Loader2, MapPin } from 'lucide-react'
import Navbar from '../Navbar/Navbar'
import CtaSection from '../CtaSection'
import Footer from '../Footer'
import '../../styles/subpages.css'

// Update VITE_HR_EMAIL in .env or replace the fallback address when ready
const HR_EMAIL = import.meta.env.VITE_HR_EMAIL || 'hr@srifix.srifixstudios.com'

const DEPARTMENTS = [
  { id: 'all', label: 'All Openings' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'design', label: 'Design & 3D' },
  { id: 'growth', label: 'Marketing & Growth' },
  { id: 'hr', label: 'People & HR' },
]

const OPEN_ROLES = [
  {
    id: 'frontend-web-developer',
    department: 'engineering',
    deptLabel: 'ENGINEERING & WEB',
    type: 'Internship • Remote',
    title: 'Frontend Web Developer',
    summary:
      'Build responsive, sub-second React/Next.js web applications, interactive GSAP animations, and clean component architectures.',
    skills: ['React / Next.js', 'GSAP & CSS', 'Responsive UI', 'Performance'],
  },
  {
    id: 'backend-developer',
    department: 'engineering',
    deptLabel: 'ENGINEERING & BACKEND',
    type: 'Internship • Remote',
    title: 'Backend Developer',
    summary:
      'Develop scalable APIs, database schemas, authentication flows, and automated server workflows supporting web & AI products.',
    skills: ['Node.js / Python', 'REST & GraphQL', 'Databases', 'API Security'],
  },
  {
    id: 'ui-ux-brand-designer',
    department: 'design',
    deptLabel: 'DESIGN & BRAND',
    type: 'Internship • Remote',
    title: 'UI/UX & Brand Designer',
    summary:
      'Craft cohesive brand identity systems, high-converting web layouts, and scalable Figma design token libraries.',
    skills: ['Figma', 'Brand Systems', 'Typography', 'Prototyping'],
  },
  {
    id: 'motion-3d-artist',
    department: 'design',
    deptLabel: 'VISUAL ARTS & 3D',
    type: 'Internship • Remote',
    title: '3D & Motion Graphics Artist',
    summary:
      'Create cinematic 3D product visuals, interactive Spline/Blender assets, and scroll-driven motion sequences.',
    skills: ['Blender / Spline', 'After Effects', '3D Lighting', 'Ad Creative'],
  },
  {
    id: 'social-media-manager',
    department: 'growth',
    deptLabel: 'SOCIAL & CONTENT',
    type: 'Internship • Remote',
    title: 'Social Media Manager',
    summary:
      'Plan content calendars, manage Instagram, LinkedIn, Facebook & X channels, and coordinate Reels & carousel storytelling.',
    skills: ['Content Strategy', 'Instagram & LinkedIn', 'Reels & Hooks', 'Community'],
  },
  {
    id: 'performance-marketer',
    department: 'growth',
    deptLabel: 'DIGITAL STRATEGY',
    type: 'Internship • Remote',
    title: 'Performance Marketing Specialist',
    summary:
      'Manage Meta & Google Ads campaigns, analyze conversion funnels, and scale client ROAS with data-backed creative testing.',
    skills: ['Meta Ads', 'Google Ads', 'CRO & Analytics', 'Funnel Strategy'],
  },
  {
    id: 'hr-talent-coordinator',
    department: 'hr',
    deptLabel: 'PEOPLE & CULTURE',
    type: 'Internship • Remote',
    title: 'HR & Talent Acquisition Coordinator',
    summary:
      'Partner with studio leadership on hiring pipelines, candidate screening, onboarding, and team culture initiatives.',
    skills: ['Talent Sourcing', 'Onboarding', 'People Operations', 'Communication'],
  },
]

export default function CareersPage({ onNavigate, onOpenContact }) {
  const [activeDept, setActiveDept] = useState('all')
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: OPEN_ROLES[0].title,
    portfolio: '',
    message: '',
  })
  const [resumeFile, setResumeFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const formSectionRef = useRef(null)

  useEffect(() => {
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const visibleRoles =
    activeDept === 'all'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((r) => r.department === activeDept)

  const handleSelectRoleToApply = (roleTitle) => {
    setFormData((prev) => ({ ...prev, role: roleTitle }))
    setSubmitted(false)
    setError('')
    const target = formSectionRef.current
    if (target) {
      if (window.lenis) window.lenis.scrollTo(target, { duration: 1.0, offset: -90 })
      else target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const maxBytes = 8 * 1024 * 1024
    if (file.size > maxBytes) {
      setError('Resume file must be 8 MB or smaller (PDF, DOC, or DOCX).')
      return
    }
    setError('')
    setResumeFile(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const name = formData.fullName.trim()
    const email = formData.email.trim()
    const phone = formData.phone.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (name.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone or WhatsApp number.')
      return
    }
    if (!resumeFile) {
      setError('Please attach your resume (PDF, DOC, or DOCX).')
      return
    }

    setSubmitting(true)

    try {
      const payload = new FormData()
      payload.append('name', name)
      payload.append('email', email)
      payload.append('phone', phone)
      payload.append('role', formData.role)
      payload.append('portfolio', formData.portfolio.trim() || 'Not provided')
      payload.append('message', formData.message.trim() || 'No cover note provided')
      payload.append('attachment', resumeFile, resumeFile.name)
      payload.append('_subject', `New Job Application (${formData.role}) — ${name}`)
      payload.append('_template', 'table')
      payload.append('_captcha', 'false')

      const res = await fetch(`https://formsubmit.co/${HR_EMAIL}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
      })

      if (!res.ok) {
        throw new Error('Submission failed')
      }

      try {
        const data = await res.json()
        if (data?.success === 'false' || data?.success === false) {
          throw new Error(data?.message || 'Submission failed')
        }
      } catch (jsonErr) {
        if (jsonErr?.message && jsonErr.message !== 'Unexpected end of JSON input') {
          throw jsonErr
        }
      }

      setSubmitted(true)
      setResumeFile(null)
    } catch (err) {
      console.warn('HR application submission fallback triggered:', err)
      setError(
        `Could not send automatically right now. You can email your resume directly to ${HR_EMAIL}.`
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="sp-wrapper">
      <Navbar
        activePage="careers"
        onNavigate={onNavigate}
        onOpenContact={() => onOpenContact && onOpenContact()}
      />

      <section className="sp-hero">
        <div className="sp-hero-glow" aria-hidden="true" />
        <div className="sp-hero-inner">
          <span className="sp-eyebrow">100% Remote • Internship Openings</span>
          <h1 className="sp-hero-title">
            Build Bold Digital Craft{' '}
            <span className="sp-accent-orange">With Us.</span>
          </h1>
          <p className="sp-hero-sub">
            All open roles are 100% remote and internship-based. Explore our engineering, design,
            social media, and HR openings below and send your resume straight to our HR team.
          </p>
        </div>
      </section>

      <main className="sp-main">
        <div className="sp-filter-bar" role="tablist" aria-label="Filter open roles by department">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              type="button"
              role="tab"
              aria-selected={activeDept === dept.id}
              className={`sp-filter-pill ${activeDept === dept.id ? 'active' : ''}`}
              onClick={() => setActiveDept(dept.id)}
            >
              {dept.label}
            </button>
          ))}
        </div>

        <div className="sp-grid-3">
          {visibleRoles.map((role) => (
            <article key={role.id} className="sp-card">
              <div>
                <div className="sp-card-top">
                  <span
                    className={`sp-card-tag ${
                      role.department === 'hr' || role.department === 'growth'
                        ? 'sp-card-tag--orange'
                        : ''
                    }`}
                  >
                    {role.deptLabel}
                  </span>
                </div>

                <h2 className="sp-card-title">{role.title}</h2>
                <p
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12.5,
                    color: '#93C5FD',
                    margin: '0 0 12px',
                  }}
                >
                  <MapPin size={13} aria-hidden="true" />
                  <span>{role.type}</span>
                </p>

                <p className="sp-card-desc">{role.summary}</p>

                <div className="sp-tags">
                  {role.skills.map((skill) => (
                    <span key={skill} className="sp-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="sp-card-btn"
                onClick={() => handleSelectRoleToApply(role.title)}
              >
                <span>Apply Now</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* ── Direct Resume Application Section ── */}
        <section
          ref={formSectionRef}
          id="apply-resume"
          className="sp-apply-section"
          aria-label="Submit Resume Application"
        >
          <div className="sp-apply-header">
            <span className="sp-eyebrow" style={{ marginBottom: 12 }}>
              Direct HR Application
            </span>
            <h2 className="sp-apply-title">
              Submit Your <span className="sp-accent-blue">Resume</span>
            </h2>
            <p className="sp-apply-sub">
              Apply for an open role or pitch yourself for a future opening. Your resume is sent
              directly to our Human Resources team.
            </p>
          </div>

          {submitted ? (
            <div className="sp-form-success" role="status">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={22} color="#22C55E" />
                <strong style={{ fontSize: 17 }}>Application Sent to HR!</strong>
              </div>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: '#BBF7D0' }}>
                Thank you for applying for <strong>{formData.role}</strong>. Our HR team has
                received your resume and will reach out if your profile matches our current needs.
              </p>
              <button
                type="button"
                className="sp-filter-pill"
                style={{ alignSelf: 'flex-start', marginTop: 6 }}
                onClick={() => {
                  setSubmitted(false)
                  setFormData((prev) => ({
                    ...prev,
                    fullName: '',
                    email: '',
                    phone: '',
                    portfolio: '',
                    message: '',
                  }))
                }}
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="sp-form-grid">
                <div className="sp-form-group">
                  <label className="sp-form-label" htmlFor="career-name">
                    Full Name *
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    className="sp-form-input"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                  />
                </div>

                <div className="sp-form-group">
                  <label className="sp-form-label" htmlFor="career-email">
                    Email Address *
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    className="sp-form-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="sp-form-group">
                  <label className="sp-form-label" htmlFor="career-phone">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="career-phone"
                    type="tel"
                    className="sp-form-input"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div className="sp-form-group">
                  <label className="sp-form-label" htmlFor="career-role">
                    Role Applying For *
                  </label>
                  <select
                    id="career-role"
                    className="sp-form-select"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  >
                    {OPEN_ROLES.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                    <option value="General / Spontaneous Application">
                      General / Spontaneous Application
                    </option>
                  </select>
                </div>

                <div className="sp-form-group sp-form-group--full">
                  <label className="sp-form-label" htmlFor="career-portfolio">
                    Portfolio / GitHub / LinkedIn URL (Optional)
                  </label>
                  <input
                    id="career-portfolio"
                    type="url"
                    className="sp-form-input"
                    placeholder="https://linkedin.com/in/... or https://yourportfolio.com"
                    value={formData.portfolio}
                    onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                  />
                </div>

                <div className="sp-form-group sp-form-group--full">
                  <label className="sp-form-label" htmlFor="career-resume">
                    Upload Resume (PDF, DOC, DOCX — Max 8 MB) *
                  </label>
                  <div className="sp-file-drop">
                    <input
                      id="career-resume"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="sp-file-input"
                      onChange={handleFileChange}
                    />
                    {resumeFile ? (
                      <>
                        <FileText size={24} color="#60A5FA" />
                        <span style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>
                          {resumeFile.name}
                        </span>
                        <span style={{ fontSize: 12, color: '#94A3B8' }}>
                          {(resumeFile.size / 1024 / 1024).toFixed(2)} MB — Click to replace
                        </span>
                      </>
                    ) : (
                      <>
                        <Upload size={24} color="#60A5FA" />
                        <span style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>
                          Click or drag &amp; drop your resume here
                        </span>
                        <span style={{ fontSize: 12, color: '#94A3B8' }}>
                          Supports PDF, DOC, DOCX up to 8 MB
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="sp-form-group sp-form-group--full">
                  <label className="sp-form-label" htmlFor="career-message">
                    Short Note (Optional)
                  </label>
                  <textarea
                    id="career-message"
                    className="sp-form-textarea"
                    placeholder="Tell us briefly about your experience, work you're proud of, or notice period..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
              </div>

              {error && (
                <div className="sp-form-error" role="alert" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <AlertCircle size={18} style={{ flexShrink: 0 }} />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" className="sp-submit-btn" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Sending Application...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Resume to HR</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </section>
      </main>

      <CtaSection onOpenContact={() => onOpenContact && onOpenContact()} />

      <Footer
        onOpenContact={() => onOpenContact && onOpenContact()}
        onNavigate={onNavigate}
      />
    </div>
  )
}
