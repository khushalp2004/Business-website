import { useState } from 'react'
import MapEmbed from '../../components/MapEmbed/MapEmbed.jsx'
import { submitContactForm } from '../../services/contactApi.js'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    budget: '',
    message: ''
  })

  const [formStatus, setFormStatus] = useState('')
  const [focusedField, setFocusedField] = useState('')
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.subject) {
      nextErrors.subject = 'Please select a subject.'
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.'
    } else if (formData.message.trim().length < 20) {
      nextErrors.message = 'Message should be at least 20 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) {
      setFormStatus('error')
      return
    }

    setFormStatus('submitting')

    try {
      await submitContactForm(formData)
      setFormStatus('success')
      setErrors({})
      setFormData({ name: '', email: '', phone: '', subject: '', budget: '', message: '' })

      setTimeout(() => {
        setFormStatus('')
      }, 5000)
    } catch (error) {
      setFormStatus('error')
    }
  }

  const contactInfo = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Email Us',
      details: 'info@businesscorp.com',
      subtext: 'We\'ll respond within 24 hours'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 16.92V19C22 20.1046 21.1046 21 20 21H4C2.89543 21 2 20.1046 2 19V5C2 3.89543 2.89543 3 4 3H8.5C8.89782 3 9.27904 3.15804 9.56066 3.43934L11.4393 5.31796C11.721 5.59925 12.1022 5.75729 12.5 5.75729H15C16.1046 5.75729 17 6.65281 17 7.75729V16.18C17 17.2847 16.1046 18.1802 15 18.1802H13C12.4477 18.1802 12 17.7325 12 17.1802V16.1802M5 15.1802L7 13.1802M7 13.1802L9 11.1802M7 13.1802V9.18018M15 13.1802L19 9.18018" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Call Us',
      details: '123456789',
      subtext: 'Mon-Fri, 9am-6pm IST'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 22C16 22 20 18 20 10V4H4V10C4 18 8 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Visit Us',
      details: 'Takshashila, Vastral',
      subtext: 'Ahmedabad, 382418'
    }
  ]

  const faqItems = [
    { 
      question: 'What is your typical project timeline?', 
      answer: 'Project timelines vary based on complexity. A simple website takes 4-6 weeks, while complex applications may take 3-6 months. We provide detailed timelines during our initial consultation.' 
    },
    { 
      question: 'Do you offer ongoing maintenance?', 
      answer: 'Yes! We offer various maintenance packages to keep your website secure and up-to-date. Our team is available for updates, security patches, and new features.' 
    },
    { 
      question: 'What technologies do you use?', 
      answer: 'We use modern technologies including React, Vue, Node.js, and various cloud platforms. We choose the best technology stack based on your specific requirements.' 
    },
    { 
      question: 'How do you handle project communication?', 
      answer: 'We maintain regular communication through scheduled meetings, project management tools, and dedicated point-of-contact. You will always know the status of your project.' 
    }
  ]

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <span className="hero-badge">Get in Touch</span>
          <h1>Let us Start a<br />Conversation</h1>
          <p>Have a project in mind? We would love to hear from you.</p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-item">
                <div className="contact-icon-wrapper">
                  {info.icon}
                </div>
                <h3>{info.title}</h3>
                <p className="contact-details">{info.details}</p>
                <p className="contact-subtext">{info.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section section">
        <div className="container">
          <div className="contact-form-container">
            <div className="form-header">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we will get back to you as soon as possible.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className={`form-group ${focusedField === 'name' ? 'focused' : ''}`}>
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField('')}
                    required
                    placeholder="John Doe"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <span id="name-error" className="form-error">{errors.name}</span>}
                </div>
                <div className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}>
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                    required
                    placeholder="john@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <span id="email-error" className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className={`form-group ${focusedField === 'phone' ? 'focused' : ''}`}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={focusedField === 'subject' ? 'focused' : ''}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField('')}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="project">Project Discussion</option>
                    <option value="support">Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="budget">Project Budget</label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={focusedField === 'budget' ? 'focused' : ''}
                  onFocus={() => setFocusedField('budget')}
                  onBlur={() => setFocusedField('')}
                >
                  <option value="">Select your budget range</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k+">$50,000+</option>
                </select>
              </div>

              <div className={`form-group ${focusedField === 'message' ? 'focused' : ''}`}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField('')}
                  required
                  rows="5"
                  placeholder="Tell us about your project or inquiry..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                ></textarea>
                {errors.message && <span id="message-error" className="form-error">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className={`btn btn-primary btn-submit ${formStatus === 'submitting' ? 'submitting' : ''}`}
                disabled={formStatus === 'submitting'}
              >
                {formStatus === 'submitting' ? (
                  <>
                    <span className="spinner-small"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>

              {formStatus === 'success' && (
                <div className="form-success">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 11.08V12C21.9997 14.1564 21.3005 16.2547 20.0093 17.9818C18.718 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53495 21.3746C6.51261 20.6273 4.78465 19.246 3.61045 17.4373C2.43625 15.6286 1.87979 13.4889 2.02145 11.3443C2.1631 9.19971 2.9862 7.15627 4.31101 5.49887C5.63582 3.84147 7.37165 2.67611 9.24995 2.12711C11.1282 1.57811 13.0532 1.67252 14.8508 2.40026C16.6484 3.12801 18.2294 4.45033 19.4194 6.19906L11 12.5M3 8V5H6M3 15H6M21 8V5H18M3 19H6M21 19H18M18 19L15 22M18 19L21 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div>
                    <p>Thank you! Your message has been sent successfully.</p>
                    <span>We will get back to you within 24 hours.</span>
                  </div>
                </div>
              )}
              {formStatus === 'error' && Object.keys(errors).length > 0 && (
                <p className="form-submit-error" role="alert">
                  Please fix the highlighted fields and try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <MapEmbed />

      {/* FAQ Section */}
      <section className="faq-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            {faqItems.map((faq, index) => (
              <div key={index} className="faq-item">
                <h4>{faq.question}</h4>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
