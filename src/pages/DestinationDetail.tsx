import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import type { Destination } from '../types/destination'
import destinations from '../data/destinations'
import useFavorites from '../hooks/useFavorites'

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const result = [...arr]
  let s = seed
  for (let i = result.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    const j = Math.abs(s) % (i + 1)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function DestinationDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [relatedImageLoaded, setRelatedImageLoaded] = useState<Record<number, boolean>>({})

  const { toggleFavorite, isFavorited } = useFavorites()
  const destination = destinations.find(dest => dest.id === Number(id))

  useEffect(() => {
    if (destination) {
      document.title = `${destination.name} — The Dreamer's Atlas`
    } else {
      document.title = "Destination Not Found — The Dreamer's Atlas"
    }
    return () => {
      document.title = "The Dreamer's Atlas"
    }
  }, [destination])

  if (!destination) {
    return (
      <div className="container py-5 text-center">
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', color: 'var(--color-text-heading)' }}>
          This destination doesn't exist on our maps.
        </h2>
        <p style={{ color: 'var(--color-text-body)', marginBottom: '24px' }}>
          It may have drifted beyond the known world.
        </p>
        <Link to="/explore" className="btn-atlas">
          Return to the Atlas
        </Link>
      </div>
    )
  }

  const related = destinations.filter((dest: Destination) =>
    dest.id !== destination.id &&
    dest.tags.some(tag => destination.tags.includes(tag))
  )
  const relatedDestinations = seededShuffle(related, destination.id).slice(0, 3)

  return (
    <>
      {/* ── Hero ── */}
      <div className="detail-hero">
        {!heroLoaded && <div className="shimmer-placeholder shimmer-hero" />}
        <img
          src={destination.image}
          alt={destination.name}
          onLoad={() => setHeroLoaded(true)}
          onError={() => setHeroLoaded(true)}
          style={{
            opacity: heroLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <div className="detail-hero-overlay" />
        <Link to="/explore" className="detail-back-btn">
          <i className="bi bi-arrow-left" />
          Back to Explore
        </Link>
        <button
          className="detail-favorite-btn"
          onClick={() => toggleFavorite(destination.id)}
          aria-label={isFavorited(destination.id) ? 'Remove from favorites' : 'Add to favorites'}
        >
          <i
            className={isFavorited(destination.id) ? 'bi bi-heart-fill' : 'bi bi-heart'}
            style={{ color: isFavorited(destination.id) ? 'var(--color-heart)' : 'white' }}
          />
        </button>
        <div className="detail-hero-content">
          <h1 className="detail-hero-title">{destination.name}</h1>
          <p className="detail-hero-location">
            {destination.country}{destination.continent ? ` · ${destination.continent}` : ''}
          </p>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="detail-content">
        <hr className="atlas-divider" />

        <p className="detail-description">{destination.description}</p>

        {destination.externalUrl && (
          <a
            href={destination.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="external-link-btn"
          >
            <i className="bi bi-globe2" />
            Plan Your Visit
            <i className="bi bi-box-arrow-up-right" style={{ fontSize: '13px' }} />
          </a>
        )}

        <hr className="atlas-divider" />

        <p className="footer-col-label" style={{ color: 'var(--color-accent-light)' }}>Explore by Tag</p>
        <div>
          {destination.tags.map(tag => (
            <span key={tag} className="tag-badge">{tag}</span>
          ))}
        </div>

        {/* ── Related destinations ── */}
        {relatedDestinations.length > 0 && (
          <div className="related-section">
            <hr className="atlas-divider" />
            <p className="footer-col-label">You Might Also Dream Of</p>
            <div className="related-grid">
              {relatedDestinations.map(dest => (
                <div
                  key={dest.id}
                  className="related-card"
                  onClick={() => navigate(`/destination/${dest.id}`)}
                >
                  <div className="related-card-image">
                    {!relatedImageLoaded[dest.id] && <div className="shimmer-placeholder" />}
                    <img
                      src={dest.image}
                      alt={dest.name}
                      onLoad={() => setRelatedImageLoaded(prev => ({ ...prev, [dest.id]: true }))}
                      onError={() => setRelatedImageLoaded(prev => ({ ...prev, [dest.id]: true }))}
                      style={{
                        opacity: relatedImageLoaded[dest.id] ? 1 : 0,
                        transition: 'opacity 0.4s ease',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                  <div className="related-card-body">
                    <h5 className="related-card-title">{dest.name}</h5>
                    <p className="related-card-location">
                      {dest.country}{dest.continent ? `, ${dest.continent}` : ''}
                    </p>
                    <p className="related-card-description">{dest.description}</p>
                    <div className="related-card-tags">
                      {dest.tags
                        .filter(tag => destination.tags.includes(tag))
                        .slice(0, 3)
                        .map(tag => (
                          <span key={tag} className="tag-badge">{tag}</span>
                        ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default DestinationDetail
