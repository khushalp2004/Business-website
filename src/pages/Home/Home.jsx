import { Link } from 'react-router-dom'
import FeatureCard from '../../components/FeatureCard/FeatureCard.jsx'
import './Home.css'

function Home() {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast Performance',
      description: 'Optimized code and infrastructure ensuring your website loads in milliseconds, keeping users engaged and improving SEO rankings.'
    },
    {
      icon: '🎯',
      title: 'Strategic Solutions',
      description: 'Data-driven approaches tailored to your unique business goals, ensuring maximum ROI and sustainable growth.'
    },
    {
      icon: '🛡️',
      title: 'Enterprise-Grade Security',
      description: 'Bank-level security protocols protecting your digital assets and user data from emerging threats.'
    },
    {
      icon: '📊',
      title: 'Real-Time Analytics',
      description: 'Comprehensive dashboards and reports providing actionable insights to drive informed business decisions.'
    },
    {
      icon: '🌐',
      title: 'Global Scalability',
      description: 'Cloud-native architecture designed to scale seamlessly with your business across any geographic region.'
    },
    {
      icon: '💬',
      title: '24/7 Expert Support',
      description: 'Dedicated team of professionals available round the clock to resolve issues and answer questions.'
    }
  ]

  const stats = [
    { number: '500', label: 'Projects Delivered', suffix: '+' },
    { number: '98', label: 'Client Satisfaction', suffix: '%' },
    { number: '50', label: 'Team Members', suffix: '+' },
    { number: '12', label: 'Years Experience', suffix: '+' }
  ]

  const testimonials = [
    {
      quote: "BusinessCorp transformed our online presence completely. The results exceeded our expectations.",
      author: "Sarah Johnson",
      role: "CEO, TechStart Inc."
    },
    {
      quote: "Professional, creative, and highly responsive. Best partnership we've had in years.",
      author: "Michael Chen",
      role: "Director, Global Ventures"
    },
    {
      quote: "Their team delivered beyond scope, on time, and with exceptional quality.",
      author: "Emily Rodriguez",
      role: "Founder, Green Solutions"
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
          <div className="hero-shape shape-3"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">Award-Winning Digital Agency</span>
            <h1 className="hero-title">
              Transform Your Business with
              <span className="gradient-text"> Digital Excellence</span>
            </h1>
            <p className="hero-description">
              We craft stunning digital experiences that drive growth, engage audiences, and transform businesses. Partner with us to turn your vision into reality.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary btn-lg">
                Explore Services
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/portfolio" className="btn btn-secondary btn-lg">
                View Portfolio
              </Link>
            </div>
            <div className="hero-trust">
              <span className="trust-label">Trusted by industry leaders</span>
              <div className="trust-logos">
                <span className="trust-logo">◆ TechCorp</span>
                <span className="trust-logo">◆ InnovateLab</span>
                <span className="trust-logo">◆ GlobalTech</span>
                <span className="trust-logo">◆ FutureScale</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Why Choose Us</span>
            <h2 className="section-title">Powerful Features for Modern Business</h2>
            <p className="section-description">
              Everything you need to succeed in the digital landscape, backed by cutting-edge technology and expert craftsmanship.
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-wrapper">
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats section">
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

      {/* Testimonials Section */}
      <section className="testimonials section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{testimonial.quote}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div className="author-info">
                    <span className="author-name">{testimonial.author}</span>
                    <span className="author-role">{testimonial.role}</span>
                  </div>
                </div>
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
              <span className="cta-badge">Get Started Today</span>
              <h2>Ready to Transform Your Business?</h2>
              <p>Let's discuss how we can help you achieve your goals and take your business to the next level.</p>
            </div>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-accent btn-lg">
                Start Your Project
              </Link>
              <Link to="/services" className="btn btn-secondary btn-lg">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

