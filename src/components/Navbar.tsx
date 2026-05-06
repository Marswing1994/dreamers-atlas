import { NavLink } from 'react-router-dom'
import { useState } from 'react'

interface NavbarProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className="navbar-custom px-4">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/" onClick={closeMenu}>
          <img src="/images/DAfavicon.png" alt="The Dreamer's Atlas logo" className="navbar-logo" />
          The Dreamer's Atlas
        </NavLink>

        <div className="navbar-desktop-links">
          <NavLink
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            to="/"
            end
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            to="/explore"
          >
            Explore
          </NavLink>
          <NavLink
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            to="/favorites"
          >
            Favorites
          </NavLink>
        </div>

        <div className="navbar-right">
          <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
            <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-fill'}`} />
            <span className="theme-toggle-label">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${menuOpen ? 'mobile-menu-overlay--open' : ''}`}>
        <div className="mobile-menu-content">
          <nav className="mobile-menu-nav">
            <NavLink
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              to="/"
              end
              onClick={closeMenu}
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              to="/explore"
              onClick={closeMenu}
            >
              Explore
            </NavLink>
            <NavLink
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              to="/favorites"
              onClick={closeMenu}
            >
              Favorites
            </NavLink>
          </nav>

          <div className="mobile-menu-footer">
            <button
              className="theme-toggle"
              onClick={() => { onToggleTheme(); closeMenu() }}
              aria-label="Toggle theme"
            >
              <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-fill'}`} />
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
            <p className="mobile-menu-brand">The Dreamer's Atlas</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
