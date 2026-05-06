import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Destination } from '../types/destination'

interface DestinationCardProps {
  destination: Destination
  isFavorited: boolean
  onToggleFavorite: (id: number) => void
  index?: number
}

function DestinationCard({ destination, isFavorited, onToggleFavorite, index = 0 }: DestinationCardProps) {
  const navigate = useNavigate()
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div
      className="card shadow destination-card"
      onClick={() => navigate(`/destination/${destination.id}`)}
      style={{ animationDelay: `${Math.min(index * 0.08, 0.6)}s` }}
    >
      <div style={{ position: 'relative', minHeight: '200px', background: 'var(--color-surface)' }}>
        {!imageLoaded && <div className="shimmer-placeholder" />}
        <img
          src={destination.image}
          className="card-img-top"
          alt={destination.name}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          style={{
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 0.4s ease',
            display: 'block',
          }}
        />
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleFavorite(destination.id)
          }}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            zIndex: 2,
            background: 'rgba(255,255,255,0.85)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <i
            className={isFavorited ? 'bi bi-heart-fill' : 'bi bi-heart'}
            style={{ color: isFavorited ? 'var(--color-heart)' : 'var(--color-text-body)', fontSize: '16px' }}
          />
        </button>
      </div>
      <div className="card-body">
        <h5 className="card-title">{destination.name}</h5>
        <p className="card-text">{destination.description}</p>
      </div>
    </div>
  )
}

export default DestinationCard
