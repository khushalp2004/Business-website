import './About.css'

function About() {
  const teamMembers = [
    { name: 'Ava Thompson', role: 'Chief Executive Officer', initials: 'AT' },
    { name: 'Liam Carter', role: 'Chief Technology Officer', initials: 'LC' },
    { name: 'Noah Williams', role: 'Head of Product Design', initials: 'NW' },
    { name: 'Mia Robinson', role: 'Client Success Director', initials: 'MR' }
  ]

  const values = [
    {
      title: 'Clarity',
      description: 'We communicate with transparency and align every deliverable to measurable business outcomes.'
    },
    {
      title: 'Craft',
      description: 'We build scalable, maintainable products with strong engineering standards and design rigor.'
    },
    {
      title: 'Partnership',
      description: 'We collaborate as an extension of your team and optimize continuously after launch.'
    }
  ]

  return (
    <div className="about">
      <section className="about-hero">
        <div className="container">
          <span className="hero-badge">About BusinessCorp</span>
          <h1>Building Digital Products That Drive Real Growth</h1>
          <p>
            Since 2014, we have partnered with startups and enterprises to build
            high-performing digital experiences across web and mobile platforms.
          </p>
        </div>
      </section>

      <section className="about-story section">
        <div className="container">
          <div className="story-grid">
            <article className="story-card">
              <h2>Our Story</h2>
              <p>
                BusinessCorp started as a small engineering studio and grew into a
                full-service digital partner focused on product strategy, design,
                development, and optimization.
              </p>
            </article>
            <article className="story-card">
              <h2>Our Mission</h2>
              <p>
                We help businesses ship better digital products faster, with
                excellent user experience, strong technical foundations, and
                data-informed decision making.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-values section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Core Values</span>
            <h2 className="section-title">How We Work</h2>
          </div>
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Leadership</span>
            <h2 className="section-title">Meet Our Team</h2>
          </div>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <article className="team-card" key={member.name}>
                <div className="team-avatar">{member.initials}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
