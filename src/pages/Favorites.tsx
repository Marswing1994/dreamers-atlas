import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import destinations from '../data/destinations'
import DestinationCard from '../components/DestinationCard'
import useFavorites from '../hooks/useFavorites'
import Masonry from 'react-masonry-css'

const favBreakpoints = {
  default: 2,
  768: 1,
}

function Favorites() {
  useEffect(() => {
    document.title = "Your Constellation — The Dreamer's Atlas"
  }, [])

  const { favorites, toggleFavorite, isFavorited } = useFavorites()

  const favoritedDestinations = destinations.filter(dest =>
    favorites.includes(dest.id)
  )

  const count = favoritedDestinations.length
  const subtitle =
    count === 0
      ? 'Your atlas awaits — begin exploring'
      : count === 1
      ? '1 destination saved'
      : `${count} destinations saved`

  return (
    <>
      {/* ── Hero banner ── */}
      <section className="favorites-hero">
        <div className="favorites-hero-content">
          <i className="bi bi-stars favorites-hero-icon" />
          <h1 className="display-heading">Your Constellation</h1>
          <p className="display-tagline">{subtitle}</p>
        </div>
      </section>

      {/* ── Content ── */}
      <div className="favorites-content">
        {count === 0 ? (
          <div className="favorites-empty">
            <i className="bi bi-compass" />
            <h3>Your atlas is empty</h3>
            <p>Explore destinations and save the ones that call to you</p>
            <Link to="/explore" className="btn-atlas">Begin Exploring</Link>
          </div>
        ) : (
          <div className="favorites-grid-wrapper">
            <Masonry
              breakpointCols={favBreakpoints}
              className="masonry-grid"
              columnClassName="masonry-column"
            >
              {favoritedDestinations.map(dest => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  isFavorited={isFavorited(dest.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </Masonry>
          </div>
        )}
      </div>
    </>
  )
}

export default Favorites
