import './MapEmbed.css'

function MapEmbed() {
  return (
    <section className="map-section section" aria-label="Office location map">
      <div className="container"> 
        <div className="map-card">
          <div className="map-content">
            <h2>Visit Our Office</h2>
            <p>Takshashila, Vastral, Ahmedabad, 382418</p>
          </div>
          <iframe
            title="BusinessCorp office location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4026.2876490956796!2d72.6510743836517!3d23.007854225511746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e870054a6098b%3A0xa503be6ef2055ab3!2sVastral!5e1!3m2!1sen!2sus!4v1770794111997!5m2!1sen!2sus"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

export default MapEmbed
