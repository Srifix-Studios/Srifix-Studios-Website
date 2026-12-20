import React, { useState, useEffect } from 'react'
import { ArrowUpRight, X, Check } from 'lucide-react'
import Navbar from '../Navbar/Navbar'
import CtaSection from '../CtaSection'
import Footer from '../Footer'
import '../../styles/subpages.css'

const WORK_CATEGORIES = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'design', label: 'Design & Brand' },
  { id: 'web', label: 'Web & AI' },
  { id: 'growth', label: 'Marketing & Media' },
]

const WORK_SHOWCASES = [
  {
    id: 'brand-identity-systems',
    serviceKey: 'brand',
    category: 'design',
    tag: '01 / BRAND IDENTITY',
    metric: 'Identity Systems',
    title: 'Brand Identity & Visual Systems',
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/figma/about/service-brand.jpg',
    summary:
      'Complete brand architecture—from distinctive logo marks and color palettes to typography systems, business stationery, and social kits.',
    deliverables: ['Logo Design', 'Brand Style Guide', 'Typography System', 'Social Media Kit'],
    challenge:
      'New and scaling businesses need a cohesive, unmistakable visual language across web, print, and social touchpoints from day one.',
    outcome: [
      'Vector logo suite with light, dark, and monochrome variations',
      'Comprehensive brand book covering color tokens, type scales, and usage rules',
      'Ready-to-launch business cards and social media profile/banner assets',
    ],
  },
  {
    id: 'ui-ux-product-design',
    serviceKey: 'uiux',
    category: 'design',
    tag: '02 / UI/UX DESIGN',
    metric: 'Figma Systems',
    title: 'UI/UX & Product Interfaces',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/figma/about/service-web.jpg',
    summary:
      'Interactive Figma prototypes, user journey mapping, and high-converting web & mobile app interfaces engineered for clarity.',
    deliverables: ['Wireframes', 'Figma Prototypes', 'Web & App UI', 'Design Tokens'],
    challenge:
      'Complex digital products lose users when flows feel cluttered or inconsistent across desktop and mobile screens.',
    outcome: [
      'End-to-end wireframes and clickable Figma prototypes before development',
      'Modular component library with clean responsive breakpoints',
      'Streamlined user journeys focused on engagement and conversion',
    ],
  },
  {
    id: 'web-development-3d',
    serviceKey: 'webdev',
    category: 'web',
    tag: '03 / WEB DEVELOPMENT',
    metric: 'Sub-Second Speed',
    title: 'Web Development & Spatial 3D',
    image: '/figma/about/service-web.jpg',
    fallbackImage: '/figma/about/service-web.jpg',
    summary:
      'Custom React, Next.js, WordPress, and Webflow builds enhanced with 60fps GSAP motion, SEO structure, and interactive 3D.',
    deliverables: ['React & Next.js', 'GSAP Motion', 'SEO Setup', 'Speed Optimization'],
    challenge:
      'Modern brand websites must stand out visually with fluid motion while still loading fast and ranking cleanly on search engines.',
    outcome: [
      'Clean, production-ready frontend architecture with zero layout shift',
      'Mobile-first responsive layouts tested across all modern viewports',
      'Search-engine-ready metadata, semantic structure, and fast asset delivery',
    ],
  },
  {
    id: 'digital-marketing-ads',
    serviceKey: 'digital-marketing',
    category: 'growth',
    tag: '04 / DIGITAL MARKETING',
    metric: 'Full-Funnel ROI',
    title: 'Digital Marketing & Performance Ads',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/figma/about/service-growth.jpg',
    summary:
      'Data-driven Google Ads and Meta Ads campaigns paired with conversion-focused landing pages and ongoing funnel optimization.',
    deliverables: ['Google Ads Setup', 'Meta Ads Setup', 'Audience Targeting', 'CRO Analytics'],
    challenge:
      'Ad spend goes to waste without tight alignment between ad creative, audience targeting, and landing-page conversion flows.',
    outcome: [
      'Structured campaign architecture across Search, Display, and Paid Social',
      'Conversion pixel tracking and transparent performance reporting',
      'Iterative creative and copy testing to lower cost per qualified lead',
    ],
  },
  {
    id: 'social-media-video',
    serviceKey: 'social-media',
    category: 'growth',
    tag: '05 / SOCIAL & MEDIA',
    metric: 'Creative Retainers',
    title: 'Social Media & Video Production',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/figma/about/service-growth.jpg',
    summary:
      'Turnkey content calendars, high-retention Reels and short-form video editing, carousels, and consistent brand storytelling.',
    deliverables: ['Content Strategy', 'Reels & Video Edit', 'Carousel Design', 'Account Growth'],
    challenge:
      'Maintaining a high-craft, consistent presence across Instagram, LinkedIn, and YouTube Shorts takes dedicated creative execution.',
    outcome: [
      'Monthly content planning tailored to brand voice and audience hooks',
      'Crisp motion graphics, dynamic captions, and scroll-stopping thumbnails',
      'Cohesive visual grid across Instagram, Facebook, and LinkedIn',
    ],
  },
  {
    id: 'creative-ai-automation',
    serviceKey: 'custom',
    category: 'web',
    tag: '06 / CREATIVE & AI',
    metric: 'Custom Scope',
    title: 'Creative Design & AI Automation',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/figma/about/service-web.jpg',
    summary:
      'Bespoke on-demand creative assets—static posts, carousels, pitch decks—combined with AI concierge chatbots and lead workflows.',
    deliverables: ['AI Chatbots', 'Lead Automation', 'Static & Carousels', 'Pitch Decks'],
    challenge:
      'Growing teams need both rapid day-to-day design deliverables and smart automation that captures leads 24/7.',
    outcome: [
      'Custom AI assistants trained on your studio or product pricing & FAQs',
      'Direct WhatsApp, email, and calendar booking workflow integrations',
      'Flexible per-deliverable creative production scaled to your roadmap',
    ],
  },
]

export default function WorkPage({ onNavigate, onOpenContact }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedWork, setSelectedWork] = useState(null)

  useEffect(() => {
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const visibleWork =
    activeCategory === 'all'
      ? WORK_SHOWCASES
      : WORK_SHOWCASES.filter((item) => item.category === activeCategory)

  return (
    <div className="sp-wrapper">
      <Navbar
        activePage="work"
        onNavigate={onNavigate}
        onOpenContact={() => onOpenContact && onOpenContact()}
      />

      <section className="sp-hero">
        <div className="sp-hero-glow" aria-hidden="true" />
        <div className="sp-hero-inner">
          <span className="sp-eyebrow">What We Build</span>
          <h1 className="sp-hero-title">
            Crafted for Impact.{' '}
            <span className="sp-accent-blue">Built to Scale.</span>
          </h1>
          <p className="sp-hero-sub">
            Explore the core creative, engineering, and growth capabilities we deliver across brand
            identity, interactive web &amp; 3D, performance marketing, and AI automation.
          </p>
        </div>
      </section>

      <main className="sp-main">
        <div className="sp-filter-bar" role="tablist" aria-label="Filter capabilities by category">
          {WORK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`sp-filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="work-showcase-grid">
          {visibleWork.map((item) => (
            <button
              key={item.id}
              type="button"
              className="work-showcase-card"
              onClick={() => setSelectedWork(item)}
              aria-label={`Explore ${item.title}`}
            >
              <div className="work-showcase-media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="work-showcase-img"
                  loading="lazy"
                  onError={(e) => {
                    if (
                      item.fallbackImage &&
                      e.currentTarget.src !== window.location.origin + item.fallbackImage
                    ) {
                      e.currentTarget.src = item.fallbackImage
                    }
                  }}
                />
                <div className="work-showcase-overlay">
                  <span className="work-showcase-pill">
                    <span>Explore Scope</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="work-showcase-meta">
                <span className="work-showcase-title">{item.title}</span>
                <span className="work-showcase-sub">{item.metric}</span>
              </div>
            </button>
          ))}
        </div>
      </main>

      <CtaSection onOpenContact={() => onOpenContact && onOpenContact()} />

      <Footer
        onOpenContact={() => onOpenContact && onOpenContact()}
        onNavigate={onNavigate}
      />

      {selectedWork && (
        <div
          className="sp-modal-overlay"
          onClick={() => setSelectedWork(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.title}
        >
          <div className="sp-modal-card" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button
              type="button"
              className="sp-modal-close"
              onClick={() => setSelectedWork(null)}
              aria-label="Close scope details"
            >
              <X size={18} />
            </button>

            <span className="sp-card-tag">
              {selectedWork.tag} • {selectedWork.metric}
            </span>
            <h2 className="sp-apply-title" style={{ marginTop: 10 }}>
              {selectedWork.title}
            </h2>
            <p className="sp-card-desc" style={{ color: '#CBD5E1' }}>
              {selectedWork.challenge}
            </p>

            <h3
              style={{
                fontSize: 13,
                color: '#93C5FD',
                marginBottom: 12,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              What We Deliver
            </h3>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '0 0 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              {selectedWork.outcome.map((line) => (
                <li
                  key={line}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    color: '#E2E8F0',
                    fontSize: 14.5,
                  }}
                >
                  <Check size={16} style={{ color: '#22C55E', marginTop: 3, flexShrink: 0 }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="sp-submit-btn"
              style={{ marginTop: 4, width: '100%' }}
              onClick={() => {
                const srv = selectedWork.serviceKey
                setSelectedWork(null)
                if (onOpenContact) onOpenContact(srv)
              }}
            >
              <span>Start This Project</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
