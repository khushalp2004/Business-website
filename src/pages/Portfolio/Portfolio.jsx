import './Portfolio.css'

function Portfolio() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      image: '🛒',
      description: 'A full-featured e-commerce platform with payment integration, inventory management, and user authentication.'
    },
    {
      title: 'Healthcare App',
      category: 'Mobile Development',
      image: '🏥',
      description: 'A comprehensive healthcare mobile application for patient management and telemedicine services.'
    },
    {
      title: 'Financial Dashboard',
      category: 'UI/UX Design',
      image: '📊',
      description: 'An intuitive financial dashboard for tracking investments, expenses, and financial planning.'
    },
    {
      title: 'Restaurant Booking System',
      category: 'Web Development',
      image: '🍽️',
      description: 'Online reservation system for restaurants with table management and customer feedback features.'
    },
    {
      title: 'Real Estate Portal',
      category: 'Web Development',
      image: '🏠',
      description: 'Property listing and search portal with virtual tours and agent management system.'
    },
    {
      title: 'Learning Management System',
      category: 'EdTech',
      image: '📚',
      description: 'Comprehensive LMS with course creation, progress tracking, and interactive learning tools.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Projects Completed', suffix: '' },
    { number: '98%', label: 'Client Satisfaction', suffix: '%' },
    { number: '50+', label: 'Industries Served', suffix: '' },
    { number: '25+', label: 'Countries Reached', suffix: '' }
  ]

  const clientLogos = [
    '◆ TechCorp', '◆ InnovateLab', '◆ GlobalTech', '◆ FutureScale', '◆ DataFlow', '◆ CloudNine'
  ]

  return (
    <div className="portfolio">
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="container">
          <span className="hero-badge">Our Work</span>
          <h1>Featured Projects<br />& Success Stories</h1>
          <p>Explore our portfolio of award-winning digital solutions.</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="portfolio-grid-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Recent Work</span>
            <h2 className="section-title">Projects We're Proud Of</h2>
          </div>
          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <div key={index} className="portfolio-item">
                <div className="portfolio-image">
                  <span className="portfolio-icon">{project.image}</span>
                  <div className="portfolio-overlay">
                    <button className="btn btn-primary">View Case Study</button>
                  </div>
                </div>
                <div className="portfolio-content">
                  <span className="portfolio-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="portfolio-stats section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-number">
                  {stat.number}
                  <span className="stat-suffix">{stat.suffix}</span>
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Trusted By</span>
            <h2 className="section-title">Our Clients</h2>
          </div>
          <div className="clients-grid">
            {clientLogos.map((logo, index) => (
              <div key={index} className="client-item">
                <span className="client-logo">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2>Have a Project in Mind?</h2>
              <p>Let's discuss how we can bring your ideas to life.</p>
            </div>
            <a href="/contact" className="btn btn-accent btn-lg">
              Start Your Project
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio

