import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import destinations from '../data/destinations'

const destinationCount = destinations.length
const continentCount = new Set(destinations.map(d => d.continent).filter(Boolean)).size

const SLIDES = [
  '/images/seaofstars.jpg',
  '/images/icecave.jpg',
  '/images/darkhedges.jpg',
  '/images/hallerbos.jpg',
  '/images/kawachi.jpg',
  '/images/moraine.jpg',
  '/images/rackotzbrucke.jpg',
  '/images/smokymountains.jpg',
  '/images/chiangmai.jpg',
  '/images/tunneloflove.jpg',
]

const featuredIds = [37, 22, 59]
const featuredDestinations = destinations.filter(dest => featuredIds.includes(dest.id))

function Home() {
  const navigate = useNavigate()
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  useEffect(() => {
    document.title = "The Dreamer's Atlas"
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(i => (i + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero-section">
        {SLIDES.map((src, i) => (
          <div
            key={src}
            className={`hero-slide ${i === activeIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="display-tagline">Welcome to</p>
          <h1 className="display-heading">The Dreamer's Atlas</h1>
          <p className="hero-subtitle">
            Discover the world's most magical, otherworldly destinations
          </p>
          <Link to="/explore" className="btn-atlas">Begin Exploring</Link>
        </div>
        <i className="bi bi-chevron-down hero-chevron" />
      </section>

      {/* ── About ── */}
      <section style={{ padding: '80px 24px', textAlign: 'center', background: 'var(--color-bg)' }}>
        <p className="display-tagline" style={{ color: 'var(--color-text-body)', marginBottom: '16px' }}>
          About the Atlas
        </p>
        <p style={{
          maxWidth: '640px',
          margin: '0 auto',
          color: 'var(--color-text-body)',
          lineHeight: '1.8',
          fontSize: '1.05rem',
        }}>
          The Dreamer's Atlas is a curated collection of the world's most magical,
          otherworldly, and unforgettable destinations — places that feel like they exist
          somewhere between reality and imagination. Browse, save your favorites, and
          let yourself get lost.
        </p>
      </section>

      {/* ── Featured ── */}
      <section className="featured-section">
        <div className="container">
          <p className="footer-col-label text-center mb-2" style={{ color: 'var(--color-accent-light)' }}>
            The Atlas Recommends
          </p>
          <h2 className="featured-heading">Whispered Wonders</h2>
          <div className="featured-grid">
            {featuredDestinations.map(dest => (
              <div
                key={dest.id}
                className={`featured-card ${hoveredId === dest.id ? 'featured-card--active' : ''} ${hoveredId !== null && hoveredId !== dest.id ? 'featured-card--inactive' : ''}`}
                onMouseEnter={() => setHoveredId(dest.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => navigate(`/destination/${dest.id}`)}
              >
                <div className="featured-card-image">
                  <img src={dest.image} alt={dest.name} />
                  <div className="featured-card-overlay" />
                </div>
                <div className="featured-card-content">
                  <h3 className="featured-card-title">{dest.name}</h3>
                  <p className="featured-card-location">
                    {dest.country}{dest.continent ? `, ${dest.continent}` : ''}
                  </p>
                  <p className="featured-card-description">{dest.description}</p>
                  <span className="featured-card-cta">
                    Explore <i className="bi bi-arrow-right" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{
        padding: '60px 24px',
        textAlign: 'center',
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-surface-hover)',
        borderBottom: '1px solid var(--color-surface-hover)',
      }}>
        <p style={{ margin: 0, fontSize: '1.15rem', color: 'var(--color-text-body)', letterSpacing: '0.04em' }}>
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{destinationCount}</span> Destinations
          {' · '}
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{continentCount}</span> Continents
          {' · '}
          Endless Wonder
        </p>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '80px 24px', textAlign: 'center', background: 'var(--color-bg)' }}>
        <h2 style={{ color: 'var(--color-text-heading)', marginBottom: '24px' }}>Ready to Explore?</h2>
        <Link to="/explore" className="btn-atlas">Open the Atlas →</Link>
      </section>
    </>
  )
}

export default Home
