import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Navigation from '../Navigation/Navigation.jsx'
import './Header.css'

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container header-content">
        <NavLink to="/" className="logo" onClick={closeMobileMenu}>
          <span className="logo-icon">◆</span>
          <span className="logo-text">BusinessCorp</span>
        </NavLink>

        <nav className={`nav-section ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <Navigation />
        </nav>

        <div className="header-actions">
          <a href="/contact" className="btn btn-primary btn-sm">
            Get Started
          </a>
        </div>

        <button 
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>
      
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={closeMobileMenu}></div>
      )}
    </header>
  )
}

export default Header

