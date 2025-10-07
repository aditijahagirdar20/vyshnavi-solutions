import { useState, useEffect } from 'react'
import './Clients.css'

const Clients = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const clients = [
    {
      name: "Central Government",
      logo: "🏛️",
      description: "Serving various Central Government departments with IT solutions"
    },
    {
      name: "State Government",
      logo: "🏢",
      description: "Karnataka State Government departments and offices"
    },
    {
      name: "Kendriya Vidyalaya",
      logo: "🎓",
      description: "Educational institutions under Central Government"
    },
    {
      name: "Karnataka Police",
      logo: "👮",
      description: "Law enforcement agencies and police departments"
    },
    {
      name: "Lalitha Mahal Palace Hotel",
      logo: "🏨",
      description: "Heritage hotel and hospitality services"
    },
    {
      name: "Ayurveda College",
      logo: "🌿",
      description: "Medical and healthcare educational institutions"
    },
    {
      name: "Mysore Palace",
      logo: "🏰",
      description: "Heritage and cultural institutions"
    },
    {
      name: "Educational Institutions",
      logo: "📚",
      description: "Schools, colleges, and training centers"
    }
  ]

  const testimonials = [
    {
      name: "Dr. Rajesh Kumar",
      position: "Principal, Kendriya Vidyalaya",
      content: "Vyshnavi Info Tech has been our trusted IT partner for over 10 years. Their hardware solutions and computer education programs have been exceptional."
    },
    {
      name: "Mr. Suresh Reddy",
      position: "IT Manager, Karnataka Police",
      content: "Professional service and reliable support. They understand our requirements and deliver solutions that exceed expectations."
    },
    {
      name: "Ms. Priya Sharma",
      position: "Administrator, Ayurveda College",
      content: "Their comprehensive IT services and training programs have significantly improved our operational efficiency."
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <div className="clients">
      {/* Hero Section */}
      <section className="clients-hero hero-animated hero-network">
        <div className="hero-split-container">
          <div className="hero-image">
            <img src="src/images/clients.jpg" alt="Our Clients" />
          </div>
          <div className="hero-content">
            <h1>Our Clients</h1>
            <p>Trusted by prestigious organizations across various sectors</p>
          </div>
        </div>
      </section>

      {/* Client Logos Grid */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Trusted Partners</h2>
          <p className="section-subtitle">
            We are proud to serve these prestigious organizations
          </p>
          
          <div className="clients-grid">
            {clients.map((client, index) => (
              <div key={index} className="client-card">
                <div className="client-logo">{client.logo}</div>
                <h3>{client.name}</h3>
                <p>{client.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Statistics */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">Client Success Metrics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">25+</div>
              <div className="stat-label">Years of Service</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials-container">
            <div className="testimonial-slide">
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p className="testimonial-text">
                  {testimonials[currentSlide].content}
                </p>
                <div className="testimonial-author">
                  <h4>{testimonials[currentSlide].name}</h4>
                  <p>{testimonials[currentSlide].position}</p>
                </div>
              </div>
            </div>
            
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${currentSlide === index ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Clients Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title">Why Organizations Trust Us</h2>
          <div className="reasons-grid">
            <div className="reason-item">
              <div className="reason-icon">🏆</div>
              <h4>Proven Track Record</h4>
              <p>25+ years of successful project delivery and client satisfaction</p>
            </div>
            <div className="reason-item">
              <div className="reason-icon">🔒</div>
              <h4>Security & Compliance</h4>
              <p>Adherence to government standards and security protocols</p>
            </div>
            <div className="reason-item">
              <div className="reason-icon">⚡</div>
              <h4>Quick Response</h4>
              <p>Fast turnaround times and 24/7 technical support</p>
            </div>
            <div className="reason-item">
              <div className="reason-icon">💰</div>
              <h4>Cost-Effective</h4>
              <p>Competitive pricing without compromising on quality</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Clients