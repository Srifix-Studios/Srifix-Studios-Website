import React, { useState, useEffect, useMemo } from 'react'
import { ArrowUpRight, Search, Clock, X } from 'lucide-react'
import Navbar from '../Navbar/Navbar'
import CtaSection from '../CtaSection'
import Footer from '../Footer'
import '../../styles/subpages.css'

const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Articles' },
  { id: 'design', label: 'Design & Brand' },
  { id: 'engineering', label: 'Engineering & 3D' },
  { id: 'growth', label: 'Growth & AI' },
]

const ARTICLES = [
  {
    id: 'spatial-ui-performance',
    featured: true,
    category: 'engineering',
    tag: 'ENGINEERING & 3D',
    readTime: '6 min read',
    date: 'Nov 2026',
    title: 'Designing 60fps Spatial Web Experiences Without Hurting Core Web Vitals',
    excerpt:
      'How we combine GSAP timelines, GPU-composited transforms, and lightweight WebGL scenes so ambitious brand sites load in under a second.',
    tags: ['WebGL', 'GSAP', 'Core Web Vitals'],
    content: [
      'High-impact motion and 3D depth should never come at the expense of scroll responsiveness or mobile battery life. The secret lies in isolating heavy raster passes from scroll-scrubbed timelines.',
      'Instead of animating layout properties like top, left, or Gaussian blur filters during scroll, we stick strictly to GPU-composited transforms (translate3d, scale, opacity) and guard React state updates so components only re-render on discrete milestones.',
      'On mobile viewports, we automatically trade heavy pinned scroll choreography for clean staggered reveals—preserving the visual craft while keeping every card immediately accessible.',
    ],
  },
  {
    id: 'brand-architecture-founders',
    featured: false,
    category: 'design',
    tag: 'DESIGN & BRAND',
    readTime: '5 min read',
    date: 'Nov 2026',
    title: 'Why Early-Stage Startups Outgrow Templates Faster Than They Expect',
    excerpt:
      'A repeatable framework for building bespoke typography, color tokens, and modular design systems that scale with your product.',
    tags: ['Brand Systems', 'Typography', 'Design Tokens'],
    content: [
      'When your product looks identical to ten competitors using the same UI kit, price becomes your only differentiator. Bespoke brand architecture creates immediate category authority.',
      'At Srifix Studios, we build brand systems around mathematical type scales, intentional contrast, and reusable Figma-to-code tokens so your marketing site and product UI speak one visual language.',
    ],
  },
  {
    id: 'ai-workflows-growth',
    featured: false,
    category: 'growth',
    tag: 'GROWTH & AI',
    readTime: '4 min read',
    date: 'Oct 2026',
    title: 'Turning Static Lead Forms Into High-Converting AI Concierge Funnels',
    excerpt:
      'Practical lessons from pairing conversational AI assistants with direct WhatsApp & booking flows to capture high-intent leads.',
    tags: ['AI Automation', 'CRO', 'Lead Gen'],
    content: [
      'Modern buyers rarely want to wait 48 hours for an email reply just to ask about pricing ranges or timelines. Instant, structured answers keep momentum high.',
      'By pairing transparent service scopes with guided discovery booking and instant WhatsApp routing, teams shorten sales cycles and qualify leads before the first call even starts.',
    ],
  },
  {
    id: 'motion-microphysics',
    featured: false,
    category: 'design',
    tag: 'DESIGN & BRAND',
    readTime: '5 min read',
    date: 'Oct 2026',
    title: 'Micro-Physics That Make Digital Interfaces Feel Tactile and Alive',
    excerpt:
      'From subtle cursor spotlights to spring-loaded hover states—why small interaction details drive disproportionate brand trust.',
    tags: ['Micro-Interactions', 'UI Craft', 'Motion'],
    content: [
      'Users judge product reliability within milliseconds. Crisp button feedback, restrained ambient glow, and purposeful hover reveals signal engineering rigor.',
      'Every interaction in our studio is tuned to feel responsive without ever slowing down navigation or obscuring content.',
    ],
  },
  {
    id: 'performance-creative-ads',
    featured: false,
    category: 'growth',
    tag: 'GROWTH & AI',
    readTime: '7 min read',
    date: 'Sep 2026',
    title: 'Creative-First Paid Acquisition: Fighting Ad Fatigue With Modular 3D Hooks',
    excerpt:
      'How structured visual variations and rapid creative testing keep Meta and Google acquisition costs predictable as you scale.',
    tags: ['Paid Media', '3D Motion', 'ROAS'],
    content: [
      'Targeting algorithms are largely commoditized—creative is now the primary lever for lowering acquisition costs. Modular 3D hooks allow brands to test 5x more concepts without reshooting.',
      'Pairing tight visual storytelling with clear landing-page continuity ensures clicks convert into pipeline rather than bouncing.',
    ],
  },
]

export default function BlogPage({ onNavigate, onOpenContact }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedArticle, setSelectedArticle] = useState(null)

  useEffect(() => {
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const featuredArticle = ARTICLES.find((a) => a.featured)

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return ARTICLES.filter((article) => {
      if (activeCategory !== 'all' && article.category !== activeCategory) return false
      if (!q) return true
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [activeCategory, searchQuery])

  return (
    <div className="sp-wrapper">
      <Navbar
        activePage="blog"
        onNavigate={onNavigate}
        onOpenContact={() => onOpenContact && onOpenContact()}
      />

      <section className="sp-hero">
        <div className="sp-hero-glow" aria-hidden="true" />
        <div className="sp-hero-inner">
          <span className="sp-eyebrow">Studio Dispatch</span>
          <h1 className="sp-hero-title">
            Insights on{' '}
            <span className="sp-accent-blue">Design</span>,{' '}
            <span className="sp-accent-orange">Code</span> &amp; Growth.
          </h1>
          <p className="sp-hero-sub">
            Practical perspectives from our team on brand architecture, spatial web engineering,
            and high-converting digital growth systems.
          </p>
        </div>
      </section>

      <main className="sp-main">
        {featuredArticle && activeCategory === 'all' && !searchQuery && (
          <article className="sp-featured-article">
            <div>
              <div className="sp-featured-meta">
                <span className="sp-card-tag">{featuredArticle.tag}</span>
                <span>•</span>
                <span>{featuredArticle.date}</span>
                <span>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={13} /> {featuredArticle.readTime}
                </span>
              </div>
              <h2 className="sp-featured-title">{featuredArticle.title}</h2>
              <p className="sp-card-desc" style={{ color: '#CBD5E1' }}>
                {featuredArticle.excerpt}
              </p>
              <button
                type="button"
                className="sp-submit-btn"
                style={{ marginTop: 6 }}
                onClick={() => setSelectedArticle(featuredArticle)}
              >
                <span>Read Featured Article</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="sp-featured-visual">
              <span className="sp-card-tag sp-card-tag--orange">KEY TAKEAWAYS</span>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: '#E2E8F0' }}>
                {featuredArticle.content[0]}
              </p>
              <div className="sp-tags" style={{ marginBottom: 0 }}>
                {featuredArticle.tags.map((t) => (
                  <span key={t} className="sp-tag">{t}</span>
                ))}
              </div>
            </div>
          </article>
        )}

        <div className="sp-blog-controls">
          <div className="sp-filter-bar" role="tablist" aria-label="Filter articles">
            {BLOG_CATEGORIES.map((cat) => (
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

          <div className="sp-search-wrap">
            <Search size={16} className="sp-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="sp-search-input"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search blog articles"
            />
          </div>
        </div>

        <div className="sp-grid-2">
          {filteredArticles.map((article) => (
            <article key={article.id} className="sp-card">
              <div>
                <div className="sp-card-top">
                  <span
                    className={`sp-card-tag ${
                      article.category === 'growth' ? 'sp-card-tag--orange' : ''
                    }`}
                  >
                    {article.tag}
                  </span>
                  <span className="sp-card-metric">{article.readTime}</span>
                </div>
                <h3 className="sp-card-title">{article.title}</h3>
                <p className="sp-card-desc">{article.excerpt}</p>
                <div className="sp-tags">
                  {article.tags.map((t) => (
                    <span key={t} className="sp-tag">{t}</span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="sp-card-btn"
                onClick={() => setSelectedArticle(article)}
              >
                <span>Read Article</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </main>

      <CtaSection onOpenContact={() => onOpenContact && onOpenContact()} />

      <Footer
        onOpenContact={() => onOpenContact && onOpenContact()}
        onNavigate={onNavigate}
      />

      {selectedArticle && (
        <div
          className="sp-modal-overlay"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
        >
          <div className="sp-modal-card" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button
              type="button"
              className="sp-modal-close"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
            >
              <X size={18} />
            </button>
            <span className="sp-card-tag">
              {selectedArticle.tag} • {selectedArticle.date} • {selectedArticle.readTime}
            </span>
            <h2 className="sp-apply-title" style={{ marginTop: 10 }}>
              {selectedArticle.title}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18 }}>
              {selectedArticle.content.map((para, idx) => (
                <p key={idx} style={{ margin: 0, fontSize: 15.5, lineHeight: 1.72, color: '#CBD5E1' }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
