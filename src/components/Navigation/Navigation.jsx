import { NavLink } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navigation">
      <div className="nav-container">
        {/* Logo */}
        <NavLink to="/" className="nav-logo" end>
          <span className="logo-icon">◆</span>
          <span className="logo-text">BusinessCorp</span>
        </NavLink>

        {/* Navigation Links */}
        <ul className="nav-list">
          <li>
            <NavLink to="/" className={navLinkClass} end>
              <span className="nav-link-inner">
                <span className="nav-link-text">Home</span>
                <span className="nav-link-bar" />
              </span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/services" className={navLinkClass}>
              <span className="nav-link-inner">
                <span className="nav-link-text">Services</span>
                <span className="nav-link-bar" />
              </span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/portfolio" className={navLinkClass}>
              <span className="nav-link-inner">
                <span className="nav-link-text">Portfolio</span>
                <span className="nav-link-bar" />
              </span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className={navLinkClass}>
              <span className="nav-link-inner">
                <span className="nav-link-text">Contact</span>
                <span className="nav-link-bar" />
              </span>
            </NavLink>
          </li>
        </ul>

        {/* CTA */}
        <div className="nav-cta">
          <NavLink to="/contact" className="btn btn-primary btn-sm">
            Get Started
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
