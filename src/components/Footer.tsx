import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">

          {/* Column 1 — Brand */}
          <div className="col-lg-4 col-md-12 mb-4 mb-lg-0">
            <Link to="/" className="footer-brand">The Dreamer's Atlas</Link>
            <p className="footer-tagline">
              A curated collection of the world's most magical destinations
            </p>
            <p className="footer-built-by">Built by Marissa Swing</p>
            <p className="footer-built-by">Frontend Developer &amp; Web Designer</p>
          </div>

          {/* Column 2 — Navigation */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0 offset-lg-1">
            <p className="footer-col-label">Explore</p>
            <Link to="/" className="footer-nav-link">Home</Link>
            <Link to="/explore" className="footer-nav-link">Explore</Link>
            <Link to="/favorites" className="footer-nav-link">Favorites</Link>
          </div>

          {/* Column 3 — Connect */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <p className="footer-col-label">Connect</p>
            <a
              href="https://github.com/Marswing1994"
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-github" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/marissa-swing/"
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-linkedin" />
              LinkedIn
            </a>
            <a
              href="mailto:swingmp1994@gmail.com"
              className="footer-link"
            >
              <i className="bi bi-envelope" />
              swingmp1994@gmail.com
            </a>
            <a
              href="/MarissaSwing_Resume_2026-merged.pdf"
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-file-earmark-person" />
              Download Resume
            </a>
            <div className="footer-open-badge">✦ Open to Opportunities</div>
          </div>

        </div>
      </div>

      <hr className="footer-divider" />
      <div className="footer-bottom">
        © 2026 The Dreamer's Atlas · Designed &amp; Built by <span>Marissa Swing</span>
      </div>
    </footer>
  )
}

export default Footer
