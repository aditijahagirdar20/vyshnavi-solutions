import { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const handleEmailClick = (e) => {
    // Try default mail client first
    const subject = encodeURIComponent('Enquiry from Vyshnavi website')
    const body = encodeURIComponent('Hello, I would like to know more about your services/courses.')
    const mailto = `mailto:enqvis25@gmail.com?subject=${subject}&body=${body}`
    window.location.href = mailto
    // Fallback to Gmail compose if no mail client is configured
    setTimeout(() => {
      if (document.visibilityState === 'visible') {
        const gmailUrl = `https://mail.google.com/mail/?view=cm&to=enqvis25@gmail.com&su=${subject}&body=${body}`
        window.open(gmailUrl, '_blank', 'noopener,noreferrer')
      }
    }, 800)
  }
  const contactInfo = [
    {
      icon: "📍",
      title: "Visit Us",
      details: ["Vyshnavi Info Solutions", "Mysore, Karnataka", "India - 570011"],
      color: "#2563eb"
    },
    {
      icon: "📞",
      title: "Call Us",
      details: ["+91-9008027308","+91-9008027300", "0821- 4268492"],
      color: "#059669"
    },
    {
      icon: "✉️",
      title: "Email Us",
      details: ["enqvis25@gmail.com","vibhashree@gmail.com"],
      color: "#7c3aed"
    },
    {
      icon: "🕒",
      title: "Working Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 6:00 PM", "Sun: Closed"],
      color: "#dc2626"
    }
  ]

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero hero-animated hero-network">
        <div className="hero-split-container">
          <div className="hero-image">
            <img src="src/images/contact.jpg" alt="Contact Us" />
          </div>
          <div className="hero-content">
            <h1>Get In Touch</h1>
            <p>We're here to help with all your IT needs</p>
          </div>
        </div>
      </section>

      {/* Contact Information Split Layout */}
      <section className="section contact-info-section">
        <div className="container">
          <div className="section-header">
            <h2>Contact Information</h2>
            <p>Reach out to us through any of these channels</p>
          </div>
          
          <div className="contact-info-split">
            <div className="contact-column">
              {contactInfo.slice(0, 2).map((info, index) => (
                <div key={index} className="contact-item" style={{'--item-color': info.color}}>
                  <div className="icon-circle" style={{borderColor: info.color}}>
                    {info.icon}
                  </div>
                  <div className="contact-details">
                    <h3>{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="contact-column">
              {contactInfo.slice(2, 4).map((info, index) => (
                <div key={index} className="contact-item" style={{'--item-color': info.color}}>
                  <div className="icon-circle" style={{borderColor: info.color}}>
                    {info.icon}
                  </div>
                  <div className="contact-details">
                    <h3>{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title">Find Us</h2>
          <div className="map-container">
            <div className="map-wrapper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15551.123456789!2d76.6394!3d12.2958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDE3JzQ0LjkiTiA3NsKwMzgnMjEuOCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vyshnavi Info Tech Location"
              ></iframe>
            </div>
            <div className="map-info">
              <h3>📍 Vyshnavi Info Solutions</h3>
              <p>Mysore, Karnataka, India - 570011</p>
              <p>Located in the heart of Mysore with easy access from all major areas</p>
              <div className="map-actions">
                <a 
                  href="https://www.google.com/maps/dir//Vyshnavi+Info+Tech+Mysore" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="quick-contact">
        <div className="container">
          <div className="quick-contact-content">
            <h2>Ready to Get Started?</h2>
            <p>Contact us today for personalized IT solutions</p>
            <div className="quick-contact-buttons">
              <a href="tel:+919008027308" className="btn btn-large">📞 Call Now</a>
              <a href="mailto:enqvis25@gmail.com" onClick={handleEmailClick} className="btn btn-secondary btn-large" target="_self" rel="noopener noreferrer">✉️ Email Us</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact