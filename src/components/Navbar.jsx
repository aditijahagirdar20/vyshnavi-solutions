import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo">
            <div className="logo-container">
              <div className="logo-icon">
                <img
                  src="src/images/logo.png"
                  alt="Vyshnavi Info Tech Logo"
                  className="company-logo"
                  onError={(e) => {
                    const img = e.currentTarget
                    if (img.src.includes('/logo.png')) {
                      img.onerror = null
                      img.src = '/src/images/logo.png'
                    }
                  }}
                />
              </div>
              <h2>Vyshnavi Info Solutions</h2>
            </div>
          </Link>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
              About Us
            </Link>
            <Link to="/services" className={`nav-link ${isActive('/services') ? 'active' : ''}`}>
              Services
            </Link>
            <Link to="/courses" className={`nav-link ${isActive('/courses') ? 'active' : ''}`}>
              Courses
            </Link>
            <Link to="/clients" className={`nav-link ${isActive('/clients') ? 'active' : ''}`}>
              Clients
            </Link>
            <Link to="/gallery" className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}>
              Gallery
            </Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
              Contact
            </Link>
          </div>
          
          <div className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar