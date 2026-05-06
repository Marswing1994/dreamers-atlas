import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  useEffect(() => {
    document.title = "Lost Between Worlds — The Dreamer's Atlas"
  }, [])

  return (
    <div className="notfound-page">
      {/* Particles */}
      <div className="notfound-particle" style={{
        width: '6px', height: '6px',
        background: 'var(--color-accent)',
        bottom: '30%', left: '20%',
        animationDelay: '0s', animationDuration: '7s'
      }} />
      <div className="notfound-particle" style={{
        width: '4px', height: '4px',
        background: 'var(--color-primary)',
        bottom: '20%', left: '70%',
        animationDelay: '2s', animationDuration: '9s'
      }} />
      <div className="notfound-particle" style={{
        width: '8px', height: '8px',
        background: 'var(--color-accent-light)',
        bottom: '40%', left: '85%',
        animationDelay: '4s', animationDuration: '8s'
      }} />
      <div className="notfound-particle" style={{
        width: '5px', height: '5px',
        background: 'var(--color-primary)',
        bottom: '25%', left: '40%',
        animationDelay: '1s', animationDuration: '10s'
      }} />

      {/* Content */}
      <div className="notfound-content">
        <span className="notfound-404">404</span>
        <hr className="notfound-divider" />
        <h1 className="display-heading">Lost Between Worlds</h1>
        <p>
          This destination doesn't exist on our maps. It may have drifted beyond the known world.
        </p>
        <div className="notfound-buttons">
          <Link to="/explore" className="btn-atlas">Return to the Atlas</Link>
          <Link to="/" className="btn-atlas-outline">Go Home</Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
