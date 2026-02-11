import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PortfolioControls from '../../components/PortfolioControls/PortfolioControls.jsx'
import './Portfolio.css'

const PROJECTS_BATCH_SIZE = 5

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [visibleProjectsCount, setVisibleProjectsCount] = useState(PROJECTS_BATCH_SIZE)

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
    },
    {
      title: 'Fitness Tracker App',
      category: 'Mobile Development',
      image: '🏃',
      description: 'A cross-platform fitness app with workout plans, wearable sync, and analytics dashboards.'
    },
    {
      title: 'SaaS Analytics Suite',
      category: 'Web Development',
      image: '📈',
      description: 'A multi-tenant analytics suite for SaaS teams with live reports and exportable insights.'
    },
    {
      title: 'Travel Booking Experience',
      category: 'UI/UX Design',
      image: '✈️',
      description: 'A user-first booking flow designed to reduce drop-offs and simplify trip planning.'
    },
    {
      title: 'Manufacturing ERP Portal',
      category: 'Web Development',
      image: '🏭',
      description: 'An internal ERP portal for inventory, procurement, and production planning workflows.'
    },
    {
      title: 'Telehealth Consultation App',
      category: 'Healthcare',
      image: '🩺',
      description: 'Secure video consultation and patient follow-up platform built for modern clinics.'
    },
    {
      title: 'Event Management Platform',
      category: 'Web Development',
      image: '🎤',
      description: 'An end-to-end event platform for registration, ticketing, and attendee engagement.'
    },
    {
      title: 'Digital Banking Onboarding',
      category: 'FinTech',
      image: '💳',
      description: 'A compliant onboarding journey with KYC checks, document upload, and user verification.'
    },
    {
      title: 'Marketplace Seller Hub',
      category: 'Web Development',
      image: '🛍️',
      description: 'A seller operations hub with product sync, order management, and performance insights.'
    },
    {
      title: 'School Parent Portal',
      category: 'EdTech',
      image: '🎓',
      description: 'A parent-facing portal for attendance, fee tracking, announcements, and teacher messaging.'
    },
    {
      title: 'Smart Home Control UI',
      category: 'UI/UX Design',
      image: '🏡',
      description: 'A modern smart-home control interface for automation routines and device monitoring.'
    },
    {
      title: 'Logistics Fleet Tracker',
      category: 'Logistics',
      image: '🚚',
      description: 'A real-time fleet tracking dashboard with route optimization and driver performance metrics.'
    }
  ]

  const stats = [
    { number: '500', label: 'Projects Completed', suffix: '+' },
    { number: '98', label: 'Client Satisfaction', suffix: '%' },
    { number: '50', label: 'Industries Served', suffix: '+' },
    { number: '25', label: 'Countries Reached', suffix: '+' }
  ]

  const clientLogos = [
    '◆ TechCorp', '◆ InnovateLab', '◆ GlobalTech', '◆ FutureScale', '◆ DataFlow', '◆ CloudNine'
  ]

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category))],
    [projects]
  )

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const categoryMatch = activeCategory === 'All' || project.category === activeCategory
        const term = searchTerm.trim().toLowerCase()
        const searchMatch =
          term.length === 0 ||
          project.title.toLowerCase().includes(term) ||
          project.category.toLowerCase().includes(term) ||
          project.description.toLowerCase().includes(term)

        return categoryMatch && searchMatch
      }),
    [activeCategory, projects, searchTerm]
  )

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleProjectsCount),
    [filteredProjects, visibleProjectsCount]
  )

  const hasMoreProjects = visibleProjectsCount < filteredProjects.length

  useEffect(() => {
    setVisibleProjectsCount(PROJECTS_BATCH_SIZE)
  }, [activeCategory, searchTerm])

  const handleLoadMore = () => {
    setVisibleProjectsCount((count) => count + PROJECTS_BATCH_SIZE)
  }

  return (
    <div className="portfolio">
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="container">
          <span className="hero-badge">Our Work</span>
          <h1>Featured Projects & Success Stories</h1>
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
          <PortfolioControls
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          {filteredProjects.length === 0 && (
            <p className="portfolio-empty">No projects match your search. Try another keyword.</p>
          )}
          <div className="portfolio-grid">
            {visibleProjects.map((project) => (
              <div key={project.title} className="portfolio-item">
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
          {hasMoreProjects && (
            <div className="portfolio-load-more">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleLoadMore}
                aria-label="See more works"
              >
                See More Works
              </button>
            </div>
          )}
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
            <Link to="/contact" className="btn btn-accent btn-lg">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
