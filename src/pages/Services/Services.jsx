import { Link } from 'react-router-dom'
import FeatureCard from '../../components/FeatureCard/FeatureCard.jsx'
import './Services.css'

function Services() {
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Custom websites built with modern technologies like React, Vue, and Node.js tailored to your specific business requirements.'
    },
    {
      icon: '📱',
      title: 'Mobile Applications',
      description: 'Native and cross-platform mobile applications for iOS and Android that engage users and drive business growth.'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive user interfaces and experiences that delight users and improve conversion rates.'
    },
    {
      icon: '📈',
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies including SEO, social media, and content marketing campaigns.'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment services using AWS, Azure, and Google Cloud platforms.'
    },
    {
      icon: '🔒',
      title: 'Cyber Security',
      description: 'Comprehensive security assessments and solutions to protect your business from digital threats.'
    }
  ]

  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We learn about your business, goals, and requirements to create a tailored strategy.'
    },
    {
      number: '02',
      title: 'Planning',
      description: 'We develop a detailed roadmap and design mockups for your approval and feedback.'
    },
    {
      number: '03',
      title: 'Development',
      description: 'Our expert team builds your solution with clean, efficient, and scalable code.'
    },
    {
      number: '04',
      title: 'Launch',
      description: 'We deploy your project and provide ongoing support and maintenance services.'
    }
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$2,999',
      description: 'Perfect for small businesses getting started',
      features: [
        'Custom website design',
        'Up to 5 pages',
        'Mobile responsive',
        'Basic SEO setup',
        'Contact form',
        '30-day support'
      ],
      highlight: false
    },
    {
      name: 'Professional',
      price: '$5,999',
      description: 'Ideal for growing businesses',
      features: [
        'Everything in Starter',
        'Up to 15 pages',
        'Advanced SEO',
        'Social media integration',
        'Analytics dashboard',
        'Content management',
        '60-day support'
      ],
      highlight: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large-scale projects',
      features: [
        'Custom web application',
        'Unlimited pages',
        'Advanced integrations',
        'E-commerce functionality',
        'API development',
        'Dedicated support',
        'Ongoing maintenance'
      ],
      highlight: false
    }
  ]

  return (
    <div className="services">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <span className="hero-badge">Our Expertise</span>
          <h1>Professional Services to<br />Grow Your Business</h1>
          <p>Comprehensive digital solutions tailored to your unique needs and goals.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What We Offer</span>
            <h2 className="section-title">Services That Drive Results</h2>
            <p className="section-description">
              End-to-end digital solutions designed to help your business thrive in the modern landscape.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-wrapper">
                <FeatureCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Process</span>
            <h2 className="section-title">How We Work</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div key={index} className="process-item">
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Pricing Plans</span>
            <h2 className="section-title">Transparent Pricing</h2>
            <p className="section-description">
              Choose the perfect plan for your business needs and budget.
            </p>
          </div>
          <div className="pricing-grid">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`pricing-card ${plan.highlight ? 'highlighted' : ''}`}>
                {plan.highlight && <span className="popular-badge">Most Popular</span>}
                <div className="pricing-header">
                  <h3>{plan.name}</h3>
                  <div className="price">
                    <span className="amount">{plan.price}</span>
                  </div>
                  <p className="plan-description">{plan.description}</p>
                </div>
                <ul className="pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`btn ${plan.highlight ? 'btn-primary' : 'btn-secondary'}`}>
                  Get Started
                </Link>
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
              <h2>Ready to Start Your Project?</h2>
              <p>Contact us today for a free consultation and customized quote.</p>
            </div>
            <Link to="/contact" className="btn btn-accent btn-lg">
              Get Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

