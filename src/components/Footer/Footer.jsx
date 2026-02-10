import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { label: 'Web Development', href: '/services' },
      { label: 'Mobile Apps', href: '/services' },
      { label: 'UI/UX Design', href: '/services' },
      { label: 'Digital Marketing', href: '/services' }
    ],
    company: [
      { label: 'About Us', href: '/' },
      { label: 'Our Team', href: '/' },
      { label: 'Careers', href: '/' },
      { label: 'Blog', href: '/' }
    ],
    support: [
      { label: 'Contact', href: '/contact' },
      { label: 'FAQ', href: '/' },
      { label: 'Privacy Policy', href: '/' },
      { label: 'Terms of Service', href: '/' }
    ]
  }

  const socialLinks = [
    { icon: '𝕏', href: '#', label: 'Twitter' },
    { icon: 'in', href: '#', label: 'LinkedIn' },
    { icon: '▶', href: '#', label: 'YouTube' },
    { icon: 'ig', href: '#', label: 'Instagram' }
  ]

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Brand Section */}
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              <span className="logo-icon">◆</span>
              <span className="logo-text">BusinessCorp</span>
            </a>
            <p className="footer-description">
              We craft exceptional digital experiences that transform businesses and inspire growth. Partner with us to bring your vision to life.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href} 
                  className="social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Section */}
          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-heading">Services</h4>
              <ul className="footer-list">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-list">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Support</h4>
              <ul className="footer-list">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="footer-newsletter">
          <div className="newsletter-content">
            <h4>Stay Updated</h4>
            <p>Subscribe to our newsletter for the latest insights and updates.</p>
          </div>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input"
              required
            />
            <button type="submit" className="btn btn-primary">
              Subscribe
            </button>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} BusinessCorp. All rights reserved.
          </p>
          <div className="footer-badges">
            <span className="badge">Made with passion</span>
            <span className="badge">Built for excellence</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

