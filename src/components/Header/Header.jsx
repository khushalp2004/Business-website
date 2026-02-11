import { NavLink } from 'react-router-dom';
import Navigation from '../Navigation/Navigation.jsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import './Header.css';

function Header({ theme, onToggleTheme }) {
  return (
    <header className="header">
      <div className="header-content">
        <NavLink to="/" className="logo">
          <span className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
              <line x1="12" y1="22" x2="12" y2="15.5" />
              <polyline points="22 8.5 12 15.5 2 8.5" />
              <line x1="12" y1="2" x2="12" y2="8.5" />
            </svg>
          </span>
          <span className="logo-text">BusinessCorp</span>
        </NavLink>

        <Navigation theme={theme} onToggleTheme={onToggleTheme} />

        <div className="header-actions">
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <NavLink to="/contact" className="btn btn-primary btn-sm header-btn">
            Get Started
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Header;
